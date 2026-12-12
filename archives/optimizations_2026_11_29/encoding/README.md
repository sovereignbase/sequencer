# Snapshot export and hydration

Starting revision: `79a072d0`, Sequencer 1.4.0. Node 24.16.0, V8
13.6.233.17-node.49, Windows x64, Intel Core i5-10210U. Release compiler and
flags are unchanged. A fresh five-run baseline covers all seven benchmark suites.
The two supplied external reports are context; their adapters remain untouched.

The accepted checkpoint is `deferred-endpoints-guarded`, following
`flat-frontiers-raw`, `in-place-snapshot`, `attached-string-slice`,
`bounded-text-cold` and `lazy-attachment-reader`.
The latest complete comparison covers six matched triples of all seven suites,
fresh original/default-run domain checks and six complete throughput triples
with every build-order permutation. Identical-code controls and separate
per-run observations investigate timing flags; mixed results remain recorded.
The `in-place-snapshot` checkpoint's twelve-triple comparison is also retained.
All seven official suites completed with default three runs and verified root
README updates at 2026-12-01T18:36:23.241Z. Content outside the six generated
benchmark blocks is unchanged.
All 503 tests, typecheck and 211,938 public differential/stress assertions pass.
The initial measured tradeoff below was explicitly accepted; not every timing
median improves.

| Artifact                   | Starting build | Accepted checkpoint | Difference |
| -------------------------- | -------------: | ------------------: | ---------: |
| Raw Wasm                   |      135,104 B |           131,311 B |   −3,793 B |
| Minified ESM               |      191,462 B |           187,428 B |   −4,034 B |
| Minified ESM + gzip        |       66,625 B |            64,770 B |   −1,855 B |
| Minified ESM + Brotli      |       55,355 B |            54,050 B |   −1,305 B |
| Minified CommonJS          |      194,321 B |           190,412 B |   −3,909 B |
| Minified CommonJS + gzip   |       66,952 B |            65,124 B |   −1,828 B |
| Minified CommonJS + Brotli |       55,615 B |            54,375 B |   −1,240 B |

The retained changes combine compact whole-root deletion tracking, bounded partial-root
bitmaps with zero-word SIMD prefix stores, normal-mode binding cleanup, and inline
one-byte and repeated-coordinate decoding. Numeric Gossip uses its existing native
Entries directly instead of constructing another descriptor array. Formats and
public signatures remain unchanged. Native inline paths and outlined continuations
are verified in linked Wasm; the JavaScript reader's inlining is traced separately.
Normal removal reserves room for its mask and ACK together. Attachment lookup is
activated once on first use, keeping the normal lookup body empty until needed.

The latest change defers hydration's visible endpoint discovery to its existing
final traversal build. Original three-run domain checks show concurrent create
and load about 26–28% faster; eight source lines and 174 Wasm bytes disappear.
Owner memory and encoded data stay equal. Full-suite controls and a separate
full-throughput repeat do not reproduce the larger initial shared edit flags.
Fast-read median shifts of about 4–15 ns remain recorded as a small tradeoff;
this is not an all-row regression-free claim. See
[hydration endpoints](../../optimizations_2026_12_01/deferred-hydration-endpoints.md)
for every cohort, rejection, remaining signal and acceptance limit.

The preceding change keeps parsed snapshot ACKs in one temporary native word
vector, removing per-Actor inner allocations. Raw pointer ranges retain the
writer's original fixed-width copy; a first iterator variant is rejected after
it made the compiler outline that copy and slowed small snapshots. Focused
multi-member constructors improve about 11–20%; the complete guards remain
mixed. See [flat snapshot frontiers](../../optimizations_2026_12_01/flat-snapshot-frontiers.md)
for all controls, allocator diagnostics and acceptance limits. The rejected
[parser boundary](../../optimizations_2026_12_01/binary-parser-boundary.md) and
[membership reservations](../../optimizations_2026_12_01/snapshot-membership-reserve.md)
are not included in this checkpoint.

The initial five-run comparison contains 1,133 rows, including 799 timings: 301 timing
medians improve by more than 5%, and 108 regress by more than 5%. Nine of those
regressing rows are slower in every matched pair; these are not the only slower medians.
Lifecycle `sequence` improves 22.09% (paired median −21.89%, paired IQR 3.89
percentage points), removal 7.01–10.08%, and replacement 6.47–8.79%.
No measured storage size increases. The nine consistent flags concern empty
creation, selected small reads, two attachment operations and three batch codec
timings. Batch encode/decode timings measure MessagePack separately from the
Sequencer API. All flags and their dispersion remain in the complete reports.

Five isolated memory pairs with 4,000 owners per fixture confirm about 39–41 B
less JS heap per hydrated normal-mode owner (7.9–15.0% in these fixtures).
Native allocation is unchanged; empty and attached owner heap is effectively
unchanged. RSS medians are lower, but overlap substantially. These fixtures share
their application payload, so the figures describe owner overhead, not total
independent-document memory.

The decoder's five original words-suite pairs against its bitmap parent (`window-zero4`):

| Operation                | Parent median | Candidate median | Difference |
| ------------------------ | ------------: | ---------------: | ---------: |
| Binary prepend create    |    623.631 µs |       573.226 µs |     −8.08% |
| Binary prepend load      |    624.599 µs |       590.445 µs |     −5.47% |
| Binary random load       |      2.011 ms |         1.886 ms |     −6.21% |
| Binary concurrent create |      2.344 ms |         2.251 ms |     −3.97% |

These targeted results do not establish a regression-free runtime. All per-row
samples, paired differences and IQRs are retained. External rankings have not been
remeasured. The initial complete guard and subsequent controls are described in
[experiment notes](experiment-notes.md), including rejected and deferred variants.

The preceding change bounds short-string concatenation when exporting large array
Footage as text. Ten complete pairs against the preceding checkpoint show
million-Frame plain and masked exports 64.29% and 65.94% faster, every pair faster.
Retained short-value output heap falls 96.85%; long-value output heap remains
effectively unchanged. This measures snapshot output, not persistent owner memory.
The complete 799-timing comparison has 78 medians more than 5% faster and 84 more
than 5% slower; none of those slower medians is slower in all ten pairs.
All lifecycle timing medians are within 3.42% of the preceding checkpoint.
Identical-code controls and follow-up attachment runs do not confirm the suspected
regressions. Raw mixed results remain available; this is not an all-row speedup
claim. See [array text export](array-text-export.md) for scope and controls, and
[reader and identity probes](reader-and-identity-probes.md) for rejected changes.

The empty-history shortcut is rejected: its first empty snapshot pair improves
50%, but its first populated pair regresses 752% by deferring native compilation.
Direct snapshot tuples, shared coordinate literals and the dedicated snapshot ABI
are also excluded from the current checkpoint. The stack-local query row remains
separate and deferred. No benchmark expectations or correctness checks are weakened.

Further rejected native experiments are recorded separately:

- [Block position lookup](block-position.md),
  [outlined block splitting](outline-block-split.md) and
  [incremental block weights](incremental-block-weights.md).
- [Inline single-entry tables](single-entry-tables.md) and
  [one-slot allocations](one-slot-tables.md).
- [Contiguous acknowledgement reports](contiguous-acknowledgements.md), including
  ordinal lookup and the smaller sentinel-cache variant. Their ACK-memory savings
  do not justify retaining the unresolved complete-suite performance tradeoff.
- [Shorter paired-key mixing](paired-key-mix.md), which reduces generated code
  but does not establish a clear constructor benefit in the targeted API suite.
- [Arena mask collection](arena-mask-collection.md): both collection directions
  improve targeted long-history snapshots but are rejected after complete guards
  retain non-local timing regressions.

[Compact repeated-coordinate state](compact-repeat-state.md) is rejected: smaller
source state loses useful vector copies and does not improve the decoder.
[Conditional repeat state](repeatable-only-state.md) is also rejected: skipping
unusable cache writes does not establish a decoder benefit.
[Direct snapshot Insertion construction](direct-snapshot-insertion.md) retains
the value-initialized variant. It constructs decoded Insertions in their
destination, reducing snapshot-reader loads/stores and halving the append
helper's stack reservation. The twelve-triple full guard, eighteen-pair domain
cohorts and original default-run checks investigate the non-local timing flags.
Prepend binary construction improves 5.34% against its parent; no persistent
owner storage is added. Gzip grows 54 B for each bundle. All mixed results remain
recorded; this is not an all-row or external-ranking claim.

[Attached string reads](attached-string-read.md) initialize an empty attachment
segment from a complete string span. Five targeted pairs improve 100/6,000-Frame
single-range array reads 68.20%/89.70%, with every pair faster. Million-Frame
returned-array heap growth falls 19.73%, RSS growth 19.15%; persistent owner
memory is unchanged. The ten-pair full guard, identical-code controls and five
additional checkpoint triples do not confirm the suspected regressions. All
mixed distributions remain documented. The six-line branch adds 17/21 B gzip
for ESM/CommonJS; Wasm is byte-identical to the preceding checkpoint. Official
default-three-run suites update the root README immediately after acceptance.

Raw artifacts and commands are retained under `temp/encoding_2026_11_29` during
active evaluation. The final archive will retain its evidence with this summary.
