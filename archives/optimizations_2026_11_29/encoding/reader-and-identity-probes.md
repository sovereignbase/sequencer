# Reader and identity probes

These are rejected experiments after the accepted `lazy-attachment-reader`
checkpoint. Source snapshots, commands, profiles and every paired sample remain
under `temp/encoding_2026_11_29`. All comparisons use Node 24.16.0 and the same
Release build and original benchmark commands. Negative timing differences are
faster. These experiments do not change the root README benchmark checkpoint.

## Separate Footage reader

Moving snapshot concatenation out of `readValues` reduced ordinary reader
bytecode from 874 to 430 bytes. Five matched lifecycle runs nevertheless made
full-lifecycle `values` 28.05% slower: paired median +27.86%,
IQR 1.16 percentage points, with every pair slower. The smaller function was not sufficient to
improve its actual caller. Restored the combined reader.

The accompanying four-build control separated this JavaScript change from
passing a native Frame count. That additional private result word did not
resolve the split reader's slowdown. Diagnostic profiles confirmed equal result
lengths and the same integer array element kinds; the sampled large reads did
not include JS process garbage collection. No Frame-count field was retained.

Checking numeric offsets before comparing source bindings also failed to improve
the target: lifecycle `sequence` was +0.70% with mixed paired signs. Restored the
original comparison order. Both reader experiments passed all 499 tests,
typecheck and 22,029 public differential assertions.

## Paired identity comparisons

Hydration profiling attributed 11.25% of self samples to the paired identity
table's update. The original Wasm checked the Session before loading and
comparing the logical start. Comparing the exact pair through `memcpy` and a
64-bit comparison preserved the 12-byte slot, hash and probe order.

Applying this to both lookup and update reduced the update's loads from 18 to
14 and conditional branches from 10 to 8. Raw Wasm grew 26 B; minified ESM grew
31 B, gzip 22 B. This uses a scalar 64-bit comparison, not SIMD. The probe remains
one dependent memory stream; no MLP improvement is claimed.

Five targeted phase pairs initially showed snapshot up:6000 −12.97% and creation
−9.70%. The complete original seven-suite comparison did not support retaining
the change: of 799 timing medians, 158 improved by more than 5% and 148 regressed
by more than 5%. Fourteen regressing rows were slower in every pair. Lifecycle
`sequence` was +6.42%, `values` +9.37% and creation +5.64%, with mixed paired signs.
No measured storage or estimated memory size increased. All tests and the public
differential checks passed. Rejected; targeted gains did not transfer to the
complete workload. Evidence: `packed-key-full-*` and `packed-key-phase-*`.

The linked lookup code also unpacked 64-bit keys into 32-bit hash inputs.
The update-only variant retained the original lookup. Only two linked functions
changed: table update and its inlined use during removal. Raw Wasm decreased 54 B.
All 499 tests, typecheck and public differential checks passed. Five original
lifecycle/words/text pairs showed lifecycle `apply.random` −6.24%, insert head/tail
about −5%, and selected remove/replace rows −4% to −7%. Words had no >5% regression
with every pair slower. Large array Footage converted to text nevertheless
regressed: edited snapshots +27.65%, masked snapshots +26.28%, both with every pair
slower. Rejected; the gains did not justify those regressions. Evidence:
`packed-key-set-target-*`. The accepted source and native hash were restored.

Original text-suite CPU profiles and optimization traces show repeated
`readText` Maglev/TurboFan on-stack replacement in both builds. The profile does
not establish that native key comparisons caused that compiler behavior.
Array-text loop specialization is a separate hypothesis under evaluation.
