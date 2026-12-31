#include "class.hpp"

namespace sequencer {
void Batch::flush() {
  if (!has_pending)
    return;
  if (pending_attachment && attachments.empty())
    attachments.resize(writer.positives);
  if (!attachments.empty() || pending_attachment)
    attachments.push_back(pending_attachment);
  writer.append(pending);
  has_pending = false;
}
void Batch::append(const Coordinates &coordinates, Word attachment) {
  auto c = coordinates;
  if (mode == 3) {
    c.anchor_diff = attachment - 1;
    attachment = 0;
  }
  if (has_pending && c.extension() && pending.session == c.session &&
      c.start == pending.start + Word(pending.diff) &&
      std::int64_t(pending.diff) + c.diff <= INT32_MAX &&
      (pending.extension()
           ? c.anchor_session == pending.anchor_session && c.anchor_start == pending.anchor_start &&
                 c.anchor_diff == pending.anchor_diff + Word(pending.diff)
           : c.anchor_session == pending.session && c.anchor_start == pending.start &&
                 c.anchor_diff == Word(pending.diff))) {
    pending.diff += c.diff;
    return;
  }
  flush();
  if (c.diff > 0) {
    pending = c;
    pending_attachment = attachment;
    has_pending = true;
  } else
    writer.append(c);
}
void Batch::append(const Gossip &gossip, Word attachment) {
  for (const auto &entry : gossip)
    append(entry.coordinates, attachment);
}

void Batch::finish(std::vector<std::uint8_t> &prefix) {
  flush();
  writer.finish();
  prefix.clear();
  WordsWriter<> header(prefix);
  header.byte(255);
  header.byte((!(writer.flags & 4) ? 5 : 4) + (!attachments.empty() ? 4 : 0));
  if (writer.positives > UINT32_MAX / 4)
    throw std::bad_alloc();
  header.uint(writer.positives * 4 + (writer.flags & 3));
  for (Word sign = 0; sign < 2; ++sign)
    if (writer.flags & (Word(1) << sign))
      header.session(sessions[sign]);
  if (!attachments.empty())
    for (const auto index : attachments)
      header.uint(index);
}
} // namespace sequencer
