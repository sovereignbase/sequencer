#pragma once
#include "../Words/reader.hpp"
#include "../Words/writer.hpp"
#include "class.hpp"

namespace sequencer::attachment_words {
template <class Reader> bool read_packet(Reader &reader, AttachmentPacket &packet, Word payloads) {
  if (reader.uint() != 1)
    return false;
  const auto flags = reader.uint(), low = reader.uint(), high = reader.uint();
  if (flags > 3)
    return false;
  packet.clock = std::uint64_t(high) << 32 | low;
  packet.snapshot = flags & 1;
  packet.inherited = flags & 2;
  packet.values.clear();
  packet.ranges.clear();
  packet.originals.clear();
  const auto count = reader.uint();
  if (!reader.valid || count != payloads || count > reader.remaining() / 3)
    return false;
  packet.values.reserve(count);
  for (Word i = 0; i < count; ++i) {
    const auto lo = reader.uint(), hi = reader.uint(), session = reader.session();
    const auto time = std::uint64_t(hi) << 32 | lo;
    if (!time || !session || time > packet.clock)
      return false;
    packet.values.push_back({time, session});
  }
  const auto ranges = reader.uint();
  if (!reader.valid || ranges > reader.remaining() / (packet.snapshot ? 7 : 5))
    return false;
  packet.ranges.reserve(ranges);
  for (Word i = 0; i < ranges; ++i) {
    AttachmentTarget target{reader.session(), reader.uint(), reader.uint(), reader.uint(),
                            reader.uint()};
    if (!target.count || std::uint64_t(target.offset) + target.count > UINT32_MAX ||
        target.value >= count)
      return false;
    packet.ranges.push_back(target);
    if (packet.snapshot) {
      const auto offset = reader.uint(), extent = reader.uint();
      if (!extent || std::uint64_t(offset) + target.count > extent)
        return false;
      packet.originals.push_back({offset, extent});
    }
  }
  return reader.valid && !reader.remaining();
}
struct NumericReader {
  std::span<const Word> words;
  std::size_t position{};
  bool valid = true;
  std::size_t remaining() const { return words.size() - position; }
  Word uint() {
    if (!remaining()) {
      valid = false;
      return 0;
    }
    return words[position++];
  }
  Word session() { return uint(); }
};
struct NumericWriter {
  std::vector<Word> &words;
  void uint(Word v) { words.push_back(v); }
  void session(Word v) { uint(v); }
};
template <class Writer>
void write_packet(Attachments &state, Writer &writer, std::vector<Word> &tokens, Word first,
                  bool snapshot) {
  WordTable indices;
  tokens.clear();
  for (std::size_t i = first; i < state.outgoing.size(); ++i) {
    const auto value = state.outgoing[i].value;
    if (!indices.get(value)) {
      indices.set({.session = value}, Word(tokens.size()) + 1);
      tokens.push_back(value);
    }
  }
  writer.uint(1);
  writer.uint(Word(snapshot) | Word(state.inherited) << 1);
  writer.uint(Word(state.clock));
  writer.uint(Word(state.clock >> 32));
  writer.uint(Word(indices.size()));
  for (auto &value : tokens) {
    const auto &binding = state.values[value];
    const auto stamp = binding.stamp();
    writer.uint(Word(stamp.time));
    writer.uint(Word(stamp.time >> 32));
    writer.session(stamp.session);
    value = binding.token;
  }
  writer.uint(Word(state.outgoing.size() - first));
  for (std::size_t i = first; i < state.outgoing.size(); ++i) {
    const auto &r = state.outgoing[i];
    writer.session(r.session);
    writer.uint(r.start);
    writer.uint(r.offset);
    writer.uint(r.count);
    writer.uint(indices.get(r.value) - 1);
    if (snapshot) {
      const auto original = state.snapshot_originals[i];
      writer.uint(original[0]);
      writer.uint(original[1]);
    }
  }
}
} // namespace sequencer::attachment_words
