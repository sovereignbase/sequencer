# Large array Footage exported as text

Accepted checkpoint: `bounded-text-cold`, compared with `lazy-attachment-reader`.
Release flags, compiler, runtime and benchmark methods are unchanged. External
rankings have not been remeasured.

The original array-to-string loop retains a concatenation node per Frame. The
replacement groups at most 4,096 short strings in one temporary array, only for
source spans longer than 786,432 Frames. Long strings append directly, preserving
their shared payload. Each Frame is read and coerced once, in order; undefined
remains NUL. No owner fields, formats, public signatures or native layout change.

## Timing and controls

Ten matched runs of all seven suites cover 1,133 rows, including 799 timings.
Million-Frame plain export improves 64.29% (paired median −63.83%, paired IQR
10.83 percentage points), and masked export 65.94% (paired −65.33%, IQR 7.17).
Every pair improves. Edited export contains two roughly half-million-Frame spans
and deliberately retains scalar concatenation; no uniform improvement is claimed.

Across all timings, 78 medians improve more than 5% and 84 regress more than 5%.
None of the regressing medians is slower in every one of ten pairs. All lifecycle
medians are within ±3.42%. These mixed results are retained rather than described
as universal improvements. Complete report:
`bounded-text-cold-full-ten-lazy-attachment-reader-to-bounded-text-cold.json`.

A five-pair control uses byte-identical generated benchmark bundles for the old
build and its clone. It produces eight apparent all-five slower flags despite
identical code. Candidate flags are also compared with both controls. A further
five attachment pairs do not reproduce the suspected small-range removal
regression: paired median +3.61% against the original control (IQR 23.62 points),
−0.60% against its identical clone (IQR 5.78), with mixed signs in both cases.
Evidence: `bounded-text-cold-null-five-*`, `bounded-text-cold-attachment-null-*`.

## Output memory

Five fresh-process pairs export one Projection containing 1,048,576 values.
Input creation precedes measurement; the snapshot remains alive across collection.
These are output allocations, not persistent owner estimates. Sampling and forced
JS process collection are diagnostic and excluded from API timing claims.

| Output allocation                   | Previous median | Accepted median | Difference |
| ----------------------------------- | --------------: | --------------: | ---------: |
| Retained heap, one-character values |    33,552,424 B |     1,058,032 B |    −96.85% |
| Immediate heap growth               |    33,578,136 B |     2,298,840 B |    −93.15% |
| Immediate RSS growth                |    55,644,160 B |     6,479,872 B |    −88.35% |
| Retained heap, 32-character values  |    33,552,744 B |    33,550,032 B |     −0.01% |

Short-value retained-heap IQRs are 0 B and 1,144 B. Long-value RSS differences
overlap dispersion. Payloads are shared within each input fixture, so this is not
a measurement of many independently allocated application documents.
Evidence: `bounded-text-cold-output-heap-*`.

## Generated code and rejected variants

Joining every value copied long strings: 65,536 values of 128 characters grew
output heap from 2.10 MB to 8.39 MB. The short-value limit avoids that cost.
Lower activation thresholds regressed medium exports. The final threshold follows
five-pair crossover runs at 524,288, 786,433 and 1,048,576 Frames.

Unifying the single-span string path reduced `readText` bytecode to 445 B and
enabled inlining into `readResult`, but concurrent mixed batch authoring regressed.
Restoring the existing string fast path keeps `readText` outside that caller:
622 B, with inlining traces confirming the boundary. The batch author regression
is absent from the ten-pair final comparison (+0.30% median, mixed signs).
Ordered arbitrary coercion prevents SIMD or reordered reads. Final generated
JavaScript already removes redundant coercion for known strings; no speculative
type branch is added. Native Wasm is byte-identical at 132,748 B. Minified ESM
increases 260 B, gzip 118 B, Brotli 27 B; CommonJS increases 284 B, gzip 118 B,
Brotli 46 B against the preceding checkpoint.

All 503 tests, 100% TypeScript thresholds, typecheck and 22,029 public differential
assertions pass. Added cases cover long values, NUL, surrogates, ordered getters
and coercion failures after a converted prefix. No correctness checks are weakened.
