# Varint capacity — experiments

## Resize once per integer — rejected

Fresh profiles of the original binary words benchmark locate 18.02% of random
snapshot sequence samples and 9.57% of concurrent samples in `WordsWriter::uint`.
These are diagnostic sampling shares, not acceptance timings. The baseline is
`deferred-endpoints-guarded`; its complete official baseline and the subsequent
six-triple full guard remain available.

The first experiment retained the single-byte path and used
`(bit_width(value) + 6) / 7` to resize the output once before writing a multi-byte
base-128 integer directly. Public bytes, validation and coordinate arithmetic
were unchanged. Unlike the earlier rejected `writer-fast` experiment, this did
not force inlining or introduce an outlined helper.

Six balanced permutations compared baseline, identical-code control and candidate
using the original words suite with **three internal runs** per process. Each
process's median is paired with its corresponding controls; all 56 timing rows
are retained.

| Binary sequence case | Baseline median | Candidate median | Change | Change against control | Slower pairs, baseline/control |
| -------------------- | --------------: | ---------------: | -----: | ---------------------: | -----------------------------: |
| Append               |       528.51 ns |        546.04 ns | +3.32% |                +15.50% |                            3/4 |
| Prepend              |      373,302 ns |       366,166 ns | −1.91% |                 +2.03% |                            2/3 |
| Random               |      900,460 ns |       949,857 ns | +5.49% |                 +7.53% |                            5/5 |
| Concurrent           |      761,713 ns |       774,500 ns | +1.68% |                 +3.49% |                            5/5 |

Random's median paired changes were +4.85% and +8.13%, with paired IQRs of 8.40
and 5.40 percentage points. Concurrent's paired changes were +2.88% and +6.06%,
IQRs 2.83 and 9.07 points. No target establishes an improvement. The change is
rejected before an additional full-suite guard; no full-suite acceptance is
claimed.

Final linked Wasm changed only `WordsWriter<true>::uint`, binary Gossip exposure
and batch completion. The uint body grew from 230 to 340 WAT lines, 12 to 14
loads, and retained 14 stores. The intended per-byte capacity checks were removed,
but `i32.clz`, division by seven and a `memory.fill` for newly resized storage
were introduced. No vector instructions were added. There are no independent
memory streams; no SIMD, ILP or MLP improvement is claimed.

Raw Wasm grew 131,311 → 131,565 bytes. Minified ESM grew 187,428 → 187,731 bytes;
gzip 64,770 → 64,858; Brotli 54,050 → 54,073. CommonJS grew 190,412 → 190,715;
gzip 65,124 → 65,210; Brotli 54,375 → 54,418. No persistent owner storage was added.

All 503 Vitest tests, type checking and 211,938 differential/stress assertions
passed. Compatibility passed 152 of 153 checks; the remaining check could not
launch the existing unavailable local Firefox binary. Tests were not weakened.

Evidence under `temp/encoding_2026_11_29/`: `word-capacity-writer-hypothesis.json`,
all `word-capacity-writer-target-*` reports/logs and both complete domain diffs,
`word-capacity-writer-target-triage.json`, `word-capacity-writer-native.json`,
both `*-writer-uint.wat` bodies, `word-capacity-writer-artifact-sizes.json`, and
the corresponding test and differential/stress logs.

## Small stack buffer — rejected

The next experiment encodes at most five bytes into an uninitialized local array
and appends exactly the written range in one operation. This removes the first
experiment's division and zero-fill, at the cost of copying up to five initialized
bytes from the stack. It retains the original single-byte path, adds no persistent
storage, and preserves every encoded byte. Generated code and original benchmark
measurements determine whether the copy is cheaper than repeated capacity checks.

The first build allowed the small `uint` source body to inline into callers. Raw
Wasm grew by 8,254 bytes; this version was abandoned before timing. Retaining the
entire writer as a shared function with `[[gnu::noinline]]` avoided that expansion.
The final linked uint body includes the vector range-insertion implementation:
807 WAT lines instead of 230, with 16 loads, 20 stores and four vector occurrences.
Several callers became smaller. Raw Wasm decreased 131,311 → 130,870 bytes;
minified ESM decreased 187,428 → 186,868, gzip 64,770 → 64,567 and Brotli
54,050 → 54,027. CommonJS decreased 190,412 → 189,852, gzip 65,124 → 64,919;
its Brotli result increased 54,375 → 54,400 bytes.

Six balanced original three-run words triples did not establish the intended
speedup. Random sequence medians changed 896,984 → 937,264 ns (+4.49%; +4.27%
against the unchanged control), with 5/4 slower pairs. Concurrent changed
755,027 → 797,879 ns (+5.68%; +4.68% against control), with 5/5 slower pairs.
Concurrent's paired changes were +5.86%/+6.10%, paired IQRs 5.19/5.72 percentage
points. Append was mixed (−4.14%/−1.18%, only 4/3 faster pairs); prepend was
−1.82%/+2.16%. Smaller code does not justify retaining a writer that fails its
speed target. No additional full-suite guard or acceptance is claimed.

All 503 tests, type checking and 211,938 differential/stress checks passed.
Compatibility again passed 152 of 153 checks, with only the already unavailable
local Firefox binary remaining. All original writer source was restored.

Evidence: all `stack-varuint-shared-target-*` reports/logs, both 56-row domain
diffs and triage, `stack-varuint-shared-native.json`, artifact sizes and quality
logs, `stack-varuint-codegen-decision.json` for the unmeasured inline expansion,
and `varint-writers-restored-build.log` under the same temporary evidence directory.
Neither varint experiment changed the accepted checkpoint or official README.
