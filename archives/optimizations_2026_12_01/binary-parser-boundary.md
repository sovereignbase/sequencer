# Preserve the binary snapshot parser boundary

Status: hypothesis; not accepted. Parent: `in-place-snapshot`.

The actor-reservation prototype is restored. This separate experiment changes
only inlining of the existing `Reader::binary_sequence` method; allocation
policies, parsing, formats, validation and the data model remain the parent.

The accepted linked `Reader::sequence` combines numeric and binary paths in
4,796 WAT lines, including both format loops and their temporary vectors. The
fresh public constructor profiles attribute 28.3%/23.1% of five/sixteen-Actor
constructor samples to this parser ancestry. V8 reports lazy Wasm compilation
enabled by default in this environment. Hypothesis: retaining the existing
binary method as a separate function reduces the main parser's compilation and
register/stack pressure. One call per binary snapshot may offset that benefit.

First retain parent compilation traces and generated code for its real public
binary constructor. Apply only a noinline attribute and inspect the final linked
Wasm: LLVM source boundaries alone are insufficient, since Binaryen can merge
them again. Reject an ineffective boundary before acceptance timings. If the
boundary survives, measure both numeric/binary original constructors and cold/hot
public calls, then the complete original suite with identical settings and
controls before any acceptance. No new SIMD/ILP/MLP benefit or owner-memory
reduction is assumed; inspect actual code, call and stack effects.

**Attribute-only variant rejected before timing.** Final linked Wasm has no
standalone binary parser: Binaryen merges it back into `Reader::sequence`.
That body changes only 4,796 → 4,798 WAT lines, with identical 185 loads,
264 stores and 56 vector occurrences. No useful boundary is established, so
no acceptance timings or full correctness guard are claimed for this variant.
Its frozen source/build and `outlined-binary-parser-native` evidence remain.

Next isolated refinement selects the existing format-specific parser at the
three native callers that already know the format. The main numeric method no
longer accepts a binary flag or forwards to the binary method. Both existing
algorithms stay unchanged; no wrapper, extra Wasm export or indirect call is
introduced. The binary parser has real callers rather than one forwarding site,
so inspect whether the final linker preserves the intended boundary. This is a
code-generation hypothesis, not a claim that source naming improves performance.

`direct-parser-boundary` preserves both methods in linked Wasm: numeric parser
2,892 WAT lines, binary 1,927, instead of the combined 4,796. Their combined
static loads/stores/vector occurrences remain 185/264/56. The native validation
and dispatcher callers gain only the explicit format choice, retaining their
load/store/vector counts. No allocation policy, including ACK reservation,
is changed. All 503 tests, typecheck, 22,029 differential assertions, 108,900
long-history assertions and 2,637 ACK edge assertions pass.

Raw Wasm is 132,842 B (+35); minified ESM/CJS gzip 65,617/65,963 B (+46/+39),
Brotli 54,552/54,925 B (−36/+27). A diagnostic public binary-constructor trace
shows reader wire body 6,690 → 2,705 B and optimized x64 13,184 → 5,908 B.
Its observed TurboFan compile is 11 → 5 ms, maximum compiler allocation
1,474,352 → 689,104 B and cumulative allocation 3,802,112 → 1,755,784 B.
This is one traced observation, not an accepted timing distribution or a
persistent-owner memory claim. The numeric parser is not compiled by that binary
fixture. Full trace files and final artifacts are retained.

Run six fresh matched triples for the first constructor in a fresh process/module,
1/5/16 Actors and both numeric/binary formats. Module initialization, source
snapshot creation, process GC, checks and destroy are outside that first-call
timing. Retain legitimate first-call cache growth rather than treating it as a
leak. Repeat the existing 50,000-call hot constructor and the original words
suite with identical controls; no traced duration enters acceptance evidence.
The original complete suite remains mandatory before acceptance.

Six balanced fresh-process triples show first-call constructor medians improving
9.3–16.4% against the parent and 9.3–24.0% against its identical-code control.
Only the five-Actor numeric case improves in all six pairs against both controls;
the other cases retain mixed observations. These timings exclude module setup,
snapshot production, JS process garbage collection, assertions and destruction.

The separate 50,000-call warmed binary constructor does not establish a speedup:
one/five/sixteen-Actor parent median differences are +4.03%/+0.05%/+3.17%, with
paired medians −1.36%/+0.26%/−1.69% and mixed pair directions. The sixteen-Actor
identical-code comparison is +5.51%, but its paired median is −3.40% with only
two slower pairs. Keep these distinctions rather than reporting a universal win.

The original words suite also needs investigation: numeric append load/apply
medians are +25.29%/+23.33% against the parent (five of six slower) and
+20.63%/+43.15% against its control (all six slower). Binary append MessagePack
decode is +14.76%/+23.06%, six/five slower pairs respectively. Other create/load
workloads are mixed or faster. No candidate is accepted from cold timings alone.
The six-triple complete seven-suite comparison is running with the same parent,
identical-code control, alternating order and unmodified benchmark commands.

The targeted helper labels 1/5/16 count the local Actor plus 0/4/15 explicitly
admitted other Actors. Positive insertion does not admit its author for ACK
membership, so the snapshot membership counts are 0/4/15. The paired inputs,
hashes and timing differences above are unchanged; the original description
incorrectly implied these labels were registered membership counts.

## Decision: not retained

All six complete triples finish successfully: 1,133 rows, including 799 timings
and 334 space measurements. Every measured space value remains equal. Against
the parent, 148 timing medians improve over 5% and 161 slow over 5%; against its
identical-code control, 104 improve and 151 slow. There is no over-5% row slower
in every pair against both controls, but that alone does not establish safety.

Nine rows exceed 5% against both controls with at least five slower pairs:

| Row                                         | Parent difference | Control difference | Slower pairs |
| ------------------------------------------- | ----------------: | -----------------: | -----------: |
| Up-25,000 values                            |            +8.30% |             +7.64% |        6 / 5 |
| 10,000 insert.middle                        |            +6.33% |             +5.05% |        5 / 5 |
| 1,000 length                                |            +8.56% |             +8.99% |        5 / 5 |
| 1,000 merge.duplicate                       |            +5.56% |             +8.09% |        5 / 6 |
| 15,000 merge.duplicate                      |           +15.85% |            +15.63% |        6 / 5 |
| 100 replace.tail                            |            +6.58% |             +5.48% |        5 / 5 |
| Million-Frame array apply                   |           +15.14% |            +16.81% |        5 / 5 |
| Enabled attachments, 100-Frame range read   |           +30.63% |            +51.34% |        5 / 6 |
| Single-range attachments, 6,000-Frame apply |           +21.25% |            +31.80% |        5 / 6 |

Complete per-row medians, raw observations, paired differences and dispersion are
retained in `parser-boundary-full-*-to-direct-parser-boundary.json` and the
control-triage report under `temp/encoding_2026_11_29`. The five-run batch-receive
flag does not remain consistent in the sixth pair. The initial words-only
numeric append-load flag also fails to repeat in the first three full-suite
pairs. Neither is silently discarded.

Lifecycle construction is +0.42% against the parent and −1.88% against the
control; snapshot export is +1.22%/+2.36%. Together with mixed warmed-constructor
results, this does not establish a meaningful representative decoding gain.
The first-call compilation benefit is real evidence for that narrower scope,
but it does not justify retaining the unresolved broad timing tradeoff. Restore
the accepted parser completely. These flags are unresolved observations, not
claims of independently reproduced causal regressions. No public format, test,
benchmark, dependency or compiler setting is changed to obtain this decision.
