# Acknowledgement-free compaction — 30 December 2026

Retained snapshot optimizations for list, text, tuple, map and value modes.
Deleted content was already absent. This round removes its empty Footage slots
and redundant positive Cues while preserving the identities, anchors and masks
needed to accept delayed offline edits. Masks still disappear only when the
existing acknowledgement requirements are met.

## Empty Footage slots

Compared with `c26749e6`, using the same wrapper and benchmark. List and text
start with 10,000 Frames and two admitted Authors. One Author remains offline.
Both builds were measured nine times, then again in reverse order.

| Workload                     | Footage slots before → after | MessagePack before → after |
| :--------------------------- | ---------------------------: | -------------------------: |
| Whole root, list/text        |                   10,000 → 0 |             10.1 kB → 61 B |
| Separate removals, list/text |                   10,000 → 0 |             10.1 kB → 79 B |
| Sixteen roots, list/text     |                   10,000 → 0 |            10.2 kB → 159 B |
| One of two roots, list       |               10,000 → 5,000 |          15.1 kB → 10.1 kB |
| One of two roots, text       |               10,000 → 5,000 |          10.1 kB → 5.07 kB |

Whole-root Cues shrink from 27 B to 23 B, and separate removals from 45 B to
41 B. One surviving root needs one additional Cue byte, 30 B → 31 B, to omit
the other root's empty slots. Partially removed roots keep their representation.

For separate list removals, restored Projection memory falls from 81.5 kB to
1.38 kB. Whole-root list export takes 2.28–2.60 µs instead of 71.7–80.9 µs in
these paired runs. Hydration does not improve uniformly.

## Cues metadata

Compared with `d5808a5c`, which already includes the Footage-slot optimization.
Both builds use the same current wrapper and workload, with five runs in each
order. List/text contain 10,000 Frames. Tuple/map use 100 slots and value uses
one, with 10,000 replacements before retaining or deleting the current content.
No offline Author acknowledgement is delivered.

| Mode       | Workload                |  Cues before → after | Reduction |
| :--------- | :---------------------- | -------------------: | --------: |
| List, text | Sixteen removed roots   |         121 B → 33 B |     72.7% |
| List, text | Branching removed roots |  18,283 B → 10,935 B |     40.2% |
| Tuple, map | Deleted history         | 152,296 B → 30,120 B |     80.2% |
| Tuple, map | Surviving history       | 151,695 B → 31,113 B |     79.5% |
| Value      | Deleted history         |     101,775 B → 29 B |    99.97% |
| Value      | Surviving history       |     101,769 B → 34 B |    99.97% |

Removed positives are reconstructed from masks. Same-Session list/text chains
infer their original anchors. Arbitrary branches retain explicit parent
references. Tuple/map/value masks already identify their one-slot target.
Active concurrent candidates remain available even when they currently lose.
Pending masks do not invent missing positives or enlarge tuple extent. Restoring
a snapshot reconstructs canonical history before the existing algorithms run.
This changes snapshot encoding, not conflict resolution or acknowledgement rules.

Deleted tuple/map history retains zero Footage slots instead of 10,100.
Surviving history retains only the 100 current values. Restored memory falls
from 1.55 MB to 1.23 MB for deleted tuple history, 1.64 MB to 1.24 MB for map,
and 1.57 MB to 1.19 MB for value. These are one Projection's native allocation
and JavaScript slot estimates, excluding referenced application values.
Text estimates include retained UTF-16 code units. They are not process RSS.

## Tradeoffs and limits

- Tuple/map history export takes 0.87–1.09 ms instead of 1.76–2.78 ms across
  the two run orders. Value deletion export takes 0.51–0.54 ms instead of
  1.50–1.58 ms.
- Branching list/text export takes 0.63–0.68 ms instead of 0.27–0.31 ms.
  Both encodings are built in one traversal and the smaller Cues are retained.
  The additional work roughly doubles export time in this case.
- Sixteen-root hydration increases to 24–29 µs from 14–19 µs. Small timings
  also vary between runs. Untouched document sizes stay unchanged.
- With the same wrapper and bundled dependencies, ESM grows from 244,249 B
  to approximately 261 kB, or 66,332 B to 71.6 kB after minification and gzip.
  Both distributed formats exceed the earlier 250 kB / 70 kB limits.
- Stored Cues shrink, but hydration reconstructs the original identities.
  Wire-size savings therefore do not imply proportional live-memory savings.
- Emitting paired masks in negative-record order compressed better but slowed
  hydration. Reordering decoded roots also increased generated WASM size and
  introduced another slowdown. Both were rejected. Paired masks occupy their
  original positive root's position in the retained encoding.
- Disabling coordinate-writer inlining did not meaningfully reduce bundle size
  and was rejected.

This is retained for data-size savings and safe offline replay, not accepted as
a uniformly faster runtime. No global minimum encoding or full lifecycle
regression clearance was established. Standalone Gossip encoding is unchanged.

## Verification and evidence

The final production run passed 679 tests. The targeted combined ASan, LSan and
UBSan run passed 186 tests, covering compaction, snapshot appends, memory,
validation and public convergence. Properties use fresh random seeds and cover
all five modes, delayed and duplicate delivery, repeated snapshots, attachments,
pending targets, malformed metadata and eventual acknowledged mask removal.

The convergence test now returns fast-check's Promise so failures reach Vitest.
Snapshot binding and validation skip implicit positives without consuming
application values. No expectation was relaxed to retain acknowledged masks.

The overall verification command still fails its coverage gate: 99.5% statements,
100% branches, 97.18% functions and 99.42% lines. Compatibility recorded 380 passes
and one failure because the matching local Firefox binary was unavailable.

[details.zip](details.zip) contains the paired raw measurements, benchmark
reports, verification logs, relevant source snapshots and the bundle comparison
method. Its SHA-256 manifest covers every evidence file. Measurements use
Node.js 24.16.0 on win32 x64, Intel Core i5-10210U. Setup, assertions, codecs,
destruction and JS process garbage collection are outside API timings.
