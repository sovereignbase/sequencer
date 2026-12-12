# Arena mask collection

Fresh accepted-build profiles put 78.06% of snapshot samples in native sequence
export. Coarse timers in an isolated temporary build locate 63.03% of large
snapshot work and 75.94% of late-shrink work in deletion collection. Instrumented
times are diagnostic, not acceptance evidence. The root source and generated
module remain uninstrumented.

Counters for the same long-lived-history fixtures show 75,110/148,165 visited
Strips, 30,000/65,940 consumed mask fragments, no partial deletion rows and no
bitmap allocation. Every consumed mask covers a whole canonical root; the whole
root marker occupies 2,348/4,631 words. The fixture exports earlier checkpoints
without replacing the live peers, so these counts do not describe the official
benchmark's recreated checkpoint instances. Existing canonical output checks
still pass.

The earlier structural-link scheduling experiment already moved the next link
load and failed its full guard. It is not repeated. The October arena-visitation
experiment changed exported-root deduplication storage; it did not linearize
mask collection and is also not reused.

Hypothesis: collect consumed masks by increasing arena index rather than linked
Structural Order. Every materialized non-tuple Strip allocation is linked;
pending operations live separately and do not allocate arena entries. Slot zero
remains excluded. Deletion collection unions consumed original-Frame ranges;
its visitation order is not serialization order. The existing Structural Order
walk still emits canonical snapshot records and Footage. Whole-root and partial
mask handling must preserve exactly the same union and exported coordinates.

The smallest version changes only the collection loop. Contiguous signed-effect
loads remove the dependent next-link access and allow hardware streaming of the
existing SoA lane. Canonical-root lookups remain scalar and dependent; no second
independent walker is claimed. Explicit SIMD filtering is not introduced in this
first test; final linked Wasm must establish the actual scan and load changes.
No state, arena lane, format, public API or memory allocation is added.

The fresh complete baseline is the accepted build's seven default-three-run
official suites. Five fresh unprofiled phase controls are `sequence-link-before-*`;
their name predates discovery of the already rejected link-scheduling attempt.
Targeted matched runs, exact public output comparisons, all original tests,
long histories, artifact sizes and the complete original-suite guard determine
whether the one-line change is retained.

## First measured result

`arena-mask` passes all 503 tests at 100% TS coverage, typecheck, 22,029 exact
public-API comparisons, 108,900 long-history assertions and 2,637 full-uint32 and
membership edge comparisons. No test expectation is changed.

Only `Projection::sequence` changes among common linked Wasm bodies. Static
loads decrease 756 → 754; stores remain 304 and existing vector occurrences 20.
WAT lines increase 13,469 → 13,485. There is no added function or call. This
confirms a different scan with fewer pointer loads, not a measured hardware
cache-miss reduction or new SIMD instructions.

Five fresh unprofiled phase pairs retain identical snapshot hashes:

| Phase                               | Before, ms | After, ms | Median change | Paired median | Paired IQR, pp |
| ----------------------------------- | ---------: | --------: | ------------: | ------------: | -------------: |
| Late-shrink snapshots               |     12.434 |     7.146 |       −42.53% |       −45.32% |           3.68 |
| Large growing snapshots             |      5.175 |     3.990 |       −22.90% |       −21.40% |           8.59 |
| Late-shrink snapshots + MessagePack |     12.199 |     6.934 |       −43.16% |       −39.46% |           5.25 |
| Constructors                        |      0.930 |     0.917 |        −1.44% |        −1.44% |          11.33 |
| First empty snapshots               |      2.725 |     2.755 |        +1.09% |        −3.86% |          12.03 |

These are the fixed long-lived-history diagnostic fixtures, not the official
recreated checkpoint instances or external rankings. Their large gains still
require the complete original-suite guard and investigation of every apparent
loss.

Raw Wasm grows 132,748 → 132,769 B (+21 B). Minified ESM shrinks
189,253 → 189,210 B (−43 B), while gzip grows 65,517 → 65,691 B (+174 B) and
Brotli 54,529 → 54,603 B (+74 B). Minified CommonJS shrinks 192,237 → 192,194 B
(−43 B), gzip grows 65,870 → 66,044 B (+174 B), Brotli 54,887 → 54,997 B
(+110 B). Inline binary encoding and compression do not track raw Wasm size
monotonically. No artifact setting changes. The original words-suite five-pair
comparison is in progress; the candidate is not yet accepted.

## Complete guard and batch follow-up

Five complete matched triples compare the accepted build, an alias executing
that exact physical build in a fresh process, and the candidate. The original
seven suites yield 1,133 rows including 799 timings. Against the first control,
166 timing medians improve over 5%, 126 worsen over 5%, and 20 slower rows lose
all five pairs. All 334 space rows match. Whole-lifecycle sequence is −5.80%,
apply −3.61%, create −2.15% and values +4.50%; other whole-lifecycle medians
range from −4.65% to +0.80%. These aggregates do not resolve individual losses.

The earlier tiny numeric append snapshot flag does not repeat: the full guard
has −7.81% against the first control and +4.02% against the null, with two slower
pairs in either comparison. Three other losses exceed 5% in every pair against
both controls: individual append authoring (+42.70%/+36.71%), batch prepend
MessagePack encoding (+10.04%/+25.35%), and individual random-word encoding
(+8.99%/+11.51%). Identical-code controls themselves have 15 same-direction
over-5% flags; that variance is not used to dismiss candidate losses.

Five further original batch-suite triples do not reproduce the append or
random-word losses. Append authoring is +5.01% by medians but −3.41% paired
(IQR 40.33 points), slower in two pairs against the first control; against the
null it is −16.09%, slower in three pairs. Random-word encoding is −0.29%
(paired −2.03%, IQR 5.44 points), slower in two pairs; against null −12.12%,
slower in one pair. Prepend encoding remains unresolved: +3.55% by medians,
+18.95% paired (IQR 21.22 points), slower in three pairs; against null +13.49%,
paired +19.75%, slower in four. No fresh batch row loses all five pairs against
both controls, but the persistent prepend distribution requires further checking.

The next separate diagnostic uses the unchanged original batch CLI with its
default three runs per process, five matched process triples. The comparison
uses each process's median of its three original observations before comparing
the five processes; it does not mix different runs or treat 15 observations as
independent processes. Original fixtures, algorithms, warmups and call limits
are preserved. This cohort does not replace the original complete-suite guard.
The candidate remains unaccepted pending that decision.

The completed default-three-run comparison has no over-5% all-five slowdown
against the first control, and no such shared flag against both controls.
Its prepend encode process medians improve 9.55% against the first control
(paired −15.89%, IQR 35.37 points, one slower pair) and 5.26% against the null
(paired −8.05%, IQR 14.50 points, two slower pairs). Append authoring is −10.77%
against the first control and +1.20% against null, mixed; random-word encoding
is −9.88%/+1.64%, also mixed. The original one-run batch losses do not reproduce
under the stock three-run setting. The separate cohorts and all unfavorable
distributions remain retained; their differing run counts are not pooled.

Before a final decision, five additional original one-run complete-suite triples
extend both controls and the candidate to ten matched observations of every
original row. This checks the remaining first-cohort read/write and codec flags;
the candidate remains unaccepted while that complete comparison runs.

## Forward scan: reject

Ten complete triples retain 112 over-5% faster and 96 over-5% slower medians
against the first control, with no row slower in every pair. Against the
identical-code second control, however, individual append authoring remains
+31.50% by medians and +30.68% paired (IQR 32.90 points), slower in all ten
pairs. The default-three-run follow-up does not reproduce this cold cohort's
loss, but it does not invalidate it. No universal regression-free claim follows.
All 334 space rows match; full-lifecycle sequence is −3.74% against the first
control and −4.24% against the null. Other lifecycle medians are within 4.22%.

Fresh original author-window profiles show corresponding insert inlining and
deoptimization patterns in both builds. They do not establish the cause of the
repeatable cold append loss. Sampled time remains in insert, binary coordinate
writing and byte-result reading; profiled durations are not acceptance evidence.
The current four-byte writer store already has no final Wasm `memory.fill`, so
a proposed zero-initialization removal is not pursued.

Reject the forward scan instead of retaining the unresolved authoring cost.
Its frozen sources and all results remain available. The next distinct, minimal
variant scans the arena in reverse, retaining the same union semantics and
Structural Order export. A constant termination bound removes the forward scan's
variable upper bound; linked code must demonstrate that simplification, then
the same correctness and performance checks determine retention. No padding,
compiler flag, benchmark, API or semantic shortcut is introduced.

## Reverse scan: evaluation

`arena-mask-reverse` uses `for (Index s = strips.count; s-- > 1;)`, excluding
slot zero even for empty storage, and deletes the local index alias. It passes
503 tests at 100% TS coverage, typecheck, 22,029 public comparisons, 108,900
long-history assertions and 2,637 membership/full-uint32 comparisons.

Only sequence changes in linked Wasm. Its body is 13,463 WAT lines versus
13,485 forward and 13,469 accepted; loads 755 versus 754/756. Stores remain 304,
existing vector occurrences 20, and call boundaries remain unchanged. The smaller
constant-bound loop is present; no new SIMD operation or added helper appears.
Wasm is 132,737 B (−11 B against accepted). Minified ESM is 189,180 B (−73 B),
gzip 65,488 B (−29 B), Brotli 54,504 B (−25 B). CommonJS is 192,164 B (−73 B),
gzip 65,840 B (−30 B), Brotli 54,794 B (−93 B).

Five fresh unprofiled phase pairs preserve snapshot hashes. Growing snapshots
change 4.828 → 4.152 ms (−14.01%, paired −14.63%, IQR 10.59 points), late-shrink
snapshots 13.682 → 8.374 ms (−38.79%, paired −35.63%, IQR 4.49 points), and
late-shrink encode 12.461 → 7.634 ms (−38.73%, paired −36.69%, IQR 3.19 points).
All three improve in every pair. Constructor changes +1.50%, mixed. First empty
snapshot changes +6.12% (paired +9.49%, IQR 0.37 points), slower in four pairs.

An immediate separate five-triple cold check uses exactly the same original
first-call public-API fixture. The suspected empty-snapshot loss does not repeat:
2.644 → 2.492 ms against accepted (−5.74%, paired −7.52%, IQR 4.11 points),
slower in one pair; against the identical-code null 2.651 → 2.492 ms (−5.99%,
paired −7.36%, IQR 6.98 points), faster in all five pairs. Both cohorts and their
dispersion are retained rather than selecting the favorable one.

Five fresh original batch triples have no over-5% all-five loss against both
controls. Individual append authoring changes −0.54% against accepted, with
three slower pairs, and −15.89% against null, slower once. The rejected forward
variant's append flag does not repeat here. Other single-control flags remain
in the raw report. Five original words pairs flag binary append load at +7.71%
(paired +8.30%, IQR 13.58 points), slower in every pair; that remains unresolved.

The original seven-suite five-triple guard is running before any acceptance.
Large target gains, smaller code and a negative focused append result do not
replace that complete comparison or investigation of its losses.

That first complete five-triple guard is now finished: 1,133 rows, including
799 timings. Against accepted, 148 medians improve more than 5% and 173 regress
more than 5%; all 334 memory/encoded-size rows are equal. Lifecycle snapshot
changes −4.34% against accepted and −9.73% against its identical-code control.
These are full-lifecycle timings, distinct from the targeted long-history phases.

Three readings regress more than 5% in every pair against both controls:
15,000-Strip `value.sameIndex` (+8.09% / +5.52%), 10,000-Strip `values.random`
(+22.25% / +10.94%), and the 100-Frame single-attachment text read
(+17.39% / +22.16%). They are unresolved; unchanged native reader bodies do not
invalidate their measurements. The complete triage retains all 246 rows with an
over-5% slower median against either control, not just this intersection.
First-five comparisons are copied separately before the aggregate files change.
Another five matched triples repeat every original suite before a decision.

**Reverse collection is rejected.** Ten complete triples contain 76 timing
medians more than 5% faster and 109 more than 5% slower against accepted.
`replace.head` at 20,000 Strips is +8.48% (paired +5.29%, IQR 8.00 points),
slower in all ten pairs; against null it is +9.15%, slower in nine pairs.
The 100-Frame single-attachment text read is +29.62% (paired +26.17%,
IQR 20.87 points), slower in nine pairs, and +25.41% against null, also nine
slower pairs. Numeric append load is +23.06% against null, slower in every pair.
All 334 space rows remain equal. All slower medians and the 32/27 rows slower
in at least eight pairs against accepted/null remain in the comparison files.
The null itself has no all-ten over-5% losses; its variability does not dismiss
the candidate's persistent flags.

The targeted snapshot benefit and smaller binary do not justify retaining this
unaccepted tradeoff. The accepted `attached-string-slice` collector and raw Wasm
are restored and its TypeScript wrapper is rebuilt. The root README continues
to show the accepted checkpoint's seven official three-run suites. No new
optimization was accepted here, and no benchmark expectations were changed.
