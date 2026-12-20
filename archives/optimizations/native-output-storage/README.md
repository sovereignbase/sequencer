# Native editing output storage

## Hypothesis

`remove()` creates a new Gossip vector, and `replace()` appends to that vector.
The ABI moves each result into `Output.entries`, freeing its previous allocation.
The same ABI already retains `Output.result.gossip` for remote acknowledgements.
An earlier List profile attributed 18.2% of its small replacement sample to
`free` and 8.2% to Entry-vector growth. This is target-selection evidence only.

Write local edits directly into the existing result buffer and remove the
separate `Output.entries` vector. Batch collection consumes the same temporary
output before the next synchronous operation. Keep every operation, mask,
acknowledgement, ordering rule and encoded byte unchanged.

This differs from the rejected replacement-capacity hints: remove repeated
allocation and the duplicate buffer instead of adding a capacity parameter.
Check retained capacity after large followed by small edits, not just snapshots.
Do not accept an increase in retained memory hidden by fresh-instance sampling.

No SIMD or independent load stream applies to deleting an allocator round trip.
ILP is not the mechanism. Inspect final Wasm for removed allocation/free work
and measure all generated artifact forms, fixed memory, data and API timings.

## Decision

Shared unbounded reuse: rejected before performance acceptance. All artifact forms
shrink (Wasm -293 B, published minified ESM/CJS -389 B, min+gzip -181/-163 B),
but all three matched memory probes retain an extra 20,400 B after large then
small List/Text removal, 5,040 B for Tuple, and up to 88 B for Map/Value.
Opaque values, lengths and Cues sizes match. No performance gain is claimed.

Next: reuse only the existing local output buffer, keeping remote acknowledgement
storage separate. After authoring, trim capacity exceeding the normal geometric
capacity for the actual result. This checks retained capacity explicitly rather
than hiding it behind fresh-instance snapshot sampling. No attempt is accepted.

The original source is unchanged. Raw evidence and the rejected source overlay
belong to `temp/optimizations/performance-2026-12-20-continued`.

Geometrically bounded local reuse: not accepted. The 20,400/5,040 B retention
regression disappears in all three probes, but Map/Value retain 8 B more due to
allocation layout. Wasm shrinks 100 B; published minified ESM/CJS shrink 133 B,
min+gzip -1/0 B. Raw gzip and some Brotli outputs grow. Next test trims local
output to its actual size, removing the bit-ceiling calculation. This may add
copying on changing result sizes; it needs the same memory and full timing guard.

Exact-capacity local reuse: rejected. Published raw/minified/gzip/Brotli bundles
all shrink (minified -196 B, min+gzip -32/-23 B); unminified consumer gzip grows
17/16 B and raw-Wasm Brotli grows 26 B. Three memory probes save 40 B after
ordinary replacements and 440/1,080 B after large List/Text/Tuple removals, but
Value removal retains an extra 8 B of allocator fragmentation until destruction.

Five matched original List lifecycle pairs preserve native Session and Document
ID streams. Of 228 timing rows, 37 improve >5%, 32 worsen >5%, and 12 are adverse
in every pair. Head replacement worsens at up20k (+11.42% paired median,
11.70 pp IQR), up25k (+11.83%, 13.17 pp IQR), and down15k (+8.72%, 7.85 pp IQR).
All 108 fixed checkpoint space rows match; that does not erase the separate
live-capacity probe. No full-suite acceptance or CPU benefit is claimed.
The root runtime was never modified by these private prototypes.
