#pragma once
#include "../../types/type.hpp"

namespace sequencer {
/** Decoded incoming metadata, retained until execution, rejection or replacement. */
struct Preparation {
  enum Kind : Word { empty, insertion, sequence };
  Word kind{}, mode{}, bindings{}, annotation{};
  Word capacity{UINT32_MAX}, extent{};
  bool pooled{}, single_text{};
  std::vector<Insertion> records;
  /** Attachment references in positive-record order; application values stay in JavaScript. */
  std::vector<Word> annotations;
  /** Generation, decoded records pointer/count, pooled/single-text flags and binding count. */
  std::array<Word, 5> view{};

  void clear() {
    kind = bindings = annotation = extent = 0;
    capacity = UINT32_MAX;
    pooled = single_text = false;
    records.clear();
    annotations.clear();
  }
};
} // namespace sequencer
