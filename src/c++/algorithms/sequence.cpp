/**
 * @file
 * Exports compactable history while preserving hydrated Projection and future ordering.
 */
#include "../auxiliary/magnitude.hpp"
#include "../auxiliary/snapshotDeletions.hpp"
#include "../auxiliary/snapshotFootage.hpp"
#include "../class.hpp"
#include "../components/Words/writer.hpp"
#include <algorithm>
#include <bit>
#include <limits>
#include <utility>

namespace sequencer {
template <typename Removed>
void Projection::sequence_into(Sequence &output, const WordTable &compactable,
                               const ContainmentTable &removed, std::vector<Removed> &deletions,
                               Index survivor, std::span<const Word> whole,
                               const ContainmentTable &masked, bool all_masked,
                               Word tombstones) const {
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
  output.bytes.clear();
  output.footage.clear();
  output.shared_root = none;
  output.attachments.clear();
  if (!output.bytes.capacity())
    output.bytes.reserve(std::size_t(words) * 2);
  if (!output.footage.capacity())
    output.footage.reserve(spans);
  auto fused =
      all_masked && structural_head && strips.identity[structural_head].coordinates.birth();
  if (fused) {
    const auto &root = strips.identity[structural_head].coordinates;
    for (auto s = structural_head; s; s = strips.right[s]) {
      const auto &c = strips.identity[s].coordinates;
      if (c.diff > 0 ? c.session != root.session || c.start != root.start
                     : c.anchor_session != root.session || c.anchor_start != root.start) {
        fused = false;
        break;
      }
    }
  }
  const auto selective = tuple && (tombstones & 2);
  if (tuple && tombstones && !selective)
    fused = true;
  bool chain = false, tail_chain = false;
  if (!tuple && all_masked && !fused) {
    Index previous = none;
    Word roots = 0;
    chain = true;
    for (auto s = structural_head; s; s = strips.right[s]) {
      const auto &c = strips.identity[s].coordinates;
      if (containment.get(c.session, c.start) != s)
        continue;
      if (c.diff < 0) {
        const auto origin = containment.get(c.anchor_session, c.anchor_start);
        if (!origin || strips.identity[origin].coordinates.diff <= 0) {
          chain = false;
          break;
        }
        continue;
      }
      if (!previous) {
        if (!c.birth()) {
          chain = false;
          break;
        }
      } else {
        const auto &parent = strips.identity[previous].coordinates;
        if (roots == 1)
          tail_chain = c.anchor_diff != 0;
        if (c.session != parent.session ||
            c.start != std::uint64_t(parent.start) + Word(parent.diff) + 1 ||
            c.anchor_session != parent.session || c.anchor_start != parent.start ||
            c.anchor_diff != (tail_chain ? Word(parent.diff) : 0)) {
          chain = false;
          break;
        }
      }
      previous = s;
      ++roots;
    }
    fused = chain = chain && roots > 1;
  }
  bool linked = !tuple && !fused && (all_masked || !masked.empty());
  std::vector<Word> pairs, references;
  Word stored = 0;
  if (selective)
    for (const auto &v : tuple->versions) {
      const auto &c = v.coordinates;
      if (!removed.get(c.diff > 0 ? c.session : c.anchor_session,
                       c.diff > 0 ? c.start : c.anchor_start) &&
          !(c.diff > 0 && !v.active))
        ++stored;
    }
  if (linked) {
    pairs.resize(strips.count);
    references.resize(strips.count);
    for (auto s = structural_head; s; s = strips.right[s]) {
      const auto &c = strips.identity[s].coordinates;
      if (c.diff >= 0 || containment.get(c.session, c.start) != s)
        continue;
      if (all_masked || masked.get(c.anchor_session, c.anchor_start)) {
        const auto origin = containment.get(c.anchor_session, c.anchor_start);
        if (origin && strips.identity[origin].coordinates.diff > 0 && !pairs[origin])
          pairs[origin] = s;
      }
    }
    for (auto s = structural_head; s; s = strips.right[s]) {
      const auto &c = strips.identity[s].coordinates;
      if (containment.get(c.session, c.start) != s)
        continue;
      if (c.diff > 0 && (all_masked || masked.get(c.session, c.start)) && !pairs[s]) {
        linked = false;
        break;
      }
      if (c.diff > 0 && (all_masked || masked.get(c.session, c.start))) {
        const auto reference = ++stored << 3;
        references[s] = reference | 4;
        references[pairs[s]] = reference;
        continue;
      }
      if (c.diff < 0 && pairs[containment.get(c.anchor_session, c.anchor_start)] == s)
        continue;
      const auto reference = ++stored << 3;
      references[s] = reference;
    }
  }
  std::vector<Word> keys;
  if (mode == 3) {
    keys.resize(frame_count);
    for (const auto &v : tuple->versions) {
      const auto &c = v.coordinates;
      if (removed.get(c.diff > 0 ? c.session : c.anchor_session,
                      c.diff > 0 ? c.start : c.anchor_start) ||
          (tombstones && c.diff > 0 && !v.active))
        continue;
      if (c.anchor_diff >= keys.size())
        keys.resize(std::size_t(c.anchor_diff) + 1);
      if (!keys[c.anchor_diff]) {
        output.attachments.push_back(c.anchor_diff);
        keys[c.anchor_diff] = Word(output.attachments.size());
      }
    }
  }
  const auto omissions = all_masked || !masked.empty();
  WordsWriter<true> writer(output.bytes);
  writer.delta_anchors = chain || (tuple && tombstones);
  std::vector<std::uint8_t> compacted;
  WordsWriter<true> packed(compacted);
  packed.delta_anchors = true;
  if (linked)
    compacted.reserve(output.bytes.capacity());
  const auto local_author = !frontier.knows(author);
  const auto header = [&](WordsWriter<true> &writer, bool alternate) {
    writer.byte(std::uint8_t(
        (alternate || selective ? 6
         : fused                ? 4
         : !omissions           ? 3
                                : 5) |
        (tuple ? 128 : 0) |
        ((tuple && tuple->capacity != UINT32_MAX) || chain || (all_masked && !fused && !alternate)
             ? 64
             : 0) |
        (tail_chain && chain ? 32
         : mode == 3         ? 32
         : mode == 4         ? 16
                             : 0)));
    if (tuple)
      writer.uint(tuple->capacity != UINT32_MAX ? tuple->capacity
                  : mode == 3                   ? Word(output.attachments.size())
                                                : frame_count);
    writer.uint(frontier.size() + Word(local_author));
    // Preserve Author membership even after all of its removal claims are compacted.
    frontier.for_each([&](Word author, const auto &sessions, Word author_key) {
      Word count = 1;
      for (const auto &session : sessions)
        if (!compactable.contains(session.id) && session.claims.find(author_key))
          count += 2;
      writer.uint(count);
      writer.uint(author);
      for (const auto &session : sessions) {
        if (compactable.contains(session.id))
          continue;
        if (const auto claim = session.claims.find(author_key)) {
          writer.session(session.id);
          writer.uint(*claim);
        }
      }
    });
    if (local_author) {
      writer.uint(1);
      writer.uint(author);
    }
  };
  header(writer, false);
  if (linked)
    header(packed, true);
  const auto bitmap = output.bytes.size();
  if (selective)
    output.bytes.resize(bitmap + (std::size_t(stored) + 7) / 8);
  else if (!masked.empty() && !all_masked)
    output.bytes.resize(bitmap + (std::size_t(containment.size()) + 7) / 8);
  const auto paired_bitmap = compacted.size();
  if (linked)
    compacted.resize(paired_bitmap + (std::size_t(stored) + 7) / 8);
  constexpr auto omitted = std::numeric_limits<Word>::max();
  if (tuple) {
    for (Index index = 0; index < tuple->versions.size(); ++index) {
      const auto &insertion = tuple->versions[index];
      auto c = insertion.coordinates;
      if (removed.get(c.diff > 0 ? c.session : c.anchor_session,
                      c.diff > 0 ? c.start : c.anchor_start))
        continue;
      if (tombstones && c.diff > 0 && !insertion.active)
        continue;
      if (mode == 3) {
        c.anchor_diff = keys[c.anchor_diff] - 1;
      }
      if (c.diff > 0) {
        if (output.footage.empty())
          output.shared_root = index + 1;
        append_footage(output.footage, {insertion.content, insertion.content_start, 1});
        if (attachments_enabled)
          output.attachments.push_back(insertion.content);
      }
      if (selective && c.diff < 0 && containment.get(c.anchor_session, c.anchor_start))
        output.bytes[bitmap + writer.count / 8] |= std::uint8_t(1u << (writer.count % 8));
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
      const auto hidden = c.diff > 0 && (all_masked || masked.get(c.session, c.start));
      auto &footage = output.footage;
      auto fragment = s;
      if (c.diff > 0 && !hidden && footage.empty())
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
      if (hidden) {
        // Only the payload representation changes. Original anchors and both
        // identities still accept delayed history from an unreachable Author.
      } else if (c.diff > 0 && frames) {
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
        insertion = 0;
        if (!fused || exported.diff < 0) {
          if (hidden && !fused && !all_masked)
            output.bytes[bitmap + writer.count / 8] |= std::uint8_t(1u << (writer.count % 8));
          writer.append(exported);
        }
        const auto paired_mask =
            linked && c.diff < 0 && pairs[containment.get(c.anchor_session, c.anchor_start)] == s;
        if (linked && !paired_mask) {
          if (hidden && pairs[s]) {
            compacted[paired_bitmap + packed.count / 8] |= std::uint8_t(1u << (packed.count % 8));
            packed.append(strips.identity[pairs[s]].coordinates);
            packed.barrier();
            const auto &parent = c;
            const auto reference =
                parent.birth()
                    ? 0
                    : references[containment.get(parent.anchor_session, parent.anchor_start)];
            if (!parent.birth() && !reference) {
              linked = false;
            } else {
              const auto point = parent.anchor_diff < 2 ? parent.anchor_diff : 2;
              packed.uint(reference | point);
              if (point == 2)
                packed.uint(parent.anchor_diff);
            }
          } else {
            packed.append(exported);
          }
        }
        if (c.diff > 0 && !hidden && attachments_enabled)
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
  writer.finish();
  if (linked) {
    packed.finish();
    if (compacted.size() < output.bytes.size())
      output.bytes.swap(compacted);
  }
  if (!tuple && !writer.count && !frontier.size() && !local_author)
    output.bytes.clear();
}
[[gnu::noinline]] void Projection::sequence(Sequence &output) const {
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
  ContainmentTable masked;
  const auto unacknowledged = !tuple && compactable.empty() && frontier.session_count();
  const auto all_masked = unacknowledged && !frame_count;
  if (unacknowledged && frame_count) {
    std::uint64_t omitted_frames = 0;
    for (auto s = structural_head; s; s = strips.right[s]) {
      const auto &c = strips.identity[s].coordinates;
      if (c.diff <= 0 || containment.get(c.session, c.start) != s)
        continue;
      auto fragment = s;
      while (fragment && strips.fragment_diff[fragment] <= 0)
        fragment = strips.fragment[fragment];
      if (!fragment) {
        masked.set(c, 1);
        omitted_frames += Word(c.diff);
      }
    }
    // Missing slots cost at least one serialized byte. Keep the original format
    // when an omission bitmap would take more space than the removed slots.
    if (frame_count && omitted_frames <= (std::size_t(containment.size()) + 7) / 8)
      masked = {};
  }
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
  Word register_tombstones = 0;
  if (tuple && frontier.session_count()) {
    for (const auto &version : tuple->versions)
      if (version.coordinates.diff > 0 && !version.active &&
          !removed.get(version.coordinates.session, version.coordinates.start)) {
        register_tombstones |= 1;
      } else if (version.coordinates.diff < 0 &&
                 !containment.get(version.coordinates.anchor_session,
                                  version.coordinates.anchor_start) &&
                 !removed.get(version.coordinates.anchor_session, version.coordinates.anchor_start))
        register_tombstones |= 2;
  }
  if (!(register_tombstones & 1))
    register_tombstones = 0;
  sequence_into(output, compactable, removed, deletions, survivor, whole, masked, all_masked,
                register_tombstones);
  // Trim only a completed result; estimates can undercount ACKs or overcount coalesced spans.
  const auto trim = [](auto &buffer) {
    if (buffer.capacity() > 64 && buffer.capacity() / 2 > buffer.size())
      buffer.shrink_to_fit();
  };
  trim(output.bytes);
  trim(output.footage);
}
} // namespace sequencer
