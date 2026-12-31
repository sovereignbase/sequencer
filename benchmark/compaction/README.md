# Snapshot compaction

Run `npm run bench:compaction` to compare Cues, MessagePack size, retained
Footage, memory and sequence/project time across all five modes.

List and Text cover full removal, partial removal and branching anchors.
Tuple, Map and Value also cover replacement histories and pending removals.
The benchmark verifies restored content and delayed-operation replay.

Fully removed Footage is omitted. Positive identities may be reconstructed
from masks, which retain the removal and its original coordinates.
Application validation, optional attachments and batchFor are disabled.
Results are written to `benchmark/.results/compaction.json` and `.md`.
