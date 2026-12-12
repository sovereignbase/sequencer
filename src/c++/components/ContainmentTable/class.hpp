#pragma once
#include "../../types/type.hpp"
#include <span>
#include <type_traits>

namespace sequencer {
/** Maps exact coordinate pairs or individual identifiers to numeric values. */
template <bool Paired = true, bool Keyed = false> class IdentityTable {
  static_assert(!Keyed || !Paired);
  struct NoStart {};
  /** Open-addressed slot; prehashed tables reserve key zero, other tables reserve value zero. */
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
  static bool occupied(const Slot &slot) { return Keyed ? slot.session != 0 : slot.value != 0; }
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
        auto at = (Keyed ? slot.session : hash(slot.session, start_of(slot))) & grown_mask;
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
    auto at = (Keyed ? session : hash(session, Paired ? start : 0)) & mask;
    while (occupied(slots[at]) &&
           (slots[at].session != session || start_of(slots[at]) != (Paired ? start : 0)))
      at = (at + 1) & mask;
    return slots.get() + at;
  }

public:
  /** Bijectively maps admission indices to report keys; zero stays reserved. */
  static constexpr Word prehash(Word ordinal)
    requires(Keyed)
  {
    return hash(ordinal, 0);
  }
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
    if constexpr (Keyed)
      return find(session) != nullptr;
    else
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
   * @param value Mapped value; zero is reserved unless occupancy uses internal keys.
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
  /** Finds the stored value without conflating a zero report with absence. */
  const Word *find(Word session, Word start = 0) const {
    const auto slot = locate(session, start);
    return slot && occupied(*slot) ? &slot->value : nullptr;
  }
  /** Removes a report while preserving displaced probe chains. */
  void erase(Word key)
    requires(Keyed)
  {
    const auto slot = locate(key, 0);
    if (!slot || !occupied(*slot))
      return;
    auto hole = std::size_t(slot - slots.get());
    for (auto at = (hole + 1) & mask; occupied(slots[at]); at = (at + 1) & mask) {
      const auto home = slots[at].session & mask;
      if (((at - home) & mask) >= ((at - hole) & mask)) {
        slots[hole] = slots[at];
        hole = at;
      }
    }
    slots[hole] = {};
    --count;
    if (!count) {
      slots.reset();
      mask = 0;
    } else if (mask >= 7 && std::size_t(count) * 8 <= mask + 1)
      rehash((mask + 1) / 4);
  }
  /** Tests reported frontier agreement; membership coverage is checked separately. */
  bool equal() const
    requires(Keyed)
  {
    bool seen = false;
    Word expected{};
    for (const auto &slot : std::span(slots.get(), mask ? mask + 1 : 0))
      if (occupied(slot)) {
        if (seen && slot.value != expected)
          return false;
        expected = slot.value;
        seen = true;
      }
    return true;
  }
};
/** Canonical identities map to roots; fragments do not have separate identities. */
using ContainmentTable = IdentityTable<>;
/** One-word identifiers map to nonzero states or admission indices. */
using WordTable = IdentityTable<false>;
} // namespace sequencer
