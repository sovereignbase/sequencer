# Acknowledgement-free compaction

`npm run bench:compaction -- --frames 10000 --runs 3`

Both Authors are registered before one goes offline. The remaining Author
removes content and exports a Sequence without receiving any acknowledgement.
An unchanged document provides a control. Removal cases cover a whole root,
a partially removed root, separate removals of one root, several independent
roots and a removed root beside surviving content. List and text modes use
the same workloads.

Results include Cues and MessagePack bytes, retained Footage slots, one hydrated
Projection's memory, export time and hydration time. Memory estimates include
native allocation and array slots, excluding referenced list values. Text
also includes retained UTF-16 code units. Application validation,
attachments and batching are disabled. Setup and verification are untimed.
Each snapshot must restore the visible content and retain the offline Author
and removal history.

Writes `benchmark/.results/compaction.json` and `.md`. Use `--output` to keep
separate baseline and candidate measurements. Standard lifecycle results and
the repository README are not changed.

## Initial comparison, 30 December 2026

Compared with the WASM artifact at `c26749e6`, using the same TypeScript wrapper
and benchmark. Each document starts with 10,000 Frames. Both builds were measured
nine times, then measured again in reverse order.

| Workload               | Cues before → after | MessagePack before → after | Footage slots before → after |
| :--------------------- | ------------------: | -------------------------: | ---------------------------: |
| Whole root             |         27 B → 23 B |             10.1 kB → 61 B |                   10,000 → 0 |
| Separate removals      |         45 B → 41 B |             10.1 kB → 79 B |                   10,000 → 0 |
| Sixteen roots          |       121 B → 121 B |            10.2 kB → 159 B |                   10,000 → 0 |
| One of two roots, list |         30 B → 31 B |          15.1 kB → 10.1 kB |               10,000 → 5,000 |
| One of two roots, text |         30 B → 31 B |          10.1 kB → 5.07 kB |               10,000 → 5,000 |

For separate removals, hydrated list memory falls from 81.5 kB to 1.38 kB.
Whole-root list export takes 2.28–2.60 µs instead of 71.7–80.9 µs in these runs.
Hydration does not improve uniformly. Small timings also vary between run orders.
Untouched documents and partially removed individual roots retain their original
payload representation and size.

Only fully removed roots omit Footage. A single birth root can also omit its
positive Cues because its masks retain its identity and original extent. Other
roots retain their original anchor coordinates. Masks are discarded only after
the existing acknowledgement requirements are met.

[Latest results](../.results/compaction.md).
