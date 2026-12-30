<!-- BEGIN GENERATED:badges -->

[![npm](https://img.shields.io/npm/v/@sovereignbase/sequencer?logo=npm&logoColor=white&color=CB3837)](https://www.npmjs.com/package/@sovereignbase/sequencer)
[![JSR](https://jsr.io/badges/@sovereignbase/sequencer)](https://jsr.io/@sovereignbase/sequencer)
[![GitHub](https://img.shields.io/static/v1?label=GitHub&message=1.x&color=181717&logo=github&logoColor=white)](https://github.com/sovereignbase/sequencer/tree/1.x)
[![CI status](https://github.com/sovereignbase/sequencer/actions/workflows/ci.yaml/badge.svg?branch=1.x)](https://github.com/sovereignbase/sequencer/actions/workflows/ci.yaml?query=branch%3A1.x)
[![Vitest](https://img.shields.io/badge/Vitest-Test%20report-6E9F18?logo=vitest)](https://sovereignbase.dev/sequencer/tests/)
[![Coverage](https://codecov.io/gh/sovereignbase/sequencer/branch/1.x/graph/badge.svg)](https://app.codecov.io/gh/sovereignbase/sequencer/tree/1.x)
[![License](https://img.shields.io/static/v1?label=License&message=Apache-2.0&color=blue)](https://github.com/sovereignbase/sequencer/blob/1.x/LICENSE)

<!-- END GENERATED:badges -->

# Sequencer

Sequencer provides a total order guarantee for distributed editing. It allows independently operating actors to make concurrent edits and eventually converge on the same state without relying on network arrival order or perfectly synchronized clocks.

> [!NOTE]
> Version 1.x is community maintained. Backward-compatible contributions are
> welcome. Branch from `1.x` using `1.x-{type}/detail` and open pull requests
> against `1.x`. See [Contributing](CONTRIBUTING.md).

## Contents

- [Projection](#projection) · [Usage](#projection-usage) · [Benchmarks](#projection-benchmarks)
- [Tuple mode](#tuple-mode) · [Usage](#tuple-usage) · [Benchmarks](#tuple-benchmarks)
- [Text mode](#text-mode) · [Usage](#text-usage) · [Benchmarks](#text-benchmarks)
- [Packed words](#packed-words) · [Usage](#packed-words-usage) · [Benchmarks](#packed-words-benchmarks)
- [Batch](#batch) · [Usage](#batch-usage) · [Benchmarks](#batch-benchmarks)
- [Attachments](#attachments) · [Usage](#attachment-usage) · [Benchmarks](#attachment-benchmarks)
- [Validation](#validation) · [Errors](#errors) · [Tests](#tests)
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

2026-12-30T01:30:28.004Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/52654515975)

#### Moderate bundle size

| Format   | Raw (KiB) | Minified (KiB) | Minified + gzip (KiB) |
| -------- | --------: | -------------: | --------------------: |
| ESM      |    230.20 |         182.19 |                 63.14 |
| CommonJS |    230.43 |         185.11 |                 63.49 |

Both bundles include WASM. Terser uses three compression passes; gzip uses level 9.

#### Average throughput during editing to checkpoint

Arithmetic means of 3 runs, in ops/s, from each phase's start to checkpoint.
Strips contain 1–100 Frames (visible entries). Headers show Strip counts and mean Frame counts.

**↑ Scale up (0 → 25,000 Strips)**

| Method / case  | 1,000 Strips<br>50,871 Frames | 5,000 Strips<br>252,214 Frames | 10,000 Strips<br>504,871 Frames | 15,000 Strips<br>758,280 Frames | 20,000 Strips<br>1,010,749 Frames | 25,000 Strips<br>1,264,003 Frames |
| -------------- | ----------------------------: | -----------------------------: | ------------------------------: | ------------------------------: | --------------------------------: | --------------------------------: |
| apply.random   |                       513,387 |                        504,123 |                         499,156 |                         500,890 |                           492,802 |                           486,047 |
| insert.head    |                     1,723,230 |                      1,913,411 |                       2,019,506 |                       2,081,438 |                         2,083,771 |                         2,093,363 |
| insert.random  |                       975,215 |                        955,768 |                         909,565 |                         893,011 |                           839,382 |                           838,397 |
| insert.tail    |                     1,896,427 |                      2,185,005 |                       2,268,833 |                       2,139,477 |                         2,187,308 |                         1,949,123 |
| remove.head    |                             — |                              — |                               — |                               — |                                 — |                                 — |
| remove.random  |                       951,504 |                        804,112 |                         778,063 |                         769,410 |                           772,104 |                           768,797 |
| remove.tail    |                             — |                              — |                               — |                               — |                                 — |                                 — |
| replace.head   |                       646,917 |                        803,785 |                         886,726 |                         901,398 |                           889,050 |                           865,244 |
| replace.random |                       670,302 |                        609,649 |                         603,341 |                         584,586 |                           577,081 |                           564,583 |
| replace.tail   |                       746,133 |                        793,375 |                         854,766 |                         889,440 |                           883,075 |                           881,451 |
| value.head     |                     3,618,019 |                      4,713,219 |                       5,292,350 |                       5,753,919 |                         6,047,342 |                         6,239,839 |
| value.random   |                     1,789,587 |                      1,379,863 |                       1,258,394 |                       1,213,582 |                         1,187,970 |                         1,174,300 |
| value.tail     |                     7,267,820 |                      8,260,283 |                       8,815,387 |                       9,421,860 |                         9,856,285 |                        10,132,855 |

**↓ Scale down (25,000 → 0 Strips)**

| Method / case  | 20,000 Strips<br>1,012,742 Frames | 15,000 Strips<br>755,860 Frames | 10,000 Strips<br>504,103 Frames | 5,000 Strips<br>251,203 Frames | 1,000 Strips<br>51,057 Frames | 0 Strips<br>0 Frames |
| -------------- | --------------------------------: | ------------------------------: | ------------------------------: | -----------------------------: | ----------------------------: | -------------------: |
| apply.random   |                           508,557 |                         492,357 |                         498,192 |                        494,172 |                       506,848 |              511,895 |
| insert.head    |                                 — |                               — |                               — |                              — |                             — |                    — |
| insert.random  |                           742,604 |                         744,916 |                         756,454 |                        778,872 |                       801,213 |              814,383 |
| insert.tail    |                                 — |                               — |                               — |                              — |                             — |                    — |
| remove.head    |                         1,384,258 |                       1,379,346 |                       1,257,961 |                      1,292,142 |                     1,318,797 |            1,324,892 |
| remove.random  |                           821,044 |                         809,612 |                         808,313 |                        833,390 |                       856,627 |              869,188 |
| remove.tail    |                         1,225,608 |                       1,295,431 |                       1,343,662 |                      1,388,703 |                     1,421,347 |            1,431,615 |
| replace.head   |                           867,187 |                         809,285 |                         827,706 |                        833,013 |                       842,324 |              850,586 |
| replace.random |                           600,896 |                         554,423 |                         571,512 |                        580,433 |                       597,248 |              607,185 |
| replace.tail   |                           422,125 |                         258,098 |                         247,586 |                        251,183 |                       283,801 |              291,896 |
| value.head     |                         3,747,205 |                       3,590,567 |                       3,606,309 |                      3,608,897 |                     3,606,625 |            3,627,847 |
| value.random   |                         1,161,298 |                       1,108,168 |                       1,117,619 |                      1,131,328 |                     1,165,923 |            1,190,742 |
| value.tail     |                         5,386,387 |                       5,278,956 |                       5,323,191 |                      5,329,448 |                     5,383,743 |            5,441,106 |

#### API throughput at checkpoint

Checkpoint calls, in ops/s, averaged across runs.

**↑ Scale up (0 → 25,000 Strips)**

| Method                            | 1,000 Strips<br>50,871 Frames | 5,000 Strips<br>252,214 Frames | 10,000 Strips<br>504,871 Frames | 15,000 Strips<br>758,280 Frames | 20,000 Strips<br>1,010,749 Frames | 25,000 Strips<br>1,264,003 Frames |
| --------------------------------- | ----------------------------: | -----------------------------: | ------------------------------: | ------------------------------: | --------------------------------: | --------------------------------: |
| new Projection(actorID, sequence) |                         5,778 |                          1,734 |                             951 |                             632 |                               447 |                               346 |
| sequence()                        |                         1,269 |                            270 |                             165 |                             125 |                                76 |                                65 |
| values()                          |                         1,520 |                            465 |                             253 |                             192 |                               147 |                               121 |

**↓ Scale down (25,000 → 0 Strips)**

| Method                            | 20,000 Strips<br>1,012,742 Frames | 15,000 Strips<br>755,860 Frames | 10,000 Strips<br>504,103 Frames | 5,000 Strips<br>251,203 Frames | 1,000 Strips<br>51,057 Frames | 0 Strips<br>0 Frames |
| --------------------------------- | --------------------------------: | ------------------------------: | ------------------------------: | -----------------------------: | ----------------------------: | -------------------: |
| new Projection(actorID, sequence) |                               409 |                             555 |                             894 |                          1,785 |                         7,785 |               43,512 |
| sequence()                        |                                96 |                             119 |                             151 |                            211 |                           384 |               76,568 |
| values()                          |                               148 |                             196 |                             295 |                            585 |                         2,297 |              204,550 |

#### Sequence disk size at checkpoint

Complete exported Sequences, including Footage and acknowledgements. Sizes are in KiB.

**↑ Scale up (0 → 25,000 Strips)**

| Encoding           | 1,000 Strips<br>50,871 Frames | 5,000 Strips<br>252,214 Frames | 10,000 Strips<br>504,871 Frames | 15,000 Strips<br>758,280 Frames | 20,000 Strips<br>1,010,749 Frames | 25,000 Strips<br>1,264,003 Frames |
| ------------------ | ----------------------------: | -----------------------------: | ------------------------------: | ------------------------------: | --------------------------------: | --------------------------------: |
| JSON               |                        277.64 |                       1,619.35 |                        3,262.95 |                        4,930.64 |                          7,108.57 |                          9,268.79 |
| JSON + gzip        |                         14.59 |                          73.45 |                          148.88 |                          226.01 |                            310.81 |                            392.71 |
| MessagePack        |                        164.81 |                         818.92 |                        1,643.72 |                        3,551.20 |                          5,125.02 |                          6,550.64 |
| MessagePack + gzip |                         12.38 |                          61.63 |                          124.79 |                          200.18 |                            263.57 |                            335.15 |

**↓ Scale down (25,000 → 0 Strips)**

| Encoding           | 20,000 Strips<br>1,012,742 Frames | 15,000 Strips<br>755,860 Frames | 10,000 Strips<br>504,103 Frames | 5,000 Strips<br>251,203 Frames | 1,000 Strips<br>51,057 Frames | 0 Strips<br>0 Frames |
| ------------------ | --------------------------------: | ------------------------------: | ------------------------------: | -----------------------------: | ----------------------------: | -------------------: |
| JSON               |                          7,578.24 |                        5,704.00 |                        3,808.42 |                       1,888.96 |                        381.22 |                 0.02 |
| JSON + gzip        |                            326.70 |                          247.15 |                          164.74 |                          79.66 |                         15.96 |                 0.03 |
| MessagePack        |                          5,314.50 |                        3,986.64 |                        2,658.63 |                       1,319.82 |                        266.79 |                 0.01 |
| MessagePack + gzip |                            278.15 |                          209.79 |                          139.95 |                          67.74 |                         13.65 |                 0.03 |

#### Memory usage at checkpoint

One instance after checkpoint compaction and recreation: live native allocation plus retained JS array slots and string code units, in MiB (1,048,576 bytes). Unused WASM capacity is excluded.

**↑ Scale up (0 → 25,000 Strips)**

| Measurement            | 1,000 Strips<br>50,871 Frames | 5,000 Strips<br>252,214 Frames | 10,000 Strips<br>504,871 Frames | 15,000 Strips<br>758,280 Frames | 20,000 Strips<br>1,010,749 Frames | 25,000 Strips<br>1,264,003 Frames |
| ---------------------- | ----------------------------: | -----------------------------: | ------------------------------: | ------------------------------: | --------------------------------: | --------------------------------: |
| Estimated memory (MiB) |                          0.62 |                           3.09 |                            6.19 |                            9.34 |                             12.44 |                             16.03 |

**↓ Scale down (25,000 → 0 Strips)**

| Measurement            | 20,000 Strips<br>1,012,742 Frames | 15,000 Strips<br>755,860 Frames | 10,000 Strips<br>504,103 Frames | 5,000 Strips<br>251,203 Frames | 1,000 Strips<br>51,057 Frames | 0 Strips<br>0 Frames |
| ---------------------- | --------------------------------: | ------------------------------: | ------------------------------: | -----------------------------: | ----------------------------: | -------------------: |
| Estimated memory (MiB) |                             13.09 |                            9.65 |                            6.89 |                           3.83 |                          1.56 |                 0.98 |

Measured on Node 24.24.0, V8 13.6.233.17-node.66,
linux x64, Intel(R) Xeon(R) 6975P-C.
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

2026-12-30T01:32:06.037Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/52654515975)

Arithmetic means of 3 runs. Ordinary Projection versus a static tuple with maxLength. Both contain the same values; replacements preserve the field count.

#### Throughput (ops/s)

| Indices | Method / case   | Projection | Static tuple | Tuple / Projection |
| ------: | --------------- | ---------: | -----------: | -----------------: |
|       2 | create.sequence |  1,456,408 |    1,350,691 |              0.93× |
|       2 | batch.insert    |  4,512,962 |    1,825,342 |              0.40× |
|       2 | replace.random  |  2,066,439 |    2,654,100 |              1.28× |
|       2 | apply.replace   |  1,129,634 |    1,557,847 |              1.38× |
|       2 | value.random    | 44,971,090 |   90,291,629 |              2.01× |
|       4 | create.sequence |  1,055,072 |    1,092,298 |              1.04× |
|       4 | batch.insert    |  4,475,962 |    1,423,318 |              0.32× |
|       4 | replace.random  |  1,597,033 |    2,687,914 |              1.68× |
|       4 | apply.replace   |    998,633 |    1,676,835 |              1.68× |
|       4 | value.random    | 32,337,552 |   88,690,991 |              2.74× |
|       8 | create.sequence |    770,066 |      816,027 |              1.06× |
|       8 | batch.insert    |  4,528,444 |    1,070,682 |              0.24× |
|       8 | replace.random  |  1,492,032 |    2,695,653 |              1.81× |
|       8 | apply.replace   |    972,559 |    1,686,463 |              1.73× |
|       8 | value.random    | 24,747,855 |   88,511,840 |              3.58× |
|     100 | create.sequence |    128,362 |      133,090 |              1.04× |
|     100 | batch.insert    |  4,519,686 |      161,551 |              0.04× |
|     100 | replace.random  |  1,521,816 |    2,618,818 |              1.72× |
|     100 | apply.replace   |    991,866 |    1,675,760 |              1.69× |
|     100 | value.random    | 16,752,176 |   88,753,314 |              5.30× |

#### Memory and encoded size

| Indices | Mode         | Estimated allocated memory (MiB) | MessagePack (KiB) | MessagePack + gzip (KiB) |
| ------: | ------------ | -------------------------------: | ----------------: | -----------------------: |
|       2 | Projection   |                           0.0006 |              0.03 |                     0.04 |
|       2 | Static tuple |                           0.0007 |              0.04 |                     0.05 |
|       4 | Projection   |                           0.0013 |              0.06 |                     0.05 |
|       4 | Static tuple |                           0.0009 |              0.06 |                     0.07 |
|       8 | Projection   |                           0.0021 |              0.12 |                     0.08 |
|       8 | Static tuple |                           0.0013 |              0.10 |                     0.09 |
|     100 | Projection   |                           0.0196 |              0.67 |                     0.57 |
|     100 | Static tuple |                           0.0110 |              0.51 |                     0.35 |

Measured on Node 24.24.0, V8 13.6.233.17-node.66, linux x64, Intel(R) Xeon(R) 6975P-C. Fixtures are hydrated compacted snapshots after one replacement per field. Each case warms up for ≥25 ms and measures ≥50 ms of API time; mutation bursts restart after 4,096 replacements. Batch insertions use 512 fresh instances per burst, constructed outside timing. Peer authoring, encoding, result checks, destruction and explicit JS process garbage collection are outside API timings. Memory estimates are the increase in live native allocator bytes plus retained JS array slots for one instance, including exercised runtime buffers. Unused WASM capacity, JS object headers and referenced payload objects are excluded.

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

2026-12-30T01:32:47.823Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/52654515975)

3 runs; median throughput in ops/s. Sizes are UTF-16 code units.

| Operation            | 1,024 array | 1,024 string | 65,536 array | 65,536 string | 1,048,576 array | 1,048,576 string |
| -------------------- | ----------: | -----------: | -----------: | ------------: | --------------: | ---------------: |
| insert               |     933,648 |    3,897,621 |        4,876 |     3,105,388 |             309 |        4,402,523 |
| insert.append        |     103,556 |      482,516 |        1,181 |       159,144 |              56 |            2,467 |
| replace              |     663,700 |    1,254,001 |        5,033 |     1,309,890 |             347 |        1,181,086 |
| remove               |   1,877,705 |    2,118,384 |      925,074 |     2,045,336 |         146,620 |        1,855,310 |
| remove.middle        |   1,029,487 |    1,859,346 |        5,560 |     1,886,606 |             251 |        1,968,833 |
| replace.middle       |     766,134 |    1,403,087 |        5,381 |     1,322,887 |             308 |        1,341,688 |
| apply                |   1,933,190 |    1,922,895 |    2,212,015 |     1,972,044 |       1,848,332 |        1,897,217 |
| apply.array          |   3,066,269 |      924,114 |    2,852,017 |         4,768 |       2,479,382 |              302 |
| concurrent.apply     |      32,680 |      556,046 |          398 |         9,404 |              22 |              654 |
| merge                |     690,925 |    1,298,518 |        5,354 |     1,339,115 |             340 |        1,459,294 |
| create               |     760,685 |    1,526,437 |        5,674 |     1,721,569 |             369 |        1,650,652 |
| value.random         |  37,224,995 |   35,325,905 |   31,785,186 |    27,829,785 |      48,327,265 |       36,210,075 |
| values.range         |  11,547,663 |   11,113,651 |   14,892,591 |    11,497,744 |      17,877,761 |        8,879,913 |
| values.array         |   2,124,263 |    1,281,831 |        5,043 |         4,925 |             302 |              300 |
| values.text          |     159,964 |   26,096,392 |        1,990 |    25,083,606 |             121 |       28,017,464 |
| sequence.array       |   1,622,540 |    1,246,552 |        5,376 |         5,419 |             307 |              332 |
| sequence.text        |     266,273 |   11,003,398 |        3,544 |    10,693,865 |              93 |       11,018,351 |
| sequence.edited.text |     265,125 |    5,298,554 |        3,772 |     5,497,943 |              36 |        5,451,888 |
| sequence.masked.text |     198,038 |      527,693 |        3,815 |       521,068 |              92 |          514,420 |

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

Measured on Node 24.24.0, V8 13.6.233.17-node.66, linux x64, Intel(R) Xeon(R) 6975P-C. Splitting and text assembly are included where required; peer preparation, encoding and explicit JS process garbage collection are outside API timings.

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

2026-12-30T01:33:50.097Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/52654515975)

3 runs, 6,000 edits. Median results; string Footage in both modes.

| Workload   | Words    | Snapshot KiB | Snapshot gzip KiB | Mean update B | Encode ops/s | Load ops/s | Receive batches/s |
| ---------- | -------- | -----------: | ----------------: | ------------: | -----------: | ---------: | ----------------: |
| append     | unpacked |         5.90 |              3.61 |         22.88 |       65,630 |    339,907 |               512 |
| append     | packed   |         5.90 |              3.61 |         13.98 |       67,596 |    431,892 |               574 |
| prepend    | unpacked |        40.07 |             18.06 |         22.94 |        4,258 |      1,531 |               415 |
| prepend    | packed   |         5.90 |              3.62 |         13.99 |       64,938 |      2,747 |               454 |
| random     | unpacked |       138.05 |             57.31 |         39.88 |          976 |        392 |               147 |
| random     | packed   |        49.58 |             35.37 |         23.45 |       37,747 |        882 |               190 |
| concurrent | unpacked |        92.24 |             42.77 |         32.34 |        1,377 |        452 |               185 |
| concurrent | packed   |        38.94 |             28.17 |         20.71 |       40,360 |        967 |               226 |

Measured on Node 24.24.0, V8 13.6.233.17-node.66, linux x64, Intel(R) Xeon(R) 6975P-C. Random and concurrent workloads mix insertion, removal and replacement. Concurrent authors edit independent views. Sizes use MessagePack; updates are encoded individually. Load includes decoding and construction. Receive includes decoding and applying one complete edit batch. Preparation, checks, destruction and explicit JS process garbage collection are outside timings.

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

2026-12-30T01:34:07.770Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/52654515975)

3 runs, 6,000 edits per author. Concurrent authors edit independent views; causal authors exchange history before the second author edits. Median results.

| Workload              | Mode       | Author edits/s | Apply edits/s | Receive edits/s | Update/author KiB | Document KiB | Memory MiB |
| --------------------- | ---------- | -------------: | ------------: | --------------: | ----------------: | -----------: | ---------: |
| append                | individual |      4,065,217 |     6,728,796 |       2,443,385 |             76.05 |         5.99 |      0.012 |
| append                | batch      |      3,114,763 |   640,546,600 |     495,785,821 |              5.88 |         5.99 |      0.012 |
| prepend               | individual |      3,043,157 |     3,027,867 |       1,812,414 |             76.11 |         5.99 |      0.896 |
| prepend               | batch      |      2,463,369 |     5,520,546 |       4,811,945 |              5.89 |         5.99 |      0.896 |
| random.characters     | individual |      1,882,142 |     1,859,022 |       1,718,084 |             82.09 |        28.31 |      0.917 |
| random.characters     | batch      |      1,343,988 |     2,533,204 |       2,735,270 |             22.95 |        28.31 |      0.917 |
| random.words          | individual |      1,818,954 |     2,133,565 |       1,471,076 |            125.68 |        73.88 |      0.991 |
| random.words          | batch      |      1,658,168 |     2,408,926 |       2,531,457 |             59.71 |        73.88 |      0.991 |
| concurrent.characters | individual |      1,985,225 |     2,068,010 |       1,599,159 |             82.04 |        56.41 |      1.834 |
| concurrent.characters | batch      |      1,862,988 |     2,801,807 |       2,485,624 |             22.92 |        56.41 |      1.834 |
| concurrent.words      | individual |      2,075,490 |     2,175,842 |       1,459,312 |            125.74 |       147.81 |      1.981 |
| concurrent.words      | batch      |      1,901,181 |     2,555,607 |       2,179,998 |             59.79 |       147.81 |      1.981 |
| concurrent.mixed      | individual |      1,322,014 |     1,508,638 |       1,066,866 |            154.61 |        97.82 |      1.505 |
| concurrent.mixed      | batch      |      1,542,247 |     1,841,400 |       1,690,978 |             56.87 |        97.82 |      1.505 |
| causal.characters     | individual |      1,773,600 |     2,229,465 |       1,611,799 |             88.96 |        63.81 |      1.842 |
| causal.characters     | batch      |      1,769,091 |     2,761,193 |       2,411,926 |             23.18 |        63.81 |      1.842 |
| causal.words          | individual |      1,849,588 |     2,134,089 |       1,236,955 |            135.13 |       156.41 |      1.989 |
| causal.words          | batch      |      1,713,864 |     2,499,901 |       2,180,160 |             60.68 |       156.41 |      1.989 |
| causal.mixed          | individual |      1,295,144 |     1,514,620 |       1,108,555 |            161.05 |       103.75 |      1.509 |
| causal.mixed          | batch      |      1,370,654 |     1,777,739 |       1,680,767 |             57.34 |       103.75 |      1.509 |

Measured on Node 24.24.0, V8 13.6.233.17-node.66, linux x64, Intel(R) Xeon(R) 6975P-C. Both modes group each author's binary Gossip into one MessagePack message. Batch Footage is uncompressed. Receive includes MessagePack decoding; apply excludes it. Document size follows complete acknowledgement exchange. Memory estimates use one receiver recreated from that compact checkpoint in a fresh runtime, excluding the author runtime. Preparation, verification, destruction and explicit JS process garbage collection are outside timings.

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

2026-12-30T01:34:14.486Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/52654515975)

3 runs; median throughput in ops/s. One attachment value per range, not per Frame.

| Frames | Operation            |  disabled |   enabled | single.range |    ranges |
| -----: | -------------------- | --------: | --------: | -----------: | --------: |
|    100 | insert               | 2,150,857 | 1,519,349 |    1,607,875 | 1,467,675 |
|    100 | replace              |   901,036 |   697,202 |      666,113 |   752,979 |
|    100 | remove               | 1,489,268 |   981,510 |    1,123,341 |   999,959 |
|    100 | apply                | 1,523,132 |   786,185 |      886,271 |   755,575 |
|    100 | sequence             | 2,570,217 | 1,350,105 |    1,054,871 |   783,597 |
|    100 | create               | 1,606,195 |   643,778 |      655,323 |   618,326 |
|    100 | create.empty         | 2,932,917 | 1,106,564 |    1,180,127 | 1,139,475 |
|    100 | attachments          | 7,539,259 | 4,177,838 |    3,135,064 | 2,572,201 |
|    100 | value.attached       | 3,930,697 | 4,121,549 |    4,567,081 | 3,541,638 |
|    100 | values.attached      | 2,547,205 | 1,832,819 |    2,530,819 | 1,247,360 |
|    100 | values.attached.text | 4,372,826 | 2,850,643 |    2,616,783 | 2,389,592 |
|   6000 | insert               | 2,023,031 | 1,855,183 |    1,404,602 |   757,828 |
|   6000 | replace              |   724,176 |   744,033 |      629,657 |   459,568 |
|   6000 | remove               | 1,552,499 | 1,017,027 |      951,426 |   686,538 |
|   6000 | apply                | 1,469,045 |   881,894 |      894,025 |   488,252 |
|   6000 | sequence             | 2,431,175 | 1,368,064 |    1,500,672 |    63,062 |
|   6000 | create               | 1,583,837 |   586,756 |      549,628 |    83,448 |
|   6000 | create.empty         | 2,932,293 | 1,050,728 |      984,181 |   994,911 |
|   6000 | attachments          | 6,820,983 | 4,473,420 |    3,019,891 |   229,174 |
|   6000 | value.attached       | 5,040,666 | 3,746,360 |    3,371,606 | 3,319,060 |
|   6000 | values.attached      |   188,263 |   158,212 |      202,593 |    65,559 |
|   6000 | values.attached.text | 3,174,212 | 2,746,712 |    2,155,089 |   135,255 |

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

Measured on Node 24.24.0, V8 13.6.233.17-node.66, linux x64, Intel(R) Xeon(R) 6975P-C. Payloads, transport encoding and explicit JS process garbage collection are outside API timings. Memory estimates cover one instance’s native allocation and JS binding slots, excluding application-owned attachment payloads.

[Full attachment results](benchmark/.results/attachments.md).

<!-- END GENERATED:attachments:benchmarks -->

## Validation

Supply application predicates in the sixth constructor argument:

```ts
const text = new Projection<string, { bold: boolean }>(
  1,
  undefined,
  undefined,
  true,
  { enabled: true },
  {
    footage: (value) => typeof value === 'string',
    attachment: (value) => typeof value?.bold === 'boolean',
  }
)
```

Tuple predicates also receive the stable index: `(value, index) => boolean`.
Local rejection throws `FOOTAGE_VALIDATION_FAILED` or
`ATTACHMENT_VALIDATION_FAILED` before changing the edit. External rejection skips
the complete Insertion, packed batch or merged Sequence; other Gossip entries
can still apply. Throwing external predicates also reject the input.
Trusted constructor Sequences and `undefined` values are not checked.
Omitting predicates keeps validation disabled.

## Errors

| Code                           | Meaning                                                             |
| ------------------------------ | ------------------------------------------------------------------- |
| `PROJECTION_DESTROYED`         | An operation was called after the Projection was destroyed.         |
| `BATCH_CLOSED`                 | An editor was used after its batch callback finished.               |
| `NATIVE_OPERATION_FAILED`      | The native runtime reported an initialization or operation failure. |
| `STRING_ENCODING_FAILED`       | Footage concatenation as text failed.                               |
| `INVALID_ATTACHMENTS`          | Snapshot attachment metadata is invalid or explicitly disabled.     |
| `FOOTAGE_VALIDATION_FAILED`    | A local Footage value was rejected by its application predicate.    |
| `ATTACHMENT_VALIDATION_FAILED` | A local attachment was rejected by its application predicate.       |
| `UNKNOWN_ERROR`                | All other errors.                                                   |

Malformed transport data passed to `apply()` or `merge()` may return `undefined` instead of throwing.

## Tests

### Behaviour guaranteed by excessive tests

2026-12-30T01:30:13.295Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/52654515975)

The latest verification passed 1136 Vitest tests and 171 compatibility checks.
The configured 100% coverage threshold is met (100% statements, 100% branches, 100% functions, 100% lines).
See the [test suites](test/README.md) and
[automated test report](https://sovereignbase.dev/sequencer/tests/).

### Works everywhere where JavaScript and Wasm works

2026-12-30T01:30:13.306Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/52654515975)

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
