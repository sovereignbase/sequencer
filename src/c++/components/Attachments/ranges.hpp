#pragma once
#include "../ContainmentTable/class.hpp"

namespace sequencer {
struct AttachmentRange {
  Word start{}, end{}, value{};
};

/** Sparse ranges indexed by their existing canonical root; erased roots own no binding. */
class AttachmentRoots {
  using Address = std::conditional_t<sizeof(void *) == sizeof(Word), Word, std::uintptr_t>;
  IdentityTable<false, Address> roots;
  using Ranges = std::vector<AttachmentRange>;

public:
  ~AttachmentRoots() {
    roots.for_each(
        [](Word, Word, std::uintptr_t value) { delete reinterpret_cast<Ranges *>(value); });
  }
  Ranges *find(Index root) { return reinterpret_cast<Ranges *>(roots.get(root)); }
  Ranges &operator[](Index root) {
    if (auto *ranges = find(root))
      return *ranges;
    auto ranges = std::make_unique<Ranges>();
    roots.set({.session = root}, reinterpret_cast<std::uintptr_t>(ranges.get()));
    return *ranges.release();
  }
  void erase(Index root) {
    delete find(root);
    roots.erase(root);
  }
  template <typename Function> void for_each(Function function) const {
    roots.for_each([&](Word root, Word, std::uintptr_t) { function(root); });
  }
};
} // namespace sequencer
