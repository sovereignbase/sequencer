#pragma once
#include "../types/type.hpp"
#ifdef __wasm_simd128__
#include <wasm_simd128.h>
#endif

namespace sequencer {
/** Original Frame deletion bits and prefix counts used by snapshot compaction. */
struct SnapshotDeletions {
  // An empty bitmap represents a whole root; otherwise begin is block aligned.
  union {
    Word whole{};
    Word begin;
  };
  // One deletion bit per Frame, followed by one prefix count per 32 Frames.
  std::vector<Word> frames;
  void mark(Word start, Word count) {
    start -= begin;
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
    std::size_t i = 0;
#ifdef __wasm_simd128__
    // Long untouched spans share one prefix count across four bitmap words.
    for (; i + 4 <= blocks; i += 4) {
      if (!wasm_v128_any_true(wasm_v128_load(frames.data() + i)))
        wasm_v128_store(frames.data() + blocks + i, wasm_i32x4_splat(count));
      else
        for (std::size_t end = i + 4, at = i; at < end; ++at) {
          frames[blocks + at] = count;
          count += std::popcount(frames[at]);
        }
    }
#endif
    for (; i < blocks; ++i) {
      frames[blocks + i] = count;
      count += std::popcount(frames[i]);
    }
    frames.back() = count;
    return count;
  }
  // Counts compacted Frames before an original exclusive boundary.
  Word before(Word at) const {
    if (!at)
      return 0;
    if (frames.empty())
      return std::min(at, whole);
    if (at <= begin)
      return 0;
    const auto blocks = Word(frames.size() / 2);
    at = std::min(at - begin, blocks * 32);
    const auto block = at / 32, offset = at % 32;
    return frames[blocks + block] +
           (offset ? std::popcount(frames[block] & ((Word(1) << offset) - 1)) : 0);
  }
};
} // namespace sequencer
