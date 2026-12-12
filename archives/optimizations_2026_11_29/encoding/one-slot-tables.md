# One-slot initial identity tables

Status: rejected; table, tuple annotation and generated runtime restored to
`bounded-text-cold`.

The rejected inline-table variants saved native memory but added representation,
ownership and lookup machinery without a reliable broad timing benefit. This
separate hypothesis keeps the original unique pointer, count, mask, hash and
ordinary multi-key probing unchanged.

A table with at most one key needs no probe terminator if lookup compares that
single slot directly. Reserve one heap slot for its first key and promote to the
existing 75%-loaded hash table before admitting a second distinct key. Mask zero
then means either an absent allocation or that single slot; its owning pointer
distinguishes them. Existing count, object size and full uint32 keys/values remain.
The existing setter still uses its ordinary growth and replacement rules.

This reduces first-allocation bytes and zero initialization, and removes hashing
from one-key lookup. It adds no field, union, mode bit, helper class or custom
move/destructor. SIMD/ILP/MLP are not claimed: the target is deleting initialization
and lookup work. The indexed multi-key lookup must remain the original final
Wasm path; small getter growth may still change inlining, so inspect it explicitly.

The archived 2026-11-13 `two-slots.md` required an empty terminator for ordinary
linear probing. A fully occupied single slot cannot use that loop for a missing
key. Its direct comparison and second-key promotion are the material difference
here, and must be checked with missing keys, duplicates, full uint32 values,
pre-reservation, movement and long replicated histories.

Fresh complete baseline: `mask-tagged-full-bounded-text-cold-*`, all seven suites,
five matched runs immediately before this attempt. Earlier candidates are fully
reverted. Measure actual native allocation rather than assuming allocator rounding.
Run correctness, generated-code, sizes and targeted comparisons before the complete
acceptance guard. External adapters and benchmark methodology remain unchanged.

## Result

The small getter again crosses the compiler's tuple-value inlining threshold.
The `one-slot-inline-value` follow-up restores the previously measured original
hot boundary before timing. Final Wasm confirms that neither scalar nor plural
value exports add a call to `Tuple::value`. Both variants pass 503 tests,
typecheck and 22,029 differential assertions; the unchanged table also passes
108,900 long-history assertions. The native diagnostic checks complete uint32
values, missing keys in the full one-slot table, growth and ownership; allocations
return from 0 to 0.

Five fresh isolated owner-memory pairs measure 380.104 → 364.106 native B for
one-root hydration, about 16 B or 4.21% lower. Attached one-root owners have the
same saving; empty, 32-root and 64-root cases are unchanged. JS heap is effectively
unchanged and RSS is mixed. Raw Wasm increases 1,303 B; minified ESM/CommonJS
increase 1,469 B, gzip 696/699 B and Brotli 477/486 B.

Five matched original lifecycle/tuple/words/batch pairs do not establish an
acceptable broad benefit. Full-lifecycle create is −1.63%, apply +5.49%, tail
insertion +6.95% (paired +7.62%, IQR 30.83 points, every pair slower), and values
+6.69%. The lifecycle subset has four medians more than 5% faster and twenty
more than 5% slower. Binary append sequence improves 19.96% (paired −8.79%,
IQR 11.34, every pair faster), but several tuple creation and batch receive
cases also remain slower in every pair. No all-row improvement is established.

The source is rejected as inconclusive rather than retaining the memory saving
with uncertain runtime effects. No complete seven-suite acceptance guard is
claimed for it. Raw evidence: `one-slot-target-*`, `one-slot-owner-*`,
`one-slot-inline-value-artifact-sizes.json`, `one-slot-native-check.log`.
