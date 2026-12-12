# Memory and data optimization — December 7, 2026

## Direct inline tuple state — unaccepted hypothesis

The December 6 base-class layout is rejected after its complete six-pair
seven-suite guard. Keep its exact frozen source and all results; the accepted
baseline remains admission-claims-shared-set. Root TypeScript, algorithms and
the numeric/binary formats are unchanged throughout this family.

Test a different owner layout: put the active structural/Tuple union directly
inside Projection, after actor, and retain the mode pointer after frontier.
Delete ProjectionData. Compilation of tuple-inline-direct-layout.cpp proves
the complete owner remains 192 bytes and restores the original actor,
last_insert, shared_content_count, clocks, containment, pending, frontier and
mode-pointer offsets. Only frame_count and the last ordinary structural fields
must move to fit the 80-byte mode union. Tuple remains 76 bytes. No new storage,
indirection, runtime, algorithm or format is added.

Hypothesis: preserve the measured 80-byte tuple allocation saving with fewer
abstractions and less movement of shared hot state. The preceding full guard
is the fresh complete baseline; its target controls remain available. Do not
assume field offsets caused every prior loss or claim lost vectorization:
the inspected hot bodies retained their load/store/vector counts.

The explicit destructor destroys only the active union member before ordinary
automatic shared-member destruction. This changes normal arena free order
relative to the base-class trial and accepted owner; test cleanup, constructor
exceptions, reuse, allocation and capacity rather than assuming neutrality.
Failed Tuple construction must leave no active union resource to destroy.
All component files and mode guards remain separate and unchanged. Inspect
final linked code for allocation removal, exception cleanup, SIMD stores and
scalar dependencies, then run all public tests and original suites. No new
SIMD or independent load stream is proposed. No source change is accepted yet.

Direct-layout artifact gate: reject. Actual owner allocation reproduces the
80-byte saving in all six cold/warmed tuple pairs, with eighteen ordinary
pairs exactly unchanged. But Wasm grows 130,785 to 130,913 bytes; minified
ESM/CommonJS grow 142 bytes and gzip 106/108 bytes. Some Brotli forms shrink,
others grow. Runtime_create decreases 1,077 to 1,042 WAT lines, 38 to 36 loads
and 32 to 31 stores; this is less removal than the rejected base layout. No
speed/full-suite or correctness-suite win is claimed for this variant. The
layout/owner/artifact/native diagnostics remain under tuple-inline-direct.

## Inline mode bit — unaccepted hypothesis

Remove the remaining borrowed mode pointer entirely. All reads of tuple state
already have a mode guard; refer directly to the inline Tuple member. Store the
mode bit beside last_insert, a materialized arena index, not a public logical
coordinate. Strips reserve checks its 64-bit byte count against size_t before
allocation, and every slot requires at least 68 bytes on wasm32. Consequently
an arena index cannot reach 2^31. Audit finds only value reads and assignments
of last_insert, never its address/reference or external data. Keep all 32 bits
on wider native platforms by choosing the bitfield width at compile time.
Session IDs, logical times, tuple indices/capacities and serialized lanes retain
all their existing bits. This is different from the two rejected pointer-based
layouts and introduces no extra field, helper class, allocation or scan.

Expected wasm32 owner size: 188 instead of 192 bytes; allocator diagnostics must
establish whether this saves eight actual bytes in ordinary owners, and 88
bytes versus the separate-Tuple baseline. Risks are bitfield read/write masks,
mode guards, construction failure, aliasing and non-local code layout. Inspect
the final native code and every artifact before timing. No assumed SIMD/ILP/MLP
gain: a direct member may remove a pointer load, while the tag masks add work.

The compiled last-insert-tag variant (`tuple-inline-tagged`) has sizeof 188.
All six tuple owner pairs release 320 to 232 bytes (-27.5%); eighteen ordinary
pairs save eight bytes, including empty owners 200 to 192. All 27 additional
snapshot digests match exactly: twelve tuple fixtures save 88 bytes and fifteen
ordinary fixtures eight bytes, with equal after-destroy totals. Three many-owner
repetitions save 88 bytes at one owner and 90,104/2,883,576 bytes at 1,024/32,768;
the aggregate is eight bytes short of 88 times the count because the actual
allocator totals include allocation geometry. Do not claim exact scaling from
sizeof. At 32,768, native live allocation is 10,616,840 to 7,733,264 bytes;
linear-memory capacity is 12,320,768 to 8,519,680. No JS-heap/RSS attribution.

Raw Wasm grows 236 bytes, minified bundles 222 bytes (+0.12%); all gzip/Brotli
forms shrink, including minified gzip -128/-123 bytes and Brotli -200/-320.
These are not an across-artifact no-growth result. Making the constructor-only
mode bit const produces byte-identical Wasm/glue/bundles; the exact final
`tuple-inline-tagged-const` build passes 504 Vitest tests, 152 available
compatibility checks and 211,938 auxiliary assertions plus owner/retirement/
dense checks. The known absent Firefox executable is the only test-launch
failure. No speed or complete-suite pass is claimed yet.

Final native insert adds 27 WAT lines and one load; remove adds 16 lines,
while insert_batch loses three loads. Apply changes scalar loads/stores
263/207 to 250/200 and vector tokens 81 to 101. Exact vector-op counts show
two extra v128 loads/stores, but also more lane replacements/splats; this is
not proof of a SIMD speedup. Pointer removal does not create an independent
memory stream. Keep exact native records, not source-level assumptions.

Refine the bit placement before timing: last_insert has nine source accesses,
including resets on normal operations. shared_content_count has four accesses,
three guarded by an actual hydrated shared binding. Put the same immutable mode
bit beside that count instead, restoring full-width last_insert and avoiding
its read/modify/write masks. The count cannot reach 2^31 on wasm32: each root
is retained as a complete Insertion during parsing and then in its arena;
allocation rejects unaddressable sizes before either can exist. The outgoing
internal binding-count header already reserves the high bit for sharing.
Keep the full count width on wider platforms. This adds no state or semantic
branch. The expected memory saving is identical, but all artifacts, final code,
correctness and timings must be rechecked for this different placement.

The shared-count bitfield removes the added insert load (100 to 99) but expands
split_strip by 62 WAT lines/nine loads and extend by 63 lines/eleven loads.
Wasm is +220 bytes, minified bundles +264, though all gzip/Brotli forms shrink.
No timing/full correctness claim is made for this variant. The tag masks around
the three decrements are now visible unnecessary work: these sites execute only
in normal mode with a positive shared-root count, so subtracting one cannot
cross or change the high mode bit.

Test `tuple-inline-word-tag`: keep the same packed word but remove the bitfields.
Normal-mode decrements remain plain whole-word decrements; one inline is_tuple
predicate reads the tag. Constructor hydration preserves the existing tag when
setting the count. Use size_t so a wider native build preserves all 32 count
bits beneath its wider high tag; wasm32 stays one word. Full-width last_insert
and every public lane stay unchanged. Token-aware edits touch only Projection
mode guards, leaving Reader/local tuple flags and comments untouched. They also
touch algorithms/replace.cpp, so exact family rollback now covers nineteen
native files; the original complete native backup already contains this file.
Its before hash matches the accepted source. No source or timing acceptance yet.

Word-tag artifact probe: Wasm +181 bytes, minified bundles +199, all gzip/
Brotli forms smaller. The predicate already lowers to a signed-less-than-zero
test in final Wasm; rewriting it as a signed cast would not remove a mask and
is not a new experiment. No speed/correctness-suite claim for this build yet.

Correct attribution: the nine/eleven extra split_strip/extend loads also exist
in the original base-class and untagged direct-union builds. They are not caused
by the mode-bit masks. The shared bitfield adds 22/11 WAT lines relative to
those same functions in the untagged direct build. All counts remain preserved.

Inspect the shared own_content fragment loop next. Union-member expressions can
weaken the compiler's type-based alias information. Test a local Strips reference
in that one existing function, replacing repeated structure.strips expressions.
It adds no retained pointer, helper or allocation; the referenced Strips object
does not move and this function does not grow its arena. Hypothesis: the typed
local reference restores redundant-load elimination in its inlined copies.
Require final Wasm evidence before attributing any effect to alias analysis.

The single Strips reference removes two loads in split_strip, none in extend;
its module saves six bytes relative to the preceding word-tag variant. Extend
has its own fragment loops, so no change there was expected from own_content.
Next use a local reference to the complete active Structure in split_strip and
extend. It stays valid across arena growth because it refers to the owner, not
an arena slot or cached lane. This restores both linked functions exactly to
their accepted load/store/vector counts: split 112/77/16 and extend 136/116/9.
Both WAT line counts also match the accepted build. Final module is +68 bytes,
raw bundles -65, minified raw +70, and minified gzip -211/-209. These are native
and artifact observations, not a timing acceptance.

Apply's tuple branch still changes vector lane operations when the Tuple is
accessed directly as a union member. Probe a typed Tuple reference returned by
two small inline const/non-const accessors, used only after existing mode guards.
Construction/destruction still address the actual member directly. This tests
the corresponding alias-information path without stored references, extra
checks, allocation, casts, new mode state or algorithm changes. Inspect final
Wasm and all artifacts before selecting an exact variant for public tests and
targeted/full-suite timing.

Typed tuple accessors produce byte-identical Wasm/glue/bundles to
tuple-inline-structure-alias (raw glue SHA256
f841a68d72baa2d9f92a086210735ea5df55c6872b77855b673d13152a866b40).
Delete both accessors and restore their eight source files exactly from that
frozen build, touching restored timestamps. No getter code is retained merely
because it looked useful. No new timing claim.

Last constructor probe before timing: default-initialize the empty structural
union member, then explicitly destroy it and construct Tuple only for tuple
mode. Shared fields and the tag retain their existing initialization order.
An empty Structure owns no allocation, and a failed Tuple constructor cleans
its partial members before the incomplete Projection's automatic shared fields.
No live instance changes mode. Hypothesis: the compiler can coalesce zero
initialization and discard overwritten tuple-side stores, shortening the current
1,044-line creator without a new helper. Check actual code for redundant stores;
do not assume their elimination or a creation-speed improvement. Re-run full
public correctness, allocation/snapshot diagnostics and original timing suites
only for the exact selected build. All previous variants remain unaccepted.

Reject the default-initialized-union constructor on correctness grounds before
any performance decision. A standalone C++23 Wasm/EH lifetime probe explicitly
destroys its first default-initialized variant, then throws constructing its
replacement. The first destructor runs twice (former=2, replacement=0): automatic
constructor-failure cleanup revisits the originally initialized variant. An empty
Structure can hide that error, so the public allocation-failure case alone would
not establish valid C++ lifetime semantics. Preserve the exact header and probe,
restore the safe manual active-member construction, and touch the header.
No invalid constructor implementation is retained or benchmarked for acceptance.

The local complete-Structure references have actual code-generation benefit.
Test the same typed-reference boundary for remaining ordinary field expressions
through inline structural const/non-const accessors. Existing mode guards and
the raw union construction/destruction stay unchanged. No tuple accessor remains.
Retain this only if final linked code removes work; otherwise remove both methods.

Select the exact formatted `tuple-inline-structural-ref` build for timing.
It uses safe manual union construction, an inline Tuple, a high mode bit in the
normal-only shared count, two inline structural reference accessors and the
three local references already inspected. No tuple accessor, default union
initializer, base class, mode pointer or earlier rejected implementation remains.
Actual sizeof is 188; clocks/tables retain the accepted offsets. Wider native
size_t retains all 32 public/internal count bits below its own high mode tag.

All 504 public Vitest tests and 152 available compatibility checks pass. Only
the previously absent local Firefox executable fails launch. All 211,938
auxiliary assertions and ordinary/dense/retirement probes pass. The final-build
memory verification pairs 24 owner, 27 snapshot and nine many-owner fixtures:
ordinary owners save eight bytes, tuple owners 88, all after-destroy totals
match, and all 27 numeric/binary snapshot digests match. Many-owner counts retain
the measured eight-byte aggregate rounding difference already documented above.
These are actual native bytes, not JS-heap or RSS estimates.

Every artifact shrinks. Wasm 130,785 to 130,720 (-65; gzip -245/Brotli -247),
glue -106 (-266/-174), raw ESM/CommonJS -203 each (gzip -201 each; Brotli
-303/-217), minified -111 each (gzip -239/-233; Brotli -260/-363). Generated
creator loads/stores are 38/32 to 36/31, insert 100 to 99 loads, insert_batch
45 to 42, remove 116 to 112, dispatch 511 to 510. Split/extend load/store/vector
counts match the accepted build exactly. Find_frame and its lambda lose six
and sixteen WAT lines with equal load/store/vector counts. Apply's changed
vector ops remain recorded, without claiming a SIMD speedup or new independent
MLP stream. Exact native/artifact records are retained under this build name.

Frozen input verification matches 63 source/dist, 46 original benchmark/script
files and three configs. Start six balanced true-control triples of the original
tuple suite at every default size/mode/operation, then six triples of original
throughput at the existing 10k scale to investigate the rejected layout's
remove.sameIndex loss. Each uses the original three internal runs and two
separately timed identical accepted controls. No benchmark implementation,
operation order, seed procedure, flags or payload changes. Complete original
seven-suite regression comparison is still mandatory before any acceptance.
No source edits or other heavy work during timing. README remains at the last
accepted official checkpoint until a change is actually retained.

Both targeted cohorts completed all six true-control triples, with unchanged
63/46/3 inputs. Tuple: 88 process medians, 13 improve and six worsen by over5%
against the primary control, no joint all-six process or ordinal loss. The
unresolved tuple/4 create.sequence row is 1,617.15 to 1,720.54 ns (+6.39/+3.55%
against parent/control, paired +10.91/+4.10%, IQR 12.06/13.06pp, slower6/4).
Tuple/4 replace.random is -0.38/+0.51%; no broad empty-creation speedup is
claimed. All six worse primary rows, including user-irrelevant length timings,
and the three five-of-six ordinal flags remain in the full saved comparisons.

At10k, 39 process medians have17 primary improvements and two over5% losses,
with no joint all-six process/ordinal loss. remove.sameIndex is1,077.99 to
1,032.15 ns (-4.25/-4.65%, paired -3.46/-1.75%, IQR12.74/8.79pp). apply.remove
is2,104.20 to2,001.80 ns (-4.87/-5.01%, paired -7.10/-4.69%, IQR10.72/6.76pp).
apply.replace is -3.78/-3.80%; remove.random is +2.47/+4.20% with wide IQR.
The two over5% primary rows are values.head (+5.09/-1.80%, IQR31.53/19.09pp)
and values.middle (+5.74/+6.48%, paired -4.89/+7.14%, IQR23.76/20.86pp,
slower2/3). First-run duplicate merge and second-run tail removal also have
five-of-six ordinal shifts; none is silently discarded.

These are targeted observations with remaining uncertainty, not whole-runtime
neutrality. Start six alternating A/B pairs of all seven original suites with
one newly measured accepted baseline per pair, original default three internal
runs and unchanged inputs. This independently checks the uncertain target rows
and every unrelated metric. No source edits or other heavy work while timing.
No acceptance or official README benchmark regeneration yet.

The complete six-pair ALL7 guard finishes successfully with unchanged63/46/3
inputs. Of763 timing medians,157 improve and66 worsen by over5%. Four primary
rows have positive direction in all six pairs: enabled/6000 attachment apply
+36.64% (paired+33.59%, IQR39.91pp), prepend batch apply+21.55% (+19.82%,
IQR35.09pp), individual random-character encode+7.20% (+6.06%, IQR4.01pp), and
individual random-word author+8.09% (+5.31%, IQR4.84pp). Sixteen ordinal rows
also have all-six positive shifts. Preserve every complete distribution and
all19 five-of-six process flags; no all-six sign heuristic alone establishes
causation, and no loss is corrected using control drift.

All1,002 space rows have no increase. Full lifecycle apply.random is+0.16%
(paired-1.83%, IQR4.33pp), sequence-2.84% (-1.71%, IQR5.44pp). The independent
full 10k remove.sameIndex is-2.73% (-2.92%, IQR9.83pp); values.middle is-4.13%
(-6.68%, IQR10.19pp), resolving the earlier target direction inconsistently.
Tuple/2 replace is-1.69% (-3.34%, IQR4.95pp). Tuple/4 hydrated create remains
+2.17% (+3.71%, IQR7.51pp), slower in all6; tiny ordinary values+5.55%,
slower5/6. These uncertain outcomes need investigation rather than acceptance.

Combine the six targeted and six full pairs for tuple and10k throughput using
combine-target-full.mjs. Save all12 actual before/after arrays, with an explicit
statement that the full half shares ONE control across the two comparisons.
Tuple/4 create is+5.31% pooled primary, paired+5.04%, IQR13.34pp, slower12/12;
the secondary comparison has no over5% process row. Different cohort scales
make paired/cohort differences essential. No separate partial cohort is counted.
All88/264 tuple and39/117 10k rows remain represented, including ordinal flags.

Do not accept yet. Confirm the four flagged domains using six balanced original
batch/attachments/words/text true-control triples at default sizes and default
three runs. This also covers the five-of-six large-text and binary-concurrent
apply flags. No source changes, reduced workload or simultaneous profiling.
Resolve remaining tuple/25k ordinal uncertainty using further matched work or
generated-code/profile evidence as needed. The mode word is logically immutable
but shares mutable count storage; inspect actual mode loads/hoisting before
attributing losses to it. A simpler const inline-Tuple self-pointer with typed
structural references is a possible distinct fallback, not an implemented or
accepted change. It would give up the eight-byte ordinary-owner saving while
preserving the larger tuple allocation saving; any fallback needs its own full
artifact, correctness and timing checks. Do not retry the earlier pointer-layout
probe unchanged: it lacked the now-proven typed-reference load elimination.

Confirmation completes all six true-control triples with exact63/46/3 inputs.
It does not establish a neutral mode-word layout. Across the12 actual full+
confirmation pairs, individual random-word author is+5.57% primary (paired
+5.16%, IQR3.30pp, slower12/12); the secondary comparison shares the full half
and has a different direction count. Prepend-batch apply is+11.32/+20.45%
pooled, paired+5.76/+6.94%, IQR31.54/40.05pp, slower11/10. Other combined
batch rows remain biased worse;100 process rows have6/3 improvements and27/48
over5% losses against the two comparisons. One confirm-only ordinal (second
individual random-character receive) has an all-six loss against both controls.
Keep all100/300,88/264,56/168,114/342 distributions, including favorable text
and words rows and unresolved attachment flags. Reject this exact representation
as a retained optimization; no official benchmark refresh is due.

Profile original random-word individual author and prepend-batch apply windows
separately, using temporary instrumented copies under the frozen builds. Original
benchmark files are unchanged. Inspector hooks/traces are diagnostic only and
never enter acceptance timings. Three profiles per build/phase identify native
Traversal/find/insert, split_strip, containment and arena growth alongside JS
readBytes/readResult. API-window sampled totals are13.245/13.726ms for author
and6.027/6.968ms for apply. These small sample totals do not establish a precise
5% cause or prove mode-load hoisting loss; preserve raw profiles and mapped
symbol summaries. No footage compression or wire change is proposed.

## Restore traversal-view alignment — unaccepted refinement

Source review of the sampled paths identifies a specific layout regression:
Traversal holds a pointer and capacity, eight adjacent bytes used together.
The accepted owner places it at80; the union layout places it at76. Every
native owner is allocated with at least eight-byte alignment. The union view
can therefore straddle an eight-byte boundary whereas the original cannot.
Move only gate_position after Traversal inside the80-byte Structure. This puts
Traversal at72 and gate_position at80, with frame_count still84 and all clocks,
tables and the mode/count word unchanged. Owner size stays188, no padding,
allocation, narrower lane, branch, method or algorithm is added.

Hypothesis: restore natural alignment of the two hot view words and adjacency
of gate position/frame count, preserving all8/88-byte owner savings. This is a
layout/possible cache-locality hypothesis, not proof that misalignment caused
the measured batch losses. SIMD/ILP instruction opportunities must be inspected
in final Wasm; a single directory walk gains no independent MLP stream. Require
all artifacts, correctness, exact data/memory diagnostics and matched original
timings. Keep the rejected mode-word build frozen; a const self-pointer remains
an alternative only if this simpler change fails. No optimization accepted.

Exact aligned build passes504 public tests,152 available compatibility checks,
211,938 auxiliary assertions and all ordinary/dense/retirement probes. Existing
Firefox absence is unchanged. The full48 owner/54 snapshot/18 many-owner records
are deeply identical to the preceding build after normalizing only its build
label: every actual allocation, after-destroy total, linear capacity and digest
is equal. Thus the8/88-byte savings persist with no new data-format change.
Static compilation gives owner188, Traversal72, gate_position80, frame_count84.

All artifacts still shrink against accepted: module-65, glue-106, raw bundles
-203each, minified-111each; minified gzip-243/-239 and Brotli-265/-385. The
isolated native comparison changes11 function bodies but every matched body's
WAT line/load/store/vector count is identical. This is a field-address/layout
probe, not emitted SIMD, additional ILP or a proven latency improvement.

Use six balanced triples of original batch and attachments/default sizes/3runs
for a bounded target comparison: accepted=admission-claims-shared-set,
previous=tuple-inline-structural-ref, candidate=tuple-inline-aligned-view.
These are THREE DISTINCT builds, not two identical null controls. The primary
comparison must preserve accepted performance; the secondary directly tests
whether the one field reorder improves the prior layout under the same current
conditions. Do not require a loss against both comparators to count a regression
against accepted. No original benchmark files or workloads change. A complete
new ALL7 guard is mandatory before retention. No source edits/heavy work during
timing and no official README regeneration until an actual acceptance.

The aligned layout completes six balanced target triples and is rejected.
Against accepted,78/100 batch process rows exceed5% slower; prepend-batch
apply is+32.41% (paired+21.23%, IQR24.24pp). Against the prior rejected layout
it is+21.21%, not an improvement. Attachment flags remain mixed; six rows
are slower in all six primary comparisons. No full-suite or acceptance claim.
All raw and derived target results are retained.

## Borrow the inline Tuple through a pointer — unaccepted refinement

Return to the old unaligned Structure ordering and full32-bit content count.
Keep the proven typed structural references, replace the shared mode/count bit
with a borrowed Tuple pointer at the end of the192-byte owner. This gives up
the8-byte normal-owner saving but should preserve80 bytes per tuple, avoiding
a separate76-byte allocation plus allocator rounding. No separate tuple domain,
wire format, frame semantics or algorithm changes. Destructor destroys only
the active union member; it must never delete the borrowed pointer.

The initial const-pointer variant passes504 tests and152 available compatibility
checks, with the known unavailable Firefox executable. It takes the address of
the not-yet-active union member in an initializer and triggers a compiler warning.
Refine to a default-null borrowed pointer assigned only after construct_at
succeeds; remove the redundant mode getter. Build succeeds without warnings.

Final module130667 bytes(-118); minified bundles shrink170 bytes each, but
minified gzip grows19/21 bytes and ESM Brotli9 bytes. These actual increases
remain explicit; nothing is accepted yet. Core insert/remove/split/extend retain
exact baseline load/store/vector and WAT-line counts. Apply retains263/207/81
loads/stores/vector occurrences but drops24 WAT lines. SIMD kernels are unchanged;
there is no newly exposed independent ILP or MLP stream. The hypothesis is an
allocation/locality improvement, not a vectorization speedup. Require actual
memory/data checks and matched timing before any retention decision.

Safe borrowed-pointer correctness completes:504 tests,152 available compatibility
checks,211,938 auxiliary assertions and retirement/dense probes pass. The only
compatibility failure is the existing unavailable Firefox binary. Actual24
owner pairs show normal memory unchanged and a tuple saving of80 bytes; the
warm four-index case falls320->240(-25%). All27 snapshot fixtures preserve
numeric/binary digests and after-destroy totals. Ordinary memory is identical;
tuple fixtures save80 bytes. Across nine many-owner pairs, savings are exactly
80*N:32,768 live tuples fall10,616,840->7,995,400 bytes(-2,621,440), and linear
capacity12,320,768->8,519,680. This is native allocator/capacity data, not JS-heap
or RSS measurement.

An initializer-only const-pointer spelling is also frozen and rejected before
further tests/timing: it still emits the union uninitialized warning and its
minified gzip grows27/29 bytes, worse than the safe default-null pointer. It
makes no new lifetime/parallelism/performance claim. Restore only the safe
borrowed-pointer header, refresh timestamp, rebuild and verify frozen inputs.

Time the safe exact build against two physically identical accepted controls,
six balanced triples, original batch/attachments/tuple defaults with three
internal runs each. Memory savings do not override CPU regression, and the
19/21-byte gzip increase remains unresolved before retention. No source edits,
profiling, builds or other heavy activity during timing. A new complete ALL7
guard remains mandatory; no candidate has been accepted or README refreshed.

Safe borrowed-pointer target completes all six true-control triples. Batch100
process rows:49 improve>5%,4 worsen>5%; no all-six/mostly joint process loss.
Prepend-batch apply is-1.31% primary (paired-0.87%, IQR26.78pp, slower2/6);
individual random-word author-7.85% (paired-7.65%, IQR4.90pp, slower1/6).
This improves the previous representation's troubled targets, but does not
establish a neutral overall layout.

Attachments88 process rows:24 improve>5%,26 worsen>5%; eight joint five-of-six
flags remain. Range/100 sequence is+20.23/+23.29% against primary/control
(paired+19.00/+20.85%, IQR18.80/20.90pp, slower5/6 in both). Its first internal
run is+13.60/+17.22%, slower6/6 in both. Single-range/6000 apply is+9.87/+31.65%
(paired+12.68/+26.36%, IQR15.30/31.59pp, slower5/6 in both); its first internal
run is+29.29/+25.29%, slower6/6 in both. Other uncertain flags include range/100
apply, range/6000 insert, and attached reads. All distributions remain intact.
Tuple88 process rows:9 improve>5%,10 worsen>5%; no joint mostly/all process
flag. No length-only flag is treated as a meaningful target win or loss.

Reject the borrowed-pointer candidate under the no-regression/no-bundle-growth
goal; no additional complete-suite acceptance claim is made. The80-byte tuple
saving does not justify unresolved attachment costs and19/21-byte gzip growth.
No external ranks or exact causal explanation are inferred. All valid target
results, correctness checks, memory observations and artifacts are retained.
Restore the entire inline-family's exact19 native files from pre-experiment
copies after confirming root matches the frozen candidate. Refresh timestamps
and rebuild; preserve the valid constructor-failure and stronger parent-collision
tests, all earlier accepted changes and user edits. No official README benchmark
refresh is due because this family produced no accepted optimization.

## Share fixed and dynamic Tuple storage — hypothesis

After restoring all19 outer-owner files, the accepted glue SHA256 is exactly
2f90b1ec80c7927489fe16339810ec03f4a4de91925c26a7c1e230a9a211dbbf.
No union remains in Projection. Source review identifies a smaller independent
exclusion inside Tuple: fixed registers use the slots vector; dynamic registers
use page_index and pages. All three headers currently coexist despite capacity
selecting exactly one representation. No equivalent internal storage union is
found in prior archive Markdown; earlier page-size/single-key map changes and
outer-Projection union variants are distinct.

Overlap the12-byte fixed vector with a24-byte Paged structure, retaining common
binding/version storage and the existing capacity discriminator. Expected Tuple
76->64 bytes, with actual allocator rounding to be measured; ordinary Projection
layout192 and all its fields stay EXACT. Only the two Tuple implementation files
change. Construct only the selected union member after all common members are
initialized; destroy that same member. No default union member initializer,
mode pointer, extra flag, getters, new API or protocol. Fixed slots use the same
value initialization as resize; dynamic page semantics are unchanged.

The fresh six-triple original tuple/batch/attachments baseline just captured
remains reusable, as does the earlier complete accepted ALL7 baseline: exact
accepted runtime, original benchmarks/configuration, compiler, Node and machine
are unchanged. Gate final artifacts, static layout, full public tests including
failed fixed allocation,211,938 auxiliary assertions, exact snapshots and actual
memory first. Then measure original tuple operations and complete ALL7 before
retention. A retained change immediately requires ALL7 official README refresh.

SIMD/ILP/MLP: the selection already exists in slot/find_slot/occupied, so no loop
branch is added. Vector initializations/copies should retain contiguous storage;
inspect final Wasm. Overlapping unused headers creates no new independent memory
stream and claims no SIMD/ILP/MLP throughput gain. Risks are lifetime/unwinding,
changed tuple field offsets and non-local code-layout effects; ordinary mode must
remain correct and benchmarked even though its owner layout is unchanged.

Internal Tuple union passes504 public tests,152 available compatibility checks,
211,938 auxiliary assertions and all owner/snapshot/many-owner checks. Actual
allocation saves only8 bytes per tuple after rounding; normal owners/data are
unchanged. At32,768 tuples live allocation10,616,840->10,354,712(-262,128) but
linear capacity stays12,320,768. Minified source grows141 B and gzip5/6 B; the
small saving is insufficient under the current no-growth goal. Reject before
claiming any timing win or full-suite result. Restore exactly its two Tuple files.

## Keep the winning tuple candidate at the active-chain head — hypothesis

Current Slot stores head and winner separately,8 bytes per fixed register and
per entry in every256-entry dynamic page. All reads ultimately choose winner.
Earlier packed Version links retained both Slot words; archive notes list head/
winner consolidation as unimplemented. This is a distinct storage/invariant
change, not the rejected mode union or narrowed link representation.

Use a single full-width head, always the maximum canonical identity among active
Versions. New winners prepend; losing candidates insert immediately after the
winner. Arbitrary removal unlinks exactly the target and, when removing the
winner, finds/promotes the greatest surviving candidate using the existing scan.
No sort, narrower coordinates, new container or protocol. Snapshot version order
remains the original vector order. Slots become4 bytes; dynamic pages shrink
2052->1028 bytes. Ordinary Projection and Tuple owner layouts remain unchanged.

Local remove already drains every active candidate in a register. Suppress winner
selection during that drain with a single internal boolean argument to erase;
otherwise repeated maximum scans would turn conflict-heavy removal quadratic.
The local loop continues to visit/cache the same chain successor, and no new
candidate is promoted during that loop. Remote erasure keeps selection enabled.
No caller-visible operation or validation behavior changes.

Risks: lost candidates when promoting/unlinking, shared Footage release, local
bulk removal, replay order and concurrent winner determinism. Require full public
convergence tests, independent exact snapshot/data/memory comparisons, generated
code and all original benchmarks. Initial gates are all bundle artifacts and
correctness. SIMD should retain byte-pattern empty initialization with half the
slots; scalar identity comparisons remain the same. No independent MLP stream
is introduced. Changed link writes/branches must be quantified rather than
assumed faster. No optimization is accepted yet.

Winner-head passes506 public tests and152 available compatibility checks. The
independent public oracle passes14,256 checks/3,456 removal cases per build,
covering all24 insertion and24 removal orders, fixed/dynamic, full-u32 Sessions
and same-Session starts, plus local bulk removal/peer replay. Static layout gives
Slot4/Page1028 while owner192/Tuple76/Version40/Binding12 stay unchanged.
A pointer-to-link add spelling is frozen and rejected: it changes inlining and
grows Wasm558 B/minified715/gzip190/194, versus head variant68/112/11/13.
Restore the explicit head branch; source brevity alone does not improve code.

The strict existing differential guard rejects winner-head at tuple local Gossip:
changing active-chain order assigns two mask targets to different reducing
logical times. This is NOT a failed winner/convergence assertion; public tests
and the oracle passed. It is an exact-operation difference, and the original
comparison is NOT loosened. Preserve the counterexample and raw output. No full
auxiliary-pass or timing-win claim. Separate memory/snapshot probes complete,
but cannot override this rejection or the remaining bundle increase. Restore
exactly the two Tuple files and remove.cpp; retain the valid new public tests.

## Store bijective WordTable placement keys — hypothesis

After restoring the Tuple experiments, change only IdentityTable's existing
one-word, value-occupied specialization. It currently rehashes raw identifiers
on every growth and repeats the same hash if a missing-key insertion grows the
table. The exact existing F(session,0) is bijective across uint32: odd multiplies
and xor-right-shifts are invertible. Cache that key in the existing session word,
normalize find/set once, and use stored keys directly during growth. Paired
canonical tables still retain both exact coordinates; prehashed claim sets keep
their existing representation. Key zero is valid in WordTable because value,
not key, selects occupancy; all32-bit Actor/Session identities remain supported.

No new field, table, hash function, template specialization, public byte, owner
layout or allocation geometry. Probe starts and equality are mathematically
identical. Empty lookups still return before hashing. Expect reduced cold growth
work and possibly smaller code; no direct memory or data-size saving is claimed.
This aims to recover CPU/bundle headroom after the rejected memory experiments.
Archive search found no equivalent cached WordTable key representation.

SIMD copy/zeroing and all slot widths stay identical. Rehash removes three
multiply/xor stages per occupied one-word slot; insertion can reuse one hash
across growth. No new independent memory stream, unrolling or SIMD mechanism is
introduced; verify final Wasm instead of assuming a speedup. Risks are accidental
double hashing, zero-value semantics, unchanged prehashed-key occupancy and
empty-table extra work. Require exact public differential/legacy replay, full
correctness/ACK cases, actual allocation/snapshot parity, every artifact and
complete original benchmarks before retention. No optimization accepted yet.

First cached-key artifact gate fails:Wasm+73,minified+37,gzip335/340,Brotli252/123.
Final one-word set grows457->519 WAT lines,16->24 loads,7->10 stores despite
removing rehash mixing; paired set changes338->334/18->17 loads. No memory or
CPU win is claimed. Before rejecting, isolate the cold growth body with the
existing gnu::noinline annotation: paired rehash already outlines, but false
rehash is duplicated/inlined into set/claims paths. The current representation
has different data flow from earlier packed-header reserve annotations. Require
final Wasm evidence that the cold body is actually outlined; Binaryen may undo
LLVM annotations. Added cold call cost remains included in original benchmarks.
No code/configuration flag changes, no assumed gain, no acceptance.

Cached-key outlined artifact also fails compressed size:Wasm-410/minified-607,
but minified gzip+117/+122 and ESM Brotli+83. No correctness/full-timing or
memory win is claimed for either cached-key build. Reject cached storage and
restore all original raw keys/find/set/probe logic. Retain only the separately
identified cold-code question for an isolated test: original IdentityTable,
original layout/hash/capacities, one noinline annotation on rehash. This measures
sharing existing growth code without combining it with a new key representation.
The earlier flat-claims outlined class had a different implementation; final
artifacts must establish whether this generic shared helper is useful now.
No changed field, memory geometry, wire representation or hot lookup branch.
Cold growth/shrink calls remain part of all original timings. No acceptance.

Original raw-key outline gate is promising: module130295(-490), inline glue-529,
raw ESM/CJS-669 each, minified-635 each. Minified gzip-255/-250; Brotli-32/-265.
All measured forms shrink. Final Binaryen output ONLY outlines keyed-claim growth
as a273-line helper(11 loads,6 stores); ordinary WordTable rehash remains inlined.
Do not claim universal outlining. Word set457->465 lines/16->18 loads, stores7
unchanged. Observe1664->1411/84->75 loads/54->48 stores, remove2301->2106/
116->110 loads/112->108 stores, dispatch9729->9492/511->502 loads/412->408 stores.
The latter SIMD counts remain29/150; no vector/parallel speedup claim. Full cold
call cost and potential non-local layout effects must be measured. No acceptance
until correctness, unchanged actual allocations/data and full original ALL7 guard.

Outline-only correctness completes506 public tests,152 available compatibility
checks,211,938 exact auxiliary assertions, retirement/dense probes and14,256
independent tuple checks per build. The strict exact Gossip differential now
passes unchanged. Known missing local Firefox is the only compatibility failure.
All24 actual owner pairs and27 snapshot pairs are deeply identical across every
field except build label, including released native bytes and content/word
digests. No heap/data reduction is claimed for this code-sharing experiment.

Node24.16.0/V813.6.233.17-node.49/win32x64 and HP Optimized power profile are
verified before timing. Exact63 source/dist,46 benchmark/script and3 configuration
inputs match the frozen candidate. Run six balanced AB/BA full pairs of original
ALL7/default3/all sizes against accepted; this has ONE control per pair, not two
identical controls. No heavy parallel work/source edits during timing. Full row
comparison and repeated-loss investigation are mandatory before retention; no
optimization is accepted yet. A retained change immediately requires the official
ALL7 root README benchmark regeneration before any next source edit.

Outline-only complete ALL7 guard finishes all84 processes, six balanced full
AB/BA pairs and three original internal runs, with no simultaneous builds/tests/
profiles/source edits. Reverify63/46/3 inputs after completion: exact. Across763
process-median timing rows112 improve>5%,159 worsen>5%;16 rows worsen>5% in all
six pairs,61 in five pairs. Ordinal2,802 rows include63 all-six flags. All1,002
space rows are unchanged, with zero increases or decreases. No space/RSS/heap
reduction is claimed from smaller code artifacts.

Examples (ratio-of-medians; paired median; paired IQR; slower pairs):

| Row                                |  Change |  Paired | IQR pp | Slower |
| ---------------------------------- | ------: | ------: | -----: | -----: |
| Throughput1k apply.replace         |  +9.87% |  +7.66% |   4.21 |    6/6 |
| Throughput1k apply.duplicateRemove |  +7.47% |  +6.18% |   3.13 |    6/6 |
| Throughput1k remove.random         |  +8.63% | +10.74% |   7.16 |    6/6 |
| Throughput100 insert.head          | +26.05% | +18.79% |  12.10 |    6/6 |
| Binary prepend decode              | +17.26% | +23.27% |  16.98 |    6/6 |
| Tuple100 values                    |  +8.54% |  +4.86% |  10.39 |    6/6 |

Every row, including the other10 all-six rows and all favorable outcomes, remains
in identity-growth-outline-full-primary-*-single-comparison.json and triage.
No external ranking or exact causal explanation is inferred. Word set gains two
static loads despite the other cold-body reductions; this does not prove the
cause of all non-local losses. Reject this annotation under no-regression:
255/250 bytes less gzip is not worth these repeated costs with no instance/data
saving. Restore only the exact backed-up IdentityTable header, touch its timestamp
and rebuild to accepted glue SHA2f90b1ec...11dbbf. Preserve all prior accepted and
user changes and the valid506 tests. No optimization was accepted in this round,
so no official README benchmark refresh is triggered. Continue with allocation
profiling rather than retaining speculative source or repeating this variant.

Growth-outline rejection is restored and rebuilt to exact accepted glue SHA
2f90b1ec80c7927489fe16339810ec03f4a4de91925c26a7c1e230a9a211dbbf.
Fresh retained-owner allocation sampling on accepted source profiles5,000 empty
and5,000 one-character owners. Empty heap delta957,728/native1,032,760; text
heap1,810,592/native1,912,792. These are aggregate attribution diagnostics, NOT
single-instance memory/RSS estimates. Empty register samples481,032 B, create
235,160 B, Projection197,576 B. Text insert samples757,344 B, register490,608 B,
create224,216 B. No application Footage compression is proposed.

## Build the first private binding at its final length — hypothesis

Current insert pushes the first payload onto a private[null] table; V8 grows its
backing array beyond two elements. Test only direct first binding when the table
has length1 and no attachment state: assign bindings[id]=[null,values] after the
same successful native result. Other binds still push. Constructor remains the
original per-owner[null], no shared-empty sentinel, helper, top-level declaration,
new field, pending queue, Footage length or block. This differs from November's
shared-empty/lazy-bindings variants and their changed closure-context layout.

The local content reference is deliberately const: on this path the native token
is0 (the later content[token] extension branch is skipped) or UINT32_MAX (the
tuple return immediately calls readResult, which loads the current global table).
No attachment branch later reads the old reference because state is absent.
Validation still runs before the native call and table replacement; input arrays
and emitted Gossip retain the same references and values. Native code/data remain
byte-identical. No SIMD/ILP/MLP change is claimed for a two-element JS allocation.

Expected: reduced retained JS backing storage for one-binding owners and perhaps
less first-insert allocation traffic. Risk: later pushes use different growth
capacities and can increase memory for multiple bindings. Measure empty and
1/2/4/8/16/32-binding owners before any retention; do not hide multi-binding
counterexamples. Gate all artifacts, actual allocation profiles, exact public
Gossip/snapshot differential, correctness and complete ALL7 timing. Nothing is
accepted yet and no official README regeneration is due.

First-private-binding artifact is byte-identical native130785; minified ESM+25 B,
CJS+32 B, gzip+14/+17, Brotli-3/-106. It is not accepted. Three matched retained
allocation profiles per build use2,000 owners for each of empty and1/2/4/8/16/32
prepended one-character bindings. Empty medians419,032->418,800 JS bytes are within
noise. One-binding751,312->478,288(-273,024,-36.34%). Two/four/eight/sixteen/thirty-
two bindings instead increase17,184/15,960/16,208/14,768/14,976 bytes per aggregate;
all native deltas are EXACT. These are aggregate attribution profiles, not public
single-instance memory estimates. Keep every raw profile and counterexample.

A concrete adjacent deletion can offset code cost: token UINT32_MAX already
returns through readResult before the later attachment-state update. Replace
state.last = token && token !== UINT32_MAX ? token : incoming with token || incoming.
This removes a provably redundant sentinel comparison/conditional without a new
field, helper, cast, allocation, callback, input narrowing or result change.
Other sentinel checks remain explicit. Measure this exact refined build before
any timing/correctness acceptance; no memory improvement is assumed for itself.

First-private-binding replacement is rejected on a concrete ownership invariant:
a Footage predicate can author a nested edit. Accepted returns outernested;
replacement returns PROJECTION_DESTROYED with only nested visible. The outer
operation intentionally uses table identity to detect destruction/reuse, so
replacing the private table invalidates a live owner. Preserve the counterexample
and add one focused public regression test; do not weaken ownership guards.

Test a materially different in-place initialization after restoring the exact
client backup: clear the one-slot reserved table, resize it to2, fill null, then
assign slot1 to the input. The original Array object survives, no owner epoch,
extra metadata, helper or callback is introduced. This touches only the reserved
slot when incoming==1 and attachments are disabled; all previous binding data are
absent. The native operation and validation evaluation order remain unchanged.
The adjacent proven state.last redundancy deletion stays; typed predicate cache
is removed because gzip grew. All earlier variants remain unaccepted.

A100,000-iteration Node diagnostic confirms: original push retains FixedArray19;
same-length assignment, exact-length assignment and grow-then-shrink retain19
(the last also becomes HOLEY). In-place clear/resize/fill retains FixedArray2
and PACKED_ELEMENTS. This proves an actual current V8 transformation, not a
portable allocation-size guarantee or timing improvement. Full compatibility
semantics and exact public reentrant predicates must still pass. Recheck actual
allocation profiles, all artifact sizes and full timing before any retention.

In-place reset's first artifact keeps native130785 identical, minified+38 B,
gzip26/25 B. Refine only adjacent boolean work in the same function: incoming
is always>=1 because slot0 is reserved, so the common push guard is incoming>1
or attachment state present. The all-ones Uint32 token maps to zero under bitwise
NOT, exactly preserving general-result tests for every32-bit value. Prioritize
the existing attachment-state guard in the returned tuple. No new variable or
closure context is added; no omitted operation or changed input validation.

The compact exact build keeps module/glue byte-identical; minified ESM/CJS+13 B,
gzip20/20 B, Brotli+40/-63. RawJS+82 B,gzip18/23 B. Non-growth is still unmet:
nothing accepted, no timing win claimed. Now require507 tests (including nested
predicate ownership), strict existing211,938 checks, exact snapshots/allocations
and fresh matched JS profiles of this SAME build. The20-byte gzip cost must
remain explicit and unresolved; no statement that all metrics improve.

In-place compact passes507 public tests,152 available compatibility checks and
all211,938 strict auxiliary assertions, plus retirement/dense/snapshot probes.
The nested-predicate regression now passes. All native bytes and native fixture
allocations remain identical. Fresh aggregate profiles retain the same large
one-binding sampled-allocation saving but ~8 B/owner growth at2+ bindings.
Process heap-delta observations are noisy (one-binding candidate248,240/307,048/
478,928 versus sampled live object totals near480k); do NOT report the apparent
58.6% median heap-delta saving as an established single-instance result.

Before investing in another full guard, measure the exact public first-insert
path in six fresh balanced process pairs. Each payload has10k fresh-owner warmup
and30k fresh-owner measured inserts; creation, destruction, assertions and manual
JS process GC are outside the API timer. Input seed, payloads, counts and flags
are identical; raw all-call samples remain in first-binding-latency-*.json.
This is a focused diagnostic, NOT the original official benchmark or acceptance.

| Payload              | Baseline mean ns median | Candidate | Ratio change | Paired change | Paired IQR pp | Slower |
| -------------------- | ----------------------: | --------: | -----------: | ------------: | ------------: | -----: |
| One-character string |                  466.41 |    766.85 |      +64.41% |       +67.75% |         26.17 |    6/6 |
| One-element array    |                  385.50 |    726.80 |      +88.53% |       +98.75% |         30.14 |    6/6 |
| 1Mi UTF16 string     |                  414.21 |    731.23 |      +76.54% |       +74.96% |         18.27 |    6/6 |

Every after-process mean exceeds every before-process mean for the string cases;
array medians also show an unambiguous loss. Do not retain in-place compaction.
This gives no proof that every nanosecond comes from one setter or bitwise test,
but rejects the measured combined implementation without hiding any output.
No full-suite timing or runtime improvement is claimed for this family. Restore
ONLY the exact pre-experiment client after verifying root matches frozen source,
rebuild TS and compare distributed JS hashes to the accepted checkpoint. Keep the
valid new public predicate-edit test and all prior accepted/user changes. Nothing
in this family was accepted; no official README benchmark refresh is triggered.

## Release completed snapshot scratch with its owner — hypothesis

Fresh accepted27 single-owner measurements reproduce retained native allocation
after destroy:prepend100=1240 B,1000=12048,10000=120048;random10k=160656;
fixed/dynamic1k=15008. Sequence.footage/words/bytes/attachment buffers live in one
global Output and keep capacity after their Projection dies. Existing lifecycle
checkpoint/export and scratch-capacity attempts do not implement owner destruction
cleanup; archive search finds no equivalent completed-output owner marker.

Returned snapshots own JS metadata copies and Footage references. Native output
is borrowed only during JS conversion, which can run user string coercion. An
accepted baseline probe destroys its own Projection during coercion and still
returns correct1/2/100-character snapshots; preserve this behavior. Immediate
unconditional free is therefore unsafe. Do not add a lease object, counter,
Projection field, callback, timer or extra crossing.

Reuse Sequence.shared_root after its native sharing-candidate use: private arena
indices and dense handles cannot reach bit31 in wasm32 (each owns multi-byte
storage). Native kind5 header14, otherwise unused for Sequence, exposes this
existing word's address. JS captures the address before any coercion and marks
bit31|handle only AFTER all metadata/Footage are copied. Other result kinds keep
header14's original attachment flags. Destroy clears the Sequence only when that
completed marker matches its own handle. Another owner's buffers remain reusable;
destroy during coercion sees an unmarked candidate and leaves borrowed spans alive.
No extra live state is allocated, no application identifier/time/Frame is narrowed,
and no public data byte or API changes. Sequence resets shared_root before export.

Merge duplicate JS snapshot return paths into one Footage local/return; mark after
coercion/sharing reads. Input vectors, live history, uncompleted outputs and other
scratch buffers are unchanged. Risks are reentrancy, marker reset, unrelated-owner
destruction, returned-snapshot retention, array COW and added copy-completion work.
Require exact data/digests, ownership/reentrancy probes, full507 tests/211938 checks,
actual native allocation and all artifacts/timing. SIMD/ILP/MLP: no traversal or
kernel changes expected; finalWasm must verify unchanged layouts and the intended
cold buffer release. No throughput/RSS claim before measurement. No acceptance.

Three paired runs reproduce unchanged live native allocation and exact numeric/
binary snapshots. After destroying the single owner, retained native bytes fall
from 120,048 to 16 for 10k prepends, 160,656 to 64 for 10k random Insertions,
and 15,008 to 16 for 1k fixed/dynamic tuple edits. These are native allocator
bytes, not JS heap, RSS, or a decrease in the live history's storage.

Raw Wasm grows 284 B; minified ESM/CJS grow 471/478 B and gzip grows 128/128 B.
Brotli changes +160/+8 B. The native summary matches all inspected hot bodies
except runtime_dispatch: 9,729 to 9,888 WAT lines, 511 to 520 loads, 412 to 432
stores and 150 to 153 vector operations. The added vectors initialize the cleared
Sequence; they do not establish a SIMD traversal, ILP or MLP improvement.

Both builds pass the self-destroying coercion and unrelated-owner/retained-snapshot
hydration probes. An initial diagnostic incorrectly assumed a repeated numeric
sequence() allocated no additional memory; the accepted build itself grows 832 B
in that case. Record this as an allocation observation, not a correctness rule.
Candidate allocation is identical for all four repeat-export fixtures. The
production change passes 509 public tests, 152 available compatibility checks,
211,938 strict differential assertions, retirement and dense acknowledgement
checks. Two new public tests preserve destruction during snapshot string coercion
for both word representations. The known absent local Firefox binary is unchanged.

Full guard started 2026-12-07 08:05 local time: six balanced AB/BA process pairs,
all seven original suites, default three runs/sizes, unchanged seeds and inputs.
Raw files: sequence-output-owner-full-*.json/.log; command uses run-two-builds.mjs
with before=admission-claims-shared-set and after=sequence-output-owner. No source
edits or concurrent heavy work during timing. No acceptance or timing claim yet.

Full guard completed all 84 processes successfully. Primary comparison:
763 timing rows, 147 improve >5%, 91 worsen >5%, no >5% loss in all six pairs,
28 losses in five pairs. Three smaller all-six flags remain: lifecycle remove.tail
+4.845% (paired +4.856%, IQR 8.078 pp; duplicated in fullLifecycle) and
fullLifecycle replace.random +3.277% (paired +1.617%, IQR 6.005 pp). These are
unresolved observations, not proof of regressions or noise. Some attachment rows
have large five-pair flags, including disabled/100 values.attached.text +43.77%.

Of 1,002 space rows, 72 decrease and none increase. For lifecycle checkpoint up/10k
run ordinal 0, pooled total allocated estimate is 6,514,084 -> 6,059,924 B
(-6.972%); native component 2,456,224 -> 2,002,064 B (-18.490%). This lifecycle
includes destruction/recreation, unlike the independent single-owner live probe.
Encoded document/update bytes do not change. Source/dist and all benchmark inputs
still match the frozen candidate and original fixtures after the complete guard.

Before a decision, collect six balanced three-process permutations on original
lifecycle/attachments/default3: before and control are independently launched
processes from the accepted build; after is the unchanged candidate. Tag
sequence-output-owner-confirm. This adds an actual second control for the focused
confirmation; it does not retroactively add one to the original full guard.

Focused confirmation completed all 36 processes. Tail remove is +2.146% against
before and +1.360% against control, slower in 4/6 each, with paired IQR 4.212 and
11.438 pp. The original all-six tail flag is not established by this new cohort.
Attachment process medians have no joint all-six >5% flag. However, the second
original run of enabled/100/attachments is slower in all six permutations against
both controls: pooled +69.944%/+21.261%, paired +62.715%/+12.085%, IQR
86.474/88.690 pp. The matching original full-suite ordinal was +12.206%, 4/6.
Retain all raw samples; the high dispersion prevents claiming a precise universal
slowdown or attributing it to a particular native instruction. This remains an
unresolved non-local timing effect, not a result to erase as irrelevant noise.

Reject this implementation: the memory reduction is reproducible and meaningful,
but zero-regression timing is unresolved and both compressed bundles grow 128 B.
No acceptance or official README benchmark refresh. Restore only the two exact
pre-experiment runtime files, rebuild and verify the accepted artifact hashes;
retain the valid lifetime tests. A follow-up must materially reduce generated work
and artifact cost before another full guard, rather than repeat this implementation.

## Completed snapshot scratch: direct reconstruction hypothesis

Rollback build passed and the raw-glue, ESM and CJS SHA256 hashes exactly match
the accepted checkpoint. Keep the two valid snapshot-coercion lifetime tests.

The rejected native move assignment adds 9 loads and 20 stores to dispatch.
Test a materially smaller representation of the same ownership rule: destroy and
default-construct the completed Sequence directly at its existing address instead
of moving an empty temporary over four vectors. No traversal changes. The default
constructor does not allocate and resets shared_root to zero. Private root indices
and dense wasm32 Projection handles are below 2^31; use ~handle as the completed
marker, whose high bit distinguishes it from zero and all private root indices.
No public session/time value is narrowed. The complemented constant should also
require a shorter Wasm literal than bit31|handle; verify, do not assume.

Keep the original JS string/array return branches and their literal allocation
sites. Each first constructs its returned snapshot, then marks the captured native
word and returns. This avoids merging both Footage types into a new local at a
shared return site, a possible source of changed V8 feedback in the rejected
implementation. It does not assert that this was the cause of the timing flags.
Preserve self-destruction during coercion. No field, helper, crossing or public
wire-format change. Tag sequence-output-compact; first require artifacts and
generated cleanup work to shrink before further timing. Unaccepted, build pending.

Preflight result: direct reconstruction reduces dispatch stores to 421 (baseline
412, rejected move-assignment 432), WAT lines to 9,844 (baseline 9,729, previous
9,888); loads stay 520 and vector operations become 159. Wasm is 131,011 B,
226 B above baseline and 58 B below the previous attempt. Final minified ESM/CJS
remain +425/+439 B; gzip +118/+118 B, Brotli +107/-4 B. Thus the intended smaller
cleanup exists, but it does not meet the bundle non-growth target. Reject at size
preflight without another hour-long timing guard; no correctness or timing gain
is claimed for this variant. Existing native exports are all used by the wrapper,
validation or allocator measurement, so none can honestly be deleted to pay for it.
Restore only the two runtime files; retain the valid public lifetime tests.

## Tuple winner-owned chain head — hypothesis

Both snapshot-scratch variants are fully restored; all three accepted artifact
hashes match again. Next target is Slot's two 32-bit offsets. Version offsets
are append-only, but candidate-chain arrival order determines exact local mask
assignment. The earlier winner-at-head attempt changed this Gossip ordering;
do not repeat it or sort/rewrite that public output. The December 3 packed-next
Version36 experiments also failed: they mask every traversal link and change
vector geometry. Neither representation is proposed here.

Keep Version40, its canonical Coordinates and full-width next links unchanged.
Store the chain's one-based head in the current winner's unused state-word bits:
FootageState2, active/shared/string3, cached head27. A 40-byte wasm32 vector cannot
physically contain 2^27 Versions; no public value/index is narrowed. Slot keeps
only its original full-width winner, so ordinary value reads need no additional
dependent load. Head access in add/erase needs one extra Version load and masking;
these are explicit risks, not predicted CPU wins. Slot4 would halve sparse pages
without changing candidate arrival order. Snapshot state writes must preserve
the surrounding 30 bits through the existing ABI pointer. No new retained byte,
allocation, lookup table, public metadata, word format or stateful wrapper.

Local removal suppresses winner promotion while draining a complete register,
as the existing code does by clearing winner first. The cached head must remain
available until that drain finishes, then the Slot becomes empty. Remote erasure
still selects the greatest surviving identity. Require exact old/new Gossip,
all 509 tests/211938 strict assertions, survivor permutations, copy-on-write,
full uint32 coordinates, sparse indices, allocator and all-suite timing. SIMD
risks are smaller page fills and packed flag updates; inspect final Wasm. Next
links remain unmasked, preserving the existing dependent chain walk; no MLP or
ILP improvement is assumed. First gate layout and artifacts. Tag
tuple-winner-owned-head, exact six-file backup under the same prefix with -before.

First build exposed integral promotion of the 27-bit bitfield to int. Explicit
Index locals restore the original unsigned pointer-to-link walk and sentinel;
the corrected build passes all static layout assertions. Slot is 4 B, Version40.
Artifact preflight still grows minified gzip 81/80 B (raw Wasm +197 B). Final
Tuple::slot retains exactly 464 WAT lines/20 loads/13 stores/3 vectors; value and
values retain their instruction counts. Tuple::add grows 291 -> 339 lines,
23 -> 27 loads, while stores fall 22 -> 18. No timing or memory win claimed yet.

Refine the demonstrated duplicated state work in add: the new Version can receive
its own one-based head and active bit in its initial packed state. A newly elected
winner then needs no later read/modify/write of those flags. Only a losing arrival
updates the existing winner's cached head. Mask Versions never own a Slot, so their
unused head bits need not be zero. Full Coordinates, next links and all public
bytes remain exact. Tag tuple-winner-owned-head-init; check whether final native
work and compressed artifacts shrink before investing in timing.

Fused initialization restores Tuple::add to the original 23 loads, reducing its
WAT from 339 to 321 lines and stores from 22 baseline to 19. The strict 22,029
differential assertions pass, including exact Gossip (the previous winner-at-head
failure is absent). Wasm remains +176 B; minified gzip +88/+87 B, still no gate.
Inspect local authoring: both tuple insert paths set immutable-string status only
after add has constructed all Version flags. Pass that already-known status in
the Insertion instead, eliminating both post-construction Version writes/branches.
This continues the same packed-state initialization hypothesis. Tag
tuple-winner-owned-head-text; require exact output and final-artifact evidence.

Passing text status before construction removes two more local loads; batch insert
is 885 -> 871 WAT lines, 45 -> 43 loads, 55 -> 54 stores. Exact 22,029 Gossip
assertions pass. Yet minified gzip +99/+96 B still fails. Changed erase signature
initially hid it from same-name matching: its new body is 901 WAT lines,
58 loads/49 stores. Record it explicitly, not as an unchanged function.

Last refinement for this family: bulk local removal already knows it will detach
the entire register. Clear its Slot once, as the accepted implementation does,
and use the existing boolean to skip all per-candidate unlink/winner/head-cache
work, rather than only skipping promotion. Keep the existing common Footage
release code in the same function; no new helper or allocation. Remote erasure
still performs complete unlink and survivor selection. This also removes the
temporary inactive-winner-as-head-holder invariant from the first prototype.
Tag tuple-winner-owned-head-drain. Gate artifacts/exact data before more work.

Drain preflight: Wasm +135 B; minified ESM/CJS +153/+153 B, gzip +81/+84 B,
Brotli +125/+45 B. Tuple::erase shrinks 901 -> 882 WAT lines and 58 -> 56
loads relative to the preceding prototype; stores remain49. Local remove changes
2,301 -> 2,326 lines, 116 -> 118 loads, 112 stores unchanged. Exact 22,029
differential assertions pass. No whole-suite correctness or timing claim.

Three paired native-allocation/snapshot runs verify the proposed saving, with
all numeric/binary digests exact: fixed100 owner 9,296 -> 8,896 B (-400), dynamic
1k 67,920 -> 66,896 B (-1,024), sparse100 274,232 -> 143,160 B (-131,072).
Ordinary fixtures and every after-destroy allocation match. This is native
allocation, not measured JS heap or RSS. The candidate solves the earlier exact
Gossip-order issue, but no variant meets bundle non-growth. Reject the family
at preflight; restore all six exact source backups, touch native timestamps,
rebuild and verify raw-glue/ESM/CJS accepted hashes. All three hashes match.
No new accepted optimization and no official README regeneration.

## Standalone writer dictionary storage — hypothesis

The Tuple family has been fully restored. Source/dist and all original inputs
verify 63/46/3 against the accepted checkpoint. Fresh complete accepted controls
remain available from the unchanged seven-suite six-pair run completed today.

Compiler layout probe word-writer-layout.cpp -> word-writer-layout-before.ll
returns 60 B for both WordsWriter<false> and <true>. The standalone specialization
does not use its Session table, first Session, previous-record cache, record size
or repetitions. It is instantiated in binary Gossip exposure, binary inserts,
snapshot attachment headers and batch prefixes. Do not remove the two predictor
stores already rejected on December 6. Do not repeat the December 2 conditional
reader state or December 4 unified reader; this changes only writer storage.

Use a private compile-time state choice: false retains exactly its three existing
predictors; true retains the original fields in their original order. Keep the
public count, byte output, all predictors and every assignment unchanged. True
offsets/layout must remain identical, avoiding an unrelated snapshot/RLE cache
reordering. No extra owner state, allocation, class API, encoding or public data.
Expected writer false60 ->20 B, true60 unchanged. This is transient stack/native
work, not a retained JS-heap/RSS improvement. Require final Wasm evidence that
initialization/destruction/frame work actually disappears, exact bytes and all
artifacts before any timing. SIMD/ILP/MLP: dictionary record comparison and all
dependent byte-writing streams stay unchanged; delete unused state initialization
rather than claim new parallelism. Tag writer-conditional-state; one-file backup
writer-conditional-state-before.hpp. No acceptance.

Layout probe confirms false20/true60. Frozen build passes artifact gate: Wasm
-237 B (130,548 total), minified ESM/CJS -316/-316 B, gzip -198/-193 B,
Brotli -60/-173 B. Every measured raw/glue/minified/compressed artifact shrinks.
Final native expose_binary goes 1,898 -> 1,679 WAT lines, loads93 ->82,
stores94 ->78; binary insert449 ->391, loads27 ->25, stores44 ->38.
Snapshot attachment header stores63 ->59. Standalone append retains exactly
734 lines/34 loads/26 stores, so the two rejected predictor stores are preserved.
Snapshot sequence also retains counts13,551/743/316/20 SIMD. No new vector kernel.
Counter-metric: runtime_batch_end grows1,406 ->1,523 lines, loads70 ->79 and
stores71 ->75. Session(true) grows3 WAT lines with unchanged loads/stores.
Do not claim universal work or performance reduction from the total byte saving.
Require exact public/convergence/byte checks and six true-control words/batch
triples before a complete seven-suite regression guard. No acceptance yet.

Correctness passes509 public tests and152 available compatibility checks; the
only overall npm-test failure is the existing absent local Firefox executable.
All211,938 strict auxiliary assertions, owner/retirement/dense probes pass.
All27 paired fresh-owner native allocation totals and numeric/binary digests
are identical; no retained-owner or encoded-byte saving is claimed. Final
source/dist/original input verification remains63/46/3. Start six balanced
original words/batch/default3 triples with before/control independently timed
from the accepted build and after=writer-conditional-state. Tag
writer-conditional-state-target; no concurrent heavy work or source edits.
No timing win or acceptance before the complete comparison.

Initial36-process target comparison completed. Words56 process medians/168
ordinals and batch100/300 have no joint all-six >5% process-median loss. Do not
dismiss the batch first-run individual/random.words/receiveMilliseconds ordinal:
+31.123%/+28.205% vs before/control, all6 slower against both. Words first-run
numeric/prepend/apply is +31.838%/+15.743%, slower6/5. Other process/ordinal flags
and raw distributions remain in writer-conditional-state-target-triage.json and
the per-control comparison files. Receive includes decoding plus applying;
this is not evidence that native encode alone regressed by that percentage.
No acceptance. Run an independent same-source original words/batch/default3
six-order cohort, writer-conditional-state-followup, before attributing these
flags to the change or to variance. Preserve both cohorts without discarding
unfavorable samples; all-suite guard remains mandatory if this target resolves.

Independent follow-up completes all36 processes. Combining both valid cohorts
(12 candidate processes per suite;12 separately timed controls per label) yields
no joint10/12 or all12 loss in words process medians/ordinals, and no joint10/12
batch process-median loss. The original random-word receive all-six flag does not
repeat. A different first-run batch/prepend/receive ordinal remains +8.355%/
+7.795%, slower10/12 against both, paired +9.085%/+8.588%, IQR7.685/13.967 pp.
Keep its original cohort changes [11.412%,7.476%] and [12.425%,3.695%].
Do not call this regression-free or discard the first cohort. Reject the grouped
writer-state implementation; no all-suite acceptance is claimed. Restore its
one header exactly before the next hypothesis. Its genuine artifact/stack savings
and every counter-metric remain recorded above; no official README regeneration.

## Standalone writer's unused Session table — narrower hypothesis

The grouped state changed true-specialization source member ownership despite
preserving offsets, and generated true Session code/batch-end code changed.
Test a strictly smaller source transformation: preserve every original field and
method access, replacing only the unused false-specialization WordTable with an
empty compile-time member using no_unique_address. The true field remains exactly
WordTable in its original position. All predictor/run fields, assignments, public
count and true-specialization source remain original. Do not retry the rejected
two-store removal. Expected false48 B/true60 B rather than grouped20/60, but
false no longer constructs/destroys an unused ownership container. One private
empty type/conditional member; no retained state or byte-format change. Gate
layout, final native work and all artifacts. This tests whether removing only
unused table ownership avoids the grouped-state code changes; it does not assert
that they caused the prior timings. Tag writer-empty-dictionary. Same one-file
accepted backup writer-conditional-state-before.hpp. No acceptance.

Layout confirms false48/true60. Final Wasm130,612 B (-173), minified bundles
-224/-224 B, gzip -118/-116 B, Brotli -4/-163 B; every artifact shrinks. All
true-writer and sequence bodies now have identical canonical instructions to the
accepted build, unlike grouped state. Changed bodies are expose_binary (1,898 ->
1,684 lines;93 ->82 loads,94 ->82 stores), standalone append (same734/34/26
counts, changed field offsets), snapshot attachment headers (63 ->61 stores),
binary insert (449 ->408 lines;27 ->25 loads,44 ->40 stores), and batch end
(1,406 ->1,531 lines;70 ->79 loads,71 ->77 stores). The batch counter-metric
remains; removing the grouped true-state changes alone is no performance proof.
Require the unchanged public/convergence/byte checks and original timing guard.

Narrow table-only variant passes509 public tests,152 available compatibility
checks,211,938 strict auxiliary assertions and owner/retirement/dense probes.
All27 paired fresh-owner allocation/digest fixtures are exactly unchanged.
Only the existing absent local Firefox executable keeps npm-test's overall exit1.
Final source/dist and original-input verification passes63/46/3. Start original
words/batch default3 six balanced true-control triples, tag
writer-empty-dictionary-target. Predefine the grouped-state first-run prepend
receive flag among replication targets; keep all new rows and counter-metrics.
No source edits/heavy concurrent work during timing, no acceptance yet.

Table-only target36 processes complete. No joint-all6 >5% process-median loss
in words56 or batch100; batch300 ordinals also have no joint-all6 flag. Words
third-run binary/concurrent/encode has +7.944%/+20.257%, slower6/6 vs both
controls; preserve it and the full raw distributions. This is snapshot encoding
in the benchmark, not a measured native-writer-only duration. Other words primary
flags include binary/random/load +6.587%/+7.239%, slower6/5. Numeric/prepend/apply
process median is +0.120%/-0.955%, slower2/4, so the grouped-state numeric issue
does not repeat. Do not claim every method regression-free. Run an independent
six-order original words/default3 cohort, writer-empty-dictionary-followup, to
verify the remaining joint codec flag before a full all-suite comparison.

Independent words follow-up completes18 processes. Combining both valid cohorts
gives56 process-median and168 ordinal rows, twelve candidate processes and
twelve independent controls per label. Neither level retains a >5% loss in at
least10/12 pairs against both controls; none is all12. The initial concurrent
encoding flag does not repeat. Keep original/follow-up distributions and every
mixed metric in writer-empty-dictionary-combined-words-*; this does not prove
the entire runtime regression-free or remove the requirement for a full guard.

Final source/dist/inputs again verify63/46/3. Start all seven original suites,
six balanced AB/BA process pairs, default three runs/sizes, unchanged seeds,
tag writer-empty-dictionary-full. Focused true-control data remain separate;
the full guard has one separately timed accepted comparator per candidate,
not two controls. No concurrent heavy work or source edits. No acceptance or
official README regeneration before the complete comparison.

All84 full-guard processes complete successfully. Complete comparison has763
timing medians (152 improve >5%,89 worsen >5%),2,802 ordinal/checkpoint timings
and1,002 space rows. Two >5% process-median rows are slower in all6 pairs:
attachments/disabled/100/values.attached.text +10.490% (paired+5.496%, IQR3.283 pp),
throughput/25000/values.head +10.570% (paired+6.537%, IQR5.435 pp). Preserve every
mostly/ordinal flag in writer-empty-dictionary-full-primary-*; no attribution
from unchanged source paths alone. Final input/source verification remains63/46/3.

Before a decision, collect original throughput/default3 at the exact flagged25k
size, six balanced triples with two independently timed accepted controls;
writer-empty-dictionary-confirm-through. Then original attachment/default3/all
sizes with the same six-order procedure, writer-empty-dictionary-confirm-attachments.
Only the targeted throughput size is restricted; methods/inputs/timers/runs are
original and unchanged. These confirmations do not replace the completed full
suite or retroactively add a second control to it. No acceptance or README refresh.

Both focused confirmation series complete all36 processes. Neither confirmation
has a joint all-six >5% process-median or ordinal loss. The two original all-six
process flags do not repeat against both accepted controls. Preserve counter-data:
combining focused and full cohorts still flags attachment ordinal
2/disabled/100/value.attached: +18.703%/+21.876%, slower11/12 in each comparison,
paired +18.879%/+22.682%, IQR46.103/89.834 pp. The original full six pairs share
one accepted comparator in these two label comparisons; only the focused six
pairs have two separately timed controls. Do not count this as24 independent
candidate processes or call its large dispersion proof of harmless noise.

Two original attachment/default3 diagnostic runs with --trace-opt/--trace-deopt
(one per build, excluded from acceptance timings) show frequent deoptimizations
in both versions: filtered readResult/value/values/attachmentState groups are
59 before and comparable after, including wrong maps and wrong call targets.
This does not isolate a causal native read slowdown or resolve the remaining
paired observation. Raw traces and diagnostic reports remain
writer-empty-dictionary-profile-{before,after}-attachments.*. Do not attribute
every traced Node/tsdown/type-stripper function to Sequencer.

Reject table-only storage too: bundle/work savings are genuine but performance
neutrality remains unresolved after targeted and complete guards. Restore only
writer.hpp from its exact accepted backup, touch its timestamp, rebuild and verify
the three accepted artifact hashes. No retained memory, data-format, or performance
improvement is claimed for either writer experiment. Keep all raw comparisons,
the new valid lifetime tests, and all prior accepted/user changes. No acceptance
or official README benchmark refresh. Next collect metadata byte-category evidence
before choosing a new packing design; do not repeat these storage prototypes.

## Metadata byte accounting and adaptive control palette

Original public words fixtures, 6,000 edits, accepted admission-claims-shared-set.
The diagnostic reconstructs exact canonical numeric words, including ACKs, from
all four binary snapshots. Public hydration reproduces expected visible text and
exact normalized binary snapshots. These are byte-accounting probes, not API
performance measurements. No runtime change or achieved improvement is claimed.

append: metadata 21 B; control 1 B; start deltas 0 B; anchor deltas 0 B; Session references 1 B.
prepend: metadata 25 B; control 2 B; start deltas 0 B; anchor deltas 0 B; Session references 1 B.
random: metadata 44751 B; control 8816 B; start deltas 16548 B; anchor deltas 7746 B; Session references 9561 B.
concurrent: metadata 33042 B; control 7228 B; start deltas 13523 B; anchor deltas 5135 B; Session references 5108 B.

Self-anchor unsigned start prediction budgets save only657/685 B in random/concurrent
metadata and add a byte to the current prepend literal before RLE effects. This
does not justify another predictor/legacy decoder without stronger evidence.
Control entropy is a theoretical lower bound, not a delivered codec saving.

A reversible adaptive nibble probe learns the first15 distinct control bytes;
a nibble15 escape carries other controls. It preserves the first64 logical
records with ordinary byte controls. Subsequent pairs share one control byte
across their intervening field payloads. One pass, no Footage compression,
no histogram/table prefix, and no loss of coordinates. Decoding validates exact
canonical words and control events. Measured prototype sizes:

append: metadata 21->21 B; metadata-only gzip9 41->41 B.
prepend: metadata 25->25 B; metadata-only gzip9 45->45 B.
random: metadata 44751->41139 B; metadata-only gzip9 34314->33705 B.
concurrent: metadata 33042->30704 B; metadata-only gzip9 24220->24273 B.

Concurrent metadata gzip grows53 B despite the raw reduction; preserve this
counter-result. No claim about full document gzip, update sizes, owner memory,
API latency or bundle size follows from these diagnostic values. Next gate a
small actual native prototype before expensive timings. Use a64 physical-control
prefix so encoder/decoder can share a saturating byte counter without retaining
another total-record count; record this difference from the logical-prefix probe.
SIMD can compare the15 byte palette entries in one128-bit lane, avoiding scalar
search; it cannot parallelize dependent varuint or control-stream decoding.
ILP/MLP gains are not assumed. Exact linked Wasm/artifacts and public correctness
must be checked; reject if this state/legacy support has unjustified code costs.

Native control-nibbles gate REJECTED. Public differential48 cases (two independent
Session seeds, four original workloads, edit counts2/63/64/65/129/6000) verify exact
numeric snapshots, legacy hydration, native format4 hydration and future-update
replay. Diagnostic bug corrected before this result: load fresh modules per
case so added candidate hydration calls cannot desynchronize the next fixture's
Session stream. Separate local edits on two hydrated owners naturally receive
different Sessions; future-edit oracle now replays ONE actual update.

First seed reproduces random44,751->41,139 and concurrent33,042->30,704 B. Second
seed is a real counterexample: same concurrent33,042 B becomes34,805 B (+5.34%);
metadata gzip24,296->25,324 B (+4.23%). Frozen first15 palette admissions are
sensitive to legitimate Session-dependent ordering. This is not a robust codec.
Final Wasm132,022 vs130,785 (+1,237 B); minified ESM/CommonJS +1,824 B each,
gzip+418/+416 B, Brotli+292/+177 B. Linked WordsWriter<true>::control contains
the intended i8x16 equality/bitmask vector operations, but emitted machinery
also adds501 WAT lines for that function; SIMD use alone is no benefit proof.
No speed, heap, RSS, update reduction or full-suite claim is made. Do not spend
a full timing guard on an already failing data/bundle gate. Restore only four
backed-up source files, remove the newly added controls.hpp, rebuild and verify
all three accepted artifact hashes. Keep all raw native/artifact/public/probe
outputs and every prior accepted/user change; no official README regeneration.

## Preserve the snapshot output reservation during numeric promotion

SnapshotWords::promote currently moves the entire reserved output aside and
allocates another vector of equal capacity to rewrite only its short prefix.
A diagnostic using the actual header and global operator-new sampling confirms
extra live requested allocator peaks4,008/40,008/400,008 B for capacities1k/10k/100k
at the64th retained record. Current size is133 words after packing; retained
capacity stays unchanged. These standalone wasm allocator probes establish the
allocation mechanism, not production throughput, heap/RSS, or full-owner savings.

Smallest candidate: copy only the constructed prefix into old and clear words,
retaining its existing reservation. Replace move+reserve with copy+clear; no
wire, ordering, ACK, attachment, constructor, helper, fields or API changes.
The prefix includes ACKs and63 records; large ACK prefixes must be preserved
and measured too. A small temporary copy replaces an unnecessary full-capacity
allocation. Vector copy can use memory.copy; inspect final Wasm for actual work.
No new SIMD loop or independent MLP stream is proposed. Allocation failure still
propagates through the existing library error boundary. Gate final artifacts,
exact outputs/tests and original complete suite before any retention.

Prefix-copy artifact gate: Wasm130,785->130,735(-50 B), minified ESM/CommonJS
-56 B, gzip-26/-25 B, Brotli-50/-51 B. Raw ESM Brotli+12 B and raw Wasm
Brotli+52 B remain countermetrics; raw package gzip decreases29 B in both formats.
Only normalized SnapshotWords::append changes:1,949->1,921 WAT lines,102->98
loads,96->89 stores,8->10 vector tokens; all other normalized functions EXACT.
Actual-header allocator probe with the same compiler/optimization/SIMD flags
now peaks1,520 B extra at each1k/10k/100k capacity instead4,008/40,008/400,008 B.
Final vector size133/capacity/live bytes remain exact. Standalone single-file
Node harness uses replacement operator new only for allocation observation;
its build/runtime timing is not a production benchmark. Proceed with public
509 tests, convergence/differential checks and original benchmark guard.

Prefix-copy correctness:509 public tests and152 available compatibility checks
pass, plus211,938 differential/convergence assertions. Original known local
Firefox binary remains the sole compatibility failure; no compatibility change.
Twenty additional public exact comparisons cover63/64/65/129 root promotion
boundaries and0/1/64/256/1024 admitted Actors, including repeated export and
hydration. All27 canonical-index memory/digest observations remain EXACT; no
retained owner-memory saving is claimed. Source/benchmark/config verify63/46/3.

Original words/default3 six balanced triples complete all18 fresh processes.
56 process medians and168 internal ordinals contain no joint all-six >5% loss
against both independently timed accepted controls. Preserve counter-data:
binary/prepend/apply is+17.807%/+11.485%, slower6/5 pairs; ordinal3 same row
+27.490/+19.574%,6/5. Numeric/prepend/apply+0.191/-2.988%,4/1 slower. These
observations are not dismissed from native source scope and do not establish
full runtime equivalence. Start original ALL7/default3/all sizes, six balanced
AB/BA pairs; each full pair has ONE accepted comparator, not two. Predeclare
binary/prepend/apply and its internal ordinals for follow-up if they persist,
retaining every other adverse/favorable row. No acceptance or official README
benchmark rewrite before the full decision.

Prefix-copy full guard completes all84 processes, six original ALL7/default3
AB/BA pairs.763 process timing medians:111 improve >5%,117 worsen >5%. Seven

> 5% losses are slower in all6 pairs: text1k string replace.middle+9.926%
> (paired+7.424%,IQR8.693 pp);1MiB array remove.middle+9.599%(+9.984%,6.823);
> 1MiB array values.range+16.523%(+10.818%,11.229);enabled100 attachment insert
> +7.504%(+7.051%,13.791);15k remove.middle+8.035%(+5.432%,4.522);individual
> append batch author+19.399%(+13.472%,3.508);individual causal.mixed decode
> +20.421%(+16.733%,13.273). All other mostly and2,802 ordinal/checkpoint
> observations remain in full-primary comparison/triage; do not hide them.

1,002 space medians:996 exact,4 increase and2 decrease. The four increases
are +4 B each in run0/2 up25k native/total memory (about0.0000575% native);
two decreases are -4 B at run2 down0. Wire sizes are exact. Earlier27 direct
owner/digest samples are still exact; do not generalize those to every lifecycle
allocator history. Full-lifecycle sequence+2.796%(paired-1.359%,IQR12.000 pp),
numeric prepend encode+0.835%(paired+6.272%,IQR7.610) do not show a reliable
API speed improvement. Target binary prepend apply is now+0.236%(paired+4.572%,
IQR39.095,3/6slower); its original all-six concern does not repeat, but that
does not resolve the seven new full-suite flags. Source/inputs/config63/46/3.

Next smallest confirmation: original full batch/default3/all workloads, six
balanced triples with two independently timed accepted controls. Check the
low-dispersion individual append-author and causal-mixed-decode flags first;
any repeated unacceptable loss rejects the candidate without spending another
complete full-guard cohort. No source mutation or other heavy work while timing.
No acceptance or official README benchmark refresh.

Reject snapshot-prefix-copy after confirmation. Original full batch/default3
six-triple confirmation has no joint all-six >5% process or ordinal loss. Do
not misreport the original seven all-six full-suite flags as independently
reproduced. Combined12-pair append-author remains+15.013%/+13.905%,10/12 slower
against both label comparisons (paired+8.058%/+6.989%,IQR12.654/12.667 pp).
The full six pairs share ONE accepted baseline in these combined comparisons;
only the focused six pairs have two real independent controls. Other flags and
all counter-data remain in snapshot-prefix-copy-batch-combined-* and the full
triage. Small final bundle savings and a real bounded temporary allocation
improvement do not establish the requested performance neutrality. No causal
claim is made about unrelated native functions, and uncertainty is not erased
by those functions' byte-identical bodies. Restore the exact one-header backup,
touch it, rebuild and verify all three accepted artifact hashes. Keep the
valid509 tests and all prior accepted/user changes. No optimization accepted
and no official README benchmark rewrite is due for this rejected experiment.

## Reuse byte metadata for JSON-compatible compact numeric snapshots

No matching packed24 bridge is found in current archive text. The original
byte codec already outperforms numeric metadata on the README words fixtures
and has dictionary/RLE that the separate SnapshotWords encoder lacks. A pure
public-data probe preserves snapshots below64 retained roots; larger snapshots
use numeric[0,1,byteLength,...24-bit lanes], each lane containing three bytes of
the unchanged binary snapshot. Eight original6k fixtures/two Session seeds
roundtrip through JSON and reconstruct exact original byte snapshots and values.
Prepend numeric slots12,020->12, MessagePack41,029->6,062 B, gzip18,498->3,727 B.
Random47,790->14,920 slots,141,361->80,608 B, gzip58,686->43,667 B. Concurrent
33,548->11,017 slots,94,449->61,910 B, gzip43,782->33,948 B for the first seed;
all second-seed rows remain in numeric-byte-packing-profile.json. Append stays
exact. These are size diagnostics, not native throughput/heap measurements.

Small native prototype deletes the separate numeric field encoder. A lazy
optional existing WordsWriter promotes the same63-record plain prefix; small
formats and legacy readers stay supported. ACK order, tuple parameters, Footage,
attachments and all coordinates remain exact. Compact bytes expand backward
in their OWN buffer into24-bit numeric lanes; only the private output descriptor
selects that buffer. Native import compacts the copied ABI input forward, then
uses the existing binary reader. The caller's JS arrays are never modified.
No extra retained buffer/owner field, Footage compression, API or dependency.

Use SIMD byte shuffles for four lanes, plus explicit high-byte rejection on
import. Scalar tails preserve exact lengths; forward/backward ordering prevents
overlap from destroying unread bytes. No claimed ILP/MLP speedup from dependent
codec fields. Promotion-only prefix capacity is bounded to63 canonical records;
unpromoted large-history outputs shrink to exact size so the smaller hint cannot
retain more than the old final capacity. Counts<64 preserve original hints.
Gate final Wasm/all artifacts, exact data/legacy/tuple/attachment/malformed input,
actual allocations and complete suites before retention. Prior prefix-copy
candidate is completely restored with all three accepted artifact hashes.

First numeric24 native prototype grows Wasm551 B, minified807 B, gzip707/708 B,
Brotli497/409 B; not accepted. Freeze sources/artifacts as numeric-byte-packing24
before narrowing the same representation. No full tests or timing claim yet.

Smaller variant uses four existing codec bytes per full uint32 numeric lane.
Remove BOTH transposition loops/SIMD state and in-place input mutation: import
passes the numeric lane bytes directly to the existing binary reader. Export
only pads the byte vector to word alignment and inserts its three-word envelope.
JSON still roundtrips exactly; fewer numeric elements may instead need V8 double
elements, so compare ACTUAL heap rather than infer savings from slot counts.
MessagePack four-byte payloads can be smaller despite bigger individual integers.
Small plain snapshots and old readers remain; byte-mode output stays exact.
This removes work rather than keeping SIMD for its own sake. Gate its own native
artifact, public data, heap, targeted and complete suite measurements.

Initial32-bit prototype still grows Wasm406 B/minified541 B/gzip642/645 B.
No speed/heap/correctness acceptance is claimed. Final native differences include
a new generic byte-vector prepend helper417 WAT lines and a separate Word
shrink helper119 lines. Narrow the same codec: restore ORIGINAL output-word
capacity hints/trim policy, remove the extra unpromoted shrink, and replace
generic byte prepend with padded resize+memmove+three-word memcpy. This deletes
ancillary policy changes before measuring the actual codec. Frozen32 remains
available with all artifacts; no full guard yet because the bundle gate fails.

Minimal32 removes ancillary policies/helpers: Wasm-30 B, raw ESM/CJS-89 B,
minified+20 B, gzip+367/+372 B, Brotli+250/+166 B. Still not accepted. The
optional writer also adds engagement state and an emplace path that can destroy
a previous dictionary even though promotion requires disengagement. Narrow the
same codec again: keep the existing WordsWriter directly and use its record
count as the promotion discriminator. It stays zero through the plain prefix;
promotion replays63 records, so every promoted stream has a nonzero count.
Remove optional engagement/destruction/emplace; no extra owner or codec state.
Inspect final native code and own artifacts before any claim or timing.

Direct writer-count variant shrinks Wasm151/minified85/gzip132/127 B, but public
checks expose a real missing constructor mode probe for promoted tuples. The
new numeric envelope reconstructs EXACT old binary metadata, yet the constructor
created ordinary mode before reading it. Extend the existing auto-mode probe to
view that envelope's binary payload. No new flag/cache/type/owner field needed.

Mode-corrected variant verifies all68 public ordinary/JSON/legacy/future-edit/
tuple/attachment cases.6k second-seed random metadata47,792->11,191 numeric
slots; MessagePack141,367->61,963 B; gzip58,682->41,362 B; actual fresh-runtime
native afternumericexport1,646,648->1,430,544 B. Concurrent2,211,144->2,034,424 B;
slots33,545->8,264, document92,126->48,143 B, gzip43,734->32,650 B. These are
one-live-owner allocator probes, not JS-heap/RSS or API-throughput claims.

Mode-corrected native still shrinks92 B/minified91 B but gzip+41/+45 B. Refine
only that constructor probe: inspect the already bounded header byte directly,
and construct WordsReader only for the fixed-tuple capacity varuint. Ordinary
and dynamic tuples need no full reader initialization/destruction to read one
byte. Retain all validity checks in the actual snapshot decoder. Inspect this
exact build before full tests/timing; no candidate accepted.

Header-probe refinement remains gzip+37/+41 B, despite raw/minified shrinking.
One final envelope simplification reuses the already reserved all-ones numeric
header: legacy tuple format has secondword1; compact byte envelope has second
word byteLength>=3. Its body then already matches the existing binary input
layout after skipping ONE word. Export writes[UINT32_MAX,byteLength,...uint32]
instead of[0,1,byteLength,...uint32]. No support for the unpublished three-word
prototype remains. Legacy tuple1/plain/compact numeric and byte readers remain.
This removes a separate numeric-compact dispatch gate and one envelope word;
JSON remains ordinary numbers. Validate constructor auto-mode, exact length,
malformed headers, legacy tuples and byte equality with this own artifact.

Two-word envelope verifies all68 public cases; raw/minified shrink125/100 B,
but gzip still+37/+41 B. New numeric output has fulluint32 lanes; exact JSON
and canonical byte checks pass, and array-element kind is not misrepresented
as Smi. Remove one genuinely duplicate encoder counter next: the plain prefix
ALWAYS appends exactly six words per coordinate after its existing ACK end.
Promotion at63 roots is therefore words.size()==words[0]+63*6; the existing
byte-writer count remains the sole promoted count. Delete prefix count state,
initialization and per-root increment. Only eligible prefixes read this bound;
ordinary small snapshots need no counter update. Same threshold/format/ACK
semantics, no new state. This is a generated-work hypothesis until measured.

Prefix-count removal preserves all68 public cases but worsens gzip to+523/+526 B
(raw/minified -182/-168 B). Reject that variant at the deterministic artifact
gate; restore only its two changed files from the exact envelope build.

Next narrower deletion: reserve the numeric envelope's eight bytes BEFORE byte
encoding starts, then overwrite them with final length. Remove the entire
full-payload memmove at finish. Every codec field/footer stays at a constant
eight-byte offset; canonical relative/RLE state and serialized payload bytes
are unchanged. Existing byte-vector resize writes the prefix; finish only pads
0..3 tail bytes and fills the two-word header. No extra storage/flag/helper/API
or new wire variant. This removes one real memory pass rather than a scalar
counter; gate final artifacts, exact data and all measurements again.

Reserved-envelope variant preserves all68 public cases, but generates more
code: Wasm+72,minified+96,gzip+90/+94 B. Restore the exact smaller envelope
writer/sequence sources; no timing claim. Its final memmove remains until a
smaller verified removal is found. Narrow constructor lookahead instead:
represent the optional one-word envelope skip as a single offset rather than
selecting a two-word span and then comparing its pointer to the original.
The same bounds/header/capacity checks remain, including legacy tuple1 and
attachment payload selection. No allocation, state or new format. Gate its own
linked result, public cases and artifact sizes.

Single-offset lookahead verifies all68 public cases, keeping the smaller
envelope writer/counter and original capacity policy. Artifacts now pass the
main package-size gate: Wasm130,785->130,696(-89 B), raw ESM/CJS-69 B, minified
-20 B, gzip-89/-85 B. Raw ESM/CJS Brotli-74/-22 B, minified CJS-87 B; minified
ESM Brotli+27 B and raw Wasm Brotli+45 B remain explicit countermetrics. No
claim all compressed artifacts decrease. New numeric metadata body uses exact
existing format3 bytes with[UINT32_MAX,byteLength,...uint32] envelope; no JS
source/API/type/dependency change. Start full existing tests before any timing.

First full tests:504/509 pass and152 available compatibility checks pass. Four
failures assert the previous private metadata header/30-bit field layout; the
fifth is the untimed benchmark/test inspector treating every all-ones prefix
as legacy tuple1. No coordinate/replay/compaction expectation is dropped.
Update ONLY those four format-specific expectations to the new unsigned32
envelope, keeping all full-coordinate, JSON/Uint32 hydration, losing-version,
mask-presence, merge, isolation and future-edit assertions. Add a fixed legacy
compact numeric packet test with Session0xfffffffe/start0x80000000 and later
anchored replay. This preserves explicit old-reader coverage;510 tests now.

Extend benchmark/.shared/sequence.ts inspection for the new envelope while
retaining plain/old compact/tuple1 handling. Its independent byte decoder
reconstructs exact six-word coordinates and ACKs; count mode allocates no
per-coordinate arrays. Numeric attachment headers are unwrapped too. This helper
runs outside API timing and does not change edits, checkpoints, inputs, timers,
seed generation, iteration/run counts, or memory-estimation rules.

Freeze a NEW accepted-code comparator numeric-inspection-baseline by copying
admission-claims-shared-set then updating ONLY this same inspection helper in
both comparator and candidate. Verify all three baseline artifacts remain
byte-identical to the accepted checkpoint. Old frozen checkpoints/reports remain
untouched. Because benchmark source changed, preceding full-suite baseline
results are historical ONLY; capture a NEW complete baseline under this common
helper before further optimization/retention. Use verify-numeric-inputs for
exact source/46common benchmark+scripts/3configs.

Only TEMP cross-build diagnostic scripts compare numeric snapshots through
exact canonical byte export instead of literal numeric packets, whose format
intentionally changes. They still author/hydrate/retain the real numeric packets
and assert each retained packet against its OWN initial deep clone, including
across the extra canonical export. Original Gossip, applied changes, values,
attachments, delivery orders and future-edit assertions remain. Public68-case
checks separately verify new numeric JSON and old numeric compatibility. These
are diagnostic oracle adaptations, not production-test invariant relaxations.

Second full test run passes510/510 and152 available compatibility checks.
Temporary cross-build diagnostics pass22957 differential,78372 future-history,
108900 directory and2637 acknowledgement assertions (212866 total), with exact
canonical byte snapshots and unchanged Gossip/change/value expectations. All
small-owner/retirement/dense probes finish; source/46common inputs/3configs
verify. No source optimization or benchmark timing has run after these checks.

Single-owner numeric snapshot heap probe initially used the WRONG oracle:
snapshot Footage follows serialized canonical record order and need not equal
the visible sequence (prepend exposes this in the accepted build). Fix only
the diagnostic: compare visible values BEFORE its measurement baseline, then
measure retained snapshot metadata/exported text independently of visible order.
Drop both external Gossip lists and flatten existing expected/exported strings
outside measurement. Preserve initial-scope partial logs/samples; do not pool
them with corrected samples. This is not a library failure or weakened test.

Corrected memory2 protocol completes36 fresh processes:3 matched before/after
pairs, one live Projection, append/prepend/random,6k/25k edits. External Gossip
references are dropped before the baseline, existing/output text is flattened,
forced JS process GC precedes both observations, and the snapshot stays rooted.
This measures snapshot-induced heap/cache growth; NOT a reduction in the core
Projection's per-instance state. Released native owner bytes are EXACT in all
18 pairs. Full raw values and RSS/Wasm capacity appear in memory2-*.json.

25k random retained-snapshot heap delta median1,601,776->441,712 B(-72.42%);
live native6,407,624->5,719,464 B(-688,160 B), owner-release5,293,000 B exact.
25k prepend heap406,376->6,432 B; live native6,308,912->6,079,560 B; owner-release
5,292,920 B exact.6k random heap376,016->85,816 B; live native1,602,608->1,430,544.
Append slots/native are exact; small negative/mixed heap deltas are GC/JIT
residual, not negative library memory. Do not divide/claim improvements from them.

Countermetric:25k random process RSS delta is higher in all3 candidate pairs
(medians2,375,680->5,435,392 B). Absolute final RSS is mixed (2of3 higher) and
medians117,440,512->118,685,696 B. Both builds' Wasm capacities remain exactly
9,109,504 B before/after. This does not establish lower RSS or identify causality.
Do not hide this behind lower live native/heap. Possible allocation/first-call
JS feedback needs a separate diagnostic and eventual full guard. No source
change or accepted optimization follows from memory data alone.

Before further codec optimization, capture ALL7/default3 with the newly common
inspector in the accepted-code comparator; prior old-inspector full baselines
are no longer the formal guard. numeric-common-baseline driver uses original
all sizes/methods/seed, serial timing lock and one separate report per suite.
No source edits/other heavy jobs while timing. Candidate remains unaccepted.

2026-12-07 numeric codec follow-up: the common-inspector baseline finished all
seven original suites, default three runs, exit 0. No candidate accepted.
The uninstrumented 25k-random single-owner snapshot protocol was repeated in
five fresh matched pairs: candidate RSS increase is higher in ALL five, and
absolute final RSS is also higher in all five. Keep this unresolved countermetric.
A separate V8-space instrumented protocol gives the opposite RSS direction;
it changes observation and does not invalidate the original protocol.
Native output/cache bytes and retained heap are consistently smaller.

Array-kind diagnostic falsifies the hypothesized Smi-to-double transition:
the new numeric output array is already holey-double before filling, and stays
so afterward. Inspector sampling (64-byte interval, collected allocations
included), three fresh paired 25k-random processes, attributes about438-440kB
to candidate readWords versus about1,598kB to baseline readResult. Candidate
has23,709 high uint32 values but no sampled per-value boxing growth explaining
RSS. This is diagnostic allocation attribution, NOT benchmark timing or proof
of a specific RSS cause. Do not implement speculative 30-bit repacking from this.

All510 tests,152 available compatibility checks and212866 differential/history/
directory/acknowledgement assertions passed. The known absent Firefox binary
is unrelated. Current candidate is frozen numeric-byte-packing32-lookahead.
Starting numeric-codec-target: original complete words suite, default3 runs,
six balanced triples, two independently executed accepted-code controls,
identical new inspection helper and all46 shared inputs/3configs verified.
No edits/heavy jobs while timing. Full seven-suite guard still required before
acceptance, followed immediately by all official README-generating benchmarks.

Numeric codec measured target (six balanced triples, words/default3): numeric
prepend encode/decode -93.75%/-98.40%, random -72.47%/-77.46%, concurrent
-70.68%/-76.86% versus accepted process medians. Create process medians improve
33.88%/25.00%/18.16%, but run-ordinal1 random create regresses27.77%/38.17%
against the two real controls in ALL6 pairs; concurrent17.97%/14.86%,6/5 pairs.
Keep this cold-ordinal flag despite better pooled medians. Full guard not run.
No optimization accepted and no official README update yet.

New native append boundary: ONLY noinline on SnapshotWords::append. Final
linked Wasm retains the boundary: sequence14,109->13,829 WAT lines, loads786->756,
stores336->327, vectors29->23; standalone append1,011 lines. Native129,775 B
versus accepted130,785(-1,010); min ESM/CJS gzip64,173/64,525 versus64,707/65,056
(-534/-531). Public68 exact canonical/legacy/JSON/hydration/future/tuple/A cases
pass. Five normal25k-random pairs retain heap/native gains but RSS delta remains
higher all5; no claim that compiler frame size explains original RSS. Retained
compiler traces show sequence compilation but no demonstrated causal RSS link.

RSS hypotheses falsified/unsupported: five paired --no-wasm-tier-up diagnostics
and five --no-opt --no-maglev diagnostics still reproduce RSS direction.
Diagnostic runtime flags never enter acceptance timings/settings. Array.from
readWords prototype deletes the manual JS copy loop; six balanced3build memory
triples show a roughly28kB retained-heap cost and inconsistent RSS. Restore ONLY
client.ts from numeric-readwords-before.ts; no JS runtime edit retained.

30-bit lane prototype: numeric header0,1,length; backward scalar byte packing,
bounded in-place staged-input unpacking; existing byte parser receives exact
payload, no Footage conversion/input mutation. Keep append boundary. All68
public cases pass; min gzip-279/-274 versus accepted, but+255/+257 versus32-bit
boundary. Initial5 memory pairs suggest smaller RSS; independent6 balanced
triples DO NOT repeat it (candidate RSS delta again about6MB). Reject30-bit
prototype; restore ONLY snapshotWords.hpp/bindings.cpp from numeric-lanes30-before,
touch C++ timestamps, build7118exit0. Do not retain bit packing/SIMD machinery
without a demonstrated benefit. Root returns exactly32-bit numeric-append-boundary.

Scope diagnostic: prior single-owner memory helper bundles TypeScript and inline
Wasm with tsdown/rolldown IN the measured Node process before fixture setup.
Prepare identical IIFE code and plain fixture JS in a separate process, then run
six balanced triples in fresh children WITHOUT importing/running the bundler or
TS stripper. Same32warmups,25k seeded random edits, one live Projection, dropped
external Gossip, same three forced JS process GCs and retained snapshot. Native/
heap gains repeat; process RSS direction becomes mixed (32-bit median about5.1MB
versus accepted7.2MB). This NEW diagnostic does NOT replace/discard original
protocol's unfavorable measurements or prove a precise cause. Both raw series
are retained. Process RSS has effects beyond retained library-owned allocations.
No published benchmark methodology or runtime flags changed.

Restored numeric-append-boundary build passes510/510 tests and152 available
compatibility checks, plus212866 auxiliary assertions and all native owner/
retirement probes. Verify63 source/dist,46common benchmark+scripts,3configs exact.
Run numeric-boundary-target original words/default3 SIX balanced triples, two
real accepted-code controls; no source edits/other heavy jobs while timing.
No optimization accepted. Current common-inspector full baseline is unchanged.

Numeric-boundary-target six triples completed exit0. Process medians27/56 improve
more than5%,3/56 regress more than5%, nojointall6 >5% regression. Cold ordinal1
numeric random create remains+22.51/+14.74%,6/4 slower pairs; concurrent+11.97/
+15.29%,6/5. Do not equate this with a regression-free result.

Refinement numeric-header-normalized moves NEW numeric envelope recognition to
read_attachment_header, before mode selection. It shares snapshot_bytes instead
of a second constructor offset/lookahead. No byte/input copying, allocations or
persistent fields. Public68cases pass. Final linker merges binary parser back
into sequence(Word,bool),2371->4159 WAT lines; do not assume source boundary stays.

Refinement numeric-header-direct selects the ALREADY KNOWN format at the THREE
existing native callers (tuple validation, constructor, merge), after header
normalization. Numeric parser no longer takes/branches on binary flag. This is
related to Dec1 rejected parser-boundary, but the new numeric format now sends
large default snapshots through the byte parser; earlier cold regression provides
new evidence. Existing ordinary byte parser final body remains EXACT counts1863
WAT lines/90loads/109stores/26vectors; dispatcher9819->9806 lines/517->515loads,
stores411exact. Header reader+142lines/+5loads/+8stores is a countermetric; tuple
validator+28lines/+1load. No new SIMD/ILP/MLP speedup claim. All formats, bounds,
ACKs, attachment bindings and reentrant validation behavior retained.

Final native129848(-937 versus accepted), minESM/CJS185491/188475(-1108each),
min gzip64188/64540(-519/-516), minBr53612/53989(-314/-345). All68public cases,
510tests,152available compatibility checks and212866 differential/history/directory/
ack assertions pass; native owner/retirement probes complete. All63root source/dist,
46common benchmark+scripts and3configs verify before freezing/timing.

Starting numeric-header-full: ALL7 original suites, ALL original sizes/methods,
three original runs per process, SIX matched fresh-process pairs, balanced AB/BA,
identical lifecycle-pair-N seeds. Words first; other suite processes unchanged.
Fresh common-inspector full accepted baseline already complete. No source edits,
profiling, builds, tests or other heavy jobs while timing. Need complete per-row
process AND run-ordinal comparison and investigate flags before any acceptance.
Official all7 README-generating benchmark refresh immediately after any acceptance.
Current candidate UNACCEPTED; no official benchmark changes/commit/push/agents/goals.

numeric-header-full INTERIM3 (not decision, ongoing full6): all7/3processpairs,
763timing/2802ordinal/1002space rows present. Process timing141 improve>5%,179
worsen>5%,59same-direction-all3 (only3 pairs; needs remaining3/confirmation).
Space201 improve>5%,noneworsen>5%,3rows have any positive drift (inspect exact
bytes before claims). Ordinal886 improve>5%,730 worsen>5%. Full raw interim
analyses saved numeric-header-full-interim3-* without overwriting final6 analysis.
Numeric prepend encode/decode-92.73/-98.28%; random-71.47/-77.10%; concurrent
-68.01/-77.94%. Create pooled prepend-28.88/random-17.62/concurrent-22.71%, but
coldordinal1createrandom/concurrent flags remain in firsttwo pairs; NOTfixed.
Lifecycle full apply.random-8.49%,remove.random-7.88%,replace.head-6.41%,sequence
-5.88%, butcreate+8.58% all3. Not causalproof or acceptance; remaining3 full pairs
continue with frozen source, followed by matched targeted confirmations for flags.

numeric-header-full finished ALL84 fresh processes, seven original suites/default3,
six AB/BA matched pairs, exit0. Final exact per-row analyses:
numeric-header-full-final-{timing,ordinals,space}-single-comparison.json and triage.
763 timing rows:118>5%improvements,91>5%regressions; seven>5% slower in all6 pairs.
They are string1Mcreate+5.78%, string1Mvalue.random+6.80%, throughput100create.sequence
+6.16%,throughput20kreplace.sameIndex+5.55%,25ksequence+5.35%,batchrandomcharacters
encode+7.49%,lifecyclescaleUpcreate+10.49% (pairedmedian+11.99,IQR9.58pp).
These are flags for confirmation/cause analysis, not a regression-free acceptance.
Create scaleDown+19.47%/fullLifecycle+12.34%,5of6 slower; preserve those too.
2802ordinalrows659>5%wins,516>5%loss,35all6flags. In particular numeric concurrent
create ordinal1+15.86% (paired+18.28,IQR8.87),all6; checkpoint constructor flags
remain at multiple sizes. Cold constructor issue is not fixed.
1002space rows201>5%improvements,none>5%regressions; onlyANYincrease is the same
100-index tuple gzip356->362 B (+6B/+1.685%) in its3 original ordinals/all6pairs.
Native/heap gains remain, core owner allocation unchanged. No acceptance or
root official README benchmark refresh. Current root still numeric-header-direct.

Next attribution: original complete words/default3 with100us Node CPU profiler
for BOTH accepted comparator and candidate, separate new processes, savedprofiles/
reports explicitly diagnostic (never merged into acceptance timings). Source
varuint has inline1byte path and noinline uint_tail for2..5bytes. PriorNov29 notes
establish why1byte path was retained; a2byte extension is a distinct hypothesis,
not reversal of that successful split. Need actual profile/field-size evidence
and final Wasm before modifying. No source edit while profiler active.

Fresh original words/default3 CPU profiles for both builds (100us sampling)
map only Sequencer Wasm URL and public create/Projection ancestry through exact
symbol maps. Exclude Amaro/tsdown Wasm and other setup. Candidate constructor
native self shares: paired identity set14.19%,split_strip13.34%,anchor_strip10.57%,
allocate8.74%,append_coordinates7.15%,read_coordinates5.85%,byteparser2.88%.
uint_tail is ONLY0.98% (accepted0.66%); do not implement a speculative two-byte
inline path as the main constructor fix. Different timed call counts prevent
comparing raw sampled totals as direct speed ratios. Profiles are attribution,
not acceptance timing. Hash one-round shortcut already failed Dec1; do not repeat.

Concrete next deletion from final allocate disassembly: eight zero-lane stores
reload capacity after preceding stores (possible aliasing), then fragment_diff is
written again through a cached pointer. Profile allocator accounts for8.74% of
constructor Wasm self samples, excluding its descendants. No owner state changes.

strip-stride captures the same arena capacity once before its fixed8-lane loop.
Final linked changes ONLY Projection::allocate:245->233 WATlines,21->14loads,
16stores/3vectors EXACT. RawWasm129848->129829(-19). This is verified stable
address-generation/ILP work removal, not a new SIMD/MLP algorithm.

strip-final-diff additionally constructs lane1 with the existing signed diff's
uint32 bit pattern; removes its subsequent overwrite/cached-pointer read. Fixed
loop still unrolls to stores (no per-lane runtime test). Final allocate245->222
lines,21->13loads,16->15stores,3vectorsEXACT. Reserve's normalized body changes
but all630lines/4loads/24stores/6vectors remain. No arena capacity/fields/layout,
Footage ownership, coordinates, flags, links, zero sentinel or lookup semantics
change. Zero lanes are all still initialized, and diff includingnegative/zero
keeps the original exact bits. Captured stride is stable throughout native append.

NewrawWasm129814(-34 vsparent,-971vsaccepted), minESM185446(-45vsparent),
CJS188430(-45); min gzip64183/64534(-5/-6vsparent,-524/-522vsaccepted).
Countermetrics: minESMBr+4B and rawWasmBr+76B vsparent, rawESM/CJSBr+31/+17B;
allremain smaller than accepted. Do not claim every compression metric improves
against parent. No source/format/dependency/config/script changes beyond type.hpp.

510tests/152availablecompatpass. Against numeric-header-direct, use ORIGINAL
strict differential/future/directory helpers because snapshot wire format is now
unchanged:22029+78372+108900+2637=211938 assertions pass with literal numeric and
binary snapshots/Gossip/retained packet checks intact. Native small-owner,
retirement,dense probes pass. Additional27 paired canonical allocations at3runs
(one owner each) preserve EXACTlive/afterdestroy/ownerReleased/digests, including
prepend/random/fixed/dynamic/sparse tuple. No heap/owner memory savings claimed
from lane initialization. All63root source/dist,46common inputs,3configs verify.

strip-final-diff-target RUNNING: original complete words AND lifecycle/default3,
SIX balanced triples. before=numeric-inspection-baseline (accepted), control=
numeric-header-direct (codec parent), after=strip-final-diff. These are TWO
DIFFERENT code baselines, not identical null controls: isolate the extra primitive
and also monitor combined changes against accepted. Same original sizes/methods/
seeds, no narrowed workloads. No source edits/heavy work while timing. Need all
life original-run ordinals as well as process aggregate medians, then fullALL7
before ANY retention. No optimization accepted; no official README bench refresh.

strip-final-diff-target completes all36 processes (words+lifecycle/default3,
six triples). Extra lane initialization versus codec parent: scaleUpcreate-7.12%
(paired-6.61,IQR6.73pp,5/6 faster), fullLifecyclecreate-3.00% mixed, no primary
lifecycle>5%all6 loss. Against accepted, constructor STILL+18..20% all6;
small primitive does not solve the codec regression. Freeze its evidence, defer
it and restore ONLY types/type.hpp from strip-initialization-before.hpp; retained
accepted/user changes stay. No primitive acceptance, no official README refresh.

New codec simplification: use existing byte writer for EVERY nonempty snapshot,
then wrap bytes into regular uint32 numeric lanes only for numeric output.
Eliminate false/true sequence traversal instantiations and first63 plain/replay
promotion. Existing empty ordinary metadata stays empty; prototype initially
wrapped a cleared byte vector as invalid[UINTMAX,0], fixed BEFORE full tests by
wrapping ONLY nonempty bytes. Original68public tests did not include that empty
case; complete510 tests do. No Footage conversion, network wrapper or new state.

unified-snapshot-clean removes SnapshotWords.hpp, all dead Binary/!Binary code,
old numeric word-offset markers, and uses a retained-boundary boolean. The private
sequence_into template retains only Removed. Ordinary/tuple/ACK compaction and
Footage traversal remain exact. Existing byte output is exactly unchanged.
Final sequence13829->8844WATlines,756->471loads,327->191stores,23->17vectors
(less duplicated code, NOT a lost SIMD algorithm). No new exports/flags/deps.
RawWasm130785->120918(-9867B), minESM/CJS174702/177686(-11897each). Initial
uncleaned artifact120944/min174728,gzip61674/62037; cleaned exact values are in
unified-snapshot-clean-artifacts.json (do not reuse initial numbers).

Countermetric small append default:6k document6042->6049(+7B),gzip3697->3708(+11B),
slots17->8. Larger prepend/random/concurrent numeric payload data gains remain
exactly the previous32bit codec, with old and byte snapshots still readable.
Every output remains ordinary number[] (JSON-compatible), byte mode opt-in.

unified-snapshot-clean passes510tests/152availablecompat,22957 differential,
78372 future-history,108900 directory assertions. The original ACK-only diagnostic
compared literal numeric output and fails as EXPECTED on changed private transport.
Preserve its failure. First adaptation wrongly required a hydrated snapshot to
serialize IDENTICALLY to its own source; this fails on ACCEPTED side0 too because
ACK Session admission/iteration order may change on hydration. Preserve that
invalid-extra-oracle failure. Correct ONLY temporary diagnostic: original source
byte snapshots remain exact, real numeric packets retained/cloned/JSON-hydrated;
compare restored states' exact byte snapshots ACROSS builds, retain all Gossip/
retirement/frontier assertions and packet immutability.6253 ACK assertions pass;
total216482. No production tests/expectations changed for unified32 output.
Smallowner/retire/dense probes finish. No semantic failure is hidden as Firefox.

Same36 fresh-process one-owner snapshot memory protocol as earlier memory2:
25krandom retained heap1617888->441792 B, native6407624->5719472; core released
5293000EXACT.25kprepend heap406360->2336, native6308912->6079552; owner5292920EXACT.
RSS snapshot delta in25krandom3pairs baseline[1581056,1589248,1638400] versus new
[651264,1249280,90112], smaller all3.25kprepend also smaller all3. Not a complete
RSS conclusion (3pairs and in-process bundling); unlike earlier duplicate-writer
prototype it does not reproduce the consistent RSS increase. Append tiny/negative
heap/RSScounters remain residual effects, not negative library memory. Raw summary
unified-snapshot-memory-summary.json. No core perProjection saving claimed.

Constructor staging diagnostic copies REAL public numeric metadata into native
reserved input, six balanced mode orders; --allow-natives-syntax is DIAGNOSTICONLY.
No API/source change. Packed JS arrays and Uint32Array alternatives are prepared
OUTSIDE timing, not benchmark wins.25krandom32bit53237words about400..467us;
real old30bit prototype56787words about132us (~3.5x less despite6.7%morewords).
Both can be holey-double arrays: doNOTblame only Smi->double transition. Value
magnitude/type-array conversion is implicated. Typed payload copy~6..7us, but
public number[] API stays. This is staging time, NOT full constructor speed.
Earlier30bit was rejected on unproven RSS; new CPU evidence plus one-writer/SIMD
implementation is materially different and supports a measured revisit. Do not
add speculative Array.from/manual JS loops/Float64 ABI/lazy clock machinery.

Prepare SAME untimed inspection helper to recognize both0,1,length,uint30 and
UINTMAX,length,uint32 envelopes, as well as all legacy numeric/A headers. New
byteAt30 joins crossing lanes; no percoordinate arrays for counts.56fixtures
(two seeds,counts2/63/64/65/129/6k/25k,all4workloads) have EXACT every ACK lane and
six-word coordinates across accepted old numeric, unified32 and old30 prototype;
all counts independently match. No workload, timers, seeds, cases, iteration or
original run counts changed. Since helper source changed, prior full guards now
historical; fresh full baselines REQUIRED under common helper.

Freeze numeric-lanes-baseline from original admission-claims-shared-set plusONLY
new helper; ALLTHREEbaselineartifact SHA256 remain exact. Freeze currentROOT32
as unified-snapshot-control (62source/dist/46sharedinputs/3configs verified by
verify-lanes-inputs). NEVER re-prepare frozen seeded builds. numeric-lanes-common
RUNNING14original suite processes/default3, one complete baseline for EACH build,
baseSeed lifecycle-pair-0. No C++/TS production edits or heavy jobs while timing.
Root currentstillunified32; NO SIMD30 implementation exists yet. Need target/full
comparison before any retention; immediateALL7officialREADMEbenchrefreshafteraccept.

## SIMD numeric lanes: targeted comparison in progress

The common-helper full baseline completed all 14 original suite processes (seven
suites for each original accepted and unified32 build), default three repetitions.
Fresh frozen candidate unified-numeric30-simd uses the same helper and configuration;
63 source/artifact files, 46 shared benchmark/script inputs and three configs verified.
The prior statement that SIMD30 did not exist described the pre-experiment baseline.

Hypothesis: lower numeric payload magnitude reduces JS-to-U32 staging cost. Copying
actual public 25k-random snapshots measured about467us for32bit lanes versus132us
for30bit lanes despite6.7%more words. This is diagnostic evidence, not an API win.
The new implementation processes four lanes per vector (15 source bytes), backward
for expansion, forward in private staging for contraction. No public packet mutation,
Footage compression, JS copy rewrite, ABI change, clock change, or compiler change.
Independent adjacent vector groups permit ILP; contiguous loads/stores avoid gathers.
No claim of a separate cache-miss/MLP speedup. Scalar tail covers at most3 lanes.

Final production Wasm confirms v128.load/store, i8x16.shuffle, i64x2.shl/shr_u,
bitselect and lane-range reduction in the exact pack/unpack functions. Save exact
unified-numeric30-simd.wasm/.wat/.symbols and vector-ops.json in the raw evidence.
Native120918->121576(+658B), minESM174696->175658(+962B), gzip61664->62098(+434B),
Br52039->52409(+370B). All remain smaller than original accepted checkpoint.
These are costs against unified32; no retention decision based on microbenchmarks.

68 public differential cases pass.2160 independent bit-by-bit payload/JSON hydration
cases cover all15 byte-length residues and all4 lane-tail residues.124 malformed
multi-group packets are rejected atomically without mutating retained packet or
receiver, and both32/30bit envelopes hydrate correctly. Initial malformed diagnostic
wrongly classified the existing valid empty Sequence as truncated input; preserved
failure and corrected only the oracle, no production semantics changed.

Initial production suite506/510: four failures solely hard-coded FF32 header. Updated
ONLY private-format marker assertions in three files to0,1,length; retained all
coordinate, mask, JSON/typed hydration, future replay, tuple-loser/merge assertions.
Then510/510 pass; typecheck passes;152availablecompat pass (known absentFirefox1572).
Full auxiliary216482 assertions pass, including the corrected cross-build ACK replay.

Target unified-numeric30-target now runs original words and lifecycle suites, all
sizes/cases/default3 repetitions, six complete balanced three-build orders: accepted
numeric-lanes-baseline, unified32 control, SIMD30 candidate. No production edits or
heavy work while timing. All raw output retained. Full seven-suite guard still
required; candidate unaccepted. Immediate official seven-suite README refresh is
required after any eventual acceptance. No commit/push requested this turn.

Six balanced target triples completed (36 fresh processes, all original words/
lifecycle cases, each with original3 runs). SIMD30 versus accepted: numeric random
create−41.19%, concurrent−32.03%, prepend−33.91%; numeric random encode−71.23%,
decode−76.99%, prepend encode−93.91%,decode−98.51%. These do not excuse regressions:
full-lifecycle create+13.04%, paired+13.96/IQR8.15, slower6/6; growthcreate+12.75%,
paired+15.64/IQR13.11, slower6/6. Tinyappendsequence350.625→600.895ns(+71.38%),
slower6/6. Binaryrandomcreate+6.86%,slower6/6,paired+3.96/IQR5.57. Fullsequence−1.25%
mixed, applyrandom−3.73% mixed. No full-suite acceptance/README refresh claimed.
Unifying32alone is worse on lifecyclecreate: +19.06%,paired+18.02/IQR3.46,slower6/6.
Complete target and ordinal raw reports retained; do not describe SIMD30 as accepted.

Profile ORIGINAL lifecycle/default3/seedpair0,100us Node sampling in BOTH frozen
builds, same checkpoint count (not variable-duration constructor calls as words).
Native constructor samples accepted135242us,candidate171553us; profiles are attribution,
not unprofiled speed evidence. Newread_coordinates12.06%, session3.76%, numericunpack
ONLY1.13%, uint_tail1.71%. Therefore do NOT tune varuint/unpack as main lifecyclefix.

Next isolated hypothesis snapshot-compact-reader: version3 compact coordinate rules
are currently tested dynamically inside every record and dictionary-session decode.
Select version3 versus legacy once in binary_sequence, specialize the same existing
reader through one extra template bool. Keep legacy1 and batch/default readers exact;
no fields/state/layout, bytes, validation, Frontage, ordering or public API changes.
Expected: fewer format branches in the measured12% coordinate kernel; risk duplicate
code increases bundle or instruction-cache costs. Gate finalWasm and all artifacts,
correctness then matched targeted/full comparisons. Scalar variable-length fields
and dependent cursor limit SIMD/MLP; explicit constant selection removes work rather
than inventing gathers. ILP limited by field offsets; inspect actual branches/loads.
No format/version/compiler/dependency changes. One attributable change against frozen
unified-numeric30-simd; originalaccepted remains the overall regression reference.

Compact-reader first form passes510/216482 exact checks, but selecting the entire
reader type duplicates too much shared header/frontier/vector setup: native121576
->125552(+3976),min175658->180633,gzip62098->62979. No timing/retention claimed.
Restore both exact backed-up C++ files and refresh timestamps before next build.

Smaller coordinate-compact-reader changes only three existing reader methods into
methods with defaulted compile-time Compact=false. Legacy/batch callers retain the
same rules/layout; compact snapshot loop calls coordinates<true> once-selected.
Shared header/frontier/validation/vector setup remains one body. Final modern kernel
is inlined into the snapshot loop by the production optimizer, removing the separate
per-coordinate return/call path; legacy kernel and standalone kernel remain. This is
observed generated code, not an assumption from noinline/always_inline attributes.
Parser overall grows1863->2970WAT lines including the added loop, less than first
4351line variant. Native121576->123409(+1833),min175658->177869(+2211),gzip62098->62860
(+762),Br52409->52801(+392). Still smaller than accepted baseline, but this is a real
countermetric against the immediate parent, justified ONLY if speed wins reproduce.
No API/wire/memory-layout changes; all byte/numeric snapshot outputs must remain exact.

Coordinate-only variant passes510productiontests and216482 auxiliary assertions,
including numeric/byte JSON/future/history/directory/ACK replay and retained inputs.
Original target six balanced three-build series coordinate-compact-target is running:
accepted numeric-lanes-baseline, prior SIMD30control, coordinate-onlycandidate.
All original words/lifecycle cases/default3, no production edits/heavy work in parallel.
No candidate accepted; no official README benchmark refresh due yet.

Coordinate-only specialization completes six original target triples/default3.
Words56medians:34improve>5%,1slows>5% (tiny numericappendsequence+33.61%,slower6/6).
Numeric randomcreate−42.81%,concurrent−43.62%,prepend−38.04%; encode/decode strong.
BUT primarypurpose lifecyclefix is not demonstrated against immediateSIMD30parent:
fullcreate+1.35%,paired−0.25/IQR7.42 (mixed),growth−0.12%,down−1.44%. Against original
accepted downcreate+11.62%,paired+11.12/IQR2.97,slower6/6. Fullcreate+12.20%,paired+5.65/
IQR8.91,mixed. Therefore REJECT added specialization/762gzipbytes and restore both
exact predecessor files/timestamps. Do not retain it based on attractive other rows.
All raw measurements remain; no full seven-suite acceptance/README refresh claimed.

Next isolated repeat-lookahead hypothesis uses the same measured12% coordinate
kernel. Current Dictionary readers write24Bcachedcoordinates+8Bdeltas after EVERY
new literal, even if the following record is not an RLE marker. Keep repeatable
validation updated, but cache fields only when bounded next byte is255. No valid
repeat can consume uncached data: marker must immediately follow the literal and
run repeats remain in existing coordinates()/repeat() path. No newfield/layout,
format, arithmetic, dictionary rule, validation, dependencies or API changes.
This differs materially from rejected Nov29 repeatable-only-state (skips only
Session-admitting literals) and compact-repeat-state (changed layout/lost SIMD).
Here random non-run literals can omit the entire existing vector/tail/delta stores;
source has one bounded lookahead and no extra state. Risks: added load/branch,
malformed marker handling and code layout. Verify final SIMDguard, all existing
legacy1/3/malformed/RLE/ACK/directory/public tests and exact output, then original
matched full workloads/whole-suite guard before retention. SIMDcoordinatecopy stays
on necessary RLE cache path; scalar varuint cursor is dependent, no MLPclaim.

repeat-lookahead final artifact gate: ONLYdictionaryread_coordinateschanges919->949
WATlines,44->48staticloads,41stores/11vectoroccurrencessame. Actual boundedbyte!=255
branch bypassesv128coordinatecopy+i64tail+two32bitdelta stores (32Bcachedpayload).
Existingprevious-session/start/sizeupdates stay unconditional. No newfunction.
Native121576->121615(+39B),min175658->175705(+47),gzip62098->62113(+15),Br52409->52362
(−47); CJSgzip+11,Br−67. All remain smaller than original accepted checkpoint.
510productiontests/216482auxiliaryassertionspass, including oldbyte1, allRLEbounds,
zero/full-u32Session,ACK/directory/future/hydration and unchanged byte output.
Original words/lifecycle six balanced3build target now running accepted/SIMD30/peek.
No code/config/workload changes or heavy parallel work while timing. Unaccepted.

repeat-lookahead six balanced original target triples/default3 finish. Fullcreate
versus immediateSIMD30parent−0.12%,paired−2.63/IQR7.84,mixed; growth−2.06%,paired−4.06/
IQR8.69,mixed. No demonstrated primaryfix. Versus originalaccepted fullcreate+13.80%,
paired+13.70/IQR1.19,slower6/6; growth+12.89%,paired+12.86/IQR1.97,slower6/6. Reject
lookahead; the intended guarded stores exist but do not establish an API benefit.
Words56medians34improve>5%,6worsen>5%,noneall6; coldordinals still mixed/flagged.
All raw reports and disassemblies remain. No full-suite acceptance/README refresh.

Close the unaccepted numeric-byte-envelope family for now: restore ONLY five C++
files from the frozen accepted admission-claims-shared-set source, refresh timestamps,
remove ONLY the newly added numeric.hpp after verifying its exact frozen contents,
restore accepted sharedbenchmarkinspector. Test headers return to compactnumeric0,
ACK-end assertions unchanged; retain all semantic/replay/immutability assertions and
new explicit legacycompactu32 coverage. No git reset or unrelated/user edit discarded.
Archive transport helpers/frozen prototypes remain for a future genuinely different
algorithm. Strong metadata heap/disk gains were real but lifecycleconstructorloss
remains reproducible after SIMDtransport, sharedwriter, reader specialization and
lookahead. Do not retain size wins by claiming numeric default regressions harmless.
Current production returns the last accepted snapshot model; no new codec accepted.

Next memory target: global session_ids is a WordTable storing only value1, used ONLY
by register_sessions and next_session(). Profiling real lifecycle constructors shows
ordinary WordTable::set6.78%self (includes other WordTables; do not attribute all to
this one). Source confirms exact-identifier membership, no mapped-value retrieval.
An optional no-value slot specialization can remove4B per retained imported Session,
retain identical hash/probing/load factor, skip redundant mapped stores and halve
that table's allocation/zeroing/rehash traffic. Zero already rejected separately by
next_session, so reservedzero need not occupy a setslot. Do not merge this global
registry with per-Projection tables or change authoring-ID rules/lifetime.
Fresh original-helper ALL7 baseline required before this next source change.

Session-set memory gate: fresh original-helperALL7 baseline session-set-common finished
all7 original suites/default3 before source changes. All Session registry variants
retain identical global key semantics, probe/load factor and author selection in18
fresh-runtime fixture pairs, includingzero/root-start1,UINTMAX,highbit and deliberately
imported future-clock IDs. Initial fixture used the reserved(0,0)identity and wrongly
expected an inserted Frame; it fails on ACCEPTED baseline too. Preserve failure,
correct only fixturetoSession0/start1 and carry exact anchorstarts; no library change.
Memory live/after-destroy deltas nevergrow:1Session−8B,2−16B,8−64B,64−512B,256−2048B,
1024−8192B,4096−32768B. This is global registry saving, NOT half of owner/RSS memory.

Raw4Bslot variant:Was m130785->131256(+471),min186599->187208(+609),gzip64707->64915
(+208),Br53926->54099(+173). NewglobalsetSROAalreadytakesONLYthekey in finalWasm;
register_sessions has NO Coordinates temporary, so do not add scalar wrappers.
Prehashed4Bvariant reuses existing bijective full-word mix and unchanged home/probes;
removes rehash mixing, but grows further:Wasm131547,min187473,gzip65023(+316),Br54198.
Rawslot shared-cold-probe tail retry still grows:Wasm131326,min187332,gzip64898(+191),
Br54202. Memory benefits same all18pairs. No full correctness/timing acceptance claim:
all3 fail user's no-bundle-growth condition at artifactgate. Restore ONLYboth exact
backed-up Session files/timestamps. All prototypes frozen for possible future reuse.
Do not repeat Dec7 generic rehash-outlining (previously failed fullguard) to mask size.

Next isolated hypothesis: Strip identity36B includes4B flags although they require
only7 bits. A32Bcanonicalidentity plus one-byte flags lane removes3B per arena slot,
keeps aligned coordinates/SIMDcopies and all8existingWordlanes. Reuse the subtree_tail
pointer's header slot for flags; derive subtree_tail as block_root+capacity (onlyfour
accesses), so no added empty/per-Projection header bytes. Flags precede the directory
withWordalignment padding; must update relocation/directory binding and preserve
both old arenas during growth. SnapshotCOW exposes a flag-byte pointer; useHEAPU8
low2bit state reads/writes preserving other flags, including existing tuple statebytes.
All Insertion/Entry/tuple ABI records remain unchanged; only arenaidentity differs.
No packed unaligned Coordinates, stolen entropy/index bits, new allocations or
semantic inference. Original data/updates must remain bit-exact. Risks: COW byte
updates, growth/old pointers, lazydirectory, flagbit packing, changedhot cache locality
and code size. Gate actualWasm copies and owner allocations, alltests/publicexactness,
all artifacts and originalfullsuite. No new optimization accepted this turn.

strip-byte-flags initial build catches one nested-index .offset access missed by the
bounded source rewrite; fix flags[strips.left[m]].offset before any artifact/testing.
A named reserved eighth bit fully initializes each flag byte. No stale build reused.
Initial36BInsertion/32Barena+flags variant passes510tests/typecheck. Native131313,
min187355,gzip64967(+260),Br54030. GlobalSessiontable fully restored to accepted.

strip-byte-state also compacts Insertion's existing flags into the same first byte;
Insertion remains36B,Entry40B,tupleVersion40/Binding12B, content offsets24/28 unchanged.
Only arenaidentity shrinks32+flag1. JS never consumes the native Entry flag word;
snapshot ownership byte is accessed viaHEAPU8 andlow2bits, preserving otherflags.
This removes flag representation conversions but does not steal coordinate bits.
All510tests pass.211938 STRICT ORIGINAL literal numeric/byte/ACK/directory/future
assertions pass (not weakened numeric-codec comparison helpers). All27 canonical
snapshot digests EXACT; all48cold/warmowner observations nevergrow:empty200released
andtuple320unchanged,text360->352,fragmented616->600.27largerowner pairs have unchanged
native bytes after destroy and strictly less live/released for normal documents:
10kprepend2449912->2351608(−98304),10krandom1323376->1274224(−49152),1k167176->161032.
Tuples/dynamic/sparse EXACT. These are native allocator deltas, no RSS/JSheap claim.
Data/update sizes unchanged. Artifact native131201(+416),min187206(+607),gzip64887
(+180),Br54058(+132); CJSgzip+182. Need reduce code overhead before any retention.
FinalWasm allocate245->256,+1load,−1store,vectors3same; reserve630->650,+1load,
stores24/vectors6same. split/extend/anchor/subtree code allgrow; no assumed SIMDspeedup.

New materially different header-slot refinement strip-flags-base: restore original
cached subtree_tail pointer at its original header offset. Reuse OLDidentity pointer
slot for flags; identity() returns reinterpret_cast<Identity*>(memory.get()), an
already equal base. Unlike rejectedDec1arena-base-pointer experiment, this DOESNOT
shrink owner header or shift all subsequent lane/Projection-member offsets; flags
fills the removed duplicate pointer slot. It addresses measured+41WAT/+4load subtree
cost in the previous variant while keeping3Bper-slot saving. No new retainedfield,
allocation, size/data rule or caller behavior. PriorDec1replacementail+10.09% is still
an explicit risk; only a new full guard can establish whether changed32Bstride and
preserved header offsets avoid it. Do not assert deleting one pointer means faster.
Build/artifact gate running; no timing acceptance or officialREADME refresh yet.

strip-flags-base keeps original lane/header positions and cached subtree_tail; arena
base is read through identity() from the existing owning pointer. Artifact native
131149,min187162,gzip64777(+70),Br54011. No timing acceptance implied.

Keep runtime-only fragmented/offset flags ONLY in Strips.Flags; remove both from
Insertion and its reconstruction. Extend's single early read uses flags[origin]
before any growth; other operations already use arena flags. GenericInsertion36B
andEntry40B unchanged. strip-flags-only native131141/min187152/gzip64758(+51).
Cache capacity/base/state pointers before initializing a slot and initialize the
fragment-diff lane directly instead of zeroing then overwriting. This is the
measured old deferredallocationprimitive reapplied to the new32Bidentity layout,
not an unmeasured compiler assumption. strip-flags-initialize native131102,
min187107,gzip64746(+39),Br53959. Owner layout/capacities/contents unchanged.

Snapshot JS ownership is read once after all caller property accesses; retain
numeric0 when sharing is unavailable. Reuse its low2bits for copy decision. After
potentially user-defined slice(), reacquire module.HEAPU8 and |=3: identical to
(x&~3)|3 for a byte, preserves all upperflags and refreshed memory view. Do NOTcache
TypedArray view across the slice callback. strip-flags-ownership min187078,gzip64736
(+29). Removing explicit reserved bitfields slightly worsens artifacts despite fewer
source fields:strip-flags-padding native131116,min187095,gzip64746. Restore the
smaller fully-defined-byte layout; reserved bits allocate no extra bytes.

FinalWasm showed repeated header-pointer loads between character-sized flagwrites.
Batch metadata updates first, then assign one Flags value, preserving old Text/
fragment/offset values unless existing behavior explicitly sets them. Loops contain
no arena growth or callbacks, so captured metadata/flag references remain valid.
OwnContent and bothExtend loops now perform one state assignment rather than up to
five bit updates. strip-flags-batched native130881,min186796,gzip64663(−44),Br53886.
Then capture one flag reference for paired offset/fragmented assignments in four
places; this removes repeated pointer loads and permits one-byte OR/store.
strip-flags-refs native130797(+12),rawESM235653(−102),rawCJS235886(−98),minESM186701
(+102),minCJS189699(+116),gzip64634(−73)/64987(−69),Br53935(+9)/54221(−113).
Report ALLcountermetrics: minified uncompressed size and ESMBrotli still grow slightly.
Do not call every artifact smaller. Source prefix-memcpy experiment produces EXACT
sameWasm/glue/JS/artifact sizes and store sequence; no extra SIMD copy appears due
argument scalarization. Revert to clearer aggregate construction, no speculative
memcpy source retained. No compiler/minifier/encoding flags changed.

Select frozen strip-flags-refs for full comparison, NOTacceptance. Root recompiled
and63source/dist,46sharedbenchmark/script,3config files verified EXACT to freeze.
510productiontests,typecheck,152availablecompatpass; knownlocalFirefox only excluded
from availability as before.211938 STRICToriginal numeric/byte/ACK/future/directory
assertions pass. Canonical27 snapshotdigests EXACT; all48cold/warm+27largerowner pairs
repeat unchanged-or-lower native allocator values; empty/tuple unchanged, same normal
arena savings as above. No RSS/JSheap win claimed without matching process evidence.
Fresh original full-suite baseline session-set-common exists with this exact helper.

strip-flags-full now RUNS84fresh serial processes:6balancedAB/BA pairs of ALL7original
suites, each with original3internalruns/defaultsizes/methods, seeded lifecycle-pair-N.
Before=session-set-baseline,after=strip-flags-refs. No source/build/test/profile/heavy
work during timings. Every763primary/2802ordinal/1002space row must be compared and
repeated-loss concerns resolved. NO optimization accepted; last officialREADMEstill
Dec5. After eventual acceptance immediately run ALL7official root README refresh
before any next source edit. No commit/push/PR/goal/delegation authorized or performed.

Follow-up hypothesis ONLY, not implemented during fulltimings: finalWasm preserves
allocate SIMD2 and reserveSIMD6 but insert loses17->7 vectoroccurrences and remove
29->20, gaining6staticstores each. GenericInsertion now has5 meaningful flagbits plus
3explicitreservedbits, leaving24 tailpaddingbits. A later one-field experiment may
use a Word-sized27bit zero padding field, retaining sizeofInsertion36/Entry40 and
all semantic low5bits, to test whether complete word initialization restores old
vectorized operation-record stores. This is a generated-code lead, not established
causality or an accepted change. Must verify actualClanglayout, alltests/data, every
artifact and controlled full benchmarks; do not touch current frozen/root code or
start any build/profiler until strip-flags-full finishes.

strip-flags-full completed all84 processes successfully. Final six-pair full guard:
763 primary timing rows,114 improve>5%,94 worsen>5%;10 regress>5% in every pair.
2802 ordinal timings:564 improve>5%,446 worsen>5%,25 all-pair losses. No acceptance.
Native owner savings and exact wire formats do not justify these timing losses.
Raw results and complete timing/ordinal/space diffs: strip-flags-full-final-* in
temp/encoding_2026_11_29. All63source/dist,46benchmark/scripts,3configs verified
unchanged after timings. No tests/profiles/builds/source edits during timing.

Test the previously recorded full-footer initialization hypothesis separately:
Insertion reserved bitfield uint8_t:3 -> Word:27. Expected sizeof remains36 and
Entry40, and canonical/semantic bits unchanged. Arena Flags remain1B. No change
to snapshot or Gossip encoding. Inspect final linked Wasm before any performance
claim; reject if generated vectorization/size evidence does not support a trial.

strip-flags-word: Word:27 footer retains Insertion36/Entry40 (production static
assertions pass). Final remove vectors20->28, stores118->112; insert vectors7same,
stores67->63,loads100->97. Native130797->130602(-195),minESM186701->186348(-353),
gzip64634->64532(-102),Br53935->53826(-109). All final raw/min/gzip/Br formats
smaller than accepted admission-claims-shared-set. Generic footer change adds
no semantic state or arena storage; independent stores coalesce in final Wasm.
No MLP improvement claimed; no iteration batching or extra memory stream added.
510tests,typecheck,152availablecompatpass. Known missing localFirefox unchanged.
211938strictoriginal numeric/binary/ACK/future/directory assertions pass, owner and
retirement/dense probes pass. Formats unchanged. Full six-pair ALL7 original
suite guard strip-flags-word-full begins20:48UTC. No acceptance or README refresh.

Sampled original lifecycle/default3 profiles (100us) compare accepted baseline and
strip-flags-word. Values ancestry self-time: JS readValues384405->414604us,
runtime_values31579->33159us. These are diagnostic profiled observations, NOT
unprofiled benchmark evidence or checkpoint-specific causality. Native span walk
is a small fraction of total values self-time. Previous refs down5000values all
internalruns: run0+47.15%(all6),run1+4.52%(4/6),run2+25.55%(5/6); do not conceal
ordinal distribution behind aggregate. Full results/profile/symbols retained.

strip-flags-word-full completed84 processes with unchanged63/46/3 file hashes.
Final763primary:98 improve>5%,95 worsen>5%;6 slower in all6pairs and median>5%:
textarray64KiBmerge+6.66%,single-range6000emptycreate+10.47%,ranges6000attachments
+8.69%,throughput10kremove.random+6.58%,20kremove.sameIndex+7.75%,10kvalue.head+6.14%.
Paired medians/IQR and all2802ordinals,1002space observations retained in full
strip-flags-word-full-final-* files.22ordinal all-pair losses,31primary5/6 concerns.
Lifecycle fullcreate+2.45%,sequence-0.70%,values+1.49%; these averages do not excuse
other repeated losses. REJECT entire arena-byte-flags family, including footer
variant. Restore ONLY verified experiment deltas from strip-flags-before, touch
C++mtime, rebuild. No accepted/user changes reset. No acceptance or officialrefresh.

Next evidence-backed target: values profile is dominated by JS span copying.
Normal native values emits every positive fragment separately, whereas tuple values
already combines contiguous spans of one binding. Inspect whether hydrated flat
Footage returns many adjacent spans that can be represented as one without changing
values/attachments/encoding. First measure exact span counts and native buffer growth
through public hydrated fixtures; avoid a source change until that lead is confirmed.
Potential SIMD benefit is avoiding descriptor copies entirely; linked traversal
remains dependent, so no claimed vectorized traversal or MLP improvement.

Confirmed normal values descriptor redundancy on18 fresh reader modules (3seeds,
1k/10kprepend,random,partlymasked).10kprepend10000spans/196616native growth;
10krandom9999spans/196616growth;10kmasked7500spans/98312growth. Each module only
hydrates a snapshot before its first values read; authoring runs in another module.
An initial diagnostic reused its authoring module (buffers preheated) and remove
without explicit end removed suffixes: retain initial files separately, corrected
probe uses remove(at,at) and fresh reader modules. This is diagnostic evidence,
not a benchmark methodology change. Exact output/snapshot digests retained.

Hypothesis values-coalesced: reuse existing append_footage helper in both tuple
and normal values. Delete duplicate tuple coalescing code, combine adjacent spans
only when binding+offset continuity permits (or missing binding). Existing snapshot
helper already defines these rules. Same ordered values and attachments; no Footage
compression, changes to metadata or extra persistent state. Expect reduced native
output vector capacity and JS per-span copying, especially hydrated flat Footage.
Linked traversal still dependent (no added MLP); eliminating descriptor copies is
preferable to SIMD-copying them. Confirm generated Wasm and every original suite.

values-coalesced REJECT before timings:36paired fresh reader fixtures preserve
all values and binary snapshot digests, but prepend spans unchanged and random/
masked spans only~11-15%fewer. No native allocator reduction in anyfixture because
both counts retain the same vector capacity.10krandom9999->8924 spans but196616B
allocated in both; masked7500->6434 but98312B in both. Native+113B,minESM+142B,
gzip+25B/26B,ESMBr-15B/CJSBr-41B. Final runtime_values865->965WATlines, loads48->51,
stores24->25,noSIMD.510tests and211938strict invariants pass, but memory objective
not met and gzip grows. Restore exact values source and original build, no full
timing claim/acceptance. Root accepted baseline63/46/3verifier to run after rebuild.
No code/spec/tests/benchmarks weakened. Continue new day2026-12-08 with allocation
profiling on many simultaneous public Projections before another source hypothesis.
