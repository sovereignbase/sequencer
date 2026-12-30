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

2026-12-30T02:36:28.196Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/52663574474)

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
| apply.random   |                       359,587 |                        393,874 |                         400,153 |                         407,436 |                           403,655 |                           400,159 |
| insert.head    |                     1,276,344 |                      1,390,493 |                       1,487,615 |                       1,541,603 |                         1,547,918 |                         1,563,263 |
| insert.random  |                       676,351 |                        777,172 |                         794,392 |                         802,409 |                           766,824 |                           769,060 |
| insert.tail    |                     1,418,329 |                      1,667,553 |                       1,735,196 |                       1,702,120 |                         1,743,347 |                         1,550,230 |
| remove.head    |                             — |                              — |                               — |                               — |                                 — |                                 — |
| remove.random  |                       677,356 |                        640,552 |                         667,364 |                         672,724 |                           678,523 |                           671,642 |
| remove.tail    |                             — |                              — |                               — |                               — |                                 — |                                 — |
| replace.head   |                       571,204 |                        637,295 |                         647,353 |                         650,517 |                           648,651 |                           639,326 |
| replace.random |                       475,364 |                        468,313 |                         478,526 |                         473,277 |                           463,082 |                           466,166 |
| replace.tail   |                       513,402 |                        609,342 |                         651,819 |                         655,053 |                           659,641 |                           659,509 |
| value.head     |                     2,642,214 |                      3,773,683 |                       4,205,207 |                       4,588,616 |                         4,797,206 |                         4,932,296 |
| value.random   |                     1,564,154 |                      1,380,357 |                       1,327,398 |                       1,295,671 |                         1,284,324 |                         1,267,857 |
| value.tail     |                     5,516,336 |                      6,860,438 |                       7,474,645 |                       8,027,406 |                         8,421,173 |                         8,704,784 |

**↓ Scale down (25,000 → 0 Strips)**

| Method / case  | 20,000 Strips<br>1,012,742 Frames | 15,000 Strips<br>755,860 Frames | 10,000 Strips<br>504,103 Frames | 5,000 Strips<br>251,203 Frames | 1,000 Strips<br>51,057 Frames | 0 Strips<br>0 Frames |
| -------------- | --------------------------------: | ------------------------------: | ------------------------------: | -----------------------------: | ----------------------------: | -------------------: |
| apply.random   |                           412,309 |                         409,813 |                         418,614 |                        420,259 |                       429,509 |              432,562 |
| insert.head    |                                 — |                               — |                               — |                              — |                             — |                    — |
| insert.random  |                           685,357 |                         704,340 |                         723,590 |                        747,616 |                       766,347 |              776,192 |
| insert.tail    |                                 — |                               — |                               — |                              — |                             — |                    — |
| remove.head    |                         1,073,775 |                       1,080,136 |                       1,000,049 |                      1,026,202 |                     1,044,624 |            1,049,529 |
| remove.random  |                           697,460 |                         702,099 |                         705,253 |                        724,322 |                       741,164 |              750,054 |
| remove.tail    |                         1,176,057 |                       1,168,092 |                       1,166,869 |                      1,172,784 |                     1,180,408 |            1,184,279 |
| replace.head   |                           660,055 |                         641,035 |                         617,593 |                        615,335 |                       630,229 |              636,737 |
| replace.random |                           479,317 |                         458,821 |                         477,565 |                        482,369 |                       496,576 |              503,857 |
| replace.tail   |                           563,001 |                         258,249 |                         230,823 |                        249,946 |                       268,596 |              275,805 |
| value.head     |                         3,507,142 |                       3,432,980 |                       3,404,628 |                      3,415,799 |                     3,431,918 |            3,453,239 |
| value.random   |                         1,209,750 |                       1,183,216 |                       1,194,885 |                      1,216,538 |                     1,247,381 |            1,267,369 |
| value.tail     |                         5,554,421 |                       5,344,816 |                       5,339,049 |                      5,365,624 |                     5,432,577 |            5,464,848 |

#### API throughput at checkpoint

Checkpoint calls, in ops/s, averaged across runs.

**↑ Scale up (0 → 25,000 Strips)**

| Method                            | 1,000 Strips<br>50,871 Frames | 5,000 Strips<br>252,214 Frames | 10,000 Strips<br>504,871 Frames | 15,000 Strips<br>758,280 Frames | 20,000 Strips<br>1,010,749 Frames | 25,000 Strips<br>1,264,003 Frames |
| --------------------------------- | ----------------------------: | -----------------------------: | ------------------------------: | ------------------------------: | --------------------------------: | --------------------------------: |
| new Projection(actorID, sequence) |                         4,188 |                          1,283 |                             593 |                             459 |                               292 |                               280 |
| sequence()                        |                           754 |                            207 |                             105 |                              91 |                                59 |                                47 |
| values()                          |                         1,296 |                            359 |                             206 |                             145 |                               116 |                                92 |

**↓ Scale down (25,000 → 0 Strips)**

| Method                            | 20,000 Strips<br>1,012,742 Frames | 15,000 Strips<br>755,860 Frames | 10,000 Strips<br>504,103 Frames | 5,000 Strips<br>251,203 Frames | 1,000 Strips<br>51,057 Frames | 0 Strips<br>0 Frames |
| --------------------------------- | --------------------------------: | ------------------------------: | ------------------------------: | -----------------------------: | ----------------------------: | -------------------: |
| new Projection(actorID, sequence) |                               322 |                             444 |                             649 |                          1,347 |                         4,832 |               49,824 |
| sequence()                        |                                69 |                              87 |                             106 |                            150 |                           242 |               76,175 |
| values()                          |                               113 |                             162 |                             217 |                            291 |                         1,534 |              178,996 |

#### Sequence disk size at checkpoint

Complete exported Sequences, including Footage and acknowledgements. Sizes are in KiB.

**↑ Scale up (0 → 25,000 Strips)**

| Encoding           | 1,000 Strips<br>50,871 Frames | 5,000 Strips<br>252,214 Frames | 10,000 Strips<br>504,871 Frames | 15,000 Strips<br>758,280 Frames | 20,000 Strips<br>1,010,749 Frames | 25,000 Strips<br>1,264,003 Frames |
| ------------------ | ----------------------------: | -----------------------------: | ------------------------------: | ------------------------------: | --------------------------------: | --------------------------------: |
| JSON               |                        277.53 |                       1,620.40 |                        3,263.38 |                        4,930.49 |                          7,109.18 |                          9,264.24 |
| JSON + gzip        |                         14.58 |                          73.42 |                          148.89 |                          226.04 |                            310.95 |                            392.72 |
| MessagePack        |                        164.81 |                         818.92 |                        1,646.03 |                        3,553.60 |                          5,126.26 |                          6,551.31 |
| MessagePack + gzip |                         12.38 |                          61.63 |                          124.79 |                          200.04 |                            263.43 |                            334.96 |

**↓ Scale down (25,000 → 0 Strips)**

| Encoding           | 20,000 Strips<br>1,012,742 Frames | 15,000 Strips<br>755,860 Frames | 10,000 Strips<br>504,103 Frames | 5,000 Strips<br>251,203 Frames | 1,000 Strips<br>51,057 Frames | 0 Strips<br>0 Frames |
| ------------------ | --------------------------------: | ------------------------------: | ------------------------------: | -----------------------------: | ----------------------------: | -------------------: |
| JSON               |                          7,570.29 |                        5,706.09 |                        3,810.90 |                       1,888.47 |                        381.08 |                 0.02 |
| JSON + gzip        |                            326.59 |                          247.36 |                          164.82 |                          79.60 |                         15.97 |                 0.03 |
| MessagePack        |                          5,314.83 |                        3,986.78 |                        2,658.67 |                       1,319.82 |                        266.79 |                 0.01 |
| MessagePack + gzip |                            278.01 |                          209.78 |                          139.96 |                          67.74 |                         13.65 |                 0.03 |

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
linux x64, AMD EPYC 7763 64-Core Processor.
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

2026-12-30T02:38:48.492Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/52663574474)

Arithmetic means of 3 runs. Ordinary Projection versus a static tuple with maxLength. Both contain the same values; replacements preserve the field count.

#### Throughput (ops/s)

| Indices | Method / case   | Projection | Static tuple | Tuple / Projection |
| ------: | --------------- | ---------: | -----------: | -----------------: |
|       2 | create.sequence |    825,085 |      726,529 |              0.88× |
|       2 | batch.insert    |  2,640,926 |      946,261 |              0.36× |
|       2 | replace.random  |  1,402,710 |    1,597,718 |              1.14× |
|       2 | apply.replace   |    746,029 |    1,018,930 |              1.37× |
|       2 | value.random    | 33,729,140 |   58,752,605 |              1.74× |
|       4 | create.sequence |    629,013 |      640,629 |              1.02× |
|       4 | batch.insert    |  3,036,904 |      806,723 |              0.27× |
|       4 | replace.random  |  1,128,165 |    1,617,053 |              1.43× |
|       4 | apply.replace   |    705,630 |    1,031,031 |              1.46× |
|       4 | value.random    | 25,791,358 |   58,868,639 |              2.28× |
|       8 | create.sequence |    454,731 |      489,303 |              1.08× |
|       8 | batch.insert    |  2,862,901 |      582,198 |              0.20× |
|       8 | replace.random  |    968,116 |    1,612,086 |              1.67× |
|       8 | apply.replace   |    677,666 |    1,053,310 |              1.55× |
|       8 | value.random    | 19,347,316 |   56,535,540 |              2.92× |
|     100 | create.sequence |     80,373 |       84,084 |              1.05× |
|     100 | batch.insert    |  2,862,539 |      101,891 |              0.04× |
|     100 | replace.random  |  1,081,930 |    1,507,297 |              1.39× |
|     100 | apply.replace   |    683,746 |    1,057,330 |              1.55× |
|     100 | value.random    | 14,094,121 |   58,676,697 |              4.16× |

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

Measured on Node 24.24.0, V8 13.6.233.17-node.66, linux x64, AMD EPYC 7763 64-Core Processor. Fixtures are hydrated compacted snapshots after one replacement per field. Each case warms up for ≥25 ms and measures ≥50 ms of API time; mutation bursts restart after 4,096 replacements. Batch insertions use 512 fresh instances per burst, constructed outside timing. Peer authoring, encoding, result checks, destruction and explicit JS process garbage collection are outside API timings. Memory estimates are the increase in live native allocator bytes plus retained JS array slots for one instance, including exercised runtime buffers. Unused WASM capacity, JS object headers and referenced payload objects are excluded.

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

2026-12-30T02:39:33.140Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/52663574474)

3 runs; median throughput in ops/s. Sizes are UTF-16 code units.

| Operation            | 1,024 array | 1,024 string | 65,536 array | 65,536 string | 1,048,576 array | 1,048,576 string |
| -------------------- | ----------: | -----------: | -----------: | ------------: | --------------: | ---------------: |
| insert               |     677,685 |    1,898,267 |        3,561 |     1,810,598 |             242 |        1,874,039 |
| insert.append        |      70,979 |      285,131 |          873 |        95,362 |              39 |            2,140 |
| replace              |     414,316 |      631,251 |        2,753 |       640,932 |             195 |          618,102 |
| remove               |     934,710 |    1,140,425 |      327,350 |       954,800 |         101,786 |        1,081,275 |
| remove.middle        |     645,548 |    1,172,571 |        3,108 |     1,174,716 |             211 |        1,193,485 |
| replace.middle       |     543,804 |      819,420 |        3,236 |       842,520 |             243 |          832,622 |
| apply                |     845,590 |      924,298 |      946,140 |       963,254 |         834,256 |          857,302 |
| apply.array          |   1,629,836 |      656,583 |    1,716,850 |         3,575 |       1,692,937 |              239 |
| concurrent.apply     |      22,855 |      302,431 |          253 |         7,471 |              17 |              555 |
| merge                |     467,157 |      748,907 |        3,596 |       804,572 |             242 |          856,705 |
| create               |     514,147 |    1,063,933 |        3,628 |     1,029,004 |             243 |        1,024,378 |
| value.random         |  20,366,362 |   23,303,429 |   26,524,836 |    24,149,128 |      26,795,427 |       18,927,859 |
| values.range         |  10,615,494 |    8,013,662 |    7,726,664 |     6,507,430 |      12,928,011 |        8,514,029 |
| values.array         |   1,267,137 |      804,849 |        4,275 |         3,656 |             222 |              244 |
| values.text          |      98,676 |   15,769,830 |        1,330 |    19,203,845 |              82 |       15,410,963 |
| sequence.array       |     977,158 |      741,710 |        4,193 |         3,670 |             229 |              244 |
| sequence.text        |     162,438 |    4,656,743 |        2,366 |     5,483,874 |              67 |        6,023,873 |
| sequence.edited.text |     154,824 |    2,101,548 |        2,368 |     2,499,278 |              26 |        2,538,625 |
| sequence.masked.text |     124,948 |      343,343 |        2,315 |       332,296 |              67 |          350,115 |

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

Measured on Node 24.24.0, V8 13.6.233.17-node.66, linux x64, AMD EPYC 7763 64-Core Processor. Splitting and text assembly are included where required; peer preparation, encoding and explicit JS process garbage collection are outside API timings.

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

2026-12-30T02:40:54.842Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/52663574474)

3 runs, 6,000 edits. Median results; string Footage in both modes.

| Workload   | Words    | Snapshot KiB | Snapshot gzip KiB | Mean update B | Encode ops/s | Load ops/s | Receive batches/s |
| ---------- | -------- | -----------: | ----------------: | ------------: | -----------: | ---------: | ----------------: |
| append     | unpacked |         5.90 |              3.61 |         22.88 |       40,042 |    235,046 |               347 |
| append     | packed   |         5.90 |              3.61 |         13.98 |       53,384 |    272,888 |               350 |
| prepend    | unpacked |        40.07 |             18.07 |         22.94 |        2,702 |        850 |               253 |
| prepend    | packed   |         5.90 |              3.61 |         13.99 |       45,071 |      1,925 |               311 |
| random     | unpacked |       138.05 |             57.30 |         39.88 |          624 |        296 |               109 |
| random     | packed   |        49.58 |             35.37 |         23.45 |       28,352 |        567 |               145 |
| concurrent | unpacked |        92.22 |             42.76 |         32.34 |          820 |        376 |               125 |
| concurrent | packed   |        38.94 |             28.18 |         20.71 |       27,631 |        648 |               159 |

Measured on Node 24.24.0, V8 13.6.233.17-node.66, linux x64, AMD EPYC 7763 64-Core Processor. Random and concurrent workloads mix insertion, removal and replacement. Concurrent authors edit independent views. Sizes use MessagePack; updates are encoded individually. Load includes decoding and construction. Receive includes decoding and applying one complete edit batch. Preparation, checks, destruction and explicit JS process garbage collection are outside timings.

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

2026-12-30T02:41:16.047Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/52663574474)

3 runs, 6,000 edits per author. Concurrent authors edit independent views; causal authors exchange history before the second author edits. Median results.

| Workload              | Mode       | Author edits/s | Apply edits/s | Receive edits/s | Update/author KiB | Document KiB | Memory MiB |
| --------------------- | ---------- | -------------: | ------------: | --------------: | ----------------: | -----------: | ---------: |
| append                | individual |      2,954,261 |     4,744,081 |       1,576,777 |             76.05 |         5.99 |      0.012 |
| append                | batch      |      1,989,168 |   458,225,141 |     435,224,140 |              5.88 |         5.99 |      0.012 |
| prepend               | individual |      1,903,027 |     2,833,440 |       1,341,379 |             76.11 |         5.99 |      0.896 |
| prepend               | batch      |      1,434,402 |     2,916,323 |       2,983,949 |              5.89 |         5.99 |      0.896 |
| random.characters     | individual |      1,088,520 |     1,523,186 |       1,173,430 |             82.09 |        28.31 |      0.917 |
| random.characters     | batch      |      1,026,616 |     2,029,355 |       2,078,336 |             22.95 |        28.31 |      0.917 |
| random.words          | individual |      1,172,897 |     1,055,991 |       1,099,344 |            125.68 |        73.88 |      0.991 |
| random.words          | batch      |      1,008,784 |     1,871,520 |       1,829,062 |             59.71 |        73.88 |      0.991 |
| concurrent.characters | individual |      1,414,849 |     1,680,785 |         947,738 |             82.04 |        56.41 |      1.834 |
| concurrent.characters | batch      |      1,216,395 |     1,966,726 |       1,741,053 |             22.92 |        56.41 |      1.834 |
| concurrent.words      | individual |      1,348,576 |     1,562,644 |         902,535 |            125.74 |       147.81 |      1.981 |
| concurrent.words      | batch      |      1,222,890 |     1,949,117 |       1,638,909 |             59.79 |       147.81 |      1.981 |
| concurrent.mixed      | individual |        823,983 |     1,044,780 |         880,413 |            154.61 |        97.82 |      1.505 |
| concurrent.mixed      | batch      |      1,056,518 |     1,416,961 |       1,279,874 |             56.87 |        97.82 |      1.505 |
| causal.characters     | individual |      1,216,138 |     1,686,994 |         970,580 |             88.96 |        63.81 |      1.842 |
| causal.characters     | batch      |      1,142,062 |     1,878,264 |       1,703,894 |             23.18 |        63.81 |      1.842 |
| causal.words          | individual |      1,257,616 |     1,498,501 |         906,038 |            135.13 |       156.41 |      1.989 |
| causal.words          | batch      |        981,303 |     1,825,410 |       1,627,165 |             60.68 |       156.41 |      1.989 |
| causal.mixed          | individual |        797,485 |       985,044 |         885,102 |            161.05 |       103.75 |      1.509 |
| causal.mixed          | batch      |        963,729 |     1,357,917 |       1,260,354 |             57.34 |       103.75 |      1.509 |

Measured on Node 24.24.0, V8 13.6.233.17-node.66, linux x64, AMD EPYC 7763 64-Core Processor. Both modes group each author's binary Gossip into one MessagePack message. Batch Footage is uncompressed. Receive includes MessagePack decoding; apply excludes it. Document size follows complete acknowledgement exchange. Memory estimates use one receiver recreated from that compact checkpoint in a fresh runtime, excluding the author runtime. Preparation, verification, destruction and explicit JS process garbage collection are outside timings.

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

2026-12-30T02:41:25.712Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/52663574474)

3 runs; median throughput in ops/s. One attachment value per range, not per Frame.

| Frames | Operation            |  disabled |   enabled | single.range |    ranges |
| -----: | -------------------- | --------: | --------: | -----------: | --------: |
|    100 | insert               | 1,101,159 |   926,317 |      820,939 |   842,841 |
|    100 | replace              |   543,490 |   352,556 |      416,505 |   367,687 |
|    100 | remove               |   983,658 |   529,656 |      636,192 |   613,245 |
|    100 | apply                |   877,814 |   304,131 |      575,957 |   329,246 |
|    100 | sequence             | 1,398,847 |   967,455 |      901,218 |   484,772 |
|    100 | create               |   971,603 |   403,968 |      374,039 |   287,848 |
|    100 | create.empty         | 2,225,638 |   717,958 |      775,097 |   715,966 |
|    100 | attachments          | 4,837,416 | 2,738,549 |    1,907,947 | 1,313,585 |
|    100 | value.attached       | 3,248,193 | 2,040,834 |    2,266,986 | 1,950,150 |
|    100 | values.attached      | 1,797,962 | 1,294,818 |    1,466,621 | 1,014,687 |
|    100 | values.attached.text | 2,157,432 | 1,767,518 |    1,538,867 | 1,295,262 |
|   6000 | insert               | 1,182,137 |   881,591 |      822,164 |   473,767 |
|   6000 | replace              |   426,129 |   395,248 |      344,723 |   274,722 |
|   6000 | remove               |   793,236 |   671,854 |      718,930 |   452,383 |
|   6000 | apply                |   686,100 |   439,414 |      576,013 |   233,959 |
|   6000 | sequence             | 1,254,389 |   848,413 |      674,876 |    48,968 |
|   6000 | create               |   884,088 |   379,556 |      294,896 |    53,095 |
|   6000 | create.empty         | 2,113,703 |   728,152 |      632,732 |   645,491 |
|   6000 | attachments          | 4,155,570 | 2,474,690 |    1,639,430 |   205,321 |
|   6000 | value.attached       | 3,036,328 | 1,826,339 |    2,152,406 | 2,364,665 |
|   6000 | values.attached      |   153,462 |   150,063 |      162,925 |    38,522 |
|   6000 | values.attached.text | 1,689,939 | 1,359,471 |    1,593,452 |    92,477 |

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

Measured on Node 24.24.0, V8 13.6.233.17-node.66, linux x64, AMD EPYC 7763 64-Core Processor. Payloads, transport encoding and explicit JS process garbage collection are outside API timings. Memory estimates cover one instance’s native allocation and JS binding slots, excluding application-owned attachment payloads.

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

2026-12-30T02:36:09.255Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/52663574474)

The latest verification passed 1136 Vitest tests and 171 compatibility checks.
The configured 100% coverage threshold is met (100% statements, 100% branches, 100% functions, 100% lines).
See the [test suites](test/README.md) and
[automated test report](https://sovereignbase.dev/sequencer/tests/).

### Works everywhere where JavaScript and Wasm works

2026-12-30T02:36:09.269Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/52663574474)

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
