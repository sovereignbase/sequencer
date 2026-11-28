#pragma once
#include "../../class.hpp"
#include "ranges.hpp"

namespace sequencer {
struct SnapshotDeletions;
struct AttachmentStamp {
  std::uint64_t time{};
  Word session{};
  bool operator==(const AttachmentStamp &) const = default;
  bool operator<(const AttachmentStamp &other) const {
    return time < other.time || (time == other.time && session < other.session);
  }
};
struct AttachmentTarget {
  Word session{}, start{}, offset{}, count{}, value{};
};
struct PendingAttachment : AttachmentTarget {
  std::array<Word, 2> original{};
};
struct AttachmentValue {
  std::uint64_t time{}, references{};
  Word session{}, token{};
  AttachmentStamp stamp() const { return {time, session}; }
};
static_assert(sizeof(AttachmentValue) == 24);
struct AttachmentPacket {
  std::uint64_t clock{};
  bool snapshot{}, inherited{};
  std::vector<AttachmentStamp> values;
  std::vector<AttachmentTarget> ranges;
  std::vector<std::array<Word, 2>> originals;
};

/** Disjoint assignments to original Frames; values never enter native storage. */
class Attachments {
  Projection &owner;
  AttachmentRoots roots;
  ContainmentTable versions;
  WordTable collisions;
  std::vector<PendingAttachment> pending;
  std::vector<Word> unused;
  std::vector<Word> maybe_unused;
  Word selected{}, previous_clock{}, previous_strips{};
  Word combine_from{};
  std::size_t previous_versions{};
  std::vector<AttachmentRange> overlay(Index root, Word start, Word end, Word value,
                                       bool notify = false);
  Word bind(AttachmentStamp stamp, Word token);
  bool resolve(AttachmentTarget target, bool notify, std::array<Word, 2> original = {});
  void prune(Index root);
  void retain(AttachmentTarget target, bool combine = true);
  void release(Word value, std::uint64_t count) {
    values[value].references -= count;
    if (!values[value].references)
      maybe_unused.push_back(value);
  }

public:
  std::uint64_t clock{};
  bool inherited;
  std::unique_ptr<AttachmentPacket> incoming;
  std::vector<AttachmentValue> values{1};
  std::vector<AttachmentTarget> outgoing;
  std::vector<AttachmentTarget> touched;
  std::vector<std::array<Word, 2>> snapshot_originals;
  std::vector<AttachmentRange> changes;
  std::vector<Word> released_values;
  explicit Attachments(Projection &owner, bool inherited) : owner(owner), inherited(inherited) {}
  /** Keeps independently returned scopes from coalescing each other's targets. */
  Word mark() { return combine_from = Word(outgoing.size()); }
  /** Starts observing one existing content operation. */
  void prepare(Word operation, Word at, Word token, bool inherited);
  /** Clips deleted Frames and records an optional assignment to new Footage. */
  void finish(Word operation, Word count);
  /** Assigns one value to the selected visible Footage. */
  void attach(Word start, Word end, Word token);
  /** Reads visible assignment ranges without materializing one value per Frame. */
  void query(Word start, Word end);
  void events();
  /** Integrates validated assignments after their accompanying content operations. */
  void apply(const AttachmentPacket &packet, std::span<const Word> tokens, bool hydrate = false);
  /** Records translated intervals while the existing snapshot writer visits a root. */
  void snapshot_root(const Coordinates &c, const SnapshotDeletions *removed, bool visible_only);
  /** Releases unused values after transient outbound references have been consumed. */
  void collect();
  void discard_from(std::size_t first);
};
} // namespace sequencer
