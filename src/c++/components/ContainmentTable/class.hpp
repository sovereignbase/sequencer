#pragma once
#include "../../types/type.hpp"
#include <span>
#include <type_traits>

namespace sequencer {
/** Maps exact coordinate pairs or individual identifiers to numeric values. */
template <bool Paired = true> class IdentityTable {
  struct NoStart {};
  /** Open-addressed slot; value zero marks an unused slot. */
  struct Slot {
    Word session{};
    [[no_unique_address]] std::conditional_t<Paired, Word, NoStart> start{};
    Word value{};
  };
  static_assert(sizeof(Slot) == (Paired ? 12 : 8));
  // Power-of-two capacity permits masked probing; canonical history entries are retained until
  // destruction.
  std::unique_ptr<Slot[]> slots;
  Word count{};
  std::size_t mask{}; /**< Slot count minus one; zero denotes empty storage. */
  static bool occupied(const Slot &slot) { return slot.value != 0; }
  static Word start_of(const Slot &slot) {
    if constexpr (Paired)
      return slot.start;
    else
      return 0;
  }
  /** Mixes both identity lanes for placement; exact comparison still resolves collisions. */
  static constexpr Word hash(Word session, Word start) {
    Word h = session * 0x9e3779b9u + start;
    h = (h ^ (h >> 16)) * 0x85ebca6bu;
    h = (h ^ (h >> 13)) * 0xc2b2ae35u;
    return h ^ (h >> 16);
  }

  void rehash(std::size_t size) {
    auto grown = std::make_unique<Slot[]>(size);
    const auto grown_mask = size - 1;
    for (const auto &slot : std::span(slots.get(), mask ? mask + 1 : 0))
      if (occupied(slot)) {
        auto at = hash(slot.session, start_of(slot)) & grown_mask;
        while (occupied(grown[at]))
          at = (at + 1) & grown_mask;
        grown[at] = slot;
      }
    slots = std::move(grown);
    mask = grown_mask;
  }

  Slot *locate(Word session, Word start) const {
    if (!mask)
      return nullptr;
    auto at = hash(session, Paired ? start : 0) & mask;
    while (occupied(slots[at]) &&
           (slots[at].session != session || start_of(slots[at]) != (Paired ? start : 0)))
      at = (at + 1) & mask;
    return slots.get() + at;
  }

public:
  /** Reserves slots before admitting a known key count.
   * @param capacity Required entry count.
   */
  void reserve(Word capacity) {
    if (std::size_t(capacity) * 4 <= (mask + 1) * 3)
      return;
    auto size = std::max(std::size_t(2), mask + 1);
    while (std::size_t(capacity) * 4 > size * 3)
      size *= 2;
    rehash(size);
  }
  /** Counts stored keys.
   * @return Stored key count.
   */
  Word size() const { return count; }
  bool empty() const { return !count; }
  bool contains(Word session) const
    requires(!Paired)
  {
    return get(session) != none;
  }
  /** Finds the value for an exact key.
   * @param session Identifier or authoring Session.
   * @param start Logical Insertion start for paired keys.
   * @return Mapped value, or zero when absent.
   */
  Word get(Word session, Word start = 0) const {
    const auto value = find(session, start);
    return value ? *value : none;
  }

  /** Registers or replaces a key's mapped value.
   * @param c Coordinates supplying the identifier and optional start.
   * @param value Mapped nonzero value.
   */
  void set(const Coordinates &c, Word value) {
    // Retain an empty probe slot by growing before the table exceeds 75% occupancy.
    auto slot = locate(c.session, c.start);
    if (slot && occupied(*slot)) {
      slot->value = value;
      return;
    }
    if ((count + 1) * 4 > (mask + 1) * 3) {
      reserve(count + 1);
      slot = locate(c.session, c.start);
    }
    slot->session = c.session;
    if constexpr (Paired)
      slot->start = c.start;
    slot->value = value;
    ++count;
  }
  /** Finds the stored value or returns null when absent. */
  const Word *find(Word session, Word start = 0) const {
    const auto slot = locate(session, start);
    return slot && occupied(*slot) ? &slot->value : nullptr;
  }
};
/** Canonical identities map to roots; fragments do not have separate identities. */
using ContainmentTable = IdentityTable<>;
/** One-word identifiers map to nonzero states or admission indices. */
using WordTable = IdentityTable<false>;
} // namespace sequencer
