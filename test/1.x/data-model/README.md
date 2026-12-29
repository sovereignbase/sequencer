# 1.x data compatibility

Run with `npm run test:1.x`, or as part of `npm test`.

The SHA-256 sums in [1.4.1.ts](1.4.1.ts) protect the captured MessagePack files
in [`artifacts/1.x`](../../../artifacts/1.x). Tests decode those files and check
Gossip replay, constructor restoration, merge and Sequence export.
Current Sequences must also be readable by the pinned 1.4.1 package.

Cases cover array, text and fixed/dynamic tuple modes, numeric and binary words,
attachments and inheritance, packed batches, extension, concurrent edits,
reordered and repeated delivery, missing Footage, acknowledgements and compaction.

Do not change existing artifacts, hashes or expected results. A new feature may
add cases under its own release. Existing cases remain required throughout 1.x.
