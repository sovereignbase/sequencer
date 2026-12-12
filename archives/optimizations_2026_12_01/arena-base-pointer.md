# Arena base pointer — rejected

Removing the `Strips.identity` pointer saved **8 native allocator bytes per
Projection**, but the full benchmark comparison showed a repeatable editing
regression. The pointer and all affected call sites were restored.

`identity` always aliases `memory.get()`. This experiment replaced the redundant
field with inline `data()` and indexed access, retaining all eight cached SoA
lane pointers, arena layouts and public formats. The field originated with the
arena in `56a34079`; no separately measured pointer optimization was identified.

The baseline was `deferred-endpoints-guarded`, including its fresh complete
official seven-suite, three-run verification completed at
2026-12-01T18:36:23.241Z. The candidate used the same compiler, build flags,
benchmark implementation and inputs on Node 24.16.0, V8 13.6, Windows x64,
Intel Core i5-10210U. No external benchmarks were run.

## Measurements

Six balanced permutations compared the baseline, a second unchanged baseline
control, and the candidate across all seven suites. Each process used one
original internal run. All 1,133 comparison rows were retained: 799 timing rows
and 334 size/memory rows. No size/memory row increased; 85 median rows decreased.

| Case                              | Baseline median | Candidate median |  Change | Change against unchanged control |
| --------------------------------- | --------------: | ---------------: | ------: | -------------------------------: |
| Lifecycle scale-up `replace.tail` |     1,896.04 ns |      2,087.39 ns | +10.09% |                           +9.22% |

This operation was slower in **all six pairs against both controls**. Median
paired changes were +7.13% and +5.39%, with paired IQRs of 3.48 and 6.22 percentage
points. This was enough to reject an 8-byte saving; other mixed and one-control
signals remain in the full comparison and triage files rather than being
classified as wins or noise.

The separate one-owner diagnostic used a fresh module for every sample, three
repetitions, four fixtures (empty, static tuple, text, fragmented text), and cold
versus 64-owner warmup histories. All 24 candidate samples saved exactly 8 bytes
against their matched baseline in both live allocation delta and bytes released
on destruction. For example, warmed empty owners decreased from 200 to 192
allocator bytes. This measures native allocation, not attributed process RSS or
JS heap.

| Artifact                   | Baseline bytes | Candidate bytes | Difference |
| -------------------------- | -------------: | --------------: | ---------: |
| Raw Wasm                   |        131,311 |         131,331 |        +20 |
| Minified ESM               |        187,428 |         187,398 |        −30 |
| Minified ESM + gzip        |         64,770 |          64,769 |         −1 |
| Minified ESM + Brotli      |         54,050 |          54,041 |         −9 |
| Minified CommonJS          |        190,412 |         190,382 |        −30 |
| Minified CommonJS + gzip   |         65,124 |          65,120 |         −4 |
| Minified CommonJS + Brotli |         54,375 |          54,366 |         −9 |

## Correctness and generated code

All 503 Vitest tests, type checking and 211,938 differential/stress assertions
passed. Compatibility passed 152 of 153 checks; the remaining check could not
launch the already unavailable local Firefox binary. No expectations or checks
were weakened.

Final linked Wasm removed one load and one store from `Strips::reserve`.
Most changed functions retained their instruction counts while owner offsets
changed. `subtree_end` grew from 978 to 1,009 WAT lines and gained one load;
`find_containing_fragment` also gained one load. Removing a redundant field did
not therefore guarantee identical hot code. There were no added native
functions. Existing vector counts were unchanged; no SIMD, ILP or MLP improvement
is claimed. No loops or memory streams were rewritten.

## Evidence

Files under `temp/encoding_2026_11_29/`:

- `arena-base-pointer-hypothesis.json`, `arena-base-probe.mjs`: hypothesis,
  source backup and exact reversible change.
- `arena-base-pointer-owner-memory.log`: all 48 owner/released-byte observations.
  The helper's fixed JSON destination was accidentally overwritten by a later
  parent-only measurement. Original absolute allocator counters are no longer
  available in that JSON; the complete original per-owner deltas remain in this
  log. The helper now accepts a distinct output prefix for every experiment.
- `arena-base-pointer-full-*`: all 126 child logs and reports, both complete
  before/after comparisons, driver progress and `full-triage.json`.
- `arena-base-pointer-artifact-sizes.json`: raw, glue, ESM and CommonJS sizes,
  including gzip and Brotli.
- `arena-base-pointer-native.json`, `arena-base-pointer-subtree-diff.txt`:
  final Wasm comparison; generated with `wasm-dis` and symbol normalization.
- `arena-base-pointer-test.log` and the differential, head-chain, directory and
  acknowledgement logs: correctness results.
- `arena-base-pointer-restored-build.log`: rebuilt accepted implementation.

Do not repeat this exact pointer removal without new evidence addressing the
editing regression. No new optimization was accepted, so the official README
continues to show the preceding accepted checkpoint.
