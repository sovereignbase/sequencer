# Unified array Footage materialization

List checkpoint Footage reads copy large visible arrays with a JavaScript loop.
Snapshot export already coalesces adjacent binding spans and concatenates their
array slices in bounded argument batches. Test using that same copy path for
ordinary reads, deleting the separate multi-span Frame-copy loop and sequence
flag. Preserve the one-span slice and dense explicit-undefined fallback, and
the one-Frame-per-span fast path used by small tuples.

No native, protocol, owner state, attachment, validation or compiler-flag change.
Native SIMD/ILP/MLP are unchanged; this removes repeated JS element-copy work in
favor of the existing engine array-copy kernel. Do not claim engine vectorization.
Check sparse/missing/truncated content, scalar nested arrays and snapshot isolation.
All public results still need independent arrays. Existing 16,384 argument bounds
remain; the rejected argument-list-clone bypass is not repeated.

Pending. Use the unchanged fresh full baseline and matched suite measurements.

Decision: rejected on public correctness before timing. Native Wasm is exact,
published minified bundles shrink 76 B and min+gzip 35/37 B. All 614 tests and
342 compatibility checks pass; all 45 complete wire-case digests match.
However, a valid input array with `Symbol.isConcatSpreadable = false` makes the
new ordinary Footage reader return `[3, 4, [1, 2]]` instead of `[3, 4, 1, 2]`.
The recorded public operation sequence proves this independently of timing.
Guard-restored the original reader and rebuilt TS; no runtime change retained.

Native coalescing was reviewed without modification: the equivalent December 7
experiment already found only 11–15% fewer spans, unchanged retained capacity and
larger Wasm/gzip. Do not repeat that exact implementation. An unmodified source
snapshot was prepared but no native candidate was built. A public Footage test
now protects the Array-spreadability counterexample. Fresh original lifecycle
CPU profiles are the next target-selection evidence, not acceptance timings.
