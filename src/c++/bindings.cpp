/**
 * @file
 * Synchronous wasm32 ABI: numeric input, borrowed output views and opaque Footage tokens.
 */
#include "class.hpp"
#include "components/Batch/class.hpp"
#include "components/Preparation/class.hpp"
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
#if __has_feature(address_sanitizer)
#include <sanitizer/allocator_interface.h>
#endif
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
  // Bindings holds hydration's positive-root count and snapshot sharing state.
  std::array<Word, 15> header{};
  std::vector<std::array<Word, 2>> attachments;
  Gossip entries;
  Result result;
  Sequence sequence;
  std::vector<Span> values;
  std::vector<EntryView> gossip;
  std::vector<std::uint8_t> bytes;
  // Descriptor pointers refer to source storage; source must outlive JavaScript consumption.
  [[gnu::always_inline]] std::pair<Word, Word> expose(const Gossip &source, Word mode = 0) {
    expose_binary(source, mode);
    return {address(gossip.data()), Word(gossip.size())};
  }
  [[gnu::noinline]] void expose_binary(const Gossip &source, Word mode) {
    const auto tuple = mode >= 2;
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
        const auto offset =
            mode == 3 ? e.insertion.coordinates.anchor_diff : e.insertion.content_start;
        bytes.resize(bytes.size() + sizeof(offset));
        std::memcpy(bytes.data() + begin, &offset, sizeof(offset));
        begin += sizeof(offset);
      }
      WordsWriter<> writer(bytes);
      if (acknowledgement) {
        const auto author = e.frontier[0];
        writer.uint(author);
        for (;;) {
          if (source[i].acknowledgement_count == 3) {
            const auto session = source[i].frontier[1];
            writer.session(session);
            writer.uint(source[i].frontier[2]);
          }
          if (i + 1 == source.size() || !source[i + 1].acknowledgement_count ||
              source[i + 1].frontier[0] != author)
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
          for (; i < end; ++i) {
            auto coordinates = source[i].insertion.coordinates;
            if (mode == 3)
              coordinates.anchor_diff = 0;
            batch.append(coordinates);
          }
          batch.flush();
        } else {
          const auto &c = e.insertion.coordinates;
          const auto combined = c.diff < 0 && i + 1 < source.size() &&
                                source[i + 1].acknowledgement_count == 3 &&
                                source[i + 1].frontier[1] == c.session &&
                                source[i + 1].frontier[2] == c.start - c.diff;
          if (combined)
            writer.byte(255);
          auto coordinates = e.insertion.coordinates;
          if (mode == 3)
            coordinates.anchor_diff = 0;
          writer.append(coordinates);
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
  [[gnu::always_inline]] void expose_result(Word mode) {
    const auto [pointer, count] = expose(result.gossip, mode);
    header[3] = address(result.changes.data());
    header[4] = Word(result.changes.size());
    header[5] = pointer;
    header[6] = count;
  }
};
static_assert(sizeof(Span) == 12 && sizeof(EntryView) == 16 && sizeof(Splice) == 20);
static_assert(alignof(Entry) >= 4 && sizeof(Entry) == 40 &&
              offsetof(Entry, acknowledgement_count) == 36 && offsetof(Insertion, content) == 24 &&
              offsetof(Insertion, content_start) == 28);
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
// One replaceable preparation owns decoded records independently of the ABI input buffer.
Preparation prepared;
Word preparation_generation{};
bool valid_prepared_coordinates(const Coordinates &c, Word mode) {
  if (!c.session || !c.diff || c.diff == INT32_MIN ||
      Word(c.diff < 0 ? -c.diff : c.diff) > UINT32_MAX - c.start)
    return false;
  if (mode < 2)
    return true;
  return c.session && c.start <= UINT32_MAX - 2 && c.anchor_diff != UINT32_MAX &&
         (c.diff == 1 ? !(c.anchor_session | c.anchor_start) : c.diff == -1 && c.anchor_session);
}
struct Reader {
  std::size_t position{};
  Word bindings{};
  bool valid = true;
  bool tuple = false;
  bool text = false;
  bool importing = true;
  Word mode{};
  Word capacity = UINT32_MAX, extent = 0;
  std::pair<Insertion, std::span<const Word>> invalid() {
    valid = false;
    return {};
  }
  /** Decodes a complete batch before any history or acknowledgement changes. */
  void prepare_batch(Preparation &packet) {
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
      packet.frontiers.push_back(Word(decoded_acknowledgement.size()));
      packet.frontiers.insert(packet.frontiers.end(), decoded_acknowledgement.begin(),
                              decoded_acknowledgement.end());
    }
    if (implicit) {
      packet.admission = author;
      packet.has_admission = true;
    }
    auto &attachments = packet.annotations;
    packet.pooled = annotated;
    packet.single_text = (format & 1) && (tag == 8 || tag == 12);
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
          !valid_prepared_coordinates(c, packet.mode)) {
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
        }
        offset += Word(c.diff);
      } else
        negative_end = c.start - c.diff;
      packet.records.push_back(insertion);
    }
    valid = reader.valid && !reader.remaining() && positive == positives;
    packet.extent = offset;
    if (valid && implicit) {
      packet.final_frontier = {author, authors[1], negative_end};
    }
    packet.bindings = bindings;
  }
  /** Decodes a mask batch and its final author frontier. */
  void prepare_removals(Preparation &packet) {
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
    const auto count = reader.uint(), author = reader.uint();
    if (!reader.valid || !count || count > std::vector<Insertion>{}.max_size()) {
      valid = false;
      return;
    }
    Coordinates last;
    for (Word i = 0; i < count; ++i) {
      const auto c = reader.coordinates(count - i);
      if (!reader.valid || c.diff >= 0 || !valid_prepared_coordinates(c, packet.mode)) {
        valid = false;
        return;
      }
      packet.records.push_back({c, 0});
      last = c;
    }
    valid = reader.valid && !reader.remaining();
    if (valid) {
      packet.final_frontier = {author, last.session, last.start - last.diff};
    }
  }
  Word word() {
    if (position >= input.size()) {
      valid = false;
      return 0;
    }
    return input[position++];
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
        const auto author = reader.uint();
        decoded_acknowledgement = {author, c.session, c.start - c.diff};
      }
      if (!reader.valid || reader.remaining())
        return invalid();
      if (importing)
        register_sessions(c);
      Insertion insertion{c, content};
      insertion.footage_state = FootageState::Retained;
      insertion.string_content = tag == 5;
      return {insertion,
              combined ? std::span<const Word>(decoded_acknowledgement) : std::span<const Word>{}};
    }
    return invalid();
  }
  bool append_coordinates(const Coordinates &c, Word content, Word &offset,
                          std::vector<Insertion> &insertions, bool omitted = false) {
    if (!valid || !valid_prepared_coordinates(c, tuple ? 2 : 0) ||
        (tuple && c.diff > 0 && c.anchor_diff >= extent)) {
      valid = false;
      return false;
    }
    if (importing)
      register_sessions(c);
    if (c.diff > 0 && !omitted && !snapshot_attachments.empty() &&
        bindings >= snapshot_attachments.size()) {
      valid = false;
      return false;
    }
    const auto annotation =
        c.diff > 0 && !omitted
            ? snapshot_attachments.empty() ? snapshot_attachment : snapshot_attachments[bindings]
            : 0;
    auto &insertion = insertions.emplace_back();
    insertion.coordinates = c;
    insertion.content = c.diff > 0 && !omitted ? content + bindings++ : 0;
    insertion.content_start = offset;
    insertion.string_content = text;
    insertion.footage_state = FootageState::Retained;
    if (importing)
      if (annotation)
        out.attachments.push_back({insertion.content, annotation});
    if (c.diff > 0 && !omitted) {
      if (Word(c.diff) > UINT32_MAX - offset) {
        valid = false;
        return false;
      }
      offset += Word(c.diff);
    }
    return true;
  }
  std::pair<std::vector<Insertion>, std::vector<Word>> binary_sequence(Word content) {
    mode = text ? 1 : 0;
    std::vector<Insertion> insertions;
    std::vector<Word> frontiers;
    if (input.empty() || input[0] > (input.size() - 1) * sizeof(Word)) {
      valid = false;
      return {};
    }
    if (!input[0]) {
      return {};
    }
    const auto bytes = snapshot_bytes.empty()
                           ? std::span<const std::uint8_t>{reinterpret_cast<const std::uint8_t *>(
                                                               input.data() + 1),
                                                           input[0]}
                           : snapshot_bytes;
    WordsReader<true> reader(bytes);
    const auto records = reader.records();
    const auto header = reader.byte();
    tuple = header & 128;
    const auto fused = (header & 15) == 4;
    const auto chain = fused && !tuple && (header & 64);
    mode = tuple ? header & 32 ? 3 : header & 16 ? 4 : 2 : text ? 1 : 0;
    const auto omissions = (header & 15) == 5;
    const auto linked = (header & 15) == 6 && !tuple;
    const auto selective = (header & 15) == 6 && tuple;
    const auto all_masked = omissions && (header & 64);
    reader.compact = (header & 15) == 3 || fused || omissions || linked || selective;
    reader.delta_anchors = linked || chain || (tuple && (fused || selective));
    if (((header & 15) != 1 && !reader.compact) ||
        (!tuple && (header & (chain       ? 16
                              : omissions ? 48
                                          : 112))) ||
        (tuple && (omissions || linked)) || (fused && !records) || ((header & 48) == 48)) {
      valid = false;
      return {};
    }
    if (tuple) {
      if (header & 64)
        capacity = extent = reader.uint();
      else
        extent = reader.uint();
    }
    const auto authors = reader.uint();
    if (!reader.valid || authors > reader.remaining() / 2) {
      valid = false;
      return {};
    }
    frontiers.reserve(authors * 2);
    for (Word i = 0; i < authors; ++i) {
      const auto count = reader.uint();
      if (!reader.valid || !count || !(count & 1) || count > reader.remaining()) {
        valid = false;
        return {};
      }
      frontiers.push_back(count);
      frontiers.push_back(reader.uint());
      for (Word n = 1; n < count; n += 2) {
        frontiers.push_back(reader.session());
        frontiers.push_back(reader.uint());
      }
    }
    if (!reader.valid || (!reader.compact && records > reader.remaining()) ||
        records > insertions.max_size()) {
      valid = false;
      return {};
    }
    std::span<const std::uint8_t> masked;
    if (linked || selective || (omissions && !all_masked)) {
      const auto size = (std::size_t(records) + 7) / 8;
      if (size > reader.remaining()) {
        valid = false;
        return {};
      }
      masked = bytes.subspan(reader.position, size);
      reader.position += size;
      if (records % 8 && (masked.back() >> (records % 8))) {
        valid = false;
        return {};
      }
    }
    insertions.reserve(std::size_t(records) + Word(fused));
    ContainmentTable implicit;
    std::vector<Word> physical;
    std::vector<std::array<Word, 3>> parents;
    if (linked)
      physical.reserve(records);
    Word offset = 0;
    for (Word i = 0; i < records; ++i) {
      const auto c = reader.coordinates(records - i);
      valid = reader.valid;
      if (!valid)
        return {};
      const auto marked = !masked.empty() && (masked[i / 8] & (1u << (i % 8)));
      if (linked) {
        physical.push_back(Word(insertions.size()));
        if (marked) {
          const auto extent =
              std::uint64_t(c.anchor_diff) + (c.diff < 0 ? -std::int64_t(c.diff) : 0);
          const auto reference = reader.uint(), kind = reference & 3;
          const auto point = kind == 2 ? reader.uint() : kind;
          if (!reader.valid || kind == 3 || c.diff >= 0 || !c.anchor_session ||
              extent > Word(INT32_MAX) || implicit.get(c.anchor_session, c.anchor_start) ||
              !append_coordinates({0, 0, 0, c.anchor_session, c.anchor_start, std::int32_t(extent)},
                                  content, offset, insertions, true)) {
            valid = false;
            return {};
          }
          implicit.set(insertions.back().coordinates, Word(insertions.size()));
          parents.push_back({Word(insertions.size() - 1), reference, point});
        }
      }
      if ((fused && (!tuple || c.diff < 0)) || (selective && marked)) {
        const auto extent =
            tuple ? 1 : std::uint64_t(c.anchor_diff) + (c.diff < 0 ? -std::int64_t(c.diff) : 0);
        if (c.diff >= 0 || !c.anchor_session || extent > Word(INT32_MAX) ||
            extent > UINT32_MAX - c.anchor_start) {
          valid = false;
          return {};
        }
        if (tuple || chain) {
          const auto known = implicit.get(c.anchor_session, c.anchor_start);
          if (known) {
            if (tuple && insertions[known - 1].coordinates.anchor_diff != c.anchor_diff) {
              valid = false;
              return {};
            }
            if (chain)
              insertions[known - 1].coordinates.diff =
                  std::max(insertions[known - 1].coordinates.diff, std::int32_t(extent));
          } else {
            if (!append_coordinates({0, 0, tuple ? c.anchor_diff : 0, c.anchor_session,
                                     c.anchor_start, std::int32_t(extent)},
                                    content, offset, insertions, true))
              return {};
            implicit.set(insertions.back().coordinates, Word(insertions.size()));
          }
        } else if (!i) {
          if (!append_coordinates({0, 0, 0, c.anchor_session, c.anchor_start, std::int32_t(extent)},
                                  content, offset, insertions, true))
            return {};
        } else {
          auto &root = insertions.front().coordinates;
          if (c.anchor_session != root.session || c.anchor_start != root.start) {
            valid = false;
            return {};
          }
          root.diff = std::max(root.diff, std::int32_t(extent));
        }
      }
      const auto omitted = !linked && !selective && marked;
      if (omitted && c.diff <= 0) {
        valid = false;
        return {};
      }
      if (!append_coordinates(c, content, offset, insertions,
                              (all_masked && c.diff > 0) || omitted))
        return {};
    }
    if (!reader.valid || reader.remaining()) {
      valid = false;
      return {};
    }
    for (const auto &parent : parents) {
      auto &root = insertions[parent[0]].coordinates;
      const auto reference = parent[1], record = reference >> 3;
      if (!record) {
        if (reference) {
          valid = false;
          return {};
        }
        continue;
      }
      if (record > records || physical[record - 1] == parent[0] ||
          ((reference & 4) && !(masked[(record - 1) / 8] & (1u << ((record - 1) % 8))))) {
        valid = false;
        return {};
      }
      const auto pair = (masked[(record - 1) / 8] & (1u << ((record - 1) % 8))) != 0;
      const auto &anchor =
          insertions[physical[record - 1] + Word(pair && !(reference & 4))].coordinates;
      root.anchor_session = anchor.session;
      root.anchor_start = anchor.start;
      root.anchor_diff = parent[2];
      if (!valid_prepared_coordinates(root, 0)) {
        valid = false;
        return {};
      }
      if (importing)
        register_sessions(root);
    }
    if ((fused && !tuple) || omissions || linked) {
      // An absent payload is valid only when retained masks cover its entire root.
      std::vector<const Coordinates *> masks;
      for (const auto &insertion : insertions)
        if (insertion.coordinates.diff < 0)
          masks.push_back(&insertion.coordinates);
      std::sort(masks.begin(), masks.end(), [](const auto *a, const auto *b) {
        if (a->anchor_session != b->anchor_session)
          return a->anchor_session < b->anchor_session;
        if (a->anchor_start != b->anchor_start)
          return a->anchor_start < b->anchor_start;
        return a->anchor_diff < b->anchor_diff;
      });
      for (auto &insertion : insertions) {
        auto &c = insertion.coordinates;
        if (c.diff <= 0 || insertion.content)
          continue;
        const auto first =
            std::lower_bound(masks.begin(), masks.end(), c, [](const auto *mask, const auto &root) {
              return mask->anchor_session < root.session ||
                     (mask->anchor_session == root.session && mask->anchor_start < root.start);
            });
        std::uint64_t covered = 0;
        bool gap = false;
        for (auto mask = first; mask != masks.end() && (*mask)->anchor_session == c.session &&
                                (*mask)->anchor_start == c.start;
             ++mask) {
          if ((*mask)->anchor_diff > covered) {
            gap = true;
            break;
          }
          covered = std::max(covered, std::uint64_t((*mask)->anchor_diff) - (*mask)->diff);
        }
        if (linked) {
          if (gap || covered > Word(INT32_MAX) || covered > UINT32_MAX - c.start) {
            valid = false;
            return {};
          }
          c.diff = std::int32_t(covered);
        }
        if (covered < Word(c.diff)) {
          valid = false;
          return {};
        }
      }
    }
    if (chain) {
      std::vector<Coordinates *> roots;
      for (auto &insertion : insertions)
        if (insertion.coordinates.diff > 0)
          roots.push_back(&insertion.coordinates);
      std::sort(roots.begin(), roots.end(),
                [](const auto *a, const auto *b) { return a->start < b->start; });
      for (std::size_t n = 1; n < roots.size(); ++n) {
        auto &c = *roots[n];
        const auto &parent = *roots[n - 1];
        if (c.session != parent.session ||
            c.start != std::uint64_t(parent.start) + Word(parent.diff) + 1) {
          valid = false;
          return {};
        }
        c.anchor_session = parent.session;
        c.anchor_start = parent.start;
        c.anchor_diff = header & 32 ? Word(parent.diff) : 0;
      }
    }
    return {std::move(insertions), std::move(frontiers)};
  }
};
bool read_attachment_header(Word values) {
  snapshot_attachments.clear();
  snapshot_bytes = {};
  snapshot_flags = 0;
  snapshot_attachment = 0;
  {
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
EMSCRIPTEN_KEEPALIVE std::uint32_t runtime_allocated() {
#if __has_feature(address_sanitizer)
  return std::uint32_t(__sanitizer_get_current_allocated_bytes());
#else
  return mallinfo().uordblks;
#endif
}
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
    input_buffer = std::make_unique_for_overwrite<Word[]>(count);
    input_capacity = count;
  }
  return input_buffer.get();
}
/** Decodes incoming Cues without changing any Projection or acknowledgement frontier.
 * @return Borrowed preparation view, or null for malformed metadata.
 */
EMSCRIPTEN_KEEPALIVE const std::uint32_t *runtime_prepare(std::uint32_t kind, std::uint32_t mode,
                                                          std::uint32_t pointer,
                                                          std::uint32_t count,
                                                          std::uint32_t payloads) {
  using namespace sequencer;
  prepared.clear();
  prepared.view[0] = ++preparation_generation;
  prepared.mode = mode;
  input = {reinterpret_cast<const Word *>(std::uintptr_t(pointer)), count};
  Reader reader;
  reader.importing = false;
  reader.text = mode == 1;
  try {
    if (mode > 4 || input.empty())
      return nullptr;
    if (kind == Preparation::sequence) {
      attachments_enabled = mode < 2;
      if (!read_attachment_header(payloads))
        return nullptr;
      auto [records, frontiers] = reader.binary_sequence(1);
      if (!reader.valid || reader.mode != mode ||
          (!snapshot_attachments.empty() && reader.bindings != snapshot_attachments.size()))
        return nullptr;
      prepared.records = std::move(records);
      prepared.frontiers = std::move(frontiers);
      prepared.annotations = snapshot_attachments;
      prepared.annotation = snapshot_attachment;
      prepared.bindings = reader.bindings;
      prepared.capacity = reader.capacity;
      prepared.extent = reader.extent;
      prepared.pooled = true;
    } else if (kind == Preparation::insertion || kind == Preparation::acknowledgement) {
      if (input.size() < 3)
        return nullptr;
      const auto tag = input[0];
      if (kind == Preparation::acknowledgement && tag != 6)
        return nullptr;
      if (kind == Preparation::insertion && tag != 4 && tag != 5 && tag != 7 && tag != 8 &&
          tag != 11 && tag != 12)
        return nullptr;
      if (tag == 7 || tag == 8 || tag == 11 || tag == 12)
        reader.prepare_batch(prepared);
      else if (kind == Preparation::insertion && input[1] >= 2 && input.size() > 3 &&
               (input[3] & 65535) == 511)
        reader.prepare_removals(prepared);
      else {
        auto [entry, report] = reader.entry();
        if (kind == Preparation::insertion) {
          if (!valid_prepared_coordinates(entry.coordinates, mode))
            return nullptr;
          if (entry.coordinates.diff < 0)
            entry.content = 0;
          prepared.records.push_back(entry);
          prepared.bindings = entry.coordinates.diff > 0 ? 1 : 0;
        }
        if (!report.empty()) {
          prepared.frontiers.push_back(Word(report.size()));
          prepared.frontiers.insert(prepared.frontiers.end(), report.begin(), report.end());
        }
      }
      if (!reader.valid || reader.position != input.size())
        return nullptr;
    } else
      return nullptr;
    prepared.kind = kind;
    prepared.view = {preparation_generation, address(prepared.records.data()),
                     Word(prepared.records.size()),
                     Word(prepared.pooled) | (Word(prepared.single_text) << 1), prepared.bindings};
    return prepared.view.data();
  } catch (...) {
    prepared.kind = 0;
    return nullptr;
  }
}
/** Invalidates only the preparation named by the caller. */
EMSCRIPTEN_KEEPALIVE void runtime_drop(std::uint32_t generation) {
  using namespace sequencer;
  if (generation == preparation_generation) {
    prepared.kind = 0;
    prepared.view[0] = ++preparation_generation;
  }
}
/** Applies already decoded records; Cues are neither copied nor decoded here. */
EMSCRIPTEN_KEEPALIVE const std::uint32_t *runtime_continue(std::uint32_t id,
                                                           std::uint32_t generation,
                                                           std::uint32_t content,
                                                           std::uint32_t options) {
  using namespace sequencer;
  out.header = {0};
  released.clear();
  copied.clear();
  appended.clear();
  out.attachments.clear();
  if (generation != preparation_generation || !prepared.kind || id >= projections.size() ||
      !projections[id])
    return out.header.data();
  const auto kind = prepared.kind;
  prepared.kind = 0;
  prepared.view[0] = ++preparation_generation;
  auto &p = *projections[id];
  if ((kind != Preparation::acknowledgement && p.mode != prepared.mode) ||
      (kind == Preparation::sequence && p.tuple && prepared.capacity != p.tuple->capacity))
    return out.header.data();
  if (p.tuple) {
    bool check_targets = false;
    for (const auto &entry : prepared.records) {
      const auto &c = entry.coordinates;
      if (!p.tuple->valid(c, p.containment))
        return out.header.data();
      if (c.diff < 0 && !p.containment.get(c.anchor_session, c.anchor_start))
        check_targets = true;
    }
    if (check_targets && prepared.records.size() > 1) {
      ContainmentTable staged;
      for (const auto &entry : prepared.records)
        if (entry.coordinates.diff > 0)
          staged.set(entry.coordinates, entry.coordinates.anchor_diff + 1);
      for (const auto &entry : prepared.records) {
        const auto &c = entry.coordinates;
        const auto target = c.diff < 0 ? staged.get(c.anchor_session, c.anchor_start) : 0;
        if (target && target - 1 != c.anchor_diff)
          return out.header.data();
      }
    }
  }
  attachments_enabled = options & 64;
  next_content = content + prepared.bindings;
  out.result.changes.clear();
  out.result.gossip.clear();
  Word positive = 0;
  for (auto &entry : prepared.records) {
    register_sessions(entry.coordinates);
    if (entry.content) {
      entry.content += content - 1;
      const auto annotation =
          prepared.annotations.empty() ? prepared.annotation : prepared.annotations[positive];
      if (attachments_enabled && annotation)
        out.attachments.push_back({entry.content, annotation});
      ++positive;
    }
  }
  if (kind == Preparation::sequence) {
    out.result = p.merge(prepared.records, prepared.frontiers);
    if (p.tuple)
      p.frame_count = std::max(p.frame_count, prepared.extent);
  } else {
    if (prepared.has_admission) {
      const std::array<Word, 1> admission{prepared.admission};
      p.frontier.observe(admission);
    }
    for (std::size_t at = 0; at < prepared.frontiers.size();) {
      const auto size = prepared.frontiers[at++];
      p.frontier.observe(std::span(prepared.frontiers).subspan(at, size));
      at += size;
    }
    for (const auto &entry : prepared.records)
      p.apply(entry, out.result);
    if (prepared.final_frontier[1])
      p.frontier.observe(prepared.final_frontier);
  }
  out.header[0] = 4;
  out.expose_result(p.mode);
  out.expose_effects();
  out.header[12] = address(out.attachments.data());
  out.header[13] = Word(out.attachments.size());
  return out.header.data();
}
/** Allocates independent native history in the shared module.
 * @param id JavaScript-assigned Projection handle.
 * @param author Author used for Acknowledgements.
 * @param tuple Whether indices identify stable registers.
 * @param capacity Fixed register count, or UINT32_MAX for dynamic growth.
 */
EMSCRIPTEN_KEEPALIVE [[gnu::noinline]] void runtime_project(std::uint32_t id, std::uint32_t author,
                                                            std::uint32_t mode,
                                                            std::uint32_t capacity) {
  using namespace sequencer;
  if (projections.size() <= id)
    projections.resize(std::size_t(id) + 1);
  projections[id] =
      std::make_unique<Projection>(author, next_session(), next_session(), mode >= 2, capacity);
  projections[id]->mode = mode;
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
    return address(new Batch(id, p.increase_clock[0], p.decrease_clock[0], p.mode));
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
                            end == UINT32_MAX ? std::int64_t(p.length()) - 1 : end),
                   attachment);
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

/** Executes a general operation and exposes output until the next native call.
 * @param operation Opcode; bits 5 and 6 select a separate root and attachments.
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
  attachments_enabled = operation & 64;
  const auto separate = operation & 32;
  operation &= 31;
  out.attachments.clear();
  if (operation == 5)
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
  if (operation == 0) {
    if (attachments_enabled) {
      if (input.empty()) {
        out.header[0] = 7;
        return out.header.data();
      }
      annotation_values = input.front();
      input = input.subspan(1);
    }
  }
  bool configured = false, tuple_enabled = false;
  Word configured_mode = 0;
  Word tuple_capacity = UINT32_MAX;
  if (operation == 0 && (arg2 & 2)) {
    if (input.size() < 2) {
      out.header[0] = 7;
      return out.header.data();
    }
    configured = true;
    configured_mode = input[0];
    tuple_enabled = configured_mode >= 2;
    tuple_capacity = input[1];
    input = input.subspan(2);
  }
  if ((operation == 0) && !read_attachment_header(annotation_values)) {
    out.header[0] = 7;
    return out.header.data();
  }
  if (operation == 0) {
    if (!configured && (arg2 & 8) && input.size() >= 2 && input[0] &&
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
    runtime_project(id, arg0, configured_mode, tuple_capacity);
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
      r.text = p.mode == 1;
      auto [g, f] = r.binary_sequence(arg1);
      if (!(arg2 & 1) || !r.valid || r.mode != p.mode ||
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
      const auto shared = (!annotation_values || snapshot_attachment) && !p.tuple && r.bindings > 1;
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
      p.sequence(out.sequence);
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
  case 2: {
    const auto [pointer, count] = out.expose(out.entries, p.mode);
    out.header[3] = pointer;
    out.header[4] = count;
    break;
  }
  case 4:
    out.expose_result(p.mode);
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
    out.header[3] = address(out.sequence.bytes.data());
    out.header[4] = Word(out.sequence.bytes.size());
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
  const auto &p = *sequencer::projections[id];
  return p.mode >= 3 ? p.tuple->count : p.length();
}
/** Returns the domain for memory diagnostics without retaining a second configuration. */
EMSCRIPTEN_KEEPALIVE std::uint32_t runtime_mode(std::uint32_t id) {
  return sequencer::projections[id]->mode;
}
/** Counts retained canonical Insertions across live Projections. */
EMSCRIPTEN_KEEPALIVE std::uint32_t runtime_causal_entries() {
  std::uint32_t count = 0;
  for (const auto &projection : sequencer::projections)
    if (projection)
      count += projection->containment.size();
  return count;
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
    const auto [pointer, entries] = out.expose(out.entries, p.mode);
    out.header = {2, 0, 0, pointer, entries};
    static std::array<Word, 9> tuple_result;
    tuple_result[6] = UINT32_MAX;
    tuple_result[7] = address(out.header.data());
    return tuple_result.data();
  }
  const auto insertion = p.insert(count, content, at, text);
  static std::array<Word, 9> result;
  if (!appended.empty() && appended.back().prefix != appended.back().target) {
    out.entries = {Entry::insert(insertion)};
    const auto [pointer, entries] = out.expose(out.entries);
    out.header = {2, 0, 0, pointer, entries};
    out.expose_effects();
    result[6] = UINT32_MAX;
    result[7] = address(out.header.data());
    return result.data();
  }
  {
    out.bytes.clear();
    WordsWriter<> writer(out.bytes);
    writer.append(insertion.coordinates);
    result[0] = address(out.bytes.data());
    result[1] = Word(out.bytes.size());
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
  return insert_result(id, count, content, at, options);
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

/** Returns the winning dictionary bindings and their local key indices. */
EMSCRIPTEN_KEEPALIVE const std::uint32_t *runtime_entries(std::uint32_t id) {
  using namespace sequencer;
  auto &p = *projections[id];
  out.values.clear();
  for (const auto key : p.tuple->occupied(0, p.frame_count ? p.frame_count - 1 : 0)) {
    const auto value = p.tuple->value(key);
    out.values.push_back({value.content, key, 1});
  }
  static std::array<Word, 2> entries;
  entries = {address(out.values.data()), Word(out.values.size())};
  return entries.data();
}
}

extern "C" {
/** Prepends snapshot attachment positions to the existing metadata output.
 * @param flags Whether local edits inherit the preceding Frame's attachment.
 * @param count Staged reference count; zero selects a uniform or absent attachment.
 * @param values Number of payloads in the JavaScript attachment array.
 * @return Updated borrowed output header.
 */
EMSCRIPTEN_KEEPALIVE const std::uint32_t *
runtime_snapshot_attachments(std::uint32_t flags, std::uint32_t count, std::uint32_t values) {
  using namespace sequencer;
  {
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
  }
  return out.header.data();
}
}
