# Memory and metadata optimization —2026-12-06

## One inline prehashed report — unaccepted hypothesis

Baseline is accepted admission-claims-shared-set, restored and rebuilt to
raw-glue SHA2562f90b1ec80c7927489fe16339810ec03f4a4de91925c26a7c1e230a9a211dbbf.
Fresh complete default ALL7 before/control evidence is the completed six-order
pending-coordinate-hash-all7 cohort; that hash candidate was rejected and both
headers restored. The restored baseline passes503tests,152available compat and
the strengthened shuffled-parent test. No new commit/push or external run.

Each prehashed Session report table allocates two8-byte slots for its first
Actor/frontier pair. Test holding exactly one pair in the existing12-byte
header: typed union pointer/value at offset0, count at4, mask/inline key at8.
Only Keyed tables use this representation. Ordinary one-word and paired maps
retain their storage algorithm, capacities and field offsets. No pointer tag,
reduced public ID range, new map type, additional header/cache word or wire
format. Zero reports remain present; count distinguishes inline occupancy.
Second distinct Actor promotes to the original4-slot table; retirement to one
surviving Actor demotes and frees heap. Dense capacity/load factors stay exact.

This differs materially from December2 inline-claim: that wrapped an existing
unordered_map in extra ownership/state and grew gzip918B. Here the accepted
prehashed contiguous report table already exists and its header is reused.
Search and source review find no external Keyed.reserve callers; ordinary and
paired reserve remain supported. Move/destruction must preserve typed-union
lifetime and unique ownership, including Session-vector relocation. Find
pointers are read before any mutation of that same map. No general map copy.

Target baseline report-inline-before:3 repetitions of one-owner actual native
ACK Session cases including0,UINT32_MAX,high-bit IDs and64Sessions;66Actor/
Session grid comparisons;3fresh dense256-reporter/8Session hydration samples.
Both baseline aliases use identical accepted source. Inputs, snapshots and
zero-report semantics are checked; no JS-heap/RSS gain is inferred.

Hypothesis: eliminate the first allocation and dependent slot access for the
common single-reporter case; reduce allocator/metadata memory while preserving
dense storage. Short dependent probes do not offer useful SIMD/MLP here.
Removing allocation/load work can reduce latency, but only final linked Wasm
and matched measurements may establish ILP/CPU benefit. Gate actual native
memory, every artifact, public correctness and ALL7 before retaining anything.
Same Node24.16/V813.6 win32x64 i5-10210U, Emscripten7.0.1/LLVM24/Binaryen133,
unchanged production-O3/LTO/SIMD/bulk-memory/exception flags; no dependencies.
Evidence prefix temp/encoding_2026_11_29/report-inline-*.

First layout probe:42one-reporter comparisons and66Actor/Session grid
comparisons retain exact numeric/binary snapshots. Single-reporter64Sessions
4392→2856B (−1536B,−34.97%); grid64admittedActors/64Sessions with one reporter
6160→4608B (−1552B,−25.19%). Empty native owner unchanged. Counts are actual
fresh-module native allocation, not isolated field-size/RSS/JS estimates.

Initial artifacts: Wasm+96B, minified source+172B, minified gzip−4/−2B;
other gzip forms+13..22B, minBrotli+14/−40B. Not accepted. Native observe
1664→1481WATlines, loads84→77, stores54 unchanged; sequence grows131lines
and8loads, so no speed inference. Keyed rehash adds336lines; no native parallel
speedup claimed. Refine the same layout by avoiding the moved-from Keyed mask
reset: count0 already guards every Keyed query/set/erase/equality/destruction,
and Keyed reserve is disallowed. Keep count reset and pointer reset; ordinary
and paired moved-from maps still reset mask. Typed union active-member and
ownership invariants stay unchanged. Compare artifacts before any timing.

Move-mask refinement: Wasm delta+68B, minified source+129B, minified gzip
−30/−28B, minBrotli+10/−63B; some other forms still grow. All30 actual
retirement measurements complete with exact visible/snapshot checks. Next
remove a proved unnecessary probe in the same promotion path: the newly
zero-initialized array is empty, so placing the one inline prehashed pair
at key&grown_mask requires no occupancy loop. Existing multi-entry rehash
still probes normally. This is not a new layout, hash, threshold or API.

Direct-placement refinement keeps the measured one-reporter savings and exact
snapshots. Wasm+10B, minified source+52B, minified gzip−57/−52B; some Brotli
forms still grow. Not accepted. Simplify the same state transition by placing
the fixed4-slot promotion directly in the existing count1 set branch, then
make rehash heap-only again. That removes inline/heap tests from general
rehash and the single-use placement lambda, rather than adding compiler flags
or another storage/helper layer. All field layouts, table capacities, hashing,
zero-report, key and ownership rules stay exact. No timing claim yet.

Reject direct-in-set promotion at the artifact gate: Wasm+234B, minified
source+300B, minified gzip+66B in both formats. Observe grows1664→1686lines
instead of shrinking; the small fixed allocation is inlined into the caller
and general rehash no longer remains a shared body. Restore exact direct-
placement variant. Next retain its semantics and outline the existing cold
rehash function explicitly: ordinary setter currently embeds growth/copy work,
while paired and Keyed rehash are already separate native bodies. Inspect
actual final code/artifacts; do not assume outlining improves CPU or size.
This adds no helper/state, storage variant, compiler flag or public change.

Cold-rehash refinement passes the final-bundle artifact gate: Wasm−307B
(gzip−189,Brotli−73), minified ESM/CJS−379B, gzip−263/−260B,
Brotli−89/−180B; raw ESM/CJS−416B. Standalone inline glue Brotli instead
+34B; do not claim every compression form shrinks. Its raw/gzip shrink309/177B.
Actual one-reporter/grid snapshots and savings reproduce with this build.

Final native observe1664→1391WATlines, loads84→76/stores54→45; remove
2301→2106, loads116→110/stores112→108. Sequence instead grows13551→13682,
loads743→751/stores316→314, so full timing/correctness are still required.
No claim that static counts equal dynamic loads. No source-levelSIMD/MLP
rewrite; inspect the emitted vector occurrences before any SIMD statement.
Only the existing table header is changed, no public API/wire changes.
This variant is UNACCEPTED until complete correctness, native memory and matched
performance guards finish. Begin npmtest and all211938auxiliary assertions.

Currentcold correctness:503Vitest/152availablecompat and211938auxiliary
assertions pass. Normal48owner observations exact. Dense256reporters/8Sessions
39464→39472B(+8B,+0.0203%) in all3freshsamples; do not claim no memory increase.
Retirement native deltas−176..−336B reproduce across3runs, including6824→6640
at256reporters. Single-reporter64Sessions4392→2856 remains−34.97%.

Sixbalanced constructor triples retain exact snapshot hashes/callcounts:
1reporter/8Sessions numeric−11.02/−17.64%,binary−10.04/−10.90%;64Sessions
numeric−22.11/−23.85%,binary−24.70/−24.72%, all6pairs faster for64.
Dense256/8 is+6.12/+4.41%numeric,+5.54/+3.23%binary,5/6slower in each
comparison; numeric paired IQR2.45/9.78pp. Not accepted. Two complete6-order
ACKapply cohorts(12pairs) are mixed; pooled256medians−2.25/−1.35% but paired
+6.20/+4.19%,8/12slower; retain all outliers. Don't hide denseconstructor cost
behind one-reporter savings. Complete target reports retained undercold-ctor
andcold-acks(-repeat), with medians/IQR and all raw data.

Next SAME layout refinement: dense keyed lookups currently loadcount solely
to discriminate an inline key from a heap capacity mask. Distinguish modes
using the existing header key's high bit instead. Keep public Actor/Session IDs,
wire bytes and12B header exact. Private admission indices fit31bits because
a wasm32 Actor list alone needs4bytes/index; 2^31indices cannot fit uint32
address space. Derive report keys with odd multiply/xor permutations modulo
2^31, then set the high bit. This is injective for every supported admission
index, not a truncated32-bit hash; zero/retired1 cannot equal a valid report
key. Heap masks cannot reach that bit:8bytes/slot exceeds wasm32 address space
first. Compile-time proofs replace the previous inverse-literal retirement
proof. No public ID restriction or pointer tag, no new state/branch per data
case. Ordinary coordinate hash uses full defaultUINT32 mask, folded away.

All representation checks must use the tag, moved-from mask resets to0 again,
and report0 remains present. Headercount remains cardinality only. This
removes the added dense lookup dependency without changing capacities/probes
or serialized coordinates. Recheck everyartifact, snapshot/zero/high-ID/move/
retirement invariant and matched targets before considering the full guard.

Tagged-header probe builds and42+66native snapshot/memory comparisons pass.
Artifact deltas vsaccepted: Wasm−352B,minsource−438B,mingzip−160/−157B,
rawdist−479B. MinESMBrotli instead+7B (CJS−119B),WasMBrotli+9B,glueBr+8B;
retain all small compression increases explicitly. Not every form shrinks.
Final sequence staticloads743→743 (the previous+8loads removed), WATlines
13551→13622 vs cold13682; observe loads84→75,stores54→49,lines1664→1421;
dispatchloads511→506. This confirms removed count-load work, not faster API
calls. No new SIMD/MLP algorithm claimed. Run fullcorrectness before timings.

Tag-targets complete with all paired snapshot hashes exact.64Session constructor
numeric−26.78/−22.43%,binary−19.02/−24.38%,all6fasterbothcontrols. Dense256/8
numeric+7.24/+4.96%,binary+9.72/+7.80%,5/6slower;tag alone does NOTresolve
that cost. ACK12pair comparisons stillmixed/noisy,no neutrality claim.
All503/152availablecompat/211938auxiliaryassertions pass;42+66snapshotmemory,
48normalowners,3dense(+8B) and30retirement cases keep previous memory results.

Refine heap-path control flow rather than add another representation. Current
Keyed set/find test inline mode, then locate tests empty again. A heap mask is
strictly positive signed32; inline is negative and emptyzero. Use one
has_slots predicate for the two nonheap states; find/set/erase handle them
before invoking heap-onlylocate. Remove locate's redundant empty check.
Ordinary maps retain the same one empty-mask guard at callers; reserve/growth
always supplies allocated slots. Tag permutation, masks/capacities, owned
storage and serialized data stay exact. Inspect final Wasm to verify one
heap-path mode branch; no CPU improvement inferred from source alone.

Probe matchedtargets:64Session constructor medians numeric−21.44/−19.74%,
binary−24.29/−17.64%;dense256numeric+0.65/+1.60% (4/3slower), butbinary
+7.88/+10.10% (4/4slower), pairedIQR9.56/10.76pp. ACK12pair comparisons
mixed with large parent/control variation; no regression-freeclaim. Retain
all sampled delays/outliers. No fullALL7acceptance guard started yet.

CPUprofiles and finalWasm identify a packet invariant not retained in source:
Frontier.observe loads observed_key inside the Session-pair loop in BOTH
accepted and probe binaries (acceptedline1168,probeline1156 ofextractedbody).
Actoradmission is complete before thatloop; Sessionclaim updates cannot change
thepacketActor's key. Cache that scalar once for thewholepacket. Guardno-Session
packets with theexistingzero-tripcondition beforeloading it (a.size()<3),
preservingActor-only membership. No API/wire/field/hash/state change. This
removes repeated work generally for every multi-SessionACK, not byfixture
size/order. Compare generatedloadplacement and matchedtargets; no speedclaim
fromtheory. It is an independent scalar-loop refinement recorded separately
within the unaccepted layout family, with exact priorvariantbacks/rawresults.

Packet-keycache emits one fewer staticload inobserve(75→74vsprobe;accepted84),
1664→1408WATlines,stores54→49. Wasm−363B,minsource−416B,mingzip−199/−194B,
minBr−24/−123B,rawdist−613B. StandaloneWasMBrotli instead+21B;notallforms
shrink, finalbundlesdoshrink. Snapshot/memory42+66checks pass. No accepted
optimization or CPU-speedclaim before correctness and matchedtargets.

Key-cache target comparison completed: six balanced constructor pairs and
twelve ACK-apply pairs, with two independently timed identical controls.
One reporter / 64 Sessions: constructor medians improve 26.43/27.85% for
numeric snapshots and 23.41/22.21% for binary snapshots. All six pairs improve.
Dense 256-reporter / 8-Session construction remains unresolved: numeric
+2.14/+1.78%, binary +4.34/+4.76%; paired IQRs are 7.64/2.87pp and
11.09/3.50pp respectively. ACK results remain mixed; all raw runs and outliers
are retained. These are targeted diagnostics, not acceptance.

Actual native allocator checks: 24 paired ordinary-owner observations have
identical live/released bytes; 42 one-reporter comparisons save 0–1536B;
66 membership/Session comparisons save 0–1552B. Dense 256-reporter fixtures
use +8B in each of three repetitions. Fifteen paired post-retirement cases
save 176–336B. This does not establish a JS-heap or RSS reduction. Numeric
and packed snapshot hashes match. All 503 unit tests, 152 available
compatibility checks and 211938 auxiliary assertions pass. The local Firefox
binary is unavailable. Detailed data: report-inline-key-cache-memory-summary.json.

Current candidate is unaccepted. Repeat all eight constructor cases in six
balanced orders, then run all seven original suites with default three runs
for each of six balanced parent/control/candidate process orders. Physical
parent and control are the accepted admission-claims-shared-set build.
Candidate source/dist hashes and benchmark/configuration equality were checked
before starting. Frozen inputs remain unchanged; root README is updated by
the official suite only after acceptance.

The complete constructor repeat leaves dense numeric construction slower in
9/12 pairs against parent and 10/12 against control (pooled medians
+3.14/+3.60%). Dense binary pooled medians are +3.03/+5.61%, with much wider
dispersion. The candidate is not accepted. The initial ALL7 run was stopped
after this targeted finding; its complete lifecycle triplet, complete parent
throughput and partial control throughput remain retained. Do not treat it
as a completed full-suite guard or discard its unfavorable target data.

Next isolated probe: the outlining attribute currently applies to ordinary
identity tables as well as report tables. Dense profiles show substantial
ordinary WordTable::set work, and final Wasm gains two static loads in both
ordinary set specializations. Restrict explicit no-inline calls to the three
report-table growth sites, leaving ordinary-table growth decisions to the
unchanged optimizer. Clang's statement attribute supports this without a
wrapper or duplicated implementation:
https://clang.llvm.org/docs/AttributeReference.html#noinline .
This changes only inlining guidance, not flags, capacities, hash functions,
representation, allocation policy, snapshot bytes or API. Test the hypothesis
from final Wasm first; abandon if no useful code-generation difference.

The scoped-outlining probe changes generated ordinary WordTable::set as
intended: static loads 18→15 against the previous candidate (accepted:16),
WAT lines 465→453 (accepted:457). Frontier.observe stays at 74 loads/1408
lines. Paired-table set remains 20 loads (accepted:18). Wasm is 130637B,
148B below accepted but 215B above key-cache. Final minified gzip saves only
14/10B; minified ESM Brotli adds49B, CJS saves82B. No runtime benefit claimed
from these counts. SIMD/MLP algorithm and representation are unchanged;
this tests optimizer reuse/hoisting around ordinary growth calls.
All 503 unit tests and 152 available compatibility checks pass; only the
already unavailable local Firefox executable fails launch.

Scoped-outlining six-pair targets: dense numeric median −0.14/−9.04%
(parent/control), paired −2.21/−10.90%, only1/3 pairs slower. Control paired
IQR28.10pp is wide; this does not establish a9% gain. Dense binary still
+2.21/+4.56%, paired +2.22/+1.63%,4/5 of6 slower, IQR4.27/5.07pp.
One-reporter64-Session medians improve26.43/28.63% numeric and17.55/17.25%
binary. All auxiliary checks pass. No acceptance: repeat the same complete
constructor cohort and collect ACK-apply pairs, preserving every raw result.

Final report-inline family decision: REJECT. The most recent scoped variant
retains dense binary-construction medians +5.19/+4.04% across12pairs
(9/8pairs slower; paired +3.53/+1.63%, IQR10.47/11.71pp). Numeric dense
medians are mixed +1.48/−2.67%, six pairs slower each. ACK-only apply also
remains mixed: one reporter +8.07/+3.64% pooled medians,9/8pairs slower;
256reporters +3.40/+2.86%,9/7pairs slower. Preserve dispersion and all values
in ctor-pooled-summary/acks-pooled-summary.json; no universal speed loss or
noise claim. The memory savings do not satisfy the requested performance
constraint with this unresolved cost and added representation complexity.
Restore the accepted table and original private report-key permutation/proof.
No report-inline variant is accepted; no official README refresh is due.

Evaluate the independent packet Actor-key scalar cache separately on the
accepted representation. Its admission-complete invariant and final-code
repeated-load evidence are established above. This removes one invariant
field reload per Session pair without inline storage, hash/tag changes,
manual table ownership or new per-owner state. No memory/size gain inferred
before measurement. Baseline remains accepted admission-claims-shared-set.

The isolated Actor-key cache changes only Frontier.observe in final Wasm:
84→83 static loads and1664→1660 WAT lines; all other existing function bodies
are canonical-identical. Wasm saves7B, final minified bundles instead add2B
each; minified gzip−1/+1B and Brotli+41/−87B. It removes no allocation, owner
field or serialized byte. Do not retain it speculatively: this offers no
meaningful demonstrated memory/data or artifact improvement, so no claimed
API speedup or completed full-suite guard. Restore the exact accepted Frontier
header too. All report-inline code and its tag permutation are now removed;
previously accepted table optimizations remain. Keep all frozen probes and
raw results for future materially different ideas.

## Canonical index-only slots — hypothesis

Accepted source and generated glue were restored exactly (SHA256
2f90b1ec80c7927489fe16339810ec03f4a4de91925c26a7c1e230a9a211dbbf).
Fresh complete six-order accepted-parent/control ALL7 baseline remains valid;
benchmark/configuration/compiler/runtime are unchanged. Before editing, collect
three fresh-runtime native-owner measurements for nine prepend/random/fixed-
tuple/dynamic/sparse fixtures. Save canonical-index-memory-before.json and
exact source backups; all existing full-u32/directory/ACK replay checks remain.

Canonical containment currently stores Session/start/root in12B per slot,
duplicating the immutable canonical coordinates already at the referenced root.
Test4B slots containing a27-bit root index and5 high hash bits. Exact matching
still reads the root's full Session/start; the fingerprint only filters false
probes. Every canonical root requires at least sizeof(Insertion)=36 native
bytes (tuple Versions40B), so wasm32 cannot contain2^27 canonical roots.
This bounds private arena handles only; no application ID/time/index bits are
truncated. Add compile-time proofs. Retain the same75% capacity policy, hash,
linear probing, insertion order, wire bytes and zero sentinel.

Reuse IdentityTable with a compile-time borrowed-key specialization; ordinary
word/report/temporary tables keep their existing direct keys. Pass the current
Projection/Tuple source for each lookup/growth rather than store a borrowed
pointer or add owner state. Rehash reads canonical keys before moving slots;
all call sites must supply the owner after roots are materialized. Exact root
identity is invariant under fragmentation/extensions, including tuple versions.

Expected: remove8B per canonical hash slot and corresponding zero-fill/copy
traffic. Risk: fingerprint hit/mismatch branches and dependent arena reads
can slow lookup/apply; benchmark, do not assume locality wins. SIMD: smaller
contiguous slots may help zeroing/copying, but key gathers are scalar. ILP:
fingerprint and bucket derive from one hash; exact identity waits for the
slot. MLP: probing remains dependent; do not claim independent streams.
Gate final artifacts and generated loads first, then public correctness, exact
owner allocations and original target/full suites before any acceptance.

Initial canonical-index build: actual4B slots compile, all503 unit tests and
152 available compatibility checks pass; local Firefox launch remains unavailable.
Three paired fresh-runtime memory repetitions preserve all numeric/binary
snapshot digests. Native owner bytes released on destroy: prepend100
22264→20216(−9.20%), prepend1000 167176→150792(−9.80%), prepend10000
2449912→2318840(−5.35%); random10000 1323376→1192304(−9.90%);
fixedtuple1000 66640→50256(−24.59%), dynamic1000 67920→51536(−24.12%).
Sparse100 saves2048B(−0.75%); page storage dominates. No RSS/JS-heap claim.
Raw Wasm instead grows1568B; minified gzip+582/+583B. Not accepted.

Final-code inspection identifies repeated exact-key/fingerprint lookup bodies
in callers. Isolate that lookup through a call-site noinline statement only
for borrowed-key get(), leaving ordinary map lookups and all set/growth code
unchanged. No helper, field, representation, capacity or allocation added.
The outlined build reduces that code duplication: Wasm growth now1021B,
minified gzip+82/+87B, Brotli+9/−35B. Lookup bodies are172WATlines/7loads
(Projection) and147lines/4loads(Tuple), reused rather than copied per read.
Bundle still does not satisfy the non-growth target. Measure correctness and
original words/5kthroughput targets first before investing in smaller code;
any repeated lookup slowdown would reject this representation irrespective
of its memory savings. No accepted change or root README refresh yet.

Outlined six-pair words targets complete:56 process medians and168 run-position
rows retained, no joint all-six >5% process or ordinal flag. Do not equate that
with neutrality: first-run binary concurrent apply+26.57/+34.54%
(6/5slower), receive+20.39/+23.56%(6/5slower), wide paired IQR45.72/50.50pp
and21.15/32.62pp. Binary append create process medians+19.17/+21.86%,
5/6slower each. Binary random apply improves5.42/5.52%, all6pairs faster;
random receive improves8.20/7.35%,2/1slower. Retain everyotherrow in the
complete target comparison files. No acceptance or full-suite claim.

Final-code evidence for the next local refinement is saved as
canonical-index-outlined-find-call-evidence.txt: callers branch on the returned
find pointer, load the slot and mask its index after the outlined call. Return
the decoded root value directly from an outlined borrowed-key get instead.
This removes those repeated caller steps and the redundant occupied-value
test in find; an empty slot already contains zero. Ordinary get/find behavior
and all key/capacity/fingerprint/memory semantics remain unchanged. No extra
helper or state is required; the two get overloads can express their own
compile-time contracts. Test final code and all artifacts, then exact outputs
and matched targets; do not infer faster API calls from deleting instructions.

Outlined5k targets complete:39 process medians/117 ordinals. No joint all-six

> 5% loss vsbothcontrols, but same-index insert is+7.20/+6.62%,6/4slower,
> pairedIQR3.92pp(parent). Apply results are mixed between identical controls;
> sequence−1.52/−4.39%, create.sequence−2.34/+1.15%. Preserve full diffs;
> no acceptance or claim that unrelated rows prove lookup neutrality.

Direct-value getter build: Wasm growth515B (outlined1021B); minified raw
+463B, gzip+98/+101B, Brotli+24/−104B. Native representation unchanged.
This saves caller work/raw code but compressed-size constraint still unmet.
Next isolated bit-placement refinement: keep the exact27 index bits and5 high
hash bits, placing the index ABOVE the five fingerprint bits instead of below
them. Root decode becomes >>5 rather than &0x07ffffff; tag checks use &31
rather than &0xf8000000. Compute the query fingerprint once from hash>>27.
This preserves every root/tag and4B slot with no new state or algorithm.
Potential smaller constants and shared shifts; no assumed CPU improvement.
Inspect final linked Wasm for actual hoisting/shifts and compressed artifacts,
then rerun correctness and matched targets before considering any retention.

Low-tag placement probe: Wasm growth502B, minified gzip+144/+146B and
Brotli+61/−40B. It shrinks raw code slightly but worsens both required gzip
outputs and delivers identical storage. Revert only that permutation to the
exact direct-value/high-tag table; no runtime or full-suite claim.

Next measured code-overlap target: final Wasm still duplicates a147-line
Tuple-source canonical getter alongside the Projection-source getter. Tuple
validation already receives its owner's containment; give it the owner instead
and use the same Projection-source lookup. Existing callers already have that
owner, so this replaces an argument rather than adding one. It also removes
the redundant Tuple::canonical forwarding method. Root coordinates still use
the exact same Version array; ownership, validation, capacities,4B slots and
all data remain unchanged. No view object, owner pointer, dynamic dispatch or
new container. Risk: the shared getter has a tuple-mode branch/extra pointer
read where the specialized getter did not; inspect final generated code and
original tuple/word/throughput measurements before retention. SIMD/MLP remain
unchanged; no independent memory streams are claimed.

Shared-owner getter removes the Tuple-source getter from final Wasm.
canonical-index-owner: Wasm growth287B, minified raw+186B, gzip+57/+60B,
Brotli−7/−114B. No performance/acceptance claim for this intermediate build.

Compare a materially simpler8B canonical slot: retain full32-bit hash next
to the full32-bit root handle. Exact canonical Session/start comparison still
resolves hash collisions; stored hash zero is valid because handle zero alone
is empty. Rehash uses the already stored hash instead of loading random
canonical arena keys and recomputing it. Lookup has no index decode/mask or
fingerprint extraction. This deletes the27-bit packing/proof and keeps all
private handles32-bit. Same capacity/probing/order/owner header and exact
wire data; no new state or containers. Potential memory saving is half of
the4Bslot variant, but fewer dependent arena reads/arithmetic during growth,
fewer false key reads(32-bit vs5-bit fingerprint), smaller generated code
and better CPU behavior may provide the required Pareto result. Risks:8B
slots double the4Bslot working set; measure both artifacts and native memory
before selecting, then rerun correctness/targets/full suite before retention.
No SIMD or independent-probe claim: inspect actual8B slot copies and final
load/hash deletion; the linear probe still has dependent control flow.

Full-hash8B probe: memory savings repeat in three paired fresh-runtime runs
with exact numeric/binary snapshots: prepend1000−4.90%, prepend10000−2.68%,
random10000−4.95%, fixedtuple1000−12.29%, dynamic1000−12.06%. Empty-owner
header unchanged; no RSS/JS-heap attribution. Initial minified gzip−15/−14B,
raw+232B, Wasm+308B. No performance claim.

Remove now-unused Source template/argument from reserve/rehash and the three
reserve callers; collapse the rehash key lambda to its compile-time expression.
This removes the new unused-parameter warnings and code. Frozen candidate is
canonical-index-full-hash-plain. Wasm131093B(+308B); final minified ESM
raw+220B/gzip+1B/Brotli−70B, CJSraw+220B/gzip−1B/Brotli−204B; unminified
raw+77B/gzip+7B each. StandaloneWasm gzip+14B/Brotli+20B. Thus compressed
bundle size is effectively unchanged to1B, not every artifact shrinks.
Prefer source deletion to retaining unused templated arguments for a25B gzip
layout fluctuation. Correctness and full performance remain unverified for
this final variant; no acceptance or official README run yet.

Final8Bplain correctness passes all503 Vitest tests and152 available compatibility
checks; only the known missing local Firefox launch fails. Strengthen the
existing queued-parent test with two distinct Session/start identities whose
placement hash iszero, retaining all original128+2 parents and assertions.
This explicitly covers occupied canonical slots with zero stored hash. No
new test body, weakened expectation or runtime validation is introduced.
Root source/dist hash-check exactly match the frozen candidate before timing.

Final reserve disassembly has only(table,count) parameters, no owner argument.
No hash-xor chain remains. Its two multiply instructions use constant3 for
the unchanged75% capacity threshold, not coordinate hashing. It emits actual
i64 slot loads/stores and no SIMD tokens. The stored full hash removes the
canonical-arena key reads and rehash mix; no extra MLP stream is claimed.
Evidence: canonical-index-full-hash-plain-reserve.wat and summary.json.

Start auxiliary211938 assertions, ordinary/dense/retirement native checks and
three paired nine-fixture native-owner measurements, then six balanced original
5kthroughput, all-default tuple and words triples. All defaultthree internal
runs retained, two independently timed identical accepted controls, no source
mutation/profiling/other benchmarks during timings. No acceptance or fullALL7
guard/official README run yet.

Final8Bplain paired memory matches the initial8B numbers in all27 fixtures:
all digests equal and all owner-allocation deltas nonpositive. Standard24
cold/warm pairs change0…−24B, empty ordinary/tuple owners exact. Tuple
count1000 in this diagnostic means1000 authored edits at100 indices (fixed
and dynamic), not a1000-index tuple. Sparse diagnostic uses100 distant
indices. Root/src/dist match the frozen candidate before timing. Final
zero-hash-augmented503test run and152availablecompat pass; missingFirefox
launch is unchanged. Current performance targets are still running, not
accepted. No memory benefit is translated into an unmeasured RSS/JS-heap claim.

Final8Bplain5k targets:39 process medians/117 ordinals, no joint all-six

> 5% loss. This does not resolve performance: apply.insert+10.92/+7.72%,
> 5/6slower bothcontrols (parentpairedIQR4.20pp); apply.remove+16.19/+15.17%,
> 4/6slower both, wideIQR31.52pp. replace.tail−9.19/−8.60%,0/1slower;
> apply.replace−7.07/−7.99%,1/2slower. First-run values.sameIndex+41.36/+44.91%
> (6/5slower) andvalues.tail+28.43/+25.95%(6/5slower) also remain diagnostic
> concerns. All rows/controls/IQR retained. Tuple/words targets continue;
> no acceptance, neutrality or complete-full-suite claim.

Final8Bplain target suites all complete(default3, six balanced triples each):
5k39process/117ordinals, tuple88/264, words56/168. Words has no joint all-six

> 5% loss. Tuple third-run projection8values is+49.80/+41.43%, all6slower
> bothcontrols, despite its process-median+4.72/−3.38%,3/6slower both.
> Tuple projection4sequence+7.07/+12.27%,5/6slower; projection100empty-create
> +10.88/+8.88%,6/5slower. Retain all other flags/controls/IQRs; this candidate
> is NOT accepted. No fullALL7 or official README run yet.

Three paired original5k apply-window CPU profiles completed. All original39
cases/setup/warmup retained, selected original bursts only, same production
flags without trace flags; inspector sampling is diagnostic-only and timings
are excluded from acceptance. Each window has only~48samples and substantial
Profiler.post time. JS apply/readResult account for most non-post samples;
the standalone canonical getter is not a demonstrated dominant self-time.
Do not infer a quantitative lookup fraction or API gain from these profiles.

Next one-line probe deletes the forced noinline attribute from the borrowed
getter. This lets LLVM reuse caller mode/arena facts and avoid call/argument
materialization/spills; expected effect must be checked in final Wasm.
Potential cost is lookup-body duplication/bundle growth. Same8Bhash+index
layout, exact keys, all allocation/data/API semantics. Gate artifacts first,
then rerun matched targets if viable. No tail shortcut or new cache is
implemented: endpoint identity proof and relevant original contexts remain
future diagnostics, not a bypass of existing parent/extent/pending checks.

Unforced-inline getter probe: REJECT at artifact gate. LLVM removes the
standalone getter and duplicates its work into callers. Wasm+1463B, final
minified raw+1696B/gzip+637B each/Brotli+377/+255B. No CPU-speed claim from
this unmeasured variant. Restore the exact final8Bplain table.

Next concrete apply target: original5k apply.insert prepares a sender that
appends consecutive local edits at its tail, producing extension Gossip after
the first new root. Receiver apply currently hashes the parent identity for
every extension. A visible positive tail with offset=false is its canonical
root (the same root invariant already used by snapshot export). If its full
Session/start equals the extension anchor, use that existing index; otherwise
perform the unchanged exact lookup. No new cache/field, clock/order rule or
allocation. Apply all existing extent, duplicate, pending, fragmentation,
Footage and convergence logic after choosing the identical parent.

This removes a hash lookup and call/argument materialization for contiguous
remote extension, not only a fixed-size benchmark. Tuple/nonextension paths
short-circuit on the existing extension classification. Offset tails and
concurrent mismatched parents retain fallback lookup. Risk: a failed tail
check can add loads to nontail extensions, and the extra branch can grow code.
No speed fraction is inferred from short CPU profiles; they did not establish
getter self-time dominance. Gate artifacts/exact public replay and matched
original apply/words/tuple/full suites. No new SIMD/MLP algorithm claimed;
verify removed call on the matching path in final Wasm.

Tail probe compiles: Wasm131195(+410B vsaccepted, +102B vs8Bplain),
minified raw+346B/gzip+37/+41B/Brotli+20/−152B. All503unit tests and
152availablecompat pass; known localFirefoxbinary stillmissing. No speed
claim/acceptance. Start full auxiliary checks and exact native memory, then
six balanced original5k triples with THREE DISTINCT implementations:
base=accepted, plain=8Bplain, tail=8Btail. Plain is NOT an identical null
control. Compare tail directly to both; final acceptance still needs true
identical accepted controls/fullALL7 and the other original target contexts.

After timing, collect three paired diagnostic tuple profiles of the unresolved
third-run8-index values/value.random contexts, both modes, retaining all
original runs/sizes/operation order/warmup and defaultflags. Profiling wraps
whole original measure(mode,size,operation,50), including untimed fixture
construction/check/destruction inside each burst. Samples/timings therefore
are diagnostic only; filter API ancestry and do not infer acceptance speedups.
Write only separate profiling files in frozen benchmark folders; original
benchmark files and root benchmark methodology remain unchanged.

Tail5k six-order three-implementation comparison completes: target apply.insert
+13.96% vsaccepted,+6.16% vs8Bplain (5/4slower), pairedIQR14.39pp vsaccepted.
Apply.remove+5.13/+2.86%,4/3slower; replace.tail−6.28/−1.50%,1/3slower.
No joint all-six >5% process/ordinal flag, but no demonstrated target benefit.
REJECT tail shortcut; restore only the pre-tail apply.cpp. Three paired
diagnostic tuple profiles also finish. Firstpair projection8values has~125
samples including largeProfiler.post contribution; most API ancestry is
runtime_values/readValues, not containment. Candidate/base allocations/check
work are also inside the profile scope. No quantitative speed/equivalence
claim; retain all24profiles/logs for later small-values investigation.

Next exact algebraic simplification for8B FULL-HASH slots only:
H(s,t)=P(s*0x9e3779b9+t mod2^32). P consists of xor-right-shifts and odd
32-bit multiplications, each bijective on uint32. Therefore H(s,t)=H(s',t')
and s=s' imply t=t' for ALL32-bit values. The stored full hash and Session
comparison already prove the start equal; remove the redundant canonical
start load/compare. Hash collisions across different Sessions still compare
the full canonical Session and continue probing. This is NOT a truncation,
probabilistic equality, ID restriction or claim of injectivity over64-bit
identity pairs. It would NOT be valid for the earlier5-bit fingerprint slots.

No field, container, hash/capacity/wire/clock/order change; memory savings
remain8B vs12B per canonical slot. The existing public queued-parent test
includes distinct same-hash and zero-hash pairs from different Sessions;
all132parents/assertions are retained. Measure final load/branch deletion,
all artifacts and original target/full-suite performance before retention.
No SIMD/MLP change is assumed; goal is deleting unnecessary scalar work.

Session-only exact-check candidate freezes ascanonical-index-session. Final
Wasm131020B(+235Bvsaccepted,−73Bvs8Bplain). Getter loads8→7, WAT166→155;
setterloads26→25,442→418. No newparallelism claim. Final ESM/CJS raw−32B
each; minified raw instead+117B each; minifiedgzip−39/−38B, Brotli−117/−177B.
StandaloneWasm gzip−24/Brotli−2B, gluegzip−29/Br−94B. Therefore transfer
forms shrink and native memory target remains, but not every raw form shrinks.
All503unit/152availablecompat tests pass, including the zero/colliding-hash
public-parent cases. KnownFirefoxlaunchonly. Begin AUX211938/native checks,
three paired nine-fixture native memory and six balanced ORIGINAL5k/default3
triples vs independently timed identical accepted controls. No acceptance or
fullALL7/official README run yet.

Session-only-check5k six balanced triples complete:39process/117ordinals,
no joint all-six >5% loss. Apply.insert−3.07/−6.76%(3/4slower),remove
+1.77/+0.87%(3/3slower),replace−4.04/−3.48%(1/2slower). These do NOT prove
universal speedup/equality. Middleinsert+12.54/+4.60%,6/4slower, and random
remove+5.56/+4.76%,4/4slower, remain uncertainties. Sequence+0.70/−3.23%,
4/2slower, creation−1.51/−0.83%,2/3slower. All rows/IQR retained.

Full guard begins: six balanced true-control triples across ALL7 original
suites/default3internalruns. Parent/control physical build isidentical
accepted admission-claims-shared-set; candidate canonical-index-session.
Root source/dist hashes, every original benchmark/script and package/config
file are checked exact before starting. Ignore ONLY separately generated
diagnostic profile files in frozen folders, never original benchmark code.
No source edit/profiling/other benchmarks during timings. No acceptance or
official root README refresh yet.

Full session-check guard completes: all seven original suites, six balanced
triples, three internal runs each. All1,002 memory/data rows have no increase;
161/763 process-median rows improve >5%,92 worsen >5%. Three rows worsen
in all six pairs against BOTH independently timed identical controls:
tuple4 value.random+5.86/+7.62% (absolute+1.37ns; pairedIQR1.19/8.12pp),
string1024 replace.middle+8.84/+6.94% (+121.46ns;IQR11.97/9.40pp), and
ranges100 attachment insert+17.39/+11.77% (+256.68ns;IQR15.23/7.91pp).
Third-run ranges100insert is also+23.00/+16.13% in all six. Retain every
less-consistent flag in canonical-index-session-full-joint-triage.json and
the complete primary/control/identical timing, ordinal and space diffs.
Do not accept this build or call it regression-free. No official README run.

Refine the same canonical-index family before deciding retention. Local
positive/reducing clocks generate fresh identities. Remote apply performs
duplicate detection before admission, and growing/extension paths return
without admission. Their canonical table writes are therefore known-new:
probing canonical keys through the arena a second time cannot find an existing
identity. Add a native insert-for-absent operation and use it ONLY in these
three algorithms. Preserve the existing overwrite-capable set during trusted
hydration, including its current handling of repeated input identities.
Reserve at the same75% threshold, probe only occupancy, store the unchanged
full hash/root and increment count. No new fields, layout, validation, wire
format or concurrency rule. This is a refinement of the measured insertion
cost, not a bypass of remote duplicate checks. Expected: fewer source/arena
loads and comparisons in insert/remove/replace/apply; risk: retaining both
setter paths may grow output. Gate all artifacts and full correctness first,
then original tuple/text/attachment targets with unchanged sizes/runs. A fresh
complete guard is still required before acceptance. SIMD/MLP remain unchanged;
inspect final scalar probe code for actual removed loads/branches.

The unconstrained-inlining absent-insert probe grows Wasm131020→131553B.
LLVM folds its loop/growth into callers rather than retaining a shared body:
apply WAT4285→4479, loads253→264. Its minified gzip is+76/+79B vsaccepted.
Reject this code shape at artifact gate; no CPU claim from this unmeasured
variant. Add noinline to only the same new native insert method. The outlined
build is130150B Wasm(−635vsaccepted), final rawESM/CJS−1172B each,
minifiedraw−911B each, minifiedgzip−457/−455B, Brotli−315/−432B.
All six measured artifact forms shrink, including standaloneWasm/glue.
Final native insert is109WATlines,5loads,3stores, noSIMDtokens, calling
the existing reserve. The retained general setter is still available for
hydration. Its previous canonical session-check body is418lines/25loads.
This compares function work, not a measured percentage speedup. It removes
the duplicate exact-identity source reads from known-new writes; probing is
still a dependent scalar chain and creates no new SIMD/MLP stream. All tests
and actual native memory checks start before original target timings.

Outlined absent-insert correctness complete:503Vitest and152availablecompat
pass, only the known missing localFirefox launch fails. All211938 exact
auxiliary assertions pass, including reordered/duplicate delivery and future
anchors. Ordinary/dense/retirement native checks pass. Three paired nine-fixture
memory repetitions retain the previous8B-slot savings and identical numeric/
binary snapshots. No new owner allocation or layout. All root src/dist files
(63), original benchmark/scripts(46) and three package/configuration files
are checked against the frozen candidate and accepted benchmark inputs.

Start a staged full guard, without accepting between stages. StageA runs
all original tuple,text,attachments suites, six balanced true-control triples,
default3internalruns and original sizes. This includes all previously all-six
loss contexts and every other row in those suites. If viable, stageB runs the
remaining original lifecycle,throughput,words,batch suites using the same six
orders/runs/unchanged seeds. Join both stages as a complete7-suite comparison;
retain every result, never substitute selected favorable runs. No source,
profiling, build, tests or other benchmarks while either timing stage runs.
No acceptance or official README refresh until the complete guard and any
necessary independent confirmations are resolved.

Stage A completed successfully. It contains 290 process-median rows and 870
run-position rows. No process row is slower in all six pairs against both
identical controls. The original targets remain mixed: tuple4 value.random
+8.83/+2.73% (5/4 slower pairs, paired IQR9.13/4.63pp), string1024
replace.middle+1.32/approximately0% (2/3 slower, IQR9.16/11.97pp), and
ranges100insert+6.23/+13.14% (4/5 slower, IQR15.07/10.64pp). Do not label
all three improved or resolved merely because the previous all-six condition
no longer holds. The final string1MiB value.random ordinal is+33.83/+30.00%
in all six pairs (IQR34.41/10.42pp); this is unresolved. Other five-of-six
flags in tuple sequence, text apply, attached reads and apply are retained in
the complete stage-A triage. No general speedup or acceptance is claimed.

Before stage B, independently repeat all three original stage-A suites in
six fresh balanced true-control triples, retaining every size, operation,
internal run and result. This checks both the large-text read flag and the
other mixed rows without selecting only favorable contexts. Combine the two
six-pair distributions as twelve independent process pairs per row; do not
duplicate the first cohort or count its three internal runs independently.
No source or build changes before this confirmation. Stage B remains required
for acceptance even if these confirmations resolve the target uncertainties.

Independent confirmation A completed, all original runs retained. Across
twelve process pairs, no >5% loss occurs in at least ten pairs against both
controls, in either the290process rows or870ordinal rows. This is not proof
that every duration is equal. Process rows improving/worsening >5%:
tuple13/5, text18/2, attachments20/13. The original targets are now:
tuple4 value.random+8.38/+2.30%(11/8 slower,IQR9.06/7.49pp), string1024
replace.middle−2.65/−2.15%(2/5 slower,IQR7.09/11.50pp), ranges100insert
+4.28/+8.81%(7/7 slower,IQR7.77/16.94pp). Large-text third-run value.random
is+6.26/+2.55%(10/7 slower,IQR18.40/24.28pp), so its original+30% gap did
not reproduce at the same magnitude in the independent cohort.

Remaining mixed differences are preserved, not dismissed: array1MiBcreate
+8.19/+7.34%(8/10slower,IQR7.28/5.51pp), enabled100 attached-values
+16.04/+16.72%(11/9,IQR17.47/12.38), attached-text+23.74/+28.23%(9/10,
IQR29.93/32.57), single-range6000remove+13.70/+16.01%(8/7,IQR28.74/24.39).
Other attached reads have broad distributions too. All row arrays and medians
are in canonical-index-admit-outlined-A12 comparison/triage files. No claim
of universal neutrality, resolved attachment performance, or acceptance.

Continue the required stage B with all original lifecycle,throughput,words,
batch suites, six balanced true-control triples/default3 unchanged. Root
source/dist, benchmark/scripts and configuration are reverified first. Keep
the same frozen builds and both stage-A cohorts. Further investigation of
the mixed rows remains required after the full guard; no source changes or
official README regeneration yet.

Stage B and the joined complete seven-suite guard finish successfully.
All1,002memory/data rows have no increase. Of763timing medians,85 improve

> 5%,163 worsen >5% in this first full cohort; there is no joint all-six
> process-median loss. However the complete ordinal guard has real counterexamples:
> third-run10k remove.random+9.87/+13.12% in all six pairs against both controls,
> absolute+135.22ns, paired IQR5.16/3.07pp. First-run15k value.sameIndex is
> +27.48/+29.51% all six, with IQR28.20/15.60pp. Second-run1k lifecycle
> value.head is+11.36/+18.46% all six with much broader IQR46.12/64.86pp.
> The original large-text ordinal is also flagged in the first cohort, but its
> independent twelve-pair result was already reported above. All process/ordinal
> mixed rows, null-control differences and space rows are retained in the
> canonical-index-admit-outlined-full primary/control/identical diffs and joint
> triage. Do not equate absence of a process-median flag with absence of losses.

REJECT the8B borrowed-key representation, including its admission refinement
as a combined candidate. Its native-memory savings and smaller bundle are
real, but the complete guard does not satisfy the required performance tradeoff.
No individual unrelated read regression is attributed to the hash lookup
without causal evidence. Earlier profiles were diagnostic, not proof of such
attribution. No new optimization accepted or official README run.

Restore only the fifteen native files changed by this experiment from the
exact pre-experiment backup, first verifying that the backup equals the frozen
accepted build and each current file equals the measured candidate. Preserve
all prior accepted/user changes and the stronger public collision tests.
The known-absent admission optimization is separable: next test it with the
original12B exact Session/start/root slots and original getter. Only insert,
remove,apply use the new native admission method; hydration retains overwrite
semantics. No borrowed-key template, owner callback, Tuple dependency change
or key-source indirection. This removes the rejected machinery instead of
compensating for it with more state. Expected memory is unchanged vsaccepted;
bundle and CPU improvements must be measured anew, not inferred from8B results.

The original12B-key admission candidate freezes as canonical-admit-12.
Only four native files differ from the accepted source. All borrowed-key,
owner-source and Tuple-validity machinery is removed. FinalWasm130207B
(−578B), rawESM/CJS−810B each, minifiedraw−724B each, minifiedgzip−282/−281B,
Brotli−153/−255B. All six artifact forms shrink. Final absent-insert kernel
is169WATlines/6loads/4stores, including growth checks and the existing rehash
call; noSIMDtokens. It stores all three original words. Local insert loads
100→89, remove116→98; apply263→263, with fewer lines. These are static
generated-code findings, not claimed runtime percentages. Probe dependencies
remain scalar; unchanged exact-key lookup adds no borrowed-arena latency.
Full correctness and actual native-memory checks precede original timing tests.

Canonical-admit-12 correctness complete:503Vitest/152availablecompat pass;
only the known missing localFirefox launch fails. All211938 exact auxiliary
assertions and ordinary/dense/retirement checks pass. Three paired nine-fixture
native-memory repetitions have identical snapshots and zero allocation delta
in all27comparisons. No retained-memory reduction is claimed for this variant.
Root63source/dist files,46benchmark/scripts and3configuration files are exact
against the frozen build and original inputs. Begin six balanced original5k
throughput triples/default3, parent/control the same accepted physical build;
no concurrent source/build/profile/test work. Full seven-suite guard still
required before retention or official README regeneration.

Original5k guard completes:39process/117ordinal rows, no joint all-six >5%
loss. This is not a general speedup. Apply.insert−4.09/−1.92%(3/4 slower,
IQR26.27/10.86pp), apply.remove−4.77/−5.44%(3/2,IQR15.09/7.40),
apply.replace−0.65/−0.87%(1/2,IQR2.95/6.37). Constructor+5.18/+8.92%
(5/5,IQR8.88/14.45) and its third ordinal+12.50/+10.17%(5/5) remain
unresolved. Middleinsert+11.26/+6.50%(5/4), randomremove+3.28/+6.14%(4/5),
tailremove+5.40/+7.95%(4/5) are also retained, not hidden behind the small
apply improvements. Source/memory/artifact evidence supports continuing the
required complete original seven-suite six-triple guard, not acceptance.
Reverify exact frozen inputs, keep all current data, and run no other heavy
work during the full guard. No new optimization accepted or README refresh.

Canonical-admit-12 full seven-suite six-triple guard completes. All1,002
space rows are exact, with no memory or serialized-size saving or increase.
168/763timing medians improve >5%,92 worsen >5% in this cohort. One joint
all-six process-median loss: batched concurrent.words receive+7.22/+5.75%.
The ordinal guard also flags second-run15k replace.random+9.49/+6.83%,
external MessagePack causal.characters decode, and batched concurrent.words
receive positions. Every mixed row and both identical-control comparisons
remain in canonical-admit-12-full primary/control/identical diffs and joint
triage. Do not call this build accepted or regression-free.

Independently repeat the complete original batch suite in six fresh balanced
true-control triples/default3 first. It includes the process-median loss and
the external codec flags, without changing any input, warm-up, size, order or
work. Retain the original cohort; combine all twelve matched process pairs
instead of replacing slow runs. The throughput random-replace flag and any
remaining full-guard uncertainty still need resolution before acceptance.

Independent batch confirmation completes. Combined twelve-pair receive
medians are+4.50/+5.14%, but the within-pair ratio medians are+1.01/+1.91%
(IQR10.23/4.36pp;7/9 slower pairs). The original7% gap did not reproduce at
the same magnitude. Do not mix the ratio of pooled duration medians with the
median of matched-pair ratios: cohort baseline durations differ. Both are
retained for every row. No joint >5% loss in at least10/12 pairs appears in
the100process or300ordinal batch rows. Other mixed rows remain recorded;
this is not proof of universal neutrality or acceptance.

Continue with six independent original full-suite A/B confirmations, alternating
AB/BA order, default3runs, all original sizes/inputs/seeds/operations unchanged.
The initial complete guard already has two independently timed identical
accepted controls. These new confirmations use one accepted process and one
candidate process per pair; do not describe them as another two-control
cohort or inflate the independent process count. Keep both initial controls
and every original/confirmation row. This checks the random-replace ordinal,
lifecycle snapshot differences, text/words and all other apparent losses
before deciding whether the small artifact improvement is worth retaining.
No source/build/profile/test work during timing, no acceptance/README refresh.

Independent full A/B confirmation completes. Combined twelve-pair comparisons
retain both initial controls, with the six new A/B accepted processes shared
between the two comparison schemes, explicitly identified in the joined scope.
All1,002memory/data rows remain exact. Timing medians:84improve >5%,67worsen

> 5%. No row is slower in all twelve pairs, but that is not the acceptance test.
> Second-run15k replace.random remains+15.09/+10.39% (paired medians+10.96/
> +14.81%,10/12slower both,IQR22.26/20.86pp). Batched random.characters
> receive is+5.77/+7.59%(11/12both,paired+4.42/+4.49%,IQR10.42/10.45).
> Other consistent or mixed rows, including external codec timings, are fully
> retained in canonical-admit-12-joined diffs. The earlier concurrent.words
> receive flag reduces to+3.68/+2.91%(paired+1.41/+1.26%,8/12both).

REJECT canonical-admit-12. Its artifact reduction is real, but the complete
guard and independent confirmation do not establish the required performance
result, and it has no memory or serialized-size benefit. No cause is invented
for external codec/read changes. Restore only its four native source files
from the exact accepted backup after checking current frozen hashes. Rebuild
and verify the original accepted module hash. All earlier accepted/user work
and stronger public collision tests remain intact. No new optimization accepted
and no official README regeneration is due.

Next memory target is JavaScript handle allocation. The module currently owns
both the binding-slot array and a separate array of released handle indices,
plus a counter equal to the binding-slot array's high-water length. Released
binding slots can hold their next-free indices, removing the separate free
array. Derive new indices and first-runtime seeding from the existing outer
array length, which never shrinks. Preserve exact LIFO reuse, once-only release,
failed construction, finalization and callback reentrancy. No Footage values,
native identifiers, replication/wire semantics or per-owner field changes.
Audit all binding-table walks, including the memory estimator, for the new
released-slot representation. Expected: lower retained JS heap after handle
churn with one surviving owner; ordinary API paths and Wasm stay unchanged.
Gate artifacts, real GC heap measurements, correctness/future-ID/reuse checks
and the complete unchanged benchmark suite before any retention.

## Reusing released handle slots

The accepted native source and generated module were restored exactly;
the glue SHA-256 is
`2f90b1ec80c7927489fe16339810ec03f4a4de91925c26a7c1e230a9a211dbbf`.
Only the TypeScript handle allocator is under investigation now.

Released outer binding slots hold the next free handle. The head denotes
either a released slot or the next unused index, equal to the outer table
length. New indices and first-runtime seeding derive from that length, so
the separate free array and high-water counter disappear. The exact LIFO
reuse order, failed-construction cleanup and collector duplicate protection
are preserved. Live binding reads use erased type assertions, with no new
runtime helper. The memory estimator skips released numeric slots and combines
its two walks over the same table.

Initial negative-head and frontier-head variants are retained as separate
artifact probes. Neither changed any Wasm byte. The array-predicate frontier
variant passes the existing memory/lifetime suites after correcting two
allocation-specific expectations: after one owner is destroyed, 80 becomes
72 bytes; after both are destroyed, 32 becomes 16 bytes. The formerly counted
free array no longer exists. Shared Footage and surviving values still have
their original assertions. No convergence or content expectation is weakened.

Five fresh-process heap pairs retain exactly one Projection after temporary
owners are explicitly destroyed, with JS process garbage collection before
both samples. At 1,024 temporary owners, the median paired heap reduction is
10,304 bytes; at 32,768 it is 272,264 bytes (IQR 6,776 bytes), with every pair
lower. Native allocation deltas are identical in all pairs. The slot estimate
falls by exactly 8,192 / 262,144 bytes respectively. The zero-churn control
has a paired delta of -72 bytes in all five pairs. These are retained-heap
diagnostics after handle churn, not per-owner RSS claims or a replacement for
the official fresh single-instance estimate. All raw samples and process RSS
are retained under handle-links-array-heap.

Size remains under investigation: the range-check variant reduces distributed
ESM/CJS by 109 bytes and their gzip by 39/37 bytes, while hypothetical minified
gzip grows by 7/1 bytes. Sharing the existing array predicate across its 21
client call sites reduces raw bundles by 204 bytes and minified bundles by
213/93 bytes; minified gzip still grows by 2/3 bytes and ESM Brotli by 68 bytes.
These differences are reported explicitly, not called an all-artifact win.
The shared predicate is a direct intrinsic reference, not a wrapper or extra
allocation. Its correctness, actual heap effect and API timings are still
being checked before any retention decision.

The selected explicit-predicate variant now passes all 503 Vitest tests and
152 available compatibility checks; only the previously unavailable local
Firefox executable fails to launch. All 211,938 auxiliary assertions and the
ordinary, dense and retirement checks pass. The native module remains byte
identical. An equivalent destructured-predicate probe is retained separately;
its minified gzip is slightly larger, so the exact tested explicit assignment
was restored and source/dist hashes reverified.

Fresh-process heap measurements for this exact variant reproduce the saving:
five paired runs at 1,024 temporary owners save 10,312 bytes in every pair;
32,768 owners save a median 272,408 bytes (IQR 608 bytes), all pairs lower.
Native allocation deltas are identical. The zero-churn control has median
-72 bytes, but one +6,464-byte observation is retained, not discarded or
called negative per-owner memory. Full raw process samples remain available.

Original 5k throughput, six true-control triples/default three internal runs:
39 process medians and 117 ordinals have no joint all-six >5% loss. This does
not establish neutrality: values.head is +6.91/+10.66% in five pairs against
both controls. Empty create is -1.34/+1.13%, snapshot create -2.80/-4.08%,
apply.insert +3.40/+2.38%, apply.remove -0.47/+0.17%, and random remove
+4.20/+4.60%. All paired distributions are retained for the full guard.

Six independent constructor/destroy burst pairs also exercise both fresh
indices and an entirely reused 32,768-owner pool while preserving one live
Projection. Fresh create is +1.91% (paired +1.06%, IQR 4.75pp, 3/6 slower),
fresh destroy -3.55% (paired -3.97%, IQR 5.79pp, 1/6 slower). Reused create
is -1.05% (paired -1.09%, IQR 2.62pp, 2/6 slower), reused destroy -0.51%
(paired -0.97%, IQR 5.76pp, 3/6 slower). These diagnostic bursts include
identical loop/owner-array overhead and any automatic JS process garbage
collection; they do not replace the official isolated API timings.

Start the complete original seven-suite guard: six alternating A/B pairs,
default three internal runs, all original sizes, operations, seeds and work.
The accepted build supplies a fresh matched baseline for each pair. The
earlier targeted guard also retains two independently timed identical controls.
Do not present the new A/B cohort as two-control triples. No source changes
or other heavy work during timing. No acceptance or official README update
until the complete guard and apparent losses are resolved.

The first three full pairs expose an eight-byte increase in each text
`estimatedBytes` row, with snapshot/update bytes unchanged. This benchmark
subtracts memory after destroying a prepared owner from memory after reusing
that handle. Previously, popping the separate free array subtracted one
eight-byte estimated slot during creation. With an intrusive link, the same
outer slot is retained before and after reuse. Thus this incremental estimate
loses the old negative free-slot contribution; it is not evidence that the
live owner retains eight more bytes. Preserve all reported differences and
check absolute before/after slot totals separately before a decision. No
benchmark calculation or input is changed.

The six complete A/B pairs finished successfully. Input verification still
matches all 63 source/dist files, 46 original benchmark/script files and three
configuration files. The full diff contains 763 timing rows, 2,802 internal-run
ordinals and 1,002 space rows. Of the process-level medians, 78 improve by over
5% and 66 worsen by over 5%; this is not a regression-free result. Binary
concurrent decode is +9.86% (1,793.30 to 1,970.15 ns, paired median +11.19%,
IQR 26.30pp), slower in all six pairs. Twenty-nine ordinal rows also have
an over-5% pooled-median loss and the same direction in every pair. Examples
include 5k/10k replace.head (+7.02/+7.60%, paired IQR 2.13/2.68pp), and a 100
Strip random remove (+6.84%, paired IQR 3.45pp). The complete distributions,
including apparent improvements and mixed losses, remain in
handle-links-predicate-full-primary-*-single-comparison.json. Native code is
byte identical; these data do not establish a native bottleneck or a causal
explanation for every observed difference. No external ranking is claimed.

Do not retain this combined predicate/handle variant or refresh the official
README for it. Remove the shared-predicate change and investigate only the
handle representation, leaving all ordinary input-shape checks unchanged.
That separates the actual memory optimization from a size-motivated rewrite
of 21 existing calls. The rejected code, raw runs and artifact probes remain
available for comparison; previous accepted/user changes are preserved.

The absolute text-memory diagnostic confirms the incremental-estimate cause:
both builds retain 8,656 estimated bytes with the live 1,024-character array
owner (440 native + 8,216 JS slots). After destruction the accepted build
retains 80 bytes (64 native + 16 JS), versus 72 (64 + 8) in the candidate.
Reusing the handle restores the same 8,656-byte live total. Thus the original
benchmark's +8-byte delta is preserved and explained, with no change to its
measurement. Raw absolute samples are in handle-links-predicate-absolute-memory.

## Handle storage without shared input predicates — pending

Restore only client.ts from the exact handle-links-range backup, preserving
all earlier accepted/user edits. The sole difference from the rejected
predicate variant is the restoration of the 21 direct Array.isArray calls
and removal of their shared alias. This is a new isolated measurement, not
an assertion that the alias caused every mixed full-suite result. Native
source/module and data formats remain unchanged. The high-water free head,
released numeric links, exact LIFO reuse and combined diagnostic-memory walk
remain under investigation.

The build is frozen as handle-links-local. All 503 Vitest tests, 152 available
compatibility checks and 211,938 auxiliary assertions pass; the only overall
test-command failure is the known missing local Firefox executable. Ordinary,
dense and retirement checks pass. Source/dist and original input verification
again checks 63/46/3 files. Distributed ESM/CJS shrink by 109 bytes and their
gzip by 39/37 bytes. Minified artifacts instead grow by 23/11 bytes and gzip
by 7/1 bytes; Brotli shrinks by 2/58 bytes. Do not call this an all-size win.
No source, compiler option or dependency change is made to hide those costs.

Five fresh-process memory pairs for this exact build reproduce the retained
heap benefit after temporary owners are destroyed, with one live survivor:
1,024 owners save a median 10,304 bytes (paired IQR 7,480), and 32,768 save
272,264 bytes (IQR zero). Every nonzero-churn pair is lower, and all native
allocation deltas are identical. Zero-churn differences are 183,408, 6,840,
-72, -72 and -72 bytes: preserve the entire distribution, not just its -72
median. No universal cold-heap or RSS improvement is claimed. Raw results and
the summary are under handle-links-local-heap.

Start the original 5k throughput target with six balanced three-build
permutations, two separately timed identical accepted controls, all 39 cases
and default three internal runs. The accepted full-suite baseline has just
been remeasured in the previous complete A/B cohort. This target alone cannot
authorize retention; a full original-suite comparison remains required.

The isolated 5k target completed all six true-control triples. Across 39
process medians and 117 ordinals, no over-5% loss has all-six direction against
both controls, and no such loss has five-of-six direction against both. This
does not establish neutrality: merge.duplicate is +6.41/+6.88% (paired
+5.42/+2.31%, IQR 6.07/6.56pp, slower in 6/4 pairs); the first internal
merge.insert ordinal is +8.07/+5.08% (paired +7.14/+0.89%, IQR 3.43/20.06pp,
slower in 6/4). All rows are retained under handle-links-local-target-5k.
Proceed to six alternating A/B pairs of the complete original seven suites,
default three internal runs. No source edits or other heavy work while timing.
The complete cohort has one accepted baseline per pair, not two controls.

The isolated handle-storage full cohort completed all six A/B pairs. It has
763 timing rows, 2,802 ordinals and 1,002 space rows: 89 process medians improve
by over 5%, while 48 worsen. Enabled/6000 values.attached is +17.30% (paired
+17.14%, IQR 15.41pp), slower in all six pairs. String/1024 insert.append is
+17.06% (paired +15.08%, IQR 14.84pp, five slower pairs). The targeted
merge.duplicate loss does not reproduce in the full cohort. All complete
distributions remain in handle-links-local-full-primary. Snapshot/update
bytes are exact; the 18 incremental text-memory differences are the already
verified eight-byte subtraction effect. Inputs reverify 63/46/3. Do not retain
the current layout or refresh official README results for it.

The actual benchmark runtime factory was used for Ignition inspection, without
an extra diagnostic export. Removing nextProjection shifts context references:
for example, Projection.insert retains its 87-byte body but its runtime-insert
context slot moves from 38 to 37. The raw call/insert/value/readResult bytecode
logs are retained under handle-links-local-bytecode. This proves an additional
generated-code difference, not that every loss is caused by that difference.

Next isolated refinement: place the existing Array.isArray intrinsic reference
in the former nextProjection declaration position. Use it only in the small
attachment-snapshot helper, inputSize helper and release guard (six calls),
leaving the ordinary call/apply input-shape checks untouched. The extra captured
reference replaces the deleted captured counter without adding a function,
per-owner field or free array. Check whether hot function instructions and
context operands actually return to their accepted layout. Measure all
artifacts before timings; preserve the real memory benefit and exact handle
reuse semantics. This differs from the rejected 21-site alias, which changed
the hot apply/call bodies. No performance claim until generated-code inspection
and representative matched measurements support it.

## Preserving the benchmark's hot JS instructions — pending

Freeze the refinement as handle-links-context. It references the existing
Array.isArray intrinsic at the old counter declaration position and uses it
at six cold-helper/release call sites. There is no new function or per-owner
storage. The original 21-site alias is not restored; apply() and call() retain
their direct input checks.

Actual benchmark-factory Ignition comparison now verifies all instructions
and context operands, not only body lengths. The six exercised functions are
identical to the accepted build: call (1,618 bytecode bytes), Projection.insert
(87), runtime insert (876), Projection.value (53), runtime value (210) and
readResult (4,117). Raw logs and full normalized instructions are under
handle-links-context-exact-*. The initial diagnostic did not exercise call;
its partial logs are preserved separately. The corrected probe also removes
and replaces content, and the analyzer now rejects an unexercised filter.
Bytecode identity is evidence about generated work, not optimized-code timing
or proof that context layout caused every earlier loss.

The final Wasm is still 130,785 bytes, byte identical. Distributed ESM/CJS
shrink by 114 bytes, gzip by 20/18, Brotli by 114/89. Minified ESM/CJS shrink
by 33/3 bytes; their gzip instead grows by 2/11 bytes. Minified Brotli changes
by +10/-116 bytes. All artifact observations remain explicit. No compiler,
minifier, dependency or data-format change. Correctness, actual retained heap
and representative original timings remain gates before any retention.

This exact context-preserving build passes 503 Vitest tests, 152 available
compatibility checks, 211,938 auxiliary assertions and the native owner/dense/
retirement checks. The sole overall test-command failure remains the known
missing local Firefox executable. Final root/frozen input verification again
matches 63/46/3 original files.

Fresh-process JS process GC measurements reproduce the retained-heap saving
in every one of five matched pairs: zero churn -72 bytes, 1,024 destroyed
temporary owners -10,312 bytes, and 32,768 -272,576 bytes, each with paired IQR
zero. Exactly one survivor remains, native allocation deltas match in every
pair, and all raw process/RSS samples are retained under handle-links-context-
heap. These observations do not make a per-live-owner RSS claim.

Start the complete original text suite, six balanced true-control triples,
two independently timed identical accepted builds and default three internal
runs at all original sizes/representations/operations. This tests the earlier
small-text append loss without altering its sixteen suffix edits, value read,
Footage representations, warmups or API timing. A targeted pass would still
require the complete seven-suite guard before retention. No source changes
or other heavy work while timing.

The context-preserving text guard completed six true-control triples, all
114 process medians and 342 internal-run ordinals. Small string append narrows
to +4.16/+1.53% (paired +7.49/+4.89%, IQR 10.00/14.80pp, four slower pairs
against each control); do not call the earlier loss completely eliminated.
More decisively, array/1024 sequence.array is +16.10/+11.17%, slower in all
six pairs against both controls: 1,436.48/1,500.20 ns baseline medians versus
1,667.70 ns candidate. Paired medians are +12.00/+10.38%, IQR 18.08/18.20pp.
The complete text diff and all raw controls remain in handle-links-context-text.

Do not retain this refinement or any intrusive JS-handle variant from this
family. Restore only client.ts from its exact pre-experiment accepted backup,
and return the two physical slot estimates and their experiment-only README
sentence to the restored representation. Keep all earlier accepted/user edits,
the strengthened convergence test and all measurements. Bytecode identity
did not establish performance neutrality; no universal causal explanation
is claimed. No official README benchmark refresh is due for rejected code.

## Standalone writer predictor stores — unaccepted hypothesis

The handle family has been fully restored, including its allocation-specific
test expectations. Source/dist verification against the accepted checkpoint
again passes 63/46/3. No native change from that family remains. Complete
accepted baseline samples are available from the fresh six-pair full guard
and latest original text controls, with unchanged build/runtime/inputs.

Final accepted Wasm contains an outlined WordsWriter<false>::append body with
734 WAT lines, 34 static loads and 26 stores. Its final instructions store
previous_start at offset 24 and previous_size at offset 28, including a fresh
coordinate-start load. In this specialization, start/size predictors are never
read: prediction, RLE and flush consumers are compile-time dictionary-only.
Previous_session is still used and must remain. BatchWriter inherits the true
specialization, which must keep all predictors and behavior. Archive review
finds related failed reader-cache/layout and batch-state experiments, not this
two-store removal; do not repeat their extra layouts or codec classes.

Move only those two assignments inside the existing if constexpr(Dictionary)
block alongside count. Preserve all fields, offsets, classes, templates,
formats, canonical coordinates, RLE, Session admission and APIs. Expected:
delete two steady scalar stores and possibly one load from standalone encoding;
no retained-owner, wire-size or heap-saving claim. There is no runtime branch
and no additional allocation. SIMD has no useful independent vector kernel in
two unused scalar stores; remove them rather than vectorize them. The lookup/
byte-emission dependency chains stay unchanged, so no new ILP/MLP is claimed.
Verify actual linked instructions/artifacts, correctness and representative
words/batch/full-suite timings before retention. Raw pre-change body is
writer-false-before.wat; source backup is writer-false-before.hpp.

Build/freeze writer-false-state succeeds. The final linked comparison changes
exactly one function and adds none: standalone append goes 734 to 721 WAT
lines, 34 to 33 static loads and 26 to 24 stores. Dictionary encoding and
every other matched native body have identical canonical instructions.
No vector operations are introduced or removed in the changed body. No owner
layout, field, allocation or byte format changes.

Wasm is 130,764 bytes (-21); its gzip is -8 bytes and Brotli unchanged. Final
distributed ESM/CommonJS, raw and minified, are each -24 bytes; raw gzip -11
and minified gzip -8. Preserve counter-metrics: glue Brotli +37 bytes and
minified ESM Brotli +20, while raw ESM/CommonJS Brotli is -90/-41 and minified
CommonJS -70. All results remain in writer-false-state-artifacts; instruction
comparisons are writer-false-state-native. Full correctness and unchanged
original words/batch/full-suite timing remain required before retention.

Writer candidate correctness passes 503 Vitest tests, 152 available
compatibility checks, 211,938 auxiliary assertions and ordinary/dense/retirement
native checks. The known absent local Firefox executable is the sole overall
test-command failure. Final source/dist/original input verification passes
63/46/3. Start six balanced true-control triples of original words and batch
suites, default three internal runs, against two separately timed identical
accepted builds. No heavy concurrent work or source changes during timing.
All original data sizes, seeds, operations, serialization and warmups remain
unchanged. A full seven-suite comparison is still mandatory before retention.

All six targeted true-control triples completed. Words has 56 process medians
(2 improve / 5 worsen over 5%) and 168 ordinals; batch has 100 process medians
(10 improve / 19 worsen over 5%) and 300 ordinals. No over-5% loss has all-six
direction against both controls at either level. Mixed rows are not dismissed:
the second numeric concurrent-decode ordinal is +8.51/+26.91% (paired IQR
17.07/30.50pp, slower 5/6 pairs); first causal-word batch author is
+11.49/+10.61% (IQR 13.46/6.91pp, slower 6/5). All other five-of-six flags,
including external serialization timings, remain in writer-false-state-target-
triage.json and the complete row distributions. A target pass is not claimed
as a regression-free runtime result.

Every one of 2,736 metadata/document/update/memory scalars is exactly equal
against each control across the six pairs. Twenty-seven additional matched
native-memory/snapshot fixtures also have exact live/destroyed allocation and
snapshot digests. No data or retained-memory saving is claimed. Start the
complete original seven-suite guard: six alternating A/B pairs, one accepted
baseline per pair, default three internal runs and unchanged original inputs.
No source changes or other heavy work while timing. Independent full-cohort
measurements will also investigate the remaining targeted timing ambiguity.

Calibrate the targeted timing procedure using its two separately timed,
physically identical accepted controls. No benchmark or candidate timing is
changed or corrected. The null comparison itself has over-5% pooled-median
shifts in 10/56 words and 21/100 batch process rows, plus 55/168 and 85/300
ordinals. Three process rows have an all-six positive shift despite identical
code: numeric/random apply +5.70% (paired +1.02%, IQR 6.23pp), batch append
receive +28.12% (paired +20.31%, IQR 27.51pp), and concurrent-mixed batch author
+8.91% (paired +6.32%, IQR 4.14pp). Seven ordinal rows have all-six shifts in
either direction. The complete raw control arrays and comparison are retained
in writer-false-state-target-null-controls.json. These observations prevent
treating an all-six sign heuristic alone as proof of causation; they do not
erase candidate losses or establish neutrality. Resolve ambiguity using the
independent full cohort and matched follow-ups as needed.

The independent full cohort completed all six A/B pairs and input verification
still passes 63/46/3. All 1,002 space rows are exact. Of 763 process medians,
62 improve and 76 worsen by over 5%; ten have an all-six positive shift,
including enabled/6000 attachment remove (+12.28%, paired IQR 4.02pp) and
25k apply.remove (+9.03%, IQR 4.00pp). Full lifecycle apply.random is +0.61%
(paired +0.06%, IQR 2.67pp), sequence -2.28% (paired -0.63%, IQR 4.28pp),
binary append apply -0.34%, and small string append +0.03%. All 2,802 ordinal
distributions and the complete row diff are retained under writer-false-state-
full-primary. The unchanged-code calibration remains relevant uncertainty,
not an adjustment or grounds for discarding unfavorable samples.

Do not retain this cleanup. The 21-byte native / 8-byte minified-gzip saving
is real, but there is no clear practical targeted timing benefit to justify
the unresolved complete-suite differences. This does not prove that removing
two unused stores caused every apparent loss. Restore only writer.hpp from
writer-false-before.hpp, touch its timestamp and rebuild before checking the
accepted module hash. No memory, data or speed improvement is retained from
this attempt, and no official README benchmark refresh is due.

## Inline tuple state — unaccepted hypothesis

The writer experiment is restored and rebuilt. Source/dist verification again
matches all 63/46/3 accepted inputs; raw module glue SHA-256 is again
2f90b1ec80c7927489fe16339810ec03f4a4de91925c26a7c1e230a9a211dbbf.
No new optimization from the December 6 experiments has been accepted yet.

Actual one-owner allocation diagnostics give 200 released native bytes for
an empty ordinary owner and 320 for an empty four-index tuple after warmup.
The tuple currently owns both the 192-byte Projection and a separate Tuple.
Emscripten layout compilation proves Tuple is 76 bytes, while ordinary-only
Strips, structural endpoints/count, gate position and Traversal total 80.
A discriminated inline union plus the existing tuple pointer occupies 84 bytes;
the complete Projection remains exactly 192 bytes, with no vtable. Source,
IR and static assertions are retained as tuple-inline-layout.cpp/.ll/.log.
This layout proof is not an implemented runtime or an allocation-saving claim.

Prototype one active mode in that existing storage. Keep the current tuple
pointer as a borrowed discriminator pointing into the inline member; construct
and destroy only the selected member. Put this storage in a base subobject so
ordinary arena destruction remains after shared replication state, preserving
ordinary free order. Keep frame_count, last_insert and shared_content_count
common: the ABI intentionally accesses the latter two in both modes. Keep
all algorithms, clocks, ACK semantics, versions, fields, Footage/attachments,
canonical coordinates, packet/snapshot formats and TS interfaces unchanged.
Existing component files remain separate. No new runtime or virtual dispatch.

Audit found a tuple snapshot currently falls through an ordinary structural
loop whose head is implicitly zero. Put that existing normal section in the
else branch of its existing tuple branch; the inactive union member must not
be read. All other mode-specific field accesses must be audited likewise.
Tuple mode is selected before construction by the existing snapshot header
peek; source audit confirms its state is assigned only in the constructor,
so no live mode switch or extra transition helper is required.

Expected target: one fewer allocation and roughly 80 fewer allocator bytes
per small tuple owner, while ordinary owner size/allocation remains unchanged.
Risks: lifetime/exception cleanup, unguarded structural accesses, const-offset
and generated-code changes, destructor ordering, bundle size and unrelated API
timings. Prove sizes and real allocation before claiming the saving. Inspect
final linked constructors/destructors, allocation calls, SIMD copies and scalar
loads/stores. No SIMD rewrite is proposed; existing arenas/version arrays stay
unchanged. Removing one allocation/pointer dependency may shorten construction
and reads, but no ILP/MLP speedup is assumed. Require all public tests and
full-suite before/after measurements before retention; preserve the exact
accepted source backup and never reset earlier/user changes.

Prototype tuple-inline-mode builds successfully. Actual compiled Projection
still has sizeof 192. A base stores one active structural/tuple union plus the
existing non-owning tuple discriminator; no new allocation or virtual dispatch.
Mode-aware field accesses remain in their original component/algorithm files.
The structural snapshot section is now the else branch of tuple export, so
tuple state never reads the inactive structural head. Shared counters and clocks
remain common. All pre-existing accepted/user changes were backed up before
the prototype; the mechanical member-reference changes have a separate manifest.

All six cold/warmed four-index tuple allocation pairs save exactly 80 native
bytes: 320 to 240 released on destruction (-25%). Eighteen ordinary empty,
text and fragmented pairs are exact. All 27 additional snapshot digests match;
the 12 tuple/dynamic/sparse fixtures save 80 bytes each, with identical
after-destroy totals, and 15 ordinary fixtures have identical allocation.
Three fresh-module many-owner repetitions also give -80/-81,920/-2,621,440
native bytes at 1/1,024/32,768 held four-index tuple owners. At 32,768, live
allocation is 10,616,840 to 7,995,400 bytes and linear-memory capacity is
12,320,768 to 8,519,680; after destruction the native totals match exactly.
These are actual native allocation/capacity observations, not JS-heap or RSS
attribution. Original one-owner estimates remain the official memory method.

Every measured artifact shrinks: Wasm -117 bytes (-119 gzip/-195 Brotli),
glue -135 (-119/-110), raw ESM/CommonJS -278 (-171 gzip, -300/-222 Brotli),
minified bundles -65 (-114/-107 gzip, -171/-293 Brotli). Runtime_create's
linked body changes 1,077 to 927 WAT lines, loads 38 to 28 and stores 32 to 28;
one static allocation call disappears. No SIMD rewrite is introduced. Other
matched body changes reflect member offsets and mode paths, not new algorithms.
Full symbol/instruction and artifact records remain under tuple-inline-mode.

The original 503 tests and 152 available compatibility checks pass, as do
211,938 auxiliary assertions and ordinary/dense/retirement checks. A focused
public-API diagnostic confirms both accepted and candidate builds recover both
modes after a fixed tuple exceeds addressable capacity. The existing lifetime
suite previously covered injected native headers after initialization, not an
exception while the native constructor is still incomplete. Add this distinct
case there, using a count which fails before backing allocation, with unchanged
error/cause and subsequent independent edits. The complete rerun passes 504
tests and 152 available compatibility checks; only the known missing local
Firefox executable fails to launch. No existing expectations are weakened.

Start six balanced true-control triples of the original tuple suite at all
default sizes/modes/operations and three internal runs. Root source/dist and
the 46 original benchmark/script files plus three config files match the
frozen candidate. No source edits or other heavy work while timing. The full
seven-suite comparison is still required before acceptance; no official README
benchmark refresh is due until the optimization is actually retained.

The original tuple target completed six true-control triples: 88 process
medians and 264 ordinals. No over-5% loss has all-six direction against both
controls, but tuple/4 replace.random remains unresolved: +6.28/+6.79%, paired
+6.68/+8.29%, IQR 4.31/4.78pp, slower in 6/5 pairs. The first tuple/8 sequence
ordinal is +14.91/+10.89%, slower in 6/3 pairs with wide dispersion; all raw
rows remain included. Empty tuple creation is -3.61/-4.06% at size 4,
-4.32/-2.74% at 8, -4.52/-4.89% at 100, and -0.44/-5.28% at 2. These are
targeted observations, not a whole-runtime neutrality claim.

After interruption, source/dist and the 46 original benchmark/script files
plus three config files reverify exactly. Node 24.16.0 / V8
13.6.233.17-node.49 and the HP Optimized power profile remain unchanged.
Start the complete seven-suite comparison with six alternating A/B pairs,
one freshly measured accepted baseline per pair and the original default
three internal runs. This cohort supplies independent repetitions for the
uncertain tuple rows and checks unrelated methods. Do not edit source or run
other heavy work during timing. No acceptance or official README benchmark
regeneration yet.

All six complete A/B pairs finished, and frozen inputs still verify 63/46/3.
Of 763 process medians, 116 improve and 71 worsen by over 5%; eight losses
have the same direction in every pair. In particular 10k remove.sameIndex is
970.79 to 1,039.31 ns (+7.06%, paired +6.27%, IQR 1.85pp), and 65,536-unit
string remove is 1,049.32 to 1,141.96 ns (+8.83%, paired +6.44%, IQR 4.67pp).
Twenty-six ordinal rows also have all-six positive shifts. All 1,002 space
rows have no increase; twelve decrease, nine by more than 5%. Full lifecycle
apply.random is -0.30% (paired +0.42%, IQR 7.16pp), sequence +2.19% (paired
+0.76%, IQR 3.49pp). Complete distributions remain under
tuple-inline-mode-full-primary, including all 2,802 ordinals.

The independent full tuple repetitions resolve the earlier size-4 replacement
flag inconsistently: target +6.28%, full -1.91%; across the twelve actual pairs
the paired median is +3.62%, IQR 8.61pp. The combined tuple file preserves both
original control arrays and explicitly records that the six full-suite pairs
share one baseline, not two independently timed controls. Across-cohort pooled
medians are descriptive only because absolute timing scales differ. No null
control correction or unfavorable-sample removal is applied.

Reject this base-class layout: its real memory/size savings do not establish
an acceptable whole-runtime tradeoff in the presence of the unresolved losses.
Static instruction counts in insert, find_frame, apply and remove retain the
same loads/stores/vector counts; no lost SIMD explanation is supported. Preserve
all raw evidence and test a different inline-union layout independently. No
optimization was accepted here, so no official README regeneration is due.
