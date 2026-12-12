# Block position search

Status: rejected; source and generated runtime restored to `bounded-text-cold`.

A fresh three-run profile of the original batch apply windows attributes
17.9–28.0% of sampled API CPU to `Projection::position_of` in concurrent and
causal workloads. The current directory resolves a block, then walks its links
from the first Strip to the target. Block endpoints and total visible weight
already exist; no additional metadata is needed.

Hypothesis: search the selected block from both ends simultaneously, keeping
independent prefix and suffix sums. Stop when either cursor reaches the target.
This bounds serial link dependencies by the nearer endpoint. It creates two
independent scalar load streams (MLP) and two independent sums (ILP). Linked
indices require gathers and divergent stopping, so Wasm SIMD is not appropriate.
Final linked Wasm must confirm both streams before attributing a benefit.

The existing unindexed short-history path and all endpoint/gate shortcuts remain
unchanged. No allocation, storage format, compaction, ordering or public API
change is intended. Zero and negative Strip weights must still contribute zero.

Related archives: `archives/misc/details.zip` / `FIND_OPTIMIZATION.md` investigated
bidirectional jump traversal and found most forced scheduling unhelpful. The
2026-11-13 `directory-bidirectional.md` experiment chose one direction for visible
Frame lookup and regressed small replacements. This attempt instead searches
both endpoints within the existing bounded directory block for a known Strip.
Its small-block overhead and extra branches may outweigh fewer dependent steps.

The complete fresh official baseline is retained in `benchmark/.results` and
`accepted-cold-official-*.log`; five targeted original lifecycle and batch runs
are recorded as `position-target-baseline-*` before editing the source. Compare
candidate and baseline with matched fresh pairs, inspect generated Wasm and
artifact sizes, and run correctness plus the complete seven-suite guard before
any decision to retain it. External rankings are not remeasured.

## Result

All 503 tests, typecheck and 22,029 differential assertions pass. An initial
offset-sum error was caught and corrected before timing. Final linked Wasm
changes only `Projection::position_of`: two independent scalar cursor streams
are present; existing prefix SIMD is unchanged. Raw Wasm increases 151 B;
minified ESM and CommonJS increase 177 B each, gzip 63 B each. No owner storage
or measured serialized size increases.

Five fresh complete suite pairs cover 1,133 rows and 799 timings. Of the timing
medians, 141 improve more than 5% and 136 regress more than 5%, with 23 all-five
slower flags. Lifecycle random apply is +2.93%, random remove +5.05% (paired
+4.82%, IQR 3.71 points, every pair slower). Duplicate-remove apply at 10,000
Strips is +22.23% (paired +19.48%, IQR 7.64). Some batch applies improve:
causal characters −11.13%, concurrent words −8.94%. The earlier prepend-apply
flag does not persist in the complete run (−1.26%, mixed signs).

The broad result does not justify retaining the extra hot-path branches. Apparent
unrelated slowdowns are not declared causal, but no regression-free improvement
has been established. The candidate is rejected rather than retaining uncertain
code. Exact accepted native factory SHA256 after restoration:
`B679DF10784DC9C5B61062FFAC10FDF7390327874160D7382626C9BF52CD4836`.
Raw evidence: `block-position-full-*`, `block-position-target-*`,
`block-position-codegen.*`, `block-position-artifact-sizes.json`.
