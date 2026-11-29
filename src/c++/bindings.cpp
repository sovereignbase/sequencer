/**
 * @file
 * Synchronous wasm32 ABI: numeric input, borrowed output views and opaque Footage tokens.
 */
#include "class.hpp"
#include "components/Batch/class.hpp"
#include "components/Words/reader.hpp"
#include "components/Words/writer.hpp"
#include <algorithm>
#include <bit>
#include <limits>
#include <memory>
#include <span>

#ifdef __EMSCRIPTEN__
#include <emscripten/emscripten.h>
#include <malloc.h>
#else
#define EMSCRIPTEN_KEEPALIVE
#endif

namespace sequencer {
// All Projection handles use one non-reentrant ABI and consume these before returning to JS.
std::vector<Span> released;
std::vector<ContentCopy> copied;
std::vector<ContentAppend> appended;
Word next_content{};
bool attachments_enabled{};
namespace {
// Native handles match JavaScript binding-table indices. Reused handles receive new history.
std::vector<std::unique_ptr<Projection>> projections;
std::span<const Word> input;

// One retained input buffer and Output serve non-reentrant synchronous calls.
// Every returned pointer is borrowed until the next operation mutates its storage.
// The caller overwrites the next input; growth need not retain or initialize old words.
std::unique_ptr<Word[]> input_buffer;
Word input_capacity{};
Word address(const void *pointer) { return Word(reinterpret_cast<std::uintptr_t>(pointer)); }
// Output descriptors carry byte pointers; input payloads follow their record headers.
struct EntryView {
  Word tag, pointer, count, content;
};
struct Output {
  // [kind, releasePtr, releaseCount, primaryPtr, primaryCount, secondaryPtr,
  // secondaryCount, appendPtr, appendCount, copyPtr, copyCount, bindings,
  // attachmentPtr, attachmentCount, attachmentFlags].
  // Bindings holds hydration's positive-root count or apply's highest consumed token.
  std::array<Word, 15> header{};
  std::vector<std::array<Word, 2>> attachments;
  Gossip entries;
  Result result;
  Sequence sequence;
  std::vector<Span> values;
  std::vector<EntryView> gossip;
  std::vector<std::uint8_t> bytes;
  // Descriptor pointers refer to source storage; source must outlive JavaScript consumption.
  void expose(const Gossip &source, bool tuple = false) {
    gossip.clear();
    for (const auto &e : source)
      gossip.push_back(e.acknowledgement_count
                           ? EntryView{1, address(e.frontier.data()), e.acknowledgement_count, 0}
                           : EntryView{tuple ? 2u : 0u, address(&e.insertion.coordinates),
                                       tuple ? e.insertion.content_start : 6u,
                                       e.insertion.content});
  }
  void expose_binary(const Gossip &source, bool tuple) {
    // Byte output tags: 3 Insertion, 4 ACK, 5 tuple Insertion with an offset prefix.
    bytes.clear();
    gossip.clear();
    for (std::size_t i = 0; i < source.size(); ++i) {
      const auto &e = source[i];
      // Tuple Footage offsets are ABI fields, separate from the encoded coordinates.
      while (bytes.size() & 3)
        bytes.push_back(0);
      auto begin = Word(bytes.size());
      const auto acknowledgement = e.acknowledgement_count != 0;
      if (tuple && !acknowledgement) {
        const auto offset = e.insertion.content_start;
        bytes.resize(bytes.size() + sizeof(offset));
        std::memcpy(bytes.data() + begin, &offset, sizeof(offset));
        begin += sizeof(offset);
      }
      WordsWriter<> writer(bytes);
      if (acknowledgement) {
        const auto actor = e.frontier[0];
        writer.uint(actor);
        for (;;) {
          if (source[i].acknowledgement_count == 3) {
            const auto session = source[i].frontier[1];
            writer.session(session);
            writer.uint(source[i].frontier[2]);
          }
          if (i + 1 == source.size() || !source[i + 1].acknowledgement_count ||
              source[i + 1].frontier[0] != actor)
            break;
          ++i;
        }
      } else {
        auto end = i;
        while (end < source.size() && !source[end].acknowledgement_count &&
               source[end].insertion.coordinates.diff < 0)
          ++end;
        if (end - i > 1 && end < source.size() && source[end].acknowledgement_count == 3 &&
            source[end].frontier[1] == source[end - 1].insertion.coordinates.session &&
            source[end].frontier[2] == source[end - 1].insertion.coordinates.start -
                                           source[end - 1].insertion.coordinates.diff) {
          writer.byte(255);
          writer.byte(1);
          writer.uint(Word(end - i));
          writer.uint(source[end].frontier[0]);
          WordsWriter<true> batch(bytes);
          for (; i < end; ++i)
            batch.append(source[i].insertion.coordinates);
          batch.flush();
        } else {
          const auto &c = e.insertion.coordinates;
          const auto combined = c.diff < 0 && i + 1 < source.size() &&
                                source[i + 1].acknowledgement_count == 3 &&
                                source[i + 1].frontier[1] == c.session &&
                                source[i + 1].frontier[2] == c.start - c.diff;
          if (combined)
            writer.byte(255);
          writer.append(e.insertion.coordinates);
          if (combined)
            writer.uint(source[++i].frontier[0]);
        }
      }
      gossip.push_back({acknowledgement ? 4u
                        : tuple         ? 5u
                                        : 3u,
                        begin, Word(bytes.size()) - begin,
                        acknowledgement ? 0 : e.insertion.content});
    }
    // Growth is complete before offsets become borrowed pointers.
    const auto base = address(bytes.data());
    for (auto &entry : gossip)
      entry.pointer += base;
  }
  /** Publishes deferred Footage updates for the current synchronous call. */
  [[gnu::always_inline]] void expose_effects() {
    header[1] = address(released.data());
    header[2] = Word(released.size());
    header[7] = address(appended.data());
    header[8] = Word(appended.size());
    header[9] = address(copied.data());
    header[10] = Word(copied.size());
  }
  /** Publishes visible changes and acknowledgement Gossip. */
  [[gnu::always_inline]] void expose_result(bool binary, bool tuple) {
    if (binary)
      expose_binary(result.gossip, tuple);
    else
      expose(result.gossip, tuple);
    header[3] = address(result.changes.data());
    header[4] = Word(result.changes.size());
    header[5] = address(gossip.data());
    header[6] = Word(gossip.size());
  }
};
static_assert(sizeof(Span) == 12 && sizeof(EntryView) == 16 && sizeof(Splice) == 20);
Output out;
std::vector<Word> decoded_acknowledgement;
WordTable session_ids;
std::vector<Word> snapshot_attachments;
std::span<const std::uint8_t> snapshot_bytes;
Word snapshot_flags{};
Word snapshot_attachment{};
// Last-seen caching avoids repeated hash inserts in same-Session document runs.
Word registered_session{}, registered_anchor{};
void register_sessions(const Coordinates &c) {
  if (c.session != registered_session) {
    session_ids.set({.session = c.session}, 1);
    registered_session = c.session;
  }
  if (c.anchor_session != registered_anchor) {
    session_ids.set({.session = c.anchor_session}, 1);
    registered_anchor = c.anchor_session;
  }
}
Word random_state = 0x9e3779b9;
// Zero belongs to the virtual root; imported Session identities cannot seed new local clocks.
Word next_session() {
  Word id;
  do {
    random_state ^= random_state << 13;
    random_state ^= random_state >> 17;
    random_state ^= random_state << 5;
    id = random_state;
  } while (!id || session_ids.contains(id));
  return id;
}
// Bounds-checked numeric reader. Tuple and Frame semantics remain native;
// JavaScript only validates external value types before uint32 conversion.
struct Reader {
  std::size_t position{};
  Word bindings{};
  bool valid = true;
  bool tuple = false;
  bool importing = true;
  Word capacity = UINT32_MAX, extent = 0;
  std::pair<Insertion, std::span<const Word>> invalid() {
    valid = false;
    return {};
  }
  /** Replays one shared coordinate stream against independent Footage bindings. */
  [[gnu::noinline]] void edit_batch(Projection &projection, Result &result, bool binary,
                                    Word &consumed) {
    const auto tag = word(), size = word(), content = word(), extent = word();
    const auto annotated = tag >= 11;
    const auto attachment_base = annotated ? word() : 0;
    const auto attachment_count = annotated ? word() : 0;
    const auto words = (std::uint64_t(size) + 3) / 4;
    if (!valid || size < 3 || words > input.size() - position) {
      valid = false;
      return;
    }
    const std::span bytes(reinterpret_cast<const std::uint8_t *>(input.data() + position), size);
    position += std::size_t(words);
    WordsReader<> header(bytes);
    const auto marker = header.byte(), format = header.byte();
    if (marker != 255 || format < 4 || format > 9 || (format >= 8) != annotated) {
      valid = false;
      return;
    }
    const auto packed = header.uint(), positives = packed >> 2, used = packed & 3;
    std::array<Word, 2> authors{};
    for (Word sign = 0; sign < 2; ++sign)
      if (used & (Word(1) << sign)) {
        authors[sign] = header.session();
        if (!authors[sign])
          header.valid = false;
      }
    const auto implicit = format == 6 || format == 7;
    const auto author = implicit ? header.uint() : 0;
    const auto reports = implicit ? 0 : header.uint();
    if (!header.valid || reports > header.remaining()) {
      valid = false;
      return;
    }
    for (Word i = 0; i < reports; ++i) {
      const auto count = header.uint();
      if (!header.valid || !count || !(count & 1) || count > header.remaining()) {
        valid = false;
        return;
      }
      decoded_acknowledgement.clear();
      decoded_acknowledgement.push_back(header.uint());
      for (Word at = 1; at < count; at += 2) {
        decoded_acknowledgement.push_back(header.session());
        decoded_acknowledgement.push_back(header.uint());
      }
      if (!header.valid) {
        valid = false;
        return;
      }
      projection.frontier.observe(decoded_acknowledgement);
    }
    if (implicit) {
      const std::array admission{author};
      projection.frontier.observe(admission);
    }
    std::vector<Word> attachments;
    if (annotated) {
      if (positives > header.remaining()) {
        valid = false;
        return;
      }
      attachments.reserve(positives);
      for (Word i = 0; i < positives; ++i) {
        const auto value = header.uint();
        if (value > attachment_count) {
          valid = false;
          return;
        }
        attachments.push_back(value ? attachment_base + value : 0);
      }
      if (!header.valid) {
        valid = false;
        return;
      }
    }
    BatchReader reader(bytes.subspan(header.position), authors);
    const auto records = reader.records();
    if (!reader.valid || positives > records || (positives && !(used & 1)) ||
        (records > positives && !(used & 2)) || (implicit && records == positives) ||
        records > std::vector<Insertion>{}.max_size()) {
      valid = false;
      return;
    }
    Word offset = 0, bindings = 0, positive = 0, negative_end = 0;
    for (Word i = 0; i < records; ++i) {
      const auto c = reader.coordinates(records - i);
      if (!reader.valid || ((format & 1) && c.diff > 0 && c.diff != 1) ||
          (c.diff > 0 && (positive == positives || Word(c.diff) > UINT32_MAX - offset)) ||
          (projection.tuple && !projection.tuple->valid(c, projection.containment))) {
        valid = false;
        return;
      }
      Insertion insertion{c, 0, (format & 1) && (tag == 8 || tag == 12) ? 0 : offset};
      insertion.footage_state = FootageState::Retained;
      insertion.string_content = tag == 8 || tag == 12;
      if (c.diff > 0) {
        ++positive;
        if (offset < extent || annotated) {
          insertion.content = content + bindings++;
          consumed = std::max(consumed, insertion.content);
          if (annotated && attachments[positive - 1])
            out.attachments.push_back({insertion.content, attachments[positive - 1]});
        }
        offset += Word(c.diff);
      } else
        negative_end = c.start - c.diff;
      register_sessions(c);
      projection.apply(insertion, result, binary);
    }
    valid = reader.valid && !reader.remaining() && positive == positives;
    if (valid && implicit) {
      const std::array frontier{author, authors[1], negative_end};
      projection.frontier.observe(frontier);
    }
    if (valid)
      for (Word at = bindings; at < (annotated ? positives : std::min(positives, extent)); ++at)
        released.push_back({content + at, 0, 0});
  }
  /** Applies one byte packet containing only masks and their author's final frontier. */
  void removal_batch(Projection &projection, Result &result, bool binary) {
    const auto size = input[position + 1];
    const auto words = (std::uint64_t(size) + 3) / 4;
    if (words > input.size() - position - 3) {
      valid = false;
      return;
    }
    const auto *bytes = reinterpret_cast<const std::uint8_t *>(input.data() + position + 3);
    position += 3 + std::size_t(words);
    WordsReader<true> reader({bytes, size});
    reader.position = 2;
    reader.compact = true;
    const auto count = reader.uint(), actor = reader.uint();
    if (!reader.valid || !count || count > std::vector<Insertion>{}.max_size()) {
      valid = false;
      return;
    }
    Coordinates last;
    for (Word i = 0; i < count; ++i) {
      const auto c = reader.coordinates(count - i);
      if (!reader.valid || c.diff >= 0 ||
          (projection.tuple && !projection.tuple->valid(c, projection.containment))) {
        valid = false;
        return;
      }
      register_sessions(c);
      projection.apply({c, 0}, result, binary);
      last = c;
    }
    valid = reader.valid && !reader.remaining();
    if (valid) {
      const std::array frontier{actor, last.session, last.start - last.diff};
      projection.frontier.observe(frontier);
    }
  }
  Word word() {
    if (position >= input.size()) {
      valid = false;
      return 0;
    }
    return input[position++];
  }
  // Compact lanes fit V8 small integers; an escape retains the full uint32 bit pattern.
  Word snapshot_word() {
    const auto value = word();
    if (value != 0x3fffffffu)
      return value;
    const auto low = word(), high = word();
    if ((low | high) > 0xffffu)
      valid = false;
    return low | (high << 16);
  }
  Word session() {
    const auto low = word(), high = word();
    if ((low | high) > 0xffffu)
      valid = false;
    return low | (high << 16);
  }
  // Six control bits mark explicit fields; higher bits inline a 24-bit anchorStart.
  // Omitted fields are predictions, never new canonical coordinates.
  Coordinates snapshot_coordinates(const Coordinates &previous) {
    const auto control = word();
    if (control > 0x3fffffffu)
      valid = false;
    Coordinates c;
    c.session = control & 1 ? session() : previous.session;
    c.anchor_session = control & 2 ? session() : c.session;
    c.start =
        control & 4 ? snapshot_word()
        : c.session != previous.session
            ? 0
            : previous.start + (previous.diff < 0 ? Word(-previous.diff) : Word(previous.diff)) + 1;
    c.anchor_start = control & 8 ? snapshot_word() : control >> 6;
    c.anchor_diff = control & 16 ? snapshot_word() : 1;
    if (control & 32) {
      const auto diff = snapshot_word();
      c.diff = std::bit_cast<std::int32_t>((diff >> 1) ^ (0u - (diff & 1)));
    } else
      c.diff = 1;
    return c;
  }
  // A rejected descriptor stops application at this entry while preserving its valid prefix.
  // Acknowledgements borrow the input until the current synchronous call returns.
  std::pair<Insertion, std::span<const Word>> entry() {
    const auto tag = word();
    const auto count = word(), content = word();
    // Byte input tags: 4 array Insertion, 5 text Insertion, 6 ACK; count is bytes.
    if (tag >= 4 && tag <= 6) {
      const auto words = (std::uint64_t(count) + 3) / 4;
      if (words > input.size() - position)
        return invalid();
      const auto *bytes = reinterpret_cast<const std::uint8_t *>(input.data() + position);
      WordsReader<> reader({bytes, count});
      position += std::size_t(words);
      if (tag == 6) {
        if (!count)
          return invalid();
        decoded_acknowledgement.clear();
        decoded_acknowledgement.push_back(reader.uint());
        while (reader.valid && reader.remaining()) {
          decoded_acknowledgement.push_back(reader.session());
          decoded_acknowledgement.push_back(reader.uint());
        }
        if (!reader.valid)
          return invalid();
        return {{}, decoded_acknowledgement};
      }
      const auto combined = count && bytes[0] == 255;
      reader.position = combined;
      const auto c = reader.coordinates();
      if (combined) {
        if (c.diff >= 0)
          return invalid();
        const auto actor = reader.uint();
        decoded_acknowledgement = {actor, c.session, c.start - c.diff};
      }
      if (!reader.valid || reader.remaining())
        return invalid();
      register_sessions(c);
      Insertion insertion{c, content};
      insertion.footage_state = FootageState::Retained;
      insertion.string_content = tag == 5;
      return {insertion,
              combined ? std::span<const Word>(decoded_acknowledgement) : std::span<const Word>{}};
    }
    if (count > input.size() - position)
      return invalid();
    const auto data = input.subspan(position, count);
    position += count;
    if (tag == 1) {
      if (!count || !(count & 1))
        return invalid();
      return {{}, data};
    } else if (tag == 0 || tag == 3) {
      if (count != 6)
        return invalid();
      Coordinates c{data[0], data[1], data[2],
                    data[3], data[4], std::bit_cast<std::int32_t>(data[5])};
      if (!c.diff || c.diff == std::numeric_limits<std::int32_t>::min())
        return invalid();
      register_sessions(c);
      Insertion insertion{c, content};
      insertion.footage_state = FootageState::Retained;
      if (tag == 3) [[unlikely]]
        insertion.string_content = true;
      return {insertion, {}};
    } else
      return invalid();
  }
  bool append_coordinates(const Coordinates &c, Word content, Word &offset,
                          std::vector<Insertion> &insertions) {
    if (!valid || !c.diff || c.diff == std::numeric_limits<std::int32_t>::min() ||
        (tuple && ((c.diff > 0 && c.anchor_diff >= extent) || (c.diff != 1 && c.diff != -1) ||
                   (c.diff > 0 && (c.anchor_session | c.anchor_start))))) {
      valid = false;
      return false;
    }
    if (importing)
      register_sessions(c);
    if (c.diff > 0 && !snapshot_attachments.empty() && bindings >= snapshot_attachments.size()) {
      valid = false;
      return false;
    }
    const auto annotation =
        c.diff > 0
            ? snapshot_attachments.empty() ? snapshot_attachment : snapshot_attachments[bindings]
            : 0;
    insertions.push_back({c, c.diff > 0 ? content + bindings++ : 0, offset});
    if (importing)
      if (annotation)
        out.attachments.push_back({insertions.back().content, annotation});
    insertions.back().footage_state = FootageState::Retained;
    if (c.diff > 0)
      offset += Word(c.diff);
    return true;
  }
  std::pair<std::vector<Insertion>, std::vector<Acknowledgement>> binary_sequence(Word content) {
    std::vector<Insertion> insertions;
    std::vector<Acknowledgement> frontiers;
    if (input.empty() || input[0] > (input.size() - 1) * sizeof(Word)) {
      valid = false;
      return {};
    }
    if (!input[0])
      return {};
    WordsReader<true> reader(
        snapshot_bytes.empty()
            ? std::span<const std::uint8_t>{reinterpret_cast<const std::uint8_t *>(input.data() +
                                                                                   1),
                                            input[0]}
            : snapshot_bytes);
    const auto records = reader.records();
    const auto header = reader.byte();
    tuple = header & 128;
    reader.compact = (header & 63) == 3;
    if (((header & 63) != 1 && !reader.compact) || (!tuple && (header & 64))) {
      valid = false;
      return {};
    }
    if (tuple) {
      if (header & 64)
        capacity = extent = reader.uint();
      else
        extent = reader.uint();
    }
    const auto actors = reader.uint();
    if (!reader.valid || actors > reader.remaining()) {
      valid = false;
      return {};
    }
    for (Word i = 0; i < actors; ++i) {
      const auto count = reader.uint();
      if (!reader.valid || !count || !(count & 1) || count > reader.remaining()) {
        valid = false;
        return {};
      }
      auto &a = frontiers.emplace_back();
      a.reserve(count);
      a.push_back(reader.uint());
      for (Word n = 1; n < count; n += 2) {
        a.push_back(reader.session());
        a.push_back(reader.uint());
      }
    }
    if (!reader.valid || (!reader.compact && records > reader.remaining()) ||
        records > insertions.max_size()) {
      valid = false;
      return {};
    }
    insertions.reserve(records);
    Word offset = 0;
    for (Word i = 0; i < records; ++i) {
      const auto c = reader.coordinates(records - i);
      valid = reader.valid;
      if (!append_coordinates(c, content, offset, insertions))
        return {};
    }
    if (!reader.valid || reader.remaining()) {
      valid = false;
      return {};
    }
    return {std::move(insertions), std::move(frontiers)};
  }
  std::pair<std::vector<Insertion>, std::vector<Acknowledgement>> sequence(Word content,
                                                                           bool binary = false) {
    if (binary)
      return binary_sequence(content);
    std::vector<Insertion> insertions;
    std::vector<Acknowledgement> frontiers;
    if (input.empty())
      return {std::move(insertions), std::move(frontiers)};
    if (input[0] == UINT32_MAX) {
      tuple = true;
      if (input.size() < 5 || input[1] != 1) {
        valid = false;
        return {};
      }
      capacity = input[2];
      extent = input[3];
      if (capacity != UINT32_MAX && extent != capacity) {
        valid = false;
        return {};
      }
      input = input.subspan(4);
    }
    auto end = word();
    // Plain metadata begins with the ACK end offset; zero introduces the compact header.
    const auto packed = end == 0;
    Word records = 0;
    if (packed) {
      end = word();
      records = word();
    }
    if (end < position || end > input.size() ||
        (packed ? records > input.size() - end : (input.size() - end) % 6 != 0)) {
      valid = false;
      return {};
    }
    while (position < end) {
      const auto count = word();
      if (!count || !(count & 1) || count > end - position) {
        valid = false;
        return {};
      }
      if (packed) {
        auto &a = frontiers.emplace_back();
        a.reserve(count);
        for (Word i = 0; i < count; ++i)
          a.push_back(snapshot_word());
        if (!valid || position > end) {
          valid = false;
          return {};
        }
      } else {
        frontiers.emplace_back(input.begin() + position, input.begin() + position + count);
        position += count;
      }
    }
    if (!packed)
      records = Word((input.size() - end) / 6);
    insertions.reserve(records);
    // Footage is one flat JS array. Only positive roots receive distinct tokens,
    // and their content_start advances by each original positive Frame extent.
    Word offset = 0;
    Coordinates previous;
    for (Word i = 0; i < records; ++i) {
      Coordinates c;
      if (packed)
        c = snapshot_coordinates(previous);
      else {
        const auto data = input.subspan(position, 6);
        c = {data[0], data[1], data[2], data[3], data[4], std::bit_cast<std::int32_t>(data[5])};
        position += 6;
      }
      if (!append_coordinates(c, content, offset, insertions))
        return {};
      previous = c;
    }
    if (position != input.size()) {
      valid = false;
      return {};
    }
    return {std::move(insertions), std::move(frontiers)};
  }
};
bool read_attachment_header(bool binary, Word values) {
  snapshot_attachments.clear();
  snapshot_bytes = {};
  snapshot_flags = 0;
  snapshot_attachment = 0;
  if (binary) {
    if (input.empty() || input[0] > (input.size() - 1) * 4)
      return !values;
    const std::span bytes(reinterpret_cast<const std::uint8_t *>(input.data() + 1), input[0]);
    if (bytes.size() < 2 || bytes[0] != 255 || bytes[1] != 3)
      return !values;
    WordsReader<true> reader(bytes);
    reader.position = 2;
    snapshot_flags = reader.uint();
    const auto payloads = reader.uint(), count = reader.uint();
    if (!attachments_enabled || snapshot_flags > 1 || payloads != values ||
        count > reader.remaining())
      return false;
    snapshot_attachments.reserve(count);
    for (Word i = 0; i < count; ++i) {
      const auto index = reader.uint();
      if (index > values)
        return false;
      snapshot_attachments.push_back(index);
    }
    if (!reader.valid || !reader.remaining())
      return false;
    snapshot_bytes = bytes.subspan(reader.position);
  } else {
    if (input.size() < 2 || input[0] != 0 || input[1] != 0)
      return !values;
    if (!attachments_enabled || input.size() < 5 || input[2] > 1 || input[3] != values ||
        input[4] > input.size() - 5)
      return false;
    snapshot_flags = input[2];
    const auto count = input[4];
    snapshot_attachments.assign(input.begin() + 5, input.begin() + 5 + count);
    for (auto index : snapshot_attachments)
      if (index > values)
        return false;
    input = input.subspan(5 + count);
  }
  if (snapshot_attachments.empty()) {
    if (values > 1)
      return false;
    snapshot_attachment = values;
  }
  snapshot_flags |= 2;
  return true;
}
} // namespace
} // namespace sequencer

extern "C" {
#ifdef __EMSCRIPTEN__
/** Returns live allocator bytes, excluding unused linear-memory capacity. */
EMSCRIPTEN_KEEPALIVE std::uint32_t runtime_allocated() { return mallinfo().uordblks; }
#endif
/** Seeds the local Session generator once per module.
 * @param seed JavaScript entropy; zero maps to a nonzero generator state.
 */
EMSCRIPTEN_KEEPALIVE void runtime_seed(std::uint32_t seed) {
  sequencer::random_state = seed ? seed : 1;
}
/** Reserves writable numeric input; memory growth may invalidate the previous heap view.
 * @param count Required word count, not bytes.
 * @return Borrowed input buffer for the next dispatch.
 */
EMSCRIPTEN_KEEPALIVE std::uint32_t *runtime_reserve(std::uint32_t count) {
  using namespace sequencer;
  if (input_capacity < count) {
    const auto capacity = std::max(count, input_capacity * 2);
    input_buffer = std::make_unique_for_overwrite<Word[]>(capacity);
    input_capacity = capacity;
  }
  return input_buffer.get();
}
/** Inspects stable indices without applying external data.
 * @param id Live Projection handle.
 * @param kind Zero queries tuple mode; 1/2 inspect numeric/byte Insertions, 4/5 snapshots.
 * @param pointer Input byte address, using the dispatch buffer layout.
 * @param count Input word count.
 * @param payloads Number of attachment values accompanying the input.
 * @return Tuple mode for kind zero; otherwise a borrowed [rows pointer, row count], or null.
 */
EMSCRIPTEN_KEEPALIVE std::uint32_t runtime_validation(std::uint32_t id, std::uint32_t kind,
                                                      std::uint32_t pointer, std::uint32_t count,
                                                      std::uint32_t payloads) {
  using namespace sequencer;
  if (id >= projections.size() || !projections[id])
    return 0;
  const auto &projection = *projections[id];
  if (!kind)
    return bool(projection.tuple);
  if (!projection.tuple)
    return 0;
  // Rows contain stable index, flat Footage offset and one-based attachment reference.
  static std::vector<std::array<Word, 3>> rows;
  static std::array<Word, 2> view;
  rows.clear();
  input = {reinterpret_cast<const Word *>(std::uintptr_t(pointer)), count};
  try {
    if (kind >= 4) {
      attachments_enabled = true;
      if (!read_attachment_header(kind == 5, payloads))
        return 0;
      Reader reader;
      reader.importing = false;
      const auto [insertions, frontiers] = reader.sequence(1, kind == 5);
      if (!reader.valid || !reader.tuple || reader.capacity != projection.tuple->capacity)
        return 0;
      Word positive = 0;
      for (const auto &insertion : insertions)
        if (insertion.coordinates.diff > 0) {
          const auto annotation =
              snapshot_attachments.empty() ? snapshot_attachment : snapshot_attachments[positive];
          rows.push_back({insertion.coordinates.anchor_diff, insertion.content_start, annotation});
          ++positive;
        }
    } else if (kind == 1) {
      if (input.size() != 6)
        return 0;
      const Coordinates c{input[0], input[1], input[2],
                          input[3], input[4], std::bit_cast<std::int32_t>(input[5])};
      if (c.diff > 0) {
        if (!projection.tuple->valid(c, projection.containment))
          return 0;
        rows.push_back({c.anchor_diff, 0, 0});
      }
    } else {
      if (input.empty() || input[0] > (input.size() - 1) * 4)
        return 0;
      const std::span bytes(reinterpret_cast<const std::uint8_t *>(input.data() + 1), input[0]);
      WordsReader<> header(bytes);
      if (bytes.size() >= 2 && bytes[0] == 255 && bytes[1] >= 4 && bytes[1] <= 9) {
        header.position = 2;
        const auto format = bytes[1];
        const auto packed = header.uint(), positives = packed >> 2;
        std::array<Word, 2> authors{};
        for (Word sign = 0; sign < 2; ++sign)
          if (packed & (Word(1) << sign))
            authors[sign] = header.session();
        const auto implicit = format == 6 || format == 7;
        const auto reports = implicit ? (header.uint(), 0) : header.uint();
        if (!header.valid || reports > header.remaining())
          return 0;
        for (Word i = 0; i < reports; ++i) {
          const auto size = header.uint();
          if (!size || !(size & 1) || size > header.remaining())
            return 0;
          header.uint();
          for (Word at = 1; at < size; at += 2) {
            header.session();
            header.uint();
          }
        }
        std::vector<Word> annotations;
        if (format >= 8) {
          if (positives > header.remaining())
            return 0;
          for (Word i = 0; i < positives; ++i) {
            const auto annotation = header.uint();
            if (annotation > payloads)
              return 0;
            annotations.push_back(annotation);
          }
        }
        if (!header.valid)
          return 0;
        BatchReader reader(bytes.subspan(header.position), authors);
        const auto records = reader.records();
        if (!reader.valid || positives > records)
          return 0;
        Word offset = 0;
        for (Word i = 0; i < records; ++i) {
          const auto c = reader.coordinates(records - i);
          if (!reader.valid)
            return 0;
          if (c.diff > 0) {
            if (offset >= positives || !projection.tuple->valid(c, projection.containment))
              return 0;
            rows.push_back({c.anchor_diff, offset, annotations.empty() ? 0 : annotations[offset]});
            ++offset;
          }
        }
        if (reader.remaining() || offset != positives)
          return 0;
      } else {
        header.position = !bytes.empty() && bytes[0] == 255;
        const auto c = header.coordinates();
        if (!header.valid)
          return 0;
        if (c.diff > 0) {
          if (header.remaining() || !projection.tuple->valid(c, projection.containment))
            return 0;
          rows.push_back({c.anchor_diff, 0, 0});
        }
      }
    }
    view = {address(rows.data()), Word(rows.size())};
    return address(view.data());
  } catch (...) {
    return 0;
  }
}
/** Allocates independent native history in the shared module.
 * @param id JavaScript-assigned Projection handle.
 * @param actor Actor used for Acknowledgements.
 * @param tuple Whether indices identify stable registers.
 * @param capacity Fixed register count, or UINT32_MAX for dynamic growth.
 */
EMSCRIPTEN_KEEPALIVE [[gnu::noinline]] void runtime_create(std::uint32_t id, std::uint32_t actor,
                                                           bool tuple, std::uint32_t capacity) {
  using namespace sequencer;
  if (projections.size() <= id)
    projections.resize(std::size_t(id) + 1);
  projections[id] =
      std::make_unique<Projection>(actor, next_session(), next_session(), tuple, capacity);
}
/** Releases the native history at a handle, including its pending dependencies.
 * @param id Handle to release; absent handles are harmless.
 */
void runtime_destroy(std::uint32_t id) {
  if (id < sequencer::projections.size())
    sequencer::projections[id].reset();
}

/** Opens temporary replication output.
 * @param id Live Projection handle.
 * @param require_tuple Bit 0 excludes ordinary sequence Projections.
 * @return Collector handle, zero when excluded, or UINT32_MAX on failure.
 */
EMSCRIPTEN_KEEPALIVE std::uint32_t runtime_batch_begin(std::uint32_t id,
                                                       std::uint32_t require_tuple) {
  using namespace sequencer;
  try {
    const auto &p = *projections[id];
    if ((require_tuple & 1) && !p.tuple)
      return 0;
    return address(new Batch(id, p.increase_clock[0], p.decrease_clock[0]));
  } catch (...) {
    return UINT32_MAX;
  }
}
/** Collects a previously authored Insertion without applying its Footage twice.
 * @param handle Open collector handle.
 * @param pointer Borrowed coordinates encoded by this runtime.
 * @param size Encoded byte count.
 * @param attachment Outgoing payload index, or zero when absent.
 */
EMSCRIPTEN_KEEPALIVE void runtime_batch_append(std::uint32_t handle, std::uint32_t pointer,
                                               std::uint32_t size, std::uint32_t attachment) {
  // A second edit promotes the first ordinary Insertion into the shared stream.
  // This input was authored by this runtime; no content is applied a second time.
  sequencer::WordsReader<> reader({reinterpret_cast<const std::uint8_t *>(pointer), size});
  reinterpret_cast<sequencer::Batch *>(handle)->append(reader.coordinates(), attachment);
}
/** Authors one edit in an open batch.
 * @param handle Open collector handle.
 * @param operation Opcode and Footage flags.
 * @param count Frame count; its high bit marks immutable UTF-16 input.
 * @param content Incoming JavaScript Footage token.
 * @param start First affected position, or UINT32_MAX for the default.
 * @param end Inclusive removal end, or UINT32_MAX for the visible end.
 * @param bindings First unused JavaScript Footage token.
 * @param attachment Outgoing payload index, or zero when absent.
 * @return One when no effects need consumption, a borrowed effect header, or zero on failure.
 */
EMSCRIPTEN_KEEPALIVE std::uint32_t runtime_batch_edit(std::uint32_t handle, std::uint32_t operation,
                                                      std::uint32_t count, std::uint32_t content,
                                                      std::uint32_t start, std::uint32_t end,
                                                      std::uint32_t bindings,
                                                      std::uint32_t attachment) {
  using namespace sequencer;
  attachments_enabled = operation & 64;
  const auto separate = operation & 32;
  operation &= 31;
  next_content = bindings;
  released.clear();
  copied.clear();
  appended.clear();
  try {
    auto &batch = *reinterpret_cast<Batch *>(handle);
    auto &p = *projections[batch.projection];
    if (separate)
      p.last_insert = none;
    const auto text = bool(count & 0x80000000u);
    count &= 0x7fffffffu;
    if (operation == 2) {
      if (p.tuple && count > 1)
        batch.append(p.insert_batch(count, content, start, text), attachment);
      else
        batch.append(p.insert(count, content, start, text).coordinates, attachment);
    } else if (operation == 5)
      batch.append(p.remove(start == UINT32_MAX ? 0 : start,
                            end == UINT32_MAX ? std::int64_t(p.length()) - 1 : end));
    else
      batch.append(p.replace(count, content, start == UINT32_MAX ? 0 : start,
                             end == UINT32_MAX ? std::int64_t(p.length()) - 1 : end, text),
                   attachment);
    if (released.empty() && copied.empty() && appended.empty())
      return 1;
    out.header = {6};
    out.expose_effects();
    return address(out.header.data());
  } catch (...) {
    return 0;
  }
}
/** Finishes replication output or discards it after a callback failure.
 * @param handle Collector to finish and release.
 * @param commit Whether to return Gossip; completed edits remain applied either way.
 * @return Borrowed prefix/body pointer-count pairs, or nullptr on discard or failure.
 */
EMSCRIPTEN_KEEPALIVE const std::uint32_t *runtime_batch_end(std::uint32_t handle, bool commit) {
  using namespace sequencer;
  const std::unique_ptr<Batch> batch(reinterpret_cast<Batch *>(handle));
  if (!commit)
    return nullptr;
  try {
    out.header = {};
    if (!batch->empty()) {
      batch->finish(out.sequence.bytes);
      out.bytes.swap(batch->bytes);
      out.header = {address(out.sequence.bytes.data()), Word(out.sequence.bytes.size()),
                    address(out.bytes.data()), Word(out.bytes.size())};
    }
    return out.header.data();
  } catch (...) {
    return nullptr;
  }
}

/** Applies one staged batch packet without entering general operation dispatch.
 * @param id Live Projection handle.
 * @param pointer Staged numeric input address.
 * @param count Input word count.
 * @param options Bit 0 requests byte Gossip; bit 6 enables Footage attachments.
 * @param bindings First unused JavaScript Footage token.
 * @return Borrowed result header; kind zero reports rejected input.
 */
EMSCRIPTEN_KEEPALIVE const std::uint32_t *
runtime_apply_batch(std::uint32_t id, std::uint32_t pointer, std::uint32_t count,
                    std::uint32_t options, std::uint32_t bindings) {
  using namespace sequencer;
  attachments_enabled = options & 64;
  const auto binary = bool(options & 1);
  out.attachments.clear();
  next_content = bindings;
  input = {reinterpret_cast<const Word *>(pointer), count};
  auto &p = *projections[id];
  released.clear();
  copied.clear();
  appended.clear();
  out.result.changes.clear();
  out.result.gossip.clear();
  out.header = {4};
  try {
    Reader reader;
    reader.word();
    reader.edit_batch(p, out.result, binary, out.header[11]);
    if (!reader.valid)
      out.header[0] = 0;
    else
      out.expose_result(binary, bool(p.tuple));
  } catch (...) {
    out.header[0] = 0;
  }
  out.expose_effects();
  out.header[12] = address(out.attachments.data());
  out.header[13] = Word(out.attachments.size());
  return out.header.data();
}

/** Executes a general operation and exposes output until the next native call.
 * @param operation Opcode; bits 5, 6 and 7 select a separate root, attachments and byte output.
 * @param id Live Projection handle, or the handle to create or destroy.
 * @param arg0 First operation-specific scalar.
 * @param arg1 Second scalar, including the first content token for snapshot input.
 * @param arg2 Third scalar, including snapshot shape, text and byte-input flags.
 * @param input_or_end Numeric input address, or the inclusive replacement end.
 * @param count Input word count.
 * @return Fifteen-word output header with byte pointers and element counts.
 */
EMSCRIPTEN_KEEPALIVE std::uint32_t *runtime_dispatch(std::uint32_t operation, std::uint32_t id,
                                                     std::uint32_t arg0, std::uint32_t arg1,
                                                     std::uint32_t arg2, std::uint32_t input_or_end,
                                                     std::uint32_t count) {
  using namespace sequencer;
  const auto binary = bool(operation & 128);
  attachments_enabled = operation & 64;
  const auto separate = operation & 32;
  operation &= 31;
  out.attachments.clear();
  if (operation == 1)
    next_content = arg0;
  else if (operation == 5)
    next_content = arg2;
  else if (operation == 6)
    next_content = arg1 + Word((arg0 & 0x7fffffffu) != 0);
  input = {count ? reinterpret_cast<const Word *>(input_or_end) : nullptr, count};
  // Result kinds: 0 rejected, 2 Gossip, 4 Result,
  // 5 Sequence, 6 void, 7 local operation error.
  out.header = {6, 0, 0, 0, 0, 0, 0};
  if (operation == 11) {
    runtime_destroy(id);
    return out.header.data();
  }
  Word annotation_values = 0;
  if (operation == 0 || operation == 4) {
    if (attachments_enabled) {
      if (input.empty()) {
        out.header[0] = operation == 0 ? 7 : 0;
        return out.header.data();
      }
      annotation_values = input.front();
      input = input.subspan(1);
    }
  }
  bool configured = false, tuple_enabled = false;
  Word tuple_capacity = UINT32_MAX;
  if (operation == 0 && (arg2 & 2)) {
    if (input.size() < 2) {
      out.header[0] = 7;
      return out.header.data();
    }
    configured = true;
    tuple_enabled = input[0] != 0;
    tuple_capacity = input[1];
    input = input.subspan(2);
  }
  if ((operation == 0 || operation == 4) && !read_attachment_header(arg2 & 8, annotation_values)) {
    out.header[0] = operation == 0 ? 7 : 0;
    return out.header.data();
  }
  if (operation == 0) {
    if (!configured && input.size() >= 4 && input[0] == UINT32_MAX) {
      tuple_enabled = true;
      tuple_capacity = input[2];
    } else if (!configured && (arg2 & 8) && input.size() >= 2 && input[0] &&
               input[0] <= (input.size() - 1) * sizeof(Word)) {
      WordsReader<> reader(
          snapshot_bytes.empty()
              ? std::span<const std::uint8_t>{reinterpret_cast<const std::uint8_t *>(input.data() +
                                                                                     1),
                                              input[0]}
              : snapshot_bytes);
      const auto header = reader.byte();
      tuple_enabled = header & 128;
      if (tuple_enabled && (header & 64))
        tuple_capacity = reader.uint();
    }
    runtime_create(id, arg0, tuple_enabled, tuple_capacity);
  }
  if (id >= projections.size() || !projections[id]) {
    out.header = {7, 0, 0, 1, 0, 0, 0};
    return out.header.data();
  }
  auto &p = *projections[id];
  if (separate)
    p.last_insert = none;
  released.clear();
  appended.clear();
  copied.clear();
  Word kind = 6;
  try {
    switch (operation) {
    case 0: {
      Reader r;
      auto [g, f] = r.sequence(arg1, arg2 & 8);
      if (!(arg2 & 1) || !r.valid ||
          (configured && ((r.tuple && (!tuple_enabled || r.capacity != tuple_capacity)) ||
                          (!r.tuple && !g.empty() && tuple_enabled))) ||
          (!configured && r.tuple != bool(p.tuple))) {
        kind = 7;
        out.header[3] = 2;
        break;
      }
      if (!snapshot_attachments.empty() && r.bindings != snapshot_attachments.size()) {
        kind = 7;
        break;
      }
      const auto shared =
          (!annotation_values || snapshot_attachment) && !p.tuple && r.bindings >= 64;
      if (shared && snapshot_attachment)
        out.attachments = {{arg1, snapshot_attachment}};
      p.shared_content_count = shared ? r.bindings : 0;
      out.header[11] = r.bindings | (shared ? 0x80000000u : 0);
      next_content = arg1 + (shared ? 1 : r.bindings);
      if (shared || (arg2 & 4))
        for (auto &insertion : g) {
          if (shared && insertion.content) {
            insertion.content = arg1;
            insertion.shared_content = true;
          }
          if (arg2 & 4)
            insertion.string_content = true;
        }
      // Hydrated identities must not collide with freshly selected authoring clocks.
      for (const auto &e : g) {
        const auto c = e.coordinates;
        for (auto *clock : {&p.increase_clock, &p.decrease_clock})
          if ((*clock)[0] == c.session || (*clock)[0] == c.anchor_session)
            (*clock)[0] = next_session();
      }
      if (p.tuple && r.tuple)
        p.frame_count = r.extent;
      p.hydrate(g, f);
      break;
    }
    case 1: {
      Reader r;
      const auto n = r.word();
      out.result.changes.clear();
      out.result.gossip.clear();
      kind = 4;
      for (Word i = 0; i < n; ++i) {
        if (r.position < input.size() && (input[r.position] == 7 || input[r.position] == 8 ||
                                          input[r.position] == 11 || input[r.position] == 12)) {
          r.edit_batch(p, out.result, binary, out.header[11]);
          if (!r.valid) {
            kind = 0;
            break;
          }
          continue;
        }
        if (input.size() - r.position >= 4 && (input[r.position] == 4 || input[r.position] == 5) &&
            input[r.position + 1] >= 2 && (input[r.position + 3] & 65535) == 511) {
          r.removal_batch(p, out.result, binary);
          if (!r.valid) {
            kind = 0;
            break;
          }
          continue;
        }
        const auto [insertion, acknowledgement] = r.entry();
        if (!r.valid || (p.tuple && insertion.coordinates.diff &&
                         !p.tuple->valid(insertion.coordinates, p.containment))) {
          kind = 0;
          break;
        }
        // JS can discard bindings allocated for entries after the rejected prefix.
        out.header[11] = std::max(out.header[11], insertion.content);
        if (insertion.coordinates.diff)
          p.apply(insertion, out.result, binary);
        if (!acknowledgement.empty())
          p.frontier.observe(acknowledgement);
      }
      if (!r.valid)
        kind = 0;
      break;
    }
    case 4: {
      Reader r;
      auto [g, f] = r.sequence(arg1, arg2 & 8);
      if (((arg2 & ~8u) != 1 && (arg2 & ~8u) != 5) || !r.valid ||
          (!snapshot_attachments.empty() && r.bindings != snapshot_attachments.size()) ||
          r.tuple != bool(p.tuple) || (r.tuple && r.capacity != p.tuple->capacity)) {
        kind = 0;
        break;
      }
      if (p.tuple) {
        for (const auto &entry : g)
          if (!p.tuple->valid(entry.coordinates, p.containment))
            r.valid = false;
        if (!r.valid) {
          kind = 0;
          break;
        }
      }
      out.header[11] = r.bindings;
      next_content = arg1 + r.bindings;
      if (arg2 & 4)
        for (auto &insertion : g)
          insertion.string_content = true;
      out.result = p.merge(g, f, binary);
      if (p.tuple)
        p.frame_count = std::max(p.frame_count, r.extent);
      kind = 4;
      break;
    }
    case 5:
      out.entries = p.remove(arg0 == UINT32_MAX ? 0 : arg0,
                             arg1 == UINT32_MAX ? std::int64_t(p.length()) - 1 : arg1);
      kind = 2;
      break;
    case 6: {
      out.entries =
          p.replace(arg0 & 0x7fffffffu, arg1, arg2 == UINT32_MAX ? 0 : arg2,
                    input_or_end == UINT32_MAX ? std::int64_t(p.length()) - 1 : input_or_end,
                    arg0 & 0x80000000u);
      kind = 2;
      break;
    }
    case 7:
      p.frontier.retire(arg0);
      break;
    case 8:
      p.sequence(out.sequence, binary);
      kind = 5;
      break;
    default:
      kind = 7;
      out.header[3] = 2;
      break;
    }
  } catch (...) {
    kind = operation == 1 || operation == 4 ? 0 : 7;
    out.header[3] = 2;
  }
  out.header[0] = kind;
  out.expose_effects();
  switch (kind) {
  case 2:
    if (binary)
      out.expose_binary(out.entries, bool(p.tuple));
    else
      out.expose(out.entries, bool(p.tuple));
    out.header[3] = address(out.gossip.data());
    out.header[4] = Word(out.gossip.size());
    break;
  case 4:
    out.expose_result(binary, bool(p.tuple));
    break;
  case 5:
    if (out.sequence.footage.size() == 1 && out.sequence.shared_root) {
      const auto root = out.sequence.shared_root;
      const auto span = out.sequence.footage[0];
      if (p.tuple) {
        auto &version = p.tuple->versions[root - 1];
        if (version.content && !version.string_content) {
          if (version.shared) {
            auto &binding = p.tuple->bindings[p.tuple->binding_index.get(version.content, 0) - 1];
            binding.owned = false;
            out.header[11] = address(&binding.footage_state);
          } else
            out.header[11] = address(&version.footage_state);
        }
      } else {
        auto &source = p.strips.identity[root];
        if (span.content == source.content && !source.string_content) {
          out.header[11] = address(&source.footage_state);
          // Revoke existing write ownership before JavaScript may share this binding.
          // A short input can still share a span shorter than its canonical extent.
          if (!span.start)
            for (auto i = root; i; i = p.strips.fragment[i])
              p.strips.identity[i].content_owned = false;
        }
      }
    }
    out.header[3] =
        binary ? address(out.sequence.bytes.data()) : address(out.sequence.words.data());
    out.header[4] = binary ? Word(out.sequence.bytes.size()) : Word(out.sequence.words.size());
    out.header[12] = address(out.sequence.attachments.data());
    out.header[13] = Word(out.sequence.attachments.size());
    out.header[5] = address(out.sequence.footage.data());
    out.header[6] = Word(out.sequence.footage.size());
    break;
  }
  if (kind != 5) {
    out.header[12] = address(out.attachments.data());
    out.header[13] = Word(out.attachments.size());
    out.header[14] = snapshot_flags;
  }
  return out.header.data();
}
/** Reads maintained visible length through the dedicated scalar path.
 * @param id Live handle; the JavaScript wrapper excludes destroyed instances.
 * @return Visible Frame count.
 */
EMSCRIPTEN_KEEPALIVE std::uint32_t runtime_length(std::uint32_t id) {
  return sequencer::projections[id]->length();
}
} // extern "C"
namespace {
/** Authors local positive Frames without general result descriptors.
 * @param id Live Projection handle.
 * @param count Positive Frame count; its high bit marks immutable UTF-16 input.
 * @param content JavaScript token for the incoming Footage.
 * @param at Visible insertion boundary.
 * @param options Bit 5 prevents extension; bit 6 enables Footage attachment handling.
 * @return Coordinates or a byte pointer/count, plus append target, endpoint and content origin.
 */
template <bool Binary>
const std::uint32_t *insert_result(std::uint32_t id, std::uint32_t count, std::uint32_t content,
                                   std::uint32_t at, std::uint32_t options) {
  using namespace sequencer;
  attachments_enabled = options & 64;
  auto &p = *projections[id];
  if (options & 32)
    p.last_insert = none;
  appended.clear();
  released.clear();
  copied.clear();
  next_content = content + 1;
  const auto text = bool(count & 0x80000000u);
  count &= 0x7fffffffu;
  if (p.tuple && count > 1) {
    out.entries = p.insert_batch(count, content, at, text);
    if constexpr (Binary)
      out.expose_binary(out.entries, true);
    else
      out.expose(out.entries, true);
    out.header = {2, 0, 0, address(out.gossip.data()), Word(out.gossip.size())};
    static std::array<Word, 9> tuple_result;
    tuple_result[6] = UINT32_MAX;
    tuple_result[7] = address(out.header.data());
    return tuple_result.data();
  }
  const auto insertion = p.insert(count, content, at, text);
  static std::array<Word, 9> result;
  if (!appended.empty() && appended.back().prefix != appended.back().target) {
    out.entries = {Entry::insert(insertion)};
    if constexpr (Binary)
      out.expose_binary(out.entries, false);
    else
      out.expose(out.entries, false);
    out.header = {2, 0, 0, address(out.gossip.data()), Word(out.gossip.size())};
    out.expose_effects();
    result[6] = UINT32_MAX;
    result[7] = address(out.header.data());
    return result.data();
  }
  if constexpr (Binary) {
    out.bytes.clear();
    WordsWriter<> writer(out.bytes);
    writer.append(insertion.coordinates);
    result[0] = address(out.bytes.data());
    result[1] = Word(out.bytes.size());
  } else {
    const auto coordinates = std::bit_cast<std::array<Word, 6>>(insertion.coordinates);
    std::copy(coordinates.begin(), coordinates.end(), result.begin());
  }
  result[6] = 0;
  if (!appended.empty()) {
    const auto &append = appended.back();
    result[6] = append.target;
    result[7] = append.at;
    result[8] = append.base;
  }
  return result.data();
}
} // namespace
extern "C" {
/** Authors local Frames through the direct Insertion path.
 * @param id Live Projection handle.
 * @param count Frame count; its high bit marks immutable UTF-16 input.
 * @param content Incoming JavaScript Footage token.
 * @param at Visible insertion boundary.
 * @param options Bit 5 prevents extension; bit 6 enables Footage attachments.
 * @return Borrowed coordinates and extension effects.
 */
EMSCRIPTEN_KEEPALIVE const std::uint32_t *runtime_insert(std::uint32_t id, std::uint32_t count,
                                                         std::uint32_t content, std::uint32_t at,
                                                         std::uint32_t options) {
  return insert_result<false>(id, count, content, at, options);
}
/** Authors local Frames with byte metadata.
 * @param id Live Projection handle.
 * @param count Frame count; its high bit marks immutable UTF-16 input.
 * @param content Incoming JavaScript Footage token.
 * @param at Visible insertion boundary.
 * @param options Bit 5 prevents extension; bit 6 enables Footage attachments.
 * @return Borrowed byte pointer/count and extension effects.
 */
EMSCRIPTEN_KEEPALIVE const std::uint32_t *
runtime_insert_binary(std::uint32_t id, std::uint32_t count, std::uint32_t content,
                      std::uint32_t at, std::uint32_t options) {
  return insert_result<true>(id, count, content, at, options);
}
/** Resolves one visible Frame without materializing a span vector.
 * @param id Live Projection handle.
 * @param at Requested visible position.
 * @return Borrowed [content token, content slot], or nullptr outside the Projection.
 */
EMSCRIPTEN_KEEPALIVE const std::uint32_t *runtime_value(std::uint32_t id, std::uint32_t at) {
  using namespace sequencer;
  auto &p = *projections[id];
  if (at >= p.length())
    return nullptr;
  if (p.tuple) {
    static Span tuple_value;
    tuple_value = p.tuple->value(at);
    return &tuple_value.content;
  }
  const auto frame = p.find_frame(at);
  static std::array<Word, 2> value;
  value = {p.strips.identity[p.gate].content, p.strips.identity[p.gate].content_start + frame};
  return value.data();
}
/** Resolves a visible range without mutation output or input descriptors.
 * @param id Live Projection handle.
 * @param start First included position.
 * @param end Last included position, or UINT32_MAX for the visible end.
 * @return Borrowed [span pointer, span count], or nullptr on native failure.
 */
EMSCRIPTEN_KEEPALIVE const std::uint32_t *runtime_values(std::uint32_t id, std::uint32_t start,
                                                         std::uint32_t end) {
  using namespace sequencer;
  auto &p = *projections[id];
  try {
    p.values(start == UINT32_MAX ? 0 : start, end == UINT32_MAX ? p.length() - 1 : end, out.values);
    static std::array<Word, 2> values;
    values = {address(out.values.data()), Word(out.values.size())};
    return values.data();
  } catch (...) {
    return nullptr;
  }
}
}

extern "C" {
/** Prepends snapshot attachment positions to the existing metadata output.
 * @param flags Whether local edits inherit the preceding Frame's attachment.
 * @param count Staged reference count; zero selects a uniform or absent attachment.
 * @param values Number of payloads in the JavaScript attachment array.
 * @param binary Whether the snapshot uses byte words.
 * @return Updated borrowed output header.
 */
EMSCRIPTEN_KEEPALIVE const std::uint32_t *runtime_snapshot_attachments(std::uint32_t flags,
                                                                       std::uint32_t count,
                                                                       std::uint32_t values,
                                                                       bool binary) {
  using namespace sequencer;
  if (binary) {
    out.bytes.clear();
    WordsWriter<> writer(out.bytes);
    writer.byte(255);
    writer.byte(3);
    writer.uint(flags);
    writer.uint(values);
    writer.uint(count);
    for (Word i = 0; i < count; ++i)
      writer.uint(input_buffer[i]);
    if (out.sequence.bytes.empty())
      out.bytes.insert(out.bytes.end(), {3, 0, 0});
    else
      out.bytes.insert(out.bytes.end(), out.sequence.bytes.begin(), out.sequence.bytes.end());
    out.sequence.bytes.swap(out.bytes);
    out.header[3] = address(out.sequence.bytes.data());
    out.header[4] = Word(out.sequence.bytes.size());
  } else {
    decoded_acknowledgement = {0, 0, flags, values, count};
    if (count)
      decoded_acknowledgement.insert(decoded_acknowledgement.end(), input_buffer.get(),
                                     input_buffer.get() + count);
    decoded_acknowledgement.insert(decoded_acknowledgement.end(), out.sequence.words.begin(),
                                   out.sequence.words.end());
    out.sequence.words.swap(decoded_acknowledgement);
    out.header[3] = address(out.sequence.words.data());
    out.header[4] = Word(out.sequence.words.size());
  }
  return out.header.data();
}
}
