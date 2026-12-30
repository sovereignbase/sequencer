#pragma once
#include "../../types/type.hpp"
#include <span>

namespace sequencer {
/** Bounds-checked byte reader; each instance owns only its snapshot Session dictionary. */
template <bool Dictionary = false> class WordsReader {
  std::span<const std::uint8_t> bytes;
  std::vector<Word> sessions;
  // Count separately because older formats can admit zero as their first Session.
  Word first_session{}, session_count{};
  Word previous_session{}, previous_start{}, previous_size{};
  Word previous_anchor_session{}, previous_anchor_start{};
  Coordinates repeated_coordinates;
  Word repeated_anchor_delta{}, repeated_start_delta{};
  bool repeatable{};
  Word repetitions{};

  // Keep multi-byte bounds and overflow handling outside the common one-byte path.
  [[gnu::noinline]] Word uint_tail(Word value) {
    for (Word shift = 7; shift <= 28; shift += 7) {
      const auto part = byte();
      if (shift == 28 && part > 15) {
        valid = false;
        return 0;
      }
      value |= Word(part & 127) << shift;
      if (!(part & 128))
        return value;
    }
    valid = false;
    return 0;
  }

public:
  std::size_t position{};
  bool valid = true;
  bool compact{};
  bool delta_anchors{};
  explicit WordsReader(std::span<const std::uint8_t> input) : bytes(input) {}
  std::size_t remaining() const { return bytes.size() - position; }
  std::uint8_t byte() {
    if (!remaining()) {
      valid = false;
      return 0;
    }
    return bytes[position++];
  }
  [[gnu::always_inline]] Word uint() {
    const auto part = byte();
    return part < 128 ? part : uint_tail(part & 127);
  }
  Word session() {
    if constexpr (Dictionary) {
      auto index = uint();
      if (compact) {
        if (!index)
          return 0;
        --index;
      }
      if (index) {
        if (index > session_count) {
          valid = false;
          return 0;
        }
        return index == 1 ? first_session : sessions[index - 2];
      }
    }
    if (remaining() < sizeof(Word)) {
      valid = false;
      return 0;
    }
    Word value;
    std::memcpy(&value, bytes.data() + position, sizeof(value));
    position += sizeof(value);
    if constexpr (Dictionary) {
      if (!session_count++)
        first_session = value;
      else
        sessions.push_back(value);
    }
    return value;
  }
  [[gnu::always_inline]] Coordinates coordinates(Word remaining_records = 0) {
    if constexpr (Dictionary)
      if (repetitions)
        return repeat();
    return read_coordinates(remaining_records);
  }

private:
  Coordinates repeat() {
    --repetitions;
    auto c = repeated_coordinates;
    c.anchor_start =
        (delta_anchors && c.anchor_session == previous_anchor_session ? previous_anchor_start
         : c.anchor_session == previous_session                       ? previous_start
                                                                      : 0) +
        repeated_anchor_delta;
    c.start = previous_start + previous_size + 1 + repeated_start_delta;
    previous_start = c.start;
    if (delta_anchors) {
      previous_anchor_session = c.anchor_session;
      previous_anchor_start = c.anchor_start;
    }
    return c;
  }
  [[gnu::noinline]] Coordinates read_coordinates(Word remaining_records) {
    const auto begin = position;
    if constexpr (Dictionary) {
      if (compact && remaining() && bytes[position] == 255) {
        ++position;
        repetitions = uint();
        if (!repeatable || !repetitions || repetitions > remaining_records) {
          valid = false;
          return {};
        }
        return repeat();
      }
    }
    const auto control = byte();
    Coordinates c;
    const auto compact_fields = Dictionary && compact;
    const auto inline_anchor = !Dictionary && (control & 66) == 66;
    const auto zero_point = compact_fields && (control & 80) == 80;
    c.session = inline_anchor || (control & 1) ? session() : previous_session;
    if (inline_anchor    ? (control & 17) == 17
        : compact_fields ? zero_point && (control & 2)
                         : (control & 64) && (control & 2))
      valid = false;
    c.anchor_session = inline_anchor                                       ? c.session
                       : zero_point || (!compact_fields && (control & 64)) ? 0
                       : control & 2                                       ? session()
                       : Dictionary && delta_anchors && (control & 128) && previous_anchor_session
                           ? previous_anchor_session
                           : c.session;
    const auto anchor = Dictionary && delta_anchors && c.anchor_session == previous_anchor_session
                            ? previous_anchor_start
                        : Dictionary && c.anchor_session == previous_session ? previous_start
                                                                             : 0;
    const auto anchor_delta = control & 8 ? uint() : 0;
    c.anchor_start =
        anchor + (Dictionary ? (anchor_delta >> 1) ^ (0u - (anchor_delta & 1)) : anchor_delta);
    c.anchor_diff = inline_anchor    ? control & 1    ? uint()
                                       : control & 16 ? 0
                                                      : 1
                    : compact_fields ? control & 16   ? 0
                                       : control & 64 ? uint()
                                                      : 1
                    : control & 16   ? uint()
                    : control & 64   ? 0
                                     : 1;
    const auto predicted =
        Dictionary ? c.session == previous_session ? previous_start + previous_size + 1 : 0
        : !c.birth() && c.anchor_session == c.session ? c.anchor_start + c.anchor_diff + 1
                                                      : 0;
    const auto delta = control & 4 ? uint() : 0;
    c.start = predicted + ((delta >> 1) ^ (0u - (delta & 1)));
    const auto size = control & 32 ? uint() : 1;
    if (!size || size > Word(INT32_MAX))
      valid = false;
    c.diff = std::bit_cast<std::int32_t>(control & 128 ? 0u - size : size);
    if constexpr (Dictionary) {
      // Repeated records cannot admit Sessions; retain their decoded deltas
      // instead of parsing the preceding bytes again for each repetition.
      repeatable = begin && !(control & 3);
      repeated_coordinates = c;
      repeated_anchor_delta = (anchor_delta >> 1) ^ (0u - (anchor_delta & 1));
      repeated_start_delta = (delta >> 1) ^ (0u - (delta & 1));
    }
    previous_session = c.session;
    previous_start = c.start;
    previous_size = size;
    if constexpr (Dictionary)
      if (delta_anchors) {
        previous_anchor_session = c.anchor_session;
        previous_anchor_start = c.anchor_start;
      }
    return c;
  }

public:
  /** Reads the reversed footer and excludes it from subsequent field bounds.
   * @return Declared record count; malformed input also clears valid.
   */
  Word records() {
    Word value = 0;
    for (Word shift = 0; shift <= 28; shift += 7) {
      if (bytes.empty()) {
        valid = false;
        return 0;
      }
      const auto part = bytes.back();
      bytes = bytes.first(bytes.size() - 1);
      if (shift == 28 && part > 15) {
        valid = false;
        return 0;
      }
      value |= Word(part & 127) << shift;
      if (!(part & 128))
        return value;
    }
    valid = false;
    return 0;
  }
};
} // namespace sequencer
