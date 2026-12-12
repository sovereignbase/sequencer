# Memory and word size

Priority: reduce retained memory and document/update metadata without degrading
performance or growing the bundle. Footage is outside this compression work.
The preceding count/flag packing experiments were rejected and restored; their
full measurements remain in the December 1 archive.

## Independent positive and reducing predictions — hypothesis

Exact byte accounting of the original 6,000-edit public words fixtures gives
21/25/44,751/33,042 metadata bytes for append/prepend/random/concurrent histories.
Random history spends 16,548 bytes on insertion-start deltas and 9,562 bytes on
Session tokens. Concurrent history spends 13,523 and 5,112 bytes respectively.
The fixtures retain the original registered Actors and acknowledgement rules.

The snapshot codec predicts from one preceding coordinate, although positive
and reducing Sessions have independent logical clocks. A sign-specific previous
Session/start/size can avoid evicting each other's predictor. Anchor starts can
refer to either of those already decoded clocks. No coordinates, operation
order, membership, claims or Footage change.

A diagnostic size model first reproduces every byte count of the existing
writer. The proposed predictions estimate 21/25/37,656/28,814 bytes: no linear
growth, −15.85% random and −12.80% concurrent metadata. These are size estimates,
not native output, runtime or bundle claims. Raw accounting and the model are
`word-space-current-*`, `word-space-sign-validated-*` and
`audit-word-space.mjs` under `temp/encoding_2026_11_29`.

Test a version-four byte snapshot while retaining version-one and version-three
reading. Standalone records remain unchanged. Grouped removals contain only
negative coordinates, so their writer predictions remain equivalent; batch
coordinates already have independent author clocks and keep their format.
The same dictionary writer can therefore change without another codec copy.

The extra predictor occupies temporary codec state, not per-owner history.
Measure stack/artifact and actual owner/global allocations; do not claim a
memory saving merely from fewer encoded bytes. Existing variable-length byte
operations are not a new SIMD kernel. Removing Session dictionary probes and
unnecessary deltas is the proposed work reduction. Two predictor chains do not
by themselves establish ILP/MLP gains. Inspect final linked Wasm and preserve
useful vector copies.

Baseline: `deferred-endpoints-guarded`, identical production Release build,
Node 24.16.0 and unchanged original benchmark fixtures. Fresh six-triple complete
parent/control runs are retained in `packed-membership-full-*`; targeted and
complete candidate comparisons must use the same commands and inputs. Require
all correctness/convergence checks, explicit legacy mixed-sign hydration,
complete seven-suite comparison and actual artifact/size measurements before
acceptance. Every accepted change immediately runs the official default-three
benchmark suites to regenerate the root README.

## First native output and smaller variant

The first native implementation exactly matches all four size estimates and
preserves numeric snapshots and standalone Gossip. It passes 504 Vitest tests
and 212,160 canonical/legacy/convergence stress comparisons. Snapshot comparison
normalizes only the version-dependent byte representation; every decoded
coordinate, ACK, Footage value and attachment remains compared. Retained output
still has exact byte-stability checks. Additional legacy-load checks use separate
paired runtime instances so their fresh Session clocks cannot disturb the main
comparison. Temporary accounting-helper errors are retained separately; they
are not runtime failures or acceptance measurements.

The first codec grows ESM gzip by 334 B. Equal-layout reader state removes a
duplicate multi-byte reader; outlining the repeated-coordinate body reduces
that to +71 B, but it still grows the minified artifact. Moving decoder state
after the I/O fields instead increases output and is excluded. No timing
acceptance or official README update has been made for these prototypes.

A smaller alternative predicts only each sign's author Session and preserves
the existing start/anchor predictions and complete repeated-coordinate path.
It adds two temporary Session words instead of two complete clocks. The same
validated model estimates 40,473 random and 30,792 concurrent metadata bytes
(−9.56%/−6.81%), with unchanged linear sizes. Test this smaller implementation
before considering a larger codec. The no-bundle-growth condition still applies.

## Shared Session writing and complete guard

Sharing Session emission in a separate native function makes the full two-clock
codec smaller than the parent: Wasm −631 B, minified ESM/CommonJS −670 B,
gzip −188/−189 B and Brotli −146/−171 B. This version is `sign-clock-session`.
It passes 504 tests, typecheck, 152 available compatibility checks and all
212,160 canonical/legacy/convergence comparisons. Local Firefox is unavailable.
All 48 small-fixture cold/warm native owner observations match the parent.

Six balanced original three-run words triples confirm random/concurrent raw
document reductions 50,769 → 43,674 and 39,877 → 35,649 B. Document gzip changes
36,224 → 32,324 and 28,830 → 25,168 B. Append/prepend and all update sizes are
unchanged. Random encoding changes −8.04%/−7.70% against parent/control. Some
other timings are mixed; concurrent receive initially has +9.64%/+10.31%,
five slower pairs against each control and paired IQR 19.01 percentage points.
No timing row is over 5% slower in all six pairs against both controls at the
process-median or separate internal-run level.

Extended diagnostic receive profiles retain 656/651 samples over one-second
original-API windows. Session writing has no self or inclusive samples; apply,
position lookup, traversal and MessagePack dominate. These profiles do not
establish a Session-writing cause or a benchmark speedup. They are separate
from acceptance timings.

The complete original seven-suite six-triple guard retains all 799 timing and
334 space rows. Receive changes −0.90%/+3.72%, four slower pairs per control;
its initial magnitude does not repeat. Three different rows are over 5% slower
in all six pairs against both controls: 20k tail replacement +8.52%/+9.30%,
25k random value +14.43%/+8.64%, and million-Frame array values +11.74%/+6.55%.
The complete at-least-five-pair triage remains available, including positive
prepend construction. Ordinary native value/edit/position function bodies are
unchanged after symbol normalization; this does not explain the timing signals
or prove equivalence. This version is not accepted.

## Positive-only compatibility refinement

The first guard also finds three exact +1 B attachment snapshot gzip changes,
caused by applying the new header even when its second clock is unused. Keep
version three whenever no reducing coordinate was emitted. All positive-only
predictions match the old stream, including Session zero. Mixed or reducing
history keeps version four. This uses the existing nonzero reducing magnitude;
it adds no state or history scan. Batch finalization retains its original path.
The repeated-positive fixture again requires version three, and the explicit
legacy mixed-sign fixture requires a new version-four export and future replay.

`sign-clock-adaptive` passes the same 504 tests and 212,160 stress comparisons.
Wasm is 130,711 B (parent 131,311), minified ESM/CommonJS 186,796/189,780 B
(−632 each), gzip 64,595/64,950 B (−175/−174), Brotli 53,947/54,235 B
(−103/−140). Its own full matched performance and size guard is still required.

Forty-eight additional isolated native measurements load original 6,000-edit
snapshots into one fresh runtime each, with zero or 64 constructor warmups and
three repetitions. Cold owner-plus-first-call allocations change:

| History    | Parent bytes | Candidate bytes | Difference |
| ---------- | -----------: | --------------: | ---------: |
| Append     |          560 |             560 |          0 |
| Prepend    |      927,424 |         927,424 |          0 |
| Random     |    1,564,408 |       1,557,312 |     −7,096 |
| Concurrent |    1,275,528 |       1,271,296 |     −4,232 |

Warmed deltas and released owner bytes match exactly in every case. The saving
is retained metadata/first-call buffer space, not smaller persistent Strip or
Projection fields. Caller snapshot bytes and JS process memory are excluded.
Verification runs after the live measurement; residual counters include its
buffers. No RSS or JS-heap improvement is inferred from native counters.

Evidence: all `sign-clock-*`, `session-predictor-*`,
`canonical-byte-snapshot.mjs`, `prepare-sign-clock-checks.mjs` and
`snapshot-native-memory.mjs` files under `temp/encoding_2026_11_29`. All
implementation variants, complete guards, mixed results and raw samples remain
separate. No prototype has yet replaced the official README checkpoint.

## Adaptive guard and repeated-coordinate work

The adaptive version completes its own six-triple seven-suite guard: 799 timing
and 334 space rows, six reductions and no size/memory increase. No timing row is
over 5% slower in every pair against both controls. The earlier three all-pair
signals change substantially: 20k tail replacement −7.29%/+2.04%, 25k random
value +1.21%/−5.46%, and million-Frame array values +3.37%/−2.63%. Receive is
−0.28%/+2.51%. All mixed results and eight at-least-five-pair signals remain
in `sign-clock-adaptive-full-triage.json`; this is not a zero-regression claim.
Positive prepend construction remains +5.92%/+6.83%, with four/six slower pairs.

The outlined repeated-coordinate return introduces a call and a 24-byte
coordinate result for every expanded row. Resolve the run's clock and anchor
mode once instead. A flag word records validity, whether the anchor advances,
and the selected predictor. Fixed anchors retain their absolute start. The
positive predictor must still win when both clocks name one Session. Inline
the resulting smaller repeated-row path; no encoded byte changes.

`sign-clock-cached-repeat` passes 507 tests and 234,189 comparisons, including
exact current-format bytes and independent legacy/canonical checks. Three new
public-API cases use Session 7, 0x80000000 and 0xffffffff for both predictions,
then verify canonical anchors after repeated reducing records, hydration and a
future insertion. Registered offline membership keeps that history valid.

Six balanced original three-run words triples compare parent, preceding decoder
and this decoder. Prepend creation is 583,387 → 569,224 ns (−2.43% versus parent,
−3.58% versus the preceding decoder); paired signs remain mixed. Prepend load
is −2.31%/−0.95%. Random/concurrent export is −7.96%/−5.77% against the parent,
with five faster pairs each. New one-cohort small append constructor/load
signals remain in the full target triage. Neither process-median nor separate
run-ordinal comparisons has an all-six >5% loss against both implementations.
These are targeted results, not complete-suite acceptance.

The byte-flag variant has Wasm −360 B, minified bundles −331 B, gzip −4 B,
but Brotli +13/+24 B. A final storage refinement uses the existing aligned flag
slot as a Word. Independent wasm32 static assertions verify both byte/Word
versions and both dictionary template forms are exactly 100 B. No memory field
is added. The emitted code removes several constructor stores; one caller also
gains four static loads, so no universal instruction reduction is inferred.

`sign-clock-word-flags` has Wasm 130,893 B (−418), ESM/CommonJS minified
187,002/189,986 B (−426 each), gzip 64,721/65,078 B (−49/−46), and Brotli
54,003/54,290 B (−47/−85). Every measured code artifact is smaller than the
accepted parent. Its correctness, targeted performance and complete guard are
still under evaluation. Evidence includes `repeat-byte-layout.cpp`,
`repeat-word-layout.cpp`, their compile logs, and every
`sign-clock-cached-repeat-*` / `sign-clock-word-flags-*` file.

## Aligned run flags: full guard and next memory hypothesis

The exact Word-flag build passes 507 tests and 211,938 additional exact public
snapshot/Gossip, replay, directory and acknowledgement comparisons. Compatibility
passes 152 checks; the existing unavailable local Firefox executable is the
only failure. Six balanced original three-run words triples improve random and
concurrent export by 8.52% and 7.56% against the accepted parent. Prepend create
is +0.78%, but small append create is +7.13% with five slower pairs.

Its complete six-triple seven-suite guard contains 799 timing and 334 space
rows, six space reductions and no increase. No >5% loss occurs in every pair
against both parent controls, but eleven five-pair signals remain. These include
scale-up random removal +9.44%/+9.64%, small binary snapshot load
+19.51%/+22.38%, and individual causal-word decode +9.18%/+18.28%.
Full distributions, including every adverse observation, are retained in
`sign-clock-word-flags-full-*`; no acceptance or official README rerun yet.

The decoder currently caches an entire 24-byte Coordinates value for a repeated
run, although its Session and start already exist in the selected predictor.
Keep only invariant anchor Session, anchor diff and signed diff; reconstruct
Session and start from that predictor. This removes twelve bytes of temporary
reader state without changing the wire format or any persistent owner fields.
The falsifiable expectation is less constructor initialization/copying and
smaller reader stack frames, with unchanged bytes and convergence. Inspect final
Wasm for actual store and vector effects; narrower scalar state alone proves
neither SIMD, ILP nor MLP gains. Target small hydration and repeat expansion,
then run the complete guard before any acceptance.

`sign-clock-run-state` verifies both reader template forms shrink 100 → 88 B.
It passes the same 507 tests and 211,938 exact comparisons, with only the
unavailable Firefox compatibility check failing. The reduced coordinate cache
disrupts some vector stores: the reader's coordinate function retains 47 loads
and 44 stores, but vector operations fall 11 → 6. Wasm is 130,940 B; minified
ESM is 186,952 B, but gzip is 64,792 B (+22 B versus the accepted parent).
That artifact fails the no-growth condition before performance acceptance.

The next minimal refinement leaves the five cached run fields uninitialized:
their values are written by every literal coordinate before a valid run may
read them. The separately initialized validity flag still rejects a leading
run marker. This directly deletes unnecessary constructor zeroing rather than
assuming fewer state bytes automatically means less generated work. It has no
wire-format or owner-layout effect. Test and inspect this exact variant again.

Both reduced-state probes are rejected on the artifact constraint. Removing
the default initialization produces 131,515 B of Wasm, already 204 B larger
than the accepted parent; the smaller state did not yield smaller emitted code.
Restore the exact `sign-clock-word-flags` reader and verify the generated glue
against its frozen hash. Neither probe reaches performance acceptance. Resolve
the existing full-guard timing signals on that unchanged candidate with fresh
balanced original three-run suites before proceeding to owner-memory changes.

## Signed-clock packing: rejected after original three-run guard

Six fresh balanced triples use the unmodified benchmark CLI with three original
runs for lifecycle, throughput, text, words, batch and attachments. Process
medians and all three separate run ordinals are retained. The append snapshot
constructor now loses 12.70%/12.47% in all six pairs against both identical-code
parent controls. Throughput remove.head at 100 Strips loses 11.40%/12.95%, and
10k value.middle loses 7.71%/8.25%, likewise all six pairs against both controls.
Attachment ranges/100 replacement in run ordinal two loses 18.24%/32.99%, all
six pairs. Other mixed results remain in the full triage; they are not discarded.

The 44 lifecycle aggregates have no all-six >5% loss in this fresh cohort, and
several earlier signals do not repeat. This does not erase the new reproducible
losses. The candidate is rejected under the no-performance-regression condition,
despite its 12.8–15.9% smaller document words. Restore all signed-clock production,
test and component-documentation changes from the pre-experiment copies and
verify the accepted parent glue hash. No memory/data optimization has yet been
accepted during this round, and the last accepted benchmark blocks remain valid.
Evidence: all `sign-clock-word-flags-defaults-*` files, including original logs,
process-median distributions, per-ordinal distributions and both control diffs.

## Derive all arena lanes — memory hypothesis

The accepted arena retains nine pointers into one allocation: identity plus
eight SoA lanes. Their offsets depend only on capacity. Removing just identity
was previously rejected for repeatable tail-replacement cost; that experiment
kept the other eight pointer loads. This materially different probe derives
every column from the common allocation and capacity, letting shared address
calculation replace several distinct field loads. It removes 36 requested
wasm32 owner bytes without changing any slot, coordinate, wire format or index.

Expected benefit: smaller empty and populated owners; fewer stores during arena
growth. Risk: repeated address arithmetic or alias-driven reloads in traversal
and editing. Inspect the final Wasm for actual loads, stores and retained SIMD;
no ILP/MLP gain is inferred from getter syntax. Confirm one-owner allocation
deltas, then compare targeted editing/traversal and the complete seven suites.
Reject on bundle growth or reproducible slowdown. The exact accepted parent was
restored first: glue SHA256
`2440ab374b6b5378ff2531969ae2897ded62a525ec0821ec7efa7206c91ee990`.

`derived-arena` confirms Strips 48 → 12 B and Projection 192 → 156 B with
wasm32 static assertions. All 24 candidate observations (48 matched samples)
save exactly 40 allocator bytes for empty, tuple, text and fragmented owners,
both cold and after 64 warmups. It fails the artifact condition: Wasm
131,311 → 133,580 B; minified ESM 187,428 → 190,076 B; ESM gzip
64,770 → 65,689 B. No performance acceptance follows this failure.

Final Wasm shows reserve loads 4 → 3 and stores 24 → 17, with six vector
operations retained. Anchor loads fall 167 → 164 but its WAT grows 2,291 → 2,619
lines; subtree loads fall 54 → 51 while WAT grows 978 → 1,078. Extra address
arithmetic outweighs the reduced field loads in code size. One small refinement
retains a single common word-column pointer, avoiding the repeated identity-width
offset calculation. It gives back four requested owner bytes and must still
satisfy the no-growth condition before timing work.

Retaining one shared word-column pointer (`derived-arena-base`) reduces the
growth but still fails: Wasm 132,724 B, ESM minified 189,139 B, gzip 65,493 B,
and Brotli 54,547 B. Both lane-derivation probes are rejected before timing
acceptance; restore the twenty exact source files from `derived-arena-before.json`.
The 40-byte owner saving is real, but does not meet the bundle constraint.

## Contiguous acknowledgement claims — memory hypothesis

Every removal Session owns an unordered map of Actor/frontier pairs. A node
allocation per claim and a separate bucket allocation are unnecessary for this
integer-only mapping. Replace that container with contiguous open addressing,
retaining full uint32 Actors and frontiers, including zero and later lower
reports. Actor zero is represented separately so zero-key slots can mark unused
storage without reserving any valid user coordinate. Backward-shift deletion
preserves probe reachability after Actor retirement; no historical-mask semantics
change. Export still follows the existing Actor/Session admission order.

The expected effects are fewer allocator blocks and fewer bytes per retained
claim, contiguous equality scans instead of linked nodes, and removal of the
now-unused unordered-map template code. Risks are collision-heavy lookup and
retirement, especially sparse/high-bit Actor IDs and zero frontiers. Verify
allocation deltas and exact bytes/replay under the existing ACK differential
checks, inspect final Wasm for actual scanning/load changes, and compare the
full suite before acceptance. No SIMD/ILP/MLP speedup is assumed from contiguity.

Prior work reviewed: `../optimizations_2026_11_29/encoding/contiguous-acknowledgements.md`.
Sorted Actor vectors and admission-ordinal vectors saved substantial memory but
were rejected after mixed full guards and repeatable read/duplicate-removal
losses. This probe retains constant-time hashed lookup instead of repeating
either sorted-vector design or its membership/cache changes. The earlier profile
identified acknowledgement observation in roughly 10% of sampled active API
self time. Its isolated one-owner fixtures and full-uint32 ACK checks remain
available for fresh parent/candidate comparisons.

`flat-claims` initially reduces raw Wasm 131,311 → 131,008 B, ESM minified
187,428 → 186,997 B, gzip 64,770 → 64,658 B, and Brotli
54,050 → 54,006 B. CommonJS gzip is 65,006 B (−118 B); every measured
artifact is smaller. All 211,938 exact public snapshot/Gossip, replay, directory
and acknowledgement edge comparisons pass. Existing public retirement tests
already cover shuffled 128-Actor deletion, Actor zero, full uint32 IDs, later
lower reports and hydration; no implementation-mirroring test is added.

Final observation code falls 2,253 → 1,543 WAT lines, loads 116 → 79 and
stores 65 → 50, retaining six vector operations. Destruction and creation grow
instead; their cost must be measured, not hidden behind the observation win.
Only five named native function bodies change after call-symbol normalization.
There is no new SIMD/ILP/MLP claim. Fresh isolated peak and post-retirement native
memory measurements precede timing acceptance, including sparse/high-bit ACK
correctness checks and one live Projection at a time.

Three matched one-owner memory pairs measure native deltas of
928 → 792 B, 1,144 → 936 B, 2,688 → 1,840 B,
17,528 → 10,344 B and 68,656 → 39,528 B for 1/2/8/64/256 reporting
Actors across eight retained Sessions (14.66–42.43% less). Every byte IQR is zero.
The post-retirement check exposes a real capacity regression: after retaining
one reporting Actor, the 256-Actor fixture uses 39,536 B versus 19,624 B.
Do not accept that peak-sized retained table. Release an empty table and rehash
at one-eighth occupancy into a quarter-sized table, with a wide growth/shrink
hysteresis; then repeat exact retirement, memory and timing checks. This adds
no fields and does not change claims or compaction rules.

`flat-claims-trim` retains the peak allocation reductions and corrects retained
capacity after retirement. Its first artifact is still not acceptable:
ESM gzip 64,789 B (+19), Brotli 54,100 B (+50), and raw Wasm
131,313 B (+2). Native inspection shows no separate rehash function: allocation
and redistribution are inlined into both admission and retirement callers.
Outline only that infrequent capacity-change operation to share the code; normal
existing-key lookup remains inline. Measure the exact outlined artifact and the
amortized admission/retirement cost before deciding whether the memory saving
can satisfy all constraints.

`flat-claims-outlined` emits a shared 194-line rehash function. It has Wasm
131,188 B (−123), ESM minified 187,229 B (−199), ESM gzip
64,769 B (−1), ESM Brotli 54,027 B (−23), CommonJS minified
190,213 B (−199), gzip 65,117 B (−7) and Brotli 54,314 B (−61).
All code artifacts are smaller, though the gzip margin is tiny. Recheck exact
owner allocations and all retirement cases on this build, not only the preceding
inlined variant. Original numeric/binary document and update bytes remain exact.
Full performance acceptance is pending.

This exact build passes 503 tests and 211,938 exact public comparisons;
compatibility passes 152 checks with only the unchanged missing Firefox binary.
Fresh three-pair native observations reproduce every peak and post-retirement
saving above with zero byte IQR. Forty-eight additional plain-owner observations
(empty, tuple, text, fragmented; cold/warmed) show no allocation increase.

Six alternating targeted apply pairs at 1/2/8/64/256 reporting Actors give median
changes −0.92%, −4.25%, +0.24%, −3.01%, −2.80%; paired signs and IQRs remain
available, so these are not universal per-call gains. Six balanced constructor
triples compare parent, identical parent control and candidate with 0/1/16/128
retained claims. Against the parent, medians change −3.89%, +0.11%, −7.08%,
−5.68%; against the second parent control −17.60%, −4.55%, −16.41%, −11.73%.
The substantial control-to-control spread is retained. Proceed to a complete
six-triple seven-suite guard using the original three-run configuration; targeted
memory/constructor benefits do not replace that guard. No acceptance yet.

## First complete flat-claim guard

Six balanced triples finish all seven original suites with three runs each.
All process-median and three per-ordinal domain/throughput distributions are
retained in `flat-claims-outlined-full-*`. No lifecycle aggregate loses >5% in
all six pairs against either control. However 15k tail insertion loses
8.88%/5.06% in all six pairs against both controls. Attached text ranges/100
loses 6.62%/7.11% at process-median level; several attachment ordinals have
larger all-six losses. The candidate remains unaccepted.

Extended diagnostic profiles retain the original enabled/range read fixtures,
with separate 1 ms CPU sampling and up to one second of repeated reads. These
windows are never used as acceptance timings. Most samples are measurement/clock
overhead plus JavaScript reads; native scalar/range exports have unchanged
normalized bodies and runtime_dispatch retains its 208-byte stack frame.
No causal native read regression is established by these profiles. Keep every
profile and resolve the original short-window attachment signals with another
matched three-run cohort rather than dismissing them as unrelated code.

## Independent follow-ups and remaining cached-read signal

Fresh six-triple original three-run attachment and throughput cohorts do not
reproduce the old strong attachment/tail signals. Enabled/100 attached text reads
are −2.91%/−4.00%; ranges/100 text is +11.06%/+0.02% with only three/one slower
pairs. The earlier 15k tail insertion becomes −4.10%/+1.74%, with one/three
slower pairs. New adverse rows in both follow-ups are retained, not discarded.

Combining all twelve pairs, while preserving the separate cohort summaries,
leaves 100-Strip value.sameIndex +5.44%/+7.43%, slower in eleven/ten pairs;
its paired IQRs are 6.24/5.68 percentage points. No timing is slower in all twelve
pairs against both controls. This does not establish zero regression. A disabled
attachment sequence ordinal also remains mixed +11.90%/+15.25% in ten pairs,
with wide 20.98/39.72-point IQRs. No acceptance or official README rerun yet.

All three runs' space rows are checked without overwriting equal keys:
1,002 rows, unchanged encoded document/update bytes. Some lifecycle native totals
increase 4–24 B; the cause of these allocator-total shifts is not established.
The 645 lifecycle/checkpoint ordinal timings have no >5% loss in every pair
against both controls. Full traces and the one-owner ACK memory savings remain
separate; the latter does not prove a reduction in every lifecycle buffer total.

The remaining small read uses find_frame's cached-Strip predicate. It separately
checks a positive signed effect and an unsigned relative Frame bound. After the
existing position >= gate_position guard, widening relative position and effect
to signed 64 bits permits one comparison: negative/zero effects fail naturally.
This must preserve full uint32 positions and keep the wrap-preventing position
guard. No field or wire changes. Test the smallest predicate change, inspect
actual linked Wasm branch/load counts, and compare parent, preceding decoder
layout and candidate. SIMD/MLP are not useful for this single cached lookup;
reduced dependency/branch work is a hypothesis, not a measured ILP claim.

`flat-claims-gate64` changes only find_frame's normalized body: 837 → 831
WAT lines, unchanged 57 loads/four stores and no vector operations. Wasm falls
eight further bytes to 131,180 B; minified ESM/CommonJS are 209 B below the
accepted parent. Compression remains a pending constraint: ESM gzip is +8 B,
CommonJS gzip +3 B, ESM Brotli equal and CommonJS Brotli −16 B. Do not mark the
bundle condition passed yet. Target the original CLI's first 100-Strip
checkpoint, retaining all operations and three run positions, before any full
guard of this refinement; isolated later cold checkpoints must not replace the
full-suite context. Earlier checkpoint helpers retain their one-run default,
with an explicit optional three-run setting for this probe.

The cached-predicate probe is rejected. Six original three-run first-checkpoint
triples have no all-pair >5% loss against both implementations, but no meaningful
target improvement either: value.sameIndex is +0.07% against parent and +1.25%
against the preceding flat-claim build, slower in four/five pairs. Random value
is −1.34%/−0.55%, with overlapping distributions. The gzip increase is not
justified. Restore the exact cached predicate from `flat-claims-before-gate.cpp`.

Next isolate a real claim-container saving: one 31-bit internal count plus the
Actor-zero presence bit share one Word. In wasm32, every nonzero key requires
an eight-byte slot, so a table cannot physically approach 2^31 claims; neither
Actor IDs nor reported frontiers are narrowed. The container should shrink
20 → 16 B and its per-Session vector element by four bytes, also removing one
independent initialization store. This differs from the earlier rejected
FrontierTable membership/cache bitfield probe: no membership, observed-Actor
cache, active count or retirement policy changes. Verify exact layout and
allocations, all uint32/zero/lower-report retirement cases, actual native stores,
bundle sizes and fresh timing before retaining it.

Wasm32 static assertions verify Claims 16 B, FrontierTable 60 B and Projection
192 B; emitted LLVM constants confirm the original unordered claim map is
20 B. The bitfield prototype (`flat-claims-packed`) removes two observation
loads and three stores, but gzip is +55/+49 B versus parent despite smaller raw
and minified code. It is not accepted. A count representation refinement stores
twice the nonzero-key count with Actor-zero presence in bit zero. Admission and
retirement then add/subtract two without masked bitfield updates, and Actor-zero
admission/retirement becomes one OR/AND. The same wasm32 slot bound guarantees
that doubling cannot overflow; every user Actor/frontier remains uint32. Keep
the same 16-byte container, then inspect code, recheck all exact semantics and
measure instead of assuming denser fields are automatically cheaper.

`flat-claims-counted` removes the bitfield read/modify/write work: observation
loses two loads and three stores versus the 20-byte outlined container, with six
vector operations retained. Dispatch loses two loads and one store; no cached
Frame predicate change remains. Wasm is 131,188 B, ESM minified 187,244 B
(−184), gzip 64,774 B (+4), Brotli 53,971 B (−79); CommonJS minified
190,228 B (−184), gzip 65,123 B (−1), Brotli 54,301 B (−74).
Semantics, exact one-owner memory and full-suite timing remain under evaluation.

The exact counted build passes 503 tests and 211,938 exact public comparisons;
the only compatibility failure remains the unavailable local Firefox executable.
Three matched peak-memory pairs measure 928 → 784 B, 1,144 → 904 B,
2,688 → 1,808 B, 17,528 → 10,312 B and 68,656 → 39,504 B
for 1/2/8/64/256 Actors, with zero byte IQR. After retirement the matching
figures are 928 → 784 B, 936 → 912 B, 1,328 → 1,040 B,
5,416 → 2,248 B and 19,624 → 6,856 B. These are native allocations
of one ACK-bearing owner, not JS-heap or process RSS reductions.

The shared Actor hash is still expanded in lookup, admission, redistribution
and deletion paths. Probe outlining that exact arithmetic, retaining all table
and wire semantics, to remove duplicated code rather than adjusting compression
settings. It can add call cost to existing-key updates; targeted matched ACK
timings must quantify that before keeping it. No performance benefit is assumed.

Claim-only hash outlining (`flat-claims-hash`) further reduces Wasm to
130,934 B and minified ESM to 186,836 B, but compressed ESM/CommonJS grow
103/99 B. The 37-line hash routine is emitted once; no lookup load/store
reduction follows. It is not accepted. The next code-sharing probe uses that
identical nonzero-key hash for the existing one-word identity tables as well,
leaving paired canonical identity hashing inline and unchanged. This removes
the duplicated arithmetic across the two integer-table implementations; it also
adds call boundaries to one-word membership/Session lookups, so matched lookup,
constructor and whole-suite measurements must verify the cost. No input bits,
hash placements, ownership state or serialized coordinates change.

`flat-claims-shared-hash` emits one 37-line hash function. Compared with the
counted variant, seven normalized native bodies change; observation shrinks
1,350 → 1,238 WAT lines with the same 74 loads/44 stores, while dispatch
shrinks 9,536 → 9,302 lines and gains one static load. Do not infer universal
instruction or runtime improvement from code sharing. No SIMD/MLP change is
claimed for the scalar integer hash; call/ILP effects require timing.

All measured artifacts now decrease versus the accepted parent: raw Wasm
129,839 B (−1,472), ESM minified 185,557 B (−1,871), gzip
64,644 B (−126), Brotli 53,955 B (−95); CommonJS minified
188,541 B (−1,871), gzip 64,995 B (−129), Brotli 54,282 B (−93).
Exact correctness, one-owner memory and targeted/full-suite timing of this build
are pending. No new optimization has yet been accepted in this round.

Shared hashing passes 503 tests and 211,938 exact comparisons and reproduces all
counted-container memory savings; all 48 plain-owner allocation observations
remain equal. It is rejected by targeted timing before a full acceptance guard.
Six balanced original three-run words/batch triples show batch random.words apply
+8.01% versus parent and +5.42% versus counted-inline, all six pairs against
both. ACK updates at 64 Actors are +7.60%/+10.85%, five slower pairs each;
256 Actors are −0.31% versus parent but +6.85% versus counted, six slower pairs.
Constructors have mixed control spreads: the 128-claim parent median is −13.55%,
but +4.26% against counted. Every raw cohort remains in the target reports.

The next refinement restores inline arithmetic for every normal lookup, update
and backward-shift erase. Share only hash computation during capacity-change
redistribution in the one-word identity and claim tables. This directly removes
the hot calls implicated by the target loss, while trying to retain cold-path
code savings. Paired canonical hashing, hash results, table placement and owner
layout stay unchanged. Verify final linked call placement, artifacts and the
same target procedures before attempting a full guard.

Cold-only sharing (`flat-claims-cold-hash`) changes just the one-word table set
body's capacity continuation and Claims::rehash after symbol normalization;
normal lookup bodies match counted-inline. It still fails compression:
ESM/CommonJS gzip +30/+27 B against parent, despite Wasm −157 B and minified
bundles −221 B. Reject before performance acceptance; do not retain speculative
cold-call machinery solely to move a handful of compressed bytes.

The one-word tables currently multiply by a lane-combination constant before
the existing two-multiplication final mixer, although they have no second lane
to combine. Keep that existing final mixer for a one-word key directly. Paired
identities retain exactly the old `session * constant + start` input followed by
the same final mixer. Inline both paths and delete the cold wrapper. This removes
one dependent multiplication per one-word hash and duplicate source arithmetic,
without dropping upper key bits, changing equality, adding fields or exposing
hash order. Hash placements of one-word tables do change: verify collision-heavy,
full uint32, zero and retirement cases, exact exported bytes, generated code,
size, memory and all representative timing. Earlier paired-key-mix experiments
changed paired hashing; that is not repeated here.

`flat-claims-word-mix` has no added native functions. Seven normalized bodies
shorten versus counted-inline, with all static load/store/vector counts
unchanged; no paired-only identity function changes. The linked one-word setter
is 476 → 463 WAT lines, observation 1,350 → 1,329, snapshot export
13,904 → 13,848 and dispatch 9,536 → 9,511. One dependent multiplication is
removed per one-word hash; no SIMD or MLP improvement is claimed.

Artifacts all decrease versus accepted parent: Wasm 130,945 B (−366), ESM
minified 186,817 B (−611), gzip 64,766 B (−4), Brotli 53,993 B (−57);
CommonJS minified 189,801 B (−611), gzip 65,114 B (−10), Brotli
54,296 B (−79). The compressed margin remains small; no acceptance yet.

A structural screen uses 6,000 unique keys in 8,192 slots, five seeds, identical
verified-absent queries for both hashes and six one-word distributions. Random
insertion/missing probes improve 2.335/7.344 → 2.293/7.193, but sequential probes
worsen 2.230/6.695 → 2.298/7.066 and wide-step missing probes
7.141 → 8.433. High-prefix, reverse and low-zero results are retained too.
This is neither timing evidence nor a universal hash-quality claim; targeted
API measurements must include these structured identifiers before retention.
Evidence: `word-mix-probes.mjs`, `flat-claims-word-mix-probes.json/log`.

This exact build passes 503 tests and 211,938 exact public comparisons, with
152 compatibility checks passing and only the unchanged unavailable Firefox
binary failing. Peak/post-retirement memory savings reproduce the 16-byte
counted-container results. Forty-eight plain-owner observations remain equal.

Six balanced structured-identifier API triples cover high-prefix, low-zero and
wide-step Actor IDs at 64/256 Actors, using the existing ACK fixture, identical
inputs prepared outside timing and retained snapshot assertions. Every parent
median is lower (−0.35% to −7.09%). Against counted-inline the range is
−8.31% to +2.35%, with mixed paired signs on the positive rows. The structural
probe's wider missing-key clusters therefore do not themselves establish an API
slowdown; all structural and timing results remain separate.

Normal ACK medians versus parent are −7.28%, −4.04%, −0.51%, −6.28%, −4.85%
at 1/2/8/64/256 Actors. Constructor medians at 0/1/16/128 claims are
−1.49%, −10.27%, −10.14%, −17.22%; the 128-claim case is faster in all six
parent pairs. Original three-run 100-Strip and words/batch targets have no
process-median all-six >5% loss against both implementations, but ordinal flags
remain: first-run duplicate apply +15.50%/+15.97% and third-run binary random
load +9.34%/+8.52%, all six pairs against both. These require the complete guard;
they are not classified as noise. Proceed with all seven original three-run
suites, six balanced triples and an identical-parent null control. No acceptance.

The completed `flat-claims-word-mix-full` guard rejects this candidate. All seven
suites use their original three-run configuration in six balanced triples.
Process-median throughput and domain summaries have no all-six >5% loss against
both parent controls, but run-position checks do: second-run 100-Strip tail read
+70.23%/+68.52%, third-run masked array-text export +7.39%/+9.86%, and second-run
individual mixed-batch decode +14.95%/+17.64%. Lifecycle run-position checks also
show second-run scale-up head replacement +8.03%/+8.32%, with paired IQR
4.08/9.96 percentage points. These are not dismissed as unrelated noise.

The 1,002 space rows retain exact document/update sizes; the ordinary lifecycle
has small native-allocation increases (up to 24 B in individual pairs), despite
the targeted ACK-owner savings. None of the targeted savings proves a universal
footprint reduction. Restore the accepted parent FrontierTable, snapshot export
and identity hashing, and remove the experimental Claims container. Retain all
raw results, including the unfavorable rows. The accepted checkpoint remains
`deferred-endpoints-guarded`; no new public benchmark result is claimed.

Next hypothesis: imported coordinates register the same Session identities
repeatedly when authored and anchor identities exchange roles. Keep both existing
role-cache hit guards and their exact updates, but omit a miss-path table write
when either role already proves membership; omit virtual-root zero as well.
Every remaining registry write is a subset of the existing writes. No new state,
format or cache is introduced. Inspect actual fixture coordinates and linked
code, then verify allocation, artifacts, public equivalence and complete timing.

Registry cross-role screening of the unchanged 6,000-edit fixtures reproduces
6,203 → 1,730 writes for random and 4,266 → 973 for concurrent hydration.
The first inline implementation grows ESM gzip 66 B; shared-function and
captured-coordinate variants reduce duplication. The latter ends at Wasm −51 B,
minified bundles −68 B, gzip −41/−43 B, but Brotli +97/+44 B. It passes
503 tests, 152 available compatibility checks and 211,938 exact API comparisons;
all 48 plain-owner allocation observations remain equal.

Reject `registry-cross-role-lanes`: six balanced default-three-run words/batch
triples do not establish the targeted constructor/load benefit. Binary random
create/load medians are +2.93%/+2.76%; binary concurrent −0.95%/+1.57%, with wide
paired dispersion. Several ordinal regressions remain, including binary
concurrent decode +24.51%/+22.52% against both controls in all six pairs. No
complete guard or acceptance is warranted without a demonstrated target win.
Restore the exact pre-experiment bindings; all screen, build, size, equivalence,
allocation and timing results remain under `registry-cross-role-*`.

Next investigate snapshot-only state inherited by batch codecs. Their own
coordinate and repetition algorithms replace those snapshot algorithms; retain
the existing byte IO and Session dictionary while removing unused state only
from batch instances. Establish linked initialization/layout evidence before
attempting a conditional layout; no byte-format change is proposed.

`batch-codec-state` verifies 120 → 68 B for BatchReader and 128 → 92 B for
BatchWriter, with snapshot reader/writer still 88/60 B. However, the extra
template specializations and moved IO fields grow Wasm 1,068 B and minified
ESM/CommonJS 1,414 B; gzip +313/+311 B. Reject before expensive timing and
restore the exact original headers. No runtime or retained-memory win is claimed.

A narrower implementation shares the existing byte-output/Session dictionary
as `WordsOutput`, leaving coordinate prediction only in `WordsWriter`.
BatchWriter already supplies its own prediction and repetition fields; inherit
only that common output. Snapshot writer field offsets can remain unchanged,
and the batch footer takes the existing explicit record count. No reader change,
second byte writer, new packing format or extra runtime state is introduced.
The first compile caught private inherited-name declarations; make existing
byte/uint/Session methods public before evaluating the completed build.

`batch-writer-io` keeps all linked snapshot/batch writing loops' static
load/store counts and line counts, while batch initialization loses four stores.
It passes 503 tests and 211,938 exact API comparisons, but minified gzip grows
49/48 B despite raw Wasm −48 B. Remove BatchWriter's additional reference to
the same byte vector, using the existing protected output reference instead.
`batch-writer-one-buffer` removes another field/store: BatchWriter is 88 B,
and linked batch initialization is 178 → 156 WAT lines, 23 → 18 stores.
Wasm is −68 B, minified bundles −97 B, gzip still +23/+23 B, Brotli −51/−21 B.

The first empty/single-edit allocation diagnostic did not create a native batch;
a subsequent diagnostic mistakenly called Projection mutators instead of the
callback's batch editor. Keep those logs as helper failures, not evidence.
The corrected one-owner editor fixture inserts and replaces before sampling,
covering array, text, fixed tuple and enabled attachments, cold and after 64
insert/remove batches, three matched observations each. Native allocation
inside the callback decreases 32–40 B; post-callback allocation is identical.
Thus the reduction is transient batch storage, not a smaller idle Projection
or document/update. All exact public checks pass for this variant too.

Header-only writers can use the same common output without any coordinate
state: Batch::finish and snapshot attachment headers call only byte/uint/Session
operations. Test that narrower type at those two existing sites before timing.

`words-output-headers` removes those header-only coordinate initializations too.
All artifacts now decrease: Wasm −140 B, minified ESM/CommonJS −233 B,
gzip −46/−46 B and Brotli −41/−62 B. Linked snapshot attachment and batch-end
bodies each lose four stores; batch-begin loses five (23 → 18) and is
178 → 156 WAT lines. The snapshot and batch coordinate loops keep their static
loads/stores and vector-copy operations. This is dead state/initialization
removal, not a new SIMD/ILP/MLP algorithm: it adds no scan, traversal, speculative
load, arithmetic chain or wire format. Keep all existing validation and byte
ordering. Actual one-owner batch allocation, all public comparisons, tests and
the complete original benchmark guard must pass before retention.

The completed `words-output-headers-full` guard retains six balanced triples,
all seven original default-three-run suites and an identical-parent null.
All 1,002 space rows match exactly. Both controls have no all-six >5% timing
loss in process medians, run positions or the 645 lifecycle/checkpoint rows.
This does not settle mixed five-of-six losses: throughput 25k constructor
+7.69%/+7.82% (paired IQR 20.12/14.49 points), 10k same-index insert
+15.06%/+19.60%, 20k merge-insert +8.10%/+6.51%, and 100-Strip head remove
+9.78%/+11.09%. Retirement is secondary but remains in the raw comparison too.
Run an independent six-triple original default-three throughput cohort covering
all sizes and operations; retain both cohorts separately and assess combined
distributions. No acceptance or official README benchmark update yet.

Normalize only the renamed `WordsOutput` byte/Session symbols back to their
prior `WordsWriter` names for code comparison, preserving original symbols.
Only eight native bodies then differ; ordinary constructor, decoding, snapshot,
read, insert, remove and merge bodies match exactly. BatchWriter::append also
loses two loads (63 → 61), 1,198 → 1,189 WAT lines after removing its duplicate
buffer reference. This refines the earlier pre-removal loop counts. All other
changes are batch field offsets/destruction and the three smaller initialization
bodies. This source/link evidence motivates investigating timing variation;
it does not replace matched measurements or prove unchanged V8 code placement.

The prospective PendingTable header reduction is already implemented: its
bucket map is a lazy unique_ptr released when empty. Do not repeat that proposal.

Reject `words-output-headers` after the independent six-triple default-three-run
throughput follow-up. Neither cohort has an all-six >5% loss against both
controls, and combined all-twelve/ten-of-twelve screens are empty. However,
the combined 25k constructor remains +5.76%/+11.01% (9/10 slower pairs;
paired IQR 17.69/16.17 points), and 10k same-index insert +9.29%/+14.18%
(9/9 slower; IQR 18.55/19.34). Head remove drops to +3.97%/+2.88%, and
merge-insert to +5.44%/+2.80%, but the overall decision stays inconclusive.
Exact ordinary Wasm bodies do not prove identical V8 placement or timings.
The 32–40 B transient saving and 46 B gzip reduction do not justify retaining
this uncertainty under the current no-degradation requirement. Restore all
four touched production files. No official benchmark regeneration or acceptance
is claimed; preserve both complete cohorts and combined distributions.

## Sorted Session claims — hypothesis

Replace only each Session's unordered Actor/frontier map with a sorted vector
of exact uint32 pairs. Session storage changes from a 20 B map header plus
individual nodes/buckets to a 12 B vector header and contiguous 8 B pairs.
Keep existing Actor membership, observation cache, Session/Actor admission
order, reported-zero distinction, lower-report replacement and full-consensus
rules. Export still visits the original admission lists and looks up exact IDs;
the vector's sort order is private. Retirement removes exact keys and releases
excess capacity at one-quarter occupancy so retired claims do not remain stored.

This differs from the rejected 132-line flat-hash container: no sentinel, new
hash, packed count, backward-shift deletion or separate container file. The
three small Session methods use standard lower_bound, vector insertion and
erasure. Insertion is O(n), lookup O(log n), so test real public ACK reports at
1/2/8/64/256 Actors, sparse/dense hydration and retirement before any complete
guard. No SIMD/ILP/MLP speedup is assumed for the dependent binary search;
contiguous storage and fewer allocations are hypotheses to verify in the
linked Wasm, native allocation and original API timings. Capture fresh parent
targets before editing, retain all artifacts and reject a slower or larger
implementation before acceptance.

`sorted-claims` passes 503 tests, 152 available compatibility checks and all
211,938 exact API comparisons; all 48 plain-owner allocation observations match.
Wasm decreases 601 B, minified ESM/CommonJS 872 B, gzip 134/138 B and Brotli
137/154 B. Only four native bodies change; observation shrinks 2,253 → 1,745
WAT lines, 116 → 82 loads and 65 → 62 stores. No new function is emitted.
The one-owner 256-Actor/eight-Session fixture decreases 68,656 → 23,096 B
(−66.36%); after retirement, 19,624 → 6,768 B (−65.51%), every matched allocation
observation identical across three runs. This is ACK-bearing-owner savings,
not an idle-owner, document-size, heap or RSS claim.

Six balanced direct-public ACK triples expose a 256-Actor report cost:
227.20 → 258.85 ns (+13.93%; +15.59% against null), five/six slower pairs,
paired IQR 8.43/2.66 percentage points. The smaller Actor counts remain mixed.
Do not accept that regression. Profile the unchanged public loop at 1,000 µs
sampling with a diagnostic-only 20-million-call window (original inputs/warmup),
then inspect the sorted search's generated data-dependent branches. A count
halving independent of the loaded key plus a conditional index selection may
remove branch work without extra storage; require actual linked select code,
all artifact/memory/correctness checks and original timed targets before any
full-suite candidate guard. The original constructor target also remains raw.

The diagnostic profile attributes 559/2,709 parent samples and 706/2,873
candidate samples to FrontierTable::observe (including duplicated profile
nodes); JS apply stays at 1,536/1,560 samples. The profile uses a requested
1,000 µs interval and is not an acceptance timing. Linked inspection refines
the hypothesis: LLVM already emits select for std::lower_bound, but its next
interval count selects between two values using the loaded key comparison.
Thus a branch-misprediction claim would be unsupported. Test an interval whose
count always becomes ceil(count/2), advancing its base by half only when the
middle key is smaller, and perform one final comparison. This removes the
count's key dependency and variable trip count. It adds no state or independent
memory stream; confirm actual code and timed API behavior before claiming ILP
benefit. Empty input performs no load, and the interval always contains the
first key not less than the query, including the end position and full uint32 IDs.

`sorted-claims-select` emits the intended single base select and a count
subtraction independent of the loaded key. It is not a universal instruction
reduction: observation is 1,745 → 1,778 WAT lines, 82 → 83 loads versus the
standard sorted search; snapshot export also adds loads. It still reduces
Wasm 404 B, minified bundles 641 B, ESM/CommonJS gzip 7/11 B and Brotli
32/74 B versus accepted parent; standalone glue gzip is +1 B, not a distributed
bundle increase. No new native function is emitted. All 503 tests and 211,938
public comparisons pass again. Recheck exact native allocations/retirement,
then run six balanced original ACK and constructor target triples against
both accepted parent and the original sorted-search implementation.

The fixed-halving target does not reliably recover the large-report gap:
256 Actors changes only −3.17% versus ordinary sorted search, remaining
+3.88% versus the contemporaneous parent with wide paired IQR 15.18 points.
The parent itself moves from 227.20 ns in the first cohort to 246.95 ns here;
do not attribute that drift to candidate improvement. The 64-Actor row is
+7.30% versus parent (four slower pairs; IQR 13.74). Smaller rows improve and
the 128-Session constructor remains −23.16% in all six parent pairs, but no
performance-equivalence decision or full guard is justified for this variant.

Test a four-way lower bound in the same vector and helper: for count >= 4,
read the quarter, half and three-quarter keys independently, advance by the
number of smaller keys times quarter, and retain count minus three quarters.
The final one-to-three keys use bounded comparisons. The candidate interval
continues to contain the exact lower bound, including the end; all three
addresses precede its original end. This exposes three independent scalar
loads/comparisons per level, reducing dependent levels at the cost of more
total loads. Wasm lacks a useful contiguous SIMD load across those quarter
positions; no gather/vector claim is made. Verify actual independence, code
size, full uint32 correctness, allocation and original API targets again.

`sorted-claims-quarter` emits three scalar loads whose addresses depend only
on the interval base and quarter length, not on earlier loaded keys; the
loop count is reduced independently. This is verified dependency exposure,
not a claim that hardware necessarily overlaps them. Observation grows
1,745 → 1,850 WAT lines versus ordinary sorted search, 82 → 83 loads.
All 503 tests and 211,938 exact API comparisons pass. Artifacts remain smaller
than accepted parent: Wasm −101 B, minified bundles −240 B, ESM/CommonJS gzip
−241/−246 B and Brotli −130/−64 B. Keep the extra instruction/load cost visible.

The vector's insertion cost must also be measured when admission is not sorted.
Add only a temporary direct-public constructor diagnostic: 64/256 Actors, eight
retained Sessions, a silent registered Actor preventing unsupported compaction,
ascending/descending/seeded shuffled admission with zero/full uint32 IDs.
Use the same 64 constructor warmups and 512 timed constructions per build;
prepare/destroy/check outside timing, assert allocator balance and exact
snapshot bytes. Six balanced parent/null/candidate triples retain hashes and
raw samples. This supplements the unchanged official suite; it does not replace
or alter its constructor workloads or published measurements.

Reject the entire sorted-vector family after the completed quarter-search
targets. ACK256 still loses all six parent pairs, 231.72 → 257.00 ns
(+10.91%, paired IQR 7.76 points); quarter search improves only 2.62% over
ordinary sorted search. The 128-Session constructor is −22.78%, all six
parent pairs faster, and native allocation savings reproduce exactly.
Those benefits do not justify the admission result: 256-Actor descending
hydration is +174.96%/+173.15% against parent/null, shuffled +79.08%/+83.58%,
all six pairs slower against both, with identical snapshot hashes. Ascending
hydration improves 14.01%/16.76%, showing why sorted-only setup would conceal
the problem. Retain every order and raw result; do not narrow the fixture.
No complete candidate guard or acceptance is warranted. Restore the original
Session map and snapshot lookups, retaining the accepted checkpoint.

Next inspect whether the first exact Actor/frontier pair can remain inline in
Session while additional pairs keep the existing unordered lookup. This avoids
sorted insertion and retains hash scaling. An explicit presence flag keeps
missing distinct from zero; retirement may promote one existing hash entry,
and the additional map can be released when empty. Measure both small and
dense owner allocation: lazy map headers can offset the saved first node.
Do not assume all sizes improve, or that the extra pointer lookup is free.

Reject `inline-claim` at the artifact gate: Wasm +1,474 B, minified bundles
+1,773 B, gzip +918/+916 B, Brotli +551/+561 B. The additional map ownership,
allocation, promotion and destruction add native paths; observation grows
2,253 → 2,624 WAT lines, 116 → 149 loads and 65 → 101 stores, with a new
vector destructor and hash-node removal body. No memory/timing win is claimed
without measurement, and this code growth does not justify a full guard.
Restore the original Session map and exports again. Do not retain pointer tags,
custom deleters or an untested alternative to rescue this speculative layout.

## Two inline Session dictionary entries — hypothesis

The existing exact words accounting records 9,562 Session calls in the random
6,000-edit snapshot: 3,101 first-entry hits and 6,459 second-entry hits. The
writer currently performs 6,461 table lookups; a second inline entry leaves
only the two literal admissions. Concurrent metadata has seven Sessions:
4,566 → 3,407 modeled hash lookups. Append/prepend have one Session and are
unchanged. These are counts from the unchanged byte parser, not timing claims.
Evidence: `inline-session-space.json/log` and its retained model wrapper.

Keep the first two dictionary entries in a two-word inline array. Admission
indices, literal encoding, zero handling and all wire bytes remain identical;
later entries keep the existing table/vector. Reader admission still uses the
explicit count, preserving legacy zero-valued entries in either slot.
Packing the reader's existing three boolean fields together should absorb its
extra word. BatchWriter's repeatable record length needs at most 21 bytes
(control plus four five-byte varints); narrow it to uint8 and use existing tail
padding to absorb the writer's extra inline word in the derived batch object.
Verify actual native layout rather than assuming this works. Standalone writer
stack size may still grow; distinguish transient stack, heap and idle-owner
measurements. Test all legacy/current byte paths and exact snapshots, all
artifacts, native code and original words/batch targets before a complete guard.

Initial linked layout verifies Reader 88 B and BatchReader 120 B unchanged;
Writer is 60 → 64 B, BatchWriter remains 128 B after the bounded-byte field
change. However, the initial artifact grows Wasm 149 B, minified bundles 300 B
and gzip 69/70 B. Refine only unnecessary initialization first: a dictionary
slot is read only after its admission count validates the index, and admission
writes that slot before return. It therefore needs no initial zero value,
including legacy zero identities; non-dictionary readers never read it.
Remove the two-word zero initialization and inspect actual code/size before
any acceptance timing. Keep writer slots initialized because their zero values
are the nonzero-Session admission sentinels.

Removing that zero initialization is not retained: it unexpectedly grows raw
Wasm another 804 B (132,264 B versus initial 131,460 B). Inspect retained
`inline-session-admitted-native` and artifact results rather than assuming a
source store deletion reduced linked work. Restore initialization, then isolate
the reader cache only: original writer and BatchWriter layout restored exactly.
The existing byte format already assigns the same dictionary indices, so a
reader-only cache is independently testable against unchanged production output.

Reader-only storage reduces the first artifact difference to Wasm +3 B,
minified bundles +9 B, gzip +22/+18 B. Refine one proven dead write pair:
non-dictionary coordinate decoding never reads previous_start/previous_size;
its prediction uses the explicit anchor instead, and repetition is compiled
only for dictionary mode. Keep previous_session updates and put only those
two start/size writes under if constexpr(Dictionary). This preserves even
multiple non-dictionary coordinate calls and adds no layout/format/state or
runtime branch. Verify the two stores disappear from the false specialization
without changing the true specialization before acceptance measurements.

The isolated two-store removal reduces Wasm 16 B and minified bundles 16 B;
ESM/CommonJS gzip −7/−9 B, minified Brotli −44/0 B. All public comparisons and
503 tests pass (the unchanged unavailable local Firefox remains separate).
Review all five non-dictionary reader sites before considering the last state
write: two are byte/uint headers, two decode exactly one standalone coordinate,
and the final constructor header only inspects tuple flags. Multi-coordinate
snapshots, removal batches and replication batches use dictionary readers.
Thus a standalone record's omitted Session is the initial zero, never a prior
record. Specialize that fallback to zero and retain previous_session only for
dictionary streams. No layout or format change; verify the affected function,
all malformed/legacy/current public cases and artifact sizes again. This
source-backed specialization is not applied on an assumed external API contract.

`reader-standalone` changes exactly one normalized native body: false coordinate
reader 684 → 658 WAT lines, 27 → 26 loads and 28 → 24 stores. Wasm −37 B,
minified bundles −37 B, gzip −22/−24 B; minified ESM Brotli +13 B and CommonJS
−7 B, so the complete artifact tradeoff remains visible. Tests and all public
comparisons run before the next experiment. Combine this already inspected
standalone specialization with the isolated two-slot reader cache to evaluate
the intended heap-allocation reduction without touching writer or batch state.
No variant in this section has been accepted or published.

`inline-session-standalone` combines the reader-only two-entry cache, packed
existing boolean fields and the verified standalone specialization. Writer,
BatchWriter, all fields' user values, wire formats and admission order remain
the accepted parent. Wasm −34 B, minified bundles −28 B, gzip −2/−4 B;
minified ESM Brotli +48 B, CommonJS −17 B. This compressed-size difference is
not hidden behind the smaller raw/gzip artifacts. Run correctness, exact
public comparisons and matched original words/batch targets to establish
whether the second-entry allocation/lookup reduction has a measurable benefit.

Six balanced original default-three words/batch triples reject acceptance of
that form: binary random constructor +4.22%/+6.91%, all six pairs slower;
numeric random load +5.32%/+10.63%, all six slower too. Batch random.words apply
improves 11.79%/9.13%, all six faster, but those gains do not settle the losses.
Inspect the hot getter before a smaller refinement. Its wire body is 412 →
426 B; both remain below the installed V8 500-byte inlining eligibility cap,
so crossing that size limit is not supported as an explanation (actual inlining
is not inferred from eligibility). The two-entry array uses dynamic indexing
even for the already cached first Session. Test explicit first/second constant
offset loads and literal admissions, preserving the original first-entry fast
case. No new fields, layout, format or capacity policy is added.

The explicit-getter form grows minified bundles 5 B and gzip 12/10 B, and
the getter is 339 → 351 WAT lines with one extra static load/store. Reject
the cache family at this gate; no acceptance or official report update.

## Snapshot state only in dictionary readers — hypothesis

Retain the verified standalone coordinate semantics, but remove unused snapshot
state entirely from non-dictionary readers. Keep byte span, position, valid and
compact in one common prefix; put Session vector, admission, predictor and RLE
fields in a conditional DictionaryState. This uses the existing Dictionary
template argument, not the rejected additional Records specialization. True
readers retain the original one-inline-entry dictionary and byte format.
Only compile-time branches touch conditional fields; the false reader needs
neither a vector destructor nor snapshot initialization. Verify both IO-prefix
offsets so the multi-byte reader remains shared. Check native size/stack layout,
generated initializer work, all correctness/equivalence tests and original API
measurements before any retention. No persistent owner/RSS saving is assumed
from smaller temporary stack objects.

`inline-session-reader-stores` verifies exactly that removal: only the false
coordinate reader changes versus the reader-cache version, 684 → 674 WAT
lines and 28 → 26 stores, loads unchanged. But the combined cache still grows
ESM/CommonJS gzip 16/12 B despite minified bundles −7 B. Do not retain it under
the bundle constraint. Isolate the two dead writes on the exact accepted reader
layout instead; it needs no inline-slot change, boolean reordering or format
change. Correctness/equivalence results for the combined prototype remain raw.

The conditional-state build confirms standalone WordsReader 88 → 16 B; true
WordsReader remains 88 B and BatchReader 120 B. The IO prefix stays position 8,
valid 12. Final Wasm shrinks 564 B, minified ESM/CommonJS 668 B, gzip 285/282 B,
Brotli 196/229 B. True Session getter retains 326 WAT lines, 21 loads and 13
stores; runtime_batch_append falls 98 → 51 lines, Reader::edit_batch
2547 → 2480 and runtime_validation 2049 → 1972. Dictionary input bytes are
unchanged. This is a temporary reader-state reduction, not a measured native
heap/RSS saving. Run correctness, actual owner allocation and the original
words/batch default-three balanced targets before the full regression guard.

Conditional reader-state correctness: 503 Vitest tests pass, 152 compatibility
checks pass; the sole compatibility failure is the existing unavailable local
Firefox executable. The 211,938 public equivalence/convergence assertions pass.
All 48 one-owner cold/warm native allocation comparisons are exactly equal.
Six balanced default-three words/batch triples have no process-median >5%
loss repeated in all six pairs against either control. However the second
batch/causal.characters encode ordinal is +7.00%/+8.99%, all six pairs slower
against both controls. Keep that row unresolved and check a fresh independent
cohort within the full seven-domain default-three guard. No acceptance yet.

Reject the conditional reader-state candidate after the complete six balanced
seven-domain default-three guard. All 1,002 space rows are exactly equal, but
25k merge.duplicate is +8.21%/+10.70%, slower in all six pairs against both
controls. Tuple first-ordinal projection/4/apply.duplicate is +23.80%/+23.32%,
also all six. Other recurring losses and all raw data are retained in
reader-dictionary-state-full-* (including the original targeted cohort).
The 44 lifecycle aggregates have no flagged primary-control loss; this does
not override the detailed regressions. Temporary stack and gzip savings do
not justify them under the current no-degradation requirement. Restore only
the reader header to the accepted parent and rebuild; all earlier accepted
source changes remain intact. No official README benchmark rewrite is due,
because this candidate was not accepted.

## Tuple identifier tables — hypothesis

Source review finds Tuple::page_index and binding_index use paired-key
ContainmentTable slots (12 B), although every get uses start zero and every
set supplies only a page number or content token with start zero. Both keys
are single full-width uint32 identifiers. Existing WordTable preserves exact
identifier/value lookup using 8 B slots and is already linked for membership,
Session indexing and codec dictionaries. Change only the two member types;
keep all algorithms, occupancy, hashes, IDs and public formats unchanged.
Expected: four fewer bytes per reserved slot in these two tuple-only tables,
no extra mechanism or dictionary, no sequence-mode allocation change. Inspect
linked output; measure fixed/dynamic/shared tuple owners and all suites before
retaining. Current fresh complete baseline is the unchanged parent/control
cohort reader-dictionary-state-full-*; the baseline configuration is unchanged.
No SIMD rewrite is involved: narrow existing scalar slots removes memory
traffic; do not infer ILP/MLP or vectorization from the type change.

The tuple-only identifier experiment passes 503 tests and all 211,938 public
comparison assertions; three identical native owner samples show shared fixed
8 tuples −8 B, shared dynamic tuples −16 B, and 64 sparse pages −512 B.
However minified ESM/CommonJS gzip grows 6 B; Brotli grows 29/6 B. Named-field
single-identifier call spelling produces byte-identical Wasm, so it is merely
source cleanup, not a way to meet that gate. Archive review also finds the
older November 23 broader identifier-width attempt rejected with the same
three additional static apply loads visible here. Although existing WordTable
reuse now shrinks raw Wasm 39 B, the current bundle requirement is not met.
Reject this narrow tuple attempt at the artifact gate, retaining all evidence.
Restore the three touched files to their accepted versions; do not time the
same failed specialization family again without a new concrete mechanism.

## Smaller sparse tuple pages — hypothesis

Dynamic tuples currently allocate 256 slots (2,048 B) on their first touched
page even when just a few registers are present. Fixed tuples use their dense
slot vector and do not depend on page size. Current tests cover sparse high
indices; public tuple benchmarks focus fixed sizes up to 100. No matching
page-size experiment was found in the archive Markdown review. Test page size
32 using the existing page/index algorithm, without a new table or field.
Expected: first-page slot storage 2,048 → 256 B; more pages for dense dynamic
ranges, so explicitly measure 8/100 dense and sparse dynamic operations as
well as the full existing suites. Do not infer fixed/sequence speed from this
memory saving. SIMD copies and occupied-range loops may change: inspect linked
Wasm and measure the same seeds/work for both builds. Wire data is unchanged.

Page32 final Wasm is 13 B smaller, minified bundles 37 B smaller, gzip 10/11 B
smaller and minified Brotli 39/53 B smaller. Raw unminified bundle Brotli alone
increases 45/13 B; actual bytes and gzip decrease. There are five normalized
native body changes and no added functions: four retain identical instruction
counts (page constants change), Tuple::slot drops six WAT lines while preserving
20 loads, 13 stores and three vector operations. No new vector kernel is claimed.
Three repeated one-owner measurements are identical: fixed8/shared and fixed100
unchanged; shared dynamic8 released owner bytes 2,800 → 1,008 (−64%); shared
dynamic100 10,000 → 9,064 (−9.36%); sparse64 pages 136,104 → 21,416 (−84.26%).
Snapshot SHA is equal for all six measured cases. These are native owner bytes,
not process heap/RSS figures. Add a temporary diagnostic clone of the existing
tuple benchmark using dynamic capacity for both controls and candidate; preserve
all calls, seeds, operations, assertions and original three default runs. The
original fixed tuple suite and every other official suite remain unchanged.

Six balanced default-three dynamic tuple triples (88 process medians and 264
run ordinals) have no >5% loss repeated in all six pairs against either control.
Small dynamic create.sequence improves ~8–10%; 2-field batch.insert ~16%.
However dynamic100/value.random is +5.78% vs parent (paired +6.19%, IQR 13.36,
5/6 slower), +3.25% vs control (paired +6.31%, IQR 10.53, 4/6 slower).
Dynamic100/merge.duplicate is +5.39%/+6.67%, four slower pairs each. These remain
unresolved; no acceptance. Test the concrete compromise page64, preserving the
same mechanism: two pages for 100 fields instead of four, while retaining most
of the first-page and sparse-page saving. Compare the parent, page32 and page64
with unchanged dynamic fixtures before choosing any full-guard candidate.
Source review also confirms both main Footage-release paths already trim dead
trailing binding slots; do not implement a speculative JS freelist or duplicate
that existing work.

Page64 keeps the same one-line mechanism. Actual owner allocation: fixed tuple
cases unchanged; dynamic8 2,800 → 1,264 B (−54.86%); dynamic100 10,000 → 9,008 B
(−9.92%); sparse64 136,104 → 37,800 B (−72.23%), three identical samples each.
Wasm −12 B; minified ESM/CommonJS −34 B, gzip −7/−8 B; minified Brotli ESM
+25 B/CommonJS −2 B. Keep that small compressed-artifact tradeoff visible.
Temporary tuple-page-data checks compare 100 ascending/descending/shuffled dense
and sparse indices with a registered receiver, both numeric and binary updates;
removed Footage reads agree after delivery. Preserve all output, including any
format-size differences; no unsupported late offline replay is assumed.

Page64 is not acceptable: six balanced dynamic triples vs parent/page32 show
100-field value.random +7.27% vs parent (paired +8.04%, IQR 8.97; 5/6 slower).
The 8-field length row is +5.83%/+8.77%, all six slower, and dynamic100 empty
constructor +12.19%/+10.65%, also all six. Length is secondary, but that does
not override the other evidence. Page32 appears ~5–6% slower on the 100-field
read in independent cohorts as well; retain those additional original outputs.

Test page128 as the final concrete boundary-preserving variant of this family:
all current 2/4/8/100 dynamic tuples remain in one page with the same short-range
occupied path as the original page256. Slot allocation still halves; sparse
pages should benefit. This addresses the multi-page cause instead of choosing
a constant merely for its compressed byte count. Require artifact, native owner,
data and complete regression checks. None of the page variants is accepted yet.

Page128 native owner bytes: dynamic8 2,800 → 1,776 B; dynamic100 10,000 →
8,976 B; sparse64 136,104 → 70,568 B. Fixed cases unchanged. But minified
bundles +35 B, gzip +6/+4 B, so the one-line variant fails the current bundle
gate as well. Before discarding the family, inspect its concrete page creation:
pages.push_back({number}) materializes the full Page temporary before vector
insertion. Constructing the aggregate in place with pages.emplace_back(number)
can remove temporary initialization/copy work without any new fields, overload,
algorithm or wire change. C++23 parenthesized aggregate construction retains the
same remaining-member initializers. Verify the final Wasm actually removes this
work and measure original page256 with in-place construction separately from
page128 plus in-place construction. Do not retain merely theoretical savings.

In-place page construction is verified in the final page128 Wasm: Tuple::slot
stack frame 1,056 → 32 B (original page256 push_back was 2,080 B). Source Page
fields remain unchanged. Wasm −8 B, minified bundles +1 B, gzip −31/−34 B,
minified Brotli −22/−56 B vs accepted parent. Raw distributed bytes +20 B;
keep even this small growth explicit. Isolate in-place construction at original
page256 next, so a retained change can remove temporary page work without
mixing it with the unresolved multi-page tradeoffs. All earlier variants remain
frozen, no new benchmark result is claimed from stack inspection alone.

Original page256 plus emplace removes the same full Page temporary: Tuple::slot
stack frame 2,080 → 32 B. It shrinks all measured artifacts vs accepted parent:
Wasm −9 B, minified bundles −24 B, gzip −34/−37 B, minified Brotli −52/−60 B;
raw bundles −29 B, gzip −40/−39 B, Brotli −56/−23 B. This is a separate one-line
candidate retaining the original page size, keys, ordering, allocations and wire
format. The persistent-memory page-size experiments remain unaccepted; do not
report their heap savings as delivered. Verify all correctness checks and actual
owner allocations, then paired original dynamic targets and full-suite guard.
The performance hypothesis is less full-page initialization/copy work at page
admission. Existing vectorized initialization/copy counts are inspected, not
assumed to disappear merely because the source now uses emplace.

In the original-page final native module only Tuple::slot changes after symbol
normalization; every other function body is byte-for-byte identical modulo
function numbering/call labels. Its static memory.copy sites drop three → one;
remaining relocation copies existing vector pages. memory.fill has two exclusive
admission paths instead of one temporary initialization. SIMD count remains three;
no new SIMD/ILP/MLP speedup is inferred. All 211,938 comparison assertions pass,
and native owner allocation is identical for all six dense/shared/sparse cases
in three measurements. Run the same dynamic tuple six balanced default-three
triples against parent and its identical null control before any full guard.

Six balanced default-three dynamic triples for page256-emplace have no process
median >5% loss repeated in all six pairs against either control, and no ordinal
joint-six loss. Dynamic100/value.random is +2.83% vs parent (paired +4.03%,
IQR 16.81, four slower pairs), −27.57% vs null (no slower pairs); dynamic100
merge.duplicate −2.00%/−10.41%. Some one-control-only ordinal losses remain;
all raw measurements are retained in tuple-page256-emplace-dynamic-*.
Proceed to full original seven-domain default-three six-triple guard, plus an
independent dynamic-tuple cohort in the same balanced driver. Original suites
and inputs are unmodified; extra dynamic diagnostic lives only in probe copies.
No acceptance or root benchmark rewrite yet. Runtime/host/flags/seeds unchanged.
