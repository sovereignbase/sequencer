#include "class.hpp"
#include "../../auxiliary/snapshotDeletions.hpp"
#include <algorithm>
#include <stdexcept>

namespace sequencer {
namespace {
Word version_key(std::uint64_t time) { return Word(time) ^ std::rotl(Word(time >> 32), 13); }
template <class Visitor> void visit_frames(Projection &p, Word start, Word end, Visitor visit) {
  if (!p.frame_count || start > end || start >= p.frame_count)
    return;
  end = std::min(end, p.frame_count - 1);
  if (p.tuple) {
    auto occupied = p.tuple->occupied(start, end);
    std::sort(occupied.begin(), occupied.end());
    for (auto at : occupied) {
      const auto index = p.tuple->winner(at);
      if (index != Tuple::no_version)
        visit(p.tuple->versions[index].coordinates, 0, 1, at);
    }
    return;
  }
  auto frame = p.find_frame(start), cursor = p.gate;
  Word remaining = end - start + 1, position = start;
  while (cursor && remaining) {
    const auto effect = p.strips.fragment_diff[cursor];
    if (effect > 0) {
      const auto count = Word(std::max<std::int64_t>(
          0, std::min<std::int64_t>(remaining, std::int64_t(effect) - frame +
                                                   p.strips.fragment_start[cursor])));
      if (count)
        visit(p.strips.identity[cursor].coordinates, frame, count, position);
      remaining -= count;
      position += count;
    }
    const auto next = p.strips.right[cursor];
    frame = p.strips.fragment_start[next] +
            Word(std::max<std::int64_t>(0, std::int64_t(frame) - p.strips.fragment_start[cursor] -
                                               std::max(0, effect)));
    cursor = next;
  }
}
void append_range(std::vector<AttachmentRange> &output, AttachmentRange range) {
  if (range.start >= range.end || !range.value)
    return;
  if (!output.empty() && output.back().end == range.start && output.back().value == range.value)
    output.back().end = range.end;
  else
    output.push_back(range);
}
} // namespace

Word Attachments::bind(AttachmentStamp stamp, Word token) {
  clock = std::max(clock, stamp.time);
  const auto key = version_key(stamp.time);
  const auto first = versions.get(stamp.session, key);
  for (auto found = first; found; found = collisions.get(found))
    if (values[found].time == stamp.time) {
      released_values.push_back(token);
      return found;
    }
  const auto index = unused.empty() ? Word(values.size()) : unused.back();
  if (unused.empty())
    values.push_back({stamp.time, 0, stamp.session, token});
  else {
    unused.pop_back();
    values[index] = {stamp.time, 0, stamp.session, token};
  }
  if (first)
    collisions.set({.session = index}, first);
  versions.set({.session = stamp.session, .start = key}, index);
  maybe_unused.push_back(index);
  return index;
}

std::vector<AttachmentRange> Attachments::overlay(Index root, Word start, Word end, Word value,
                                                  bool notify) {
  auto *found = roots.find(root);
  if (!found) {
    if (!value)
      return {};
    found = &roots[root];
  }
  auto &old = *found;
  if (value && old.size() == 1 && old[0].start <= start && old[0].end >= end &&
      !(values[old[0].value].stamp() < values[value].stamp()))
    return {};
  std::vector<AttachmentRange> next, changed;
  next.reserve(old.size() + 2);
  for (const auto &r : old)
    release(r.value, r.end - r.start);
  const auto emit = [&](Word a, Word b, Word v, bool assigned) {
    if (a >= b || !v)
      return;
    append_range(next, {a, b, v});
    values[v].references += b - a;
    if (notify && assigned)
      append_range(changed, {a, b, v});
  };
  Word cursor = start;
  for (const auto &r : old) {
    if (r.end <= start) {
      emit(r.start, r.end, r.value, false);
      continue;
    }
    if (r.start >= end) {
      if (cursor < end)
        emit(cursor, end, value, true);
      cursor = end;
      emit(r.start, r.end, r.value, false);
      continue;
    }
    if (r.start < start)
      emit(r.start, start, r.value, false);
    if (cursor < r.start)
      emit(cursor, std::min(r.start, end), value, true);
    const auto a = std::max(start, r.start), b = std::min(end, r.end);
    const auto winner = !value                                            ? 0
                        : values[r.value].stamp() < values[value].stamp() ? value
                                                                          : r.value;
    emit(a, b, winner, winner && winner != r.value);
    cursor = std::max(cursor, b);
    if (r.end > end)
      emit(end, r.end, r.value, false);
  }
  if (cursor < end)
    emit(cursor, end, value, true);
  if (next.empty())
    roots.erase(root);
  else
    old = std::move(next);
  return changed;
}

void Attachments::retain(AttachmentTarget target, bool combine) {
  if (!target.count || !target.value)
    return;
  if (combine && outgoing.size() > combine_from) {
    auto &last = outgoing.back();
    if (last.session == target.session && last.start == target.start &&
        last.offset + last.count == target.offset && last.value == target.value) {
      last.count += target.count;
      return;
    }
  }
  ++values[target.value].references;
  outgoing.push_back(target);
}

bool Attachments::resolve(AttachmentTarget target, bool notify, std::array<Word, 2> original) {
  const auto root = owner.containment.get(target.session, target.start);
  if (!root)
    return false;
  const auto key = root;
  if (owner.tuple) {
    const auto &v = owner.tuple->versions[root - 1];
    if (v.coordinates.diff <= 0 || !v.active)
      return true;
    if (target.offset || target.count != 1)
      return true;
    const auto changed = overlay(key, 0, 1, target.value, notify);
    if (notify && !changed.empty())
      touched.push_back({target.session, target.start, 0, 1, 0});
    return true;
  }
  const auto &c = owner.strips.identity[root].coordinates;
  if (c.diff <= 0)
    return true;
  // Merge can meet the author's uncompacted live root or the exported compacted root.
  if (original[1] == Word(c.diff))
    target.offset = original[0];
  if (std::uint64_t(target.offset) + target.count > Word(c.diff))
    return false;
  const auto end = target.offset + target.count;
  for (auto f = root; f; f = owner.strips.fragment[f]) {
    const auto effect = owner.strips.fragment_diff[f];
    if (effect <= 0)
      continue;
    const auto a = std::max(target.offset, owner.strips.fragment_start[f]);
    const auto b = std::min(end, owner.strips.fragment_start[f] + Word(effect));
    if (a >= b)
      continue;
    const auto changed = overlay(key, a, b, target.value, notify);
    if (notify)
      for (const auto &r : changed)
        touched.push_back({target.session, target.start, r.start, r.end - r.start, 0});
  }
  return true;
}

void Attachments::prune(Index key) {
  const auto found = roots.find(key);
  if (!found)
    return;
  const auto root = key;
  if (!root)
    return;
  if (owner.tuple) {
    if (!owner.tuple->versions[root - 1].active)
      overlay(key, 0, UINT32_MAX, 0);
    return;
  }
  const auto &original = *found;
  std::vector<AttachmentRange> retained;
  std::size_t index = 0;
  for (auto f = root; f && index < original.size(); f = owner.strips.fragment[f]) {
    const auto effect = owner.strips.fragment_diff[f];
    if (effect <= 0)
      continue;
    const auto start = owner.strips.fragment_start[f], end = start + Word(effect);
    while (index < original.size() && original[index].end <= start)
      ++index;
    for (auto at = index; at < original.size() && original[at].start < end; ++at)
      append_range(retained, {std::max(start, original[at].start), std::min(end, original[at].end),
                              original[at].value});
  }
  for (const auto &r : original)
    release(r.value, r.end - r.start);
  for (const auto &r : retained)
    values[r.value].references += r.end - r.start;
  if (retained.empty())
    roots.erase(key);
  else
    *found = std::move(retained);
}

void Attachments::prepare(Word operation, Word at, Word token, bool inherited) {
  changes.clear();
  released_values.clear();
  previous_clock = owner.increase_clock[1];
  previous_strips = owner.strips.count;
  previous_versions = owner.tuple ? owner.tuple->versions.size() : 0;
  selected = 0;
  if (token) {
    if (clock == UINT64_MAX)
      throw std::overflow_error("Attachment clock exhausted");
    selected = bind({++clock, owner.increase_clock[0]}, token);
  } else if (operation != 5 && inherited && at) {
    visit_frames(owner, at - 1, at - 1, [&](const Coordinates &c, Word offset, Word, Word) {
      const auto found = roots.find(owner.containment.get(c.session, c.start));
      if (!found)
        return;
      for (const auto &r : *found)
        if (r.start <= offset && offset < r.end) {
          selected = r.value;
          break;
        }
    });
  }
}

void Attachments::finish(Word operation, Word count) {
  std::vector<Index> dirty;
  bool all = false;
  if (owner.tuple) {
    for (auto i = previous_versions; i < owner.tuple->versions.size(); ++i) {
      const auto &c = owner.tuple->versions[i].coordinates;
      if (c.diff < 0)
        dirty.push_back(owner.containment.get(c.anchor_session, c.anchor_start));
    }
  } else {
    for (auto i = std::max(Word(1), previous_strips); i < owner.strips.count; ++i) {
      const auto &c = owner.strips.identity[i].coordinates;
      if (c.diff >= 0)
        continue;
      const auto parent = owner.containment.get(c.anchor_session, c.anchor_start);
      if (parent && owner.strips.identity[parent].coordinates.diff < 0)
        all = true;
      dirty.push_back(parent);
    }
  }
  if (all) {
    dirty.clear();
    roots.for_each([&](Index root) { dirty.push_back(root); });
  }
  std::sort(dirty.begin(), dirty.end());
  dirty.erase(std::unique(dirty.begin(), dirty.end()), dirty.end());
  for (const auto key : dirty)
    prune(key);
  for (std::size_t i = 0; i < pending.size();) {
    const auto target = pending[i];
    if (!resolve(target, true, target.original)) {
      ++i;
      continue;
    }
    release(target.value, 1);
    pending.erase(pending.begin() + i);
  }
  if (operation != 5 && count && selected && previous_clock != owner.increase_clock[1]) {
    if (owner.tuple) {
      for (auto i = previous_versions; i < owner.tuple->versions.size(); ++i) {
        const auto &c = owner.tuple->versions[i].coordinates;
        if (c.diff > 0) {
          AttachmentTarget t{c.session, c.start, 0, 1, selected};
          resolve(t, false);
          retain(t);
        }
      }
    } else {
      const auto &c = owner.strips.identity[owner.last_insert].coordinates;
      AttachmentTarget t{c.session, c.start, Word(c.diff) - count, count, selected};
      resolve(t, false);
      retain(t);
    }
  }
}

void Attachments::attach(Word start, Word end, Word token) {
  if (clock == UINT64_MAX)
    throw std::overflow_error("Attachment clock exhausted");
  const auto value = bind({++clock, owner.increase_clock[0]}, token);
  visit_frames(owner, start, end, [&](const Coordinates &c, Word offset, Word count, Word) {
    AttachmentTarget target{c.session, c.start, offset, count, value};
    resolve(target, false);
    retain(target);
  });
}

void Attachments::query(Word start, Word end) {
  changes.clear();
  visit_frames(owner, start, end,
               [&](const Coordinates &c, Word offset, Word count, Word position) {
                 const auto found = roots.find(owner.containment.get(c.session, c.start));
                 if (!found)
                   return;
                 for (const auto &r : *found) {
                   const auto a = std::max(offset, r.start), b = std::min(offset + count, r.end);
                   if (a < b)
                     append_range(changes, {position + a - offset, position + b - offset, r.value});
                 }
               });
}

void Attachments::apply(const AttachmentPacket &packet, std::span<const Word> tokens,
                        bool hydrate) {
  clock = std::max(clock, packet.clock);
  std::vector<Word> mapping;
  mapping.reserve(packet.values.size());
  for (Word i = 0; i < packet.values.size(); ++i)
    mapping.push_back(bind(packet.values[i], tokens[i]));
  for (std::size_t i = 0; i < packet.ranges.size(); ++i) {
    auto target = packet.ranges[i];
    const auto original = packet.snapshot ? packet.originals[i] : std::array<Word, 2>{};
    target.value = mapping[target.value];
    if (hydrate && packet.snapshot) {
      const auto root = owner.containment.get(target.session, target.start);
      // Trusted exports already contain disjoint surviving ranges in original Frame order.
      if (root) {
        append_range(roots[root], {target.offset, target.offset + target.count, target.value});
        values[target.value].references += target.count;
        continue;
      }
    }
    if (!resolve(target, true, original) &&
        std::none_of(pending.begin(), pending.end(), [&](const auto &p) {
          return p.session == target.session && p.start == target.start &&
                 p.offset == target.offset && p.count == target.count && p.value == target.value &&
                 p.original == original;
        })) {
      ++values[target.value].references;
      pending.push_back({target, original});
    }
  }
}

void Attachments::events() {
  changes.clear();
  std::sort(touched.begin(), touched.end(), [](const auto &a, const auto &b) {
    if (a.session != b.session)
      return a.session < b.session;
    if (a.start != b.start)
      return a.start < b.start;
    return a.offset < b.offset;
  });
  std::vector<AttachmentTarget> merged;
  for (const auto &t : touched) {
    if (!merged.empty()) {
      auto &last = merged.back();
      if (last.session == t.session && last.start == t.start &&
          last.offset + last.count >= t.offset) {
        last.count = std::max(last.offset + last.count, t.offset + t.count) - last.offset;
        continue;
      }
    }
    merged.push_back(t);
  }
  for (const auto &t : merged) {
    const auto root = owner.containment.get(t.session, t.start);
    const auto found = roots.find(root);
    if (!found || !root)
      continue;
    if (owner.tuple) {
      const auto &v = owner.tuple->versions[root - 1];
      if (v.active && owner.tuple->winner(v.coordinates.anchor_diff) == root - 1)
        for (const auto &r : *found)
          append_range(changes,
                       {v.coordinates.anchor_diff, v.coordinates.anchor_diff + 1, r.value});
      continue;
    }
    for (auto f = root; f; f = owner.strips.fragment[f]) {
      const auto effect = owner.strips.fragment_diff[f];
      if (effect <= 0)
        continue;
      const auto a = std::max(t.offset, owner.strips.fragment_start[f]);
      const auto b = std::min(t.offset + t.count, owner.strips.fragment_start[f] + Word(effect));
      if (a >= b)
        continue;
      const auto position = owner.position_of(f, 0);
      for (const auto &r : *found) {
        const auto start = std::max(a, r.start), end = std::min(b, r.end);
        if (start < end)
          changes.push_back({position + start - owner.strips.fragment_start[f],
                             position + end - owner.strips.fragment_start[f], r.value});
      }
    }
  }
  std::sort(changes.begin(), changes.end(),
            [](const auto &a, const auto &b) { return a.start < b.start; });
  std::vector<AttachmentRange> normalized;
  for (const auto &r : changes)
    append_range(normalized, r);
  changes = std::move(normalized);
  touched.clear();
}

void Attachments::snapshot_root(const Coordinates &c, const SnapshotDeletions *removed,
                                bool visible_only) {
  const auto root = owner.containment.get(c.session, c.start);
  const auto found = roots.find(root);
  if (!found)
    return;
  auto fragment = visible_only ? root : none;
  Word retained = 0;
  for (const auto &r : *found) {
    Word a, b;
    if (visible_only) {
      while (fragment && owner.strips.fragment_start[fragment] +
                                 Word(std::max(0, owner.strips.fragment_diff[fragment])) <=
                             r.start) {
        retained += Word(std::max(0, owner.strips.fragment_diff[fragment]));
        fragment = owner.strips.fragment[fragment];
      }
      a = retained + r.start - owner.strips.fragment_start[fragment];
      b = a + r.end - r.start;
    } else {
      a = r.start - (removed ? removed->before(r.start) : 0);
      b = r.end - (removed ? removed->before(r.end) : 0);
    }
    if (a < b) {
      retain({c.session, c.start, a, b - a, r.value}, false);
      snapshot_originals.resize(outgoing.size());
      snapshot_originals.back() = {r.start, Word(c.diff)};
    }
  }
}

void Attachments::discard_from(std::size_t first) {
  for (auto i = first; i < outgoing.size(); ++i)
    release(outgoing[i].value, 1);
  outgoing.resize(first);
  if (snapshot_originals.size() > first)
    snapshot_originals.resize(first);
  combine_from = std::min(combine_from, Word(first));
}
void Attachments::collect() {
  for (const auto i : maybe_unused) {
    auto &value = values[i];
    if (value.token && !value.references) {
      released_values.push_back(value.token);
      const auto key = version_key(value.time);
      const auto first = versions.get(value.session, key), next = collisions.get(i);
      if (first == i) {
        if (next)
          versions.set({.session = value.session, .start = key}, next);
        else
          versions.erase(value.session, key);
      } else {
        auto previous = first;
        while (collisions.get(previous) != i)
          previous = collisions.get(previous);
        if (next)
          collisions.set({.session = previous}, next);
        else
          collisions.erase(previous);
      }
      collisions.erase(i);
      value.token = 0;
      unused.push_back(i);
    }
  }
  maybe_unused.clear();
}
} // namespace sequencer
