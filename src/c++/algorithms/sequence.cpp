/**
 * @file
 * Exports compactable history while preserving hydrated Projection and future ordering.
 */
#include "../auxiliary/magnitude.hpp"
#include "../auxiliary/snapshotDeletions.hpp"
#include "../auxiliary/snapshotFootage.hpp"
#include "../auxiliary/snapshotWords.hpp"
#include "../class.hpp"
#include "../components/Words/writer.hpp"
#include <algorithm>
#include <bit>
#include <limits>
#include <utility>

namespace sequencer {
template <bool Binary, typename Removed>
void Projection::sequence_into(Sequence &output, const WordTable &compactable,
                               const ContainmentTable &removed, std::vector<Removed> &deletions,
                               Index survivor, std::span<const Word> whole) const {
  const auto removed_frames = [&](Word session, Word start, bool target = true) -> Removed * {
    const auto index = removed.get(session, start);
    if (index)
      return &deletions[index - 1];
    if (target && !whole.empty()) {
      const auto root = containment.get(session, start);
      if (whole[root / 32] & (Word(1) << (root % 32))) {
        auto &whole_frames = deletions.back();
        whole_frames.whole = Word(strips.identity[root].coordinates.diff);
        return &whole_frames;
      }
    }
    return nullptr;
  };
  const auto before = [](const Removed *frames, Word at) {
    return frames ? frames->before(at) : 0;
  };
  const auto has_removed = removed.size() || !whole.empty();
  // Eligibility is a capacity hint; the writer promotes only at 64 actually retained roots.
  const auto eligible = containment.size() >= 64;
  // With no surviving Frames and every removal Session acknowledged, no root is retained.
  const auto cleared = !tuple && !frame_count && compactable.size() == frontier.session_count();
  const auto count = cleared    ? 0
                     : survivor ? 1
                     : tuple    ? Word(tuple->versions.size())
                                : structural_count;
  const auto words = 1 + count * (eligible ? 3 : 6);
  const auto spans = std::min(count, containment.size());
  output.words.clear();
  output.bytes.clear();
  output.footage.clear();
  output.shared_root = none;
  output.attachments.clear();
  // Reuse capacity established by the previous encoded result, not its estimate.
  if constexpr (Binary) {
    if (!output.bytes.capacity())
      output.bytes.reserve(std::size_t(words) * 2);
  } else if (!output.words.capacity())
    output.words.reserve(words);
  if (!output.footage.capacity())
    output.footage.reserve(spans);
  auto writer = [&] {
    if constexpr (Binary)
      return WordsWriter<true>(output.bytes);
    else
      return SnapshotWords{output.words, {}, 0, false, eligible};
  }();
  if constexpr (Binary) {
    writer.byte(
        std::uint8_t(3 | (tuple ? 128 : 0) | (tuple && tuple->capacity != UINT32_MAX ? 64 : 0)));
    if (tuple) {
      if (tuple->capacity != UINT32_MAX)
        writer.uint(tuple->capacity);
      else
        writer.uint(frame_count);
    }
    writer.uint(frontier.size());
  } else
    output.words.push_back(0);
  // Keep Actor admission even when all of its compactable Session pairs disappear.
  frontier.for_each([&](Word actor, const auto &sessions, Word actor_key) {
    Word count = 1;
    if constexpr (Binary) {
      for (const auto &session : sessions)
        if (!compactable.contains(session.id) && session.claims.find(actor_key))
          count += 2;
      writer.uint(count);
      writer.uint(actor);
    }
    const auto begin = output.words.size();
    if constexpr (!Binary) {
      output.words.push_back(0);
      output.words.push_back(actor);
    }
    for (const auto &session : sessions) {
      if (compactable.contains(session.id))
        continue;
      const auto claim = session.claims.find(actor_key);
      if (!claim)
        continue;
      if constexpr (Binary) {
        writer.session(session.id);
        writer.uint(*claim);
      } else {
        output.words.insert(output.words.end(), {session.id, *claim});
        count += 2;
      }
    }
    if constexpr (!Binary)
      output.words[begin] = count;
  });
  if constexpr (!Binary)
    output.words[0] = Word(output.words.size());
  constexpr auto omitted = std::numeric_limits<Word>::max();
  if (tuple) {
    for (Index index = 0; index < tuple->versions.size(); ++index) {
      const auto &insertion = tuple->versions[index];
      const auto &c = insertion.coordinates;
      if (removed.get(c.diff > 0 ? c.session : c.anchor_session,
                      c.diff > 0 ? c.start : c.anchor_start))
        continue;
      if (c.diff > 0) {
        if (output.footage.empty())
          output.shared_root = index + 1;
        append_footage(output.footage, {insertion.content, insertion.content_start, 1});
        if (attachments_enabled)
          output.attachments.push_back(insertion.content);
      }
      writer.append(c);
    }
  }
  Word left = omitted, left_diff = 0;
  Word left_session = 0, left_start = 0;
  if (survivor) {
    auto exported = strips.identity[survivor].coordinates;
    exported.anchor_session = exported.anchor_start = exported.anchor_diff = 0;
    exported.diff = std::int32_t(frame_count);
    output.shared_root = survivor;
    for (auto f = survivor; f; f = strips.fragment[f]) {
      const auto count = strips.fragment_diff[f];
      if (count > 0)
        append_footage(output.footage,
                       {strips.identity[survivor].content,
                        strips.identity[survivor].content_start + strips.fragment_start[f],
                        Word(count)});
    }
    writer.append(exported);
    if (attachments_enabled)
      output.attachments.push_back(strips.identity[survivor].content);
  }
  for (auto i = cleared || survivor ? none : structural_head; i; i = strips.right[i]) {
    const auto s = i;
    const auto &c = strips.identity[s].coordinates;
    if (c.diff < 0 && compactable.contains(c.session))
      continue;
    if (!whole.empty() && (whole[s / 32] & (Word(1) << (s % 32))))
      continue;
    auto *frames = removed_frames(c.session, c.start, false);
    // Positive chains begin with a non-offset node. An overlapping mask may
    // consume its prefix, so its canonical node must be recognized by identity.
    const auto first =
        !strips.identity[s].offset || (c.diff < 0 && containment.get(c.session, c.start) == s);
    Word insertion = omitted;
    if (first) {
      auto exported = c;
      auto &footage = output.footage;
      auto fragment = s;
      if (c.diff > 0 && footage.empty())
        output.shared_root = s;
      // Compaction can collapse distinct historical points. Re-anchor positive
      // roots along their resolved retained order rather than recomputing sibling competition.
      if (c.diff > 0 && !compactable.empty()) {
        exported.anchor_session = left == omitted ? 0 : left_session;
        exported.anchor_start = left == omitted ? 0 : left_start;
        exported.anchor_diff = left_diff;
      } else if (c.diff < 0 && has_removed) {
        exported.anchor_diff -=
            before(removed_frames(c.anchor_session, c.anchor_start), c.anchor_diff);
      }
      if (c.diff > 0 && frames) {
        // Copy surviving Footage in original order and prepare removed-prefix
        // counts for later anchors and masks targeting this same Insertion.
        const auto count = frames->prepare();
        const auto append = [&](Word start, Word size) {
          if (strips.identity[s].string_content)
            append_text_spans(strips, s, start, size, fragment, footage);
          else
            append_footage(footage, {strips.identity[s].content,
                                     strips.identity[s].content_start + start, size});
        };
        Word start = 0;
        for (Word block = 0; block < frames->frames.size() / 2; ++block) {
          auto bits = frames->frames[block];
          Word point = frames->begin + block * 32;
          while (bits) {
            const auto skipped = Word(std::countr_zero(bits));
            point += skipped;
            bits >>= skipped;
            const auto removed = Word(std::countr_one(bits));
            if (point > start)
              append(start, point - start);
            start = point += removed;
            if (removed == 32)
              break;
            bits >>= removed;
          }
        }
        if (start < Word(c.diff))
          append(start, Word(c.diff) - start);
        exported.diff -= std::int32_t(count);
      } else if (c.diff < 0 && has_removed) {
        // Retained masks cover only the target Frames left after acknowledged deletion.
        const auto target = removed_frames(c.anchor_session, c.anchor_start);
        exported.diff +=
            std::int32_t(before(target, c.anchor_diff - c.diff) - before(target, c.anchor_diff));
      } else if (c.diff > 0) {
        if (strips.identity[s].string_content && strips.identity[s].fragmented)
          append_text_spans(strips, s, 0, Word(c.diff), fragment, footage);
        else
          append_footage(footage, {strips.identity[s].content, strips.identity[s].content_start,
                                   Word(c.diff)});
      }
      if (exported.diff) {
        if constexpr (Binary)
          insertion = 0;
        else
          insertion = Word(output.words.size());
        writer.append(exported);
        if (c.diff > 0 && attachments_enabled)
          output.attachments.push_back(strips.identity[s].content);
      }
    } else if (c.diff > 0) {
      if (!frames || before(frames, Word(c.diff)) < Word(c.diff))
        insertion = 0;
    } else {
      const auto target = removed_frames(c.anchor_session, c.anchor_start);
      if (before(target, c.anchor_diff - c.diff) - before(target, c.anchor_diff) <
          magnitude(c.diff))
        insertion = 0;
    }
    // A later fragment advances the retained boundary without emitting a second root.
    // Zero-effect fragments cannot move the boundary past surviving structural children.
    if (insertion != omitted && (first || strips.fragment_diff[s] != 0)) {
      left = insertion;
      left_session = c.session;
      left_start = c.start;
      left_diff = strips.fragment_start[s] + magnitude(strips.fragment_diff[s]);
      if (has_removed && c.diff > 0)
        left_diff -= before(frames, left_diff);
      else if (has_removed) {
        const auto target = removed_frames(c.anchor_session, c.anchor_start);
        left_diff -= before(target, c.anchor_diff + left_diff) - before(target, c.anchor_diff);
      }
    }
  }
  if constexpr (Binary) {
    writer.finish();
    if (!tuple && !writer.count && !frontier.size())
      output.bytes.clear();
  } else {
    if (writer.packed)
      output.words[2] = writer.count;
    if (tuple)
      output.words.insert(output.words.begin(), {UINT32_MAX, 1, tuple->capacity, frame_count});
    else if (output.words.size() == 1)
      output.words.clear();
  }
}
[[gnu::noinline]] void Projection::sequence(Sequence &output, bool binary) const {
  const auto compactable = frontier.compactable();
  const auto complete = compactable.size() == frontier.session_count();
  const auto cleared = !tuple && !frame_count && complete;
  Index survivor = none;
  // A lone surviving root needs neither historical mask collection nor a Structural Order walk.
  if (!tuple && complete && !compactable.empty() && head &&
      Word(strips.identity[head].coordinates.diff) >= frame_count) {
    const auto &c = strips.identity[head].coordinates;
    const auto root = containment.get(c.session, c.start);
    Word count = 0;
    for (auto f = root; f; f = strips.fragment[f])
      count += Word(std::max(0, strips.fragment_diff[f]));
    if (count == frame_count)
      survivor = root;
  }
  ContainmentTable removed;
  std::vector<SnapshotDeletions> deletions;
  std::vector<Word> whole;
  if (tuple && !compactable.empty()) {
    for (const auto &version : tuple->versions) {
      const auto &c = version.coordinates;
      if (c.diff < 0 && compactable.contains(c.session) &&
          !removed.get(c.anchor_session, c.anchor_start))
        removed.set({.session = c.anchor_session, .start = c.anchor_start}, 1);
    }
  }
  // Collect actual consumed mask fragments, not authored lengths: overlapping
  // removals must never delete an original Frame twice from the exported Footage.
  if (!tuple && !cleared && !survivor && !compactable.empty()) {
    for (auto i = structural_head; i; i = strips.right[i]) {
      const auto s = i;
      const auto &c = strips.identity[s].coordinates;
      const auto diff = strips.fragment_diff[s];
      if (diff >= 0 || !compactable.contains(c.session))
        continue;
      const auto start = c.anchor_diff + strips.fragment_start[s];
      auto index = removed.get(c.anchor_session, c.anchor_start);
      if (!index) {
        const auto parent = containment.get(c.anchor_session, c.anchor_start);
        if (!whole.empty() && (whole[parent / 32] & (Word(1) << (parent % 32))))
          continue;
        const auto count = Word(strips.identity[parent].coordinates.diff);
        if (!start && magnitude(diff) == count) {
          if (whole.empty())
            whole.resize((strips.count - 1) / 32 + 1);
          for (auto f = parent; f; f = strips.fragment[f])
            whole[f / 32] |= Word(1) << (f % 32);
          continue;
        }
        deletions.emplace_back();
        index = Word(deletions.size());
        removed.set({.session = c.anchor_session, .start = c.anchor_start}, index);
        Word begin = 0, extent = count;
        // Bound inspection by bitset work; include all consumed fragment gaps.
        if (count / 32 > strips.count) {
          begin = start;
          extent = start + magnitude(diff);
          for (auto f = parent; f; f = strips.fragment[f]) {
            const auto next = strips.fragment[f];
            const auto boundary = next ? strips.fragment_start[next] : count;
            const auto end = strips.fragment_start[f] + Word(std::max(0, strips.fragment_diff[f]));
            if (boundary > end) {
              begin = std::min(begin, end);
              extent = std::max(extent, boundary);
            }
          }
        }
        begin &= ~Word(31);
        deletions.back().begin = begin;
        deletions.back().frames.resize(((extent - begin + 31) / 32) * 2 + 1);
      }
      auto &frames = deletions[index - 1];
      frames.mark(start, magnitude(diff));
    }
  }
  // Whole-target queries share one unmapped row; partial-row indices stay unchanged.
  if (!whole.empty())
    deletions.emplace_back();
  if (binary)
    sequence_into<true>(output, compactable, removed, deletions, survivor, whole);
  else
    sequence_into<false>(output, compactable, removed, deletions, survivor, whole);
  // Trim only a completed result; estimates can undercount ACKs or overcount coalesced spans.
  const auto trim = [](auto &buffer) {
    if (buffer.capacity() > 64 && buffer.capacity() / 2 > buffer.size())
      buffer.shrink_to_fit();
  };
  trim(output.words);
  trim(output.bytes);
  trim(output.footage);
}
} // namespace sequencer
