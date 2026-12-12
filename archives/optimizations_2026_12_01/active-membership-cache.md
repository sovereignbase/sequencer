# Active membership cache — hypothesis

The accepted FrontierTable keeps an Actor cache, a validity boolean and the
active Actor count. The boolean occupies four bytes after native alignment.
Every nonempty table can instead retain one cached active Actor. First
observation already knows the active count. Retiring the cached Actor must
select another active Actor from the admission list, or leave count zero.
Actor zero and every uint32 Actor remain valid; no reserved identifier or
new sentinel is introduced.

Test deletion of the boolean while retaining the existing membership hash,
unordered Session claims, admission order and report semantics. This differs
from the rejected contiguous/ordinal ACK implementations: no claim/index
representation changes, and no cached ordinal or invalid-index sentinel.
Only retirement may need an additional active-membership scan. Measure this
cost too; it cannot be described as a universal speedup.

The target is lower per-owner allocation, including empty and tuple owners.
Check actual one-owner allocator deltas both cold and after warmup, not merely
requested struct sizes. Before editing, retain parent memory and constructor
measurements. The accepted complete seven-suite guards and latest official
checkpoint are the unchanged-build baseline. A retained version still needs
all tests, convergence/ACK edge checks, linked Wasm inspection, artifact sizes
and a complete fresh matched seven-suite candidate guard.

No vectorizable work is introduced or removed in observation. The intended
gain removes a store and retained state, not SIMD, ILP or MLP. A retirement
scan remains dependent on hash probes; do not claim independent memory
streams. Verify existing generated vector copies and all unexpected native
changes after the object layout shrinks. Reject if actual owner allocation
does not improve, if semantics differ, or if the full workload cost is not
justified by measured savings.

Sources: `src/c++/components/FrontierTable/class.hpp` and its owning
`src/c++/class.hpp`. Related rejected work:
[contiguous acknowledgements](../optimizations_2026_11_29/encoding/contiguous-acknowledgements.md).
Raw evidence belongs under `temp/encoding_2026_11_29/active-membership-*`.

## Active-Actor replacement: reject

The first version passes 503 tests, typecheck, 211,938 differential/stress
assertions and 152 available compatibility checks. All 48 matched cold/warm
owner observations save 8 native allocation bytes. Observation loses one
static store; existing vector occurrences remain unchanged. Raw Wasm grows
85 B, minified ESM/CommonJS grow 58 B, gzip grows 9/6 B and Brotli changes
+15/−2 B. Six balanced constructor triples remain mixed; no speedup is claimed.

Six balanced direct-public retirement triples expose the required extra scan.
With 64 admitted Actors but only the last two still active, retiring the
cached last Actor costs 161.90 → 353.64 ns (+118.43%; +102.12% against the
identical-code control). With 256 admitted Actors it costs 177.44 → 832.51 ns
(+369.19%; +323.51%). Both lose all six pairs against both controls. Setup,
hydration, prior retirements, destruction and verification are outside the
timed call. Complete/admitted and other-Actor cases remain in the raw reports.
Reject this scan-based replacement before running the complete candidate guard.

## Packed existing state — hypothesis

Restore the exact original observation and retirement logic. Instead pack the
existing validity flag and active count into one Word, using one and 31 bits.
The wasm32 admission vector stores one four-byte identifier per Actor and
cannot contain 2^31 Actors in its address space; all uint32 Actor identifiers,
including zero, remain fully represented. This bounds a count, not identifiers.

This version adds no scan, lookup, sentinel or new state. It may add shifts or
bitwise operations around count/flag accesses, so inspect the actual linked
instructions and repeat observation/retirement and complete benchmarks. The
expected allocator benefit is the same 8 bytes per owner. It remains an
unaccepted experiment until those checks pass. No SIMD/ILP/MLP gain is claimed.

## Packed state: reject after complete verification

The packed version passes 503 tests, typecheck and all 211,938 differential,
long-history and ACK edge assertions. Compatibility passes 152 checks; local
Firefox remains unavailable. All 48 matched cold/warm one-owner measurements
save 8 native allocation bytes. Raw Wasm decreases 131,311 → 131,227 B;
minified ESM/CommonJS decrease 175 B each. ESM gzip is 64,770 → 64,740 B,
CommonJS gzip 65,124 → 65,093 B; Brotli changes +35/−8 B.

Only existing state is packed. Observation has seven additional WAT lines,
unchanged 116 static loads and 65 stores, and the original six vector
occurrences. Dispatch adds six lines and one load, retaining 407 stores and
150 vector occurrences. No native function or parallel memory stream is added.

Six balanced original seven-suite triples retain all 799 timing and 334 space
rows. Eighty-five space rows decrease; none increases. Lifecycle tail insertion
changes −6.97%/−7.11% against parent/control; values −7.56%/−24.90%. Most other
whole-lifecycle differences are small or mixed. This does not establish a
general performance improvement. The complete guard flags eight-field tuple
replace-apply at +7.57%/+7.80%, every pair slower against both controls.

Six fresh original throughput/tuple/text triples investigate that signal and
the other at-least-five-pair signals. The tuple target changes to +4.16%/+1.49%
with four/three slower pairs. Small-document apply/remove signals do not repeat
at their earlier magnitude. New empty-constructor/values signals appear in the
repeat where the first guard was mixed or faster; all results remain retained.
Million-Frame string middle replacement remains +5.14%/+5.06% in the complete
guard and +4.44%/+6.56% in the independent repeat, five/five and five/six pairs
slower. Parent paired medians are +2.94% and +9.58%, paired IQRs 8.00 and 12.31
percentage points. Direct retirement has mixed approximately 20–25 ns increases
in some roughly 180 ns cases, without the rejected scan's severe growth.

The memory and gzip savings are real, but a sufficiently reliable performance
equivalence result is not established. Reject the packed version too, restore
the original count, Actor cache and boolean, and preserve the last accepted
README checkpoint. No retired-Actor scan or packed bitfield remains in source.

Evidence: all `active-membership-*` and `packed-membership-*` files under
`temp/encoding_2026_11_29`, including both complete controls, every child report,
independent repeat triage, allocator observations, retirement/constructor
measurements, tests, linked Wasm and artifact sizes. Rebuild restoration is
recorded in `packed-membership-restored-build.log`.
