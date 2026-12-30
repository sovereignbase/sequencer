# Acknowledgement-free compaction

`npm run bench:compaction -- --frames 10000 --runs 3`

Both Authors are registered before one goes offline. The remaining Author
removes content and exports a Sequence without receiving any acknowledgement.
An unchanged document provides a control. Removal cases cover a whole root,
a partially removed root, separate removals of one root, several independent
roots and a removed root beside surviving content. List and text modes use
the same workloads, including 1,000 branching roots. Tuple and map use at most
100 slots, value uses one. Their history cases replace individual slots for
the requested number of edits, then either retain the current values or clear
them. The document size stays bounded while unacknowledged history grows.

Results include Cues and MessagePack bytes, retained Footage slots, one hydrated
Projection's memory, export time and hydration time. Memory estimates include
native allocation and array slots, excluding referenced list values. Text
also includes retained UTF-16 code units. Application validation,
attachments and batching are disabled. Setup and verification are untimed.
Each snapshot must restore the visible content and retain the offline Author
and removal history.
The JSON also records encoded Cues rows separately from reconstructed canonical
Insertions. Implicit positives are excluded from Footage slot counts. Tuple
length includes empty positions and must not be read as a visible-value count.

Writes `benchmark/.results/compaction.json` and `.md`. Use `--output` to keep
separate baseline and candidate measurements. Standard lifecycle results and
the repository README are not changed.

## Cues comparison, 30 December 2026

Compared with the WASM artifact at `d5808a5c`, using the same current TypeScript
wrapper and benchmark. Each build was measured five times in each order.
List and text start with 10,000 Frames. Tuple, map and value retain 10,000
replacements without receiving the offline Author's acknowledgements.

| Mode       | Workload                |  Cues before → after | Reduction |
| :--------- | :---------------------- | -------------------: | --------: |
| List, text | Sixteen removed roots   |         121 B → 33 B |     72.7% |
| List, text | Branching removed roots |  18,283 B → 10,935 B |     40.2% |
| Tuple, map | Deleted history         | 152,296 B → 30,120 B |     80.2% |
| Tuple, map | Surviving history       | 151,695 B → 31,113 B |     79.5% |
| Value      | Deleted history         |     101,775 B → 29 B |    99.97% |
| Value      | Surviving history       |     101,769 B → 34 B |    99.97% |

Untouched documents and the existing single-root list/text cases keep the same
Cues size. Deleted tuple/map history retains no Footage slots instead of 10,100.
Surviving history retains only the 100 current values. Hydrated memory falls
from 1.55 MB to 1.23 MB for deleted tuple history, 1.64 MB to 1.24 MB for map,
and 1.57 MB to 1.19 MB for value. These are one Projection's allocation estimates,
not process RSS.

Tuple/map history export takes 0.87–1.09 ms instead of 1.76–2.78 ms across the
two run orders. Value deletion export takes 0.51–0.54 ms instead of 1.50–1.58 ms.
There is a cost for arbitrary list/text branches: export takes 0.63–0.68 ms
instead of 0.27–0.31 ms because it builds both representations and keeps the
smaller one. Sixteen-root hydration also increases to 24–29 µs from 14–19 µs.
Small control timings vary between runs. This is a data-size improvement, not
a claim of uniform speed gains.

With the same wrapper and bundled dependencies, ESM bundle size increases from
244 kB to 261 kB, or 66.3 kB to 71.6 kB after minification and gzip. This exceeds
the earlier 250 kB / 70 kB limits. Preventing the coordinate writer from being
inlined did not meaningfully reduce that size and was not retained.

Fully removed roots can omit their positive Cues when masks retain enough
information to reconstruct them. List/text chains infer their anchors, while
branching roots store an explicit parent reference. Tuple/map/value masks already
identify their one-slot target. Pending masks whose targets have not arrived do
not invent positives or enlarge tuple extent. Partially removed list/text roots
keep their ordinary representation. Original identities and anchors remain
available after hydration. The remaining masks are discarded only when the
existing acknowledgement requirements are met.

[Latest results](../.results/compaction.md).
