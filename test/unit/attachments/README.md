# Attachments

`test.ts` checks range assignments, inherited inserts, explicit overrides,
causal replacement and deterministic concurrent winners. Assignments target the
selected original Footage; later concurrent inserts remain independent.

Both numeric and binary cases cover duplicate and reordered delivery, pending
extensions, partial deletion, tuple versions, batch edits and final-position
change ranges. Acknowledged snapshots translate surviving ranges and omit deleted
values. Hydration and merge preserve assignments through JSON or MessagePack.

Default wire shapes, disabled mode, malformed metadata and editor lifetime remain
part of the public contract.
Enabled but empty instances keep plain editing on the content path, including
after a snapshot has preserved their attachment configuration.
Nested snapshots during Footage string conversion retain only their own assignments.
