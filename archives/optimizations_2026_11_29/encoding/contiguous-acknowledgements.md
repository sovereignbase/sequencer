# Contiguous acknowledgement reports

Status: evaluation; not accepted. Baseline: `bounded-text-cold`.

Each removal Session currently owns an unordered map from Actor to reported
frontier. It allocates a bucket array plus one node per report. The live
Projection and its admission/session ordering are separate from that map.
A fresh public-API diagnostic hydrates one Projection with eight removal Sessions
and incomplete membership, preventing those reports from being compacted away.
Baseline native allocation is 920 B for one reporting Actor, 2,688 B for eight
and 17,536 B for 64. Fresh five-run controls cover 1, 2, 8, 64 and 256 reporting
Actors. A separately sampled apply loop identifies `FrontierTable::observe`
as about 10% of sampled API self time; profiler setup is excluded from that share.
Diagnostic timing is not a substitute for the original benchmark guard.

Hypothesis: store each Session's reports in a sorted vector of Actor/frontier
pairs. Standard lower_bound replaces hash lookup; updating an existing report
writes its value directly, and first admission inserts one pair. This removes
bucket and node allocations and makes consensus iteration contiguous. Session
records shrink as well. A small exact find method serves the existing export
lookups. Retirement erases its pair and releases excess capacity after substantial
shrinkage, so old peak membership does not leave a large retained report array.

Actor admission and Session admission order remain unchanged. Export continues
to iterate those existing lists. Lower later frontiers, full uint32 values,
Actor/Session overlap with zero, retirement, and complete equal membership are
preserved. Missing reports remain distinct from zero. No wire, Footage,
attachment, canonical-coordinate, public API or owner field is added.

Contiguous scans may enable existing compiler SIMD/ILP; no new vectorization or
MLP claim is made without final linked code. Binary search remains a dependent
scalar lookup. Large Actor counts may make updates or retirement slower; measure
1–256 Actors and original editing/encoding workloads, including retirement.
The earlier `ack-observation.md` only skipped repeated lookups and is a separate
rejected experiment, not evidence for this representation change.

Fresh complete baseline: `mask-tagged-full-bounded-text-cold-*`; fresh targeted
controls: `ack-claims-before-*`. All table experiments and tuple annotations are
fully reverted. Require exact public differential checks, existing tests, actual
allocation/size measurements and the complete seven-suite paired guard before
acceptance. External benchmarks and adapters remain unchanged.

## First measured representation

`contiguous-acks` passes 503 tests, typecheck, 22,029 public differential assertions
and 108,900 long-history assertions. Linked `FrontierTable::observe` decreases
from 2,253 to 1,756 WAT lines and 116 to 88 static loads. Its six old vector
operations disappear with map initialization; no new SIMD gain is claimed.
Raw Wasm decreases 521 B, minified ESM/CommonJS 841 B each, gzip 3 B each.

Five fresh pairs of the one-Projection ACK fixture, with eight retained Sessions
and one additional unreported Actor, measure native allocation decreases:

| Reporting Actors | Baseline B | Vector B | Difference |
| ---------------- | ---------: | -------: | ---------: |
| 1                |        920 |      664 |    −27.83% |
| 2                |      1,120 |      752 |    −32.86% |
| 8                |      2,688 |    1,256 |    −53.27% |
| 64               |     17,536 |    6,200 |    −64.64% |
| 256              |     68,688 |   23,088 |    −66.39% |

After retiring all reporting Actors except one, measured native allocation is
19.83–65.58% lower across 2–256 initial Actors. These are native allocations for
the stated ACK-bearing fixtures, not a general document, JS-heap or RSS claim.
All native-byte IQRs are zero. Raw reports retain the warmed runtime-buffer scope.

Isolated ACK timing is mixed: medians −3.32%, +4.88%, +10.71%, +1.96%, +9.69%
for 1/2/8/64/256 Actors. Signs and dispersion overlap; the eight-Actor case is
slower in four of five pairs. These diagnostics are not an acceptance result.

## Admission-ordinal follow-up

`ordinal-acks` retains the same report storage and memory savings, using existing
Actor admission ordinals as internal keys. Membership values retain those indices;
the existing observed-Actor cache stores its index. Dense report prefixes use a
checked direct index, while sparse reports use binary search. No field is added;
the original Actor IDs and export admission order remain unchanged. Retirement
and reuse after all Actors retire retain their existing meaning.

All previous checks pass, plus 2,637 exact public-API comparisons for full uint32
IDs/frontiers, overlap zero, lower later reports, sparse and dense keys, complete
retirement, reused admission storage and ignored retired reports. The dedicated
fixture's silent Actor literal was corrected before the final edge-check evidence
was recorded. Production benchmarks are unchanged.

Five fresh triple-control ACK pairs show medians against the accepted build of
−1.08%, +3.54%, +1.41%, +5.00%, +2.02% for the same Actor counts. The 64-Actor
case is slower in all five pairs (paired +6.20%, IQR 9.71 points); it remains an
unresolved flag. Raw Wasm is 180 B lower and minified ESM/CommonJS 381 B lower,
while gzip grows 260/257 B and Brotli 130/101 B. No acceptance or universally
faster lookup is claimed. Both variants require the complete original-suite
comparison and resolution of reproducible losses before retaining either.

## Complete comparison and additional controls

Five matched runs of all seven original suites finished for the accepted build
and both candidates (`acknowledgement-full-*`). Each comparison contains 1,133
rows, including 799 timing rows. The Actor-keyed vector has 164 timing medians
over 5% faster and 117 over 5% slower; the ordinal variant has 125 faster and
165 slower. Neither is accepted. The ordinal variant has 18 rows over 5% slower
with the same direction in every pair, including binary concurrent decoding
(+22.12%) and the scale-down 5,000-Strip values checkpoint (+26.36%). These
require follow-up rather than an assumption that unrelated code cannot change.

Ten matched ACK pairs reduce the ordinal variant's isolated median differences
to +0.11%, +2.21%, −0.03%, +1.75% and −0.39% for 1/2/8/64/256 Actors. The
64-Actor case is slower in six of ten pairs, with paired median +0.83% and IQR
9.19 percentage points; its initial five-pair flag does not persist. The plain
vector still has +5.43%/+7.28% medians for 64/256 Actors, slower in seven/nine
pairs. The raw controls and all original results are retained.

Matched lifecycle inputs have identical Frame counts and retained JS-byte
estimates. Both candidates nevertheless allocate 8–24 additional native bytes
at recreated checkpoints. Direct Wasm `sizeof` checks show both the accepted
and ordinal build have a 192-byte Projection and 60-byte FrontierTable. The
allocation difference's cause is unresolved; equal object sizes do not prove
equal allocator behavior.

The next isolated refinement, `ordinal-no-flag`, removes the redundant observed
boolean and uses the existing index's invalid sentinel instead. It adds no
storage or serialized state. Object size, actual allocations, linked code,
correctness and matched full-suite performance must be measured before keeping
it. No benchmark or public API changes accompany these experiments.

The sentinel refinement passes 503 tests, typecheck, 22,029 public differential
assertions, 108,900 long-history assertions and 2,637 acknowledgement edge
comparisons. Direct Wasm sizes decrease from 192 to 188 B per Projection and
60 to 56 B per FrontierTable. The linked observation routine loses one static
load, one store and six WAT lines versus the preceding ordinal variant;
existing insert-loop SIMD counts remain unchanged. No new SIMD or independent
memory stream is claimed. Raw Wasm is 132,555 B (−193 B against the accepted
build); minified ESM is 188,779 B (−388 B), gzip 65,753 B (+253 B), Brotli
54,636 B (+136 B). CommonJS is 191,763 B (−388 B), gzip 66,099 B (+250 B),
Brotli 54,915 B (+82 B). Allocation and full-suite comparisons are pending;
these object-size and code-generation results are not an acceptance decision.

Five fresh isolated-owner pairs confirm approximately 8 B less native allocation
for empty, one-root, 32-root, 64-root and attachment-enabled fixtures. Native-byte
IQR is zero; JS-heap deltas are below 0.2 B per owner and RSS is mixed. This does
not establish an 8 B reduction for every allocator state: the ACK fixture with
one reporting Actor uses 672 B, versus 664 B in the preceding ordinal build.
With 2/8/64/256 reporting Actors the new fixture uses 744/1,248/6,192/23,080 B,
compared with 1,120/2,688/17,536/68,688 B in the accepted build. All raw allocator
measurements, including that one-Actor exception, remain in the reports.

The sentinel version's complete five-pair guard has 164 of 799 timing medians
over 5% faster, 147 over 5% slower and 13 same-direction slowdown flags. Full
lifecycle medians include apply −4.40%, create −5.59%, head insertion −11.93%,
random removal −2.81%, sequence −1.34% and values +5.17%. The flagged losses
include 15,000-Strip middle replacement (+12.57%, paired +11.59%, IQR 3.83
points), 100-Frame single-range attached values (+35.10%) and individual random
character authoring (+7.97%, paired +7.09%, IQR 0.97 points). The complete raw
diff retains every row; the candidate remains unaccepted. Five additional
unchanged matched full-suite pairs are running to distinguish repeatable losses
from overlapping distributions, rather than accepting the favorable aggregates.

## Decision: revert

Ten complete matched pairs contain 90 timing medians over 5% faster, 94 over 5%
slower and no row slower in every pair. That last count alone does not establish
regression freedom: 21 rows over 5% slower lose eight or nine pairs. The original
five-pair flags change substantially in the additional cohort, but single-range
100-Frame attached values still have a +30.64% combined median, slower in nine
pairs. Duplicate removal at 25,000 Strips has +12.84%, slower in eight pairs;
its additional cohort loses all five pairs. Individual random-character
authoring has +6.61% combined, but only +2.21% paired median in the additional
cohort, slower in three of those five pairs. Every distribution is retained.

Whole-lifecycle medians are apply −1.93%, create −3.65%, head insertion −3.87%,
tail insertion −8.21%, random removal −2.69%, sequence −3.01%, values −1.51%,
head removal +2.55%, tail removal +3.20%, middle replacement +0.55% and tail
replacement +1.78%. The 1,000-Strip checkpoint retains a 16 B native increase;
other checkpoint native medians match. Independent component medians must not be
subtracted to infer retained JS differences when the selected workload seed can
differ.

Fresh profiles of the original authoring windows and attachment-read windows
do not establish a native cause for the read loss. In the accepted build,
`readAttachedValues` accounts for 69.30% of sampled active read time and native
`runtime_values` 5.55%; in the candidate these are 75.49% and 5.16%. Profiling
durations are diagnostic, not timing evidence. These windows preserve original
fixtures and API calls in separate temporary files; production benchmarks are
unchanged.

The ACK-bearing memory savings are real, but the complete performance tradeoff
is unresolved and there is no broad timing advantage. Revert all three variants
rather than retaining that uncertainty. Both changed C++ files and generated
Wasm are restored to the accepted build. A fresh full native rebuild reproduces
SHA-256 `b679df10784dc9c5b61062ffac10fdf7390327874160d7382626c9bf52cd4836`.
No vector claims, ordinal membership, extra callback parameter or sentinel-cache
experiment remains in production. Frozen sources, profiles, all raw runs and
the 1,133-row comparisons remain available for future investigation.
