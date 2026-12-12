# Visible endpoints after hydration

Status: `deferred-endpoints-guarded` retained; the other prototypes are rejected.

A native-PC diagnostic locates frequent constructor samples at fragment-effect
loads in head/tail scans. `anchor_strip(..., false)` is called only by normal
sequence hydration. That path does not use provisional visible endpoints for
dependency lookup or placement, and overwrites both with `traversal.build()`
after reconstructing all history. Walking those endpoints after each insertion
duplicates work that the final build must perform anyway.

The candidate deletes the unindexed endpoint scans and their `first` cache, and
maintains positive visible endpoints only behind the existing live-index flag.
Frame counts, structural links, mask fragments, Footage ownership and final index
construction remain unchanged. Live edits still maintain their endpoints.
The placement source shrinks by eight lines. No owner state, helper, API or wire
format is added.

All 211,938 differential/stress checks pass: 22,029 public comparisons, 78,372
head-chain future-edit assertions, 108,900 directory checks and 2,637 ACK edge
checks. All 503 Vitest tests pass, with 100% TypeScript coverage and typecheck.
Compatibility passes 152 checks on available runtimes. The overall npm test
command exits nonzero only because the existing local Firefox executable is
unavailable; no check is bypassed and no browser installation is attempted.

Only `anchor_strip` changes in the final linked Wasm: 2,432→2,291 WAT lines,
178→167 loads and 38→36 stores. Vector occurrences remain six. This removes
dependent index walks rather than attempting to vectorize them. No independent
SIMD or MLP improvement is claimed; the improvement under test is eliminated
work. Final native instructions and original public-API workloads determine
whether this source simplification is worth retaining.

| Artifact     | Parent B | Candidate B |
| ------------ | -------: | ----------: |
| Wasm         |  131,485 |     131,311 |
| Minified ESM |  187,632 |     187,428 |
| ESM gzip     |   64,848 |      64,770 |
| ESM Brotli   |   54,077 |      54,135 |
| Minified CJS |  190,616 |     190,412 |
| CJS gzip     |   65,201 |      65,122 |
| CJS Brotli   |   54,378 |      54,351 |

The 58 B ESM Brotli increase remains explicit. Input data, build configuration,
compiler, runtime and benchmark methods are unchanged from the preceding
[head-chain investigation](head-chain-materialization.md). Complete-suite
comparison and all three original run ordinals remain required before acceptance.
Only acceptance triggers fresh official root benchmarks and README generation.

Raw evidence under `temp/encoding_2026_11_29/`: the
`deferred-hydration-endpoints-hypothesis.json`, `*-native.json`, `.wat`, `.symbols`,
`*-sizes.json`, `*-test.log`, differential/future/directory/ACK logs and
`deferred-hydration-endpoints-target-*` reports.

## Native-PC diagnostic

`accepted-native-concurrent` profiles the accepted parent's unchanged concurrent
6,000-edit words fixture and public constructor/values/assert/destroy work. The
driver and benchmark library are bundled before entering the profiled process,
so the final process runs plain JavaScript with no TypeScript loader or bundler.
The diagnostic is interrupted after collection and supplies no acceptance timing,
RSS or latency claim. Profiling overhead is substantial; sample fractions are
not treated as an unbiased wall-time decomposition.

The log contains 1,382,767 self-PC samples in TurboFan's 8,064 B function 39
(`anchor_strip`). Native offsets map through the printed source-position table
to Wasm positions 2,158 and 2,670: fragment-effect loads in endpoint scans.
The other prominent group, position 1,735, is sibling competition and is a
separate possible target. Disassembly uses the production accepted `.wasm`,
`llvm-objdump --disassemble --no-show-raw-insn`, and V8's
`--print-wasm-code-function-index=39`.

The original 891,616,045 B trace is preserved losslessly as a 25,237,333 B gzip.
Decompression byte count and SHA-256 are verified before removing the uncompressed
trace and derived duplicate. Commands, assembly, PC aggregates, compression audit
and initial tool-setup abort records remain retained under the same prefix.

## Preserving live-edit write order

Six balanced words/batch triples of `deferred-hydration-endpoints` show concurrent
numeric create −28.09% / −28.15%, numeric load −34.03% / −32.33%, binary create
−20.22% / −23.93%, and binary load −21.53% / −21.53% against the parent and its
identical control. Batch concurrent-words author nevertheless slows
7.42% / 8.00%, in all six pairs against both controls. No acceptance follows.

That version also moved the frame-count update before positive live-endpoint
writes. The `deferred-endpoints-guarded` refinement retains the original live
write order and uses `index_fragments && diff > 0` before the frame-count update.
Only construction endpoint work is removed. Wasm size and static instruction
counts are equal between prototypes, but their function bodies differ.

A separate six-order three-build words/batch series compares the parent and
both prototypes directly. Against the parent, guarded concurrent numeric create
changes −31.07%, numeric load −29.32%, binary create −30.08%, and binary load
−30.36%; all six pairs are faster in each case. Against the first prototype,
those target differences are mixed and within about 1.4%. Batch concurrent-words
author changes −1.90% against the parent and −6.30% against the first prototype,
with five of six pairs faster in both comparisons.

Apparent remaining flags include binary prepend load +10.02% against the parent
(five slower pairs), and +10.48% against the first prototype. Full-suite and
matched follow-ups are still required; no universal improvement is claimed.
Raw series: `deferred-endpoints-ordering-target-*`.

Guarded artifact sizes are 131,311 B Wasm; 187,428 B minified ESM,
64,770 B gzip and 54,050 B Brotli; 190,412 B minified CJS,
65,124 B gzip and 54,375 B Brotli. Final compressed bundles now all shrink
against the parent. The guarded version passes the same 211,938 checks and all
503 Vitest tests with 100% TypeScript coverage. The only compatibility failure
remains the unavailable local Firefox executable.

## Guarded complete-suite result

The six balanced seven-suite triples cover 1,133 rows (799 timing, 334 space).
No space row increases. Against parent / identical-parent control, 108 / 133
timing medians improve by more than 5% and 143 / 140 slow by more than 5%.

Concurrent numeric create improves 24.20% / 25.57%, numeric load
16.46% / 18.71%, binary create 29.20% / 28.96%, and binary load
26.40% / 26.56%. Binary create/load are faster in every pair against both
controls. Binary prepend load becomes −0.07% / −5.38%, with three / two slower
pairs; the earlier prepend flag does not repeat. Batch concurrent-words author
is +2.35% / +2.25%, paired −0.12% / +1.63%, with mixed signs.

Five rows exceed +5% in every pair against both controls: duplicate-removal apply
at 25,000 Strips (+8.98% / +8.72%), same-index replace at 15,000
(+7.71% / +8.42%), tuple-8 length (+11.24% / +8.14%), array-1,024 append
(+17.70% / +12.93%) and disabled-attachment-6,000 replace (+11.59% / +6.79%).
Additional five-of-six observations include lifecycle tail insertion
(+21.97% / +19.97%). These observations block acceptance; all rows and paired IQRs
remain in `deferred-endpoints-guarded-full-*-to-*.json` and its control-triage file.

The next minimal refinement, `deferred-endpoints-positive`, keeps the accepted
implementation's unconditional positive-endpoint cache updates and their original
position before the frame-count update. Only unindexed endpoint discovery is
deleted. This removes the added positive-placement `index_fragments` predicate
from the shared live path. It may retain cheap provisional endpoint writes during
construction, trading less eliminated work for a simpler shared predicate.
No owner fields, helper, API, input-dependent optimization case or wire change is
introduced. It remains unaccepted until measured against both earlier versions.

The native-inline trace driver was prepared but not run: the original prepend
observation did not repeat in the full cohort. Local V8 options also set a 500 B
direct-callee inline limit, below both anchor bodies. No inline cause is claimed.

## Choosing the shared placement path

The positive-cache refinement passes all 211,938 checks and shrinks Wasm another
10 B, but is not retained. Its six words/batch/lifecycle triples preserve the
constructor gain against the parent (numeric create −29.04%, binary create
−22.76%, binary load −28.78%). Against guarded placement, binary create is
+7.49% with five slower pairs; no broad live-edit gain is established.

Tail insertion does not reproduce the original +20% observation. In this same
cohort, guarded is +3.35% against the parent (four slower pairs), and positive
is +1.78% (four slower pairs); their paired IQRs are 6.35 and 11.99 pp.
Conjunction removal is therefore not presented as a proven fix for that flag.

A separate six-order checkpoint cohort measures all 39 original methods at
15,000 and 25,000 Strips in fresh processes. This context is kept separate from
the full ascending throughput suite. Guarded has 24 medians more than 5% faster
and 13 more than 5% slower than the parent; positive has 17 and 15. Comparing
positive directly with guarded gives eight faster and 20 slower medians.

The earlier two full-suite edit flags do not repeat in this context: guarded
same-index replace at 15,000 changes −7.96%, with two slower pairs, and duplicate
removal at 25,000 changes −1.15%, with four slower pairs. Positive changes
−10.67% and +0.58%, both mixed. Positive instead flags 25,000-Strip tail replace
at +8.23% in every pair; guarded does not. Retirement at 25,000 is slower in
all six checkpoint pairs for both (+22.07% / +12.45%); its raw results are retained
as a secondary metric rather than hidden.

Guarded placement is restored for further validation. Root source receives a
single explanatory comment about the final traversal build; rebuilding produces
exactly the same glue SHA-256 as the tested frozen guarded artifact.
`deferred-endpoints-guarded-defaults` checks the original three-run words, text
and attachment suites in six matched balanced triples, including every individual
run ordinal. No acceptance or root benchmark regeneration has happened yet.

Evidence: `deferred-endpoints-positive-target-*`,
`deferred-endpoints-positive-checkpoints-*`,
`deferred-endpoints-positive-decision.json`,
`deferred-endpoints-guarded-restored-verification.json` and the defaults cohort.

## Original three-run domain checks

The six matched default-three-run words/text/attachment triples contain 258
process-median rows and 774 separate original-run-position rows. None exceeds
+5% with every pair slower against both controls, at either level. All 396
individual space records are exactly equal to the parent, including metadata,
encoded bytes, gzip bytes and memory estimates.

Binary concurrent create improves 27.87% / 28.37% and load 27.74% / 26.38%,
faster in every pair against both controls. The original shared domain flags
do not repeat: array-1,024 append changes −0.29% / −2.18%; disabled-attachment
6,000 replace +0.81% / +3.72%, with mixed signs.

Remaining one-control observations are retained. The one-million-unit string
read is 62.77 / 59.78→66.95 ns (+6.66% / +12.00%), with five / six slower
pairs; string-to-array snapshot is +5.11% / +2.00%, with six / four slower pairs.
Disabled-attachment-100 apply is 1,113.81 / 1,063.02→1,320.99 ns
(+18.60% / +24.27%), with four / six slower pairs and paired IQRs
32.16 / 5.90 pp. These are not described as universal speedups or erased by
the constructor gain. All process and ordinal comparisons use suite-qualified
filenames, because the generic helper otherwise overwrites its output name.

During the latter part of this cohort, model-side shell log probes are stopped
to reduce incidental scheduling load. Earlier raw samples remain retained;
no causal claim about probe effects is made. The next original full-throughput
repeat streams driver progress through its existing shell, without new probe
processes, and remains a separate cohort.

## Decision and final throughput repeat

The fresh six-order original full-throughput repeat has 273 rows, with 37 / 42
medians more than 5% faster and 34 / 36 slower than the parent / identical-parent
control. No row exceeds +5% in every pair against both controls. No row exceeds
+5% with five or more slower pairs against both controls in both complete
throughput cohorts. The cohorts remain separate; samples are not pooled.

The original flags do not repeat in their original ascending-size context:
25,000-Strip duplicate removal changes −4.99% / +1.24%, with two / three slower
pairs; 15,000-Strip same-index replace −3.06% / −0.96%, with three slower pairs.
The cold-checkpoint retirement flag does not repeat either: full 25,000-Strip
retirement is −1.40% / −2.80%, mixed. Every one of the 1,638 prepared before-state
observations exactly matches the parent for Frame/Strip counts, retained roots,
memory, serialized size and runtime allocation; shared-process memory is excluded
from this equality check.

A near-threshold middle-read observation is explicitly retained: at 25,000
workload Strips the fresh median is 196.23→210.83 ns (+7.44%) against the parent,
and +4.90% against its identical control, with six / five slower pairs. The older
cohort was +14.30% / +11.74%, with five slower pairs. This is not hidden by the
5% flag boundary. The fresh 100-Strip head-insert and tail-replace observations
are also slower in five or more pairs, but were mixed and within about 4.3% in
the original cohort. All samples and IQRs remain available.

Retain the guarded version under the user's stated preference to preserve a
large benefit rather than discard it for tiny fast-read edge differences. The
repeated concurrent constructor/load gain is about 26–28% in the original
three-run domain checks. Remaining fast-read median shifts are about 4–15 ns;
this is a qualified tradeoff, not a claim that every median improved or that
universal zero regression has been proven. Larger original shared edit flags
do not reproduce in the matched follow-ups. Native/JS owner memory and encoded
sizes remain equal, source loses eight lines, final minified/compressed bundles
shrink, all 503 Vitest tests and 211,938 differential/stress checks pass.

Evidence: `deferred-endpoints-guarded-through-repeat-*-to-*.json`,
`deferred-endpoints-guarded-through-repeat-cohorts.json`,
`deferred-endpoints-guarded-through-repeat-before-space.json`,
`deferred-endpoints-guarded-default-space.json`, and the default process/ordinal
comparisons. The exact runtime/configuration and seeds are unchanged. The repeat
streams progress through its existing shell; no model-side shell probe processes
are started during it. No cause is inferred from that environmental precaution.

All seven official root suites completed with their original default three runs
immediately after acceptance. Verification completes at
2026-12-01T18:36:23.241Z: all seven reports are fresh, six generated root benchmark
blocks carry matching timestamps, and a stricter comparison confirms content
outside those benchmark blocks is unchanged. Throughput shares Projection's
lifecycle header, so it has no separate README timestamp.

Evidence: `accepted-deferred-endpoints-official-verification.json`,
`accepted-deferred-endpoints-official-strict-verification.json`,
`accepted-deferred-endpoints-official-complete.txt`, the README-before snapshot
and all six npm logs. The next optimization starts only after this verification.
