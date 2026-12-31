/** Exports compact binary history without changing canonical identities or live state. */
#include "../auxiliary/snapshotFootage.hpp"
#include "../class.hpp"
#include "../components/Words/writer.hpp"

namespace sequencer {
[[gnu::noinline]] void Projection::sequence(Sequence &output) const {
  ContainmentTable masked;
  const auto all_masked = !tuple && !frame_count && structural_head;
  if (!tuple && frame_count) {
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

  Word tombstones = 0;
  if (tuple) {
    for (const auto &version : tuple->versions) {
      const auto &c = version.coordinates;
      if (c.diff > 0 && !version.active)
        tombstones |= 1;
      else if (c.diff < 0 && !containment.get(c.anchor_session, c.anchor_start))
        tombstones |= 2;
    }
    if (!(tombstones & 1))
      tombstones = 0;
  }
  const auto count = tuple ? Word(tuple->versions.size()) : structural_count;
  output.bytes.clear();
  output.footage.clear();
  output.attachments.clear();
  output.shared_root = none;
  if (!output.bytes.capacity())
    output.bytes.reserve(std::size_t(1 + count * 3) * 2);
  if (!output.footage.capacity())
    output.footage.reserve(std::min(count, containment.size()));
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
      if (!(c.diff > 0 && !v.active))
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
      if (tombstones && c.diff > 0 && !v.active)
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
  const auto header = [&](WordsWriter<true> &writer, bool alternate) {
    writer.byte(std::uint8_t(
        (alternate || selective ? 11
         : fused                ? 9
         : !omissions           ? 8
                                : 10) |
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
  if (tuple) {
    for (Index index = 0; index < tuple->versions.size(); ++index) {
      const auto &insertion = tuple->versions[index];
      auto c = insertion.coordinates;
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

  for (auto s = structural_head; s; s = strips.right[s]) {
    const auto &c = strips.identity[s].coordinates;
    if (strips.identity[s].offset && !(c.diff < 0 && containment.get(c.session, c.start) == s))
      continue;
    const auto hidden = c.diff > 0 && (all_masked || masked.get(c.session, c.start));
    if (c.diff > 0 && !hidden) {
      if (output.footage.empty())
        output.shared_root = s;
      if (strips.identity[s].string_content && strips.identity[s].fragmented) {
        auto fragment = s;
        append_text_spans(strips, s, 0, Word(c.diff), fragment, output.footage);
      } else
        append_footage(output.footage, {strips.identity[s].content,
                                        strips.identity[s].content_start, Word(c.diff)});
      if (attachments_enabled)
        output.attachments.push_back(strips.identity[s].content);
    }
    if (!fused || c.diff < 0) {
      if (hidden && !fused && !all_masked)
        output.bytes[bitmap + writer.count / 8] |= std::uint8_t(1u << (writer.count % 8));
      writer.append(c);
    }
    const auto &exported = c;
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
  }
  writer.finish();
  if (linked) {
    packed.finish();
    if (compacted.size() < output.bytes.size())
      output.bytes.swap(compacted);
  }
  const auto trim = [](auto &buffer) {
    if (buffer.capacity() > 64 && buffer.capacity() / 2 > buffer.size())
      buffer.shrink_to_fit();
  };
  trim(output.bytes);
  trim(output.footage);
}
} // namespace sequencer
