# Incremental block weights during splitting

Status: rejected; restored to `bounded-text-cold`.

Fresh original batch-apply profiles attribute up to 31% of sampled API CPU to
`Traversal::insert`, which includes splitting. A split knows the exact visible
weight transferred to its new right block. The current implementation nevertheless
recomputes the final left/right groups by calling `rebuild` after directory movement.

Hypothesis: subtract the transferred weight from the existing group summaries
before moving rows, then add it to the new gap row's summaries before installing
the right block. Directory movement retains its existing clear/rebuild operations.
Those operations observe the already adjusted row values. This removes the final
two group reductions without a new field, allocation or helper.

All affected counts use existing modular unsigned weight updates. The final
logical-head prefix is recomputed as before. The new row must be an existing
cleared gap row; both
leftward and rightward circular movement must preserve the same directory weights.

Existing rebuild loops use contiguous SIMD reductions. This attempt removes two
reductions entirely instead of replacing their SIMD with scalar scans. Remaining
SIMD, pointer dependencies, and directory movement are unchanged; no new ILP or
MLP claim is made. Additional scalar summary updates could erase the benefit or
increase generated code, so final linked Wasm and representative timing decide.

The preceding complete five-pair unchanged baseline is retained as
`block-position-full-bounded-text-cold-*`. Both earlier candidates are fully
reverted. Tests, differential checks, artifact sizes, targeted five-pair timings
and the complete seven-suite guard are required before acceptance. Benchmark
methods, inputs and release flags remain unchanged.

## Implementation checks

The initial `incremental-block-weights` variant called the general `add` helper.
It also rewrote row values and adjusted the temporary logical-head prefix, which
is overwritten at the end of splitting. The refined `split-weight-summaries`
updates only the required super/top summaries; block installation writes row
weights once. The initial variant is not retained or used for timing claims.

Only linked `Traversal::insert` changes. Its static `rebuild` call sites decrease
from six to four; the removed calls are the final two reductions. Existing SIMD
counts remain unchanged. Raw Wasm increases 119 B; minified ESM/CommonJS increase
155 B each, gzip 32 B each. No state or allocation is added.

All 503 tests, typecheck and 22,029 differential assertions pass. A separate public
API stress comparison performs 12,000 insertions and 6,000 removal/replacement
operations for each of random, alternating-endpoint and middle histories. Exact
Gossip, returned Splices, visible values, indexed reads and both snapshot encodings
match the baseline: 108,900 assertions. This diagnostic is outside API timings.
Raw evidence: `split-weight-summaries-directory-stress.*`.

## Timing decision

Two successive five-pair original lifecycle/batch comparisons collect ten matched
pairs. The first five suggest causal-mixed batch apply −29.80%, every pair faster,
but scale-up lifecycle apply is +9.04%, every pair slower. The follow-up does not
reproduce the large batch benefit: the ten-pair causal-mixed median is −3.84%
(paired −3.17%, IQR 27.99 points, mixed signs). Full-lifecycle apply is +2.65%;
tail insertion +7.44%. The complete targeted timing report has six medians more
than 5% faster and ten more than 5% slower; no slower median has all ten signs
positive. These mixed results do not establish a meaningful representative gain.

The change is rejected as inconclusive rather than retained speculatively. No
complete seven-suite acceptance guard is claimed for this candidate; the targeted
benefit did not justify continuing to that stage. Code and generated runtime are
restored exactly. Evidence: `split-weight-summaries-target-*`, with original raw
runs 0–9 retained separately. The accepted checkpoint remains `bounded-text-cold`.
