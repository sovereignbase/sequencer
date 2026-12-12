# Experiment notes

Chronological evaluation notes. Current status and headline measurements are in
the [summary](README.md); intermediate candidates below are not acceptance claims.

Starting revision: `79a072d0`, Sequencer 1.4.0. Node 24.16.0, V8
13.6.233.17-node.49, Windows x64, Intel Core i5-10210U. Compiler and Release
flags are unchanged. A fresh five-run baseline covers lifecycle, throughput,
tuple, text, words, batch and attachments before production edits.

Both supplied external reports use 1.4.0 at N=6,000. They provide context, not
an acceptance baseline. Integer-millisecond rows cannot establish precise
ratios when the fastest value rounds to zero. The external checkout and
adapters are read-only throughout this round.

Current native evaluation: one-allocation fragment bounds with the required-last-block
shortcut, on the bitmap candidate. The complete regression guard finished and
follow-up controls are investigating its apparent regressions. A separate JavaScript
experiment omits an unused attachment property during normal hydration. These
measurements are provisional, not an accepted checkpoint.

| Measurement                     | Starting build | Candidate |  Change |
| ------------------------------- | -------------: | --------: | ------: |
| Snapshot + MessagePack, down 10 |      19.981 ms | 12.918 ms | −35.35% |
| Two snapshots, up 6,000         |       8.271 ms |  5.050 ms | −38.94% |
| Raw Wasm                        |      135,104 B | 134,921 B |  −183 B |
| Minified ESM + gzip             |       66,625 B |  66,196 B |  −429 B |

Five-pair phase results retain exact hashes. A partial-million-character snapshot
is now 86.275→0.748 µs against the bitmap candidate. The earlier direct-range and
growing-bitset attempts are rejected below, as is the live-binding heap experiment
whose apply regressions repeated. No new live-heap or RSS win is claimed from that
binding experiment.

## Profile

The external encode path exports text and array snapshots, then uses
MessagePack. Loading decodes MessagePack and constructs two Projections. B1's
parse measurement also checks loaded values. B5 retains live editing history
between checkpoints.

A diagnostic captures the B5 workload generator's seeded trace and executes
it through the public API. Both peers and their empty array Projections share
one module, as in the factory. Earlier checkpoints export and hydrate without
replacing the live peers. Fixed diagnostic Actors and Session entropy are
identical across builds; this is not an external ranking run.

At the ten-chunk shrinking checkpoint, 100 sampled snapshot calls average
21.852 ms. Native `Projection::sequence` accounts for 88.97% of CPU-profile
samples; identity-table reservation accounts for 6.03%. Profiler start/stop
overhead remains visible in the raw profile and is not an API cost estimate.
At the 6,000-chunk growth checkpoint, full encode averages 13.041 ms in the
sampled run: native snapshot export accounts for 63.67% of samples and
MessagePack UTF-8 counting for 11.11%.

Hydration has a different profile: canonical identity insertion, coordinate
decoding, anchor placement and native allocation all contribute. Timings from
sampled runs are diagnostic only; acceptance uses unprofiled paired runs.

## Structural-link scheduling candidate

Read the next Structural Order link before compaction work for the current
Strip. Links remain immutable during export. No state, allocation, API or
encoded-coordinate rule changes. This exposes the next link load while
independent current-record lookups and bookkeeping execute.

Final Wasm inspection confirms the load moves before the compaction blocks.
Only `Projection::sequence` changes among common function bodies. Its WAT
shrinks 14,936→14,918 lines, retains 330 stores and 20 vector occurrences, and
changes 790→791 static loads. One i32 local disappears. Existing SIMD remains;
no additional SIMD gain is claimed. These static counts do not measure dynamic
memory latency or prove a hardware MLP gain by themselves.

Ten alternating process pairs retain identical snapshot SHA-256 hashes:

| Public-API phase          | Checkpoint | Before, ms | Candidate, ms | Change | Paired IQR, pp |
| ------------------------- | ---------- | ---------: | ------------: | -----: | -------------: |
| Two snapshots             | down 10    |     18.746 |        17.452 | −6.90% |          10.63 |
| Two snapshots             | up 6,000   |      8.502 |         8.179 | −3.81% |           8.89 |
| Snapshots + MessagePack   | down 10    |     18.497 |        17.539 | −5.18% |          12.53 |
| Two constructors          | up 6,000   |      0.967 |         0.982 | +1.49% |          13.52 |
| First two empty snapshots | up 0       |      2.928 |         2.724 | −6.98% |          17.77 |

Snapshot phases improve in eight of ten pairs; complete encode improves in
seven. Constructor results remain mixed. Each ordinary phase repeats fixed
calls per fixture; the empty case measures its first call. Exact call counts,
all observations and first-call times are retained separately.

Raw Wasm changes 135,104→135,083 bytes (−21 bytes). Minified ESM changes
191,462→191,614 bytes, gzip 66,625→66,659 and Brotli 55,355→55,364.
CommonJS changes 194,321→194,473 bytes, gzip 66,952→66,985 and Brotli
55,615→55,628. The inline encoding means fewer native bytes do not guarantee
fewer JavaScript bytes; the small bundle increases remain reported.
All 494 existing tests pass.
The complete five-pair, seven-suite guard retains 1,133 rows: 799 timing rows
and 334 space rows. There are 184 timing medians more than 5% faster and 192
more than 5% slower. Twenty-three slower medians are slower in every pair.
Packed append snapshot export is +8.79% by independent medians, +12.08% by
the paired median, with a 7.59-percentage-point paired IQR. The million-Frame
array masked snapshot is +18.94% (+18.10% paired; IQR 14.43 percentage points).

**Decision: rejected and restored.** Focused B5 gains do not justify these
unresolved full-suite losses. All raw observations remain available; no global
regression-free or competitive-ranking claim follows from the focused results.

Evidence is retained under `temp/encoding_2026_11_29`: frozen sources and builds,
external inputs, trace, configuration, raw profiles, disassembly and every
benchmark observation. It will be packaged after the active timing series.

## Whole-root deletion bookkeeping — superseded

The snapshot profile attributes about 6% of sampled time to removal-table
allocation and growth, alongside the dominant snapshot scan. A fully consumed,
acknowledged root currently receives both a hash row and a deletion-vector row,
even though it needs no per-Frame bits.

This experiment replaces those whole-root rows with a temporary native flag in
an unused bit of the existing 36-byte Insertion. A guarded index list restores
all flags before return, including exception unwinding. Only an eligible mask
that consumes the entire original extent may establish the flag; complete
frontier coverage alone is insufficient. Partial deletions retain their bitset
and prefix counts. Retained overlapping masks still query the original whole
extent when their coordinates are rebased.

Expected benefit: fewer temporary rows and hash-table growth during heavily
edited snapshot export, with no persistent arena-size increase. Risks include
extra fragment writes, cleanup work, native code growth, and displaced compiler
inlining. SIMD is unlikely to help the irregular hash/fragment walk; removing
hash work precedes any scheduling or gather rewrite. Final Wasm, exact snapshot
bytes, convergence, and all benchmark domains remain required before acceptance.

All 494 tests and the 22,029-assertion public differential check pass. Five
alternating fixed-trace pairs retain identical snapshot hashes:

| Phase                     | Checkpoint | Before, ms | Candidate, ms |  Change | Paired IQR, pp |
| ------------------------- | ---------- | ---------: | ------------: | ------: | -------------: |
| Two snapshots             | down 10    |     20.081 |        13.843 | −31.06% |           4.44 |
| Two snapshots             | up 6,000   |      8.681 |         5.678 | −34.59% |          10.16 |
| Snapshots + MessagePack   | down 10    |     18.322 |        14.615 | −20.24% |          11.28 |
| Two constructors          | up 6,000   |      0.954 |         0.934 |  −2.15% |           1.81 |
| First two empty snapshots | up 0       |      2.848 |         2.739 |  −3.81% |          11.40 |

These focused results are provisional pending the full guard. Live allocator
bytes after snapshot export remain 42,482,896 and memory capacity 72,220,672
bytes in the down-10 fixture, matching the baseline. Those measurements do not
measure temporary peak allocation.

Raw Wasm grows 135,104→136,695 bytes. Minified ESM grows 191,462→193,533,
gzip 66,625→67,184 and Brotli 55,355→55,788. CommonJS grows
194,321→196,392, gzip 66,952→67,503 and Brotli 55,615→56,036.
The proposed CPU/memory-work tradeoff therefore costs about 0.82–0.84% gzip.

Final linked Wasm changes five common function bodies. Four retain their static
instruction counts, with initialization masks covering the extra flag bit;
`Projection::sequence` grows 14,936→16,261 WAT lines, 790→886 loads and
330→341 stores. Static code grows because the guarded fast path replaces
dynamic hash/vector entries; reduced runtime work still requires measurements.
The snapshot function retains its existing 20 vector occurrences. Irregular
fragment links remain scalar; this experiment makes no SIMD or hardware MLP
speedup claim.

The complete five-pair guard has 1,133 rows (799 timing, 334 space). Lifecycle
snapshot export improves 20.23% by independent medians, 17.68% paired, with
3.76 pp paired IQR. However, 187 timing medians exceed +5%, including unresolved
losses in small exports. The disabled-attachment 6,000-Frame export is +47.80%
(+37.86% paired, IQR 8.05 pp), slower in all five pairs. The edited million-Frame
text snapshot is +24.97% (+27.62% paired, IQR 20.63 pp), also slower in all pairs.
Those observations are retained, not labeled harmless noise.

A separate five-pair warmed diagnostic confirms a smaller but consistent cost
on uncompacted single-root numeric snapshots: +10.57% (paired +11.09%, IQR
9.18 pp); extended single-root numeric export is +16.16% (paired +12.61%, IQR
7.72 pp). Binary extended export is +10.62%. All metadata/storage byte counts in
the full guard match. The nonzero persistent memory differences are allocator
rounding of a few bytes, not a new per-Insertion field size.

**Decision: not accepted as implemented.** A smaller pointer-based lookup is
being evaluated to remove the extra by-value deletion view from the hot loop
while retaining full-root marks. Its target and complete guard remain separate.
The fully acknowledged root / unacknowledged overlapping mask / surviving
children public check passes for plain and byte snapshots and subsequent edits.

## Whole-root pointer lookup — superseded

The follow-up restores the original pointer-based partial-deletion access. One
snapshot-local whole-deletion view serves immediately consumed mask-target
queries; it owns no allocated bitset. Positive roots use only stable partial
rows, and fully marked fragments are skipped before that lookup. Native marker
lifetime and exception restoration are unchanged. Partial rows retain their
original layout, avoiding an unrelated layout change in this follow-up.

All 496 tests, including both snapshot formats of the focused whole-root overlap
case, pass. Type checking passes; 22,029 public differential assertions and the
exact fixed-history snapshot hashes match the baseline.

| Phase                     | Checkpoint | Before, ms | Candidate, ms |  Change | Paired IQR, pp |
| ------------------------- | ---------- | ---------: | ------------: | ------: | -------------: |
| Two snapshots             | down 10    |     18.285 |        15.523 | −15.10% |          13.87 |
| Two snapshots             | up 6,000   |      8.852 |         4.980 | −43.74% |           6.42 |
| Snapshots + MessagePack   | down 10    |     18.953 |        14.002 | −26.12% |           7.06 |
| Two constructors          | up 6,000   |      0.958 |         0.943 |  −1.57% |           4.04 |
| First two empty snapshots | up 0       |      2.845 |         2.880 |  +1.24% |           3.45 |

Five warmed small-export pairs have independent-median changes of +2.50%/-1.01%
for numeric/binary single-root snapshots, −0.66%/−2.16% for extended single-root
snapshots, and −1.40%/+0.78% for partially masked snapshots. Every case has both
faster and slower paired observations. These diagnostics resolve neither all
production rows nor the small first-empty-call loss; the full matched guard is
required.

Final Wasm is 137,534 bytes. Four common bodies differ; three retain their
instruction counts while `Projection::sequence` grows to 16,780 WAT lines,
918 loads, 353 stores and 26 vector occurrences. Extra vector operations are
not counted as an optimization independently of measured dynamic work. A complete
five-pair, seven-suite guard is in progress under `pointer-full`.

Despite the larger raw module, the linked byte distribution compresses better:
minified ESM 191,462→194,603 bytes, gzip 66,625→66,432 and Brotli
55,355→55,215. Minified CommonJS 194,321→197,462, gzip 66,952→66,759
and Brotli 55,615→55,451. Thus the measured transfer artifacts shrink while
uncompressed artifacts grow; neither fact is omitted.

The pointer follow-up's complete guard improves full-lifecycle snapshot export
23.89% (paired −20.16%, IQR 6.73 pp). The edited million-Frame text snapshot
improves 22.29%, and disabled-attachment 6,000-Frame export improves 41.30%.
Its complete table retains 197 timing medians below −5%, 158 above +5%, and
32 every-pair slowdown flags. No global regression-free claim follows yet.

A same-build control now repeats all seven suites five times per side. Both
labels execute the same baseline directory, module, fixtures, seed and command;
only their report destinations differ. This measures the existing procedure's
variation before further attribution. For example, a flagged disabled attachment
read returns an empty JS array without calling Wasm, and the numeric-words decode
row calls the unchanged MessagePack decoder. Such observations warrant control
and focused profiling, not an unsupported declaration that every loss is noise.
All candidate and control observations remain retained separately.

The five-pair identical-build control has **31** every-pair slowdown flags, against
32 in the pointer experiment. All 334 control space rows match exactly. Control
examples include ordinary create +19.60%, numeric snapshot +10.22% and individual
append receive +25.19%. This establishes substantial variation in the complete
procedure; it does not individually exonerate every candidate row.

Ten fixed-burst, one-module public read pairs do not reproduce the large disabled
attachment / indexed-read losses: independent medians change −1.27%, −1.86% and
−2.05% for empty attachment, array-index and attached-value reads. The small byte
snapshot remains +9.56% (paired +9.70%, IQR 19.98 pp); a further source reduction
therefore removes the snapshot-local whole-target object from uncompacted calls.
One unmapped deletion row is created only when full-root marks actually exist.
Partial map indices and mask semantics are unchanged. This is a separate build.

A new destruction diagnostic, independently of the C++ optimization, confirms
same-job attachment retention. Five baseline processes destroy 2,000 instances
with 1,024-number attachment payloads each. Heap retains 17,039,136 extra bytes
in every process until the next event-loop turn; afterwards the difference is
2,560 bytes. Scalar attachments retain 588,880 bytes, falling to 480 bytes after
the next turn. The raw records also retain RSS and allocator observations; these
are destroyed-instance diagnostics, not estimates for one live document.
The [WeakRef rule](https://tc39.es/ecma262/multipage/managing-memory.html#sec-weakref.prototype.deref)
explains why deleting the owner mapping alone need not release the state's
payload references during the current execution. Explicit reference clearing is
prepared as a separate candidate, not mixed into the C++ experiment yet.

## Lazy whole-target row — superseded

The refined implementation removes the always-initialized local deletion view.
A shared unmapped row exists only when full-root marks exist. Ten fixed-burst read
pairs give small binary export −3.14% (paired −3.90%, IQR 9.91 pp) and partial
export +1.86% (paired −1.67%, IQR 10.11 pp). Indexed/attachment reads have mixed
observations and do not reproduce the earlier large losses. Five separate
small-export pairs remain mixed; partial numeric export is still +8.48%
(paired IQR 8.24 pp), retained for full-guard follow-up.

| Fixed-history phase       | Checkpoint | Before, ms | Candidate, ms |  Change | Paired IQR, pp |
| ------------------------- | ---------- | ---------: | ------------: | ------: | -------------: |
| Two snapshots             | down 10    |     19.164 |        14.545 | −24.10% |           5.69 |
| Two snapshots             | up 6,000   |      9.216 |         4.802 | −47.89% |           4.90 |
| Snapshots + MessagePack   | down 10    |     18.808 |        14.083 | −25.12% |           0.62 |
| Two constructors          | up 6,000   |      0.925 |         0.947 |  +2.36% |          11.85 |
| First two empty snapshots | up 0       |      2.905 |         2.689 |  −7.44% |           9.00 |

Large-history snapshot/encode gains repeat across the paired observations.
Constructor and first-empty results remain mixed; their paired medians are
+0.22% and −0.80%, so the independent medians are not advertised as reliable
startup or constructor gains. All exact snapshot hashes and 22,029 public
assertions match; all 496 tests pass.

Final Wasm is 135,327 bytes (+223). The combined snapshot body shrinks from
14,936 to 14,234 WAT lines, with 806 loads, 335 stores and the original 20 vector
occurrences. A shared 340-line deletion-query helper is now outlined (24 loads,
one store, no vector occurrences). This verifies the compiler layout change;
source simplification alone did not guarantee it. Neither extra SIMD nor new
hardware memory parallelism is claimed.

Minified ESM changes 191,462→191,798 bytes, gzip 66,625→66,935 and Brotli
55,355→55,600. CommonJS changes 194,321→194,657, gzip 66,952→67,257
and Brotli 55,615→55,856. The small compressed-size increase is explicit.
The complete five-pair, seven-suite guard (`row-full`) improves lifecycle snapshot
export 20.52% (paired −19.57%, IQR 4.17 pp). Constructor time changes +0.10%
and random apply +0.16%. Across 799 timing rows, 158 independent medians improve
more than 5%, 173 worsen more than 5%, and 23 rows are slower in every pair.
These include one-million-character text export +66.49%, which requires further
matched investigation. All serialized sizes match; seven allocator observations
differ by less than 0.001%. This is not a regression-free acceptance result.

## Release destroyed attachment payloads — evaluating

Explicit destruction now clears populated attachment references before deleting
their owner mapping. Empty states receive no redundant writes. The native module
is byte-identical to the preceding whole-target-row build.

Five matched processes give the following same-job heap changes after destroying
2,000 instances. Each process subsequently yields and collects again; the
diagnostic does not represent the memory of a live document.

| Attachment payload | Before, bytes | Candidate, bytes |     Change |
| ------------------ | ------------: | ---------------: | ---------: |
| Scalar             |       596,264 |          198,624 |    −66.69% |
| 1,024-number array |    17,031,848 |          153,184 |    −99.10% |
| Disabled           |        25,352 |           25,712 | +360 bytes |

The disabled difference is smaller than the baseline IQR (1,944 bytes). No RSS
improvement is asserted. Ten matched destruction-latency pairs remain mixed:
disabled +0.23%, enabled empty +3.19%, scalar −2.66%, array payload +2.65%,
and mixed disabled +0.95%; paired IQRs range from 7.84 to 23.44 percentage points.
There is no repeatable destruction-latency penalty in those observations.

All 497 tests and 22,029 public differential assertions pass. A focused test
checks preserved content, original failure cause and subsequent Gossip replay
after a snapshot accessor throws. TypeScript coverage remains 100%.
A complete five-pair, seven-suite comparison of baseline, native-only candidate
and combined candidate is retained as `clear-full`. Combined lifecycle export
improves 24.22%, create 4.58%, random apply 1.40% and values 7.65%. The 799 timing
rows contain 193 medians below −5%, 151 above +5%, and 17 every-pair slowdown
flags. The native-only and JS-only comparisons are retained separately. All
serialized-size observations match; seven allocator estimates differ by less
than 0.001%. The global no-regression target is not yet established.

The earlier million-character string-export flag does not repeat in this full
guard, but a separate fixed-count diagnostic initially shows a combined +14.86%
median across five processes. Extending both sides to 15 matched processes leaves
+9.22% (paired +3.27%, IQR 20.81 pp; mixed directions). The array counterpart is
−1.09%, and exact snapshot hashes match in every pair. These observations remain
in the record rather than being replaced by a favorable follow-up.

A ten-round same-process diagnostic alternates four independently warmed lanes:
two identical baseline builds, native-only, and combined. Loading order rotates;
each lane has independent monomorphic loop feedback and identical snapshots.
Each round measures 48 bursts of 32,768 public exports per lane. Native-only versus
combined changes −0.24% (paired −0.24%, IQR 2.28 pp). Baseline versus combined
changes +1.45% (paired +2.21%, IQR 6.63 pp), while the two identical baselines
differ +2.36%. This does not reproduce the large independent-process slowdown.

The enabled-but-empty attachment value flag (+70.77% in the full guard) also does
not repeat across ten fixed-burst process pairs: baseline versus combined changes
+0.41% (paired +0.34%, IQR 6.00 pp), native-only versus combined −2.14%.
Other complete-suite flags still require investigation; these controls do not
automatically dismiss unrelated rows.

The combined artifact uses the same 135,327-byte Wasm as the native-only build.
ESM minified is 191,915 B, gzip 66,974 B and Brotli 55,673 B; CommonJS minified
is 194,804 B, gzip 67,298 B and Brotli 55,889 B. Explicit reference cleanup costs
39/41 gzip bytes over the native-only ESM/CommonJS builds.

Random numeric hydration receives the same ten-round control, using the unchanged
production words fixture (6,000 edits), copied verbatim into a diagnostic entry.
Snapshots match exactly. Baseline versus combined changes −0.60%, native-only
versus combined +0.98% (paired +1.79%, IQR 3.64 pp), and identical baselines
−1.37%. The full-guard +9.24% constructor flag does not reproduce here.

## Whole-root bitmap — provisional

The current whole-root list writes a temporary flag into each affected native
Insertion and restores every flag afterwards. The next experiment replaces that
list and its restoration guard with a lazily allocated snapshot-local bitmap.
Canonical coordinates, ACK eligibility, consumed-fragment witnesses, partial
deletion rows and serialized output remain unchanged.

This could remove restoration work and reduce temporary storage for dense
deletions. A sparse whole deletion can instead require more temporary bytes:
the bitmap scales with allocated Strip indices rather than the marked subset.
Both sparse and dense histories, completely cleared history and partial deletion
therefore receive fixed-count public-API baselines before production changes.
The bitmap is not allocated when no whole deletion is observed. No SIMD or MLP
gain is assumed; the final Wasm and measured workloads must establish the result.

All 497 tests, 22,029 exact public differential assertions and the overlapping
whole-target/retained-mask check pass. The bitmap restores the original Insertion
layout: no temporary marker remains in native history.

Five matched pairs per build give these fixed-count public snapshot medians:

| History                | Baseline, µs | Prior candidate, µs | Bitmap, µs | Change from baseline | Change from prior |
| ---------------------- | -----------: | ------------------: | ---------: | -------------------: | ----------------: |
| Cleared                |        0.365 |               0.315 |      0.323 |              −11.33% |            +2.73% |
| Sparse whole deletions |    1,856.089 |           1,398.345 |  1,359.546 |              −26.75% |            −2.77% |
| Dense whole deletions  |    2,991.732 |           1,375.018 |  1,236.393 |              −58.67% |           −10.08% |
| Partial deletion       |      132.055 |             100.835 |     91.146 |              −30.98% |            −9.61% |

Paired IQRs versus baseline are 7.86, 5.67, 9.70 and 9.61 percentage points.
Versus the prior candidate they are 15.52, 0.27, 24.62 and 10.96 pp: incremental
dense/partial improvements are less settled than the large baseline gains.
All snapshot hashes match. Warmed allocator observations and linear-memory
capacities show no increase; these do not measure transient peak allocation.
The bitmap uses four bytes per 32 allocated Strip indices, whereas the preceding
list used four bytes per marked fragment. Sparse temporary-storage cost remains
an explicit limitation, even where the measured capacity stays unchanged.

Five separate lifecycle-history pairs give snapshot −38.44% at down 10 and
−41.68% at up 6,000. Snapshot plus MessagePack improves 34.23% at down 10.
Constructor time changes +9.16% (paired +4.77%, IQR 14.04 pp, mixed directions),
and first empty snapshots −3.27% (paired +2.01%, IQR 9.81 pp, mixed). Those two
rows remain unresolved rather than being advertised as gains.

Final Wasm is 134,749 B (−355 from baseline, −578 from the preceding candidate).
The snapshot body shrinks 14,936→13,768 WAT lines, loads 790→756 and stores
330→316; vector occurrences remain 20. A 357-line query helper is outlined,
with 25 loads, one store and no vectors. Bitmap initialization emits `memory.fill`.
No additional SIMD, ILP or hardware MLP improvement is claimed; fragment walks
retain their index dependencies, and the explicit restoration walk disappears.

ESM minified is 191,195 B, gzip 66,199 B and Brotli 55,130 B; CommonJS minified
is 194,084 B, gzip 66,529 B and Brotli 55,331 B. All are smaller than the starting
build despite including the JS destruction fix. A complete five-pair,
seven-suite guard is retained as `bitmap-full`.

That complete guard improves lifecycle snapshot export 21.57% from the starting
build and 1.79% from the preceding candidate. Lifecycle create changes −0.29%
and random apply −0.12%. There are 208 timing medians below −5%, 147 above +5%,
and ten every-pair slowdown flags. These include 20,000-size tail removal +13.90%
and batched random-character authoring +40.32%; they remain unresolved. A smaller
binary and a snapshot gain do not establish a global regression-free result.

## Hydrated Footage bindings — rejected

One binding now uses a two-element array literal. Multiple bindings retain exact
preallocation and filling. Ordinary tables omit the unused `attachments` property;
enabled attachment tables keep their WeakRef. No public data or native code changes.
The preceding one-condition property-copy experiment remains documented as a
rejected attempt; this candidate also changes the one-binding allocation path.

All 497 tests and 22,029 exact public assertions pass; TypeScript coverage remains
100%. Native module hashes match the preceding bitmap build exactly.

Five initial multi-case heap pairs showed inconsistent shared-root and RSS rows.
Separate-process cases remove interference from earlier fixture kinds. A further
four-lane control repeats each physical build twice, rotating process order; ten
process samples per build give the following live JS-heap deltas for 4,000 instances.
Payloads and the shared runtime are prepared before the live-instance interval.
These are averaged fixture costs, not universal object sizes.

| Fixture         | Before, B/instance | Candidate, B/instance |  Change | Before/candidate IQR, B |
| --------------- | -----------------: | --------------------: | ------: | ----------------------: |
| One root        |            269.075 |               228.647 | −15.02% |           0.154 / 0.152 |
| 32 roots        |            518.290 |               477.639 |  −7.84% |           1.110 / 1.005 |
| 64 shared roots |            269.978 |               229.798 | −14.88% |           0.851 / 0.090 |

Empty and enabled-attachment controls remain within their heap dispersion. All
native allocation deltas match. RSS is not a claimed improvement: identical-code
RSS controls vary, for example +11.93% for a one-root candidate control. The shared
fixture's initial +1.13% RSS difference becomes −0.02% in the expanded comparison,
within 164/64 B per-instance IQRs. All earlier raw observations remain retained.

Ten independent-process latency pairs give one-root create −39.47%, 64-root create
−6.50% and enabled one-root create −41.20%. Empty create remains +18.33% (paired
+12.10%, IQR 17.78 pp, mixed directions). Ten four-lane same-process empty controls
instead give −0.57% (paired +1.82%, IQR 28.24 pp; five slower rounds). Twenty
enabled controls give −11.43% (paired −13.95%, IQR 12.25 pp; two slower rounds).
The large random numeric constructor remains mixed: +1.85% independent medians,
−0.25% paired, IQR 5.32 pp.

V8 tracing retains inlining of the same create helper into Projection. The create
helper and public constructor have identical normalized bytecode instructions:
429 and 150 bytes respectively. This supports further controlled investigation
of the empty-call result; it does not guarantee equal native execution time.
Traced runs are diagnostic and excluded from acceptance timings.

ESM minified changes 191,195→191,221 B, gzip 66,199→66,214 B; CommonJS minified
194,084→194,110 B, gzip 66,529→66,543 B. The 15/14-byte gzip cost is explicit.
The complete five-pair, seven-suite guard completed as `binding-full`. Its direct
comparison uses the bitmap parent; the composite comparison reuses the unchanged
starting build's latest `bitmap-full` baseline, paired by workload seed rather
than adjacent execution time. This candidate is not yet accepted globally.

The direct comparison contains 200 timing medians below −5%, 162 above +5%, and
22 every-pair slowdown flags. Lifecycle create improves 7.33%; snapshot export
changes −2.55% and random apply +0.71%. The 1,000-size duplicate apply row changes
776.49→1,113.26 ns (+43.37%, paired +46.73%, paired IQR 7.31 pp), so the heap
saving is not sufficient for acceptance. All 334 space medians are unchanged or
smaller than the bitmap parent.

A separate fixed-input, four-lane duplicate-apply diagnostic uses two independent
instances of each build, identical snapshots and Gossip, rotated factory order,
40,000 warmup calls and 16 bursts of 25,000 calls. Ten rounds give +7.27% between
grouped independent medians but +0.78% paired (IQR 16.52 pp, six slower rounds).
This does not reproduce the 43% difference, but its much longer warmup is different
from the production benchmark. The production throughput suite is therefore being
repeated unchanged in five interleaved pairs as `binding-throughput-confirm`.

That repeat confirms 1,000-size duplicate apply +31.67% (819.79→1,079.40 ns,
paired +46.67%, IQR 26.33 pp). Fresh apply changes +16.95% and replacement apply
+37.50%. The memory benefit does not justify these reproducible regressions.
The binding initialization change is fully reverted; the explicit-destruction
cleanup is independent and remains. Both favorable memory measurements and
unfavorable runtime measurements are retained.

## Direct deleted-range counts — rejected

Snapshot rebasing requests a count of compacted Frames between two original
coordinates. The candidate computes that count directly rather than using a
mutable, unmapped deletion row to represent a completely deleted root. Partial
deletion rows retain their bitsets and prefix counts; they no longer carry a
whole-root length field. Positive-root lookup stays independent of whole-target
queries. Public formats, ACK eligibility and retained-coordinate semantics stay
unchanged.

All 497 tests pass with 100% TypeScript coverage, and the 22,029 exact public-API
comparison assertions pass. The acknowledged whole-root/unacknowledged-overlap
case also preserves both snapshot formats and subsequent edits.

Final Wasm shrinks 134,749→132,389 B. The snapshot body changes from 13,768 to
11,910 WAT lines, 756→678 loads and 316→335 stores; vector occurrences change
20→14. A 561-line scalar range-query helper has 30 loads, no stores and no vector
occurrences. These are static instruction counts, not executed instruction counts.
The change removes the temporary whole-row allocation and its mutable length
write. No additional SIMD, ILP or hardware MLP gain is claimed. The fragment and
hash-table lookups retain their dependent addresses; copying a smaller deletion
row also changes the compiler's vector/scalar choices.

Minified ESM shrinks 191,195→188,423 B, gzip 66,199→65,661 B and Brotli
55,130→54,720 B. CommonJS changes 194,084→191,312 B, gzip 66,529→65,991 B
and Brotli 55,331→55,058 B.

Five three-way snapshot comparisons (`range-whole`) retain exact output hashes.
Changes versus the preceding bitmap candidate are −3.75% for cleared history,
+1.42% for sparse whole deletions, −2.84% for dense whole deletions and +5.61%
for a partially deleted million-character insertion. The partial case is slower
in all five pairs; its paired median is +3.56%, IQR 1.84 pp. It remains unresolved.
Versus the starting build, sparse/dense/partial changes are −20.86%/−49.16%/−24.31%.

The five-pair fixed lifecycle-history comparison (`range-phases`) gives:

| Public phase              | Checkpoint | Starting build, ms | Candidate, ms |  Change | Paired IQR, pp |
| ------------------------- | ---------- | -----------------: | ------------: | ------: | -------------: |
| Two snapshots             | down 10    |             18.343 |        12.738 | −30.56% |          12.28 |
| Two snapshots             | up 6,000   |              9.048 |         4.892 | −45.93% |           5.43 |
| Snapshots + MessagePack   | down 10    |             19.581 |        12.849 | −34.38% |           9.03 |
| Two constructors          | up 6,000   |              0.955 |         0.967 |  +1.19% |           6.77 |
| First two empty snapshots | up 0       |              2.758 |         2.536 |  −8.04% |           7.00 |

Constructor and first-empty distributions remain mixed. Against the bitmap
candidate, full encode changes −8.27% (paired −3.80%, IQR 9.82 pp, mixed).
These phases neither establish competitive rankings nor resolve the partial-root
slowdown.

The complete five-pair seven-suite guard (`range-full`) retains all 1,133 rows.
Against the starting build, 178 timing medians improve more than 5%, 193 worsen
more than 5%, and 21 slower medians are slower in every pair. Lifecycle snapshot
export is −18.23%, while random apply is +5.34%. Against the bitmap candidate,
lifecycle snapshot export changes +4.94% and random apply +4.68%; 14 every-pair
slowdown flags remain. These are unresolved, not attributed to noise. Seven
allocator observations increase eight bytes against the starting build, and one
against the bitmap candidate; serialized document and update sizes are unchanged.

The smaller binary does not establish a runtime gain over the preceding
candidate. The partial snapshot's reproducible slowdown also remains. The direct
range-query rewrite and its deletion-row layout change are therefore reverted.

## Growing partial-deletion bitsets — rejected

This independent candidate starts from the bitmap implementation, preserving its
query helper and deletion-row layout. Bitsets grow only to the furthest consumed
Frame being marked. Prefix counts are prepared after collection, so any old prefix
area is still zero while growth admits it into the bit area. Existing boundary
queries already clamp to the prepared extent. Surviving Footage beyond the last
marked block is appended through the existing tail path.

The target is a small acknowledged deletion near the start of a large insertion:
the preceding implementation allocates and scans a bitset for the entire original
length. This removes zero-suffix work without a persistent field or format change.
Gradual growth may leave more vector capacity than an exact full-length allocation;
both sparse and dense histories, prefix/tail deletions and memory must be checked.
All 497 tests and 22,029 exact public assertions pass. Only the snapshot native
body changes: 13,768→13,744 WAT lines, 756→754 loads, unchanged 316 stores and
20 vector occurrences. Wasm changes 134,749→134,715 B; minified ESM+gzip
66,199→66,126 B and CommonJS+gzip 66,529→66,456 B. No additional SIMD, ILP or
hardware MLP gain is claimed: the intended benefit removes zero-suffix iterations.

Five three-way snapshot pairs (`extent-whole`) give a partial-million-character
snapshot 86.847→0.698 µs (−99.20%, paired IQR 0.014 pp) against the bitmap
candidate. Cleared/sparse/dense changes are +0.61%/−1.06%/+0.84%, all mixed.
All hashes match. The partial result has the same heavily warmed procedure as
the earlier whole-root comparison.

Separate processes test one prefix or suffix removal, 64 prefix removals and
128 distributed removals, at 1 Mi and 16 Mi UTF-16 code units. Every result is
hydrated and edited again. Five pairs (`extent-growth-checked`) show:

| Case                     |      Units | Before, µs | Candidate, µs |  Change | Linear-memory capacity, before→candidate |
| ------------------------ | ---------: | ---------: | ------------: | ------: | ---------------------------------------: |
| One prefix removal       |  1,048,576 |    115.460 |         2.810 | −97.57% |                                  1→1 MiB |
| 64 prefix removals       | 16,777,216 |  3,228.338 |        15.589 | −99.52% |                               4.19→1 MiB |
| One suffix removal       |  1,048,576 |    114.114 |       121.561 |  +6.53% |                                  1→1 MiB |
| 128 distributed removals | 16,777,216 |  2,652.004 |     2,511.963 |  −5.28% |                            4.25→8.13 MiB |

The suffix row is slower in every pair; paired IQR is 14.21 pp. The large
distributed row is mixed in latency but doubles retained linear-memory capacity
after temporary growth. That memory regression rejects this implementation
before a full timing guard; the growing-mark changes are reverted.
The preliminary diagnostic compared flat snapshot Footage with visible order and
failed on the unchanged parent. The corrected diagnostic checks hydrated values;
that invalid attempt remains recorded and is excluded from timing comparisons.

## One-allocation fragment bounds — evaluating

The next independent implementation starts from the bitmap candidate. When the
full bitset's block count exceeds the entire arena's Strip count, inspect the
target's existing fragment gaps to find an upper bound for deleted coordinates.
This scan is bounded by already materialized history; denser histories keep the
original allocation path. All removed gaps, including unacknowledged ones, may
enlarge the bound, so it never excludes a compactable removal. The row allocates
once and retains the preceding ownership and prefix-count representation.

All 499 tests pass at 100% TypeScript coverage, including the new distant-removal
case with complete three-Actor acknowledgement and a separate unacknowledged mask.
Both snapshot formats preserve values and subsequent edits. The 22,029 exact
public assertions and the whole-target overlap case also pass.

Wasm is 134,892 B (+143 from the bitmap candidate). Only the snapshot body changes:
13,768→13,888 WAT lines, 756→764 loads, unchanged 316 stores and 20 vector
occurrences. No new SIMD, ILP or MLP gain is claimed. Minified ESM+gzip changes
66,199→66,770 B and CommonJS+gzip 66,529→67,100 B. The 571-byte gzip cost is
explicit; runtime and capacity acceptance are pending in `fragment-growth`.

That first version's eight-case comparison has no larger linear-memory capacity
than its parent. Its million-unit suffix snapshot nevertheless changes +5.48%
(paired IQR 9.74 pp, mixed). Ten further pairs change +4.30% (paired +8.25%,
IQR 36.83 pp, mixed).

Diagnostic V8 traces establish tier mixing: snapshot function 121 starts under
Liftoff, then its TurboFan compilation completes during measured burst three.
Compilation takes 27/26 ms in the parent/candidate trace. These traced timings
are excluded. Final optimized x64 inspection retains the examined prefix-popcount
kernel's opcode/register sequence; its address moves by 0x200. This is not a
claim that the complete machine-code bodies are identical.

A four-lane, separate-process control uses two copies of each physical build and
2,048 warmup calls, retaining the same 512 timed calls and exact checks. Ten rounds
give grouped +2.16% (paired +4.28%, IQR 4.73 pp). The earlier short-warm observations
remain retained; this control does not replace production benchmark methodology.

### Skip a required final block

The refined `fragment-last-block` build skips fragment inspection when the first
consumed fragment already needs the original bitset's last block. No smaller
allocation is possible there. All 499 tests and 22,029 exact comparisons pass.
Wasm is 134,921 B. Only the snapshot body changes from the bitmap parent:
13,768→13,914 WAT lines, 756→764 loads, unchanged stores/vectors. ESM minified is
191,368 B, gzip 66,196 B and Brotli 55,092 B; CommonJS is 194,257/66,527/55,380 B.
The 571-byte gzip increase of the first version is eliminated.

Ten short-warm suffix pairs give +1.44% (paired +2.10%, IQR 7.38 pp, mixed).
Ten four-lane long-warm controls give grouped −3.28% (paired −2.95%, IQR 10.09 pp;
three slower rounds). Identical-code controls change −2.76% and −2.61%, also mixed.
No reliable suffix speedup is claimed.

The complete eight-case five-pair repeat (`last-growth`) gives:

| Case                     | UTF-16 units | Before, µs | Candidate, µs |  Change | Capacity, before→candidate |
| ------------------------ | -----------: | ---------: | ------------: | ------: | -------------------------: |
| One prefix removal       |    1,048,576 |    111.326 |         3.196 | −97.13% |                    1→1 MiB |
| One prefix removal       |   16,777,216 |  1,877.417 |         3.460 | −99.82% |                 4.13→1 MiB |
| One suffix removal       |    1,048,576 |    115.557 |       115.591 |  +0.03% |                    1→1 MiB |
| One suffix removal       |   16,777,216 |  2,371.121 |     2,306.721 |  −2.72% |              4.13→4.13 MiB |
| 64 prefix removals       |    1,048,576 |    139.651 |        14.005 | −89.97% |                    1→1 MiB |
| 64 prefix removals       |   16,777,216 |  1,981.466 |        13.499 | −99.32% |                 4.19→1 MiB |
| 128 distributed removals |    1,048,576 |    134.980 |       121.821 |  −9.75% |                    1→1 MiB |
| 128 distributed removals |   16,777,216 |  2,411.076 |     1,504.937 | −37.58% |              4.25→4.19 MiB |

Capacity describes the shared Wasm module's retained linear-memory buffer in this
two-peer diagnostic, not a per-Projection heap estimate. Cold and warmed timings
remain separate. Large-case IQRs and all raw first-call observations are retained;
the latency deltas do not isolate algorithm work from engine tiering and allocation.

Five warmed whole-history pairs (`last-whole`) give cleared/sparse/dense changes
+3.96%/+2.12%/−0.39%, all mixed. The partial-million-unit case improves 99.13%
(paired IQR 0.074 pp). The fixed lifecycle-history five-pair comparison gives:

| Public phase              | Checkpoint | Starting build, ms | Candidate, ms |  Change | Paired IQR, pp |
| ------------------------- | ---------- | -----------------: | ------------: | ------: | -------------: |
| Two snapshots             | down 10    |             18.636 |        12.634 | −32.21% |           0.58 |
| Two snapshots             | up 6,000   |              8.271 |         5.050 | −38.94% |           9.27 |
| Snapshots + MessagePack   | down 10    |             19.981 |        12.918 | −35.35% |           4.32 |
| Two constructors          | up 6,000   |              0.923 |         0.931 |  +0.89% |           3.17 |
| First two empty snapshots | up 0       |              2.995 |         2.760 |  −7.82% |           4.57 |

Constructor and first-empty directions remain mixed.

### Full guard and follow-up controls, 30 November

The complete five-pair, seven-suite `last-full` guard finished: 1,133 rows,
including 799 timing and 334 space observations. Of the timing medians, 186
improved by more than 5% and 180 worsened by more than 5%; 19 rows were slower
in every matched pair. This is not a globally regression-free result. The complete
row-level diff is `last-full5-baseline-to-fragment-last-block.json` in the raw
results. Lifecycle-average sequence improved 22.37%; create changed +1.92%,
apply −0.52%, remove.random −1.33%, and replace.tail −4.14%. Serialized sizes
were unchanged. Seven allocator observations increased by eight bytes each.

Follow-up controls use the same starting and candidate builds:

| Control                                                         | Pairs | Median change | Paired IQR, pp | Interpretation                                    |
| --------------------------------------------------------------- | ----: | ------------: | -------------: | ------------------------------------------------- |
| First production apply row, 100 strips                          |    10 |       +13.05% |          34.70 | Short-call regression remains under investigation |
| Warm duplicate apply, four rotated lanes                        |    10 |        −1.24% |           2.79 | Does not establish the cold result is harmless    |
| Binary random load, identical snapshot, four lanes              |    10 |        +0.33% |           2.55 | Original +8.05% does not reproduce here           |
| Down-1,000 constructor, identical captured snapshot, four lanes |    10 |        +0.67% |           2.19 | Original +10.81% does not reproduce here          |
| Original lifecycle down-0 sequence                              |     5 |        +0.64% |          58.36 | Mixed, single-call post-GC observation            |
| Original batch causal.words apply                               |     5 |        +8.73% |          10.01 | Slowdown persists, four of five pairs slower      |

The captured down-1,000 snapshots are byte-identical V8 serializations, SHA-256
`127d93acdc5c8c2cb029806aa9279e96e9ed4baf5f24650411a56a98ab212a46`:
240,346 bytes, 5,871 metadata words and 50,567 Footage values. The constructor
control includes the same length read as lifecycle management; destruction is
outside its timer. The normal down-0 snapshot is fully compacted (five words,
empty Footage, eight MessagePack bytes). Its noise is not evidence of retained
masks or an acknowledgement failure.

Diagnostic first-row V8 traces show the actual runtime dispatcher tiering after
the measured burst, while JavaScript apply/readResult/burst optimization overlaps
the burst. Dispatcher bodies are equal in size (14,127 Wasm bytes; 33,204 optimized
native-code bytes). Trace runs are excluded from acceptance measurements. Earlier
modules in the bundler trace belong to tooling, not Sequencer.

The next isolated experiment passes the binding and attachment state already
looked up by callers into `readResult`, removing its repeated table lookup and
WeakRef dereference. Hydration passes the replacement binding table. No protocol,
ownership, validation or persistent-state changes are intended. All 499 tests,
100% TypeScript coverage and 22,029 differential assertions passed. Ten unchanged
first-production-row pairs nevertheless changed +6.49% (five slower; paired IQR
43.58 pp), and five original batch-suite pairs gave causal.words apply +0.83%
(four slower; paired IQR 4.63 pp). No target benefit was demonstrated. The change
was reverted without a full guard; frozen source and all results remain as
`known-state`, `known-first`, and `known-batch`.

The next experiment prevents LLVM from merging the existing format-specific
`sequence_into` specializations into their caller. The current snapshot body is
roughly 17.5 KiB of Wasm and 40 KiB of optimized x64, incorporating both formats.
Prior V8 traces show about 26 ms to optimize it, with roughly 5.2 MB maximum and
12.9 MB cumulative compiler allocation. One noinline attribute tests whether
format-specific code reduces tiering and instruction-cache cost without changing
the traversal. This is a hypothesis: call overhead, hot snapshots, cold snapshots,
constructor behavior, artifact size and the complete suite must still be checked.

The `outlined` experiment was rejected. All 499 tests, 100% coverage and 22,029
differential assertions passed, but five matched phase pairs gave down-10 snapshot
−0.33%, up-6,000 snapshot +3.01% (all five slower), down-10 encoding +1.32%, and
create −1.02%. Five whole-history pairs gave sparse-history snapshot +10.10%
(all five slower; paired IQR 4.21 pp). No target improvement justified continuing
to a full guard. Wasm shrank 168 bytes to 134,753, but minified ESM gzip grew
1,307 bytes to 67,503; CJS gzip grew 1,299 bytes to 67,826. Final Wasm inspection
showed only the binary specialization remained outlined. Splitting source functions
alone did not deliver the expected reduction in execution cost. Source was restored
to `fragment-last-block`; raw `outlined-phases`, `outlined-whole`, native-code and
artifact results remain retained.

The `uint-cursor` experiment changes `WordsReader::uint` to read through a local
cursor and commit position after the complete varuint. Overflow and truncated
input retain their prior validity and consumed-position behavior. The existing
profile attributed 4.89% of constructor samples to the shared varuint body, making
this a bounded decoder experiment rather than a new wire format. All 499 tests,
100% TypeScript coverage and 22,029 differential checks passed. Linked Wasm shrank
300 bytes to 134,621; ESM/CJS gzip shrank 310/307 bytes to 65,886/66,220. Inlined
numeric-reader stores changed 289→263 and dispatcher stores 441→412; the separate
varuint body itself had 8→9 static stores. Vector counts were unchanged. Variable
lengths and conditional consumption make a SIMD rewrite unsuitable here; this
attempt reduces repeated state writes, not independent memory streams.

Ten four-lane random binary-load pairs gave +0.93% (eight slower, paired IQR
3.73 pp). Five phase pairs gave constructor −0.22% mixed, down-10 encoding +6.76%
mixed and up-6,000 snapshot +1.42% mixed. Five whole-history pairs were also mixed:
cleared −3.29%, sparse +1.11%, dense +1.78%, partial +4.63%. No reproducible decoder
benefit was demonstrated, so the prototype was reverted without a complete guard.
All frozen sources, generated-code findings and raw `uint-*` results are retained.

The following `optional-binding` experiment isolates omission of the unused
`attachments: undefined` field during normal snapshot hydration. It preserves the
original `new Array(count + 1)`, index-zero write and fill; the rejected
`single-binding` experiment changed those allocation details too. Attachment mode
still copies its WeakRef normally. The target is the measured object-property
overhead, without new maps, lookup helpers, ownership changes or wire changes.

The isolated five-pair heap control uses 4,000 live owners per process, preparing
shared payloads and the runtime before the interval and collecting process GC on
both sides. It measures per-owner heap deltas, not just serialized bytes:

| Fixture          | Parent heap, B/owner | Candidate, B/owner |  Change | Parent/candidate IQR, B |
| ---------------- | -------------------: | -----------------: | ------: | ----------------------: |
| Empty            |              213.544 |            213.486 | −0.06 B |           0.064 / 0.004 |
| One root         |              269.026 |            228.788 | −14.96% |           0.062 / 0.144 |
| 32 roots         |              518.272 |            478.100 |  −7.75% |           1.070 / 0.680 |
| 64 shared roots  |              270.462 |            229.986 | −14.97% |           0.992 / 0.568 |
| Attached control |              616.386 |            613.064 |  −0.54% |           0.082 / 0.024 |

The reproducible normal-hydration saving is about 40 bytes per owner. Native live
allocation is unchanged in every case. RSS is mixed (including +0.76% in the shared
fixture), so this does not establish a general RSS reduction. Attachment mode does
not omit its field; the small attached-control delta is not attributed to that
mechanism. Wasm SHA-256 is unchanged from `fragment-last-block`.

All 499 tests, 100% TypeScript coverage (991 branches), typecheck and 22,029 public
differential assertions pass. Ten original first-apply-row pairs give candidate
−6.59% against the session baseline and −4.97% against the native parent; each has
eight faster pairs, with paired IQRs 14.88 and 17.01 pp. These short-call controls
are not a substitute for the running five-pair, seven-suite `optional-full` guard.

The full `optional-full` guard finished: all 1,133 rows compared, including 799
timing rows and 334 space rows. There are 263 timing medians better and 146 worse
by more than 5%. Eleven rows are slower in all five pairs; none is the same row
as the previous native candidate's 19 all-pair flags. This changing set does not
establish either universal improvement or universal noise. Follow-ups retain both
native parent and starting build as controls. Lifecycle-average sequence is
−20.57%, create +0.87%, apply +2.89%, and values +2.42%. Native allocation slack
observations include eight-byte increases as before; encoded sizes are unchanged.

The eleven flagged rows are retire at 25,000; values.head at 100, values.middle at
10,000, values.random at 15,000 and values.tail at 25,000; text string-1,024
concurrent.apply, array-65,536 remove and array-1,048,576 merge; binary append
sequence; batch append decode; and batch causal.characters authoring. The complete
diff, distributions and IQRs are retained as
`optional-full5-baseline-to-optional-binding.json` and `optional-full-review.log`.
The batch decode timer covers MessagePack only, and words append sequence uses an
already authored live Projection; neither directly executes the changed hydration
assignment. They still require controls because indirect heap and JIT effects can
matter. The three-build original words/batch suites are being repeated five times.

Minified ESM/CJS grow five bytes each from the native parent. CJS gzip changes
66,527→66,529 bytes. This measurement isolates a small JavaScript conditional;
Wasm remains byte-identical. No external ranking is inferred from these local runs.

The three-build `optional-word-batch` follow-up exposes a cost that the heap gain
cannot justify on its own. In five original words-suite pairs, binary append create
is +9.28% versus the starting build (all five slower, paired IQR 6.99 pp), and
+13.51% versus the native parent (all five slower, IQR 11.51 pp). Binary append load
is +12.98% versus the native parent, all five slower. Therefore the property-only
candidate is not accepted. Binary append sequence remains variable but its median
is +30.31% against the starting build. In contrast, batch causal.words apply now
changes −0.15% against the start, with only one of five pairs slower; its previous
slowdown does not repeat in this confirmation.

The next isolated refinement uses the existing lazy attachment-owner map as a
proof that no attachment state exists: `attachmentOwners && content.attachments?.deref()`.
When attachment mode has never been used, this skips the absent-property lookup
on every binding shape. It introduces no state or ownership changes. It retains
the 40-byte field omission for measurement, but both changes will be removed if
the constructor cost persists. All normal/attachment combinations and the complete
regression guard remain required.

A fixed-input range-values diagnostic compares the byte-identical native parent
and property-only candidate in four rotated lanes, two copies of each. An initial
diagnostic assertion used an exclusive end; the unchanged parent correctly returned
1,001 values for the public inclusive range. That invalid diagnostic run is
excluded. The control was corrected to the established inclusive API on both sides;
production benchmarks and tests were not changed.

Ten corrected four-lane range controls give head/middle/random/tail changes
+2.78%/−1.17%/+1.59%/+1.75%, with paired IQRs 22.63/15.60/22.17/20.93 pp and
mixed directions. They do not reproduce a stable large hot-read penalty; they also
do not settle the original short production rows. Raw `optional-values-*` reports
retain both same-build A/A lanes.

The `bypass` refinement passes all 499 tests with 100% coverage (993 branches),
typecheck and 22,029 differential checks. Five complete original words-suite pairs
with starting/native-parent/candidate builds give binary append create −0.50%
against the start and −10.32% against the parent (mixed directions); load is −18.11%
and −25.60%, respectively. The former all-pair create/load regressions disappear.
Binary append sequence medians are +8.11% against the start and −2.60% against the
parent, but paired medians are −5.90%/−8.85%, with only one/two slower pairs. These
different distributions remain explicitly mixed rather than being reduced to a
single claim of a speedup.

Additional fixed-input constructor controls use a 6,000-character binary snapshot,
four rotated lanes, warmup, 16 timed bursts and ten rounds. Construction is timed;
destruction and value checks are outside. The normal-only control is +1.79%
(paired +2.33%, IQR 34.46 pp). The mixed-runtime control retains an unrelated
attachment-enabled Projection before constructing normal instances: −11.43%
(paired −1.12%, IQR 21.58 pp). Neither establishes a stable hot-constructor penalty;
the mixed median is not claimed as a reliable 11% win. Attachment values are checked
afterward. The complete `bypass-full` five-pair seven-suite guard is now running.

`bypass-full` finished with 231 timing medians better and 145 worse by over 5%,
out of the same 799 timing rows. Twenty-one rows are slower in every pair. Only
string-1,024 concurrent.apply repeats an all-pair flag from the property-only
guard: +9.62%, paired +8.62%, IQR 4.58 pp. Lifecycle-average sequence is −26.57%
and create −4.30%; apply is +4.27% by independent medians but −0.91% by paired
median. Do not infer universal regression freedom from these results. All rows,
including remove cases and enabled attachment reads, remain in
`bypass-full5-baseline-to-bypass.json` and `bypass-full-review.log` for follow-up.

The fixed-input values control was repeated using the production range width of
100, with 16,384 warmup calls. Head/middle/random/tail changes are
+11.34%/−4.99%/+0.84%/−5.53%, with mixed directions and paired IQRs
29.76/10.87/8.77/34.27 pp. In particular the head result is not resolved by the
larger-range control. Longer identical bursts and warmup are prepared as a separate
steady-state diagnostic; cold production behavior remains separately relevant.

The next `empty-attachments` refinement addresses concrete unnecessary work:
`attachments()` can return its empty result when the lazy attachment-values array
does not exist. It also reads that array once when actual values exist. The old
path called native range traversal even for attachment mode that had never stored
an attachment; that enabled-6,000 row was +53.71% in the preceding full guard.
No new cache, counter, payload allocation or wire state is introduced.

The native-error test now inserts an attached Frame before injecting a native read
failure. Its error assertions are unchanged: the test continues to require the
existing error on an actual native attachment read, rather than forcing a native
call for a known-empty result. All 499 tests, 100% coverage, typecheck and 22,029
differential assertions pass. Three-build original attachment suites are running
five times before deciding whether the refinement is useful.

Both empty-attachment variants are rejected for this checkpoint. The first cached
values-array variant changes enabled-6,000 empty reads +14.63% against its parent,
with four slower pairs, and disabled-100 reads +69.15%, all five slower. The more
minimal State-based variant improves enabled-6,000 reads 27.12% but produces an
all-pair +90.25% enabled-100 attached-values row and other all-pair regressions in
the original suite. All raw `empty-attachments-confirm` and `empty-state-confirm`
reports remain retained. The client and the native-error fixture were restored to
their pre-experiment forms; the error assertions were never removed.

The original text-suite five-pair confirmation remains important: string-65,536
replace is 1.188→1.605 µs (+35.07%, all five slower, paired IQR 7.77 pp) versus the
session starting build. String-1,024 concurrent.apply is +12.88% with four slower
pairs and a much wider IQR. The native parent, property-omitting parent and starting
build are all retained in `bypass-text-confirm`; these are not all explained away
by warm range reads. Diagnostic CPU profiles run the unchanged first two text sizes
through both representations in their original order. Under replace call stacks,
`readResult` is prominent, followed by allocation and Gossip work. Profile timings
are excluded from acceptance measurements, and array/string cases are not conflated
into a single explanation of the string-only regression.

A proposed source cleanup replaces obsolete numeric snapshot-output positions used
only as presence flags with booleans. It removes source lines but changes Wasm
134,921→134,926 bytes rather than producing the expected identical artifact. It is
frozen as `retained` and not adopted or combined with the next native experiment.

### Bitmap bounds at both ends

The `window` experiment extends the retained last-block optimization to the leading
untouched bitmap blocks. A bounded fragment walk finds the first and last consumed
gap, including unacknowledged gaps as conservative bounds; only acknowledged masks
are marked. The beginning is rounded down to a 32-Frame boundary. Mask writes,
prefix queries and exported gap positions translate through that beginning. The
existing metadata word is a union of whole-root length and bitmap beginning, with
empty/nonempty bitmap storage discriminating the two cases. The row remains
16 bytes in Wasm. No persistent state, format or public signature changes.

The original zero-boundary shortcut remains before the storage-mode checks. This
preserves the existing cheap `before(0)` query while targeting long-root tail
deletions whose prior bitmap still began at zero. Allocation remains a single
bounded resize; no incremental growth or duplicated bitset buffers are introduced.
All 499 tests, 100% TypeScript coverage, typecheck and 22,029 public differential
checks pass. Targeted timing, capacity and linked-code checks are running against
the byte-identical-JavaScript `bypass` parent, before a complete guard can decide it.

The first window timings are mixed and do not meet acceptance. Five original
warm-up pairs improve the 16-Mi-Frame tail snapshot by 99.85%, reducing shared
Wasm capacity in that two-peer diagnostic from 4.125 to 1 MiB. This is not a
per-Projection heap or process RSS measurement. A longer, identical 2,048-call
warm-up control confirms a real spread-deletion regression: +25.49% at 1 Mi Frame
and +17.41% at 16 Mi Frames, all five pairs slower. All snapshot hashes and
post-hydration edits still agree. Raw reports are `window-growth` and
`window-growth-warm`; the experiment is not accepted on the strength of tail wins.

TurboFan output for the actual snapshot export (function 121, selected by the
largest matching body rather than the tooling module's index collision) shows a
load of the row beginning inside the bitmap scan. The next isolated refinement
caches that beginning before the loop. Its purpose is to remove that repeated
load across append callbacks, not to claim SIMD or a universal performance win.
Both parent and original window builds remain in the five-pair comparison.

The cached-origin refinement is rejected. Five longer-warm-up pairs retain exact
snapshot hashes but change spread deletions +34.45% (1 Mi Frames) and +37.88%
(16 Mi Frames) versus the parent, and +17.62%/+17.45% versus the original window.
The source was restored to the original window before the next experiment.
`origin-growth-parent-summary.json` and `origin-growth-window-summary.json` retain
all paired samples. Assembly did show the repeated origin load, but removing it
was not a performance improvement.

The next isolated hypothesis targets prefix construction over untouched bitmap
words. Four zero words have identical prefix counts; a SIMD zero test and one
splat store can replace four scalar population counts and prefix stores. Nonzero
groups still use the original scalar prefix semantics, with a scalar tail. This
keeps the window representation and public data unchanged. Final linked Wasm,
spread/tail timings, dense-mask controls and the complete suite must decide it.

The linked `window-zero4` artifact contains the intended `v128.any_true`, splat
and vector-store operations in `SnapshotDeletions::prepare()`. The linker outlines
that helper; only snapshot export changes among pre-existing meaningful functions.
Wasm is 134,799 B (parent 134,921; starting build 135,104). Minified ESM is
191,301 B, gzip 66,292 B, Brotli 55,142 B, versus parent 191,376/66,200/55,148.
Thus gzip grows 92 B against the parent while remaining 333 B below the start.
Complete figures and exact artifacts are retained in `zero4-sizes.json`.

Five matched longer-warm-up pairs versus `bypass` give spread deletions
88.760→85.638 µs at 1 Mi Frames (−3.52%, paired IQR 3.78 pp), and
1,378.230→1,302.016 µs at 16 Mi Frames (−5.53%, paired IQR 18.62 pp).
Both signs are mixed across pairs: these are not claims of a stable 5% win.
The prior all-pair 17–25% slowdown is absent. Tail snapshots change
86.590→1.458 µs and 1,954.168→2.219 µs; the latter keeps the 4.125→1 MiB shared
Wasm-capacity reduction. All 499 tests, 100% TypeScript coverage, typecheck and
22,029 public differential assertions pass. The complete five-pair seven-suite
guard plus whole-root and phase controls are running before acceptance.

The five-pair `zero4-full` guard covers all 1,133 rows (799 timing). It reports
242 timing rows more than 5% faster and 180 more than 5% slower than the fresh
starting build. The full lifecycle sequence median is −19.96%, but this is not a
regression-free checkpoint. Repeated flags include text/string/65,536 replace
+17.87%, numeric append receive +38.90%, and individual batch append receive
+32.54%. Complete per-row observations and paired IQRs are retained in
`zero4-full-baseline-to-window-zero4.json`; none are hidden behind the aggregate.
All encoded-size medians remain unchanged. Seven memory rows grow by eight bytes,
consistent with allocator slack; the exact byte differences remain in the report.

Against its immediate parent, the five-pair whole-root controls vary −0.16% to
−1.26%, with mixed signs. The nearly-complete partial-root deletion control leaves
20 text Frames plus its independent head: −1.40% at 1 Mi Frames and +3.24% at
16 Mi Frames, mixed signs and paired IQRs 7.20/24.12 pp. It does not establish a
stable dense-bitmap regression. Phase controls show constructor up-6,000 +12.52%,
all five slower, with paired IQR 28.54 pp; this remains unresolved. The native
candidate therefore remains under evaluation despite its large tail improvement.

### Direct snapshot tuples

The next JavaScript-only experiment replaces the two optional spread expressions
in snapshot returns with direct two- or three-field arrays. Footage is evaluated
once and the returned fields retain their previous meanings and order. This
removes empty temporary arrays and iterable spread work on the normal path without
changing the native artifact (still exactly 134,799 B). It is frozen separately as
`snapshot-tuples`; correctness and size checks precede paired original-suite and
phase measurements. No native or benchmark-methodology edits are combined with it.

The direct snapshot-tuple experiment is rejected. All 499 tests, 100% coverage and
22,029 differential assertions pass, but the five-pair original-suite comparison
against `window-zero4` gives binary append load +12.42% (all five slower, paired
IQR 3.51 pp), enabled-6,000 create +20.26%, array-65,536 sequence.text +20.36%, and
other repeated regressions. Phase encode down-10 is −3.91% with mixed signs;
that does not justify the regressions. Original spread-based returns are restored
in the next candidate. Full parent and starting-build domain diffs are retained
under `tuple-confirm`; no timing or correctness expectations were weakened.

### Fixed coordinate copies

The next isolated JavaScript change copies native Insertion coordinates through
one six-element literal, shared with the existing local insert path. Numeric
Acknowledgements retain their variable-count reader and encoded bytes retain their
existing reader. Native `Output::expose` guarantees six words for sequence and
tuple Insertion descriptors; only acknowledgement descriptors carry other counts.
The source profile identifies `readGossip` and its callers as part of replace and
receive costs. The falsifiable hypothesis is that removing the general allocation
and fill loop for these fixed coordinates reduces their cost and produces packed
numeric arrays. The native artifact and public metadata values remain unchanged.

The shared fixed-coordinate literal is rejected rather than combined into the
native candidate. Five-pair first-two-size original text checks show no stable
replace win; numeric prepend snapshot is +7.04% (all five slower, paired IQR
2.28 pp), and binary prepend apply +6.80% (all five slower). A diagnostic
`--trace-turbo-inlining` run confirms V8 inlines the helper into insert,
readGossip and readResult. These trace timings are excluded. It is therefore not
correct to blame an extra helper call, and no further speculative helper changes
are retained. The exact original JS `window-zero4` client is restored.

### Stack-local whole-target query

Whole-target queries previously borrowed a final, unmapped deletion row. Appending
that row can allocate a deletion vector for whole-only snapshots or grow an
already-full vector of partial rows. The next candidate uses one local empty row
inside export and removes that append. Partial-row indices and whole-root marking
remain unchanged. It removes an allocation and potential row copying, introduces
no persistent state and keeps the original scalar prefix-query semantics.
Correctness, linked code and five-pair whole-root/phase controls decide this change.

The stack-local row remains a separate candidate, not part of the next ABI test.
Its five-pair controls have mixed signs: whole snapshots −3.26% to +2.14%, down-10
snapshot +5.28% (paired +3.28%, IQR 11.09 pp), other phases +1.65% to +4.89%.
Spread-1-Mi snapshots improve 7.42%; the 16-Mi spread result is −1.73% with mixed
paired signs. Wasm grows 16 B and ESM gzip grows 296 B. All correctness checks pass;
no universal win is claimed and no full-suite acceptance has been performed for it.

### Dedicated snapshot ABI

The next candidate restores the `window-zero4` snapshot algorithm and moves snapshot
exposure out of the general dispatcher into a two-argument `runtime_sequence` export.
It uses the same native snapshot algorithm, shared-Footage ownership revocation and
fifteen-word result header. The generic operation still delegates to it for internal
compatibility. The public wrapper stops supplying five irrelevant input scalars.
Snapshot export also avoids clearing mutation descriptors or exposing their headers.

Native-error tests inject failures through the new export; every code, message,
cause and identity assertion is unchanged. All 499 tests, 100% TypeScript coverage,
typecheck and 22,029 differential assertions pass. Linked-code comparison confirms
only the previous `runtime_dispatch` body changes, shrinking 10,295→9,959 WAT lines,
and a new snapshot frontend is added; snapshot computation itself is identical.
Wasm grows 209 B versus `window-zero4`, while minified CJS gzip is 66,608 B, 20 B
smaller. Five-pair phase and original text/words/attachment controls are running.

Dedicated-ABI phase controls improve the first cold pair of snapshots 2.936→1.860 ms
(−36.64%, paired IQR 7.41 pp), while snapshot up-6,000 is −3.56% with mixed signs.
Encode down-10 is +9.87%, mixed (paired +5.57%, IQR 3.40 pp). Original five-pair
small-text and words/attachment controls retain several all-pair flags: string-1,024
values.text +8.95%, string-65,536 apply.array +15.35%, disabled-100 create.empty
+9.87% and ranges-6,000 replace +10.72%. The dedicated ABI is deferred, not accepted
or combined into the next decoder candidate. Its native fault hooks and generated
export declarations are restored when returning to `window-zero4`.

An additional empty-history shortcut is rejected. It reuses native output only
when both history/Actor membership and all output vectors are empty. All 499 tests,
100% TypeScript coverage, 22,029 differential assertions and a separate 168-snapshot
cross-mode matrix pass, but timing shows cost deferral: first empty pair improves
1.986→0.990 ms against the dedicated ABI while the first populated pair regresses
0.130→1.110 ms (+751.73%, all five slower). A later populated checkpoint is unchanged.
The shortcut merely moves native compilation to a later API call and is fully
removed. Raw paired observations are in `empty-cold-dedicated-summary.json`.

### One-byte varuint path

The next isolated decoder change returns a one-byte unsigned value inline and
outlines only its continuation-byte loop. Source profiling attributes about 4.89%
of constructor samples to the existing shared varuint body. This differs from the
rejected local-cursor experiment: position updates and overflow/truncation semantics
are preserved, while the common one-byte field avoids a separate native call.
The continuation begins at shift seven and retains the original fifth-byte check.
The prototype restores the original generic snapshot ABI, client and fault hooks;
no snapshot shortcut or coordinate-array experiment is combined with it.

The split-varuint artifact is 133,411 B, 1,388 B below `window-zero4`. Minified ESM
is 189,409 B, gzip 65,567 B and Brotli 54,521 B; CJS is 192,313/65,898/54,922.
The one-byte function disappears as a separate native call and only `uint_tail`
remains. All correctness checks pass. Scalar handling is intentional: each next
field depends on the preceding variable-width field's consumed byte count; no SIMD,
ILP or MLP improvement is asserted without generated-code evidence.

Five phase pairs show create up-6,000 −7.51% against the parent and −8.84% against
the starting build, with mixed signs and paired IQRs 4.58/6.00 pp. Combined snapshot
and encoding gains versus the start remain −32.91% down-10 snapshot, −36.31%
up-6,000 snapshot and −28.69% down-10 snapshot+MessagePack. These include earlier
native changes and are not attributed solely to the varuint split.

Five original words pairs still show binary prepend create +8.23% versus the parent,
all five slower, paired +6.31% and IQR 6.48 pp. This blocks acceptance. The next
isolated refinement keeps repeated-coordinate materialization on an inline path
and outlines only decoding a new coordinate record. The repetition counter and
new-run bounds checks retain their existing meaning. It targets the head-chain
constructor without changing its encoded bytes or hydration algorithm.

The initial `repeat-split` variant passes all 499 tests, 100% TypeScript coverage,
typecheck and 22,029 differential assertions. Before any timings, its private
new-record decoder is simplified using the wrapper's precondition: no active run
can reach it. The duplicate `!repetitions` check is removed, and reading a new valid
run returns its first materialized coordinate immediately. The five-byte varuint
limits, repeatability flag, nonzero run count and remaining-record bound are intact.
The cleaned candidate is frozen separately as `repeat-fast`; no measurements of
the uncleaned variant are used to establish a performance claim.

The cleaned `repeat-fast` decoder passes 499 tests, 100% TypeScript coverage,
typecheck and 22,029 differential assertions. Generated symbols retain only the
slow `read_coordinates` functions; repeated coordinates are materialized in callers.
Five original words pairs against `uint-split` change binary prepend create
623.180→573.226 µs (−8.02%, all five faster) and load 665.433→590.445 µs
(−11.27%, all five faster). Against `window-zero4`, the same candidate is
−8.08% create, −5.47% load and −6.21% random load, with mixed signs except
concurrent create (−3.97%, all five faster). No original words row is more than
5% slower in all five pairs against either parent. Binary append sequence remains
noisy: +14.68% against `uint-split`, only three slower pairs, paired IQR 39.21 pp;
against the older bitmap parent it is −24.20%, only one slower pair. This is not
interpreted as an established win or regression.

Phase controls against `uint-split` remain mixed, including create +6.67% and
snapshot+MessagePack down-10 −8.85%. These preserve the complete raw observations,
not a universal improvement claim. The full seven-suite, five-pair guard against
the fresh starting build is now `repeat-full`; no acceptance decision precedes it.

Linked artifact for the current guard: `repeat-fast.wasm`, SHA-256
`29F6B57E4A4CDB275A2EC2C07A9923F772F8E50245A94A29F69A4E7FC5B84B30`. It is extracted from the same frozen production glue that is measured.
Inspection uses `C:/Users/jorts/emsdk/upstream/bin/wasm-dis.exe` on this final
linked module, followed by `direct-native-summary.mjs uint-split repeat-fast`.
The public differential command is `differential.mjs baseline repeat-fast 1200`.

Repeated-coordinate arithmetic still depends on the preceding logical start;
no new independent walker or load stream is introduced, so no MLP gain is claimed.
The contiguous 24-byte coordinate copy gains two vector occurrences in the actual
Reader::sequence body (54→56), but this is not used as an independent SIMD speed
claim. The targeted improvement is removal of a general decoder call for active
repetitions. Overflow, remaining-record and new-run validation paths remain scalar.

The complete `repeat-full` guard covers all 1,133 rows (799 timing). Versus the
fresh starting build, 246 timing medians are more than 5% faster and 145 more than
5% slower. Fourteen all-pair flags remain (including the duplicated scale-down/full
lifecycle remove.tail aggregate). Full-lifecycle sequence is −23.64%. The complete
per-row diff is `repeat-full-baseline-to-repeat-fast.json`; `repeat-guard-review.log`
records every flag and the seven eight-byte memory increases. Encoded-size medians
are unchanged. The flags remain unresolved, not accepted as noise.

### Direct numeric Gossip exposure

Native numeric Gossip previously allocated/fillled a second descriptor vector for
already-materialized Entries. This experiment publishes the original Entry array
directly. A pointer's two known-zero alignment bits distinguish direct numeric data
and tuple offsets; byte Gossip retains its existing descriptor format. Static layout
assertions bind the JS ten-word stride and fields to the actual C++ Entry layout.
No public field, serialized words or Footage representation changes.

The common native exposure function returns a pointer/count pair, replacing repeated
caller branches and descriptor setup. The numeric JS reader copies coordinates and
ACKs as before, then reads the same binding/offset fields directly. The byte reader
loses its obsolete numeric-format branches. The new path removes native descriptor
construction and duplicate metadata storage without introducing per-Projection state.

All 499 tests, 100% TypeScript coverage, typecheck and 22,029 public differential
assertions pass. Wasm is 132,631 B (−993 B versus the decoder parent); minified CJS is
191,581 B (−981 B), gzip 65,652 B (−362 B), Brotli 54,723 B (−227 B). Linked-Wasm
inspection and full size records are `direct-gossip-native-summary` and
`direct-gossip-sizes`. Original lifecycle, full text, words, batch and attachments
five-pair comparisons against `repeat-fast` are running before acceptance.

The first direct-Gossip control does not qualify: attachment enabled-6,000 sequence
+18.37%, create +28.68%, and single-range remove +31.05% are all-pair regressions;
several batch rows also regress. It does show lifecycle remove.tail −8.20% and
replace.head −11.97%, but neither aggregate excuses those failures.

Final Wasm shows the shared exposure wrapper absorbed the binary serializer.
`direct-gossip2` forces the small wrapper inline and keeps binary serialization
outlined. The generated wrapper disappears, and runtime_insert_binary returns to
its parent's 449 WAT lines, 27 loads and 44 stores. All correctness checks pass.
However, five triple-build pairs still show enabled-6,000 sequence +31.58% and
single-range create +20.39% versus `repeat-fast`, so this refinement remains blocked.

A diagnostic original attachment-suite V8 inlining trace finds the parent readGossip
inlined into readResult, while direct-gossip2's reader is repeatedly rejected.
Measured bytecode sizes are 388 B for the parent and 663 B after combining numeric
and byte paths. `direct-gossip3` extracts the numeric path: the entry reader is
349 B and numeric helper 304 B. A new trace confirms readGossip is again inlined
into readResult. These traced timings are excluded from acceptance observations.

The third variant preserves exactly the second variant's 132,711-B native module.
All 499 tests, 100% TypeScript coverage (1,024 statements, 1,002 branches,
57 functions, 907 lines), typecheck and 22,029 differential assertions pass.
Minified CJS is 191,800 B, gzip 65,695 B and Brotli 54,677 B. The original five-domain
five-pair comparison against `repeat-fast` is running as `direct-gossip3-confirm`.
The old coordinate-pointer lifetime already depended on the same Entry vector:
removing its descriptor table does not impose a new borrowed-data lifetime.

The third direct-Gossip control restores the previously repeated byte-path flags.
Five parent/candidate pairs have no all-pair >5% regression in lifecycle, words or
batch. Lifecycle medians are apply.random −4.51%, create −2.88%, remove.random
−4.80%, replace.head −3.77%, sequence −4.80%, and values −6.79%; these are local
controls against `repeat-fast`, not the starting build or competitor rankings.

Three all-pair flags remain for confirmation: string-1-Mi value.random +20.40%
(44.82→53.97 ns, paired IQR 31.90 pp), attachment ranges-100 replace +17.12%
(paired IQR 27.81 pp), and ranges-6,000 values.attached +8.63% (paired +2.80%,
IQR 11.54 pp). None is silently discarded. The full fresh five-pair seven-suite
run now includes starting build, decoder parent and `direct-gossip3`, both to
repeat these rows and to check every unrelated method and space metric.

### 2026-11-30 11:25 local: ten-run reader guard and shared-loop prototype

The `direct-gossip3-full` series now has ten runs per build for `baseline`,
`repeat-fast`, and `direct-gossip3`, all seven original suites. Runs 0-4 and 5-9
were collected separately with identical commands and alternating build order.
Complete diffs: `direct-gossip3-full-{baseline,repeat-fast}-to-direct-gossip3.json`;
the decoder-only control is `direct-gossip3-full-baseline-to-repeat-fast.json`.
The earlier five-run diffs are preserved as `direct-gossip3-five-*.json`.

Against the initial build: 1,133 rows / 799 timings; 241 timing medians improve
more than 5%, 103 worsen more than 5%. Two >5% slowdowns occur in all ten pairs:
throughput/25000/sequence +9.08% (paired +10.02%, IQR 8.88pp), and
text/string/1048576/replace +38.34% (paired +34.76%, IQR 35.48pp).
Nine-of-ten slowdowns are also investigated, not excluded by the all-pair filter:
checkpoint up5k values +13.44%, down20k values +6.44%, throughput 10k insert.random
+8.26%, 25k length +9.99%, 1k retire +6.03%, string65k replace +30.38% and remove
+16.89%, numeric append receive +12.95%, ranges100 attachments +58.58%.
Lifecycle sequence improves 23.30% (paired -22.88%, IQR 7.19pp); storage has no
increases. The native descriptor removal is not accepted as regression-free.
The full parent comparison also retains its flags, notably small string insertion
+9.58% and attachment-disabled 6k create +19.60% in all ten pairs. External rankings
are not remeasured. CPU-profile runs are excluded from these timing results.

Next isolated prototype `gossip-unified`: same native artifact and data layout;
replace the two JS Gossip readers with one shared loop, selecting stride and
coordinate/source offsets from the native pointer tag. Footage, ACK, tuple offsets
and attachment handling remain the same. This removes the extra numerical helper
and duplicated payload construction. V8 bytecode is 448 bytes, within the actual
inlining limit, and original attachment-suite tracing confirms readGossip inlines
into readResult. This differs from the rejected 663-byte dual-loop body.
All 499 tests, typecheck and 22,029 public differential assertions pass; TS coverage
remains 100%. Native Wasm remains 132,711 bytes. Min CJS 191,800 -> 191,518 bytes,
gzip 65,695 -> 65,638, Brotli 54,677 -> 54,723. Size data: gossip-unified-sizes.json.
SIMD/ILP/MLP: this step changes JS descriptor selection only; there is no native
loop transformation or additional independent data stream, and no parallelism
claim. The native artifact is unchanged. Target timing and full guard are pending.

### Shared Gossip loop rejected; next removal allocation experiment

Five matched original runs of lifecycle/text/words/batch/attachments compare
baseline, direct-gossip3 and gossip-unified. Focused diff is 748 rows /438 timings,
not the complete seven-suite guard. The shared loop does inline (448-byte body)
and removes source duplication, but has no sufficient representative target win.
Against its direct3 parent it slows lifecycle insert.tail 7.94% in all five pairs
(paired +5.34%, IQR 9.15pp), up5k values +17.87% (paired +12.53%, IQR 7.03pp), and
up20k values +24.02% (paired +12.28%, IQR 6.99pp). Other complete flags are retained
in gossip-unified-confirm-direct-gossip3-to-gossip-unified.json. Rejected; the exact
split-reader parent source is restored. A full guard is unnecessary for rejection.

The next hypothesis is strictly native: a nonempty normal removal must append at
least a reducing Insertion and its Acknowledgement. Reserving two Gossip Entries
before appending avoids the intermediate one-entry allocation, its copy and free.
The final vector capacity is unchanged; tuples and ACK-only empty removals retain
their old path. The public API, packet words and borrowed result lifetime do not
change. This is a scalar allocation-elimination experiment, not SIMD/ILP/MLP.
Reusing the shared output vector instead was considered but not implemented: it
would retain a large earlier removal capacity across later small edits, changing
retained-memory behavior. The two-entry reservation avoids that tradeoff.

`reserved-remove` validation: all 499 tests, typecheck and 22,029 differential
assertions pass. Linked Wasm is 132,748 bytes (+37 vs direct3); min CJS 191,851
(+51), gzip 65,722 (+27), Brotli 54,675 (-2). Final native comparison finds exactly
one changed function, Projection::remove: 2,290 -> 2,315 WAT lines, 116 loads
unchanged, stores 109 ->111, SIMD operations29 unchanged. No native ABI, caller,
decoder or other algorithm body changes. Runtime allocation elimination relies on
the common vector receiving both mask and ACK within its reserved capacity;
no new SIMD/ILP/MLP transformation is claimed. Files reserved-remove.wasm/.wat,
reserved-remove.symbols and reserved-remove-sizes.json retain build evidence.

### Removal reservation: targeted five-run result, full acceptance pending

Original lifecycle/text/words/batch/attachment five-run triad: baseline, direct3,
reserved-remove. The focused comparison contains 748 rows /438 timings. Against
direct3, lifecycle remove.head 1430.096 ->1294.680ns (-9.47%, paired IQR3.00pp),
remove.random 2070.718 ->1931.196ns (-6.74%, paired -6.27%, IQR5.11pp), remove.tail
1327.048 ->1181.416ns (-10.97%, IQR2.06pp); all three are faster in all five pairs.
Replacements: head -3.52%, random +0.69%, tail -3.63%; not a universal speedup.
Flags needing controls: ranges100 remove +6.77% (paired+18.40%, IQR15.58pp), enabled
6k sequence 768.347 ->1353.613ns +76.17% (paired+43.99%, IQR96.84pp), individual
append decode +9.03%, causal.words receive +12.19%, causal.mixed encode +7.47%.
At down0, measured native allocated memory is +8 bytes of allocator slack; data
and final vector capacity are unchanged. This is not a zero-increase claim.
Complete diffs: reserved-remove-confirm-{baseline,direct-gossip3}-to-reserved-remove.
A full seven-suite guard plus repeat controls is still required.

The earlier string-replacement regression also occurs in repeat-fast, before the
numeric Gossip descriptor change. Diagnostic-only builds bisect-js (baseline raw
Wasm + repeat-fast client) and bisect-native (repeat-fast raw Wasm + baseline client)
are frozen without editing the production checkout. Crypto seeding, compiler,
TS bundler and original text benchmark remain unchanged. Each diagnostic passes
22,029 public differential assertions; they are not proposed retained versions.
Together with baseline and repeat-fast they form a four-build JS/native factorial
comparison, five original text-suite runs, all three sizes/representations.

Inspection also confirms the existing constructor already collapses normal-mode
Footage bindings at 64 positive roots. Do not propose this as a missing feature.
A lower threshold may be investigated later with memory-after-edit controls;
shared ownership allocates detached tokens, so constructor-only heap is insufficient.
No threshold change is implemented. Writer varuint tail outlining is another
unapplied idea; no claimed target improvement without profiling/generated code.

### Four-build text bisection

Five original text-suite runs, all sizes and representations, unchanged commands.
Raw tag bisect-text. Against baseline, native-only string65k replace -4.13%
(paired -2.48%, IQR1.41pp, one slower pair) and string1M replace -4.77% (two slower).
JS-only: 65k replace +9.54% (paired+7.54%, IQR2.10pp, four slower), 1M replace+18.47%
(paired+23.30%, IQR36.17pp, three slower). Combined repeat-fast: 65k+13.91% and
1M+13.63%, three slower in each; therefore medians point at JS but do not prove a
single cause. Full domain diffs and other flags are retained as bisect-text-text-*.
Do not claim the original 38% has been eliminated merely because this sample is lower.

Next diagnostics isolate the three exact JS diffs on baseline native code:
bisect-clear changes only explicit destroy state cleanup; bisect-gate changes only
attachmentState's global-map gate; bisect-table omits only the unused normal-mode
hydration property. Frozen copies preserve deterministic crypto and use the same
TS build configuration. The production checkout stays reserved-remove throughout.
No new optimization is retained before these measurements and the full guard.

### Isolated JS probes and restored binding layout

Five original text-suite runs per baseline/bisect-clear/bisect-gate/bisect-table.
Clear-only 1M string replace -5.86% (one slower pair), 65k -4.76% (two slower).
Gate-only: 65k replace +36.34% (paired+38.31%, IQR39.39pp, four slower); 1M+17.86%
(paired+31.09%, IQR22.13pp, four slower). Table-property omission only: 1M+23.07%
(paired+19.60%, IQR6.67pp, four slower); 65k+7.61% (three slower). These indicate
contributors without proving a deterministic single cause. Every full-domain flag
is retained in bisect-js-parts-text-baseline-to-*.json; probes are diagnostics only.

`restored-bindings` reverts the two unaccepted gate/property-omission changes on the
reserved-remove candidate, retaining the independently measured explicit-destroy
cleanup. The prior ~40B/owner property saving is rejected, not claimed for this
candidate. The initial baseline already had that property: no new per-owner field
is introduced relative to it. Native raw Wasm is unchanged from reserved-remove.
All 499 tests /65 files, typecheck, 22,029 differential assertions pass, TS coverage
100%. Min CJS191,828/gzip65,716/Brotli54,727; Wasm132,748B. Full sizes retained in
restored-bindings-sizes.json. No new ABI, public type or format changes.

The throughput/25000/sequence row is a retained single-root snapshot after its
fixture's compaction, not serialization of 25k remaining roots: raw before.stripCount
is1, frameCount1,259,650 in the checked run, 10k calls averaging239.13ns. Preserve
this existing workload and interpret its small absolute difference correctly.
No benchmark change is made. Full seven-suite candidate comparisons are pending.

### Restored binding layout: full guard and rejection of the performance tradeoff

Full five-run triad baseline/reserved-remove/restored-bindings, all seven suites,
1,133 rows /799 timings. Restored vs initial:225 timing medians >5% faster,142

> 5% slower,19 >5% all-five slowdowns (entire list in restored-full-initial-guard.json).
> Lifecycle remove.head -10.12%, random -5.12%, tail -13.42%; sequence -20.11%.
> No measured space increases. Large string replacements return near baseline:
> 65k -2.95% (paired+.13%, IQR10.85pp,three slower),1M -1.77% (paired+1.22%,IQR10.80,
> three slower). This does not establish zero regressions: numeric concurrent load
> +11.46%, string65k edited sequence+9.36%, multiple throughput/attachment flags remain.

Against reserved-remove, restoring both JS behaviors loses many other gains:
small tuple apply/duplicate/merge rows +45% to +179%, string create +28% to +65%,
several short words/attachment operations +26% to +87%. Tuple8 apply.replace in
reserved-remove was -41.72% vs initial with all five faster (paired-41.81%,IQR4.61pp);
restored median -12.34% is mixed and only -0.61% paired with initial. The unchanged
original binding layout therefore cannot be retained as the complete solution.
Every row is retained in restored-bindings-full-_-to-_.json, including these losses.
The earlier +76% enabled6k sequence flag does not persist: both candidates are
about -6% vs initial in the full guard with mixed pairs. The separate five-pair
attachment repeat instead flags disabled6k replace+26.20%; no adverse run is discarded.

### Lazy attachment reader prototype

`lazy-attachment-reader` retains reserved-remove's conditional normal-mode binding
property and replaces the per-call global WeakMap gate with one initial lookup
function returning undefined. The first enabled/encoded-attachment constructor
creates the existing WeakMap and activates the original property/deref reader.
Later constructors reuse it. No owner-specific callback, new mode field, public
API, protocol change or native code is introduced. Explicit destroy cleanup stays.
The prior restored-binding changes are superseded, not treated as an accepted base.

All 499 tests, typecheck and22,029 public differential assertions pass. Normal
lookup bytecode is2 bytes,0 registers,0 frame bytes; original attachment-suite
tracing confirms inlining into call,readResult,apply,sequence. This demonstrates
lookup-body removal, not a claim that every dynamic call-target guard disappears.
Native remains132,748B. Min CJS191,867/gzip65,731/Brotli54,787 vs reserved parent
191,851/65,722/54,675. Only a one-time runtime function activation replaces repeated
mode checks; no SIMD/ILP/MLP claim. Full-size records lazy-attachment-reader-sizes.json,
bytecode/inlining logs are retained; instrumentation timings are excluded.
The full seven-suite matched comparison is pending. No acceptance or ranking claim.

### 2026-11-30: accepted checkpoint and writer probe

User accepted lazy-attachment-reader's measured tradeoff (301/799 timing medians >5% faster, 108 >5% slower, nine slower in every matched pair). All seven official benchmarks then ran with default three runs and automatically updated root README. Five isolated 4,000-owner memory pairs confirmed normal hydration JS heap savings of 39-41 B/owner; native allocation unchanged. Empty/attached owner heap unchanged. RSS overlaps, no strong RSS claim. Evidence: lazy-accepted-heap-_.
New profile: 300 snapshot calls at up:6000 spend ~80% self samples in native sequence, 6.5% readText, ~3.2% WordsWriter uint; 300 hydration calls show native reader/anchor/allocation work. Profiling overhead excluded from acceptance timings. writer-fast forces one-byte uint inline, outlining multi-byte tail; same bytes and API. 499 tests/100% coverage/typecheck/22,029 public differential assertions pass. Final Wasm grows 132,748 -> 137,039 B; vector growth logic duplicated at nine changed native functions. Targeted five paired original lifecycle/words/batch runs: lifecycle sequence -2.91% (paired -3.96%, IQR5.30pp), no broad improvement, scaleDown value.head +8.58% all pairs; numeric prepend MessagePack decode +29.30% all pairs (external codec timing), numeric random apply +7.55% all pairs. Batch mostly mixed, some +5% consistent flags. This variant is not retained; no complete seven-suite acceptance guard is claimed. All raw writer-fast-confirm-_ files retained.
The next probe also outlines only vector capacity growth so single-byte appends do not duplicate allocator code; final Wasm must verify the branch/layout before measurement. Varints have dependent lengths; SIMD does not remove the common single-byte call, so the proposed change targets calls/branches rather than vectorizing the byte stream.

writer-grow is also rejected and the accepted writer restored exactly. Growth outlining reduced the probe's Wasm to 134,105 B (+1,357 vs accepted), but five original lifecycle/words/batch pairs did not show a compelling benefit: lifecycle sequence -2.86% (paired same, IQR4.42pp), several editing medians +1.8-4.2%, numeric prepend apply +8.74% all five, individual concurrent-word apply +8.08% all five. Several batch receive rows also slower throughout. Raw writer-grow-confirm-* plus linked native/size evidence retained. No complete-suite acceptance claim, no wire-format changes retained.

values-stop is rejected and restored exactly. Only native runtime_values changes (865 WAT lines and static load/store counts unchanged), Wasm +1 B. It stops after the requested final span without computing the next fragment offset. 22,029 public differential assertions pass. Five matched original lifecycle/throughput/text pairs produce 593 rows/467 timings:54 >5% faster,119 >5% slower,20 all-five slower flags; range results do not show compelling consistent gains (10k values.middle +15.27%,100 values.tail+7.66% all-five flags). Even unrelated operations shift; no claim they are harmless noise or that the source change causes each row. No full-suite acceptance guard because the measured tradeoff is already unattractive. Raw values-stop-confirm-* retained. Next: diagnostic-only phase timing inside accepted snapshot path, with output equivalence and production source restored afterwards.

### Snapshot collection phase profiling

Diagnostic-only emscripten_get_now stage instrumentation, excluded from benchmark acceptance; source and normal artifact restored after capture. Forty up:6000 and down:10 snapshot calls: collection medians 2,923/10,004 us (IQR661/1431), structural export1,508/2,923us(IQR323/671). Metadata/frontier ~1us. Export-with-diagnostic-output stage is explicitly labeled because it includes inner diagnostic printing. This locates dominant work; instrumented absolute times are not production before/after claims. Up:6000 snapshot SHA matches accepted version exactly. Raw sequence-internals-* and summary JSON retained.
Separate counter-only diagnostic (three calls per checkpoint) confirms up:6000 75,110 visited nodes,30,000 consumed masks,30,000 whole roots,36,836 root-fragment visits; zero partial rows or bitmap words. Down:10 148,165 nodes,65,940 masks/whole roots,82,212 fragment visits; zero partial rows/bitmap words. Each mask's structural left neighbor has the exact anchor identity in both cases;23,164/30,000 (77.21%) and49,668/65,940 (75.32%) are non-offset canonical roots. Counters do not alter core logic. Raw sequence-counts-* and sequence-left-* retained. New candidate adjacent-root checks that neighbor's non-offset flag and exact session/start before using it as the containment result, otherwise executes the original hash lookup. No retained metadata or owner-memory change. This is a local identity proof, not assumed adjacency; all remote/fragment cases retain fallback. SIMD cannot gather arbitrary hash chains efficiently; adjacent cached identity fields permit independent scalar loads while avoiding the random hash probe. Verify linked Wasm and real full guard before keeping.

adjacent-root passes499tests/100%TScoverage/typecheck/22,029differential. FinalnativechangesONLYsequence,13469->13525WATlines,756->761staticloads,304storessame,20SIMDopssame;Wasm132748->132818(+70B),CJSmin191867->191865(-2),gzip65731->65760(+29),Brotli54787->54669(-118). Exact snapshot hashes match in all phase pairs. Five phase controls vs accepted:down10snapshot13.157->9.314ms(-29.20%,paired-22.81,IQR9.50pp),up6k5.480->4.150ms(-24.28%,paired-22.62,IQR5.27),down10encode12.989->9.096ms(-29.97%,paired-30.15,IQR12.12). Createup6k+8.39%(mixed),coldempty+9.73%(mixed),notignored. This is promising targeted evidence, NOTfullacceptance. NextfullALL7fivepairedtriadinitialbaseline/acceptedlazy/adjacent tocheckall1133rows799timingsandpreserveearliergains.

adjacent-root fullALL7five triad complete1133rows799timings. vsaccepted178>5faster/140>5slower/18all5flags,vsinitial291faster/119slower/13all5flags. No measuredspaceincreases. LCseq-7.31%vsaccepted(paired-6.37IQR6.11),-31.45%vsinitial(paired-29.67IQR2.57);howeverLCreplacehead+11.69%vsaccepted,random+5.20,tail+4.37;18flagsincludeup5kcreate+12%,100valueshead+26.84%,binaryconcurrentcreate+8.53/load+5.30,Aenabled6kvalueattached+20.33%. Allflags/raw kept;NOTacceptedregressionfree. Fullsame-runbaseline->acceptedcontrolalsogeneratedforfairinterpretation. JSclientandwriterhashesexactlymatchaccepted;onlynativeSequencebodychanges. Adjacentrootstaysasfrozenprovisionalcandidate,rootresettoacceptedbeforeisolatingnextprobe.
NEXTdensecollect: currentcollectionORsactualconsumedbitsandwhole-rootwitnesses;collectionorderdoesnotdetermineexportorder. Existingnormalallocationpathslinkeverymaterializednode;pending/duplicatesstagebeforeallocate. UsephysicalslotiterationONLYwhenstrips.count==structural_count+1 andnonzero;otherwiseoldstructurallistfallback(includingpossibleunlinkedexceptiondebris). This membership-countguard avoids relyingonunprovedunconditionaldenseallocation. Denseforwardlaneiterationmayremove75k/148kdependentrightlinkloads,improvingSoAsequentiallocality/MLP. Notanexport-orderchange. Needvalidatealltests/differential/exactsnapshotbytesandfullguard;bitmapallocationordering/transientcapacitymustbechecked,notassumedsame.

Dense-collection passes499/100%TS/typecheck/22029DIFF,ONLYSequencechangesWasm132827(+79),CJS191886/gzip65847/br54833. Five originalphasecontrolsvsaccepteddown10snapshot-42.93%(paired-44.20IQR7.70),up6k-6.74(mixed),down10encode-48.19(paired-45.71IQR11.53),create-4.03,coldempty-3.04mixed. Whole5 sparse+.29/dense+.99/partial+14.02mixed;allnativeallocation/capacityexactmatch. Densepartialsubsequentfive+5.83mixed;notdeclarefirst14%noisebydecree,rawretained.
Compositioncandidate dense-adjacent combinesONLYthesetwopreviouslymeasurednon-overlappingcollectorchanges;retainedparentstilllazy. Bothareidentity/membershipproofswitholdfallbacksandnoaddedruntimefields. ALL499/100%TS/typecheck/22029DIFFPASS. NativeONLYSequence13469->13566WAT,loads756->765stores304sameSIMD20same,raw132865(+117). Newmatchedphase5vsaccepted:up6kSnap5.023->3.401ms(-32.29%,paired-31.55IQR20.54),down10Snap12.828->5.998ms(-53.24%,paired-51.29IQR2.54),down10Encode12.546->5.836ms(-53.48%,paired-53.48IQR3.10),create-1.97mixed,coldempty+7.59mixedIQR33.67. vsdensealoneupSnap-16.49/downSnap-20.13/encode-24.20,create+2.71mixed/cold+6.51mixed. Whole5combinedcleared+7.44mixed/sparse-3.06mixed/dense-5.14mixed/partial+1.73mixed(paired-.04IQR8.22),allhashesequalandnative/capacitybeforeafterEXACTsameallpairs. Thuscompositionworthfullguard,notacceptedonphasealone. Allrawdense-adjacent-phases/whole retained. Fullguardwillfreshcompareacceptedlazy,dense,combinedfiveALL7. Initial79baselineexistingadjacent-root-fullfive remainscontext;primaryregressioncontrolisfreshacceptedineverypair. No winner/zero-regclaimyet.

FullfiveALL7accepted/dense/combinedcomplete1133rows799timings. Densealone148>5faster/143>5slower/16flags,LCseq-1.84 andvalues+6.99;composition168faster/136slower/13flags,LCseq-12.98%(paired-12.98IQR4.13),creat e-1.35,removehead+5.66(random+.36/tail+6.47)mediansmixed,replacehead+3.52/random+5.35/tail-1.03mixed. No measuredspaceincreases. Compositionflagsinclude1Mstringinsert+28.84(allpairsslower,paired+24.88IQR4.44),65keditedsnapshot+9.54,1Marrayrange+5.96,A100disabledseq+54.50(hugeIQR66.49)/createempty+23.05,ranges100insert+12.21/attachments+42.86. AllflagstabledinfullguardJSON. Favorcompositionforfurtherinvestigation;NOnewacceptedcheckpointyet. Nextfiveadditionalmatchedoriginalsixsuites(same7excepttuplehasnoflagandalready5passed) accepted/composition totenforsuspiciousdomains. Keepdeclaredper-rowNwhencombining;doNOTsilentlyfabricatetupleN10. Flagsmeanmedian>5%andpositiveineverypair,not>5%ineachpair;acceptedmainarchivewordingcorrectedaccordingly.

Composition tenmatchedALL7pairsagainstacceptedcomplete:1133rows799timings,95medians>5%faster/92>5%slower,ONEall-tenpositivemedian>5flag:A disabled100emptycreate+16.32%(paired16.75IQR14.37). LCseq-15.72%(paired-13.80IQR7.93),create-3.85mixed,allremove+0.67..2.71mixed,replaces-0.87..-1.75mixed;spaceexactunchanged. Sixadditional9/10slowerrowsretainedincluding1Mstringinsert+35.63%(404.993->549.292ns,+144.299ns,paired25.21IQR36.70),65keditedsnapshot+7.21,1Marraymerge+7.02,wordbinaryrandomseq+6.44,Aenabled100insert+7.56,batchcausalmixedcodec+5.25. DoNOTcalltheseallnoiseor0reg. Prior5pairreportskeptseparately,tenreporttagdense-adjacent-ten(bothrawseriesfull0..9). Rootcompositionstillprovisional.
OriginaltextCLI1MSTRINGandA100profilingCPU100us+V8tier/inliningrecordedseparatelyR/dense-edge-profile-*;profilesexcludedtimings. No missedNoOpinlineproof:attachmentStateinlinesinBOTHtraces. ConstructorJScreateprominent(about387-394ms selfinAprofiles,vsnativecreate19-21ms);insertallocation/identitytablealsoobservedbutdon'tinferprecisepercallcostfrommixedsampletotals. NodeTypeScriptAmaroWasmcompilationappearsintrace;filterbySequencermodule/APIancestrybeforeattribution. SourcecheckInsertionALREADY36Bthreebitflags;packingremainingflagswouldn'tshrink4-alignedrecord,nochange. NewminimalJSprobeONLYguardattachmentSnapshotwhenconstructorsequenceundefined,avoidsredundantshapecheckonemptypath;otherconstructorvalidation/Ahydration/ownerregistryunchanged. Need tests/diff/targetedcoldandoriginaldomainchecks/fullguardbeforekeep.

Empty-create-check functional499PASS but coverage99.9(branchshapehelper'snonArrayreturnwaspreviouslyhitonlybyundefined;newguardskipsthatpath). Typecheck/differentialareseparateexplicitchecks. No coverage threshold weakened/no redundant testaddedjustforprobe. CandidateNOTacceptableas-is. Targetmeasurefirst:ifnoactualgainrestoreexactJSandrerunfullcoverage;ifworthkeepingcoverrealinvalidnonarraysnapshotcontractwithminimalexistingteststyle. This gapisrecorded,notclaimed100%.

Empty-create-check REJECTEDandclientrestoredexactdense-adjacent;primaryemptycreate-1.25%mixed,1Mstringinsert-10.96mixedbut1Mcreate+7.68(4/5),Aenabledremove+9.06all5/Arangescreate+8.91all5. No testsaddedforfailedprobe,coverageRESTORED100%all499. Compatibility152pass/1Firefoxstartupfailuremissinglocalbinary(previoususerexplicitlydeprioritizedlocalFirefox,noinstallation/ruleweakening). Runtime failuresareNOTobservedinotherengines;reportrecordsactualstatus.
Newshared-empty usesONEconstant[undefined]bindingstableforuntouchednormalowners,andwritableBindingsdetachesbeforemutating/validatorcalls. AownershaveprivateWeakRefbinding;trustednormalhydrationalreadyreplacestableforpositiveroots,soinitialthrowawayarraycanalsobeskipped. Nootherperownerstate/metadata/publicAPI. Existing499allPASS/100%TS/typecheck/22029DIFF,pluspublicempty-ownerisolation acrossnormal/emptytrustednumeric/binary/fixed+dynamicTuple/A/validator-destroy-reuse passed. Actualisolatedheap5(4000owners)empty213.448->157.470B(-55.978B,-26.23%JS);native204.094unchanged;normalhydratedretainedheapessentiallysame;RSSmixedwideIQR,singlemedian+8.04notstrongclaimofRSSwin. NewAheap+4.06B(+.66%withinIQR);reportretained. Rawshared-empty-heap-*.
Targetoriginal1Mstring/A100fivepairs vsdense-adjacent:disabledempty482.324->425.891ns(-11.70%,paired-12.51IQR5.94,1slower),up6kphasecreate-.4.935%(paired-7.80IQR6.36),upSnap-3.76/downSnap+.03/downEncode+1.13mixed. Aflagsenabled100attachedtext+7.54,single-rangecreate+26.24,rangesreplace+22.28all5. Notacceptedbeforefullguard. Refinementshared-empty-directcreatesAprivatearraydirectlyinsideexistingA-enabledbranchinstead-ofcallinggenericwritablehelper(becauseprivatealwaysrequiredthere);normalCOWunchanged. Currenttests/type/diff/isolationbeingrepeated. Notanewstate/modefieldornewpublichelper. FinalWasmUNCHANGED132865becauseJS-only. NeedlinkedJSinliningandALL7fullguardbeforekeep.

Shared-empty-directrefinementtests499100%/typecheck/22029/isolationPASS,helperswritableBindingsACTUALLYINLINEDintoinsert/call/applybyV8trace(originaledgeCLI),so don'tblameanunverifiedhelpercallcost. Targetfivevsdensebaseline:emptycreate-6.59%(paired-10.17IQR2.65),1Mstringinsert+5.88mixed3/5,single-rangeAreplace+17.02all5/rangesAcreate+10.33all5,1Mtextvalues+28.71all5(~18ns absolute). No fullacceptanceyet.
Shared-empty-textrefinementfusesreservedslot+FIRSTUNVALIDATEDSTRINGbindinginto[undefined,values]AFTERnativecall,eliminatingnormalarraygrow;ArrayandvalidatorpathsownbindingsBEFOREreadingorcallingapplicationcode. Avoidspre-bindingpayloadbeforeathrowingnativecall. Noaddedperownerflags. All499/100%/typecheck/22029/isolationPASS. Actual5isolated4000-ownerlocalinsertmemory:ARRAYJS354.960->355.760B(+.225%,tiny),native380.102same,RSS925.696->970.752(+4.87%,afterIQR58.37B);STRINGJS354.886->219.156B(-135.730B,-38.25%,IQRbefore.036/after.094),native380.102same,RSS973.824->828.416(-14.93%,IQR8.192/65.536). Payloadshared,figuresowneroverheadnotindependentapplicationdata. Allrawlocalbindingreportsretained. Target5text1Minsert+9.13mixed4/5,create+10.77mixed4/5;disabledAsequence+23.73/attachedvalues+34.03all5,enabledremove+12.96all5(highdispersion). Noall7guardyet. Promisingmemory,performanceunresolved. Shared-empty-constremovesunnecessarylocalcontentreassignmentafterfirststringbind:onlybindings[id]needsthenewtable;localconstsharedtableisnotconsumedbyanynonzerotoken/statecaseonthatnewbindingpath,tuplegeneralreturnloadsactualglobalbindingsviareadResult. ThisremovesaPhi/localstateupdatewithoutaddingcode. Currentlyretestingbeforetarget/fullguard.

Shared-empty-CONSTfullALL7five triadDONE:vsdenseparent1133/799137>5faster/189>5slower/21flags. LCappply+3.75,removehead+8.39/random+1.50/tail+5.91(allpairtail),replacehead+8.12/random+6.51/tail+1.99,seq-.73mixed;no measuredspaceincrease. Actualcurrentemptyheap213.542->157.412(-56.13B,-26.29%),nativeexact;localstring354.906->219.206(-135.700B,-38.24%),nativeexact,RSS948.224->762.880(-19.55%in4kownerfixture;notuniversalRSSclaim). Localarray+.55Bheap/nativesame/RSS+1.30mixed. Strongheapbenefitbutperformanceguardunattractive;NOTretainedasfinal. Allreports/flagsfullsavedR/shared-empty-full-*;needreadacceptedguardCOMPLETEaftercurrentnotonlyfirst120linesbeforefinalclaim.
Refinementhypothesissupportedbyguard: genericwritableBindingsidentity-checkhelperandstring-specialfirstbindingcouldincreasehotpathstate/control. UseNULLmarkerforLIVEEMPTYglobalbindingSlot(undefinedremainsreleased),inline??=allocationonwrites(nohotgenerichelper),allocateprivate2-slotcapacitywithpopBEFOREcallbacksforallFootagetypes. Thispreservesownership/reentrancyandcanremovefirstarraygrowthwithoutstring-specificlatebinding/typeof/assignmentpaths. PurelocalV8DebugPrintdiagnosticchecksactualbackingcapacityafteroptimizedpop+firstpush;notabenchmarkorportablecapacityclaim. Needalltestssnapshot/failurecleanup/emptyownerisolation,actualheap,andfullguardbeforekeeping. DoNOTleaveoldliteralCOWregressionswithoutnewdecision.

Newlazy-bindingsrefinementremoveshotgenericwritableBindingsandstring-specialbranches:top-levelbindingsSlotNULLmeansliveempty,UNDEFINEDmeansreleased. Writesuseinline??=allocateBindings();read-onlyemptyusesborrowedreserved-slotfallback;releaseexplicitchecksundefinedsoemptyNativeownerisfreedcorrectly. allocationhelpermakes[undefined,undefined]thenpop(length1),retaining2elementPACKEDbackingonthisV8bothBEFORE/AFTERfirstpushverifiedusingoptimizedDebugPrint(sameFixedArrayaddress2). Thisavoidsfirstgrowwithoutprebindingpayloadorchangingtokens/validatorownership. Aprivateinitialtablealsofromsameallocator;noextraowners/runtimefields. All499/100%TS/typecheck/22029DIFF/public7empty-ownerisolationPASS. No newpermanenttests. Nativeartifactunchanged132865. JSsourcehasfewerconditionalpathsandlessstateupdatesvspriorshared-COW;V8specificcapacityperformanceislocalmeasured,portablepopsemanticsunchanged.
Fiveisolatedlocal4000ownerpairsactualARRAYheap354.960->219.382B(-135.578,-38.20%,IQR.116/.128),native380.102exact,RSS911.360->798.720(-12.36%,IQR73.728/45.056). STRINGheap354.916->219.474(-135.442,-38.16%,IQR.16/.19),nativeexact,RSS982.016->806.912(-17.83%,IQR47.104/28.672). Payloadshared,metadatafixtureonly,notfullindependentpayloadoruniversalRSSclaim. FirstsameoriginaltargetCLI1Mstring/A100five:ZEROmedian>5ALLpairslowerflagsinBOTHdomains. 1Mstringinsert-12.62%(paired-8.26IQR18.56,2slower),create-7.43%(paired-5.35IQR3.61,1slower),disabledempty-4.47mixed;Aemptyothersmixedwithin~3medians,widespreadIQRunresolved. CandidateNOTacceptedbytargetalone. OneprivatecommentaddedbeforefinalJSbuild/freeze;noalgorithmchange. NeedALL7fullguard,currentgenericarrayscouldstillregress;memoryestimate(length-based)doesNOTreflectallactualsparecapacitysavings,don'ttamperitjusttoadvertisegain.
