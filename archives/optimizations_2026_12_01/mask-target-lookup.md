# Mask target lookup — under evaluation

Snapshot profiling of the accepted `deferred-endpoints-guarded` build identifies
canonical parent lookup during acknowledged-mask collection. In a bounded native
PC diagnostic, 45 of 179 self samples in TurboFan `Projection::sequence` land on
the paired table's value probe; another 20 land on the resolved parent's original
diff load. The diagnostic uses the retained lifecycle history at `up:6000`, not
the official recreated checkpoint. Its sampling shares do not establish an
official benchmark speedup. The complete official baseline and the subsequent
six-triple full guard remain available.

The earlier arena-scan experiments changed visitation order and failed their
guards. This probe retains Structural Order and every deletion-union algorithm.
It also preserves the existing word-writer implementation after both varint
experiments failed their targeted comparisons.

## Hypothesis

A materialized mask has no Footage. Its existing `content_start` word can instead
retain the resolved canonical target index, using a named union member without
increasing `Insertion`, arena storage or owner state. Arena growth preserves
indices, canonical identities retain their root indices, and export compaction
does not erase live arena entries. A successful lookup can therefore be reused
by later exports, including after unrelated edits.

Initialize this internal mask word to zero when materializing a Strip. Resolve
it on demand during acknowledged-mask collection, preserving the existing lookup
on the first export. A zero result remains unresolved and is retried rather than
being treated as a successful cached lookup. Positive Footage offsets, tuple
Versions, pending canonical Insertions and every public/wire field keep their
existing meaning. Splitting a mask may discard a cached lookup but must never
retain an invalid index.

The expected benefit is removing repeated hash/probe work from later exports.
First export and mask materialization may become slightly more expensive due to
initialization and the cache branch/store; they must be measured explicitly.
No additional allocation or semantic serialization state is allowed.

## Evaluation

Use the same original public benchmark fixtures and default inputs. Compare
initial exports separately from repeated exports; do not present repeated-only
results as a first-export improvement. Retain the original tests, exact public
output comparisons, future edits after hydration, overlapping/reordered masks,
complete acknowledgements and both tuple/sequence modes.

SIMD does not directly accelerate this dependent hash probe. The change removes
the probe when its stable result is already available; it creates no independent
memory stream. Inspect final linked Wasm for the cache branch, root load, arena
copy/vector changes and any non-local inlining changes. No SIMD, ILP or MLP gain
is presumed. Full-suite timing, owner allocation and every encoded size must be
checked before acceptance.

Evidence collected so far is under `temp/encoding_2026_11_29/`:
`accepted-current-snapshot-*`, `accepted-native-snapshot-command.json`, native
assembly/PC/source-offset/Wasm-context files and the losslessly verified compressed
V8 log. Its original 2,573,777 bytes were compressed to 661,412 bytes and verified
by decompressed size and SHA-256 before removing the uncompressed duplicate.

## First implementation

The lazy lookup reused the existing word and reset it inside `Strips::append`.
All 503 tests and 211,938 differential/stress checks passed; 152 compatibility
checks passed, with only the existing unavailable local Firefox binary remaining.
Insertion size and field offsets stayed unchanged. A one-owner allocator sample
matched the baseline exactly: 416 live-delta bytes and 400 released bytes.

Six balanced diagnostic triples used the original lifecycle checkpoint states
with compaction, destruction and recreation preserved. Each first original export
was followed by seven additional unchanged exports, checked for exact snapshot
equality. Later exports improved at several checkpoints: down-10k, down-5k and
down-1k medians decreased 13.10%, 21.41% and 28.12%, every pair faster against
both controls. First exports were mixed; down-1k increased 17.24%/9.57% against
baseline/control, with only 4/3 slower pairs. These instrumented diagnostics are
not the full acceptance benchmark.

The original unmodified seven-suite guard then retained all 1,133 rows over six
balanced triples. All 334 size/memory rows were unchanged. Two timing rows were
more than 5% slower in all six pairs against both controls:

| Row                                        | Baseline median | Candidate median |  Change | Control change |
| ------------------------------------------ | --------------: | ---------------: | ------: | -------------: |
| Numeric concurrent load                    |    3,128,651 ns |     4,143,226 ns | +32.43% |        +27.74% |
| Individual random-word batch-fixture apply |    5,050,450 ns |     6,232,350 ns | +23.40% |        +18.18% |

Other mixed and at-least-five-pair signals are retained in the complete triage;
they are not classified as resolved. This version is **not accepted**. Raw Wasm
grew by 82 bytes and ESM gzip by 128 bytes. Native code changed in allocation,
splitting, extension, snapshot import and export, despite the intended export
target. The reset in every Strip append is an avoidable materialization cost.

## Known-origin refinement — under evaluation

Remove the reset from generic arena append. Non-tuple apply and hydration already
resolve the canonical parent before allocating a mask; initialize the reused
word from that existing index there. This adds no lookup and can avoid the lookup
on the first export too. Local mask literals already initialize their unused word
to zero, so they retain lazy lookup. Splitting a materialized mask can preserve
its valid same-owner cached index. Pending operations are assigned the resolved
index only when they materialize; tuple Footage offsets remain unchanged.

The required source audit includes basic Gossip, packed batches, snapshot import,
merge, pending replay, local removals and split continuations. In particular,
snapshot and packed-batch readers can supply a nonzero offset for negative
records, so simply removing the generic reset would be incorrect. Both pass
through the audited non-tuple apply/hydrate entry points.

No refinement benefit is claimed before generated-code inspection, correctness
checks and matched original benchmark measurements. The original implementation
and all `mask-target-lookup-full-*` and `mask-target-lookup-exports-*` evidence
remain frozen under `temp/encoding_2026_11_29/`.

Generated-code review rejected the union representation before timing the
known-origin variant: although allocation matched the parent again, splitting
and extension retained extra loads. Restoring the original `content_start` field
and naming mask access through an inline reference accessor restored exact parent
Wasm bodies for allocation, splitting, extension and snapshot coordinate reading.
Only apply, export and the dispatch body containing hydration changed. This
isolates the union aliasing effect without adding storage.

The next code-generation refinement preserves hydration's original const Insertion
copy and writes the known root into the newly allocated mask afterward. The
mutable temporary had reduced dispatch vector occurrences from 150 to 140;
whether preserving the original copy shape removes that cost must be inspected
and measured. The intermediate union known-origin version passed the full quality
checks; the accessor version passed exact differential and acknowledgement
comparisons. Neither intermediate version has benchmark acceptance evidence.

The const-copy refinement restores all 150 dispatch vector occurrences. Only
three final native bodies now differ from the accepted parent: apply has the same
263 loads, 207 stores and 81 vector occurrences; export adds three static loads
and one store while retaining 20 vector occurrences; dispatch adds one load and
one store while retaining its original vectors. Allocation, splitting, extension
and coordinate reading match the parent exactly after symbol normalization.

`mask-target-preserved` passes all 503 tests, type checking and all 211,938
differential/stress assertions. Compatibility passes 152 checks with the same
unavailable Firefox binary. Raw Wasm is 131,368 bytes (+57); ESM minification
187,458 (+30), gzip 64,968 (+198), Brotli 54,210 (+160). CommonJS minification is
190,442 (+30), gzip 65,323 (+199), Brotli 54,542 (+167). No owner fields or
allocation are added. Targeted original lifecycle/words/batch comparisons against
both the accepted parent and first lazy implementation are next; this remains an
unaccepted experiment until timing and the complete guard pass.

## Preserved-copy measurements

Six original lifecycle/words/batch triples against the accepted parent and first
lazy version did not repeat the original severe load/apply flags. Three different
one-run signals (numeric prepend apply and individual causal-word apply/receive)
were investigated with a new six-triple words/batch cohort using the original
three internal runs and an identical-code control.

None of its 156 process-median rows or 468 separate run-ordinal rows was more than
5% slower in all six pairs against both controls. The three earlier signals did
not repeat. One-control results remain available, including batch causal-word
apply +5.93%/+4.75% with 6/5 slower pairs; the value just below 5% is not treated
as proof of no regression.

The final original seven-suite six-triple guard then exposed one blocking row:
20k duplicate-remove apply changed 655.34 → 757.92 ns (+15.65%; +12.13% against
control), every pair slower against both. Median paired changes were +13.23% and
+13.02%, IQRs 12.77 and 7.41 percentage points. All 334 size/memory rows stayed
identical. Other at-least-five-pair signals are retained in the complete triage,
including first checkpoint calls and replacement, text and attachment cases.
This version is **not accepted**; its official README was not published.

Evidence: `mask-target-preserved-target-*`, all suite-qualified
`mask-target-preserved-defaults-*` files, the complete
`mask-target-preserved-full-*` comparisons and triage, and
`mask-target-preserved-full-decision.json` under the temporary evidence directory.

## Import-only initialization — under evaluation

Restore ordinary `Projection::apply` exactly. Basic Gossip readers and fresh local
mask literals already initialize their absent Footage offset to zero. Normalize
that unused word only for non-tuple negative records in packed-batch and snapshot
readers; keep tuple offsets unchanged. Hydration can still store its already
resolved parent into the allocated mask. Pending replay receives normalized
canonical records; splitting may retain a valid same-owner cached index.

The packed format's low bit describes single-Frame payloads, **not tuple mode**;
normalization uses the receiving Projection's actual tuple mode. Snapshot import
uses the snapshot tuple flag. Neither public coordinates nor Footage are changed.
The required next checks are exact generated-body equality for ordinary apply,
the complete correctness suite, and fresh original benchmarks of the flagged
paths before any acceptance decision.

## Import-only guard and smallest refinement

The import-only build passed 503 tests and 211,938 differential/stress checks.
Its complete seven-suite six-triple guard retained 799 timing and 334 space rows.
Every space row was identical. Two throughput signals (5k remove-head and 20k
values) were checked with a fresh six-triple original full-ascending throughput
cohort. Neither repeated, and no at-least-five-pair signal remained common to
both cohorts against both controls. Prepared before-state counts, storage and
one-owner memory matched in all 3,276 comparisons against both controls; this
does not infer JS element kinds or attribute process memory.

A fresh six-triple repeat of all five domain suites did not retain any common
at-least-five-pair signal from the first guard against both controls. It exposed
a new four-field ordinary Projection batch-insertion row: +7.16%/+8.33%, all six
pairs slower against both controls. The original guard had the same row at
+5.21%/+8.49%, with four slower pairs per control. That earlier result is retained
rather than hidden by the five-pair cutoff. Other one-cohort signals, including
large first-export text and encode/decode timings, remain in the full triage.
The import-only build is **not accepted**.

The smallest refinement removes hydration's known-parent prefill too. The normal
apply and hydrate source files now exactly match the accepted parent. New
non-tuple masks enter with zero through either their literal/default construction
or the two normalized external readers; same-owner split copies may preserve
valid cached indices. Only export performs lookup and memoization. This limits
the proposed benefit to repeated exports and avoids claiming a first-export gain.

The resulting `mask-target-minimal` linked module changes exactly three native
bodies: packed-batch reading, snapshot coordinate reading and sequence export.
The central dispatch body and every ordinary read/edit body match the parent
exactly after symbol normalization. The modified bodies retain all original
vector occurrences. Raw Wasm is 131,418 bytes, versus 131,311 for the parent.
Correctness, its own first/repeated-export measurements and complete benchmark
verification remain required before acceptance.

Raw evidence includes `mask-target-import-full-*`,
`mask-target-import-through-repeat-*`, `mask-target-import-domains-repeat-*`,
`mask-target-import-review.json` and all `mask-target-minimal-*` files. None of
these unaccepted variants has replaced the official README checkpoint.

## Decision: reject every mask-target cache variant

The minimal version passes 503 tests, type checking and all 211,938
differential/stress assertions. Compatibility passes 152 checks; the existing
local Firefox executable is unavailable. Its six-triple complete guard retains
799 timing and 334 space rows. Every space row is unchanged. Raw Wasm grows
107 B; minified ESM/CommonJS grow 116 B each, gzip grows 72/69 B, and Brotli
grows 50/34 B. There is no persistent owner-memory saving.

A separate six-triple diagnostic keeps original checkpoint compaction and
recreation. Each first export is followed by seven unchanged exports; the last
snapshot must equal the first. Later exports at down:15k/10k/1k improve
9.67%/14.56%/27.43% against the parent and 9.85%/16.82%/34.05% against its
identical-code control, every pair faster against both. First exports remain
mixed. This establishes reuse benefit, not a first-export or general workload
speedup. An empty repeated-export result is quantized and mixed.

The complete guard's empty-constructor signal did not repeat in six original
three-run attachment triples: 532.68 → 507.06 ns, −4.81% against the parent and
−0.13% against control. The original guard and all its other apparent losses
remain retained. A fresh six-triple throughput/batch/attachment cohort, also
with the original three internal runs, has no process-median row over 5%
slower in all six pairs against both controls. Nevertheless, its separate
first-run observations contain unresolved losses against both controls:

| Original case                     |     Parent → candidate | Difference | Against control |
| --------------------------------- | ---------------------: | ---------: | --------------: |
| 100-Strip duplicate-replace apply | 1,353.70 → 1,594.94 ns |    +17.82% |         +23.01% |
| 100-Strip tail removal            |   996.02 → 1,091.54 ns |     +9.59% |         +16.79% |
| Concurrent-character batch decode |     113.00 → 122.85 µs |     +8.72% |         +10.93% |

Each is slower in all six pairs against both controls. Parent paired medians
are +19.55%, +10.47% and +6.04%; paired IQRs are 15.93, 7.49 and 1.96
percentage points. Other run positions are mixed. Earlier attachment-read
signals change between cohorts; several at-least-five-pair signals also remain
in the complete triage. No result is removed or pooled to conceal these cases.

An actual raw-module audit checks all 144 defined function bodies and indices,
all non-code sections, the TypeScript sources and glue outside the embedded
Wasm. Only the two external coordinate readers and sequence export differ.
Ordinary constructor, read, edit and allocation bodies are identical. This
rules out accidental source changes, but does not explain the timing signals
or prove a JS engine/GC cause. No new SIMD, ILP or MLP stream is introduced:
the intended gain is removal of repeated dependent hash probes.

Reject rather than retain the unresolved tradeoff for a repeated-export-only
gain. Restore the original fields, reader expressions and export lookup. A full
rebuild reproduces accepted glue SHA-256
`2440ab374b6b5378ff2531969ae2897ded62a525ec0821ec7efa7206c91ee990`.
No cache variant enters the official README checkpoint.

Evidence: all `mask-target-minimal-full-*`, `mask-target-minimal-exports-*`,
`mask-target-minimal-attachments-default-*`,
`mask-target-minimal-verification-*`, `mask-target-minimal-identity.json` and
`mask-target-restored-*` files under `temp/encoding_2026_11_29`. All earlier
variants and their distributions are retained separately in the same directory.
