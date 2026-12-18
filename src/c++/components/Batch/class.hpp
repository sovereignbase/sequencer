#pragma once
#include "words.hpp"

namespace sequencer {
/** Local operations retained until their replication packet is returned. */
class Batch {
public:
  /** Projection whose existing editing algorithms author these operations. */
  const Word projection;
  const Word mode;
  /** Author Sessions shared by all coordinates in this callback scope. */
  const std::array<Word, 2> sessions;
  /** Coordinate stream; Footage remains in JavaScript. */
  std::vector<std::uint8_t> bytes;

private:
  BatchWriter writer;
  Coordinates pending;
  bool has_pending{};
  Gossip acknowledgements;
  Word pending_attachment{};
  std::vector<Word> attachments;
  void flush();

public:
  Batch(Word projection, Word increasing, Word decreasing, Word mode = 0)
      : projection(projection), mode(mode), sessions{increasing, decreasing},
        writer(bytes, sessions) {}
  /** Retains a canonical operation, joining only consecutive positive extensions.
   * @param coordinates Authored operation; no content is applied again.
   * @param attachment Index in the outgoing payload pool, or zero when absent.
   */
  void append(const Coordinates &coordinates, Word attachment = 0);
  /** Retains authored operations and their ordered acknowledgement reports.
   * @param gossip Authored operations and frontiers in replication order.
   * @param attachment Payload index for positive operations, or zero when absent.
   */
  void append(const Gossip &gossip, Word attachment = 0);
  /** Tests whether output is empty.
   * @return Whether no operation or acknowledgement was authored.
   */
  bool empty() const { return !has_pending && !writer.count && acknowledgements.empty(); }
  /** Finishes coordinates and writes the independent packet prefix.
   * @param prefix Receives author Sessions, acknowledgement reports and payload indices.
   */
  void finish(std::vector<std::uint8_t> &prefix);
};
} // namespace sequencer
