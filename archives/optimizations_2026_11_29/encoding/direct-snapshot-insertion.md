# Construct decoded Insertions in their destination

Status: value-initialized `in-place-snapshot` accepted; argument-emplacement
variant rejected. Parent: `attached-string-slice`.

The accepted constructor profile attributes 5.42% of all samples to
`Reader::append_coordinates` (24.25% inspector setup is excluded from API cost).
That path builds a temporary 36-byte Insertion, pushes it into a pre-reserved
vector, then retrieves its last element again for attachments and Footage state.

Hypothesis: use aggregate emplacement to construct the same Insertion directly
in its destination, with retained Footage state supplied at construction. Use
the returned reference for the existing attachment output. No extra helper,
state, validation rule, capacity policy or serialized field is introduced.
All omitted aggregate members retain their existing defaults.

LLVM may already eliminate the temporary. Inspect the final linked Wasm before
assuming fewer copies, initializations, loads or stores. If equivalent, do not
run acceptance timings merely for a source-style change. If it changes useful
machine work, run the same original words/phase pairs and a complete seven-suite
guard before acceptance. Coordinate copies may retain existing SIMD; no new
independent memory streams or vectorization gain is assumed.

503 tests, typecheck, 22,029 differential assertions, 108,900 long-history
assertions and 2,637 ACK edge assertions pass. Linked Wasm changes only the
snapshot reader and its append helper. The append helper's linear-memory stack
reservation falls 64 → 48 B and its coordinate loads now target the destination
on the spare-capacity path. However, forwarding arguments and the growth path
increase its static loads 45 → 53, stores 29 → 39 and lines 536 → 694;
vector occurrences fall 12 → 8. Snapshot reader stores fall 269 → 268.
This is not a blanket machine-work reduction; original timings decide.

Raw Wasm 132,748 → 132,954 B (+206); minified ESM/CJS gzip
65,517/65,870 → 65,672/66,026 B (+155/+156). The existing copy still uses
SIMD; no additional SIMD, ILP or MLP benefit is claimed.

**Argument-emplacement variant rejected.** Five original words pairs show binary
prepend create +1.04% (four slower pairs), random create −0.97% mixed, random
load +6.87% (four slower), concurrent create +5.37% (paired +7.83%, IQR 8.01
points; four slower). Numeric append load is +19.33%, slower in every pair.
Constructor phase changes +5.43% (paired +2.44%, IQR 10.02), mixed. Snapshot
phase gains are not attributed to this constructor change. The target does not
improve, so the variant is restored without a full acceptance guard.

The next isolated variant value-initializes the destination and assigns its
coordinates, content, offset and retained state through the returned reference.
This avoids forwarding four argument addresses through vector construction.
Only existing local-coordinate callers use this helper; no source coordinate
aliases the growing destination vector. Inspect linked code before any timings.

`in-place-snapshot` passes the same 503 tests, typecheck, 22,029 differential,
108,900 long-history and 2,637 ACK edge assertions. Linked snapshot reader
loads/stores fall 188/269 → 185/264, vector occurrences stay 56. The append helper
uses a 32-byte linear-memory stack reservation instead of 64, loads fall 45 → 42,
stores change 29 → 30 and vector occurrences 12 → 14. Its growth path makes the
body longer (536 → 620 WAT lines). This differs materially from argument
emplacement's extra forwarding stores; targeted timings remain required.

Raw Wasm is 132,807 B (+59); minified ESM/CJS gzip 65,571/65,924 B
(+54 each), Brotli 54,588/54,898 B (+59/+11). First five original words pairs:
binary random create −6.06% (paired −4.69%, IQR 3.85 points, four faster),
random load −2.11% mixed, prepend create −3.85% mixed, concurrent create
+0.56% mixed and load −3.67% with four faster pairs. The ordinary constructor
phase is +0.79% (paired +0.57%, IQR 3.12), mixed. Binary append snapshot is
+16.49% by medians (paired +4.44%, IQR 22.26), slower in all five pairs.
Another five matched words and phase pairs repeat both the target and that
flag before any complete acceptance guard. No optimization is accepted yet.

Ten targeted pairs retain mixed but useful constructor results: binary prepend
create −7.59% (paired −3.90%, IQR 6.57 points; seven faster), random create
−2.59% (paired −4.57%, IQR 6.01; seven faster), random load −5.39% (paired
−2.05%, IQR 9.63; seven faster). Concurrent create is +1.31%, mixed. Constructor
phase changes −3.35% (paired −0.76%, IQR 4.43), mixed. The original binary
append snapshot flag does not repeat: ten-pair median +0.10%, paired +0.55%,
IQR 9.77, six slower pairs. Binary append receive is +16.06% (paired +16.73%,
IQR 24.58), slower in eight pairs; this remains unresolved. First-five reports
are preserved separately. A fresh five-triple complete seven-suite guard now
compares accepted, an identical-build null and this candidate before any decision.

Before inspecting that complete guard, extend it to six triples so alternating
candidate/accepted order is balanced three times each. Every original suite and
both controls receive the same sixth repetition. Preserve the five-run reports
separately before aggregating six. This fixed extension is decided without
looking for a favorable row or stopping after a particular flag disappears.
It does not change the official default-three-run root README benchmarks.

Six complete triples finish: 1,133 rows including 799 timings. Against accepted,
163 medians are more than 5% faster and 139 more than 5% slower; all 334 space
rows are equal. Prepend binary create improves −6.22% (paired −6.14%, IQR 2.85
points), faster in all six pairs against both controls (−4.76% against null).
The earlier append receive flag does not repeat in this fresh cohort: +1.85%
against accepted, paired −2.49%, only two slower pairs; −1.41% against null,
four slower pairs. Neither cohort is discarded.

Acceptance is still blocked: 25,000-Strip `remove.middle` is +12.01% (paired
+11.00%, IQR 11.95 points), slower in all six pairs, and +6.98% against null
(paired +5.16%, IQR 4.33), also all six slower. The complete triage retains all
191 slower-over-5% rows against either control, including nine rows slower in
at least five pairs against both. The null itself has seven all-six flags;
that does not dismiss the candidate's shared removal flag. Another fixed balanced
six complete triples repeat every row before deciding. Preserve the first-six
comparisons separately; all original tests and workloads remain unchanged.

Twelve complete triples: 87 timing medians improve more than 5% and 85 regress
more than 5% against accepted; no over-5% slower row is slower in all twelve
pairs against either control. All 334 space rows stay equal. This does not
resolve every slower row. Nine/ten rows are slower in at least ten pairs
against accepted/null respectively; all remain in the reports.

The original removal flag does not repeat in the separate second-six cohort:
25,000-Strip `remove.middle` changes −3.97% (paired −4.21%, IQR 12.70 points),
only two slower pairs; +1.36% against null, three slower. Its twelve-pair
median remains +9.65% against accepted and +6.00% against null, so the complete
pooled result is retained alongside that reversal. Prepend binary create is
−5.34% (paired −5.41%, IQR 5.71), ten faster pairs; random binary load −10.43%
(paired −11.52%, IQR 20.95), eight faster pairs. Against null these changes
are −3.69% and −3.63%. The identical-code null itself has an all-twelve
100-Strip removal-apply flag (+7.53%); this calibrates variance, not a waiver.

Remaining suspects include several throughput checkpoints, small tuple/read
cases, attachment cases and MessagePack timings. In particular batch random-word
decode is +10.79%, slower in eleven pairs against accepted, and remains flagged
in the second-six cohort. Run six fresh original-CLI checkpoint triples at
15,000/20,000/25,000 Strips, retaining all 39 methods; then six fresh original
tuple, words, batch and attachment triples. Original fixture, seed, warmup and
burst procedures stay unchanged. These focused follow-ups supplement the full
guard; no acceptance or universal regression-free claim precedes their results.

Six fresh checkpoint triples retain all 117 rows at 15,000/20,000/25,000 Strips.
No row is over 5% slower in all six pairs against accepted. The initial
25,000-Strip middle-removal flag again does not repeat: −2.38% (paired +0.97%,
IQR 24.59 points), three slower pairs; −2.24% against null (paired −0.21%,
IQR 11.37), three slower. Tail removal at 15,000 changes −9.98% / −2.76%
against accepted/null, mixed; 25,000-Strip constructor −0.53% / +4.26%, mixed.
New focused flags include 25,000-Strip removal apply (+18.46% / +13.49%,
five slower pairs against each control), and the explicitly secondary `length`.
These are retained and checked against the prior complete cohorts; they do not
erase the favorable or unfavorable preceding runs. Original domain repeats are
still running before a decision.

Six fresh domain triples finish. The nineteen rows slower in at least ten
complete-guard pairs are mapped back to their exact original operations. Most
flags do not repeat: small tuple random read −1.07%, four-register Projection
snapshot −11.45%, numeric append encode +1.56%, binary prepend receive −7.58%,
enabled small attachment apply −15.05%, random-word batch decode +1.70%.
Mixed remaining medians are retained rather than declared wins: disabled small
attachment snapshot +7.16% (four slower), enabled attached read +16.36% (four
slower), eight-register Projection constructor +5.23% (four slower), causal-word
batch author +9.42% (three slower). One small-text concurrency flag still needs
its original-suite follow-up.

New domain flags include causal-word batch apply +10.06% / +12.58% against
accepted/null and receive +20.44% / +16.40%, each slower in every fresh pair.
The preceding complete twelve pairs had apply 0.00% / −5.72% and receive
+3.53% / −3.73%; the separate second-six cohort was also mixed. This disagreement
is unresolved. Neither cohort is discarded. Final WAT memory/global/table/data
declarations are byte-identical between parent and candidate, excluding static
data relocation as an explanation; the two changed function bodies remain the
only code change. Repeat six complete original text triples and six batch triples
using the stock three-run default. Aggregate the latter per-process medians and
keep it separate from one-run-per-process cohorts. No acceptance precedes these
checks, and no benchmark semantics or expectations change.

## Decision

Retain `in-place-snapshot`. Stock-three-run batch repeats do not confirm the
causal-word flags: apply −1.87% / −0.27% and receive +0.83% / −0.27% against
accepted/null, with mixed pair directions. Random-word decode changes +0.76% /
+1.12%, mixed. No batch row is over 5% slower in all six process pairs against
both controls. Each process contributes the median of its three original runs;
these observations are not pooled with one-run-per-process reports.

Original text repeats add new large-string flags, but the complete eighteen
matched one-run cohorts do not reproduce them: million-Frame concurrent apply
−4.24% / −8.52%, with ten/seven slower pairs, and array read +0.63% / −3.16%,
with ten/seven slower pairs. These mixed distributions remain retained. Across
446 original-domain rows, only two slower medians exceed 5% with at least fifteen
slower pairs against one control: eight-register Projection batch insert and
random-word MessagePack decode. Neither meets that criterion against the other
control. A final original `--sizes 8 --runs 3` tuple check gives batch insert
+0.064% against accepted (paired +0.074%, IQR 7.48 points), three slower pairs;
−6.03% against null, also mixed. No row in that 22-case default-run check has
an over-5% all-six loss against either control.

The constructor benefit, smaller copy path and halved helper stack reservation
justify the 54-byte gzip cost after these complete guards and focused checks.
This is not an all-row speedup or a claim that every median is unchanged. The
complete mixed results, including the small-text concurrency median and every
new follow-up flag, remain available. No tests, API semantics, validation,
convergence expectations or benchmark workloads were weakened. Persistent
Projection storage and measured encoded sizes are unchanged.

Immediately after acceptance, all seven official root suites run with their
default three repetitions to refresh the root README automatically, before the
next optimization starts. External rankings are not remeasured.

All seven official root suites completed with their default three repetitions,
verified 2026-12-01 08:11:59 UTC. Projection/lifecycle, throughput, tuple, text,
words, batch and attachment reports have fresh timestamps; all six root README
benchmark blocks are automatically refreshed (Projection combines two suites).
The README content outside generated blocks is byte-identical to its prior copy.
`accepted-in-place-snapshot-official-verification.json` and the six npm logs retain
the verification. No external benchmark or adapter was modified.

Post-acceptance verification passes 152 compatibility assertions across the eight
available runtimes. The remaining matrix failure is the previously unavailable
local Firefox executable, not an API assertion; its log is retained without
changing or skipping the test. C++ formatting checks all 41 files successfully.
Prettier with existing line endings accepted also passes; the default Windows
warnings concern CRLF versus LF. README formatter comparison confirms line
endings are the only difference, so unrelated tracked files are not rewritten.
