# Application validation

Baseline: `5dd53e7c`, Node 24.16.0, V8 13.6.233.17-node.49, Windows x64,
Intel Core i5-10210U. Measurements use unchanged public-API benchmark workloads.
Frozen harnesses use identical deterministic Session seeds for both builds;
production entropy is unchanged. Timed jobs run exclusively.

Constructor predicates validate local Footage and attachments before mutation.
Tuple predicates receive stable indices. Rejected external Insertions, packed
batches and merged Sequences are ignored in full. Trusted constructor input and
`undefined` are not checked. Tuple metadata is inspected natively, and borrowed
indices are copied before calling application predicates.

The retained implementation is the tested shared-parser validation feature.
The later inspection and mode-storage optimization candidates were reverted;
their measurements below describe experiments, not current-runtime gains.

## Measurements

A fresh three-run baseline covers lifecycle, throughput, tuple, text, words,
batch and attachments. Follow-up guards retain all 1,133 comparable rows:
799 timing rows and 334 space rows. No external adapter is modified.

The first native inspection implementation instantiated two snapshot parsers.
Sharing the parser reduced raw Wasm from 142,528 to 135,104 bytes. Inspection
does not register Sessions or emit attachment effects. The baseline is 132,423
bytes. This removes duplication introduced by the feature; it is not a reduction
against the original runtime.

For configured tuple validators, skipping index inspection when no application
values need checking reduced repeated removal replay from 1,571.53 to 1,271.30 ns
in ten alternating process pairs: **−19.10%**. Repeated replacement changed
−8.30%; fresh replacement changed −0.76%. Paired IQRs were 23.97, 26.25 and
26.52 percentage points respectively. The five-pair complete guard retained
unresolved timing increases, so this experiment was reverted. All 334 space
rows were identical. A ten-pair same-build control also found substantial timing
dispersion; it does not establish that the candidate's remaining increases are
harmless.

The preceding five-run full guard and ten-pair default-mode confirmations still
contain unresolved timing regressions, including creation and replacement.
These results do **not** establish regression-free performance or competitive
rankings for the feature.

## Rejected tuple-inspection candidates

Positive tuple records each consume one Frame. Their Footage offset is their
ordinal, so a candidate retained only the stable index and attachment
reference: eight bytes instead of twelve. The borrowed JavaScript row payload
shrinks by one third. This does not change Footage, wire metadata or Sequence size.

Ten alternating process pairs compared the three-word feature against the final
two-word candidate. Predicates check values against their stable indices and
attachments against `A`; an untimed fresh receiver also verifies acceptance.
Packed batches measured:

| Method | Frames | Before, µs | After, µs |  Change | Paired IQR, pp |
| ------ | -----: | ---------: | --------: | ------: | -------------: |
| apply  |      8 |      5.615 |     4.742 | −15.54% |          20.37 |
| merge  |      8 |      6.677 |     6.259 |  −6.26% |          14.85 |
| apply  |    100 |     27.456 |    27.065 |  −1.42% |           4.64 |
| merge  |    100 |     29.955 |    30.788 |  +2.78% |          20.14 |

Small timing differences overlap the observed dispersion. Separate-Insertion
Gossip measured −1.79%/−9.56% for eight-Frame apply/merge, and −0.82%/+0.05%
for 100 Frames. These are local observations, not competitive rankings.

Three memory repetitions sampled live native allocation from the first predicate,
before application. Packed batches and snapshots save 32 bytes at eight rows and
512 bytes at 100 rows. Individual apply entries reuse a one-row allocation whose
allocator rounding prevents a net native saving. Application values are unchanged.

Using `array<Word, 2>` initially shared a vector specialization with attachment
effects and changed batch inlining. Explicitly retaining the hot attachment write's
inlining keeps that path's generated body identical to the three-word feature.
An intermediate local-struct variant also preserved that body, but had a larger
artifact and an unresolved full guard; it was superseded. Generated JavaScript differs
only in inspection-row handling, embedded Wasm and API comments. The candidate native comparison
changes only `runtime_validation` among common functions: static WAT lines
1,775→1,750, loads 112→110, stores 67→64. Existing SIMD remains; no new SIMD,
ILP or MLP gain is claimed.

Against the three-word feature, raw Wasm shrinks 54 bytes (135,104→135,050).
Minified gzip shrinks 50 bytes for ESM (66,625→66,575) and CommonJS
(66,952→66,902). Brotli changes −29 bytes for ESM and +11 for CommonJS.
The complete five-run candidate guard finished against the reusable original
and feature baselines; this guard was not a fresh alternating series. Against
the three-word feature, 111 timing medians improved by more than 5% and 237
worsened by more than 5%. All 334 space rows remained identical. These results
do not establish regression freedom.

The adaptive tuple benchmark rebuilds fixtures between bursts. Its number of
bursts depends on measured elapsed time, so a fixed initial entropy seed does
not guarantee identical Session coordinates in later bursts. A separate
diagnostic reused byte-identical snapshots and Gossip, asserted their SHA-256
hashes, and used 16 fixed warmup and 16 timed bursts of 4,096 calls. Across ten
alternating pairs, the six two-/four-index duplicate-apply, duplicate-merge and
fresh-replacement medians changed between −2.48% and +3.11%; none was slower in
every pair. The earlier 50–65% differences did not reproduce in this diagnostic.
This is a different, fixed-input diagnosis, not a replacement for the production
benchmark or proof that every original timing increase is harmless.

A further five-pair throughput confirmation covered 35 rows: duplicate apply,
duplicate removal, replacement apply, middle removal, head/tail reads and
sequencing at 100, 1,000, 10,000, 15,000 and 20,000 Strips. None was slower in
every pair, but dispersion remained large. For example, middle removal at
15,000 Strips had a +157.6% difference between independent medians versus a
+2.78% median paired difference, with a 70.9-percentage-point paired IQR.
The complete guard's uncertainty remains explicit.

## Further inspection attempt

### Direct snapshot inspection

The snapshot preflight constructs full Insertions and then walks them to collect
validation rows. A later candidate collected only the two-word rows in the
shared Reader. It avoided the temporary Insertion allocation and second walk;
ordinary import still built its required Insertions. The row vector was
constant-initialized and allocated storage only during inspection.
A function-local accessor version was discarded because its generated code
introduced a guard helper; constant initialization removes that helper.

Ten alternating pairs isolate this change against the two-word candidate:

| Method | Frames | Before, µs | After, µs |  Change | Paired IQR, pp |
| ------ | -----: | ---------: | --------: | ------: | -------------: |
| apply  |      8 |      4.984 |     4.845 |  −2.80% |           8.77 |
| merge  |      8 |      6.144 |     4.912 | −20.06% |          13.27 |
| apply  |    100 |     26.761 |    26.807 |  +0.17% |           3.88 |
| merge  |    100 |     29.331 |    27.892 |  −4.90% |           8.61 |

Three independent memory observations agree: live allocation during the first
predicate is unchanged for eight rows and packed apply, while 100-row snapshot
inspection falls from 1,352 to 1,128 bytes of growth (−224 bytes). This sample
does not include temporary allocation peaks freed before predicates run.

Raw Wasm falls another 63 bytes, to 134,987 bytes. Minified ESM is 191,328 bytes,
66,490 gzip and 55,235 Brotli; CommonJS is 194,187 bytes, 66,819 gzip and
55,562 Brotli. Final WAT inspection finds `runtime_validation` at 1,501 lines
versus 1,750, with loads 110→93 and stores 64→54. Shared Reader sequence
lines fall 5,433→5,353, while append-coordinate handling grows 536→667 lines.
Static instruction counts describe code shape, not measured instruction counts
per call. No new SIMD, ILP or MLP benefit is claimed.

The complete five-pair guard against the three-word feature retains 1,133 rows.
Of 799 timing medians, 176 improve by more than 5% and 139 worsen by more than
5%; all 334 space rows are unchanged. Eighteen timing rows are slower in every
pair. These include insertion apply at 25,000 Strips (+13.47%), replacement
apply at 1,000 (+6.82%), same-index values at 5,000 (+25.89%) and numeric
concurrent snapshot loading (+25.28%). They require confirmation; the candidate
is not described as regression-free.

Whole-lifecycle apply changes −2.39%, create −4.29%, sequence −2.86%,
replace.tail −2.72% and values −3.02%. Tail insertion changes +5.11%.
These aggregate observations do not override individual rows.

Ten further alternating throughput pairs covered 32 rows. None was slower in
every pair, but same-index values at 5,000 Strips still had +23.45% independent
medians (+20.47% paired median; 37.40-percentage-point paired IQR; seven of ten
pairs slower). Five fresh tuple/text/words pairs covered 258 timing rows: 53
medians improved by more than 5% and 59 worsened. None of those suites' original
all-pair slowdown flags repeated as an all-pair slowdown. Other rows worsened;
this does not prove their increases harmless.

A separate same-index values diagnosis reused the production fixture and call
helpers, asserted byte-identical snapshot SHA-256 hashes, and used 32 fixed
warmup and 32 timed bursts of 10,000 calls. Ten alternating pairs measured
137.40→133.05 ns (−3.17%); the paired median was −1.48%, paired IQR 4.99
percentage points, and four of ten pairs were slower. This isolates long-warmed
reads; it does not replace the original production workload.

**Decision: both the two-word and direct-collection candidates were reverted.**
Their memory and configured-merge gains were real, but the complete guard and
follow-ups did not establish an unambiguous runtime result. The retained feature
uses the shared parser with three-word inspection rows. Its raw Wasm is 135,104
bytes, ESM minified gzip 66,625 bytes and CommonJS minified gzip 66,952 bytes.
No candidate-only saving above is claimed for the retained implementation.

This follows the [optimization skill](../../.skills/optimize-performance/SKILL.md):

> If the result is statistically or practically inconclusive, revert it unless additional profiling or benchmarking can resolve the uncertainty immediately.

## Memory and correctness

### Predicate configuration

Explicit predicate fields reduced the retained configuration from 72 to 48 bytes
in V8 heap snapshots. Validated Projection plus configuration changed from
120 to 96 bytes. These are object-level measurements, excluding other retained
runtime state. Ordinary-only instances remain 40 bytes; in a mixed population
V8 retained 48-byte instances after constructing validated instances. No claim
of zero physical overhead in mixed populations is made.

### Rejected mode storage

Sharing sequence-only state and tuple registers saved 80 native bytes per tuple
instance. Ten alternating pairs retaining 20,000 instances measured constructor
medians of 662.93→584.39 ns (−11.85%), with a 25.42-percentage-point paired IQR.
The complete five-pair guard and ten-pair follow-ups retained mixed checkpoint
and attachment results. The candidate was reverted; its saving is absent from
the current implementation. Layout probes and generated-code evidence remain
in the raw archive, alongside every unfavorable sample.

494 tests pass with 100% TypeScript statement, branch, function and line coverage.
Tests include missing Footage, inherited attachments, stable tuple indices,
whole-packet rejection and callbacks that destroy and reuse a native handle.

## Rejected attempts

| Attempt                                          | Evidence and decision                                                                                                                                                                                                                      |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Numeric validation/copy fusion                   | Focused gains did not survive the complete five-pair guard. Reverted.                                                                                                                                                                      |
| Constructor delegation                           | Mixed ten-pair creation results; no reliable gain. Reverted.                                                                                                                                                                               |
| Inspection through dispatch                      | Larger dispatcher after Binaryen inlining; no reliable target gain. Reverted.                                                                                                                                                              |
| Separate replay wrapper                          | Duplicate replay at 1,000 Strips slowed in all five pairs. Reverted.                                                                                                                                                                       |
| Scalar first ancestry-stack entry                | Five paired lifecycle runs did not improve the intended path. Reverted.                                                                                                                                                                    |
| Empty inspection-row sentinel                    | Avoided an empty typed array, but ten deterministic pairs did not establish a CPU gain. Reverted.                                                                                                                                          |
| Skip tuple inspection without application values | Configured-removal gain did not establish a regression-free result in the full five-pair guard and targeted confirmations. Reverted.                                                                                                       |
| Direct pending-to-replay transfer                | Wasm shrank 623 bytes; five replay pairs and a missing-parent diagnostic did not show a reliable speedup. Reverted.                                                                                                                        |
| Direct numeric Insertion bridge                  | Four versions passed all494 tests/100%. Wasm grew157 bytes; existing native instruction bodies stayed unchanged after symbol normalization. Five-pair focused guards repeatedly slowed small duplicate replacement. All versions reverted. |
| Shared sequence/tuple mode storage               | Saved 80 native bytes per tuple instance, without enlarging ordinary instances. The five-pair full guard and ten-pair follow-ups did not establish regression freedom. Reverted.                                                           |
| Two-word tuple inspection                        | Saved one third of copied row bytes and 32/512 native bytes for 8/100-row batches and snapshots. Complete guards and follow-ups retained unresolved timing differences. Reverted.                                                          |
| Direct snapshot inspection                       | Avoided full temporary Insertions; configured merge improved about 20% at eight Frames, with another 224 native bytes saved at 100 Frames. Full guard remained inconclusive after focused and fixed-input diagnoses. Reverted.             |

Final Wasm inspection verified parser sharing. Existing snapshot vectorization
remains; no new SIMD, ILP or MLP improvement is claimed. Parent traversal is
dependent, and predicate calls stay in JavaScript. The pending-transfer attempt
targeted staging work rather than parallel execution.

Raw samples, complete comparisons, commands, frozen sources, heap summaries and
generated-code inspection are retained in [details.zip](details.zip), with a
SHA-256 manifest. No external competitive ranking or globally regression-free
performance is established by this round.
