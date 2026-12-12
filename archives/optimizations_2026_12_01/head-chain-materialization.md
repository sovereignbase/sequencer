# Positive head-chain hydration

Status: rejected; `flat-frontiers-raw` restored.

Constructor-only CPU profiles of the original 6,000-edit words workloads place
25.51% of binary prepend constructor samples in `split_strip`. The existing
head-chain check has already established that every incoming Insertion is positive
and anchored at boundary zero of the preceding intact positive root.

The candidate materializes the same empty left root and complete right fragment
directly. Allocation order, identity flags, shared Footage bindings, fragment links,
structural links and counters retain their existing meaning. There is no new owner
state, cache, API or wire format. Other hydration paths remain unchanged.

The public differential check passes 22,029 assertions, including future edits
after hydration. Six balanced-order words triples compare the candidate against
the parent and an independently named identical-parent control. Binary prepend
create changes by −14.20% / −16.26%, and load by −15.45% / −12.53%. Numeric prepend
create changes by −21.84% / −18.80%. Binary append apply changes by
+24.96% / +19.35%; this unresolved observation blocks acceptance.

The linked Wasm grows 131,485→131,615 B (+130 B). Minified ESM grows
187,632→187,872 B; gzip 64,848→65,046 B and Brotli 54,077→54,156 B.
Minified CJS grows 190,616→190,856 B; gzip 65,201→65,397 B and
Brotli 54,378→54,421 B. Source grows by 13 lines.

Removing the head-chain call leaves the general splitter with one caller.
Binaryen then inlines it into `anchor_strip`, whose final WAT body grows
2,432→4,039 lines. This is a material non-local code-generation effect.
A separate `[[gnu::noinline]]` prototype does not prevent this final linked
inlining, adds 25 Wasm bytes, and is discarded without timing. LLVM attributes
alone do not establish the final Wasm call boundary.

The constructor dispatcher gains four vector occurrences in the linked WAT;
this is not an independent SIMD performance claim. The change removes general
masking and indexing decisions from a proven positive boundary. It creates no
independent traversal or memory stream, so no MLP improvement is claimed.

Production build settings and benchmark inputs are unchanged: Emscripten 7.0.1,
LLVM 24, Binaryen 133, C++23 Release with `-O3 -flto -msimd128 -mbulk-memory
-fwasm-exceptions`; Node 24.16.0 / V8 13.6, Windows x64, i5-10210U.
No external benchmark or competitive ranking is remeasured.

Raw evidence is retained under `temp/encoding_2026_11_29/`:

- `accepted-words-constructor-summary.json`: constructor ancestry CPU samples.
- `head-chain-materialization-hypothesis.json`: hypothesis and semantic risks.
- `direct-head-chain-words-*`: all six balanced triples, logs and paired IQRs.
- `direct-head-chain-native.json`, `direct-head-chain.wat` and `.symbols`:
  linked code inspection using `extract-wasm.mjs`, `wasm-dis.exe` and
  `direct-native-summary.mjs flat-frontiers-raw direct-head-chain`.
- `direct-head-chain-sizes.json`: identical minification/compression settings.
- `direct-head-chain-differential.log`: exact public-API comparisons.
- `direct-head-chain-full-*`: complete six-triple seven-suite guard.

Only a completed full-suite comparison and resolved apparent regressions can
justify retention. Official root benchmarks and README regeneration follow any
acceptance.

## Complete guard and follow-up

The completed guard has 1,133 rows: 799 timing and 334 space. Against the
parent, 163 timing medians improve by more than 5% and 93 slow by more than 5%;
against the identical-parent control the counts are 144 and 116. No space row
increases. These counts do not establish that every timing improved.

Numeric prepend create improves 19.08% / 17.02%, binary prepend create
18.67% / 17.40%, and binary prepend load 17.42% / 16.77%. Each is faster in all
six pairs against both controls. Binary append apply is +2.83% / −2.04%, with
five / three slower pairs, so the first cohort's +19–25% loss does not repeat
in this cohort. Both cohorts remain retained separately.

Two rows are more than 5% slower in all six pairs against both controls:
numeric concurrent words sequence (+9.04% / +11.98%) and 100-Frame attachment
range sequence (+14.62% / +22.29%). The former was mixed and slightly faster in
the initial words cohort (−0.57% / −2.97%). These observations block acceptance
pending focused matched follow-ups. Seven additional rows are slower in five or
more pairs against both controls; all raw comparisons remain available in
`direct-head-chain-full-direct-head-chain-control-triage.json`.

The separate `head-chain-future.mjs` check passes 78,372 assertions over 36
fixtures: 8/64/6,000 positive head Insertions, arrays/text, disabled/uniform/mixed
attachments, and numeric/binary snapshots. It compares exact snapshots, hydration,
an offline peer's insertion into the original root, convergence and subsequent
head/middle/tail insertions, replacements and removals. It changes no benchmark
workload or acceptance timing. Raw output: `direct-head-chain-future.json`.

The first follow-up command incorrectly forwarded `--sizes` to the words CLI,
which rejects that option before running any measurement. Its failed log is
retained under `direct-head-chain-guard-followup-*`; it contributes no timing
evidence. The corrected `direct-head-chain-words-followup` uses the unchanged
words CLI with its normal three internal runs.

## Decision

The three-run words follow-up preserves the target: binary prepend create
−17.46% / −17.97%, load −20.35% / −17.72%. Numeric concurrent sequence becomes
+0.31% / +2.58%, with only two / three slower pairs. None of its three individual
run positions repeats the full guard's consistent slowdown against both controls.

The attachment follow-up does not reproduce the original range-sequence flag:
process-median changes are +10.90% / −3.13%, paired −0.87% / −6.15%.
However, its second original internal run reveals enabled 100-Frame apply
1,975.54 / 2,616.23→3,992.41 ns (+102.09% / +52.60%), slower in all six pairs
against both controls. Disabled attachment reads also slow in every pair at that
ordinal. These observations were absent from the one-run full guard, and are not
discarded merely because a different ordinal previously looked unchanged.

The candidate is rejected: its constructor gain does not justify these unresolved
reproducible losses, extra source and larger artifact. All 334 full-guard space
measurements were unchanged and all 100,401 differential/future-edit assertions
passed, so correctness and owner memory were not the reason for rejection.

The additional checkpoint follow-up was stopped after this decision; its completed
raw reports remain retained and the incomplete cohort supplies no acceptance
claim. The parent source, glue and distribution were restored. Root README
benchmark results continue to describe the previously accepted checkpoint.
