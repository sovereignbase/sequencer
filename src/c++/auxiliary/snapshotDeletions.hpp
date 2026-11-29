#pragma once
#include "../types/type.hpp"

namespace sequencer {
/** Original Frame deletion bits and prefix counts used by snapshot compaction. */
struct SnapshotDeletions {
  // Whole positive Insertion length when every original Frame is compacted.
  Word whole{};
  // One deletion bit per Frame, followed by one prefix count per 32 Frames.
  std::vector<Word> frames;
  void mark(Word start, Word count) {
    const auto end = start + count;
    const auto first = start / 32, last = (end - 1) / 32;
    const auto low = ~Word(0) << (start % 32), high = ~Word(0) >> ((-end) % 32);
    if (first == last)
      frames[first] |= low & high;
    else {
      frames[first] |= low;
      std::fill(frames.begin() + first + 1, frames.begin() + last, ~Word(0));
      frames[last] |= high;
    }
  }
  Word prepare() {
    const auto blocks = frames.size() / 2;
    Word count = 0;
    for (std::size_t i = 0; i < blocks; ++i) {
      frames[blocks + i] = count;
      count += std::popcount(frames[i]);
    }
    frames.back() = count;
    return count;
  }
  // Counts compacted Frames before an original exclusive boundary.
  Word before(Word at) const {
    if (!at || (frames.empty() && !whole))
      return 0;
    if (whole)
      return std::min(at, whole);
    const auto blocks = Word(frames.size() / 2);
    at = std::min(at, blocks * 32);
    const auto block = at / 32, offset = at % 32;
    return frames[blocks + block] +
           (offset ? std::popcount(frames[block] & ((Word(1) << offset) - 1)) : 0);
  }
};
} // namespace sequencer
