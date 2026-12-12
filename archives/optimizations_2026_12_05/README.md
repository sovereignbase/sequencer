# Memory and metadata

## Fresh verification after background work

The user reported substantial other machine activity during the preceding measurements and requested new measurements on December5. Previous raw full-suite and follow-up series remain preserved as separate historical evidence; they are not discarded, relabelled, or used to select favorable subsets. The text/lifecycle follow-up completed in the background after the turn interruption. No benchmark process remained at resumption; the unrelated Playwright test server was left untouched.

Current unaccepted candidate is uncached-zero-clocks:remove the observed-Actor validity boolean, let valid Actor zero use exact membership lookup, and place existing clock arrays after otherwise-zero owner fields.48cold/warm actual owner-allocation observations save8B,503Vitest/152availablecompatibility and211938exactreplication/ACK assertions pass;localFirefoxavailability unchanged. Final Wasm verifies one164Bowner memory.fill in place of two92+80Bfills. These correctness, layout, allocation and artifact facts are independent of timing; no performance acceptance is inferred. No optimization has been accepted since null-binding, and README benchmark tables remain that accepted checkpoint.

Before the new timed series, every current src/benchmark/scripts source and package/config file was hash-checked against the frozen candidate, normalizing ONLY the already-documented benchmark Session-seed injection. No differences. Candidate generated glue SHA2561012bad8d7732a2a59c6d78615fcb2b946217f1557d5198ac079b36fa58ff3b1. Node24.16.0,HP Optimized power policy,i5-10210U; runtime/compiler/build/fixtures/default3internalruns unchanged. Both parent and control are the SAME accepted null-binding build in independent fresh processes.

Run ALL seven original suites at ALL original sizes in six balanced triples, with a new uncached-zero-clocks-dec05-full prefix. Preserve every raw child output and original series. No simultaneous build/test/profile/memory/source work. Inspect all763processmedians,2802ordinal/checkpointtimings and1002space rows against both controls, especially previously flagged1MiBarrayeditedtextsnapshot,smallconstructor,removal and10kdownconstructor. A new accepted optimization still requires immediate official all-seven benchmark/automatic README refresh before the next source change. No commit/push requested.

Fresh December5 result:763processmedians,2802ordinals,1002space rows;257space medians decrease,noneincrease,allwirebytesexact.74processmedians>5%improved,54>5%worsened,parentcomparison. NOprocessrow has>5%loss inall6pairsagainstBOTHcontrols. Prior1MiBarrayeditedsnapshot anddown10kconstructor joint flags do not repeat. Do not equate that with proof of equality:5/6jointprocesssignals remain64karrayrandomvalue+14.44/+7.83%,enabledA100attachments+31.87/+27.98%,single-rangeA100sequence+6.15/+7.50%,single-rangeA6kremove+5.70/+18.96%,25kinsert.random+8.02/+5.36%(6/5slower). Jointall6ordinalbatchcausal.mixedMessagePackdecode+10.06/+9.22%haslargeIQR16.67/34.21pp. Completeone-control/5-of6/ordinalrawdistributionsretained. Background-contaminatedpriorcohortsremainSEPARATEandarenotpooledtoforceadecision.

Decision:do NOT retain the small8Bcache/clock experiment under unresolved performance tradeoffs. Correctness/native-memory/bundle improvements are real diagnostic results,notaccepted production savings. RestoreONLYexactacceptedFrontierTableandProjectionheaderbackups,touchtimestamps,rebuildandverifyacceptedglueSHA. No officialREADMEbenchmarkrefresh isduebecause no optimizationwasaccepted. The freshlycapturedacceptedparent/controlALL7baselinecanbereusedfornewhypotheses whilecompiler/runtime/config/benchmarksremainunchanged.

## Shared capacity/count header — hypothesis

IdentityTable keeps a power-of-two allocated slot capacity (through its mask) and a separate entry count, although occupancy always stays below capacity. Represent both exactly in one size_t:state=capacity|count. Its highest bit gives capacity via bit_floor, lower bits give count;statezero means neverallocated. Reservedemptytables retain their actual nonzero capacity. No stored Slot,key,value,hash,probe,growth threshold,Actor/Session identity,wiredata or externalvalidation change. Fulluint32coordinates remain unchanged. The packed sum is below twice allocatedcapacity; Slot allocations of8/12bytes already bound its representability in the target address space.

This deletes one native word per table:three ordinary-owner headers and additional tuple headers may save realallocatorbytes. It differs from prior denser occupancy, packedmembership, mergedActor/Session tables and compactedSlot experiments:all table capacities/probes remain EXACT. Archive search finds no equivalent bit_floor capacity/count header. Fresh December5ALL7acceptedparent/control baseline is retained and reusable. Risks:clz/shift/mask cost in get/size/set,constructorcodeplacement and template instantiations; do not assume smallerisfaster. SIMDslotcopy/zeroing staysunchanged. ILP:capacitydecode is independent of hash multiplies, but only finalWasm/timings can show whether costs hide; no newMLPstream or SIMDclaim. Gate everyartifact,actualcold/warmoneownerallocation,full-u32/zero/overwrite/reserve/ACK/directory/publiccorrectness andall originalbenchmarks before retention. Work on this one table header only;previouscache/clock changes are fully restored.

First capacity-count artifact fails no-growth gate:Wasm+643B,minified+875,gzip+184bothformats. No runtime/memory acceptance is claimed. Finaltrue-set311→335lines but18→16loads;false-set476→490,16→14loads,6→5stores;extra count/capacity scalar decoding expands other inline lookups. Test smaller equivalent decoder:slot_mask=SIZE_MAX >> ((countl_zero(state)+1)&(bitwidth−1)). For nonzero state this is exactly capacity−1. For statezero its arbitrary nonzero mask is harmless because count=state&mask=0 and capacity=state^count=0; get alreadyreturnsbeforeprobing. The masked shift is defined forzero on both32/64bit size_t and matchesWasm's implicit shift masking. This removes bit_floor's zero-handling from size/reserve/set without changingpackedstateorcapacities. New semantic helper only computes the existing slotmask; no field/lookup/cache/state added. Gate artifacts/finalinstructions before full tests or timing.

Maskdecoder reduces overhead toWasm+312,minified+210,butgzipstill+142/+143;unaccepted. A final same-hypothesis code-sharing refinement marks existing reserve() noinline. Linkedcode alreadyoutlines pairedreserve but inlines unpaired growth into its487line set(). Growthallocates/re-hashes only at unchanged75%bound; steady admissions/updates still run the same loop andmask. No new method,state,codec or abstraction; archive search finds no equivalentreserveoutlining attempt. Verify actual emitted unpairedreserve and artifact gate, then prove realmemory/correctness/throughput if it qualifies. Cold growth call cost must remain in measurements; no assuming raremeansfree.

Capacity-count-reserve final artifact:Wasm+91B/gzip−61/Brotli+49;minifiedESM/CJS−62,gzip−13/−10,Brotli+73/+1. RawJS+51,gzip−87/−89,Brotli+42/+83;inlineglue+17,gzip+43/Brotli−18. These countermetrics stay explicit;only minified/gzipbundle shrinks. IMPORTANTfinalWasm does NOT preserve a separatefalse reserve symbol:Binaryen reinlines it despite the LLVM annotation. Do not claim outlinedfinalcode or a call-speedgain. Attribute changes actual optimizer decisions;false-set476→531lines,loads16/stores6same;true-set311→336,loads18→16/stores4same. Addederror-destructor suffixes arealiases,notnewerrorsemantics. No assumed SIMD/ILP/MLP speedup.

Actual48one-ownerallocatorobservations show−16B in ordinaryempty/text/fragmentedgroups,−24Btuple,allcold/warmrepeats exact. Warmempty200→184,tuple320→296,text376→360,fragmented672→656. NoJS/RSSorwire-size claim.503Vitest/152availablecompatpass;onlyknownmissingFirefox.211938exactpubliclegacy/numeric/binary/future/directory/ACK assertionspass,includingfulluint32/zero/lowerfrontiers andretirement. No testsweakenedorproductionbenchmarkchanged. Originaldefault3 words6balancedtriples targetfirst,withgenuineidenticalacceptedparent/control,beforeanyfullacceptanceguard. Nooptimizationacceptedyet.

Capacity-count-reserve target sixbalancedwords/default3triples completed:56processmedians,168ordinals.21processrowsimprove>5%vsparent,12vscontrol;4/5worsen. NOjointall6processorordinal>5%loss. Parenthasnoprocess5-of6loss;control-onlybinaryappendreceive+5.01%(5/6,IQR10.18pp),binaryprependreceive+12.65%(5/6,IQR15.85pp)remainexplicit. Firstbinaryprependcreateordinal+14.02%vsparentall6butcontrol+14.94%only4/6;do notcallallclearorignoreit. Numericprependapply−7.91%vsparent(0/6slower)/−4.27%vscontrol(3/6),notuniversalAPIclaim. Allrawdeltas/dispersionsretained. ProceedALL7/ALLoriginalsizes/default3/sixbalancedtriples withunchangedacceptedparent/control before retention;no simultaneous source/build/profile/test/memorywork. No optimizationaccepted or officialREADMErefresh yet.

Capacity-count-reserve ALL7/sixbalancedtriple guard completed after uninterrupted background execution. Original toolPTYsession was unavailable after turninterruption, butdriverPID5360continued andstagecompleted normally;all126rawJSON reports are present and validatedbythecomparison. Redirecteddriverlogstoppedflushingafterearlyrun1,so doNOTinventperprocesselapsedlogs forlaterjobs. Actualchildlogs/outputsremain intact.763processmedians,2802ordinals,1002space rows;258spacemediansdecreaseandnoneincrease.97processmediansimprove>5%,128worsenagainstparent. Jointall6processflag ordinaryProjection8replace.random+5.55/+10.79%;firstinternalordinal+16.41/+18.59%. Other5/6/ordinalflags remain in comparisons. NOTaccepted;largememorysavingscannotexcusethese unresolved editing costs.

New materiallydifferent header encoding retains exactsame8Btablelayout/capacities/keys but stores capacity EXPONENT directly in low5size_tbits(wasm32),countinupper27. Native64size_tuses6exponentbitsand58countbits,so fullWordcount also fits. FinalproductionWasm memory is16initial/32768maximum pages (2GiB);no buildlimit changed. EverySlot is>=8B andcount>=2^27 would alreadyrequire growthto2^28slots>=2GiB,which cannot allocate alongsideexistingmodule/heap. Thus no reachable count is truncated and NOapplicationID/Frame/time/indexwidth changes. Reservedemptytables retain exponent;statezero uses priorlogicalcapacity1 for initialgrowthchecks andzeroactualspanlength. get testsstatezero beforeaccess. size nowshiftsinstead ofclz;getderivesmaskfromstoredexponent. Growthsetstores countr_zero(poweroftwocapacity) once. Expected:retain16/24Bowner savingswithlesshotdecodingandfewerinlineinstructions;risks are addedsetshift,layout/codeplacement andfuturememorylimitassumptions. All old malformed/OOM paths must still fail rather thanoverflowcommittedstate. Noequivalentexponentheaderfoundinarchives. Gatefinalartifacts,actualownerbytes,503tests/211938exactchecks andtargeteditingbeforeanyfullguard. Nosource/WasmSIMDspeedupassumed;storedexponent/hashcalculationareindependentbuttimingsmustproveusefulILP.

Capacity-exponent artifact gate fails compressedsize:Wasm−84B butgzip+354;minified−276butgzip+428/+432,Brotli+339/+236. No performance/memoryacceptance for thisvariant. Refine only bitplacement:count remains low(size_tbits−exponentbits),capacityexponenthigh5/6bits. All representationbounds are identical;set increments state by the SAME0/1 as originalcount,removing shift fromeverynewkey. size masks count;get shifts exponent once. Onlycoldreserve shifts the exponent beforecommit. No newfield/helper/publiclimit/protocol;finalcode/artifactsdecide. Originalheader/slot/probing semantics unchanged.

Capacity-exponent-high gate also fails:Wasm+108B,minified+52,gzip+155/+159,Brotli+121/+95. No correctness/fulltiming or acceptedmemoryclaim for exponentvariants,which stopatartifactgate. Reject the entire packed-capacity/count family:the earlier clzversionhasreproducibleeditingconcerns,andbothdirectexponentvariantsviolateno-bundle-growth. RestoreONLYexactacceptedIdentityTableheaderandrefreshnative timestamp before rebuild. Preserveeveryfrozenvariant/artifact/fullrawresult. No optimizationaccepted;noofficialREADMEbenchmarkrefresh due.

## Native Gossip entries without a separate count word — hypothesis

CurrentGossipEntry40B contains36BInsertion/frontierunionplus4B_ACKcount. CanonicalInsertiondiff is never0 orINT32_MIN;allparsersenforcenonzeromagnitude<=INT32_MAX. Reuse those two impossible operationeffects as internalACKmarkers:0admitsoneActorword,0x80000000 carriesActor/Session/frontier. Both union alternatives have an actual initializedWord at effectoffset20. TheACKalternative is array<Word,6>;firstthreewordsretainfrontier,twonativegapwordszero,lastwordismarker. Readmarkerwithmemcpy/objectbytes toavoidreadinginactiveunionmember. Copy/move remains trivial;ACKmarker is actualarraystorage,notuninitializedpadding. Insertionfields/sizeof36unchanged.

This deletes4BpernativeEntry(40→36),notcanonicaloperationmetadata. Publicnumeric/binaryGossip,allActor/Session/timebits,Footage,ACKfrontiers,compactionandsnapshotbytesmustremainEXACT. TheprivateborrowednumericABIchanges10→9words/entry andderivesACKcountfromeffect;adjustonlyitsconsumer/assertions. ExistingtypedEntryunionandfrontiercodearesmallinternalchanges;noextraqueue,cache,Wordcodec orpublicAPI. EarlierNovember11 snapshotvector52→36changeisDISTINCT(fromEntrytoInsertionforsnapshots),notthisGossiprepresentation.

Expected:10%lessnativeGossipvectorstorage/copyingandpossiblylessallocatortrafficonremove/apply/batch. Ownerhistoryanddocument/updatebytesmayremainunchanged;measureactualglobal/transientallocator,snapshotbytesandfullworkloads,noinventedRSS/heapwin. Risks:markerchecksaddinstructions,ACKconstructorszereightadditionalgapbytes,numericABIstride,copies/lifetimes,signedboundaryvalidation,batchACKcoalescing. All503tests/211938full-u32/zero/lowerACK/directory/futurechecksandALL7regressionguardrequired. SIMD/ILP/MLP:36Bcopyhasdifferenttailthan40B;mustinspectactualfinalstores/vectoropsbeforeclaiminggain;noindependentprobe stream added. Gatefinalartifactsfirst. FreshacceptedDecember5fullbaselineisreusable;allpackedheader/cache/clockexperimentsarefullyrestoredandacceptedglueSHA2440ab...990verified.

Firstentry-marker gate:Wasm+54B/gzip−18/Brotli−158,butminifiedJS+96,gzip+80/+77,Brotli+35/−14;unaccepted. RefineONLYinternalmarkerassignment:commonthreewordACKuses0,rareActor-onlyadmissionuses0x80000000. Countdecodebecomes3−(effect>>30)afterthesameinvalid-effecttest;JSborrowedABIfollowsit. ThispreservesEntry36B,allpublicbytesandsemantics,whilecommonACKinitializernowcanusezerosinallthreeinternallanesandcompare-count3mayreduceeffect==0. FinalWasm/artifactsmustproveit;donotassumezeroing/SIMDgainorretaininitialprototype.

CommonzeroACK variant gates:Wasm−23B/gzip−19/Brotli−19;rawJS−40butgzip+84/+82;minified−26butgzip+62/+60,Brotli+42/+7. Stillunaccepted. Finalsmallrefinement uses unsignedeffect<<1 as the markerzero test, mathematicallyequivalentto(effect&INT32_MAX)==0:only0and0x80000000shifttozero. BothC++WordandJSbitwiseshiftretain32bitmodularsemantics. Shorterconstant/conditionmayremoveWasmimmediatebytesandJSdigitswithoutnewflags/memory/branch. Keepcountmappingandallpublicdataunchanged. Gateactualoutput,notassumedcompression.

Entry-marker-shift nativeWasm staysbyteidentical toentry-marker-zero(131288B);LLVMcanonicalizestheshifttestsoboolinstructionimprovementisABSENT. JSraw−48,minified−34,butgzip+62/+59,Brotli+77/+56. RejectwholeEntrymarkerfamilyatartifactgate underno-bundle-growth:staticEntry36B isverified,butnoactualallocatororCPUwinisclaimedwithoutmeasurement. No testsorpublicbenchmarkswerenarrowed/weakened;theseprototypeswerenotfullcorrectness/timingaccepted. RestoreallfiveexactacceptedsourcebackupsandrefreshnativeTUtimestampsbeforebuild. PublicABIstridereturns10words;ackcountfield40BEntry restored. Nooptimizationacceptedyet.

## Reader flag placement — rejected

Moving the private repeatable flag to the end of WordsReader removes internal
padding. Both template instances shrink from 88 to 84 B, and BatchReader from
120 to 116 B. Fields, caches, algorithms and public formats remain unchanged.
This differs from the previously rejected smaller coordinate cache: all six
cached coordinate words remain present.

Clang's wasm32 layout and static assertions verify these sizes. Actual native
allocation is unchanged in all 48 cold/warm one-owner observations. The type
size reduction is not an owner heap or RSS saving.

All 503 Vitest tests, 152 available compatibility checks and 211,938 differential,
future-replay, directory and acknowledgement assertions pass. The local Firefox
executable is still unavailable. No tests or expectations changed.

Final Wasm preserves coordinate-reader load/store/vector counts: 27/28/3 for the
ordinary reader and 44/41/11 for the dictionary reader. Sequence retains
170/238/53 and edit_batch 114/117/5. Dispatch loses one store and five WAT lines;
batch_append grows from 98 to 103 lines. This verifies changed offsets and
initialization, not an SIMD, ILP or MLP speedup.

Wasm shrinks 49 B, minified ESM/CommonJS 62 B each, and gzip 27/29 B. Countermetrics:
minified ESM Brotli grows 17 B and raw CommonJS Brotli 1 B. Other measured artifact
dimensions decrease.

Six balanced triples compare the candidate against two identical accepted builds
in separate fresh processes. Each original words/batch process uses three runs.
All raw reports and both comparisons remain under reader-tail-flag-target-*.

| Domain | Process rows | Medians >5% faster, parent/control | Medians >5% slower, parent/control |
| ------ | -----------: | ---------------------------------: | ---------------------------------: |
| Words  |           56 |                              3 / 6 |                              4 / 2 |
| Batch  |          100 |                              9 / 5 |                            40 / 41 |

No process row loses every pair against both controls, but primary-only signals
remain: random authoring +10.32%, concurrent decoding +13.65%, concurrent batch
authoring +9.02%. The third internal random-character batch MessagePack encoding
is 215,300 → 323,550 ns, +50.28%/+67.04%, slower in all six pairs against both
controls. Paired IQRs are 55.22/90.00 percentage points. This does not establish a
native-reader cause for external encoding costs; the evidence remains unresolved.
There is no clear decoding, owner-memory or wire-size benefit to justify that
uncertainty for 62 minified bytes. Reject before full-suite acceptance, restore
the exact reader backup and rebuild. Accepted glue SHA-256 2440ab…990 is verified.
No optimization is accepted and no official README benchmark rewrite is due.

## Batch pending flag — evaluation

Batch stores has_pending beside Coordinates pending, although only positive
Insertions can enter pending. Coordinates initially has diff zero, and valid
pending Insertions cannot have zero effect. Use pending.diff instead of the
separate flag, and clear diff after a successful writer append. If append throws,
the old positive coordinate remains, as the old flag did. The next operation
replaces the full coordinate after flush.

This deletes a field and its duplicate state update. Clocks, extension merging,
acknowledgement ordering, attachment indices, nested callbacks, Footage, public
API and encoded bytes must remain unchanged. The earlier deferred-RLE and cache
experiments are distinct. Main risks are initialization, inlining, copies and
load/branch placement. No new memory stream or parallelism is introduced.

Only Batch class.cpp/class.hpp change. The earlier experiments were fully
restored and accepted glue SHA-256 2440ab…990 verified before editing. The fresh
December 5 complete baseline remains valid.

### Correctness and generated output

All 503 Vitest tests, 152 available compatibility checks and 211,938 public
convergence assertions pass. The sole unavailable compatibility check is local
Firefox. All 48 cold/warm one-owner native allocation observations are unchanged.

Static Batch size is 208 → 204 B. Final coordinate append falls 221 → 206 WAT
lines, loads 16 → 15, stores 5 → 4, vector occurrences 3 → 2. Batch begin falls
178 → 170 lines, stores 23 → 21, vector occurrences 15 → 18. Flush gains one
line, with the same load/store counts. These are generated-code observations;
vector counts alone do not establish a speedup.

| Artifact           | Raw byte change | Gzip change | Brotli change |
| ------------------ | --------------: | ----------: | ------------: |
| Wasm               |             −25 |         −26 |           −63 |
| Inline glue        |             −30 |         −29 |           −67 |
| ESM, raw           |             −28 |         −42 |           −38 |
| CommonJS, raw      |             −28 |         −43 |           −72 |
| ESM, minified      |             −28 |         −31 |            −2 |
| CommonJS, minified |             −28 |         −33 |           −19 |

An allocator diagnostic creates one Projection in each fresh module, opens one
Batch through the existing native ABI, and discards it. Three repetitions each
with zero or 64 warmups, for both builds, give 12 observations: allocated and
released Batch bytes fall 216 → 208 B (−8 B, −3.70%). This is transient native
Batch storage, not Projection storage, JS heap, RSS or serialized data.

The preceding empty public-callback diagnostic correctly allocates no collector,
because batch initialization is lazy. It does not measure native Batch storage.
Its initial fixture used length as a property; only the diagnostic was corrected
to call length(). Failed output remains preserved.

### Targeted comparison and full guard

Six balanced batch triples, each using the original three internal runs, cover
100 process medians and 300 internal ordinals. No process row loses more than
5% in every pair against either control, and no ordinal does so against both.
One residual first-run external MessagePack decoding row, causal.mixed, is
+16.64% against parent (6/6 slower), +8.99% against control (5/6). It remains a
full-guard investigation, not a declared noise result. Individual causal.words
apply is −2.63%/−2.23% (0/6 and 2/6 slower).

The allocation and artifact gains justify the complete seven-suite comparison.
The candidate remains unaccepted. Full command:

    node temp/encoding_2026_11_29/run-balanced.mjs 'parent=null-binding,control=null-binding,batch-pending-diff' 6 batch-pending-diff-full lifecycle,throughput,tuple,text,words,batch,attachments 3

No source edits, builds, profiles or memory probes run during timings. Acceptance
requires the complete comparison and resolution of reproducible losses. If
accepted, immediately run all official benchmarks to refresh root README blocks.
No commit or push is requested.

### Complete guard: reject the pending flag change

All 126 child processes completed successfully: six balanced triples across all
seven original suites, with three internal runs each. Full comparisons retain
763 process medians, 2,802 internal/checkpoint timing rows and 1,002 space rows.
All space rows remain exact; no document/update or idle-owner saving exists.

Against the primary control, 79 timing medians improve more than 5% and 62 worsen.
No process median loses >5% in every pair against both controls, but uncertainty
remains. Examples: 15k apply.insert +11.65%/+10.02% (6/6 and 5/6 slower), 5k
insert.middle +9.29%/+7.74% (5/6 each), numeric append apply +17.88%/+20.10%
(5/6 and 6/6). Tuple/8 apply.replace is +7.01%/+4.42%, slower in all six pairs
against both controls. Four internal/checkpoint rows exceed 5% in every pair
against both: third 64k array apply.array +22.76%/+21.49%, third 64k string
replace.middle +5.41%/+7.58%, second 15k apply.insert +9.06%/+14.23%, and first
5k scale-up sequence checkpoint +28.05%/+32.71%.

These are unresolved measured differences, not proof that the tiny native Batch
change causes each unrelated-path cost. They must not be hidden or declared
noise. The 8 B per-open-Batch saving and 31/33 B gzip reduction do not justify
another long cohort to settle this small candidate. Reject and restore only the
exact two Batch backups, touch the native translation unit, and rebuild. No
optimization accepted; no official README benchmark rewrite is due. Complete
raw results and primary/control/combined triage remain under batch-pending-diff-full-*.

## Single-Frame snapshot spans — hypothesis

readValues already copies one-Frame spans directly for ordinary values(), but
sequence() enters its parts/slice/concat path before that existing test. When
many distinct one-Frame slices are exported, this creates unnecessary temporary
arrays and an outer parts array before the final Footage array. Reuse the existing
positive-span total/count test before the sequence-specific branch. Keep larger
spans on the existing coalescing/concat path and the one-complete-span fast path.

Preserve sparse-array holes in snapshot Footage: an in-range missing source
property stays absent, while ordinary values() and missing/out-of-range bindings
still explicitly produce undefined. Strings retain UTF-16 code-unit indexing.
No native code, owner fields, format, validation, attachments or public API change.
The extra length pass on multi-Frame snapshot spans is a possible performance
cost; do not assume eliminating temporary arrays wins every workload. Gate all
bundle dimensions, actual allocations, sparse/missing/text/public equivalence,
then original targeted and complete suites. Existing SIMD/ILP/MLP native bodies
must remain byte-identical; this targets JS allocation, not new vectorization.
Fresh six-triple accepted parent/control ALL7 baseline is now available from
batch-pending-diff-full. Batch and reader candidates are fully restored.

Single-Frame snapshot artifact gate: native Wasm/glue remain BYTE-IDENTICAL.
Raw ESM/CommonJS grow193 B; minified91 B; gzip32/29 B; Brotli38/52 B.
Sparse-hole preservation adds checks, and moving the existing total/count path
also adds a length pass for non-singleton snapshot spans. Reject at the bundle
gate under the no-growth requirement; no CPU/allocation gain or full correctness
acceptance is claimed for this prototype. Restore only its exact client backup
and rebuild TypeScript. All prior accepted source changes remain intact.

## Admission-indexed claim table — hypothesis

Each FrontierTable Session currently owns a node-allocated unordered_map of
Actor/frontier reports. Reuse the existing IdentityTable implementation with
key-based occupancy instead. Reports use the Actor's stable, one-based admission
index, so zero is an unused internal key and every uint32 frontier, including
zero, remains representable. Membership already owns a Word value per Actor;
store its admission index there, reserving UINT32_MAX for retired Actors. No
application identifier is narrowed. The actual Wasm module is limited to2GiB,
so an admission list/table cannot approach that reserved internal index.

Replace the existing cached observed bool (plus padding) with its cached report
index: the FrontierTable owner header should not grow. Actor zero and UINT32_MAX
remain ordinary full identifiers. Retired entries remain tombstoned membership;
when all Actors retire, claim tables are empty before admission indices can be
reused. Export still follows the original Actor admission order and emits actual
Actor identifiers. Later lower reports replace earlier reports; missing and
reported-zero claims remain distinct.

This differs from rejected sorted/ordinal claim vectors (lookup algorithm) and
the separate132-line custom Claims class (duplicate hash/storage machinery).
There is no new claim class or hash implementation. Reuse generic allocation,
probing and growth; add deletion/shrink and value-equality only to the keyed
specialization. No hashing change, Footage representation, format, validation,
public API or owner field is added. Risks: changed membership values/cache loads,
slot-probe costs, retire/reuse rules, specialization code size, allocator behavior
and nonlocal compiler effects. Claims must release/shrink after retirement so
sparse histories do not retain a larger table than before. Verify layouts,
full-u32/zero/lower/sparse/retired Actor cases and exact public bytes. Inspect
final Wasm/SIMD rather than inferring speed from denser slots. This targets
native node allocations and code reuse; JS-heap/RSS/wire savings are not assumed.
All prior candidates are restored. Fresh accepted ALL7 controls are retained.

Admission-claims first gate:Wasm−228B,minifiedESM/CJS−403B,gzip−19/−26;
all raw/glue/Brotli dimensions also shrink. The common-lookup refinement deletes
the duplicated get/find probe loop, retaining the same algorithms; its Wasm size
stays131083B, minified−403B,gzip−20/−27,Brotli−59/−147. All artifact dimensions
still decrease. No runtime/memory acceptance yet.

Initial build caught a remaining map-iterator claim->second in numeric export;
fixed to the shared stored-value pointer before freezing. Zero-valued existing
claims use find, not get, in the capacity-admission guard, so updating a report
of zero does not trigger an unnecessary grow. Initial layout diagnostic included
the Batch header instead of Projection; corrected diagnostic include only.
Wasm32 assertions verify claim table12B,Frontier60B,Projection192B. The cached
report index replaces the old bool/padding rather than extending the owner.

Both frozen variants pass211938 public differential/future/directory/ACK checks.
Final variant also passes503Vitest/152availablecompatchecks;onlymissinglocal
Firefoxfails. No tests/expectations changed.48ordinary-owner allocation observations
are exact.66one-owner frontier-grid comparisons across disjoint/overlapping IDs
and three repetitions preserve exact numeric/binary snapshot hashes; none grows.
Example64Sessions:7712→6160B(−1552). Three paired peak/retired grids at1/2/8/64/256
reportingActors also complete:256peak68656→39464B,afterretirement19624→6824B.
These are native one-owner allocations,notJS-heap/RSS/document-sizeclaims.

Final native summary normalizes ONLY default IdentityTable template spellings
for comparison.9existing bodies change,3added. Observe2253→1609WATlines,
loads116→79,stores65→50,vectoroccurrences6→0 (fewer allocation/container operations,
not an SIMDspeedup). Countermetrics:pairedset311→343lines,insert_batch827→885
and+1load,destructor154→292,create1097→1219/+9loads/−2stores/vector12→0.
Sequence13469→13636lines,loads756→750,stores304→317;dispatchloads513→506,
stores407→410. No blanket unchanged-code or faster-allocation claim. Targeted
balancedpublicACK updates/constructors andoriginalsuite guards must resolve costs.

Six true-control ACK triples for admission-claims-lookup show unresolved full-u32
Actor claim+8.81%/+7.58%(5/6each),alternating+10.88%/+11.67%(5/6,6/6).
Actor1 alternating improves6.36%/6.37%; all raw9cases remain. Six constructor
triples at0/1/16/128 claims improve against both controls,128claims−16.84%/−14.85%.
No acceptance. Separate CPU profiles at3million valid public calls identify
FrontierTable::observe at59/868 and89/966 selfsamples for claim/alternating;
JSapplyanddispatch dominate the remainder. Profiles are diagnostic, not timing
acceptance data. Both profile snapshots/checks pass.

Refine the SAME table implementation by deleting repeated-update work. Generic
set currently rewrites the identical key and unchanged count on every existing
claim. Reuse one private slot lookup for get/find/keyed set/erase; if the keyed
slot exists, assign ONLY its frontier and return. For an absent key reuse the
found empty slot unless growth invalidates it, then locate once in the new table.
Default paired/one-word identity set and all hash arithmetic stay unchanged.
This removes operations without a new cache, domain heuristic, hash, narrowed
value, memory field or API. Erase receives a genuine Slot pointer and computes
its offset within the same Slot array; no pointer-punning arithmetic. Verify
actual linked instructions, artifacts and all exact checks before timing.

Overwrite variant passes503Vitest/152availablecompatand211938publicchecks;
knownlocalFirefoxonly.66frontier-grid/48ordinaryownerallocationobservations
repeat exactly,including all previous savings and snapshot hashes. Artifacts
all shrink:Wasm−212B,gzip−233;minified−343B,gzip−164/−171,Brotli−118/−233.
Observe2253→1614lines,loads116→78,stores65→51;static totals include insertion and
update branches,so do not claim51stores on each update or infer an SIMDwin.
Default table sets retain the preceding variant's final counts; hashes unchanged.

Six fresh true-control ACK triples:full-u32claim+2.22%/+1.93%(3/6each),downfrom
+8.81%/+7.58%;full-u32alternating+3.64%/+4.28%(6/6,5/6),downfrom+10.88%/+11.67%.
Actor1alternating−8.29%/−6.83%,0/6sloweragainstboth. ResidualActor1claim+8.40%/+7.47%
(5/6,4/6),pairedIQR12.30/17.11pp;othercasesrange−4.64%to+1.48%vsparent.
This is not regression-free or accepted. Run original default-three words,
batch and tuple suites in six balanced true-control triples before deciding
whether the complete ALL7guard is warranted. No source mutation during timing.

Original words/batch/tuple targeted guard completes six balanced default-three
triples:244process medians/732internalordinals. No >5% processmedian loses all6
against BOTH unchanged controls. Remaining primary-only flags include numeric
prependcreate+6.05%/+3.94%,numericconcurrentexternalencode+5.44%/+2.90%,smallProjection4
sequence+5.03%/+2.27%. Second internal Tuple2value.random is+31.57%/+28.62%,all6
againstboth;it remains unresolved,not dismissed as unrelated. Fullresults retained
underadmission-claims-overwrite-target-*. Candidate is unaccepted.

Next same-model refinement:precompute F(admission index) once on Actor admission,
where F is the EXACT existing three-multiply uint32 hash. Store that word in the
existing membership value and observed-key cache; keyed tables use it directly.
for_each already reads membership for retirement,so reuse that same loaded key.
Normal paired/one-word identity hashes remain untouched. Rehash and backward-shift
erase also use the stored key directly. Thus every claim probe's initial home
remains EXACTLY F(index)&mask,with identical probe order/capacities/allocations.
No weaker hash,entropy truncation,extra cache,field,dictionary,network byte or
public API is introduced.

F is bijective:each xor-right-shift is invertible and its three odd multipliers
are invertible modulo2^32. F(0)=0;nonzero admission indices therefore produce
nonzero distinct keys. Reserve F(UINT32_MAX)=918526378 for retirement,representing
the SAME unreachable private admission index as before; public Actor UINT32_MAX
and every otheruint32ID remain valid. Actual2GiBWasmcapacity bounds lists/tables
well below the private reserved admission index. Actor-list clearing/reuse after
complete retirement still finds empty Session claims before reusing indices.
The saved algebraic analysis is not a native performance test or implementation
proof; run all exact/public checks and inspect finalWasm after the change.
Expected:remove repeated hash work in cached ACK updates and table redistribution;
new Actor admission computes that hash once,so admission-only inputs are a risk.
No new SIMD/MLP algorithm; verify the removed scalar dependency chain and real
constructor/update timings before retention. All earlier candidate evidence stays.

Prehashed first artifact gate fails the no-growth condition despite rawWasm−282B
andminified−497B:ESM/CommonJSgzip+97/+94,Brotli+55/+27. It is not accepted. A
bounded diagnostic is justified to determine whether avoiding the repeated hash
actually fixes the update target before trying to recover compressed bytes.
All2637ACKedgechecks pass. Six balanced true-control ACK triples:Actor0claim
−3.25%/−6.79%,Actor1claim−2.29%/−1.18%,full-u32claim−2.81%/−4.28%;full-u32alternating
+0.25%/−0.51%. No case >5%sloweragainstboth;full-u32membership−1.25%vsparent,
+4.81%vscontrol hasmixed paired signs. Raw cases/IQRs retained,not an all-suite
acceptance or resolved global-regression claim.

One scalar-marker refinement retains EXACT hash placement/data while replacing
the arbitrary retirement hash918526378 with plain1. The inverse ofF(1) is
2083809900;the Actor list alone would require8335239600bytes at that cardinality,
beyond the entire wasm32 address space (even before its membership table).
Thus no reachable admission can produce key1. F remains bijective and all public
Actor IDs remain unrestricteduint32. Record the compile-time F(inverse)==marker
check and Actor-list bound beside this private constant, preventing accidental
hash changes from invalidating the proof. Only this constant/proof changes:
no field,format,lookup hash,capacity,probe or actual retirement rule is added.
A plain marker can simplify zero/retired conditions and remove repeated large
Wasm immediates; inspect actual artifacts/instructions,not assume compression.
The saved inverse calculation is algebraic evidence,not a performance test.

Plain-one marker remains unaccepted:Wasm−306B,minified−545B,butminifiedgzip+64/+60.
Its Actor-capacity static proof passes. Try the conventional UINT32_MAX marker
with the same exact prehash/probe semantics. F inverse(UINT32_MAX)=4288616987;
the Actor list alone needs17154467948B,beyond wasm32's entire address space.
The static inverse/bound assertions guard this private representation. No public
Actor ID is excluded; these are admission cardinalities, not Actor identifiers.
This final simple marker variant is an artifact probe,not acceptance or a new
hash algorithm. Prefer removing actual duplicate work if compression remains
above baseline, rather than retaining unmeasured or arbitrary marker searches.

MAX marker is also rejected at the size gate:rawWasm−306B,minified−548B,
gzip+152/+151,Brotli+49/+40. Retain all scalar-marker artifact probes, but do
not keep the large inverse constants merely to chase compression. Restore the
original symbolic F(UINT32_MAX) retirement marker:it directly preserves the
original private reserved admission index and needs no inverse-literal proof.
Public identifiers stay unrestricted; table keys/probes remain exact.

Next same-owner representation refinement outlines FrontierTable destruction.
Generated ownership cleanup expanded after replacing the Session map:Projection
destructor154→292WATlines,constructor1097→1219anddispatch9592→9739. Partial
constructor cleanup can destroy an already constructed Frontier field,so mark
that component's existing implicit destructor noinline and default it explicitly.
No extra work,fields,allocations,virtualdispatch or publicJSAPI; native fields are
released in exactly the same order. No Frontier/Projection object moves are used
by this runtime (owners are unique_ptrs); defaulting a destructor suppresses
implicit move,which is an internal-type risk to audit/build,not ignored.

This targets duplicated native cleanup rather than arbitrary data markers.
Archive audit finds no equivalent outlined Frontier destructor. Final Binaryen
may inline despite the annotation:inspect emitted body/callers before claiming
sharing. Destruction call overhead must be measured,not excluded as irrelevant,
alongside constructors,updates andalloriginalsuites. No SIMD/ILP/MLP speedup is
assumed for allocator cleanup. No candidate accepted or README refresh due yet.

Outlined Frontier destructor artifact:Wasm−454B,minified−711B;rawESM/CJSgzip
−52/−54,butminifiedgzipstill+28/+24. No acceptance. Ownership cleanup is genuinely
part of the changed representation; inspect final sharing and destroy cost if
a final artifact gate passes. Combine that same cleanup boundary with the
previously proved plain-one marker, retaining its compile-time inverse/capacity
assertion. This is the final simple-marker combination,not a public-ID special
case; it preserves exact prehash/probe semantics and existing native storage.

### Admission-key claims: final candidate under evaluation

`admission-claims-dtor-one` combines the existing admission-key representation,
the proved retirement marker and shared Frontier destruction. It is not accepted
yet. The accepted comparison build remains `null-binding`.

All measured artifact sizes decrease: Wasm by 478 bytes, minified ESM/CJS by
759 bytes, and their gzip output by 3/8 bytes. Numeric and binary snapshot
contents remain identical. This changes neither public Actor identifiers nor
the wire format; its data-size benefit is native memory, not document bytes.

The final candidate passes 503 Vitest tests, 152 available compatibility checks
and 211,938 auxiliary assertions. The compatibility command still exits with
the previously known missing local Firefox executable. No test expectations
were changed for this candidate.

Native allocation checks use one live Projection. Across three repetitions,
256 reporting Actors and eight Sessions use 39,464 instead of 68,656 bytes
(−42.5%). After retiring all but one reporter, they use 6,824 instead of 19,624
bytes (−65.2%). A single reporter across 64 Sessions uses 6,160 instead of
7,712 bytes (−20.1%). The 66 membership/Session comparisons never increase
allocation; the 48 ordinary empty, tuple, text and fragmented-owner samples
remain unchanged. These are native allocator measurements, not RSS estimates.

Six balanced public-API comparisons include two independent processes running
the identical accepted build. Hydrating 128 retained Session claims improves
by 17.3%/15.6% against those controls. Destroying a claims-heavy owner improves
by 32.2%/28.1%; empty and ordinary destroy timings have substantial dispersion
and are unresolved. Nine repeated ACK scenarios show no consistent loss above
5% against both controls. These diagnostics do not replace the full-suite guard.

The full guard is running all seven original suites, default three internal
runs, in six balanced parent/control/candidate triplets. Raw inputs, outputs,
artifact tables and native inspection remain under
`temp/encoding_2026_11_29/admission-claims-dtor-one*`. No README benchmark update
is due until the candidate is accepted.

The first complete full-suite triplet contains 763 timing medians and 1,002
space rows. Its serialized sizes are identical, but lifecycle native allocator
totals are 8–16 bytes higher at several checkpoints. This does not contradict
the unchanged isolated owner deltas: those subtract the allocator total before
construction, whereas the lifecycle result includes the measured runtime's
retained shared allocations. The precise source of this small difference is
not established yet. Preserve it in the final comparison rather than reporting
that every memory measurement is unchanged or improved. First-triplet timing
results remain diagnostic only; the other five balanced triplets are running.

Final Wasm inspection: `FrontierTable::observe` contains 84 load and 54 store
instructions, compared with 116/65 before. These are whole-function static
counts, not executed hot-path counts. The new body has no SIMD instructions,
so this is not a SIMD improvement. Precomputing the admission hash
removes the repeated scalar multiplication/xor dependency chain from claim
lookups; contiguous slots replace linked-node accesses. No additional parallel
memory requests or Wasm SIMD gather behavior is claimed. The normalized
Projection destructor body is identical to the accepted build; the shared
Frontier destructor contains nine loads instead of twelve.

The six complete triplets finished successfully: 126 benchmark processes,
763 timing medians, 2,802 internal/checkpoint timing rows and 1,002 space rows.
Against the primary control, 105 timing medians improve by more than 5% and
82 worsen by more than 5%. None exceeds a 5% loss in all six pairs against
both controls. This does **not** establish regression freedom:

- Projection `create.empty` in the four-field tuple comparison is 4.19%/5.24%
  slower, with all six pairs slower against both controls.
- The second internal two-field tuple `create.empty` sample is 20.74%/20.39%
  slower in all six pairs; its paired IQR is 18.08/31.08 percentage points.
- Several other process medians are slower in five of six pairs against both
  controls: 1 KiB array values, 64 KiB string apply, 100-Frame attachment reads
  and sequencing, throughput create, prepend batch receive/apply and random
  batch encoding. The raw report retains every row, including further
  ordinal-only flags and the smaller persistent numeric-load difference.

Serialized sizes remain identical. Lifecycle native allocator totals show
small increases, at most 20 bytes (the largest relative increase is 0.00659%).
Do not silently remove these from the memory comparison.

Decision remains pending. Because flagged rows span all seven domains, run
six further balanced AB/BA pairs of the complete original suite, retaining
the default three internal runs and every existing measurement setting.
This confirmation cohort has one accepted control per candidate, rather than
the first cohort's two independent controls. Keep the cohorts separate before
any pooled analysis; do not describe reused control measurements as independent.
Also repeat the identical public destroy diagnostic in six fresh triplets.
Tags: `admission-claims-dtor-one-confirm` and
`admission-claims-dtor-one-destroy-confirm` under the same evidence directory.

Confirmation finished: 84 further successful benchmark processes. Pooling its
six AB/BA pairs with the original six primary-control pairs gives 12 matched
pairs, without inventing a second independent control for the confirmation.
The pooled comparison has 59 timing medians over 5% faster and 40 over 5%
slower; none is slower in all 12 pairs. However, throughput 10k
`create.sequence` remains 9.80% slower (paired median 7.65%, IQR 8.65 percentage
points), with 11/12 pairs slower. Several ordinal-only flags also remain.
The candidate is not accepted. Do not call these results regression-free.

The repeated destroy diagnostic still shows a substantial claims-heavy gain
(25.4%/19.4% against the two controls in its second cohort). Ordinary destroy
results remain dispersed, including substantial differences between identical
controls; preserve both complete cohorts.

A diagnostic CPU profile reproduces the original 10k insertion fixture and
both original runtime seeds. Its numeric snapshot is exactly
`[1, 0, 0, 0, 258348923, 0, 506215]`: one extended positive Insertion, no ACKs.
The profile keeps 10k owners live per constructor burst and cleans up explicitly
afterward; later diagnostic bursts reuse warmed handles. It does not replace
the original acceptance timings. Most samples are in the JS create/call path;
native allocation, dispatch and identity-table growth are also visible. A
single profile does not establish a causal slowdown in any one helper.

Next refinement, `admission-claims-shared-set`, unifies the generic identity
table's duplicate setters. Its existing-key path only writes the value; a miss
reuses the located empty slot unless growth invalidates it. New entries write
their key once and increment the count directly. This removes source duplication
and redundant existing-key/count work without changing slots, hash placement,
growth thresholds, owner fields or wire data. Generated paired-table set code
had grown from 311 to 343 WAT lines in the preceding candidate; inspect the
new result rather than assuming this explains the constructor loss. Gate all
artifacts, correctness and the original constructor case before another full
guard. The prior candidate and all rejected timings remain frozen.

Shared-set artifact gate passes: Wasm −526 bytes, minified ESM/CJS −827 bytes,
gzip −63/−68 bytes; every measured raw/gzip/Brotli artifact is smaller than the
accepted build. The paired setter is 338 WAT lines (previous candidate 343,
accepted build 311); the one-key setter is 457 rather than 476 baseline lines.
Whole-function store counts include the separate existing-key return path and
must not be interpreted as executed stores per insertion.

Correctness: 503 Vitest tests, 152 available compatibility checks and all
211,938 auxiliary assertions pass; the same missing local Firefox is the only
compatibility failure. All 66 frontier-memory comparisons retain the preceding
savings, and the 48 ordinary-owner samples remain exact.

Target `admission-claims-shared-set-10k`: six balanced triples using the
**original** throughput entry point, default three runs and all 39 operations,
with its existing `--start-strips 10000 --max-strips 10000` options. Labels are
`parent=null-binding`, `prior=admission-claims-dtor-one`, and
`candidate=admission-claims-shared-set`; prior is a different implementation,
not an identical-code control. No warmup, timers, call limits or benchmark
source are changed. This is a targeted diagnosis, not a full-suite guard.

Shared-set 10k target completed: 18 successful processes, 39 process medians
and 117 internal-run rows. Create-sequence medians are 1,680.89 ns accepted,
1,741.085 ns prior and 1,714.44 ns shared-set. That is +2.00% versus accepted
(four of six slower, paired median +3.77%, IQR 22.31 percentage points), and
−1.53% versus prior (two of six slower, paired median −2.63%, IQR 5.73 points).
The prior itself is only 3.58% slower than accepted in this fresh target, so
do not claim that the source edit causally removed the earlier 9.8% loss.
No process median is over 5% slower in every pair against accepted; two
ordinal rows still have all-pair flags, retained in the raw target triage.

Next full guard: `admission-claims-shared-set-full`, six fresh balanced AB/BA
pairs, all seven original suites and default three internal runs. This cohort
has one accepted control per candidate, not an identical-code control triplet.
Verify every row before retention. No optimization has been accepted in this
continuation and root README benchmark regeneration is still pending acceptance.

Shared-set full guard completed: 84 successful processes, all seven original
suites, three internal runs in six AB/BA pairs. All 763 process medians, 2,802
ordinal/checkpoint rows and 1,002 space rows were compared. There are 125 timing
medians over 5% faster and 92 over 5% slower; this aggregate is not acceptance.
The earlier throughput10k constructor flag does not repeat: 1,515.985 ns
baseline and 1,516.785 ns candidate (+0.053%, paired median −0.36%, IQR 7.81
percentage points), three of six slower.

Three other process medians are over 5% slower in all six pairs: text/string
64KiB values.range +8.70% (paired +10.08%, IQR 3.91 points), disabled attachments
100-Frame sequence +18.89% (paired +14.58%, IQR 11.35), and single-range
100-Frame values.attached +10.47% (paired +13.53%, IQR 7.17). Further 5/6 and
ordinal-only flags remain in `admission-claims-shared-set-full-primary-*`.
No acceptance or regression-free claim.

Next bounded confirmation compares two **identical accepted** controls and
shared-set in six balanced triplets: all original text sizes and operations
(`admission-claims-shared-set-text-check`), then the original attachment suite
with `--sizes 100` (`admission-claims-shared-set-attachment-check`). All timers,
warmups, three internal runs, fixtures and compiler settings stay unchanged.
This verifies the three persistent process flags with independent controls,
without rerunning an unrelated full suite or changing benchmark semantics.

Both confirmations completed successfully (36 fresh processes). None of the
three original process flags repeats. Text64KiB values.range is −1.48%/+0.58%
against the two identical controls, with three of six pairs slower against
each. Disabled100 sequence is −14.77%/−20.83%, and single.range100
values.attached is −7.41%/−7.54%. No process or ordinal row is over 5% slower
in every pair against both controls in these confirmations. Preserve primary-
only flags as well: enabled100 attachment reads and ranges100 remove differ
substantially against parent but not consistently against its identical control.

The current full guard's 72 nonidentical space rows are all lifecycle memory
totals, with at most 24 additional native allocator bytes (maximum relative
increase 0.00659%). All non-memory space rows are identical.

Retention is still pending investigation of other domains' ordinal and 5/6
flags. Continue the same two-identical-control comparison across the original
complete lifecycle, throughput, tuple, words and batch suites under
`admission-claims-shared-set-control-check` (six balanced triples, three
internal runs). Then check attachment size6000 through the original --sizes
option under `admission-claims-shared-set-attachment-large-check`. These are
additional investigations of the completed full guard, not new source changes.

Remaining confirmations completed: 108 successful processes (90 across five
complete original suites, 18 attachment-size6000 diagnostics). The combined
confirmation matrix records the source cohort of every domain; attachment100
and6000 subsets are analyzed together only as a diagnostic matrix, never
presented as one default full-suite process. All 763 process medians, 2,802
ordinals and 1,002 space rows remain present. The pooled primary comparison
has 12 actual pairs per row; the second identical-code control has six, not12.

One confirmation process flag remains joint-all6 above5%: ranges6000 apply,
4,420.34→4,660.60ns (+5.44% versus parent, +9.99% versus control; paired medians
+3.47%/+12.07%, IQR4.14/11.36 points). In the preceding default full attachment
suite, the same row was 6.03% faster with only two of six slower; pooled across
both contexts it is +1.96%, eight of twelve slower. The size6000-only diagnostic
starts without the size100 phase, so the contradictory results require the
original complete attachment context before deciding. No accepted change yet.

No pooled process median is over5% slower in all12 or11of12 pairs. One ordinal,
first text/string1024 apply, is slower in all12 primary pairs, but its latest
independent control comparison is −1.61% with only3/6 slower. Other ordinal and
5/6 flags remain disclosed in the complete/pooled JSON tables. Do not equate
an empty all12 list with an absolute zero-regression guarantee.

Inspecting the fixture confirms range6000 apply authors one positive insertion,
not an ACK; changing the admission-key hash would not address its operation.
The first two internal admission keys already occupy distinct buckets at
capacities2 and4. No new hash experiment was implemented.

Final bounded context check: six balanced true-control triples of the entire
original attachment suite, both default sizes and all operations, three runs,
under `admission-claims-shared-set-attachment-full-check`. Preserve both the
subset diagnostic and the complete-context result.

The original complete attachment-context check finished (18 processes). No
process or ordinal row is joint-all6 above5% against both identical controls.
Ranges6000 apply is −2.75% versus parent and +9.16% versus control, with3/6
and4/6 slower and paired IQR27.85/31.83 percentage points. The subset's all6
flag does not reproduce in the original context. Other primary-only flags
remain in its full raw triage, rather than being discarded.

Final complete-domain confirmation descriptors use the complete attachment
suite instead of merged attachment subsets. Each domain comes from original
default-size three-run suites; the matrix combines independently executed
domain cohorts with explicit provenance, not one synthetic benchmark process.
It has no joint-all6 process loss above3% or5%. Across the original full guard
and confirmation, no pooled process median is over5% slower in all12 or11/12
pairs. Phase-only findings remain disclosed: throughput run2/5000 apply.remove
and create.sequence are +14.16%/+16.26% against parent and +12.84%/+19.99%
against control in the confirmation. Their pooled rows do not have all12 or
11/12 losses; this still needs the original5k operation set as a bounded check.

Run `admission-claims-shared-set-5k-check`: six balanced identical-control
triples, original throughput CLI --start-strips5000 --max-strips5000,
all39 operations, unchanged three runs/warmup/timers/call bounds. No source
changes or claimed runtime fix between the guard and this diagnostic.

### Retained: admission-key claim storage with one shared setter

The final5k diagnostic completed (18 processes). Neither targeted ordinal loss
repeats: run2 apply.remove is −6.81%/−5.87% against the two controls, with3/6
and2/6 slower; run2 create.sequence is −14.29%/−7.54%, with1/6 slower against
each. No process or ordinal row is joint-all6 above5% against both controls.
Keep the uncertain macro result too: apply.remove's process median is
+11.75%/+11.53%, with5/6 and3/6 slower; paired IQR14.73/54.41 points. This is
not an exact-zero-difference guarantee and is not removed from the evidence.

Retain `admission-claims-shared-set`: correctness and convergence pass, the
native-memory benefit is reproducible, every measured bundle form shrinks,
and the apparent persistent benchmark losses do not reproduce in independent
identical-control/context checks. The completed original full guard covers
every operation/size and mode; separate confirmation cohorts preserve every
flag and input rather than selecting favorable runs. The decision does not
claim that every individual timing sample improves.

Measured benefits and limits:

- One reporting Actor across64 Sessions: 7,712→6,160 native bytes (−20.1%).
- 256 reporters across8 Sessions: 68,656→39,464 native bytes (−42.5%).
- After retiring all but one reporter: 19,624→6,824 bytes (−65.2%). Dense
  peak/retirement grids were measured on the preceding same-layout candidate;
  the shared-set refinement repeats66 membership/Session comparisons and48
  ordinary-owner checks, retaining the exact layout and allocation policy.
- Empty, fixed-tuple, ordinary text and fragmented isolated owner deltas are
  unchanged. Lifecycle allocator totals can be up to24 bytes higher; no claim
  that every memory total decreases. No RSS or JS-heap saving is inferred.
- Public numeric/binary data and all measured serialized sizes are unchanged.
- Wasm131,311→130,785 bytes. Minified ESM/CJS shrink827 bytes, their gzip
  shrink63/68 bytes. All measured raw/glue/gzip/Brotli forms shrink.
- No API, dependencies, compiler options, validation policy or wire-format
  changes; no new native owner field. The shared setter removes duplicate
  internal paths and avoids rewriting keys/counts on existing entries.

Validation:503 Vitest,152 available compatibility checks and211,938 auxiliary
assertions. Local Firefox executable remains unavailable. Source/frozen input
verification passes; final Wasm inspection and all raw comparisons are retained.

Acceptance immediately starts the six official npm benchmark commands, covering
all seven suites with default three runs and automatic root README updates.
Tag `admission-claims-shared-set-official-*`; verify fresh timestamps and that
only the six generated benchmark blocks change. No subsequent source experiment
or commit/push before this required checkpoint finishes.

Official checkpoint completed2026-12-05T20:17:29.190Z: all seven reports have
fresh timestamps and default three runs. A strict comparison confirms that
only the six generated root README benchmark blocks changed during this step.
The lifecycle and throughput share one README block; throughput's standalone
report timestamp is separately verified by the checkpoint script.

Rechecked the final retained shared-set build's dense memory case in three
fresh pairs after the official checkpoint: all three reproduce exactly
68,656→39,464 native bytes before retirement and19,624→6,824 after retiring
all but one reporter. These final-build figures are now directly measured,
not inferred from the preceding same-layout candidate. The complete raw
official results, strict verification and final memory JSON files are retained.

### Experiment: single-key Tuple maps

The accepted shared-set official checkpoint is the fresh complete baseline.
Its frozen seeded full-suite/confirmation reports remain available as well.
Audit of every page_index/binding_index get/set in Tuple/class.cpp confirms
that the start key is always zero. Replace only those two ContainmentTable
member types with the existing WordTable: 8-byte rather than12-byte slots,
same12-byte table header, hash(session,0), capacity thresholds and values.
Canonical containment retains both coordinate lanes. No new fields, algorithm,
branch, lookup layer, page size, Version/Binding layout or public format.

Expected effect: eliminate the unused start comparison/store and one word per
slot. Fixed tuples can benefit when a local array/batch shares a Footage binding;
dynamic pages also benefit. Empty maps need not improve. Generated code may
change inlining/non-local behavior, so artifact/native inspection, tests and
the complete original suite still decide retention.

Targeted native baseline `tuple-one-key-before`: three repetitions of each
fixture with cold and64-owner warmup histories, one live Projection per fresh
runtime. Warmed bytes: fixed4 array insert640, fixed4 batch640, fixed4 after
partial removal920, dynamic4 array insert2688, one sparse high page2448, four
sparse pages8872. Checks and binary snapshot hashing occur after live sampling;
no RSS/JS-heap estimate is inferred. The one-line source change is unaccepted.

Both-map artifact probe is rejected: Wasm−39 bytes and minified ESM/CJS−129,
but minified gzip+19/+21 bytes (other gzip forms also grow). A bounded native
memory comparison still establishes the target: all36 comparisons preserve
values and exact binary snapshot hashes, with deltas0..−32 bytes, reproduced
in three runs. Warmed fixed4 insert640→632, partial removal920→904,
dynamic4 2688→2672, sparse high page2448→2440, four sparse pages8872→8840.
Warmed batch640→640 shows allocator rounding can absorb the smaller slots;
do not claim a saving in every fixture. No timing or full-suite win is claimed.

Separate the two independent member conversions at the artifact gate, starting
with binding_index only (`tuple-binding-one-key`). page_index retains its
original paired type in this probe. This isolates code-size effects of two
different callers without introducing another representation or hash. Restore
the exact accepted Tuple header if neither minimal conversion passes the gate.

Binding-only probe also fails the no-growth gate: Wasm−16 bytes, minified
ESM/CJS−40, but minified gzip+7/+8 bytes and some Brotli forms grow. It is not
retained and no performance improvement is claimed. Probe page_index only
(`tuple-page-one-key`); binding_index returns to its accepted paired type.

Page-only also fails: Wasm−23 bytes, minified ESM/CJS−89 bytes, but minified
gzip+28/+32 bytes. Reject all three member-type probes at the artifact gate;
no timing/full-suite improvement is claimed for any. Restore only the exact
accepted Tuple header, touch its timestamp and rebuild before another source
experiment. The accepted admission-claim memory optimization remains intact.
Also reviewed the December2 page32/64/128 trials and December3 page256-emplace
full guard: those mechanisms already have rejected evidence. Do not retry
unchanged page geometry or in-place construction merely because they look
promising again.

## Imported Session presence slots (unaccepted experiment)

Accepted checkpoint admission-claims-shared-set is the complete default ALL7
baseline; its official run finished2026-12-05T20:17:29.190Z. The restored
Tuple header rebuilt to exact raw-glue SHA256
2f90b1ec80c7927489fe16339810ec03f4a4de91925c26a7c1e230a9a211dbbf.
No rejected Tuple map conversion is carried into this experiment.

bindings.cpp uses a module-shared WordTable only to register imported Session
IDs and test whether a generated Session is already imported. Its mapped1
word contains no additional information. Test a SelfMapped IdentityTable mode:
nonzero value is both identifier and presence, giving4-byte slots instead of8.
Use exactly the existing hash, growth and probing. Skip virtual-root0 at this
registry only; next_session already rejects0. Do not exclude any nonzero uint32
identifier or change canonical history, snapshots, Footage or random generation.
Existing table modes retain their layouts and compile-time paths.

Target baseline session-presence-before has3 repetitions of linear/scattered/
xorshift-derived imported Sessions at1,6,24,128,1024,8192 entries, fresh runtime
per fixture. After owner destruction, actual native retained totals at8192
are327712 bytes; this includes module buffers, not solely the registry. Values,
both snapshot forms and future generated Sessions are checked after sampling.
The candidate must preserve exact checks and show meaningful memory savings,
then pass artifacts, generated-code review and full-suite/correctness guards.

SIMD is unlikely to benefit short dependent open-addressed probe chains;
removing the separate key load/store can shorten scalar dependencies and halve
registry slot traffic. Rehash scans are contiguous but scattered destination
probes remain dependent. No new SIMD/ILP/MLP gain is claimed without final Wasm.
No external benchmark is run or modified; no competitor rank is inferred.

Presence-slot result: reject at the artifact gate, before claiming a timing or
full-suite win. All54 paired fixtures preserve values, numeric/binary snapshot
hashes and the eight subsequent generated Session IDs. Savings reproduce
exactly across all3 repetitions and all3 identifier distributions:1 entry−8B,
6−32B,24−128B,128−1024B,1024−8192B,8192−65536B. At8192 entries live native
total1094096→1028560B and retained total327712→262176B; the latter includes
shared scratch buffers and registry, not an isolated owner or JS/RSS estimate.

But the third specialization emits another437-line scalar setter (10 loads,
6 stores) including growth/rehash; runtime_create loses4 loads and dispatch4,
while registration gains18 lines for zero filtering. Artifact deltas: Wasm
+549B, minified ESM/CJS+701B, minified gzip+244/+245B, Brotli+202/+174B.
No SIMD emitted in the new setter; dependent probes remain scalar with no
new independent memory stream. These measured gains do not meet the current
no-bundle-growth objective. Restore exact backed-up accepted table/bindings,
touch both and rebuild; retain all raw evidence. No public format, benchmark,
compiler flag or dependency was changed. No timing/competitor improvement is
claimed, and no new accepted checkpoint or README regeneration is needed.

## Shared coordinate hash for pending parents (unaccepted experiment)

Exact accepted source/glue restored after presence-only probe. The only
remaining native unordered_map is PendingTable's64-bit canonical parent map.
Its default std::hash<uint64_t> on wasm32 does not reuse the existing scalar
coordinate hash. Reuse ContainmentTable::hash(session,start) with an explicit
small hasher; retain the exact64-bit identity, equality, lazy map ownership,
growth policy, waiter order, release and lifecycle. Make the already existing
hash public inside this private component; do not duplicate its algorithm.

Hypothesis: eliminate the default64-bit hashing implementation and duplicate
work/code, preserve memory and improve out-of-order apply. No new storage or
wire layout. Hash distribution can affect chain lengths, so correctness and
matched timing/memory must decide; ordinary in-order code still requires the
complete regression guard. No new SIMD/MLP is claimed for a dependent hash
probe; scalar32-bit arithmetic can remove64-bit dependency work only if final
linked Wasm confirms it.

Target baseline pending-coordinate-hash-before:6 fresh-module repetitions per
fixture,1/16/128/1024 missing parents across distinct Sessions or distinct starts
in one Session. Native pending memory sampled before validation; canonical
children arrive before parents, then values and binary snapshot are checked.
Each timing sample averages16 public child+parent apply pairs after3warmups;
no constructor/destroy time is included in the targeted apply interval.
All original default ALL7 accepted baseline evidence remains available.

Coordinate-hash correctness gate passes503 Vitest tests,152 available
compatibility checks, and211938 differential/future-anchor/directory/ACK
assertions. The only compatibility failure is unchanged local Firefox launch.
The existing shuffled pending-parent test now also includes two distinct
Session/start keys with equal placement hash, without weakening expectations.
All48 ordinary cold/warm native owner observations and all48 targeted pending
memory comparisons are unchanged. Public values and binary snapshot hashes
match exactly.

Artifacts all shrink: Wasm−139B, glue−148B, minified ESM/CJS−161B,
minified gzip−98/−96B, minified Brotli−10/−139B. Final linked PendingTable::take
756→693 WAT lines,36→35 loads,20→17 stores, no vector instructions. Ordinary
Projection::apply, runtime_dispatch and batch-end instruction counts remain
unchanged (symbol targets/addresses differ). No new SIMD/MLP is claimed.

The initial16-iteration target timing was too noisy (paired IQR up to400pp);
preserve it without claiming a speedup. Replace it in BOTH builds with at
least32warmups and64pairs, scaling up for small counts. Six new matched pairs
and then six balanced identical-control triples still show mixed low-single-
digit changes and order/GC variation. Distinct1024parents +2.11% initially,
controlled +1.75/+2.20%, only4/5of6 slower, IQR7.39/11.50pp; starts16 flips
−1.41% to+7.00/+8.50%,4/6and6/6 slower in the control cohort. Do not call
these neutral or accepted. Bundle removal is demonstrated, timing is not.
Start complete default-three-run ALL7 six-order parent/control/candidate
comparison and investigate every apparent regression before any retention.

Coordinate-hash FINAL DECISION (completed December6): REJECT. All six full
balanced triples completed successfully, default3runs,763process medians,
2802ordinal/checkpoint timings and1002space rows. ALL1002space rows are exact
in every paired run; no memory/doc/update saving is delivered by this probe.
Versus parent144process medians improve>5%,72worsen>5%, but those counts alone
do not justify retention. No process row loses>3% in ALL6 versus BOTH controls;
nonetheless four joint5/6process flags remain: single.range100 attached-text
values+38.54/+37.35%,10k randominsert+5.59/+11.19%,10k same-indexinsert
+6.93/+8.04%,10k length+7.71/+9.99%. Length is secondary, not the decision.
Ordinal0/10k same-indexinsert is+16.16/+12.75%, ALL6 slower against BOTH
controls. Preserve all phase flags/raw pairs, including the noisy fifth round.
No claim that unchanged hot bodies prove neutral timing or that these losses
are harmless noise. The96–98B gzip saving with no measured memory benefit or
established target speedup does not justify further acceptance work here.

Exact frozen input comparison confirms only the two stated C++ headers and
raw Wasm differ; TypeScript and benchmarks are unchanged. Restore the exact
accepted table/PendingTable headers after verifying no concurrent root edits,
touch mtimes and rebuild/test. Retain the strengthened public parent-coordinate
test (all128 original cases plus two colliding keys, no weakened assertion).
The accepted admission-claims-shared-set optimization/official README remains
the checkpoint; no new optimization is accepted, so no benchmark README update
is claimed. No commit/push or external benchmark is performed.
Evidence: pending-coordinate-hash-full-{primary,control,identical} complete
comparison/triage JSON and logs, full-joint-triage.json, decision.json, all126
child reports/logs, input-diff.json, target/stable/controlled reports and native/
artifact/memory/correctness files under temp/encoding_2026_11_29.
