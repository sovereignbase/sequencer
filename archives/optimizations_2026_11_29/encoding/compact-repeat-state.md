# Compact repeated-coordinate state

Status: hypothesis; not accepted. Parent: `attached-string-slice`.

The fresh ten-triple complete baseline and its original words workloads are
retained as `arena-mask-reverse-full-attached-string-slice-{0..9}-*`.
No benchmark workload, compiler flag, API or wire format changes.

The parent constructor profile attributes 9.17% of all samples to
`WordsReader<true>::read_coordinates` (inspector setup is 24.25% and is not API
cost). Source retains a complete six-word coordinate after every decoded record.
The inline repetition path overwrites both starts and can recover the authoring
Session from `previous_session`: repeatable records cannot admit a Session.
Only anchor Session, anchor boundary and signed effect need separate retention.

Hypothesis: retain these three words instead of six, removing redundant state
copies and reducing transient decoder storage by 12 bytes. This is stack-local
decoder state, not persistent Projection memory. Repetition counters, remaining
record checks, dictionary admission, deltas and uint32 arithmetic stay intact.
Exact coordinates must match for positive and negative repetitions, older formats,
zero/full-width Session identifiers and malformed runs.

The final linked Wasm must confirm whether fewer stores/copies survive LLVM.
The original contiguous copy may already use SIMD, so smaller state alone does
not establish a speedup. The recurrence still depends on the preceding start;
no new ILP/MLP or vectorization gain is assumed. Measure original words and
constructor phases first, then all seven suites before any acceptance. Revert
if the target does not improve or reproducible losses remain.

Correctness passes: 503 Vitest tests, typecheck, 22,029 exact public differential
assertions, 108,900 long-history assertions and 2,637 ACK edge comparisons.
Final Wasm changes 12 functions and grows 132,748 → 133,414 B (+666 B).
The intended store reduction is absent: the dictionary decoder has 41 → 44
static stores and 11 → 6 vector occurrences, while `Reader::sequence` has
269 → 275 stores and 56 → 63 vector occurrences. Smaller source state has
changed copy materialization rather than simply removing machine work.
Five original words pairs and five constructor/snapshot phase pairs test whether
any target benefit nevertheless justifies continuing to a complete guard.

**Rejected and restored.** Five original words pairs do not establish a decoder
benefit: binary prepend create +1.51% (paired +0.87%, IQR 3.82 points), random
create +1.55% (paired +2.41%, IQR 8.87), concurrent create +6.46% (paired +5.88%,
IQR 6.93, four slower pairs). Binary random load is −2.12%, mixed. The original
numeric random MessagePack encode row is +10.14%, slower in every pair.
Constructor phase changes +6.92% (paired +2.36%, IQR 8.03), mixed; snapshot
phases also do not improve. Minified ESM/CJS gzip grow 138/137 B to 65,655/66,007 B.
No complete acceptance guard is claimed: the target has failed to improve and
the intended machine-work reduction is absent. All raw words/phase pairs,
artifacts and disassembly are retained under `compact-repeat-state-*`.
