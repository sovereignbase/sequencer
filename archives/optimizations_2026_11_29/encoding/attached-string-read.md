# Attached string reads

The fresh original attachment-window profile spends 69.30% of active read
samples in `readAttachedValues`, versus 5.55% in the native range read. For array
returns, even an immutable contiguous string is visited code unit by code unit,
growing the destination with individual pushes. Ordinary `values()` already
uses the native string slice/split operations for this representation.

Hypothesis: initialize an empty attachment segment directly from its first valid
string span. Preserve the existing loop for later spans, array Footage and
truncated bindings. `split('')` retains UTF-16 code units, including unmatched
surrogates. Grouping and attachment identity remain unchanged. String-return
reads retain their existing handling of missing Frames and detached short
ranges. Ordinary reads do not enter the attachment reader.

`attached-string-slice` adds only this bounded representation branch. Native
sources are restored to the accepted build; the full native rebuild reproduces
the accepted Wasm byte for byte. No native algorithm, wire format, public API,
benchmark, dependency or compiler flag changes. The new path delegates immutable
contiguous string work to the JS runtime; no Wasm SIMD, ILP or MLP improvement
is claimed.

Fresh complete controls: the ten `ordinal-no-flag-full-bounded-text-cold-*`
seven-suite runs. Targeted pairs, full-suite comparisons, semantic checks and
artifact sizes determine retention; the source change is not yet accepted.

## First targeted comparison

All original 503 tests and typecheck pass at 100% TS coverage, alongside 22,029
exact public-API comparisons. The existing padding test additionally checks
array-return partial reads and truncated string bindings. No test expectation
is weakened. Original numeric/binary, grouping, missing Footage and getter-error
checks remain in place.

Five fresh pairs of the unchanged original attachment suite measure:

| Attached array read          | Before, µs | After, µs | Median change | Paired median | Paired IQR, pp |
| ---------------------------- | ---------: | --------: | ------------: | ------------: | -------------: |
| 100 Frames, one range        |      2.252 |     0.716 |       −68.20% |       −55.43% |          15.72 |
| 100 Frames, several ranges   |      2.175 |     1.043 |       −52.06% |       −52.45% |           4.46 |
| 6,000 Frames, one range      |    109.031 |    11.233 |       −89.70% |       −89.26% |           2.74 |
| 6,000 Frames, several ranges |     99.652 |    58.389 |       −41.41% |       −61.70% |          36.74 |

Every stated case improves in all five pairs. No attachment timing row has an
over-5% median slowdown in every pair. Disabled and enabled-without-metadata
read differences are not attributed to the new path, which they do not execute.
The broad suite guard remains required.

Wasm remains exactly 132,748 B. Minified ESM grows 189,167 → 189,253 B (+86 B),
gzip 65,500 → 65,517 B (+17 B), Brotli 54,500 → 54,529 B (+29 B). CommonJS
grows 192,151 → 192,237 B (+86 B), gzip 65,849 → 65,870 B (+21 B), Brotli
54,833 → 54,887 B (+54 B). These are the same Terser three-pass, gzip-9 and
Brotli-11 settings as the control. No package or build setting is changed.

## Returned-array memory

Five fresh isolated processes per build and size hold one returned attached
array across GC. The Projection, input string and warmed native buffers exist
before measurement. At 1,048,576 Frames, retained heap growth falls
10,435,400 → 8,376,024 B (−19.73%; IQR 16/0 B), and retained RSS growth falls
10,653,696 → 8,613,888 B (−19.15%; IQR 65,536/126,976 B). These are output
allocations, not a reduction in persistent Projection memory or independently
owned text payloads. Native allocation growth is zero in both builds.

At 6,000 Frames, heap growth is 41,368 → 38,408 B, with IQR 736/256 B; RSS is
mixed. The 100-Frame net heap deltas are negative in both builds because other
process allocations are collected in the observation window. No percentage
memory improvement is claimed for that size. All raw samples and the diagnostic
scope remain available in `attached-string-slice-output-*`.

## First complete guard and follow-up

Five matched original-suite runs contain 1,133 rows and 799 timings. There are
127 timing medians over 5% faster, 159 over 5% slower and 16 same-direction
slowdown flags. Every measured space row matches. Full-lifecycle medians include
apply −3.39%, create −1.49%, random insertion −5.86%, head removal −10.22%,
head replacement −5.29%, sequence +2.91% and values −4.59%. All original rows
and paired distributions are retained; favorable lifecycle totals are not an
acceptance result.

Unresolved flags include scale-down 20,000-Strip sequence (+12.60%; paired
+7.78%, IQR 6.07 points), 10,000-Strip replacement apply (+9.13%; paired
+9.13%, IQR 2.83 points), 25,000-Strip values (+13.44%; paired +14.97%, IQR
1.12 points), and million-Frame string removal (+7.04%; paired +7.04%, IQR
0.98 points). These operations do not execute the changed reader; that source
observation alone is insufficient to dismiss measured losses.

Five additional complete matched triples use the accepted build, the candidate
and a null control executing the exact same physical accepted build in a fresh
process. Temporary runner aliases change report labels and paths only; all
original benchmarks, inputs, seeds, warmups and call limits stay unchanged.
The accepted benchmark IIFE is 241,190 B with SHA-256
`be74dccdee221394f0fb315342f96667e330a80f76a170548720b5fd9088f708`;
both control labels execute that same file. The candidate IIFE is 241,344 B,
SHA-256 `a52da0f85cc5b5d587f174bc6b3cee374ec8252d1e06fcf27b5c46bfa5db749f`.
The extra cohort and null calibration must resolve suspected regressions before
retention. Neither a favorable target result nor null-control variance excuses
a reproducible candidate loss.

## Ten-pair guard and null calibration

The completed original-suite comparison has 101 timing medians over 5% faster,
76 over 5% slower and none slower in every pair. Every space row remains equal.
Whole-lifecycle medians range from −2.80% to +2.39%; apply is −2.14%, sequence
+2.39% and values −2.39%. These are aggregate observations, not proof that each
individual row improves.

Eighteen over-5% timing differences lose eight or nine of ten pairs, including
25,000-Strip values (+12.18%, nine slower pairs), 25,000-Strip middle removal
(+18.89%, eight slower pairs) and 65,536-Frame string removal (+11.91%, eight
slower pairs). Those distributions remain under investigation. In the additional
cohort, none of the candidate's over-5% losses is slower in all five pairs against
both controls. The exact-code null comparison itself produces 27 over-5%
same-direction flags, including full-lifecycle sequence (+6.24%). This is a
calibration of the measurement procedure, not permission to discard candidate
losses. The candidate's corresponding full-lifecycle sequence change against
the second control is −4.62% (paired −4.17%, IQR 5.58 percentage points).

Separate original-throughput windows now profile values, middle removal and
replacement apply at 10,000 and 25,000 Strips. Fixtures, warmups and public calls
remain those of the original benchmark in temporary profiling copies. Diagnostic
durations do not replace the complete unprofiled guard. No source modification
is made while evaluating the candidate.

## Decision: keep

The final five matched checkpoint triples use the original CLI at 10,000 and
25,000 Strips, retaining all 39 methods, 64 warmup calls, a 100 ms burst and the
10,000-call bound. Only checkpoint selection changes, identically for both
controls and the candidate. This is a follow-up diagnosis, not a replacement
for the complete suite. No over-5% row is slower in all five pairs against both
controls.

| Suspected operation         | Change against control | Paired median | Paired IQR, pp | Slower pairs | Change against null |
| --------------------------- | ---------------------: | ------------: | -------------: | -----------: | ------------------: |
| 10,000-Strip values         |                 −1.85% |        +0.99% |           2.78 |          3/5 |              −2.23% |
| 25,000-Strip values         |                 −2.35% |        −3.94% |          10.34 |          2/5 |              −6.86% |
| 10,000-Strip middle removal |                 −0.43% |        +1.53% |           7.80 |          3/5 |              −0.69% |
| 25,000-Strip middle removal |                 −2.37% |        −2.37% |          19.27 |          2/5 |             −10.72% |

The previous values and middle-removal losses do not reproduce in this cohort.
The follow-up's 10,000-Strip same-index insertion flag is +8.40% against the
first control but +0.26% against the identical-code null, slower in two of those
five comparisons. Constructor flags occur against the second control only.
Every row and all distributions remain available.

Original-window profiling finds the ordinary read path and its `readValues`
inlining rejection in both builds. Corresponding deoptimizations have the same
bytecode offsets. Much of the sampled large-array read is attributed to JS
`values` and JS process GC; inspector `post` overhead is outside the API window
and is excluded from a speed claim. Profile durations do not establish an API
win or explain every observed timing difference.

Retain the six-line string-segment branch: the targeted read improvement is
large and repeated, returned-array memory improves, native and wire storage
match, and controls and focused repetitions do not confirm the suspected
regressions. This is not a claim that every timing median improves or that
measurement can prove universal regression freedom. All 503 original tests,
strengthened existing padding assertions, typecheck and public differential
checks pass. No other experimental source is retained.

The accepted checkpoint is `attached-string-slice`. Immediately after acceptance,
all seven official default-three-run root benchmark suites are run to update
the root README and complete reports before starting another optimization.

The official refresh completed at 2026-12-01 02:56:09 UTC. All seven JSON reports
verify three runs; the root README's generated sections and linked Markdown
reports reflect those runs. The following optimization starts after that check.
