# Single-entry identity tables

Status: rejected; table, tuple annotation and generated runtime restored to
`bounded-text-cold`.
Baseline: `bounded-text-cold`.

The current identity table allocates two zeroed heap slots for its first key.
A paired slot is 12 B, an identifier slot 8 B, plus allocator overhead. The
owner table itself occupies 12 B on wasm32. Fresh batch profiles include
4–12% self time in identity insertion and up to 8.6% in table reservation.
Small hydrated documents and one-Actor/frontier tables repeatedly pay the first
allocation, although most need only one mapping.

Hypothesis: retain one exact key/value inside the existing table object, promoting
to the same hashed array when a second key arrives or larger capacity is reserved.
Use one state word plus a union of two key words or pointer/mask, so the owner
object does not grow. An internal mode bit may encode a small inline mapped
value; arbitrary full uint32 values must remain supported through heap fallback.
Keys retain every bit. Existing hash, probing and 75% growth rules stay unchanged.

No wire, Footage, compaction, ACK, attachment, or public API change is intended.
Copying remains disabled; move/destruction and exception-safe promotion must
preserve ownership exactly. The hashed get path must replace its existing empty
branch rather than add a new per-probe mode branch. Additional setter branches
and code size are risks. SIMD, ILP and MLP are not the proposed benefit: removing
an allocation and hash lookup entirely is the target; regular probing is unchanged.

Before editing, retain fresh isolated baseline measurements, then inspect final
Wasm, object sizes, actual native allocation and JS heap, and run tests plus
long public-API histories. Matched original-suite comparisons and a complete
seven-suite regression guard are required before any acceptance decision. Prior
inline-JS-binding and 64-bit key-compare experiments are different and rejected.

## First implementation

`single-entry-tables` uses a state word and a union of two key words or an owning
pointer/mask. The object stays 12 B on wasm32, checked at compilation. Inline
mapped values occupy the state word; its high bit denotes hashed storage and
the remaining bits retain its count. Large mapped uint32 values use the hashed
fallback, so neither keys nor values are truncated. Promotion keeps new storage
in a unique pointer until rehash completes; explicit move/destruction owns the
union's heap allocation. Ordinary hashed lookup replaces its empty test with the
mode test, rather than adding a branch within probing.

All 503 tests, typecheck, 22,029 differential assertions and 108,900 long-history
public-API assertions pass. A standalone diagnostic also checks complete uint32
keys/values, replacement, promotion, reserve, moves, self-move, reuse and release
against a standard map. Native allocated bytes return from 0 to 0 afterwards.
The diagnostic's initial positional-coordinate fixture was corrected to designated
Session/start fields before its results were used. Production source did not
change during these checks.

Five fresh isolated memory pairs show 32 B less live native allocation per
single-root hydrated owner: 380.104 → 348.094 B, about 8.42%. The attached
single-root case has the same saving. Empty, 32-root and 64-root cases are
unchanged. JS heap is effectively unchanged. RSS varies in both directions;
no general RSS improvement is claimed. These diagnostics use 4,000 owners
sharing application payload to isolate owner overhead, not independent-document
memory or the official one-instance estimate. Evidence: `single-entry-owner-*`.

Raw Wasm increases 769 B; minified ESM increases 1,023 B, gzip 726 B, Brotli
544 B. CommonJS increases 1,023 B, gzip 723 B, Brotli 502 B. The increase must
be justified by representative performance and memory benefits before acceptance.
Fresh matched lifecycle, tuple, words and batch timing comparisons are pending.

## Lookup and inlining follow-ups

The first five targeted pairs expose a consistent fixed-tuple scalar-read loss
of 16–30%. Linked Wasm shows that `Tuple::value`, previously inlined, became a
call from both `runtime_value` and `runtime_values`. The larger identity lookup
changed the compiler's inlining decision. The `inline-table-value` follow-up
restores that original boundary with an always-inline declaration. Final Wasm
confirms both calls are gone; all 503 tests and differential checks still pass.

Five fresh triple-control tuple runs compare the accepted build, the first table
variant and this follow-up. Scalar reads improve 10.37–20.24% against the first
variant. The previous all-five scalar-read regressions against the accepted build
are absent; three sizes are within about 2%, while the four-field control is much
noisier. One ordinary four-field replacement flag remains (+5.81%, paired +5.44%,
IQR 14.41 points). No all-row or full-suite acceptance is claimed.

The current `mask-tagged-table` refinement moves the mode bit into the existing
mask word instead of the count word. Hashed pointer/count/mask field positions
match the original layout. Lookup reuses its mask load for the mode test, removing
the additional state load introduced by the first variant. The tag uses native
`size_t` width; full uint32 keys and mapped values remain supported on wasm32 and
native-width hosts. Owner sizes remain unchanged. Final Wasm confirms one fewer
static load in each inspected inlined lookup, and six fewer in `Projection::apply`
against `inline-table-value`. The setter has different tradeoffs, so measured
timings remain decisive.

All 503 tests, typecheck, 22,029 differential assertions and 108,900 long-history
assertions pass for this refinement. Its standalone uint32/ownership check,
fresh five-pair owner-memory measurements, artifact sizes and complete seven-suite
comparison are collected separately as `mask-tagged-*`. It remains unaccepted
until those results are reviewed.

## Complete-guard decision

The final five matched pairs cover all seven suites: 1,133 rows and 799 timings.
151 timing medians improve more than 5%, while 175 regress more than 5%; fifteen
slower medians are slower in every pair. These include scale-down 5,000-Strip
sequence +13.16% (paired +11.57%, IQR 12.94 points), 1,000-Strip duplicate-replace
apply +34.58% (paired +26.80%, IQR 27.91), binary random decode +9.95%, and
individual prepend apply +7.86%. Full-lifecycle create is +4.12%, sequence −1.99%,
apply −2.52%; there is no consistent broad target win. No measured encoded size
increases; single-root native memory remains 32 B lower, with empty and larger
owners unchanged. JS heap is effectively unchanged and RSS remains mixed.

The final artifact costs against the accepted checkpoint are 1,619 raw Wasm
bytes, 2,144 minified ESM/CommonJS bytes, gzip 736/731 B and Brotli 604/665 B.
The memory saving is real but does not establish a sufficiently good overall
tradeoff for the added representation and ownership code. The experiment is
rejected rather than declaring the slower rows unrelated or retaining uncertain
code. All candidate variants remain frozen for reproducibility. Raw evidence:
`mask-tagged-full-*`, `mask-tagged-owner-*`, `mask-tagged-table-artifact-sizes.json`.

The next, separate hypothesis keeps the original unique-pointer ownership and
hash-table representation, using one heap slot for a one-entry table. It must
be measured independently; the rejected inline-table results do not prove it.
