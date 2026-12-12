# Memory and data optimization, 2026-12-08

Continue from the accepted admission-claims-shared-set checkpoint. Both arena-byte
flags and values coalescing were rejected; all source/build/config/benchmark files
were verified exact to accepted baseline after restoring them. No accepted/user
changes reset. Last official README remains Dec5 because no new change accepted.

Allocation sampling on10000 simultaneously retained public owners: empty owners
show register~1.02MB and create~427KB live sampled JS allocations. Sampling is a
callsite diagnostic, not timing or a single-owner memory estimate. Native bytes
are recorded separately. Multi-kind process heap deltas include previous module
collection and must not be interpreted as clean tuple/ordinary footprint ratios.
Profiles retained under temp/encoding_2026_11_29/owner-allocations-baseline-*.

Hypothesis hydration-table: create allocates [null], then snapshot hydration allocates
another Array(count+1), copies attachment lookup and replaces the first table.
Reuse the private first table instead: preserve its index-zero undefined conversion,
resize by the parsed binding count and fill from a1, just like merge already does.
Delete allocation/replacement/property-copy branch; no new state, native changes or
codec change. Need inspect actual V8 backing capacity: Array resizing must not cause
extra retained memory. Existing full six-pair baseline session-set/strip-flags-word
before runs is fresh and source/build/runtime/compiler/config/helpers unchanged.
Verify full API/convergence/reentrancy and exact snapshots, all artifacts/memory,
then controlled targeted and complete suite comparisons before any acceptance.

hydration-table resize variant REJECT before timings. Exact values pass all12
capacity probes;510tests and211938strict invariants pass. But V8DebugPrint proves
resizing [null] leaves FixedArray[17] even for logical lengths2/3/9, compared with
old exact2/3/9. Both are HOLEY_ELEMENTS. Retained small-instance JS memory worsens;
slots-only diagnostics would miss this capacity cost. Wasm unchanged, minESM-81B,
gzip-25B but memory gate fails. Restore exact client before next isolated attempt.
Large prepend snapshots bind one shared Footage (tablelength2), not one binding
perstrip; capacity diagnostic records actual tablelength rather than inferred size.

Follow-up hypothesis: initial snapshot binding arrays remain HOLEY_ELEMENTS because
fill starts at1 after index0 initialization. Fill all slots first, then set reserved
index0undefined; same exact Array capacity and references, no extra state/copy.
Test whether this V8 actually emits PACKED_ELEMENTS before considering timings.
Keep fill as a standalone call: do not rely on its return value, preserving behavior
when the host customizes Array.prototype.fill. This is a separate tiny experiment,
not accepting the rejected resize or changing V8 flags in production benchmarks.

hydration-packed (separate2-line reorder): V8DebugPrint confirms every exact-capacity
probe changes HOLEY_ELEMENTS -> PACKED_ELEMENTS with capacities2/3/9/2/2/2 unchanged.
Fresh locally authored binding arrays are already packed, so hydration now avoids
introducing a second elements kind into common lookup sites. No native changes:
raw Wasm130785 and full inline glue SHA256 EXACT to accepted baseline. No SIMD/ILP/
MLP claim for identical Wasm. This is JS data representation, not a wire format.
MinESM186599->186597(-2),gzip64707->64706(-1),Br53926->53930(+4); CJSmin189583->189581,
gzip65056->65055,Br54334->54218. RawESM235755->235752(-3),rawCJS235984->235981(-3).
510tests/typecheck,152availablecompat,211938strict invariants pass; missinglocal
Firefox unchanged. Owner/retirement/dense probes unchanged. No memory or data-size
reduction claimed from the kind transition; target is fewer checks and stable
lookup specialization without extra capacity/code. No accepted change yet.

Next full guard hydration-packed-full:6balanced three-build order permutations,
all7 original suites and3internalruns/defaultsizes. Before and control are identical
session-set-baseline code in independent fresh processes; after=hydration-packed.
This adds a measured null comparison to distinguish timing variation from effects
of the2-line JS-only change. Compare all763primary/2802ordinal/1002space observations
against both controls, preserve raw runs and every apparent regression. No builds,
profiles, tests, production/benchmark source changes during measurements. After any
acceptance immediately run ALL7official root README-refresh benchmarks.

hydration-packed-full completed126 processes (6balanced triples ×7original suites
×3internal runs); source63,benchmark/scripts46,config3 hashes unchanged afterward.
Pairwise final763timings before/after140wins>5%,117losses>5%,9all-pair losses;
control/after164wins,101losses,7all-pair losses; unchanged before/control85wins,
151losses,5all-pair losses. The null comparison proves apparent all-pair losses
alone are not causal evidence. Every2802ordinal and1002space result retained.
Neither candidate comparison has any space increases. Still reject: down10kcreate
is+7.45%(paired+6.42/IQR12.78) vsbefore and+8.33%(paired+9.84/IQR13.76) vscontrol,
slower all6 in both. Fullcreate+3.45/+5.53%, no retained-memory/data-size benefit.
Whole-table packed kind is real, but not a sufficient performance acceptance case.
All raw reports and pairwise diffs retained (hydration-packed-full-{ab,cb,ac}-final-*).
Restore only client.ts, rebuildTS, verify accepted63/46/3 EXACT (23:51UTC). No
accepted/user changes reset, no accepted optimization or README benchmark refresh.
No commit/push/PR/goal/delegation. Next inspect native per-owner/binding layout.

Hypothesis tuple-state: derive shared Binding write ownership from existing
FootageState::Private instead of separate Binding.owned. Source audit: share
initializes stateCaller/ownedfalse; erase's first COW sets statePrivate/ownedtrue;
only other owned write is eagerfalse during possible snapshot export. JS marks
Snapshot only when it actually shares a full array. Copied/sliced/string exports
expose no alias and need no write revocation. Thus removing eagerfalse preserves
private ownership for non-aliasing snapshots, avoiding redundant later COW, while
actual shared snapshots still force the next COW via stateSnapshot. No new states,
fields, ABI, count bounds, coordinates, helpers or allocation. Initial stage keeps
Binding12B and state byte at offset8; isolate correctness/artifacts before packing.
This differs from Dec3 packed3bit owned representation: eliminate the field
entirely, derive from existing enum, keep original layout/JS interface initially.
Need retained snapshots and subsequent tuple removals/replacements tested exactly.
Fresh original full baseline exists: both unchanged controls of hydration-packed
full guard, each6×all7×default3, with all source/build/config/helpers now exact.

tuple-state initial stage:510tests/211938strict invariants pass.18paired public
COW fixtures preserve caller input, retained snapshot, future binary snapshot,
outgoing Gossip and replica replay. Every4/8/100-index baseline repeats one whole
array slice after a copied partial snapshot; candidate repeats none. This is
observed copy/allocation elimination, not a retained-heap or timing claim.
Native130785->130768(-17),minESM-20,gzipESMexact/CJS+2,BrESM-16/CJS-82.
Final Tuple.erase803->797WAT,stores46->45;runtime_dispatch9729->9723,stores412->411;
no added functions or changedSIMD count. Keep frozen only, no acceptance yet.

Next isolated representation stage tuple-state-packed: after eliminating owned,
pack state2+extent30 in one aligned Word followed by FULL references32 (8Brow).
No reference-counter masks; extent is read only for first COW. Only share caller
is local insert_batch after successful versions.reserve(capacity>=size+count).
40B Version storage in wasm32 proves count<2^30, preserving all realizable counts;
no public coordinate/index/token/extent limit introduced. This differs materially
from rejected Dec3 extent29+state2+owned1: no owned bit/store/clear exists at all,
no eager revocation, and common reference decrement stays full32bit. Ordinary
Insertion/Version layout unchanged. JS only masks2enum bits, preserving other30
bits for shared bindings; ordinary state bytes already0..3. No new JS branch,
mode flag, helper, API, codec or persistent field. Address aligned Binding start
for state instead of taking a bitfield address. Gate actual native allocation,
exact data/COW lifetime, final SIMD/stores and artifact sizes before timings.

tuple-state-packed confirms8B row and exact COW/future Gossip/snapshots in18paired
fixtures. Actual single-owner native deltas for1/2/4/8/64retained batches:
616/784/1112/1768/10952 ->616/776/1096/1744/10696 B (0..-256B), repeated3runs.
RawWasm-14B,minESM-49B,gzipESMexact/CJS+1B; ES MBr+34/CJSBr-75B explicit.
Copy elimination from state-only remains. No retained JS-heap/RSS inference.
Final Binding vector grow156->151WAT,loads8->7,stores6->5;insert_batch885->875,
stores55->52,vectors23same. Test field order next, preserving references at its
original offset0: refs32 followed by state2+extent30, still8B. ABI state pointer
is Binding address+4. This tests instruction/layout reuse and final artifact size,
not another semantic change; preserve all frozen candidates and measured files.

Select tuple-state-packed-order for targeted evaluation (NOTacceptance).
Refs remain offset0, packed state/extent offset4. Source gate minESM186599->186549
(-50),CJS189583->189533(-50); gzipESM64707->64706(-1),CJS65056->65057(+1), totalgzip
exact. BrotliESM53926->53993(+67),CJS54334->54258(-76), total-9. Native-14B.
Report countermetrics, do not claim every compressed format shrinks.
512tests/typecheck pass,152availablecompatpass.211938strict invariants pass.
36paired COW observations include short source arrays: a real shared snapshot
still forces the next COW (one slice), while copied snapshots eliminate it (zero
vsone). Retained snapshot, caller input, replay and future numeric/binary output
remain exact. Two focused public numeric/binary short-Footage snapshot regression
cases added; all other test expectations unchanged.27larger owner/digest pairs
and36cold/warm tuple fixtures have no increased allocation; simple one-binding
allocator rounding gives0saving.30multi-batch samples reproduce0..-256B actual
native delta. No RSS/JSheap benefit claimed from native row-size alone.

Next6balanced targeted triples of original tuple/attachments/batch, eachdefault3:
before/control both identical session-set-baseline, after tuple-state-packed-order.
No source/test/profile/build work during timings. Target pass is not retention;
complete ALL7 guard still required and then immediate official ALL7READMErefresh.

tuple-state-packed-target completed54 processes, source63/46/3 exact.276primary
and828ordinal timing rows compared against both identical controls, with one
independent null.20joint>5%improvements; no joint primary mostly/all flag in
Tuple or batch. One joint6/6 primary loss: ranges/6000 attachments+6.58/+9.73%,
paired+7.29/+8.43%,IQR3.38/9.64pp. Enabled6000replace/apply are joint5/6 concerns;
no joint6/6 ordinal row; four joint5/6 ordinal flags all attachments. Null controls
also show large apparent losses (e.g disabled6000apply+36.54%); do not infer every
flag is causal or dismiss candidate flags as noise. Full raw/ordinal/combined
triple analysis retained under tuple-state-packed-target-{suite}-{ab,cb,ac}-*.
Final runtime_values canonical name changes include the unmerged Span vector helper,
so a changed function hash alone is not proof of extra traversal work.

Resolve attachment flags with6additional balanced triples of the ORIGINAL full
attachment suite, default3, unchanged fixtures/sizes/methods/source/builds. Tag
tuple-state-packed-confirm. Before/control identical accepted code, after exact
current frozen candidate. Preserve all original bad observations; pool matched
runs explicitly only for this remeasured domain, not duplicated other suites.
No optimization accepted or README refresh; no tests/build/profiles during timing.

Attachment confirmation completed18 original processes and source63/46/3 remains
exact. Analysis-only pooled aliases preserve every raw byte and SHA provenance,
6original+6confirmation pairs (no other suite duplicated).88primary/264ordinal:
no joint all12 or >=10/12 flags; range read now+3.90/+5.63%,paired+5.98/+3.89,
IQR6.73/7.13pp, slower9/10of12, joint9. Enabled6kreplace remains+12.22/+10.71%
with20.56/23.29pp pairedIQR; apply+34.85/+6.67%with68.78/13.80pp IQR. These are
unresolved mixed observations, not proof of no regression or grounds to accept.
Original-suite100us CPU profiles attribute~19.75%/17.51% of attachment API self
samples to native calls; adaptive call counts prevent total-time comparisons.
JS allocation/lookup dominates; no direct ABI semantics difference on ordinary
Footage is inferred. runtime_values865lines/48loads/24stores unchanged, only the
unmerged Span helper's canonical name changes. No optimization accepted yet.

New evidence-backed simplification visible-read: find_frame(position,false)
returns a positive visible owner (head/tail/gate or weighted find, which returns
only remaining<positiveWeight). First frame is within that fragment. If any
requested range remains after consuming it, that fragment is exhausted; every
later linked fragment starts at its own fragment_start, even across hidden masks.
Therefore the carried excess is alwayszero. Remove the repeated int64 subtract/
max carry expression. The same invariant makes the positive-fragment count clamp
and if(count) redundant (remaining>0, available>0). Preserve tuple branch,
endpoints, range/error handling, Footage positions, links and emitted spans.
No equivalent archived attempt found. No new fields, layout, allocation or helper.
This removes native traversal work identified in the profile; pointer walk stays
dependent (no invented SIMD/MLP speedup). Inspect final linked loads/instructions,
all public range/mask/high-coordinate tests and211938strict invariants before any
timing claim. Freeze original packed candidate separately; keep every earlier
unfavorable observation. New source invalidates reuse of candidate timings.

tuple-state-visible-read freezes the8Bbinding/COW candidate plus the proven read
invariant cleanup. Only runtime_values changes vs packed control:865->804WATlines,
loads48->47,stores24same,vectors0same, no added functions. No SIMD speed claim.
RawWasm130785->130710(-75),minESM186599->186481(-118),gzip64707->64666(-41),
Br53926->53907(-19); CJSmin189583->189465(-118),gzip65056->65018(-38),
Br54334->54220(-114). Actual file sizes/artifacts all retained. Native/Wasm glue
also shrinks. Root production compiler/minifier/flags unchanged.
512publictests,152availablecompatpass; knownlocalFirefox absence unchanged.
211938strict invariants plus15624 candidate Array/text range-oracle assertions
pass. The latter also compare original accepted and packed-control builds
(total46872assertions across3programs), including masks, replacements, clipped
range ends and repeated binary hydration. Values, Gossip and future snapshot
output remain exact. No test expectations weakened. No optimization accepted.

Next complete guard6balanced triples ×ALL7original suites ×default3 runs:
before=session-set-baseline, packed=tuple-state-packed-order,
after=tuple-state-visible-read. Packed is a mechanism control, NOT an identical
null. Before/after is the complete acceptance comparison; packed/after isolates
read-work deletion. Previous original null-control runs remain separate evidence,
not falsely relabeled as this run's null. New source means no candidate timing
reuse. No source edits, builds, tests or profiles during timing. After any accepted
change immediately run ALL7official root README-refresh benchmarks.

tuple-state-visible-full completed126 processes, source63/46/3 verified exact.
All763primary/2802ordinal/1002space observations preserved for before/after,
packed/after,before/packed. Before/after67improve>5%,54worsen>5%,4all-pair losses;
packed/after54/71,8all-pair losses; before/packed60/64,5all-pair losses.
No space increases. Lifecycle80rows:13improve>5%,3worsen>5%, no all6 loss.
Full-lifecycle means acrossrun medians:values-4.12%,sequence-3.46%,create-2.47%,
apply.random-1.60%; other edit/value aggregates within~3.1%. Early3run values
-5.50% is superseded by final6run-4.12%, not cherry-picked. No rank claims.

Four acceptance flags vsbefore: textstring1MiBapply+6.16%(paired+4.73,IQR1.90),
individual/random.words decode+8.78%(paired+13.66,IQR19.28),
individual/concurrent.mixed encode+6.92%(paired+12.20,IQR10.60),
batch/causal.mixed encode+11.75%(paired+12.37,IQR4.05). Allslower6/6.
Packed mechanism control also has causal.mixed encode+9.88% vsbefore; do not
claim all observed non-local effects come from read traversal. Preserve all
unfavorable rows; current candidate remains UNACCEPTED.

Resolve with6more balanced original text+batch triples, default3/defaultsizes,
tag tuple-state-visible-confirm. Same before/packed/after programs and controls,
no source/build/test/profile changes during timing. Each original bad case stays
in the analysis alongside the matched additional cohort; pool only remeasured
suites, no duplicated other-suite observations. Complete matrices remain intact.
No officialREADMErefresh until acceptance; no commit/push/PR/agents/goals.

Full+confirm text/batch pooling preserves every original report and SHA provenance,
12matched triples, other suites not duplicated. Original batch flags shrink to
+0.96% random.words decode,+1.91% concurrent.mixed encode,+4.86%causal.mixed encode.
Other uncertain batch rows remain (append receive+7.8%,encode+11.2%,10/12directions,
wide15.1/11.2ppIQR). These are external MessagePack phases, not direct librarycalls:
benchmark/batch/index.ts183..187 only maps encode/decode over authored Gossip.
No format/data change or claim of improved codec timing; no benchmark tampering.
Text1MiBapply remains+5.53%,928.81->980.20ns (+51.39ns),11/12slower,
paired+4.73%,IQR2.84pp. This is a real unresolved acceptance concern. No acceptance.

New small source-backed refinement whole-text: existing readText already returns a
whole immutable string without slicing, but first computes a more general bound
check and reloads the same span start/length. Within the existing typeof-string
single-span path, cache both numeric words, test start0&&length===source.length
first (which proves bounds), then apply existing bound/slice/detachment checks to
partial spans. Non-string fallback untouched, no helper/state/new API or clone.
No observable callbacks occur during Uint32Array index/primitive-string length
reads, so caching/reordering preserves supported semantics. Do not retry the old
single-span/generic-loop unification: it reduced622B readText to445B, enabled
inlining into readResult and regressed mixed batching. This preserves that split;
inspect actual V8 bytecode/inlining boundary, all artifacts/outputs and full tests.
NativeWasm remains byte-exact to frozen tuple-state-visible-read.

whole-text refinement frozen as tuple-state-whole-text.512tests/typecheck,
211938strict invariants,15624candidate Array/text range assertions and152available
compat pass; knownlocalFirefox absence unchanged. WasmSHA EXACT to visible-read:
c70b2d11470efcb6e6e29a439f038d0a86c32ad594989ad04977e070e61cbc00.
Current V8--print-bytecode readText622->580B; --trace-turbo-inlining reports
readText not considered for inlining in BOTH builds, preserving the old safe
caller boundary. No SIMD/ILP claim for byte-identical native module.
Vs visible-read:minESM-7B,gzip-12,Br+4;CJSmin-7,gzip-5,Br-28. RawJS+25B explicitly.
Vs accepted:minESM186599->186474(-125),gzip64707->64654(-53),Br53926->53911(-15);
CJS189583->189458(-125),gzip65056->65013(-43),Br54334->54192(-142). No format changes.

Next6balanced targeted triples, ORIGINAL text/batch/attachments/default3:
before=session-set-baseline, read=tuple-state-visible-read,
after=tuple-state-whole-text. Read is a mechanism control, NOT a null. This isolates
only cached-span/full-string check ordering; all native/body/tuple data unchanged.
New JS means prior candidate timings cannot stand in for its full guard. If target
passes, extend to remaining4original suites on the SAME frozen programs, preserving
all source/provenance (not rerunning/cherry-picking successful target rows). No
source edits/tests/builds/profiles during timing. No acceptance or README refresh.

Whole-text targeted comparison completed six matched triples across the original
text, batch and attachments suites (three original runs each). All302 primary and
906 run-position rows retained. Before/after has no >5% primary loss slower in
all six pairs. Neither primary nor ordinal matrices have a >5% loss slower than
both controls in all six triples. This is not a regression-free conclusion:
single.range/100/values.attached is +13.42% against before, paired +15.77%,
IQR22.32pp, slower5/6; +27.70% against read, IQR18.84pp, slower6/6.
Text1MiBapply is +12.50% against before, paired +9.14%, IQR38.94pp, slower3/6.
The previous candidate's +5.53%/11of12 result is not replaced or hidden; these
are new-program observations and the wider variation needs investigation.

Extend the SAME frozen before/after programs with six balanced pairs for the
remaining original lifecycle, throughput, tuple and words suites, default3 runs.
Tag whole-text-full; target-suite reports retain tag whole-text-target.
Source63/dist, benchmark/scripts46 and config3 files verified exact before the
extension. No null control in this extension. Complete all-seven-suite comparison
must use explicit per-suite provenance; do not substitute old-candidate timings.
No acceptance yet, no official README refresh, no commit/push/PR.

Whole-text full guard completed six pairs for the remaining four suites. Combined
with the unchanged target reports, all763 primary,2802 ordinal and1002 space rows
are present. Exact63 source/dist,46 benchmark/script and3 config files verified
after timing.71 primary rows improve>5%,157 worsen>5%;7 primary and66 ordinal
rows are >5% slower in every pair. No space increase. Primary persistent losses:
tuple2 values+15.22%(paired14.91,IQR19.44pp), binary append apply+8.32%
(6.88,4.80), binary random decode+12.37%(8.13,11.54), throughput10k create.sequence
+13.27%(9.12,7.14),5k value.head+6.79%(6.53,4.62),1k values+16.53%(14.32,13.51),
5k values+12.76%(13.14,17.13). This version is REJECTED, not regression-free.
No assertion that all seven effects are causal merely from their directions;
the tiny JS refinement has no demonstrated system benefit sufficient to retain
the uncertainty/cost. Raw matrices preserve all unfavorable observations.

Final lifecycle80-row helper:17 improve>5%,2 worsen>5%, no all6 loss; create+0.16%,
sequence+1.90%,values+1.02%,insert.head-5.66%,other edits-0.59..-2.87%,apply-0.05%.
This supersedes the explicitly retained3-pair midpoint (create+7.99%, etc.).
Full ordinal guard is separate and includes all three internal runs/checkpoints;
the helper is not a substitute for it. No external ranking claim or README refresh.

Return to the smaller isolated tuple-state-packed-order hypothesis, removing both
the JS full-text refinement and the native values work-deletion probe. Its frozen
all7 guard already exists (tuple-state-visible-full before/packed);60 primary wins,
64 losses>5%,5 all6 flags: disabled6000 attachments+54.80%(paired36.32,IQR48.02),
throughput5k merge.insert+5.19%(3.57,0.97),20k values.head+10.90%(6.63,6.36),
individual prepend encode+6.28%(8.38,5.89),batch causal.mixed encode+9.88%(9.63,7.30).
Additional matched batch/attachment cohorts of the exact packed program exist;
pool those with explicit provenance and resolve the two throughput flags with
additional original default-three-run throughput pairs. Do not retain/refine the
rejected text/values changes based on aggregate lifecycle improvements.

Isolated tuple program pooled analysis (`analyze-isolated-tuple.mjs`) retains all
existing matched exact-program reports: tuple12 pairs, text12, batch18,
attachments18. SHA256 provenance lists every analysis-only alias. No visible-read
or whole-text candidate observation is attributed to the packed program. Tuple88
primary rows have1 >5% win and0 >5% losses. Batch100 rows have8 wins/2 losses;
attachments88 have16/15. No all-pair primary loss in these extended domains.
However text still has 1MiB insert+11.17%(367.60->408.65ns), paired+7.17%,
IQR13.69pp, slower11/12; array1024 apply+9.13%, paired7.59%,IQR14.15pp,10/12.
Both unfavorable source/control contexts remain retained. Further expensive
confirmation is not justified for the small0..256B observed saving. The isolated
tuple state/packing family is also REJECTED as inconclusive, not accepted on a
direction-count shortcut. No claim that these non-local flags establish a unique
causal mechanism. Return all five experimental source files/artifacts together to
the exact accepted session-set-baseline; retain the two valid public snapshot
regression tests. Do not mix the8B native binding ABI with the old JS state mask.
No additional timing round started; no official README refresh due.

## Tuple mutually exclusive payload — hypothesis

Full tuple-state family restored to exact accepted source/artifacts63/46/3 at
04:31UTC; typecheck and all512 tests pass after restoration. Fresh single-owner
native baseline has36 cold/warmed samples (six fixtures,three repetitions),
tuple-version-owner-before.json. Fixed4 warm640B, removed4 warm920B, dynamic4
warm2688B, sparse one-key2448B. Existing fresh accepted all7 baseline remains valid;
no benchmark/helper/compiler/runtime/config change. No new acceptance.

Audit all four Tuple::add callers: insert/insert_batch produce unit positives;
remove produces unit masks; apply accepts externally checked unit coordinates.
Reader::append_coordinates also enforces +/-1 and zero positive anchors, including
trusted hydration. Projection::apply clears negative Footage before Tuple::add.
Thus positive Versions need Session/start/index and two Footage words, while
negative Versions need Session/start/index and two target-identity words. Those
payload pairs are mutually exclusive. Preserve full32-bit identities, times,
indices, binding tokens, offsets and next links. Use one two-Word payload, a
removal bit alongside the existing final string flag byte, and materialize the
six canonical coordinates only for snapshot export. Expected Version40->28B,
without a union, new container, table, retained field, public data or JS ABI change.
Positive spans keep the same three-word ABI; aligned state stays a whole low byte.
Live positive erasure may clear payload[0], but its canonical anchor stays zero;
negative payload identities are never erased because negative Versions are inactive.

This differs from December3 Version36 attempts: no masked traversal links, changed
sentinels, Slot layout, cached heads, truncated public fields or shared Binding8 ABI.
Unit diff is an established tuple rule, not a new limit. Compaction, arrival order,
winner promotion and all canonical/wire words must remain exact. Capture final
Wasm sizes and generated add/erase/sequence code before expensive timings; reject
at the artifact gate if reconstruction grows bundles without demonstrated benefit.
SIMD: smaller contiguous Version copies may lower existing memory traffic; do not
claim vectorization without final Wasm. ILP: canonical reconstruction adds selects
in export; inspect them. MLP: candidate chains remain dependent, no new streams or
unrolling proposed. Measure actual owner bytes and immutable snapshot/replay output,
not sizeof alone; no JS-heap/RSS or document/update-size improvement assumed.

Initial build correctly found the new28B row but failed an overlooked second old
40B static assertion. Consolidate the assertion (28B Version,12B Binding); no
old/stale artifact was frozen or measured. Successful full build frozen as
tuple-unit-payload, source63/benchmark-scripts46/config3 exact. No TS change or
ABI state-mask change. All512 tests pass;211938 strict public differential/future/
directory/full-u32/ACK assertions pass;152 available compatibility checks pass,
sole known local missing Firefox binary unchanged. No coverage gate/test weakening.

36 fresh paired cold/warmed single-owner cases preserve exact binary snapshot
hashes. Fixed4 warm640->592B(-7.50%); fixed4 removed warm920->816B(-11.30%);
dynamic4 2688->2640B(-1.79%); sparse single index2448->2432B(-0.65%). All three
repetitions agree.27 larger native-owner cases also preserve numeric/binary hashes:
fixed100 Versions9296->7760B(-16.52%),fixed1000 66640->54352B(-18.44%),
dynamic1000 67920->55632B(-18.09%); prepend/random ordinary owners unchanged.
Sparse100 274232->272696B(-0.56%), sparse pages dominate. No RSS/JSheap claim.

Artifact gate: native130785->130779B(-6),rawESM235755->235707(-48),
minESM186599->186550(-49),minCJS189583->189534(-49),min-gzipESM64707->64677(-30),
CJS65056->65029(-27),min-BrESM53926->53912(-14),CJS54334->54249(-85).
Countermetrics: raw unminified gzipESM+4/CJS+2B; raw Wasm gzip+8B,glueBr+2B.
No assertion that every encoding shrinks. All original serialization bytes remain
exact in differential and owner fixtures; no document/update-size saving assumed.

Final-code inspection first requested a nonexistent session-set-baseline.wat.
Correct by checking its Wasm SHA equals the existing accepted
admission-claims-shared-set artifact (5e1fd02f42883cbc55128160228d14de63ec7f860155a2ac4f373445904530f0)
and using that exact accepted disassembly/symbol map. Final Tuple::add291->328
WATlines,23->22loads,22stores unchanged,vector occurrences6->2; new Version-growth
helper162lines (name changes can reflect type specialization). Erase803lines and
55loads/46stores unchanged. Snapshot export13551->13638lines,stores316->328,
loads743->745; coordinate materialization has a measurable generated-code cost.
runtime_values865lines/48loads/24stores unchanged; no fake SIMD/MLP speedup claim.
Dispatch9729->9553lines and extend1945->1796 show non-local specialization/inlining
changes, requiring the full-suite guard. Source-level layout savings alone are
insufficient. Next six balanced original tuple+words pairs/default3, then the
other five original suites if viable; no source/build/test/profile work during
timings. UNACCEPTED; no official root README refresh yet.

Six balanced original tuple+words pairs completed(default3), root63/46/3 exact.
Tuple88primary rows have13 >5% losses slower in all6 pairs; ordinals264 have10
such flags. Include ordinary Projection controls:2values+12.67%,4emptycreate
+11.85%,4sequencecreate+12.94%,8batchinsert+14.38%,100emptycreate+17.21%;
tuple4/8emptycreate+11.90/+11.56%,8sequence+10.24%,others in full matrices.
Words56primary/168ordinal: numeric concurrent decode+29.83%(paired25.38,
IQR17.33pp) slower6/6; no all6 ordinal flag. No acceptance or full-suite claim.
Keep all unfavorable reports; these cannot be excused by the memory savings.

Actual original tuple CPU profiles(default3/defaultsizes,100us) captured for both
programs, excluded from timing comparisons. Sampled ancestry shares nativecreate
45.96->47.46%,values47.66->46.19%,sequence50.93->51.13%; JS and native both
matter. insert_batch occupies4.20->6.20% of insert ancestry samples, but adaptive
call counts/warmups prevent inferring a50% slowdown from that share. These profiles
do not uniquely explain every ordinary Projection flag. Store per-API ancestry
and raw profiles in tuple-unit-profile-*; no artificial benchmark substituted.

Final Tuple::add disassembly confirms a48B stack frame containing the temporary
28B Version before the vector insertion, followed by its transfer. New refinement:
construct Version directly from the existing Insertion/shared arguments with
noexcept emplace_back and keep its returned reference for linking. slot() may
allocate a page but never reallocates versions, so that reference stays valid.
No representation, tuple rule, wire field, flag, capacity or allocation policy
changes. This tests removal of a concrete temporary/copy. Earlier Version36 direct
construction failed its artifact gate; this differs in the28B mutually exclusive
payload and full32-bit links, but must still pass its own artifact/test/timing gate.
Do not attribute old timings to the new program or assume source deletion speeds
it up. Recheck final generated stack/copy, artifacts, exact ownership/convergence
and targeted/full guards before retaining anything.

Direct-emplace artifact gate FAILS: native130992(+207B),minESM186832(+233),
gzip64818(+111),CJS65170(+114),BrESM54022(+96),CJS54287(-47). Relative to the
aggregate28B program this adds213B native,282B minified. Tuple::add now491lines,
34loads/28stores/0vector occurrences versus aggregate328/22/22/2; the162-line
growth helper is inlined rather than proving fewer total operations. No target,
full guard or correctness claim for this refinement; reject it before costly runs.

Next minimal refinement restores the aggregate28B program, then orders its fields
as payload[2],index,session,start,next,state. Index/Session/start then sit at the
same8/12/16 offsets as canonical Coordinates, with all three common words
contiguous in source and destination; the previous28B row scattered source
12/16/8 into destination0/4/8. This is a source-backed copy/locality experiment,
not an arbitrary constant permutation. Footer remains24 and links stay full32.
Negative payload's first20bytes now match the canonical five-word prefix;
positive payload still contains Footage, so DO NOT reinterpret Version as
Coordinates or expose the next link as diff. Canonical export still explicitly
reconstructs the unit sign/zero positive anchor. No new helper, flag, capacity or
allocation. Verify actual contiguous/vector copy lowering, sizes and all outputs;
then timing, without assuming rearranging members itself improves performance.

Prefix28 gate: native130771(-14),minESM186548(-51),gzip64673(-34),CJS65026(-30),
BrESM53923(-3),CJS54252(-82) versus accepted. Against aggregate28 native-8B,
minified-2B; add328->326lines but loads22/stores22/vectors2 unchanged, sequence
13638->13632lines/stores328 unchanged. The intended wider copy is absent: the
common index/Session/start is only three words, so retaining a smaller artifact
does not establish the needed performance recovery. No new timing/full-guard
claim. Reject prefix28 as an insufficient refinement of the failed28B program.

Next representation keeps the full signed diff word and original four flag bytes,
using32B Versions: payload[2],index,Session,start,diff,next,state. Unlike28B, its
four common coordinate words index/Session/start/diff are contiguous16B at the
same offsets8..23 as the input Coordinates. A32B row also has a power-of-two
stride, avoiding28B multiply/address and partial-row copies. This is a concrete
SIMD/copy hypothesis from the failed28B disassembly, not a random member/constant
search. Expected20%less Version storage versus40B, less than28B's30%, but no
removal-bit extraction or synthesized unit diff. No link masks/Slot changes.
Reconstruct canonical coordinates with a legal object-byte copy of the exact24B
prefix, clearing the first two fields only for positive Footage payloads. Static
offset assertions must establish every corresponding field. Never reinterpret
the payload directly as public anchors. FootageState stays a whole aligned byte
at28; originalJS0xffpreservation still applies. No public unit-limit added;
existing diff is retained at full width. Gate final vector copy/stride/code sizes
before correctness and another targeted measurement. No acceptance/README refresh.

Payload32 artifact gate also FAILS: native131115(+330B),minESM187034(+435),
gzip64851(+144),CJS65203(+147),BrESM54051(+125),CJS54402(+68).
Expected SIMD appears (add6->8vector occurrences; sequence20->24), but adds
generated work overall: add291->456lines/23->28loads/22->28stores with growth
inlined; sequence13551->13612lines/743->753loads/316->322stores. Existing values
and ordinary insertion counts unchanged. Wider instructions alone are not a win.
Reject at the artifact gate, no correctness/runtime/memory acceptance claim for32B.
All mutually exclusive payload28/32 variants are unaccepted. Restore ONLY five
experimental C++ files plus generated artifacts to exact accepted session baseline,
preserving every earlier accepted/user change and two valid snapshot tests.

Profile also rejects a speculative JS input-reservation cache as the next target:
runtime_reserve self-samples are only0.276% of accepted create ancestry and0.283%
of call ancestry (candidate0.176/0.329). Dedicated insert/value/values/sequence
paths show0suchsamples. Native input already uses make_unique_for_overwrite,
not vector zero-fill; no initialization work exists to delete. No cache/code added.
Source review also finds structural_count explicitly distinguishes linked nodes
from possible allocated exception debris (earlier dense-collection hypothesis),
so do not replace it with strips.count without proving that required invariant.
Prior page32/64/128 and page256-emplace experiments were already rejected Dec2/3;
do not repeat those page sizes as new hypotheses. Continue from accepted runtime.

## Strip flags within the existing directory-reference word — hypothesis

Tuple-payload family fully restored; accepted63source/dist,46benchmark/scripts,
3config exact at05:24:24UTC. No accepted change or root README refresh today.
Read the current Strips/Traversal sources before choosing storage: block_root
contains a DIRECTORY record index, not a canonical Strip index or public value.
The directory capacity is bounded by TraversalLayout::capacity and wasm32 arena
bytes; even UINT32_MAX/64 possible rows require far fewer than2^24 directory
records. A compile-time bound must establish this. All full32-bit canonical
Session/start/anchor/effect/index values remain untouched.

Test a4B directory reference containing one fully initialized Flags byte at offset0
and a24-bit directory index above it. Seven flags fit in that byte, including
two-bit FootageState; reserve its last bit as initialized zero. Canonical arena
identity shrinks36->32B, all8 existing4B lanes remain, total node storage68->64B.
No separate Flags allocation/lane or cached pointer is added. Preserve original
identity/subtree_tail pointers and EVERY existing Strips/Projection header offset.
This materially differs from the rejected65B-row flag-byte family: remove its
extra byte lane/copy and pointer derivations, not merely retry its layout.

Use the already tested flag-aware algorithm adaptations from strip-flags-word,
whose pre-experiment src matches current accepted src byte-for-byte; never import
its old generated artifact. Flags(Index) returns the byte inside block_root;
Traversal reads/writes ONLY the index bitfield, preserving flags. Arena growth
already copies the whole4B directory lane, so it carries both without another copy.
Fresh-node construction must create DirectoryRef directly and skip constructing
an overlapping Word in that lane (lifetime/aliasing requirement). Flag-pointer ABI
is aligned at DirectoryRef byte0; JS must preserve all but its low2 state bits.
Tuple Binding12/Version40 and public formats stay unchanged.

Expected actual node allocation savings4B per reserved slot, potentially less
copying/zeroing and better32B identity copies. Risks: added shift/mask per directory
index, flags/ID interference during rebuild/split/growth and snapshot COW, bitfield
initialization, changed cache streams/code layout. SIMD: inspect final32B copies;
ILP/MLP: identity/flag columns can be independently addressed for a known node,
but next-node walking stays dependent; no claimed parallelism without final code.
Gate layout/artifacts, all512/strict/public state-pointer invariants and actual
allocator before original targeted/full benchmarks. No runtime bound check or
new public limit; no acceptance on sizeof, SIMD presence or targeted subset alone.

Directory flags source audit/build rejects this hypothesis before any artifact or
timing evidence: generic hydration ALSO borrows block_root for a canonical Strip's
last resolved FRAGMENT index (create.cpp97..109), not just a directory record ID.
The initial compile fails on those still-wide references, exposing the incomplete
bound; a nested flags[] conversion also remains. Do not merely add .index and
silently truncate it. Bulk hydration reserve is NOT always power-of-two, and can
materialize additional fragments, so a25-bit bound is not established by a supposed
geometric-capacity invariant either. Seven flags plus the required full private
index do not fit the tested one-word representation. No extra Frame-start masks,
proxy layer, side tables or limit are added to rescue it. Preserve source-only
prototype separately, explicitly FAILED BUILD/NO ARTIFACT; restore all19 modified
source files to exact accepted state and rebuild. No accepted change or tests/
performance/memory/size claims for this directory packing attempt.

## Standalone writer inactive dictionary with preserved layout — hypothesis

All19 directory-prototype source files and artifacts restored;63/46/3 exact at
05:47:26UTC. No successful optimization retained today. Review Dec7 grouped
writer-state and empty-dictionary attempts before selecting this change: both
removed ownership and SHRANK false writer60->20/48B. The narrow48B variant kept
true bodies exact but changed false predictor offsets and grew batch-end code;
its later full guard had unresolved non-local losses. Do not retry that layout.

New materially different implementation replaces ONLY false's never-used WordTable
with an uninitialized std::byte array of exactly sizeof(WordTable), explicitly
aligned to alignof(WordTable). True still owns the original table. No helper/type,
cache or extra retained field. Both objects remain60B and every field offset stays
original. This deletes unused map construction/destruction/EH work without the
false field/frame relocation. Inactive bytes are never read by any false codec
method; dictionary-only code is under if constexpr. Existing predictor/run fields,
all assignments, output words and public behavior remain untouched.

This is a work/code deletion hypothesis, not a retained owner/RSS or data-size
improvement. Source review confirms all false codec sites lack dictionary use.
Final Wasm must show removed initialization/cleanup and EXACT standalone append
and true codec bodies; inspect batch-end countermetric rather than assume layout
preservation prevents it. SIMD/ILP/MLP algorithm and byte stream stay unchanged.
Gate layout/generated artifacts first, then all correctness and full-suite guard.
If the intended distinction from rejected variants is absent, reject rather than
spend another expensive timing round. No acceptance or official README refresh.

Inactive-layout build confirms false60/true60 via the original em++ LLVM sizeof
probe (writer-inactive-layout.ll). Native130617(-168B),minESM186399(-200),
gzip64568(-139),CJS64920(-136),BrESM53881(-45),CJS54208(-126).
Raw/glue sizes also shrink; countermetric raw Wasm Brotli43031->43033(+2B).
Native canonical comparison changes ONLY4bodies: expose_binary1898->1677lines,
loads93->82/stores94->82; snapshotattachments stores63->61; binaryinsert449->399,
loads27->25/stores44->40; batchend1406->1531,loads70->79/stores71->77 remains a
countermetric. No new function. All standalone append AND true codec/sequence
bodies are now exactly canonical-identical, including original field offsets,
unlike the previous48B variant. This verifies the intended source distinction;
it does not assert every call got faster or dismiss batch-end cost.
Root frozen writer-inactive-layout; one source header plus generated artifacts.
Require current512/strict/availablecompat/exactowner+byte checks, then original
words/batch default3 six-order triples with independent accepted-code nullcontrol.
No source/heavy work during timing and no acceptance before complete all7 guard.

Inactive-layout correctness passes512 tests and211938strict invariants;152available
compatibility checks pass, sole known missing local Firefox unchanged.48paired
native-owner observations (four fixtures,cold/64warm,three repetitions) are exactly
equal; no owner-memory saving claimed. Source/dist63,inputs46,config3 exact at
05:54:55UTC. Original words/batch/default3 six-order triples start with before and
control both independently timed session-set-baseline, after=writer-inactive-layout,
tag writer-inactive-target. No source edits, builds, tests or profiles during timing.
Predefine prior full-guard flags attachments/disabled100/values.attached.text and
throughput25k/values.head for later full-suite review; target passes alone cannot
accept. No changed timing methodology and no borrowed old-candidate measurements.

Inactive-layout target completed six matched triples, all156primary/468ordinal
rows retained. No >5% primary row slower than both independent null controls in
all6 OR5/6 triples. No all6 joint ordinal loss; numeric concurrent sequence run1
is +14.27/+13.74%,5/6 and6/6 slower respectively,paired10.45/10.63,IQR10.38/31.21pp,
unresolved. Six primary >5% apparent losses occur in the identical-code null
comparison itself (e.g.binary prepend decode+23.96%,batch prepend apply+24.49%);
do not interpret direction counts alone as proof of causal regression or neutrality.
Root63/46/3 exact after target at06:04:39UTC.6joint>5% primary wins,41ordinal.

Extend the SAME frozen before/control/after programs with six balanced original
three-run triples for lifecycle,throughput,tuple,text,attachments; tag
writer-inactive-full. Preserve two independently timed accepted-code controls for
the full guard as well; no expensive additional full subset repeat is assumed.
words/batch reports keep writer-inactive-target provenance. Complete all7 primary,
ordinal/checkpoint and space matrices remain mandatory; no source/heavy work
during timings. No acceptance or official README refresh until resolved.

Inactive-layout full extension completed90 processes, all6triples/all5remaining
suites, root63/46/3exact at07:37:24UTC. Combined explicit-provenance fullguard:
763primary/2802ordinal/1002space observations for EACH of three comparisons.
Before/after101wins>5%,103losses>5%,3all6single-control primaryflags;control/after
127/100,4flags; identical-code null93/122,12flags. No primary >5% loss slower
than BOTH controls all6.52joint>5%primarywins;204ordinal. All1002space rows EXACT.
No claim of a universal speedup or a causally proven regression from sign counts.

Four all6joint ordinal flags remain UNRESOLVED: text run1 array1024insert
+24.83/+13.88%(paired13.88/11.66,IQR18.71/16.50pp); throughput run2/1000apply.insert
+10.93/+18.56%(13.78/16.65,IQR6.71/7.92);run2/1000apply.remove+9.55/+10.83%
(11.47/9.76,IQR9.37/5.30);run0/10000values.tail+21.37/+13.60%(23.85/11.68,
IQR10.37/12.12). Other joint5/6 rows preserved, not hidden. Primaryjoint5/6:
text1MiBmiddle.replace+5.47/+5.42%,1000apply.duplicate+5.95/+8.13%.
Predefined old25kvalues.head-0.95/+3.41%(3/6directions each); disabled100attached
textvalues+6.12/+25.24%(3/5directions,IQR67.46/42.87) mixed; original words run1
numericconcurrent sequence concern still+14.27/+13.74%(5/6,IQR10.38/31.21).

Final lifecycle80-row helper:14wins>5%,4losses>5%, noall6helperloss;
full-lifecycle apply-1.87%,create-4.03%,sequence-5.22%,values-1.13%,
insert.random-3.75%,remove.head-2.93%,otheredits~ -1.74..+1.93%. These are aggregate
medians, not substitutes for the full ordinal/checkpoint guard. No external ranks.
Source unmodified throughout; observation used driver stdout polling after the
initial small stage-file reads, with no build/tests/profiles during any timings.

Resolve by six additional balanced before/after pairs of the SAME programs for
the ORIGINAL text,throughput,words,attachments suites, default3/defaultsizes.
Tag writer-inactive-confirm. One independently timed accepted comparator per new
candidate, no newly duplicated null; original full six triples remain intact.
Pool ONLY remeasured domains with byte-exact SHA-provenance aliases. Other domains
retain the original complete six-pair guard, never duplicated to imply twelve.
No source refinement while this decision remains unclear; no acceptance/README
refresh until these flags resolve. No timing input/order/case edits.

Confirmation completed48 original processes, default3/defaultsizes, root63/46/3
exact08:31:43UTC. SHA-provenance aliases pool ONLYtext/throughput/words/attachments
to12matchedpairs(531primary/1593ordinal); tuple/lifecycle/batch retain original
full6-tripleguard, not falsely duplicated. No all12 >5% loss, but absence of
that extreme is not enough: throughput run2/1kapply.remove remains+8.77%
(1439.01->1565.215ns),paired6.68%,IQR10.68pp,slower11/12;apply.insert+9.98%
(1432.245->1575.13ns),paired8.65%,IQR14.96,10/12. Text1MiBcreate+9.55%,10/12;
itsrun1+13.07%,11/12. Otheruncertain rows remainfullyrecorded.
Original textarray1024insert ordinal shrinks+24.83->+17.05%,9/12directions,
wide23.95ppIQR;10kvalues.tail+14.25%,7/12,IQR32.01;numericconcurrent sequence
+5.51%,7/12,paired2.91,IQR11.11. Olddisabled100attachedtextvalues+1.37%,6/12,
paired-2.72%,wide66.39IQR. Do not select only these improved concerns.

Decision: REJECT writer-inactive-layout as insufficiently resolved for only139B
gzip saving and no retained-memory/data saving. This does not claim each non-local
flag is uniquely caused by the four changed native bodies. No further expensive
confirmation for this small effect; restore its single exact accepted header,
touchmtime,fullbuild,verify63/46/3. No accepted change or root README benchmark
regeneration. All source variants, positive/countermetrics,rawfullguard and
confirmation reports retained; no testsweakened or benchmark input changed.

Writer rollback completed and exact accepted63/46/3 verified08:42:16UTC.
Additional snapshot-coercion diagnostic found a correctness counterexample to
the earlier claim that Binding.owned is derivable solely from FootageState.
String coercion can reenter removal after native snapshot capture but before
JS conversion completes. Accepted eager revocation preserves abc; frozen
tuple-state-packed-order exports a NUL in place of b, numeric and binary.
The ordinary control stays correct. Keep eager revocation and independent
ownership semantics; do not revive the rejected representation unchanged.
Four public regression cases added; all516Vitest tests and typecheck pass.
Raw snapshot-coercion-edit.{json,log} and retained frozen source reproduce it.

## Visit occupied tuple registers without an intermediate vector — hypothesis

Tuple::occupied has one caller, Projection::remove, which immediately traverses
the returned vector. The actual loop allocates/grows a Word vector and stores
each selected index before removal can begin. Replace only this private helper
with a templated visitor, preserving all three selection paths and page order.
The callback adds only negative Versions: it cannot allocate pages or slots,
and erase changes only the currently visited register, so traversal storage
remains valid. No JS callback runs during the native operation. Empty/fixed/
dynamic/high-index/concurrent histories retain the same masks and clocks.

Expected: remove the temporary index allocation, writes, reads and free, with
no persistent or serialized size change. Risk: callback inlining into three
branches can enlarge code or inhibit loop optimization; gate final artifacts
first, then original tuple/default3 targeted pairs and full seven-suite guard.
SIMD: slot occupancy tests and mutation have dependencies, no assumed vector
benefit. ILP/MLP: no independent new streams claimed; the improvement deletes
the intermediate materialization. Inspect final linked Wasm for actual removal
of allocation and any duplicated mutation loops. Accepted source/full fresh
Dec8 baseline remains session-set-baseline. No other hypothesis combined.

Visitor artifact gate: native130785->129502(-1283B),minESM186599->184956
(-1643B),gzip64707->64201(-506B),CJSgzip65056->64551(-505B);
BrotliESM53926->53607(-319B),CJS54334->53891(-443B).
Final remove body2301->1055WATlines plus one shared308line callback,
not three copies. Combined staticloads116->85,stores112->72;vectors29->31,
which reflects surviving mask copies, not a new SIMD acceleration claim.
Ordinary remove code shares the smaller body; all unrelated runtime bodies
are canonical-identical except terminate/destructor symbol renumbering.
All516Vitest/211938strict invariants/190explicit sparse and conflicting tuple
range checks pass.152availablecompatpass;knownFirefoxbinarymissingonly.
48cold/warm native owner observations unchanged; no persistent-memory ordata
size saving claimed. Source63/46/3exact08:48:55UTC. Begin original tuple
default3 sixbalancedpairs before fullguard. No input/compiler/runtime changes.

Initial original tuple sixbalancedAB/BA pairs(default3) completed12processes.
88primary rows:4wins>5%,21losses>5%,4all6primary flags:ordinary2create.empty
+14.50%(paired13.09,IQR7.03pp),tuple2create.empty+11.11%(12.27,5.37),
ordinary2create.sequence+6.32%(4.34,5.83),tuple100length+5.98%(6.60,5.45).
All264ordinal rows retained:5all6flags, including unchanged duplicate/read
paths. Tuple8replace.random-7.07%(paired-6.04,IQR7.87,0/6slower),
tuple4replace-3.22%,tuple100replace-2.48%,tuple2replace+3.97%(5/6).
No causal attribution from a one-control cohort alone; previously identical
code nulls produced repeated unrelated flags. Fullguard will independently
remeasure all seven original suites with six balanced three-build permutations:
before and control BOTH accepted session-set-baseline, after candidate.
Fresh independent null runs, unchanged default3 inputs/settings. Retain all
original targeted data; no source refinement or acceptance until resolved.

Fullguard completed126processes exit0;root63/46/3exact10:37:45UTC. Each
comparison763primary/2802ordinal/1002space observations. AB138wins>5/75losses,
6all6primary flags;CB80/102,6flags;genuine identical-code null135/57,3flags.
Jointall6 primary enabled6000create.empty+14.87/+17.44%(paired19.23/12.11,
IQR9.21/7.16pp). Jointall6 ordinal checkpointup5kvalue.head/run1
+8.32/+13.58%(paired7.66/10.94,IQR2.46/8.13).45jointprimarywins>5%,249ordinal,
all1002space exact. Full unfavorable matrices retained, no universal win claim.
Earlier tuple2empty/hydrate/tuple100length flags DO NOT replicate in fullguard:
primary emptyordinary-10.91/-9.67,tuple-12.35/-9.62,hydrate-13.08/-6.77,
tuple100length-0.03/-3.43;initialsixpairs remain preserved. Tuple8replace
fullguard-2.95/-0.55%,not a stable7%claim. Other joint5/6 flags include
string64kremove,numericrandomencode,attachmentdisabled6kqueries/single.range
remove,individualprependauthor,batchcausalwordsencode,plus all ordinalmatrix.
Need resolve new primary/ordinal concern before acceptance. CPU profile original
attachment/default3 next, separate from acceptance timings; no source changes.

Original attachment/default3 CPU profiles collected separately100us, both source
programs unchanged, not acceptance timings. Constructor ancestry JScreate40.64
->40.95%,native34.33->34.67%,callJS15.59->15.39%. Similar distribution does
not establish or disprove empty-create regression; group includes hydration.
Adaptive calls/warmup prevent absolute time comparison from profile totals.
No changed native constructor/dispatcher instructions found by canonical final
Wasm comparison; do not infer timing equality or blame environment from this.

Independent confirmation: sixbalancedAB/BA pairs ALL7originaldefault3 suites,
beforeaccepted/afterSAMEvisitor. Complete second seven-suite guard resolves
all weaker flags alongside the twoall6 concerns, not a favorable-row subset.
Pool only actual twelve matched pairs via explicit two-cohort provenance.
Original independently timed null remains sixtriples, no artificial twelve-null
claim. Keep all raw reports, signed differences, ordinal/checkpoint metrics.

Visitor confirmation completed84processes exit0;root63/46/3exact11:46:31UTC.
Actual12matched fullsuitepairs:763primary/2802ordinal/1002space, allspaceexact.
77primarywins>5%,54losses;433ordinalwins,340losses. Repeated flags prevent
acceptance: disabled6000value.attached+24.81%(paired24.99,IQR20.84,11/12),
single.range6000remove+25.84%(22.90,22.30,10/12),causal.wordsbatchencode
+10.15%(8.73,14.17,11/12),individualprependapply+20.97%(9.49,18.97,10/12).
Initialemptycreateflagweakens+7.81%(9/12,wide16.64IQR),up5kvaluehead+3.56%
(11/12)butotherstrongerflagsremain. ALLflag/rawmatricesretained; no claim
that unchanged methods uniquely explain the source-level cause. REJECT this
firstvisitor program as insufficiently safe, despite506Bgzip savings.

## Visit resolved tuple slots directly — refinement hypothesis

FinalWasm prior visitor callback STILL calls Tuple::slot twice per occupied
register to obtain head and clear winner, after occupancy already found it.
Dynamic narrow scans also hash the same page for each index. Materially different
refinement: pass Slot& to removal, visit a clipped contiguous Slot span for
fixed storage, lookup at most two addressed pages for narrow ranges, and retain
page-admission order for broad sparse ranges. Negative add cannot reallocate
slot/page storage; only versions grow. erase still handles candidate chain
ordering and copy-on-write. No public/wire/persistent layout change.
Expected fewer hash lookups/native calls and same deleted temporary allocation.
Inspect for actual callback lookup deletion, byte-size effects and any duplicated
loops. SIMD occupancy/mutation stilldependent; contiguous slot scans improve
locality but no unverified vectorization/MLP claim. Early artifact gate then all
original public correctness/sparse ranges and fresh focused/fullsuite comparisons.
Prior rejected firstvisitor remains frozen; no acceptance/officialREADMErefresh.

Resolved-slot refinement build58087exit0/frozen tuple-resolved-visitor.
Native130785->129496(-1289B),minESM186599->184954(-1645),gzip64707->64224
(-483),CJSgzip65056->64576(-480),BrotliESM53926->53685(-241),
CJS54334->53933(-401). Compared with firstvisitor, native-6B but gzip+23/+25
andBrotli+78/+42: both countermetrics retained. Only runtime remove body
canonicalchanges:2301->923lines plus shared429line span callback. Combined
loads116->87,stores112->79;vectors29->31. CallbackhasZERO Tuple::slot calls
versus firstvisitor'stwo,span loop compiled once,notduplicatedperbranch.
No speed inference from these static counts.516Vitest/211938strict/190sparse
range checks pass,152availablecompatpass/knownFirefoxonly.48one-ownercold/warm
observationsunchanged. Source63/46/3exact11:50:14UTC. Start originaltupleand
attachments/default3 sixbalancedtriplesaccepted/candidatewithrealaccepted-code
nullcontrol;targetcoversactualdeleteworkandpriorlargeattachmentflags.
No acceptance until completefullsuiteguard/resolution.

Resolved target36processes completed0,source63/46/3exact12:11:53UTC.
Tuple88primary/264ordinal:nojointall6OR5/6>5%loss;4ordinaljointwins.
Replace tuple4-3.73/-3.39%,tuple8-4.17/-6.54%,tuple100-4.82/-5.21%;
tuple2+4.05/+2.86%(3/6slowerthanboth). Attachment88primary/264ordinal:
9primary/25ordinaljointwins,buttwoall6ordinalflags:run3disabled6000value.attached
+38.09/+33.38%(IQR78.69/21.54),run3enabled6000sequence+25.39/+24.03%
(IQR51.46/28.48). Primaryenabled6000sequence+14.77/+7.10%,5/6;
ranges6000insert+5.43/+8.63%,5/6. Nullalsohas3all6ordinalfalseflags
(16..32%),so do notattributeallnon-localvariation tosource. Oldsingle.range
6000remove reverses-5.41/-9.98 all6fasterthanboth;originalcandidate data
remainsseparate. Beforeexpensivefullguard,remeasureoriginalattachments/default3
sixbalancedpairs toresolveactualtargetconcerns. PoolONLYattachment12realpairs;
tuplekeepssixtriples. No sourcechanges, no acceptance/READMErefresh yet.

Resolvedattachmentconfirmation12processescompleted0;SHA-provenancepoolcontains
12actualattachmentpairsONLY,tuple88/264remains originalsixtriples. No all12
primarylossbutsingle.range100sequence+5.66%(paired7.36,IQR7.71,10/12);
ordinalrun3disabled6000insert+18.05%(16.23,8.93,12/12) andenabled6000sequence
+22.43%(21.95,34.82,10/12),plusallother10/12rowsinmatrix. Formerdisabled6k
value.attachedspikeweakens+9.24%(paired2.55,83.30IQR,7/12)andrangess6kinsert
+2.22%(8/12),notusedtoburynewlosses. Source63/46/3exact12:17:59UTC.
REJECT resolved-slot refinement before expensive remainingfullguard: no retained
memory/datasavingand483Bgzipdo notjustify unresolvedrepeatlosses. No causal
claimthateachunchangedmethodregressionisexplainedbyremovednativevector.
RestoredONLYthreeexperimentalCPPfilesfromexactacceptedworkingbaseline,
refreshedtimestamps,fullbuildnext. Allrawreports/positive/countermetricsand
frozensourceretained.516testsprotectsnapshotcoercion; no expectations weakened.
No optimizationacceptedtoday;noofficialREADMEbenchmarkrefreshdue.

Tuplevisitorrollback50555completed0,accepted63/46/3exact12:20:35UTC.

## Avoid a payload dictionary for one distinct attachment — hypothesis

Actualclient allocates Map on the first attachment in batch and snapshot, even
when all positive roots share one payload. The outgoing array already stores
that exact value. Compare its first slot with Object.is and instantiate the
existingMap only for a different second payload. Remaining payloads use the
existing dictionary/NaN/-0 rules, without quadratic scans, new owner fields or
wrappers. Undefined remains index0. OnlyJSclient changes; Wasm must be exact.
Expected one fewer temporaryMap/backingallocation for common single-payload
exports/batches; no persistent-native ordataformat saving. First gate artifacts
and exact publicbytes inclNaN/-0/objects, then profile actual constructor counts
separately from original allsuite timing guard. SIMD/ILP/MLP native unchanged.
No identical payload-dictionaryexclusion found in Markdownarchives. Initial
CRLF-specific edit guard failedbeforewriting; unmodifiedTSbuildnot a candidate.
Normalize line endings in temporary editor then rewrite against actualsource.
User requested no bundle growth; reject if compressed artifacts increase.

First-payload JS artifact gate REJECTS: native byteexact130785, minraw+70B,
gzipESM+24/CJS+21B;BrotliESM-5/CJS-98B. The retained array already holds
the first payload, but duplicate admission branches add compressed bytes.
No actual allocation/timing/correctness claim for this unaccepted program.
RestoreONLYclientfromaccepted workingbaseline, rebuildTS,verifyexact.
Do not add pool wrappers/global caches/array properties to save a small Map.

## Avoid cloning a bounded snapshot argument list — hypothesis

ActualreadValues(sequence) collects private arrays into parts, then always clones
parts.slice(at,at+16384) before concat.apply, including when the full private list
is already within the original16384 argument bound. Reuse that same private
list for bounded snapshots; retain exact old chunking above the limit. No Footage
array is shared differently, no getter/value/coercion order changes, no new field
or retained cache. Expected fewer transient reference slots/copywork for ordinary
multi-span snapshots, especially6000root fixtures. Native is unchanged; SIMD/
ILP/MLP no new native claim. Source/archive search finds no equivalent bypass.
Gate compressed artifactsfirst; preserveoriginalargumentbound/large-roottests.
Initialheader-onlyallocationexperimentsarefullyrestored.

Bounded snapshot argument reuse REJECTEDatartifactgate:nativeexact,minraw+18B,
gzipESM+4/CJS+6B,BrotliESM-10/CJS-96B. No performance/allocation/correctness
claim; user requested no bundle growth. RestoreclientONLY andTSbuildexact.
SmallJSallocationdeletionnotretainedspeculatively.

## Grow the first dynamic tuple page in existing dense storage — hypothesis

Accepted native baseline/source verifiedexact12:30:41UTC. ActualTuple header
alreadyhas a slots vector unused in dynamic mode; first dynamic touch instead
allocates a full256SlotPage plus page_index storage. Prior page32/64/128
experiments change ALL pages and create multi-page read tradeoffs; this variant
keeps subsequent pages256wide and moves only the first page into existing slots.
Slotzero stores that private page number; addressed registers beginatone. No
new owner field, table, pointer, wire format or application-coordinate limit.
Grow the prefix geometrically but cap257Slots to avoid doubling a full first
page to512. Probe firstpage directly before ordinary hash; broadoccupied visits
it first,then subsequent pages in originaladmissionorder. Narrowrange andfixed
semantics unchanged. Pagevector reserves oldtotalpower-of-two capacity minusone
for the separately stored first page, preventing accidental extra fullpage slack
at totalpage counts4/8/etc. Small malloc overhead/alignment changes can still
increase some full-page owners: explicitly sample1/2/3/4/5/7/8/9page boundaries,
notjustfavorableonepage shapes. No memoryregression hidden by large sparsewins.

Expected significant small/sparse firstpage memory saving and fewer pagehash
lookups; risk extra branch, prefixgrowth/copywork, another allocation for multiple
pages, compiler/bundlegrowth. Fixed ownerlayoutidentical. SIMD: original page
copies remain for laterpages, prefixSlotgrowth is contiguous copy; inspect actual
finalWasm ratherthanassumevectorization. ILP/MLP no new independent streams.
First artifactgate,exact publicbytes/sparsefulluint32/conflict/replay tests,
actualcold/warm native owner boundary samples, then original fullsuite timing
onlyif memory/artifacts viable. No optimizationacceptedtoday;516testsretained.

Firstdynamicprefix gate: actual168cold/warm one-owner pairs preserve exact
numeric/binary snapshots. Singleindex0 native2448->384B(-84.31%),index7
2448->440(-82.03%),index99->1176(-51.96%);fixed8exact928B. Highfirst
4sparsepages8872->6920(-22.00%). Fullfirstpage3/5/8/9page cases+8B in
allcold/warm repetitions(24increasingpairs),notuniversal memorydecrease.
Native130785->131123(+338B),minraw+369,gzip+333/+336,Brotli+249/+102.
Slot464->736WATlines,loads20->30,stores13->18;remove2301->2520,
loads116->128/stores112->119. No timinggainclaim. REJECTbeforefullcorrectness
ortiming: bundle constraint fails and smallfullpagecountermetrics need additional
complexity. Do not paper over those with huge singlepage savings or add a new
allocator/container solely to erase8B. Frozen source/raw168pairs retained as
a futurelead;restoreONLYtwoTuplefilesfromaccepted,touch,fullbuildverify.
Paired64bitkeycomparisonprospect was NOTimplemented: archive
encoding/reader-and-identity-probes.md proves it alreadyfailed; no repeated
unchangedexperiment.

## Skip positive dependency retries before their first available anchor — hypothesis

Source audit: normal apply takes ALLwaiters for each parent extension, requeues
positive children whose anchor point still exceeds its known length, destroys
and recreates the same bucket/vector, and repeats on the next suffix. A public
64futurechildren/512singleFrameextensions diagnostic reproduces this validcase;
three fresh module runs/numeric+binary and mixed-maskcontrol retained in
pending-minimum-before.{json,log}. Diagnostic includes hashing/accounting and
is not an official API benchmark. Existing complete Dec8baseline remainsvalid.

Only PendingTable changes: cache the minimum anchor point for positive waiters
in existing wasm32 key/value-pair alignment padding. Staticassert proves pair
size unchanged (both24B), so lazy bucket/node size is unchanged. Maskwaiters
force minimumzero; tuple pending entries are always masks. This preserves even
repeated mask ACKs during retries, not merely final values. take(c) skips only
when positiveparent extent is below that minimum; negativeparents/tuple/mixed
buckets replay exactly as before. No new caller argument, queue, API, ownerfield,
format, async path or JSwork. Update minimum AFTERsuccessfulpush; emptybucket
afterfailedpush retainszero and canstillclear on take. Arrival order unchanged.

Expected fewer transient vector/map allocations and replay instructions during
partial-parent delivery, unchanged final native/data size. Cost is one cached
Word/update and one boundcheck only when a pending bucket exists. SIMD/MLP no
new stream: delete entire dependent retries ratherthan vectorize them. ILP not
claimed. Gate generatedWasm/artifacts, exact result/ACK/snapshot digests including
mixedmask/tuple cases and fullcorrectness, actualcold/warm native owner size,
then targeted and complete original benchmark guards. No prior minimum-bound
pendingexperiment found in Markdownarchives. No acceptance or officialREADME
refresh before evidence.

Cachedminimum prototype preserves all12 diagnostic per-call ACK/result/snapshot
digests numeric/binary/purepositive/mixedmask. Pairsize staticassertpasses,
butnative+261B,minraw+340,gzip+109/+111,Br+85/+79. REJECTcachedstateform
atartifactgate, no officialperformance/correctnessacceptanceclaim.

Refinement removes Bucket/cache entirely: in take, scan the existing vector
for any readypositiveanchor oranymask; only ifnoneexists skip moving/destroying
the bucket. Same12Bvector/mappedtype/header and originalsetwork preserved.
Emptybucketafterfailedpush still takes andclears. This retains O(waiters)reads
perextension but avoids vector/map reallocation and fullqueuecopy/retrywork;
commonanyready/maskedcase exits onfirstmatch. Risk addedreadscan whenready
operation arriveslate in arrival order. SIMD: stride36predicate fields not a
contiguousvectorlane; no assumed SIMD. ILP independent predicates possible,
inspect actuallinkedloop; MLP no new independent streams. Gate own artifacts
and exactdiagnostic again before originaltests/fullguards. This is a material
state-free variant, not the rejected cachedprogram.

Statefree readyscan preserves12exact diagnosticdigests. Artifactsstillgrow:
native+96B,min+146,gzip+63/+64,Brotli+41/-56,so not accepted.
Inspect take's existing final-bucket release: erase(iterator) updates/removes
the onlynode, then empty check destroys bucketarray/map. Same take refinement
can destroy the map directly when size==1; keeperase forotherbuckets. This
removes redundant singlebucketunlink/empty bookkeeping with no addedstate,
allocation orsemantics. No inference that deleting source shrinks finalWasm;
inspect own artifact and retain countermetrics. If not viable, isolate this
last-bucket deletion from readiness checks rather than combine unrelated edits.

Readyscan+directrelease alsofailsartifactgate:native+96B,min+144,gzip+81/+85,
Brotli+95/+7. It saves2staticloads comparedwithscanalone butnotbytes; no
newtestorperformanceclaims. IsolateONLYdirectlastbucketrelease on accepted
header: all eligibility/minimum/cache code removed. This separate tiny source
change targets actual redundant unlink before mapdestruction; no extra branch
on readypoints or changed retrybehavior. Gate own artifacts before spending
on fullsuite timings. Earlier12exactdigests belong only to theirnamedprograms.

Lastbucket-onlyalsoREJECTED:gzip+19/+21,min-5B,nativeexact130785butdifferent
bytes;no significant memory/data benefit. RestorePendingTableONLYaccepted,
refreshtimestamp; allpendingbounds/scans/caches/releasechangesareOUT.

## Low dynamic registers in existing dense storage — narrower hypothesis

Materially narrower than rejected first-dynamic-prefix: only initial indices
0..15 use16Slots in existing densevector. A largerindex promotes the prefix
to ordinarypagezero, copies16Slots, releases denseallocation and then uses
the ORIGINALpage/index/capacity algorithm. High-first sparse tuples use exactly
the original layout. Thus allpaged owners have the exactoldcontainer layout
with no extraheader or splitfirstpage, addressing earlier+8Bfullpagecases.
No newfields/state/format. Fixedandprefix slots share index<slots.size() lookup
instead of explicitmode checks. Occupied clamps to denseextent whenpresent,
otherwise scans originalpages; both storages are neverpopulated simultaneously.
Promotion happens only with no earlierpage; pagezero remainsfirst in original
admissionorder. Current validcallers already guarantee fixedindices within
capacity; external/nativepublicrangevalidation unchanged.

Expected small low-index dynamicowner saving~2KiB with no persistentlargedoc
regression; fixedsizes unchanged. Cost: one128B temporaryallocation/copy on
first largerindex after prefix, extraindex boundarithmetic versusoldmodecheck.
Prefix16 follows intendedsmalltupleworkload, not benchmark-specific selection.
Gate generatedWasm/artifactsfirst, then originalfixed/highsparse/fullpage
ownerboundarymeasurements, exactpublictests/future-replay, dynamicdiagnostics
and fulloriginalsuites beforeacceptance. SIMD: prefixcopycontiguous128B,
inspect actuallowering; ILP possible bounds/address independent,notassumed;
MLP no newstreams. Previousall-page32/64/128 and arbitrarypageprefix remain
rejected/separate; no use oftheirbenchmarks asacceptancefornewprogram.

Lowdynamicprefix confirms168exact cold/warmowner snapshotpairs,noincreases.
Lowindex0..15 native2448->496B(-79.74%);index16andallpaged/highfirst/fixed
controls exact. Butnative+739B,minraw+970,gzip+477/+479,Br+296/+208.
REJECTbundle gate beforefulltest/timingclaims; extra promotionmachinerycost
outweighs allowedcodebudget. RestoreonlytwoTuplefiles,touchmtime. No dynamic
representationaccepted. AllpendingfamilyalreadyOUTandacceptedheaderrestored.

## Store attachment inheritance with its existing token — hypothesis

AttachmentState fourJSproperties include inherited:boolean andlast:numeric
bindingtoken. Encode last=2*token+inheritanceBit, removingone retained object
property with no wrapper/owner/runtime/native changes. JSnumbers exactly represent
all uint32tokens withone extraflagbit(up to2^33-1<2^53); decode token with
(last/2)>>>0, NEVERlast>>>1 whichwouldtruncatehighuint32. Reads ofinheritance
use last&1. Tokenwrites preserve existingflag; nativehydrationflag writeschange
onlythatbit using arithmeticdifference. No application values/order/wirebytes
change. Normalmode doesnot allocateAttachmentState andkeeps branches unchanged.
Expected8BpotentialJSstatesavingper enabledowner; needactualheapmeasurement,
not assumedobjectsize. Costextra arithmetic on attachment-specific edits/reads.
NativeWasm must be exact; no SIMD/ILP/MLP change claimed. Archiveexact-search
findsno priorinherited/lastpacking. Gate compressedartifacts before fullpublic
negativezero/inheritance/nestedcalls/metadata tests, actualheap andall7guard.

Attachmenttokenflag artifactgate:nativebyteexact,minraw+60B,gzip+22/+22,
Brotli-25/-56. Notaccepted;actualobjectheap/performanceunmeasured. Restore
clientONLYaccepted before next independently measured native deletion. Keep
frozenflagsource as a futurememorylead, no delivered8Bclaim.

## Skip redundant hydrated clock scan when imported IDs cannot collide — hypothesis

Actualnext_session() rejects IDs already in global session_ids butdoesnot insert
newunused clocks. Reader.sequence registers importedauthor ANDanchor Sessions
before hydrate's fullg scan. Consequently neitherselectedclockcanoccur in g
ifbothremainabsentfromthat exactglobalset after parsing. Guard the existing
scan withtwo setlookups. When eithercollides, keep the EXACTold recordorder and
clockreplacementloop; do not reorder freshRNGdraws or use probability. No new
state, allocation, field, format, helper or ABI. LastregisteredSession caches
skip only already admittedIDs/zero; next_session neverreturnszero. The global
setnevererases. Thus guard is an exactmembershipproof, not a sampledshortcut.

Expectedremove O(records) coordinate-load/compare walk for normal hydration;
rare forcedcollisions retain oldbehavior with addedlookup. Constructor ancestry
profiles show native dispatch significant but do notquantify this loop alone.
Memory/data expectedidentical;generatedcode may grow or shrink. SIMD/MLP no
newkernel/streams; work is deleted. Independent hashlookups may overlap but
no ILPspeedupclaimwithoutfinalWasm/measurements. Archiveclockcollisionsearch
findsnoequivalentguard. Gate artifacts/exactseededcollision/futurechecks and
alloriginalsuites beforeacceptance. This is separate from pending/tuple/packed
attachment experiments, all ofwhichareOUT.

Hydrationclockmembership guard REJECTEDgatenative+138B,min+121,gzip+129/+128,
Brotli+156/+35. No timing/correctnessgain claim; exactmembershipproof alone
doesnotjustifycodegrowth. RestoreONLYbindingsaccepted,touch,fullbuildverify.
Next measure alreadyfrozen attachment-token-flag retainedheap independently
tounderstand whether removingtheproperty actuallysavesownerbytes; it remains
UNACCEPTEDandnotinstalled because+22Bgzip. Do not equate typingsize withheap.

Frozenattachment-token-flag memorydiagnostic:6fresh pairedprocesses,20000owners
each,all four ordinary/attachedempty+textshapes. Nativebytesexactall24pairs.
Heapresultsinsummary/eachrawJSON,actualattachedsavingabout8B/owner. This is
amortizedallocationdiagnostic,not replacing officialsingleinstanceestimate;
RSS isprocesswide/noisyandnotclaimeduniformlysmaller. Rootaccepted63/46/3
verified13:14:26UTC beforemeasurement. Nooptimizationacceptedfromheapalone.

Packedtokenrefinement: constructorinheritanceflaghydration happens BEFORE
readResult/finalizerregistration, before the owner can author a localbinding.
state.last is therefore only itsinitial0/1flag at this point, token0. Replace
unnecessarytoken-preserving+=flag-oldflag with directlast=flag. OnlyCreate
branch changes;Replace/batch/localsetterspreservefullexistingtoken/flag. Source
Createframeestablishesstatebefore_native_create, no applicationpredicate on
trustedSequence; nativebody no JSapplicationcallbacks. Alllaterinput/value
coercion occursafterflagassignment. No newhelper/state; same8Bheapmechanism.
Gate ownartifacts and fullpublicconstructor/getter/reentrancy/inheritance tests
ifviable; do not assumefrozendiagnostic timingprovesnewprogram.

DirectCreateflagvariant minraw+46,gzip+16/+16,Brotli+27/-16;notaccepted.
Nextsameattachment-state cleanup removes redundant optionalfield reads before
destroy clears values/input. Bothproperties always exist on the privateplain
stateobject; assigningundefined twice has no callback or semanticdifference.
Use truthiness for private WeakMap/state object-or-undefined checks, matching
existingvalues guards. No genericA value is truth-tested, no applicationvalue
or validation comparison changes. This removes private-state branches/reads
alongside the same propertypacking; settersstill preservefulluint32tokens.
Extra stores on alreadyemptyfields maycostdestruction, so notassumed faster.
Gatenewartifacts then actualcorrectness/heap/fulltimings ifbundleconstraintmet.

Attachment-state cleanup minraw-22B butgzip+2/+3,notyetaccepted;Brotli+7/-43.
One remaining redundant test in the same privateattachmentinterning helper:
Mapvaluesare exclusively positivevalues.push() indices;zeroreserved/notstored.
Use !index instead of ===undefined. This truth-tests onlyprivatepositiveindex,
NEVERgenericA, preserving false/zero/NaN/-0 payloads. BothMapcallerscreate fresh
private maps andonlythishelper sets them. Noinlinecounter/algorithm/memory/API
change. Gateownartifacts; no byte-layout tweaking, propertyrenaming or weakened
input validation to hitcompressionnumbers.

Privatepositiveindex guard reducesminraw31B butgzip+4/+4,Brotli+22/-114,
so no acceptance. Consolidate the four IDENTICALpackedtoken writeexpressions
into one semanticsetAttachmentToken helper, preserving fulluint32/flagarith.
This centralizes the representation invariant and deletes repetition; constructor
flagonlyassignment remainsseparate. Not a new state layer/owner allocation.
There is oneextra sharedfunctionobjectperruntime; heapdiagnostic measuredper
owner excludes moduleinitialization, so do not claimglobalobjectoverheadzero.
Inspect finalJSandprofileinlining/actualperformance ifartifactgate passes;
source call deletion alone doesnotprovethat helpercallsinline orrunfaster.

Sharedpackedtokenwriter variant stillfailscompressedgate:ESMgzip+5/CJS+22,
minraw+26;nativeexact. Allpackedflag/properties/cleanup/interning/helperchanges
areOUT; restoreclientfromaccepted before nextmateriallydifferent lifetimeprobe.

## Call-local attachment payloads with the existing result flag word — hypothesis

Earlier Dec3 input-field removal failed with sixthparameter or pointertagging.
This variant keeps readResult FIVEparameters and originalpointervalues/kinds.
Sequence resultkind5 currently leaves allocatedheaderword14unused (otherkinds
use it for attachmentflags). Setword14to existingbinaryflag on snapshotexport.
Read thatflagonlyin JSSequencebranch;use freed fifthresult-reader parameter for
call-localincomingpayloads in apply/create/merge. Remove AttachmentState.input,
constructor/destroy field and staging/clearing writes entirely. No packedlast,
newfield/headerword,codec,payloadcopy,helper,flags cache orAPIchange. Allpublic
Splice/Gossip/snapshot shapes/bytes remainunchanged. No owner state holds an
incomingpool when nativecallthrows; locals unwindnaturally. Sequenceattachment
prefix helperchangesonlyheader3/4,so word14binaryflag remainsvalid. Snapshot
flagcapturedbeforelatercoercioncanreenter. Otherresultkinds retainexisting
word14flags exactly; constructorinheritance handling unchanged.

Expected actual8Battachmentstate saving with fewer JSfieldwrites and lower
arity on plainSequence resultreading. Difference from failedpointertagvariant:
no mask/subtract ofmetadata addresses, no sixthargument, no newresultkind,
just one existingunusedprivateword. Nativecost oneboolstore;inspectfinalWasm
andbundle/memorybeforetiming. Normalmode no newallocations. SIMD/MLP no new
kernel/streams; fewerstate operations, no ILPclaim. Fulloriginalregressionguard
including all earlierDec3readonly/text/batch flags required beforeacceptance.

## Call-local attachment input (under evaluation)

The incoming attachment array is consumed during one synchronous native result. Keeping it in AttachmentState adds a retained owner field and staging/clearing writes. This candidate forwards that array as the existing fifth readResult argument. Sequence results use their previously unused header word14 for the existing binary-format boolean; other result kinds retain their attachment flags. No public or serialized format changes. Native grows11bytes; minified ESM shrinks100bytes (gzip19, Brotli25), CJS116bytes (gzip17, Brotli122). Heap, correctness and complete timing guards are pending. The prior packed-token experiments are entirely removed. SIMD/ILP/MLP are not the mechanism: this deletes JS retained state and writes, with a single native scalar flag store.

The final candidate is `attachment-input-local`; it also removes the obsolete fifth boolean from the tuple-insert result call. Typecheck and all516Vitest tests pass, as do211938strict differential checks,48native owner-memory pairs, retirement/dense-ACK diagnostics and152available compatibility checks. Minified ESM is109bytes smaller (gzip23, Brotli53), CJS125bytes smaller (gzip20, Brotli160); native remains11bytes larger. Six balanced fresh-process pairs per shape,20000owners each, measure approximately8fewer retained JS heap bytes per attachment-enabled owner (empty pairedmedian−7.9976B/IQR0.0244; one-character text−7.9496B/IQR0.1436). Native allocations are exactly equal in all24pairs; ordinary-mode heap changes are noise. This many-owner diagnostic does not replace the official single-instance estimate or establish an RSS reduction. Full seven-suite timing guard is running; nothing is accepted yet.

The full balanced6×three-build/default3-run guard completed126processes. All763primary timings,2802run-position timings and1002space metrics were compared against both baseline copies;1002space rows are exact. No primary loss exceeded5% in all6pairs against both baselines, but4run-position flags did;7primary rows were slower in5/6pairs against both. The identical-source null itself has3all6primary flags. These results remain unresolved, not accepted as regression-free. An independent6ABBA all-seven-suite guard is required before deciding. Complete raw outputs and per-row comparisons are retained.

Decision: rejected and both experimental production files restored. The independent all-seven6ABBA guard completed84processes, giving12actual pairs per row when combined with the first cohort. Of763primary timings,74improved over5% and56worsened over5%;2802ordinal timings had316improvements and358losses over5%;1002space metrics stayed exact. Eight primary rows worsened in10/12pairs, including enabled100-frame attachment reads+13.77% (pairedmedian+19.31%, IQR38.30%), enabled6000-frame attachment reads+34.43% (paired+44.67%, IQR39.08%), single-range6000remove+5.47%,1000-strip middleinsert+9.18%,1000-strip same-indexinsert+6.96%,20000-strip same-indexinsert+7.31%,100-strip headread+5.70%, andindividualappendbatchapply+7.13%. Several rows remain noisy, but the~8Bowner saving and23BESMgzip saving do not justify retaining this unresolved regression profile. No unsupported causal explanation is assigned. Full raw results and actual12-pair provenance are retained; no official README benchmark refresh is due because this candidate was not accepted.

## Coarse deletion prefix counts — hypothesis

Partial snapshot compaction currently allocates Nbitmap words and N+1prefix words. Store one prefix per four bitmap words instead, retaining all Nbits and the final total: N+ceil(N/4)+1words. The exact bitmap word count is floor(4*(vector.size()-1)/5), so no retained row field is added. Every row requests at most its original storage, including one-word rows; large rows save approximately37.5%. before() adds at most three independent scalar popcounts before the existing partial-word popcount. Whole-root handling, coordinate transforms and serialized bytes are unchanged. This differs from December3 removal of only zero/final prefixes and its inline-storage variants. Risks are query cost, division/address arithmetic, code duplication and losing the old zero-vector prefix fast path. Gate artifacts and generated Wasm first; only keep after exact boundary/snapshot/ACK tests, actual allocation measurements and complete original workload comparisons. SIMD reductions may help four contiguous bitmap words but must justify added code; scalar popcounts can expose independent ILP, not new MLP streams. No performance or retention claim yet.

Initial coarse-prefix artifact gate fails: native+5386B, minified+7094B, gzip+1003/+1010B. Final sequence grows13551→17639WAT lines and20→382vector occurrences because the short rank loops are duplicated/vectorized throughout compaction. No runtime or memory result is inferred. Refine the same rank layout by outlining before(), so its at-most-three-word scan has one shared body. The earlier December3 outlined-rank implementation used a different per-word prefix layout; its timing risks remain relevant. No other change is combined.

Outlined coarse rank reduces native1638B/minified1739B but minifiedgzip grows51/56B. Final rank has327WAT lines and20vector occurrences despite processing at most3words. Replace that short rank loop with two bounded bit tests: bit1 sums the first two independent popcounts, bit0 adds the immediately preceding word. This preserves the exact coarse-prefix storage and every boundary while avoiding unnecessary vector-loop setup. Rebuild and inspect actual code before runtime claims.

The bounded scalar rank variant is `coarse-deletion-short-rank`. Native−1841B; distributed rawESM/CJS−2370B; minified−2016B, gzip−39/−32B, Brotli−21/−125B. Countermetrics: nativegzip+16B, gluebrotli+81B, rawJSgzip+32/+33B andrawCJSBrotli+19B, so not every artifact shrinks. Final sequence13551→11936WAT lines,743→660staticloads,316→321stores,20→58vector occurrences; one outlined rank202lines/8loads/0stores/NOvector instructions. Extra vectors remain in prefix preparation; no SIMD speedup inferred. All516Vitest and211938strict differential assertions pass, along with48owner allocation pairs, retirement/dense-ACK diagnostics. Isolated same-production-configuration Wasm rank checks compare4286436original/candidate boundaries after200randominterval marks for139bitmap lengths and3origins. All match. Three fresh allocator repetitions show no small-row increase,8Bless for3–5bitmapwords,96Bless for32words, and98304Bless per32768-word row (fourrows1048680→655464B total). These are actual temporary row allocations, not public-runtime peak/RSS. Nine public snapshot export pairs(1/64/1000partiallydeletedroots) preserve hashes/values and retained native/linear bytes exactly. Full guard remains required; no acceptance or official README refresh yet.

Full guard `coarse-deletion-full` completes126processes with source/config/benchmark hashes unchanged. All763primary,2802ordinal and1002space rows compared against both identical baselines;1002space rows exact,63primary/289ordinal joint improvements over5%. No joint6/6timing loss over5% in either primary or ordinal summaries. Four primary5/6flags remain: enabled100attached-textvalues+13.41/+14.88%, enabled6000create+10.03/+6.44%, batchedprependdecode+5.12/+7.77%, concurrentwordsbatchencode+10.68/+8.21%;25ordinal5/6flags preserved. Identical-source null has7all6primary flags and37ordinal flags; this documents variability without dismissing candidate concerns. Whole lifecycle sequence is+2.06% vs firstbaseline/−2.44% vs second (pairedIQR8.41/8.49pp). Independent all-seven6ABBA/default3 confirmation next, yielding12actualpairs; not accepted yet.

Decision: reject coarse-deletion-short-rank after the independent84-process ALL7guard. All12actual pairs per row retain1002exactspace metrics;102/763primary medians improve over5%,66worsen;379/2802ordinals improve,367worsen. Initial4primary concerns mostly recede (enabled100attachedtextvalues+13.41→−0.85%; concurrentwordsbatchencode+10.68→+0.21%), but unresolved rows remain. Wholelifecycle sequence+2.99% (pairedmedian+2.01%, IQR7.27pp,8/12slower); scaleDownsequence+4.49%. One predefined down5000run2values flag persists: first+23.31%, independent+22.88%, pooled+24.18%,11/12slower,paired+18.22%/IQR19.96pp. Other pooled flags include1MiBstringinsert+7.26%10/12, secondrunranges6000create+16.51%11/12, andbatchappendapply+19.93%10/12withverylargeIQR87.85pp. These are unresolved rather than causally attributed to bitmap rank code. The required complete-suite performance result is not established, so no retention despite real temporary-memory and bundle reductions. Restore only the two experimental native files; preserve everyrawreport,disassembly,actualallocationprobeandrankcheck. No official READMErefresh due.

## Keep attachment state with its owning Projection — hypothesis

Fresh accepted-source allocation sampling on10000owners confirms per-owner retained JS costs still concentrate in registration, Projection objects and private binding arrays. Attachment ownership currently uses a module WeakMap(owner→state), while binding arrays retain only WeakRef(state) so generic payloads may safely refer back to the owner. Replace only the strong owner→state edge with a private runtime-owned optional property on the Projection. Keep the existing weak binding edge, payload/input fields and native bytes unchanged; activate lookup once with a boolean rather than allocating the WeakMap. Destroy clears the same payload arrays and drops the owner property. Failed creation leaves no global strong owner reference. No new public API or serialization. Risks: optional properties can enlarge ordinary Projection hidden-class layout when attachment mode is constructed first, or allocate a separate PropertyArray that erases the map saving. Measure normal-first and attachment-first fresh-module orders and both empty/text ordinary/attached owners, alongside final artifacts and ownership/cycle correctness, before any retention. If ordinary mode grows reproducibly, reject at the memory gate. No SIMD/ILP/MLP change is proposed: native module must remain byte-identical.

Reject attachment-owner-property at the memory gate. Native/glue remain byte-identical; ESM raw−41B,min+7B,gzip−9B,Brotli+14B; CJSraw−41B,min−30B,gzip−12B,Brotli−113B. Typecheck passes. Six fresh balanced process pairs per each of8order×shape combinations,20000owners each, reveal the predicted hidden-class counterexample. Normal-first attachedempty+14.57B/owner (IQR1.93),attachedtext+13.71B(IQR1.08); attachment-first ordinaryempty+6.72B(IQR4.55),ordinarytext+6.72B(IQR3.67). Attachment-first attached owners save approximately19–20B, but that cannot hide normal-mode and opposite-order increases. Native allocations exact in all48pairs. No full correctness/timing claim is made for a candidate already failing its actual memory objective. Restore onlyclient.ts, preserving all earlier accepted/user edits. Raw process samples and everycountermetric are retained.

## Fixed deletion bitmap ownership — hypothesis

Each partial snapshot deletion row allocates its bitmap/prefix array exactly once; no subsequent resize or append occurs. Replace the three-word vector header with unique_ptr plus exact bitmap-word count, reducing the row header16→12B on wasm32. Preserve the ORIGINAL Nbitmap+N+1prefix layout, original zero-block SIMDprepare, inline before(), every popcount and every rank boundary. This differs materially from December3 inline-one-word/2N−1prefix and the rejected coarse128Frame-prefix family: no inline/heap selection, extra rank popcounts, out-of-line rank or prefix-format change. Whole rows use nullstorage/zero blocks. Scalar bounds now load blocks rather than subtracting two pointers. Expected: fewer temporary row-header bytes/copies and potentially less generated vector-management code; bitmap allocation size, owner state and serialized sizes unchanged. Risks are12B row move vs16B SIMDcopy, allocation failure/move ownership and native build portability. Gate final Wasm/all artifacts first, then exact rank/public ACK/snapshot checks and actual allocation across row counts, before full unchanged workload timing. No assumed SIMD/ILP/MLP speedup: originalbitmap SIMDmustremain; headercopies must be inspected.

Fixed-deletion-owner gates pass. All516Vitest/211938strict differential assertions and48ordinary-owner pairs pass;4286436original/candidate rank boundaries match.27isolatedactual-allocation pairs across9row-count/bitmap-sizefixtures,3runs, show no increase:1000shortrows32008→28008B;one-rowminimum40→32B;fourlarge32768-wordrows1048680→1048664B. Ninepublicsnapshotpairsretainexactdigests/native/linearmemory. Native−211B/gzip−25/Brotli+16;glue−213/gzip−55/Brotli+64;rawESM/CJS−277/gzip−25/−27/Brotli−126/−99;minified−237/gzip−45/−41/Brotli+53/−53. Not every Brotli artifact shrinks. Linkedprepare416→260lines,14loads unchanged,11→7stores,4vector occurrences unchanged;rowgrowth368→380lines,19→21loads,26stores unchanged,3→0vectors;sequence13551→13525lines,743→742loads,316→320stores,20→14vectors. Original zero-bitmap SIMD remains;row growth loses vector moves, so actual workload timings remain mandatory. No claimed new parallelism. Nextall7sixbalancedtriples/default3; candidateunaccepted.

Full fixed-deletion guard126processes completes,source63/46/3exact21:08:44. All763primary/2802ordinal/1002space rows compared against both identical baselines;1002space rows exact.17primary/109ordinal jointwins>5%. No jointall6primaryloss;4joint5/6primaryflags:64karrayeditedtextsequence+7.88/+10.41%,single.range100sequence+9.32/+15.87%,enabled6000attachedtextvalues+14.76/+25.99%,individualconcurrentwordsdecode+8.17/+9.71%. One jointall6ordinal25kreplace.tail+11.21/+9.12%,pairedIQR9.02/13.31pp;allotherordinal5/6flags preserved. Independent6ABBAALL7/default3 guard next, not accepted yet. Temporaryheader-memorysaving and native/bundle reductions remain valid but do not establish performance.

Decision: reject fixed-deletion-owner after independent84-processALL7confirmation. Combined12actualpairs:763primarymedians31improve/52worsenover5%;2802ordinals241improve/271worsen;1002spaceexact. Original25kreplace.tailall6ordinalrecedes, but enabled100sequence+8.58%10/12(paired+9.66%,IQR18.38pp), individualprependencode+6.06%11/12(paired+5.90%,IQR6.18pp), and23ordinalflagsremain unresolved. Full lifecycle sequence+0.89%(paired−1.17%,IQR2.84pp,3/12slower);scaleUp−1.57%,scaleDown+1.78%. Do not claim universal regression-free behavior from those means. Temporary4Brow-header reduction/45Bgzip saving is not sufficient to retain the unresolved complete-suite profile. Both experimental source files restored with fresh timestamps; no accepted/user work discarded, no official READMEbenchmarkrefreshdue. Allrawreports/rankproof/allocationcountermetrics retained.
