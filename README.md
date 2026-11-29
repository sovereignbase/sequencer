[![npm version](https://img.shields.io/npm/v/@sovereignbase/sequencer)](https://www.npmjs.com/package/@sovereignbase/sequencer)
[![JSR](https://jsr.io/badges/@sovereignbase/sequencer)](https://jsr.io/@sovereignbase/sequencer)
[![CI](https://github.com/sovereignbase/sequencer/actions/workflows/ci.yaml/badge.svg?branch=master)](https://github.com/sovereignbase/sequencer/actions/workflows/ci.yaml)
[![codecov](https://codecov.io/gh/sovereignbase/sequencer/branch/master/graph/badge.svg)](https://codecov.io/gh/sovereignbase/sequencer)
[![license](https://img.shields.io/npm/l/@sovereignbase/sequencer)](https://github.com/sovereignbase/sequencer/blob/master/LICENSE)

# Sequencer

Sequencer provides a total order guarantee for distributed editing. It allows independently operating actors to make concurrent edits and eventually converge on the same state without relying on network arrival order or perfectly synchronized clocks.

> [!NOTE]
> A major update simplifying the public API is coming soon, once all planned features for version 1.x are implemented. This includes attachment support (introduced in v1.3.0), remote data validation, and potentially other features.

## Contents

- [Projection](#projection) · [Usage](#projection-usage) · [Benchmarks](#projection-benchmarks)
- [Tuple mode](#tuple-mode) · [Usage](#tuple-usage) · [Benchmarks](#tuple-benchmarks)
- [Text mode](#text-mode) · [Usage](#text-usage) · [Benchmarks](#text-benchmarks)
- [Packed words](#packed-words) · [Usage](#packed-words-usage) · [Benchmarks](#packed-words-benchmarks)
- [Batch](#batch) · [Usage](#batch-usage) · [Benchmarks](#batch-benchmarks)
- [Attachments](#attachments) · [Usage](#attachment-usage) · [Benchmarks](#attachment-benchmarks)
- [Errors](#errors) · [Tests](#tests)
- [Credits](#credits) · [License](#license)

## Projection

<a id="projection-usage"></a>

### Usage

```ts
import { Projection } from '@sovereignbase/sequencer'

const projectionA = new Projection<string>(1)

const projectionB = new Projection<string>(2)

const insertDelta = projectionA.insert(['Hello World'], 0)
console.log(projectionA.value(0)) // "Hello World"

projectionB.apply(insertDelta)
console.log(projectionB.value(0)) // "Hello World"

const replaceDelta = projectionA.replace(['Hello Dude'], 0, 0)
console.log(projectionA.value(0)) // "Hello Dude"

const replaceAcknowledgement = projectionB.apply(replaceDelta)
console.log(projectionB.value(0)) // "Hello Dude"

projectionA.apply(replaceAcknowledgement?.[1])

const removeDelta = projectionA.remove(0, 0)
console.log(projectionA.value(0)) // undefined

const removeAcknowledgement = projectionB.apply(removeDelta)
console.log(projectionB.value(0)) // undefined

projectionA.apply(removeAcknowledgement?.[1])

const serializable = projectionA.sequence()

const acknowledgements = projectionB.merge(serializable)
projectionA.apply(acknowledgements?.[1])

projectionA.destroy()
projectionB.destroy()
```

<a id="projection-benchmarks"></a>

### Benchmarks

<!-- BEGIN GENERATED:projection:benchmarks -->

2026-11-29T09:20:21.639Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/46246631278)

#### Moderate bundle size

| Format   | Raw (KiB) | Minified (KiB) | Minified + gzip (KiB) |
| -------- | --------: | -------------: | --------------------: |
| ESM      |    225.32 |         181.17 |                 62.85 |
| CommonJS |    225.52 |         183.58 |                 63.14 |

Both bundles include WASM. Terser uses three compression passes; gzip uses level 9.

#### Average throughput during editing to checkpoint

Arithmetic means of 3 runs, in ops/s, from each phase's start to checkpoint.
Strips contain 1–100 Frames (visible entries). Headers show Strip counts and mean Frame counts.

**↑ Scale up (0 → 25,000 Strips)**

| Method / case  | 1,000 Strips<br>50,871 Frames | 5,000 Strips<br>252,214 Frames | 10,000 Strips<br>504,871 Frames | 15,000 Strips<br>758,280 Frames | 20,000 Strips<br>1,010,749 Frames | 25,000 Strips<br>1,264,003 Frames |
| -------------- | ----------------------------: | -----------------------------: | ------------------------------: | ------------------------------: | --------------------------------: | --------------------------------: |
| apply.random   |                       342,510 |                        439,382 |                         459,050 |                         469,522 |                           462,142 |                           457,646 |
| insert.head    |                     1,468,121 |                      1,619,400 |                       1,729,935 |                       1,779,072 |                         1,770,327 |                         1,771,139 |
| insert.random  |                       925,482 |                        951,428 |                         944,047 |                         938,043 |                           883,643 |                           878,386 |
| insert.tail    |                     1,734,755 |                      1,891,769 |                       1,996,039 |                       1,952,044 |                         1,990,364 |                         1,772,746 |
| remove.head    |                             — |                              — |                               — |                               — |                                 — |                                 — |
| remove.random  |                       759,415 |                        732,430 |                         747,815 |                         754,225 |                           757,279 |                           752,467 |
| remove.tail    |                             — |                              — |                               — |                               — |                                 — |                                 — |
| replace.head   |                       626,502 |                        760,957 |                         821,228 |                         829,499 |                           836,277 |                           811,904 |
| replace.random |                       551,991 |                        531,786 |                         540,114 |                         532,575 |                           523,367 |                           509,911 |
| replace.tail   |                       542,019 |                        684,718 |                         757,131 |                         792,276 |                           791,664 |                           804,032 |
| value.head     |                     3,332,485 |                      4,799,327 |                       5,367,828 |                       5,852,691 |                         6,143,962 |                         6,291,429 |
| value.random   |                     2,184,162 |                      1,654,731 |                       1,511,466 |                       1,447,144 |                         1,392,853 |                         1,364,470 |
| value.tail     |                     6,059,707 |                      8,012,531 |                       8,704,911 |                       9,457,746 |                         9,994,421 |                        10,333,561 |

**↓ Scale down (25,000 → 0 Strips)**

| Method / case  | 20,000 Strips<br>1,012,742 Frames | 15,000 Strips<br>755,860 Frames | 10,000 Strips<br>504,103 Frames | 5,000 Strips<br>251,203 Frames | 1,000 Strips<br>51,057 Frames | 0 Strips<br>0 Frames |
| -------------- | --------------------------------: | ------------------------------: | ------------------------------: | -----------------------------: | ----------------------------: | -------------------: |
| apply.random   |                           449,758 |                         459,773 |                         469,815 |                        475,385 |                       489,083 |              493,457 |
| insert.head    |                                 — |                               — |                               — |                              — |                             — |                    — |
| insert.random  |                           739,703 |                         797,901 |                         818,506 |                        858,916 |                       887,667 |              900,870 |
| insert.tail    |                                 — |                               — |                               — |                              — |                             — |                    — |
| remove.head    |                         1,131,969 |                       1,181,210 |                       1,116,392 |                      1,156,911 |                     1,180,814 |            1,186,175 |
| remove.random  |                           739,061 |                         779,094 |                         762,020 |                        796,463 |                       821,443 |              832,500 |
| remove.tail    |                         1,256,598 |                       1,286,445 |                       1,298,225 |                      1,312,331 |                     1,324,474 |            1,329,966 |
| replace.head   |                           711,871 |                         711,430 |                         729,749 |                        728,427 |                       743,817 |              749,362 |
| replace.random |                           500,239 |                         502,179 |                         520,329 |                        536,963 |                       557,896 |              566,939 |
| replace.tail   |                           505,597 |                         384,822 |                         343,203 |                        316,743 |                       348,976 |              357,398 |
| value.head     |                         3,809,606 |                       3,896,681 |                       3,876,121 |                      3,902,506 |                     3,937,104 |            3,971,115 |
| value.random   |                         1,209,402 |                       1,259,564 |                       1,262,581 |                      1,302,120 |                     1,350,867 |            1,380,401 |
| value.tail     |                         5,592,323 |                       5,729,973 |                       5,711,877 |                      5,762,035 |                     5,874,484 |            5,921,588 |

#### API throughput at checkpoint

Checkpoint calls, in ops/s, averaged across runs.

**↑ Scale up (0 → 25,000 Strips)**

| Method                            | 1,000 Strips<br>50,871 Frames | 5,000 Strips<br>252,214 Frames | 10,000 Strips<br>504,871 Frames | 15,000 Strips<br>758,280 Frames | 20,000 Strips<br>1,010,749 Frames | 25,000 Strips<br>1,264,003 Frames |
| --------------------------------- | ----------------------------: | -----------------------------: | ------------------------------: | ------------------------------: | --------------------------------: | --------------------------------: |
| new Projection(actorID, sequence) |                         4,390 |                          1,489 |                             834 |                             575 |                               396 |                               353 |
| sequence()                        |                           593 |                            143 |                              92 |                              77 |                                51 |                                45 |
| values()                          |                           792 |                            225 |                             172 |                             147 |                               117 |                                94 |

**↓ Scale down (25,000 → 0 Strips)**

| Method                            | 20,000 Strips<br>1,012,742 Frames | 15,000 Strips<br>755,860 Frames | 10,000 Strips<br>504,103 Frames | 5,000 Strips<br>251,203 Frames | 1,000 Strips<br>51,057 Frames | 0 Strips<br>0 Frames |
| --------------------------------- | --------------------------------: | ------------------------------: | ------------------------------: | -----------------------------: | ----------------------------: | -------------------: |
| new Projection(actorID, sequence) |                               399 |                             550 |                             801 |                          1,685 |                         7,575 |               48,497 |
| sequence()                        |                                59 |                              69 |                              86 |                            120 |                           185 |               86,884 |
| values()                          |                               117 |                             162 |                             240 |                            516 |                         1,851 |              200,763 |

#### Sequence disk size at checkpoint

Complete exported Sequences, including Footage and acknowledgements. Sizes are in KiB.

**↑ Scale up (0 → 25,000 Strips)**

| Encoding           | 1,000 Strips<br>50,871 Frames | 5,000 Strips<br>252,214 Frames | 10,000 Strips<br>504,871 Frames | 15,000 Strips<br>758,280 Frames | 20,000 Strips<br>1,010,749 Frames | 25,000 Strips<br>1,264,003 Frames |
| ------------------ | ----------------------------: | -----------------------------: | ------------------------------: | ------------------------------: | --------------------------------: | --------------------------------: |
| JSON               |                        277.42 |                       1,619.91 |                        3,262.67 |                        4,933.80 |                          7,105.41 |                          9,264.74 |
| JSON + gzip        |                         14.59 |                          73.46 |                          148.97 |                          226.05 |                            310.71 |                            392.67 |
| MessagePack        |                        164.70 |                         818.91 |                        1,646.03 |                        3,553.60 |                          5,126.26 |                          6,551.31 |
| MessagePack + gzip |                         12.38 |                          61.62 |                          124.79 |                          200.02 |                            263.41 |                            335.04 |

**↓ Scale down (25,000 → 0 Strips)**

| Encoding           | 20,000 Strips<br>1,012,742 Frames | 15,000 Strips<br>755,860 Frames | 10,000 Strips<br>504,103 Frames | 5,000 Strips<br>251,203 Frames | 1,000 Strips<br>51,057 Frames | 0 Strips<br>0 Frames |
| ------------------ | --------------------------------: | ------------------------------: | ------------------------------: | -----------------------------: | ----------------------------: | -------------------: |
| JSON               |                          7,572.33 |                        5,706.88 |                        3,814.59 |                       1,889.68 |                        380.65 |                 0.02 |
| JSON + gzip        |                            326.48 |                          247.29 |                          164.81 |                          79.59 |                         15.97 |                 0.03 |
| MessagePack        |                          5,314.83 |                        3,986.78 |                        2,658.67 |                       1,319.82 |                        266.79 |                 0.01 |
| MessagePack + gzip |                            278.10 |                          209.78 |                          139.97 |                          67.74 |                         13.66 |                 0.03 |

#### Memory usage at checkpoint

One instance after checkpoint compaction and recreation: live native allocation plus retained JS array slots and string code units, in MiB (1,048,576 bytes). Unused WASM capacity is excluded.

**↑ Scale up (0 → 25,000 Strips)**

| Measurement            | 1,000 Strips<br>50,871 Frames | 5,000 Strips<br>252,214 Frames | 10,000 Strips<br>504,871 Frames | 15,000 Strips<br>758,280 Frames | 20,000 Strips<br>1,010,749 Frames | 25,000 Strips<br>1,264,003 Frames |
| ---------------------- | ----------------------------: | -----------------------------: | ------------------------------: | ------------------------------: | --------------------------------: | --------------------------------: |
| Estimated memory (MiB) |                          0.62 |                           3.09 |                            6.19 |                            9.43 |                             12.82 |                             16.28 |

**↓ Scale down (25,000 → 0 Strips)**

| Measurement            | 20,000 Strips<br>1,012,742 Frames | 15,000 Strips<br>755,860 Frames | 10,000 Strips<br>504,103 Frames | 5,000 Strips<br>251,203 Frames | 1,000 Strips<br>51,057 Frames | 0 Strips<br>0 Frames |
| ---------------------- | --------------------------------: | ------------------------------: | ------------------------------: | -----------------------------: | ----------------------------: | -------------------: |
| Estimated memory (MiB) |                             13.34 |                            9.90 |                            7.14 |                           4.08 |                          1.81 |                 1.23 |

Measured on Node 24.22.3, V8 13.6.233.17-node.63,
linux x64, AMD EPYC 9V74 80-Core Processor.
Peer synchronization, encoding and explicit JS process garbage collection are outside API timings.
[Full lifecycle results](benchmark/.results/lifecycle.md) · [Throughput results](benchmark/.results/throughput.md).

<!-- END GENERATED:projection:benchmarks -->

## Tuple mode

<a id="tuple-usage"></a>

### Usage

Each index represents an independent slot. Adding or removing values
never shifts other values. Empty slots return `undefined`.

Omit `maxLength` to allow dynamic growth.

```ts
const tuple = new Projection<string>(1, undefined, { enabled: 1, maxLength: 4 })
tuple.insert(['hello'], 2)
tuple.replace(['world'], 2, 2)
tuple.remove(2, 2)
```

<a id="tuple-benchmarks"></a>

### Benchmarks

<!-- BEGIN GENERATED:tuple:benchmarks -->

2026-11-29T09:22:14.066Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/46246631278)

Arithmetic means of 3 runs. Ordinary Projection versus a static tuple with maxLength. Both contain the same values; replacements preserve the field count.

#### Throughput (ops/s)

| Indices | Method / case   | Projection | Static tuple | Tuple / Projection |
| ------: | --------------- | ---------: | -----------: | -----------------: |
|       2 | create.sequence |    948,538 |      790,082 |              0.83× |
|       2 | batch.insert    |  3,838,997 |    1,318,183 |              0.34× |
|       2 | replace.random  |  1,605,489 |    2,019,706 |              1.26× |
|       2 | apply.replace   |    790,974 |    1,075,463 |              1.36× |
|       2 | value.random    | 39,521,293 |   69,895,718 |              1.77× |
|       4 | create.sequence |    679,432 |      672,034 |              0.99× |
|       4 | batch.insert    |  3,887,540 |    1,135,367 |              0.29× |
|       4 | replace.random  |  1,170,478 |    1,896,122 |              1.62× |
|       4 | apply.replace   |    810,443 |    1,146,076 |              1.41× |
|       4 | value.random    | 31,075,808 |   70,294,011 |              2.26× |
|       8 | create.sequence |    485,849 |      551,138 |              1.13× |
|       8 | batch.insert    |  3,761,365 |      840,519 |              0.22× |
|       8 | replace.random  |  1,139,873 |    2,132,626 |              1.87× |
|       8 | apply.replace   |    796,187 |    1,002,289 |              1.26× |
|       8 | value.random    | 25,632,476 |   71,241,240 |              2.78× |
|     100 | create.sequence |     91,276 |      101,516 |              1.11× |
|     100 | batch.insert    |  3,957,988 |      134,466 |              0.03× |
|     100 | replace.random  |  1,146,622 |    2,004,796 |              1.75× |
|     100 | apply.replace   |    799,898 |    1,017,548 |              1.27× |
|     100 | value.random    | 16,775,973 |   70,865,632 |              4.22× |

#### Memory and encoded size

| Indices | Mode         | Estimated allocated memory (MiB) | MessagePack (KiB) | MessagePack + gzip (KiB) |
| ------: | ------------ | -------------------------------: | ----------------: | -----------------------: |
|       2 | Projection   |                           0.0006 |              0.03 |                     0.04 |
|       2 | Static tuple |                           0.0007 |              0.04 |                     0.05 |
|       4 | Projection   |                           0.0013 |              0.06 |                     0.05 |
|       4 | Static tuple |                           0.0009 |              0.06 |                     0.07 |
|       8 | Projection   |                           0.0022 |              0.12 |                     0.08 |
|       8 | Static tuple |                           0.0013 |              0.10 |                     0.09 |
|     100 | Projection   |                           0.0196 |              0.67 |                     0.57 |
|     100 | Static tuple |                           0.0110 |              0.51 |                     0.35 |

Measured on Node 24.22.3, V8 13.6.233.17-node.63, linux x64, AMD EPYC 9V74 80-Core Processor. Fixtures are hydrated compacted snapshots after one replacement per field. Each case warms up for ≥25 ms and measures ≥50 ms of API time; mutation bursts restart after 4,096 replacements. Batch insertions use 512 fresh instances per burst, constructed outside timing. Peer authoring, encoding, result checks, destruction and explicit JS process garbage collection are outside API timings. Memory estimates are the increase in live native allocator bytes plus retained JS array slots for one instance, including exercised runtime buffers. Unused WASM capacity, JS object headers and referenced payload objects are excluded.

[Full tuple results](benchmark/.results/tuple.md).

<!-- END GENERATED:tuple:benchmarks -->

## Text mode

<a id="text-usage"></a>

### Usage

String inputs retain UTF-16 code units without creating character arrays.
Array results remain the default; `true` requests string Footage.

```ts
const text = new Projection<string>(1)
const gossip = text.insert('Hello', 0)
const replica = new Projection<string>(2)
replica.apply(gossip, true)
const visibleText = replica.values(undefined, undefined, true)
const snapshot = replica.sequence(true)
const restored = new Projection<string>(3, snapshot, undefined, true)
text.destroy()
replica.destroy()
restored.destroy()
```

<a id="text-benchmarks"></a>

### Benchmarks

<!-- BEGIN GENERATED:text:benchmarks -->

2026-11-29T09:22:59.663Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/46246631278)

3 runs; median throughput in ops/s. Sizes are UTF-16 code units.

| Operation            | 1,024 array | 1,024 string | 65,536 array | 65,536 string | 1,048,576 array | 1,048,576 string |
| -------------------- | ----------: | -----------: | -----------: | ------------: | --------------: | ---------------: |
| insert               |     741,846 |    2,782,395 |        4,292 |     2,719,864 |             265 |        2,569,650 |
| insert.append        |      87,949 |      408,643 |          983 |       104,106 |              44 |            2,221 |
| replace              |     427,558 |      836,723 |        3,582 |       842,900 |             237 |          757,400 |
| remove               |   1,219,941 |    1,424,331 |      488,551 |     1,342,760 |         141,757 |        1,304,127 |
| remove.middle        |     758,268 |    1,346,143 |        3,727 |     1,344,631 |             239 |        1,352,213 |
| replace.middle       |     591,568 |    1,028,984 |        3,677 |       979,974 |             267 |          978,504 |
| apply                |   1,394,022 |    1,347,845 |    1,121,995 |     1,429,877 |       1,313,302 |        1,324,589 |
| apply.array          |   2,194,693 |      642,057 |    2,001,106 |         4,178 |       2,163,971 |              270 |
| concurrent.apply     |      31,833 |      411,883 |          375 |         9,328 |              22 |              541 |
| merge                |     533,598 |    1,090,054 |        4,325 |     1,065,962 |             258 |        1,106,400 |
| create               |     419,502 |      900,044 |        4,324 |     1,036,917 |             264 |        1,039,327 |
| value.random         |  27,051,375 |   29,787,507 |   30,718,363 |    24,792,486 |      33,419,854 |       25,449,544 |
| values.range         |  14,094,082 |   10,753,840 |   14,011,339 |    10,362,956 |      14,798,149 |       10,346,927 |
| values.array         |   1,308,409 |      938,974 |        4,525 |         4,382 |             264 |              258 |
| values.text          |     136,387 |   23,315,131 |        1,717 |    19,830,550 |             106 |       20,819,524 |
| sequence.array       |     904,119 |      759,637 |        4,014 |         4,246 |             255 |              259 |
| sequence.text        |     176,256 |    8,361,229 |        2,953 |     7,526,556 |              39 |        7,256,677 |
| sequence.edited.text |     189,058 |    4,625,397 |        3,181 |     4,561,348 |              42 |        4,820,335 |
| sequence.masked.text |     159,947 |      448,982 |        3,064 |       433,724 |              42 |          436,312 |

Encoded snapshots use string Footage in both representations.

#### Memory and encoded size

| UTF-16 code units | Representation | Estimated MiB | Snapshot MessagePack KiB | Snapshot gzip KiB | Gossip MessagePack KiB | Gossip gzip KiB |
| ----------------: | -------------- | ------------: | -----------------------: | ----------------: | ---------------------: | --------------: |
|              1024 | array          |        0.0082 |                     1.02 |              0.05 |                   2.02 |            0.05 |
|              1024 | string         |        0.0023 |                     1.02 |              0.05 |                   1.02 |            0.05 |
|             65536 | array          |        0.5004 |                    64.02 |              0.12 |                 128.02 |            0.18 |
|             65536 | string         |        0.1254 |                    64.02 |              0.12 |                  64.02 |            0.12 |
|           1048576 | array          |        8.0004 |                  1024.02 |              1.05 |                2048.02 |            2.05 |
|           1048576 | string         |        2.0004 |                  1024.02 |              1.05 |                1024.02 |            1.05 |

Measured on Node 24.22.3, V8 13.6.233.17-node.63, linux x64, AMD EPYC 9V74 80-Core Processor. Splitting and text assembly are included where required; peer preparation, encoding and explicit JS process garbage collection are outside API timings.

[Full text results](benchmark/.results/text.md).

<!-- END GENERATED:text:benchmarks -->

## Packed words

<a id="packed-words-usage"></a>

### Usage

Unpacked words remain the default. The optional final `binaryEncode` argument
returns `Uint8Array` metadata for binary serializers such as MessagePack.
Footage keeps its existing array or string representation.

```ts
const projection = new Projection<string>(1)
const gossip = projection.insert('Hello', 0, true)
const snapshot = projection.sequence(true, true)
const replica = new Projection<string>(2, snapshot, undefined, true)
replica.apply(projection.remove(0, 0, true), true, true)
projection.destroy()
replica.destroy()
```

<a id="packed-words-benchmarks"></a>

### Benchmarks

<!-- BEGIN GENERATED:words:benchmarks -->

2026-11-29T09:24:25.960Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/46246631278)

3 runs, 6,000 edits. Median results; string Footage in both modes.

| Workload   | Words    | Snapshot KiB | Snapshot gzip KiB | Mean update B | Encode ops/s | Load ops/s | Receive batches/s |
| ---------- | -------- | -----------: | ----------------: | ------------: | -----------: | ---------: | ----------------: |
| append     | unpacked |         5.90 |              3.61 |         22.88 |       66,408 |    260,655 |               492 |
| append     | packed   |         5.90 |              3.61 |         13.98 |       68,228 |    295,787 |               553 |
| prepend    | unpacked |        40.07 |             18.07 |         22.94 |        3,298 |      1,251 |               388 |
| prepend    | packed   |         5.90 |              3.62 |         13.99 |       64,224 |      2,354 |               411 |
| random     | unpacked |       138.05 |             57.31 |         39.88 |          892 |        292 |               140 |
| random     | packed   |        49.58 |             35.37 |         23.45 |       41,633 |        708 |               192 |
| concurrent | unpacked |        92.22 |             42.76 |         32.34 |        1,226 |        366 |               175 |
| concurrent | packed   |        38.94 |             28.21 |         20.71 |       40,635 |        774 |               218 |

Measured on Node 24.22.3, V8 13.6.233.17-node.63, linux x64, AMD EPYC 9V74 80-Core Processor. Random and concurrent workloads mix insertion, removal and replacement. Concurrent authors edit independent views. Sizes use MessagePack; updates are encoded individually. Load includes decoding and construction. Receive includes decoding and applying one complete edit batch. Preparation, checks, destruction and explicit JS process garbage collection are outside timings.

[Full words results](benchmark/.results/words.md).

<!-- END GENERATED:words:benchmarks -->

## Batch

Collect local edits into one packed Gossip. Edits are immediately visible;
Footage stays in JavaScript.

<a id="batch-usage"></a>

### Usage

```ts
const projection = new Projection<string>(1)
const peer = new Projection<string>(2)
projection.apply([[1], [2]])
peer.apply([[1], [2]])
const gossip = projection.batch((edit) => {
  edit.insert('hello', 0)
  edit.replace('H', 0, 0)
})
const result = peer.apply(gossip, true, true)
projection.apply(result?.[1] ?? [])
projection.destroy()
peer.destroy()
```

<a id="batch-benchmarks"></a>

### Benchmarks

<!-- BEGIN GENERATED:batch:benchmarks -->

2026-11-29T09:24:44.889Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/46246631278)

3 runs, 6,000 edits per author. Concurrent authors edit independent views; causal authors exchange history before the second author edits. Median results.

| Workload              | Mode       | Author edits/s | Apply edits/s | Receive edits/s | Update/author KiB | Document KiB | Memory MiB |
| --------------------- | ---------- | -------------: | ------------: | --------------: | ----------------: | -----------: | ---------: |
| append                | individual |      2,577,136 |     3,466,002 |       1,701,887 |             76.05 |         5.99 |      0.012 |
| append                | batch      |      2,422,571 |   533,001,688 |     470,994,584 |              5.88 |         5.99 |      0.012 |
| prepend               | individual |      1,723,622 |     2,239,984 |       1,873,147 |             76.11 |         5.99 |      0.896 |
| prepend               | batch      |      2,287,276 |     4,487,820 |       4,034,357 |              5.89 |         5.99 |      0.896 |
| random.characters     | individual |      1,427,837 |     1,526,377 |       1,551,711 |             82.09 |        28.31 |      0.917 |
| random.characters     | batch      |      1,003,668 |     2,490,632 |       2,559,071 |             22.95 |        28.31 |      0.917 |
| random.words          | individual |      1,344,438 |     1,421,947 |       1,434,881 |            125.68 |        73.88 |      0.991 |
| random.words          | batch      |      1,448,932 |     2,379,530 |       2,292,308 |             59.71 |        73.88 |      0.991 |
| concurrent.characters | individual |      1,640,046 |     1,773,293 |       1,512,917 |             82.04 |        56.41 |      1.834 |
| concurrent.characters | batch      |      1,592,824 |     2,444,864 |       2,119,307 |             22.92 |        56.41 |      1.834 |
| concurrent.words      | individual |      1,662,349 |     1,779,661 |       1,312,946 |            125.74 |       147.81 |      1.981 |
| concurrent.words      | batch      |      1,687,693 |     2,278,659 |       1,947,085 |             59.79 |       147.81 |      1.981 |
| concurrent.mixed      | individual |      1,069,527 |     1,389,916 |       1,057,986 |            154.61 |        97.82 |      1.505 |
| concurrent.mixed      | batch      |      1,276,012 |     1,740,386 |       1,549,997 |             56.87 |        97.82 |      1.505 |
| causal.characters     | individual |      1,541,246 |     1,971,008 |       1,244,912 |             88.96 |        63.81 |      1.842 |
| causal.characters     | batch      |      1,599,163 |     2,385,757 |       2,084,412 |             23.18 |        63.81 |      1.842 |
| causal.words          | individual |      1,463,183 |     1,647,529 |       1,373,532 |            135.13 |       156.41 |      1.989 |
| causal.words          | batch      |      1,611,129 |     2,215,068 |       1,932,022 |             60.68 |       156.41 |      1.989 |
| causal.mixed          | individual |      1,025,913 |     1,231,771 |       1,040,580 |            161.05 |       103.75 |      1.509 |
| causal.mixed          | batch      |      1,205,910 |     1,662,864 |       1,505,392 |             57.34 |       103.75 |      1.509 |

Measured on Node 24.22.3, V8 13.6.233.17-node.63, linux x64, AMD EPYC 9V74 80-Core Processor. Both modes group each author's binary Gossip into one MessagePack message. Batch Footage is uncompressed. Receive includes MessagePack decoding; apply excludes it. Document size follows complete acknowledgement exchange. Memory estimates use one receiver recreated from that compact checkpoint in a fresh runtime, excluding the author runtime. Preparation, verification, destruction and explicit JS process garbage collection are outside timings.

[Full batch results](benchmark/.results/batch.md).

<!-- END GENERATED:batch:benchmarks -->

## Attachments

<a id="attachment-usage"></a>

### Usage

```ts
const text = new Projection<string, { bold: boolean }>(
  1,
  undefined,
  undefined,
  true,
  { enabled: true, inherited: true }
)

const insertion = text.insert('Hello', 0, true, { bold: true })
text.insert('!', text.length()) // inherits bold
const replacement = text.replace('h', 0, 0, true, { bold: false })
console.log(text.attachments()) // [start, exclusiveEnd, attachment] ranges
console.log(text.value(1, true)) // ['e', { bold: true }]
for (const [content, attachment] of text.values(0, 4, true, true)) {
  console.log(content, attachment)
}

const snapshot = text.sequence(true, true)
const restored = new Projection<string, { bold: boolean }>(
  2,
  snapshot,
  undefined,
  true
)

text.destroy()
restored.destroy()
```

Attachments belong to their inserted Footage and follow its fragments through
deletion and compaction. Replacements supply the new Footage's attachment.
`inherited` uses the preceding Frame when a local insertion or replacement omits
an explicit value; at index 0 it uses the current first Frame instead.
Different attachments keep consecutive Insertions separate.

Splices have exactly these forms:

```text
[start, end]
[start, end, footage]
[start, end, footage, attachment]
```

Missing attachments omit the field. The conditional `[]` in the TypeScript tuple
declaration means no additional field, not an empty attachment payload.

`value(at, true)` returns `[value, attachment?]`. The fourth `values()` argument
returns consecutive `[values, attachment?]` segments in one read, without indices.
Each segment contains an array, or text when `stringEncode` is true. Both methods
keep their ordinary return values without the flag; absent attachments omit the
field.

Gossip carries an optional attachment directly. Packed batches and snapshots use
one flat attachment array with its positions in the words. The array is omitted
when empty. Snapshot hydration restores attachment mode and inheritance; explicit
constructor options override inheritance. Ordinary Projections retain their
existing two-field snapshots.

<a id="attachment-benchmarks"></a>

### Benchmarks

<!-- BEGIN GENERATED:attachments:benchmarks -->

2026-11-29T09:24:52.583Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/46246631278)

3 runs; median throughput in ops/s. One attachment value per range, not per Frame.

| Frames | Operation            |  disabled |   enabled | single.range |    ranges |
| -----: | -------------------- | --------: | --------: | -----------: | --------: |
|    100 | insert               | 1,258,461 | 1,288,478 |    1,247,455 | 1,047,041 |
|    100 | replace              |   536,016 |   519,392 |      498,510 |   639,482 |
|    100 | remove               |   791,840 |   800,250 |      780,699 |   678,656 |
|    100 | apply                |   811,985 |   698,241 |      556,080 |   659,415 |
|    100 | sequence             | 1,738,485 | 1,273,216 |      650,355 |   580,007 |
|    100 | create               |   683,097 |   531,035 |      313,322 |   322,312 |
|    100 | create.empty         | 2,242,472 |   801,055 |      795,823 |   858,092 |
|    100 | attachments          | 5,822,574 | 4,122,622 |    2,456,151 | 2,125,061 |
|    100 | value.attached       | 4,251,821 | 3,483,815 |    3,520,983 | 3,387,921 |
|    100 | values.attached      | 1,893,653 | 2,082,473 |      588,571 |   575,388 |
|    100 | values.attached.text | 3,731,491 | 2,154,114 |    2,548,118 | 1,534,307 |
|   6000 | insert               | 1,274,761 | 1,283,768 |    1,148,329 |   584,226 |
|   6000 | replace              |   528,328 |   581,534 |      572,666 |   373,324 |
|   6000 | remove               |   798,116 |   872,876 |      860,897 |   562,785 |
|   6000 | apply                |   752,486 |   550,035 |      664,802 |   432,306 |
|   6000 | sequence             | 1,579,569 | 1,206,957 |    1,025,925 |    31,031 |
|   6000 | create               |   700,643 |   384,160 |      435,990 |    60,821 |
|   6000 | create.empty         | 2,410,897 |   683,396 |      726,313 |   643,594 |
|   6000 | attachments          | 5,675,355 | 3,952,733 |    2,609,014 |   171,819 |
|   6000 | value.attached       | 2,984,391 | 3,609,571 |    2,881,405 | 3,549,563 |
|   6000 | values.attached      |   128,522 |   133,121 |       13,172 |    13,655 |
|   6000 | values.attached.text | 2,601,106 | 2,099,985 |    3,132,296 |   107,213 |

| Frames | Mode         | Estimated MiB | Snapshot KiB | Snapshot gzip KiB | Update bytes |
| -----: | ------------ | ------------: | -----------: | ----------------: | -----------: |
|    100 | disabled     |        0.0006 |         0.11 |              0.04 |           13 |
|    100 | enabled      |        0.0006 |         0.12 |              0.04 |           13 |
|    100 | single.range |        0.0007 |         0.12 |              0.04 |           13 |
|    100 | ranges       |        0.0010 |         0.13 |              0.06 |           14 |
|   6000 | disabled     |        0.0119 |         5.88 |              0.07 |           14 |
|   6000 | enabled      |        0.0119 |         5.88 |              0.07 |           14 |
|   6000 | single.range |        0.0119 |         5.88 |              0.07 |           14 |
|   6000 | ranges       |        0.0242 |         6.08 |              0.09 |           15 |

Measured on Node 24.22.3, V8 13.6.233.17-node.63, linux x64, AMD EPYC 9V74 80-Core Processor. Payloads, transport encoding and explicit JS process garbage collection are outside API timings. Memory estimates cover one instance’s native allocation and JS binding slots, excluding application-owned attachment payloads.

[Full attachment results](benchmark/.results/attachments.md).

<!-- END GENERATED:attachments:benchmarks -->

## Errors

| Code                      | Meaning                                                             |
| ------------------------- | ------------------------------------------------------------------- |
| `PROJECTION_DESTROYED`    | An operation was called after the Projection was destroyed.         |
| `BATCH_CLOSED`            | An editor was used after its batch callback finished.               |
| `NATIVE_OPERATION_FAILED` | The native runtime reported an initialization or operation failure. |
| `STRING_ENCODING_FAILED`  | Footage concatenation as text failed.                               |
| `INVALID_ATTACHMENTS`     | Snapshot attachment metadata is invalid or explicitly disabled.     |
| `UNKNOWN_ERROR`           | All other errors.                                                   |

Invalid input to `apply()` or `merge()` returns `undefined` instead of throwing.

## Tests

### Behaviour guaranteed by excessive tests

2026-11-29T09:20:05.779Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/46246631278)

The latest verification passed 463 Vitest tests and 171 compatibility checks.
The configured 100% coverage threshold is met (100% statements, 100% branches, 100% functions, 100% lines).
See the [test suites](test/README.md) and
[automated test report](https://sovereignbase.dev/sequencer/tests/).

### Works everywhere where JavaScript and Wasm works

2026-11-29T09:20:05.785Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/46246631278)

Runtimes covered by the latest compatibility verification:

- Node.js, ESM: passed
- Node.js, CommonJS: passed
- Deno: passed
- Bun: passed
- Edge Runtime: passed
- Cloudflare Workers through workerd: passed
- Chromium browser windows: passed
- Firefox browser windows: passed
- WebKit browser windows: passed

### Tested realtime and offline text editing behaviour examples

- [Online and offline editors](test/convergence/delivery/offline_realtime_editing/README.md): six editors converge through delayed, reversed and shuffled delivery, including offline changes arriving during online editing.
- [Concurrent replacements](test/convergence/delivery/concurrent_replacement_delivery/README.md): independent replacement histories retain the same surviving content across delivery orders.
- [Restart and redelivery](test/convergence/persistence/restart_redelivery/README.md): stored Sequences preserve visible content through hydration, duplicate delivery and further edits.
- [Peer-to-peer fanout](test/integration/fanout_peer_to_peer/README.md): independently editing browser peers synchronize through BroadcastChannel.
- [WebSocket fanout](test/integration/fanout_websocket/README.md): three browser peers converge through a stateless JSON Gossip relay.

## Credits

This could not have been made without years of work from many great engineers of many great projects, to mention a few:

- [AUTOMERGE](https://github.com/automerge)

- [YJS](https://github.com/yjs)

- [DIAMOND TYPES](https://github.com/josephg/diamond-types)

## License

Licensed under the Apache License, Version 2.0.

Copyright © 2026 Sovereignbase.
