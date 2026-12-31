/**
 * @file
 * Merges retained operations without replacing a live Projection's independent history.
 */
#include "../class.hpp"

namespace sequencer {
Result Projection::merge(std::span<const Insertion> insertions) {
  Result result;
  for (const auto &insertion : insertions)
    apply(insertion, result);
  return result;
}
} // namespace sequencer
