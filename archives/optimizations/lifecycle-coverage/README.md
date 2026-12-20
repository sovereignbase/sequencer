# Lifecycle coverage and traversal cost

## Measurement baseline

The ordered lifecycle previously timed only remote replacements, labelled
`apply.random`. It omitted middle and repeated-index local calls. Map measured
remote insertion only while growing and remote removal only while shrinking.
Stable-mode throughput omitted fresh remote insertion.

List and Text now time fresh remote insertion, removal and replacement on every
step, in both phases. Local remove/insert pairs rotate through head, middle,
random, repeated index and tail. Reads and replacements sample all five each
step. Repeated indices are set at recreation and clamped during shrinkage.
Map restores an existing key through local and remote remove/insert pairs in
both phases. Tuple, Map and Value throughput include fresh `apply.insert`.
Actor registration, acknowledgement exchange and checkpoint recreation remain
enabled. Predicates, attachments and batchFor remain disabled.

These are different histories from the earlier benchmarks. Earlier README rates
are context, not a before/after comparison. Optimization comparisons use the
expanded benchmark on both sides, with the same default three runs and seeds.
Raw source and results are retained under
`temp/optimizations/lifecycle-coverage-2026-12-20`.

Small public-API smoke runs pass for List, Text, Map, Tuple and Value. An additional
List/Text check verifies that every lifecycle operation is sampled in both
directions and that each history ends empty. Type checking passes.

Full baseline command: `npm run bench:all`. No runtime optimization has yet been
accepted. The 100,000 ops/s target is evaluated per row, not through an aggregate.

## First target: tail replacement

The expanded three-run List lifecycle has five editing rows below 100,000 ops/s:
scale-down `replace.tail` at 15k, 10k, 5k, 1k and zero. Their median rates range
from 60,050 to 79,741 ops/s. The other 271 editing rows exceed that target in this
run; this does not establish the remaining modes' results.

An earlier canonical-ancestry bound cut tail replacement parent lookups by
99.94%, but was rejected for mixed timing and artifact results. That version
looked up every requested root's canonical identity. Its diagnostics also found
that every measured replacement root was already canonical.

The existing `offset` flag proves when a node is an original root. Use its arena
index directly in that case; only fragments need a containment lookup. Then
stop canonical ancestry at or below that index, since canonical parents are
allocated before their children and canonical arena slots are never reused.
Partially consumed canonical masks may have `offset` set; the lookup still
returns their original root. No owner state or ordering rule changes.

This differs from the rejected unconditional hash lookup and scoped noinline
probe variants. Verify the fresh profile first, test original and fragmented
roots, inspect final Wasm for the guarded lookup and shortened parent chain,
and compare all suites before accepting it. No SIMD, ILP or MLP improvement is
claimed: this removes dependent work.

Fresh API-scoped profile: 665 tail-replacement samples, 414.98 sampled ms;
`subtree_end` contributes 30.03% of self time. The profiler-only benchmark copy
adds a named `replaceTail` frame around that call. Acceptance measurements use
the unchanged expanded benchmark, without that wrapper or a profiler.

The first direct-lookup implementation grows Wasm 128 B and minified ESM 180 B;
it is not retained. Sharing only this file's hash probes in a noinline helper
reduces Wasm 115,258 → 115,127 B. Tsdown minified ESM/CJS shrink 169 B;
default-gzip sizes shrink 27/30 B. ESM minified Brotli grows 4 B; CJS shrinks 37 B.
That countermetric remains explicit, not a claim that every artifact shrinks.

Final production Wasm, disassembled with the emsdk `wasm-dis.exe`:
`subtree_end` changes from 977 to 741 WAT lines, with static i32 loads 54 → 44
and an unsigned canonical-index bound. The shared probe is 119 lines and has
four static loads. No vector operations occur in either version of this walk.
These are static inspection counts, not dynamic instruction counts.

The private candidate passes all 615 Vitest tests and 342 compatibility checks
with no skips. Its complete 15-suite, default-three-run comparison covers 2,482
timing rows: 1,047 improve >5%, 554 worsen >5%, and 115 worsen in all three runs.
Fixed lifecycle library-memory estimates do not increase. List scale-down tail
replacement improves from 60–80k to 193–197k ops/s; Text improves similarly.

**Decision: reject the scoped-probe version.** Five additional alternating Tuple
pairs use equal native Session streams, original RNG work and one full internal
run per side. `create.sequence` at capacity 4 is slower in all five pairs:
median +11.05%, paired median +11.15%, before/after IQR 549/184 ns.
`create.empty` at capacity 8 is also slower in all five: median +24.61%, paired
median +18.51%, IQR 427/1,392 ns. The large tail benefit does not erase these
constructor regressions. All raw full-suite and confirmation observations remain.

## Single-loop refinement

Next, keep the same guarded canonical-root lookup but carry the current node
through one do/while parent-lookup loop. Remove the new helper and combine its
initial and repeated probes at one source location. This differs from the earlier
unconditional-root probe-loop experiment: original roots skip their own hash
lookup. Inspect whether final Wasm actually shares that kernel and preserves
the other function indices. Repeat correctness, artifact and complete timing
guards before any acceptance. The main runtime remains unchanged.

Single-loop artifact gate: Wasm 115,258 → 115,208 B; minified ESM/CJS -63 B,
default gzip -24/-28 B, Brotli -18/-25 B. Raw bundles and the generated module
also shrink. Binary inspection finds the same 136 native function bodies,
with only `subtree_end` changing (1,205 → 1,155 B). Every other function body
and every non-code section is byte-identical. No helper, function-index shift,
new type, import, export, owner state or data-format change remains.

The single-loop binary passes its own full Vitest and compatibility runs.
Five matched Tuple pairs check the scoped version's constructor failure before
the next full timing guard. No runtime optimization has yet been accepted.

## Throughput calibration

The single-loop five-pair Tuple check flags capacity-2 insertion (+25.65%
median, +34.16% paired median, adverse in 5/5). It is not accepted. An additional
five-pair **identical-code** control finds 33 apparent losses >5% and 29 gains

> 5% among 96 rows. Even unchanged capacity-8 `sequence` is adverse in all five
> pairs (+37.87% median, +35.57% paired median). These controls do not establish
> that a candidate is safe; they show that the short-burst procedure cannot by
> itself attribute these small-mode differences to changed runtime code.

Inspection finds 4,096 indices, values and parameter objects prepared before
bursts containing only one or two removals. The stable harness now sizes inputs
to the actual call count and allocates values/parameters only for methods using
them. Public call order, parameters and per-burst call limits are unchanged.
Warmup now accumulates 25 ms of actual API time with the same burst configuration;
measurement defaults to 100 ms rather than 10 ms. JSON and generated Markdown
retain both durations. This is a measurement correction, **not a runtime speedup**.

A fresh 15-suite, default-three-run baseline on the original runtime completed
at 16:43 UTC. The README and root reports use this baseline. Earlier timing
comparisons must not be used to accept a runtime change against the corrected
procedure. Earlier raw reports and frozen sources remain intact.

## Corrected full-suite decision

The single-loop variant's complete comparison finished at 17:18 UTC. Of 2,482
timing rows, 895 improve by more than 5% and 510 worsen by more than 5%. Fixed
lifecycle library-memory estimates, Cues lengths and MessagePack sizes are
unchanged. List editing exceeds 100k ops/s, including roughly 195–199k tail
replacements during shrinkage. Six List editing rows nevertheless worsen in all
three runs: apply.insert at 1k/5k (+7.16%/+7.30%), insert.middle at 10k (+6.58%),
insert.sameIndex at 10k/15k (+6.84%/+10.00%) and remove.middle at 10k (+9.69%).

Ten additional matched Tuple pairs do not show any row worsening in all ten
pairs; frame.head at capacity 8 worsens in nine (+5.37% pooled median). The
corrected identical-code control still shows apparent >5% losses, including six
rows adverse in all five pairs. These controls demonstrate remaining variance;
they do not establish that the candidate has no regressions.

**Decision: do not retain the single-loop variant at this checkpoint.** The
tail-replacement improvement is substantial, but the adverse editing rows are
unresolved. No runtime source or generated Wasm was copied into the main tree.

## Sibling-guard refinement

The original same-anchor comparison can reject siblings without a hash lookup.
Restoring it may avoid the middle-insertion losses while retaining the bounded
ancestry walk. Three isolated builds test that hypothesis:

| Guard and walk                                | Wasm change | ESM/CJS minified change | ESM/CJS gzip change |
| --------------------------------------------- | ----------: | ----------------------: | ------------------: |
| Original two-word comparison, do/while        |       −11 B |               −15/−15 B |             +6/+7 B |
| Existing 64-bit identity comparison, do/while |       −16 B |               −20/−20 B |           +20/+25 B |
| Original comparison, preconditioned while     |        −9 B |               −13/−13 B |           +18/+18 B |

The preconditioned version passes all 615 Vitest tests and 342 compatibility
checks, with no skips. It has not undergone the targeted or full timing guard.
The user ended this round and explicitly requested no further full-suite run.
**Decision: leave all three refinements isolated and unaccepted.** They establish
neither regression-free performance nor a compressed-size improvement.

Raw builds, profiles, complete reports, matched comparisons and frozen sources
remain under `temp/optimizations/lifecycle-coverage-2026-12-20/`. The public
runtime remains the original baseline. The accepted changes concern lifecycle
measurement coverage and throughput calibration, not runtime speed.

## Report presentation

Reports now scale bytes, seconds and throughput using decimal SI prefixes and
up to three significant figures. Markdown and README blocks were regenerated
from existing JSON, preserving recorded timestamps and CI links. All raw JSON
hashes were checked unchanged. No benchmark was rerun for this presentation
change. Boundary checks cover zero, absent values, byte-unit transitions,
rounding across a unit boundary, nanoseconds through seconds, and CI/local
source lines.

## Deferred hypothesis

Earlier List CPU profiles attribute 17–24% of insertion/removal and 40–43% of
frame-read samples to `Traversal::find`. Recheck that attribution on the expanded
workload before changing runtime code. A possible minimal experiment is to build
directory blocks half-full, using the existing reserved directory capacity and
unchanged split threshold. This could shorten initial dependent walks and avoid
immediate splits after hydration, at the cost of more directory rows written
during construction. No memory, timing or size benefit is assumed.

SIMD cannot directly parallelize the dependent Strip links. Shorter walks remove
dependent loads; they do not establish new ILP or MLP. Directory construction
retains its existing contiguous stores. Inspect final linked Wasm and actual
allocator and bundle sizes before accepting any native change. No competitor
ranking is inferred from this local suite.
