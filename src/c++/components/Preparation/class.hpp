#pragma once
#include "../../types/type.hpp"

namespace sequencer {
/** Decoded incoming metadata, retained until execution, rejection or replacement. */
struct Preparation {
  enum Kind : Word { empty, insertion, acknowledgement, sequence };
  Word kind{}, mode{}, bindings{}, admission{}, annotation{};
  Word capacity{UINT32_MAX}, extent{};
  bool pooled{}, single_text{}, has_admission{};
  std::vector<Insertion> records;
  /** Count-prefixed reports; snapshots apply them after their Insertions. */
  std::vector<Word> frontiers;
  /** Attachment references in positive-record order; application values stay in JavaScript. */
  std::vector<Word> annotations;
  std::array<Word, 3> final_frontier{};
  /** Generation, decoded records pointer/count, pooled/single-text flags and binding count. */
  std::array<Word, 5> view{};

  void clear() {
    kind = bindings = admission = annotation = extent = 0;
    capacity = UINT32_MAX;
    pooled = single_text = has_admission = false;
    records.clear();
    frontiers.clear();
    annotations.clear();
    final_frontier = {};
  }
};
} // namespace sequencer
