# Pre-reserved head-chain roots

Status: rejected; `flat-frontiers-raw` restored.

The constructor profile places 14.90% of prepend constructor self samples in
`Projection::allocate`. The head-chain path already reserves twice the input
count plus two slots. Its roots and right fragments require twice the input
count, including the sentinel. Two calls can therefore use the existing reserved
`Strips::append` operation while leaving general splitting unchanged.

The two-line prototype passes 22,029 public differential and 78,372 head-chain
future-edit assertions. Only `runtime_dispatch` changes in the final linked Wasm;
the general anchoring function retains its parent's normalized body. No owner
state, API, capacity policy or encoded data changes.

Six balanced words triples compare the parent, an identical-parent control and
the candidate with the same original benchmark, seeds, compiler and runtime.

| Target                 | Parent change | Control change | Paired IQR, pp |
| ---------------------- | ------------: | -------------: | -------------: |
| Numeric prepend create |        +1.08% |         +1.34% |   11.29 / 9.54 |
| Numeric prepend load   |        −5.20% |         +6.46% |  10.05 / 15.37 |
| Binary prepend create  |        −5.67% |         −5.06% |  16.49 / 12.73 |
| Binary prepend load    |        −3.99% |         −2.48% |   10.14 / 6.43 |

Binary create is faster in four of six pairs against either control. The
numerical constructor does not improve, and the remaining changes overlap
materially. No meaningful reproducible target gain justifies retaining the
prototype or proceeding to a full-suite acceptance guard.

Wasm grows 131,485→131,888 B. Minified ESM grows 187,632→188,138 B,
gzip 64,848→65,021 B and Brotli 54,077→54,223 B. Minified CJS grows
190,616→191,122 B, gzip 65,201→65,376 B and Brotli 54,378→54,570 B.
The dispatcher grows 9,592→9,911 WAT lines, loads 513→544 and stores
407→437; vector occurrences decrease 150→146. Whole-function static counts
do not establish an independent SIMD gain or loss. The intended removal of
capacity-check routing does not translate into a consistent measured benefit.
No independent memory streams are introduced, so no MLP gain is claimed.

Raw evidence under `temp/encoding_2026_11_29/`: `reserved-head-append-words-*`,
`reserved-head-append-native.json`, `.wat`, `.symbols`, `reserved-head-append-sizes.json`,
`reserved-head-append-differential.json`, `reserved-head-append-future.json` and
`reserved-head-append-decision.json`. Production build/disassembly commands use
`npm run build`, `extract-wasm.mjs`, `wasm-dis.exe` and
`direct-native-summary.mjs flat-frontiers-raw reserved-head-append`.
Settings match the preceding [head-chain attempt](head-chain-materialization.md).

The source, glue and distribution were restored before the next hypothesis.
Official root results remain those of the last accepted checkpoint.
