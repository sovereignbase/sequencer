# Flat temporary snapshot frontiers

Parent: accepted `in-place-snapshot`. Public API, wire formats, compiler and
benchmark code remain unchanged. The latest parent baseline contains six fresh
complete runs of all seven suites in `bulk-membership-full-*`. Both membership
reservation variants are restored completely before this attempt.

Constructor profiles attribute temporary outer ACK-vector growth 8.15%/4.11%
of constructor samples for actual 4/15 registered members. Parser allocation
also appears in these ancestries; the percentages overlap and are not additive.
The binary and numeric snapshot readers currently construct a vector of vectors,
allocating one inner word array for each Actor before hydration observes it.
These temporary arrays are then destroyed. This storage is not Projection state.

Hypothesis: retain the same ordered ACK words in one temporary word vector,
prefixing each report with its already parsed word count. Hydrate and merge
visit those spans through the existing `FrontierTable::observe`. Tuple hydration
must repeat the same ordered observation after reconstructing retained versions.
Keep every count/bounds/dictionary check, lower report, zero-overlap admission,
retirement rule and merge ordering. Do not retain the rejected membership
reservation or add fields to Projection/FrontierTable.

This removes per-Actor inner allocations and their indirect traversal, copies
and destruction. Binary parsing reserves its known minimum two output words
per Actor after checking the corresponding minimum input bound. Plain and
packed numeric parsing retain the existing checks and decoding order. The flat
layout is private native temporary storage, not a new serialization format.

Expected SIMD/ILP/MLP effects: eliminate scattered inner allocations and follow
contiguous report spans. Variable-length binary decoding remains dependent;
do not claim a new vector decoder or independent walkers. Inspect final linked
Wasm for actual bulk copies, loads/stores and code size before timing decisions.
Measure focused 0/4/15 and exact 1/5/16 memberships, original numeric/binary words
workloads, one-owner memory and complete seven-suite guards. Preserve all 503
tests, typecheck, differential, long-history and ACK edge checks.

## First implementation

All 503 tests (100% TypeScript coverage), typecheck, 22,029 differential,
108,900 long-history and 2,637 ACK edge assertions pass. The native alias for
the now-unused separate ACK-vector type is removed. No JavaScript, public
signature, serialized word or per-owner field changes.

Linked Wasm removes the nested word-vector growth/destruction symbols and their
pair destructor. The combined snapshot reader shrinks 4,796 → 4,116 WAT lines,
static loads 185 → 170 and stores 264 → 238. Validation loses three static
loads and one store; dispatcher loads 520 → 513, stores unchanged at 407.
The compiler also shares a word-vector insert helper with the unchanged
SnapshotWords writer: its append body shrinks 1,949 → 1,795 lines, while a
742-line insert helper is outlined. This non-local code-generation effect is
retained for the full guard, not assumed harmless.

Raw Wasm 132,807 → 132,154 B (−653). Minified ESM 189,386 → 188,449 B and
CommonJS 192,370 → 191,433 B (−937 each). Gzip 65,571 → 64,895 B and
65,924 → 65,248 B (−676 each); Brotli 54,588 → 54,059 B (−529) and
54,898 → 54,358 B (−540). Final production disassembly, symbol tables and
artifact sizes are retained as `flat-snapshot-frontiers.*`, `flat-frontiers-native`
and `flat-frontiers-sizes` under `temp/encoding_2026_11_29`.

Six fresh focused triples, 50,000 public constructor calls per process/fixture:
actual four/fifteen-member snapshots improve 13.17%/20.21% against parent and
15.61%/19.19% against identical-code control, every pair faster. Paired medians
−11.21%/−15.90% and −13.62%/−19.25%; paired IQRs 6.71/4.54 and 8.09/6.52 pp.
Zero-member results are mixed (+8.01% independent parent medians but +0.01%
paired, three slower; control −0.56%, three slower). Exactly 1/5/16 registered
members change −9.23%/−13.38%/−17.86% against parent and
−4.32%/−17.53%/−17.12% against control. Five/sixteen-member parent pairs all
improve; the one-member case remains mixed. Snapshot membership is asserted
before timing; original labels 1/5/16 in the first fixture mean 0/4/15 members.

The original six-triple words suite has no over-5% all-six slower flag against
either control. Its constructor results are mixed, including concurrent numeric
+6.85%/+3.49% and binary +7.02%/+4.65%, while append loads improve. These
unresolved medians remain in the full reports; targeted Actor gains are not a
universal decoding claim.

One-owner diagnostics isolate each membership fixture in a fresh runtime, with
no warmup and 64 constructor warmups. Native allocator deltas are equal or up
to 8 B lower except the exact-sixteen-member warmed fixture, 712 → 720 B.
After-query/destroy allocator baselines also vary by 8 B. The source adds no
owner fields or table-capacity changes, but these allocator observations are
retained rather than called universal memory savings. Metadata hashes match
for every pair. Raw before/live/after reports are `flat-frontiers-owner-*`.
Next collect six complete original seven-suite triples before any acceptance.

## First complete guard: not accepted

Six complete triples finish: 1,133 rows, including 799 timings and 334 space
measurements, with no measured space increase. Against parent, 160 timing
medians improve over 5% and 126 slow; against identical-code control, 127 improve
and 147 slow. Lifecycle export is −6.21%/−1.63%, construction −1.52%/+0.35%,
and apply −4.49%/+0.98%. Mixed and one-control flags remain in the full JSON.

Projection/4/sequence is slower in all six pairs against both controls:
+39.72%/+38.67%, paired +39.72%/+36.37%, IQR 12.50/15.62 pp. Other small
numeric sequence cases also slow against one control. This coherent regression
prevents acceptance despite the constructor and artifact-size benefits.

Final-code call inspection identifies the shared STL specialization: the new
plain snapshot reader uses wrapped const iterators, as does the writer's
fixed six-word `std::array`. The writer now calls the new generic
`__insert_with_size<__wrap_iter<const Word*>>` instead of keeping that copy
inline. The original raw-const-pointer insert helper already exists separately.
Next isolated refinement passes `input.data() + offset` pointers in the reader;
its bounds, copied words and cursor movement remain identical. Inspect whether
the final linker restores the original writer body before measuring the
refinement. No hand-coded scalar copy loop or serialization change is proposed.

A separate six-triple public-constructor guard retains one long report while
a second registered Actor leaves its claims incomplete. Report sizes 0/1/16/128
Session pairs keep exact snapshot hashes and projected content after hydration.
Parent differences −10.60%/+6.29%/−7.99%/−4.18%, control
−11.18%/+3.70%/+0.78%/−2.14%; paired directions remain mixed. No all-six
over-5% slower report-size case appears. All inputs are generated through the
public API; these diagnostic cases do not replace the original full guard.

## Raw-pointer refinement

`flat-frontiers-raw` changes only the reader's plain-word insert endpoints from
wrapped span iterators to raw `input.data()` pointers. This reuses the already
existing raw-pointer STL specialization and removes the additional wrapped
specialization. The original SnapshotWords append body is now identical in the
normalized linked-Wasm comparison with the accepted parent, including its
fixed-width copy and vector operations. The shared raw-pointer helper changes
733 → 742 WAT lines; the reader's 170 loads/238 stores remain unchanged.
No scalar-copy fallback, additional pass, field or wire change is introduced.

All 503 tests/100% TypeScript coverage, typecheck, 22,029 differential,
108,900 long-history and 2,637 ACK edge assertions pass again. Raw Wasm
131,485 B (−1,322 against parent), minified ESM/CJS 187,632/190,616 B
(−1,754 each), gzip 64,848/65,201 B (−723 each), Brotli 54,077/54,378 B
(−511/−520). The raw-iterator artifacts and final code comparison are retained
separately. Next compare all original tuple cases against parent and the first
flat version, and repeat both membership fixtures before the full guard.

Six fresh triples of all original tuple cases cover 88 timings: no over-5%
all-six slower row against the accepted parent. Projection/4/sequence changes
+1.37% (paired +0.07%, IQR 6.77 pp, three slower pairs), versus −12.50%
against the first flat version (paired −14.00%, all six faster). Other numeric
sequence rows are mixed near parent performance; tuple/8/sequence remains an
apparent +5.40% with five slower pairs and stays in the full guard.

Repeated focused constructors preserve the benefit: actual 4/15 registered
members −11.13%/−12.71%, all six pairs faster against parent; exact 5/16
members −15.79%/−15.75%, five pairs faster each. Zero-member results remain
mixed. The first flat version remains a diagnostic comparison, not an accepted
baseline. Next collect six complete original seven-suite triples against the
accepted parent and an identical-code control.

## Raw-pointer complete guard

Six complete triples finish with 1,133 rows and no measured space increase.
Parent comparison: 114/799 timing medians improve over 5%, 146 slow; control
comparison: 142 improve, 127 slow. Lifecycle construction is −2.98%/+0.37%,
export −7.30%/+0.04%, apply −3.17%/+0.24%. These are mixed results, including
substantial differences between identical-code controls; no all-row speedup is
claimed. The earlier coherent numeric sequence regression is absent.

One row exceeds 5% with every pair slower against both controls:
individual random-character batch apply +5.38%/+6.99%, paired +5.65%/+8.59%,
IQR 3.46/14.55 percentage points. Twelve near-consistent rows remain in the
complete control-triage JSON, including 10,000 head-insert +19.86%/+19.19%,
selected tuple/8 operations, and enabled-100 attached-text reads. A favourable
constructor result does not resolve these flags.

Next use fresh controls and the unmodified original CLI: default-three-run
batch, all original throughput methods at the five implicated sizes, original
default-three-run tuple at 2/8/100, and default-three-run attachments at 100.
The changed process-run count is a separate cohort, never pooled with single-run
full-suite observations. No acceptance before reviewing these distributions.

## Fresh scoped guards

Default-three-run batch covers 100 process-median rows with no all-six over-5%
flag against either control. The original random-character apply row changes
−1.26%/+1.21%, mixed three/four slower pairs. All 300 per-run-position rows are
retained separately: its first-run medians are still +8.26%/+6.40%, but only
four slower pairs against each control. Do not hide this behind run aggregation.
A further six-triple repeat of the exact original one-run batch command gives
+0.66%/+1.36%, paired −3.37%/+0.57%, two/three slower pairs. No all-six flag
against the parent; the control has one different codec flag. The original
coherent batch-apply flag therefore fails to repeat under its original command.

The five-size original throughput check covers 195 methods. No all-six
over-5% parent flag remains. The previous 10,000 head-insert case changes
−4.85%/+2.39%, one/three slower pairs. However duplicate-apply at 10,000 still
has +5.56%/+13.08% medians and five slower pairs against both controls; retain
that uncertainty. Its six raw candidate observations include a 5,604.68 ns
outlier, versus 947.15–1,278.44 ns in its other five observations.

Default-three-run tuple at 2/8/100 covers 66 process-median cases and 198
separate run-position cases. No all-six over-5% flag against parent, and no
run-position flag against either control. The previously implicated tuple/8
batch/replace/duplicate medians are +0.17%/−1.00%/−0.29% against parent,
mixed three slower pairs each. Some control-only process-median flags remain
and are preserved; they are not reported as universal wins.

Default-three-run attachments at 100 covers 44 process-median cases. The earlier
attached-text read changes −3.93%/−7.08%, mixed three/two slower pairs. No
all-six parent process-median flag; one different control-only empty-creation
flag. Per-run-position flags are also retained, with none shared by both
controls. These different cohorts are not pooled.

The original alternating order puts the identical-code control in the middle
on every triple. Parent/candidate first/last order is balanced, but the control
position is not. Next repeat the complete original throughput suite with all
six build-order permutations: every build is first/middle/last exactly twice.
Keep the original CLI, seven sizes, seeds, warmup, sample duration and code.
Treat this as a separate balanced-order cohort, retaining previous raw results.
Review duplicate-apply and all other rows before acceptance.

## Accepted: flat-frontiers-raw

The six-permutation original throughput cohort covers all 273 rows. Duplicate
apply at 10,000 changes −5.08%/−4.28% against parent/control, paired
−1.29%/+1.12%, two/three slower pairs. Head-insert at 10,000 changes
−1.41%/−11.04%, two slower pairs each. Neither original suspicion repeats.

This cohort has no shared over-5% all-six flag. New one-control flags remain:
10,000 random removal +12.00% against parent, 25,000 retirement +6.07%,
25,000 head-read +10.83%, and 25,000 construction +13.82% against control.
They do not repeat in the previous complete original cohort, where their
corresponding medians are mixed or faster. No row is an all-six over-5% loss
against the same control in both cohorts; none is a five-of-six loss against
both controls in both cohorts. All 273 paired cohort records are retained in
`raw-frontiers-throughput-cohorts.json`, including dispersion and contradictory
observations. The differently ordered cohorts are not pooled into one timing.

Retain the flat temporary frontiers and raw-pointer refinement: correctness and
exact formats pass, constructor gains repeat, nested allocations/destructors
and generated code are removed, and the complete/focused guards do not establish
a newly reproducible loss after controls. Neither all timing medians nor every
allocator diagnostic improves. In particular retain the earlier +8 B isolated
allocator observation; no owner fields or capacity policy have been added.
This is a qualified acceptance, not a universal zero-regression or competitive
ranking claim. External implementations have not been rebenchmarked.

Immediately after acceptance, all seven official suites run with their default
three runs through the existing npm commands. Verification completes at
2026-12-01T14:57:55.930Z: all seven JSON reports are fresh, six root README
benchmark blocks contain matching timestamps (throughput shares Projection's
lifecycle timestamp), and manual content outside the generated blocks is
unchanged. Evidence: `accepted-flat-frontiers-official-verification.json`,
the completion marker, README-before snapshot and six complete npm logs under
`temp/encoding_2026_11_29`. The next optimization starts only after this check.
