# Acknowledgement-free compaction

Both Authors are admitted before they stop communicating. One removes content
and repeatedly saves and restores its Sequence without receiving the other's
edits or acknowledgements.

Fully removed positive content must not occupy Footage slots. Its canonical
identity and the removal remain available for delayed edits and redelivery.
The tests cover insertions at the beginning, middle and end of deleted content,
delayed extensions, snapshot merging, attachments and several removals of one
root. Generated offline histories use fresh seeds and distinct random Authors.
Malformed omission flags and roots not fully covered by retained masks are
rejected without changing the Projection.

Reconnection must preserve the concurrently inserted content, reject no valid
packet and never resurrect the original content. Complete acknowledgements
still remove the remaining masks through the existing compaction rules.
