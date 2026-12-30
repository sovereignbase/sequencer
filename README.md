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
> welcome. Branch from `1.x` using `1.x/{type}/detail` and open pull requests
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

2026-12-30T00:46:51.139Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/52648070772)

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
| apply.random   |                       437,282 |                        405,396 |                         395,933 |                         398,095 |                           391,343 |                           386,524 |
| insert.head    |                     1,530,642 |                      1,554,394 |                       1,589,614 |                       1,626,283 |                         1,629,000 |                         1,640,787 |
| insert.random  |                       890,115 |                        781,631 |                         740,377 |                         728,890 |                           685,991 |                           681,861 |
| insert.tail    |                     1,846,816 |                      1,777,604 |                       1,814,276 |                       1,771,298 |                         1,806,352 |                         1,778,103 |
| remove.head    |                             — |                              — |                               — |                               — |                                 — |                                 — |
| remove.random  |                       786,959 |                        635,837 |                         639,533 |                         639,999 |                           634,511 |                           628,639 |
| remove.tail    |                             — |                              — |                               — |                               — |                                 — |                                 — |
| replace.head   |                       682,100 |                        684,140 |                         742,496 |                         760,203 |                           760,559 |                           746,641 |
| replace.random |                       531,873 |                        449,034 |                         440,389 |                         435,209 |                           426,491 |                           426,352 |
| replace.tail   |                       647,141 |                        687,911 |                         730,418 |                         688,264 |                           663,795 |                           672,755 |
| value.head     |                     3,905,886 |                      4,990,032 |                       5,432,962 |                       5,911,604 |                         6,259,692 |                         6,447,202 |
| value.random   |                     1,608,618 |                      1,165,037 |                       1,065,112 |                       1,019,593 |                           977,433 |                           960,434 |
| value.tail     |                     7,674,581 |                      8,535,182 |                       8,814,744 |                       9,522,809 |                        10,111,404 |                        10,415,798 |

**↓ Scale down (25,000 → 0 Strips)**

| Method / case  | 20,000 Strips<br>1,012,742 Frames | 15,000 Strips<br>755,860 Frames | 10,000 Strips<br>504,103 Frames | 5,000 Strips<br>251,203 Frames | 1,000 Strips<br>51,057 Frames | 0 Strips<br>0 Frames |
| -------------- | --------------------------------: | ------------------------------: | ------------------------------: | -----------------------------: | ----------------------------: | -------------------: |
| apply.random   |                           364,569 |                         369,261 |                         378,705 |                        384,806 |                       398,007 |              402,769 |
| insert.head    |                                 — |                               — |                               — |                              — |                             — |                    — |
| insert.random  |                           549,302 |                         579,121 |                         604,456 |                        630,392 |                       659,980 |              672,589 |
| insert.tail    |                                 — |                               — |                               — |                              — |                             — |                    — |
| remove.head    |                         1,205,643 |                       1,214,592 |                       1,139,743 |                      1,176,088 |                     1,201,567 |            1,208,768 |
| remove.random  |                           572,244 |                         592,905 |                         606,525 |                        629,596 |                       656,331 |              667,791 |
| remove.tail    |                         1,264,694 |                       1,300,350 |                       1,304,311 |                      1,324,523 |                     1,338,378 |            1,345,898 |
| replace.head   |                           680,536 |                         667,172 |                         679,778 |                        684,486 |                       694,912 |              702,604 |
| replace.random |                           366,180 |                         376,575 |                         396,780 |                        410,121 |                       428,015 |              436,328 |
| replace.tail   |                           213,643 |                         255,926 |                         254,734 |                        222,624 |                       240,310 |              247,355 |
| value.head     |                         3,738,434 |                       3,679,892 |                       3,636,976 |                      3,604,594 |                     3,592,152 |            3,605,989 |
| value.random   |                           783,816 |                         812,345 |                         838,130 |                        865,611 |                       911,018 |              931,491 |
| value.tail     |                         5,266,491 |                       5,243,308 |                       5,158,552 |                      5,085,351 |                     5,097,627 |            5,120,562 |

#### API throughput at checkpoint

Checkpoint calls, in ops/s, averaged across runs.

**↑ Scale up (0 → 25,000 Strips)**

| Method                            | 1,000 Strips<br>50,871 Frames | 5,000 Strips<br>252,214 Frames | 10,000 Strips<br>504,871 Frames | 15,000 Strips<br>758,280 Frames | 20,000 Strips<br>1,010,749 Frames | 25,000 Strips<br>1,264,003 Frames |
| --------------------------------- | ----------------------------: | -----------------------------: | ------------------------------: | ------------------------------: | --------------------------------: | --------------------------------: |
| new Projection(actorID, sequence) |                         5,676 |                          1,628 |                             845 |                             583 |                               416 |                               346 |
| sequence()                        |                           750 |                            158 |                             108 |                              79 |                                55 |                                46 |
| values()                          |                         1,111 |                            306 |                             147 |                             119 |                               100 |                                81 |

**↓ Scale down (25,000 → 0 Strips)**

| Method                            | 20,000 Strips<br>1,012,742 Frames | 15,000 Strips<br>755,860 Frames | 10,000 Strips<br>504,103 Frames | 5,000 Strips<br>251,203 Frames | 1,000 Strips<br>51,057 Frames | 0 Strips<br>0 Frames |
| --------------------------------- | --------------------------------: | ------------------------------: | ------------------------------: | -----------------------------: | ----------------------------: | -------------------: |
| new Projection(actorID, sequence) |                               390 |                             537 |                             784 |                          1,579 |                         6,257 |               34,375 |
| sequence()                        |                                60 |                              77 |                              94 |                            131 |                           205 |               61,725 |
| values()                          |                                99 |                             130 |                             179 |                            346 |                         1,651 |              158,430 |

#### Sequence disk size at checkpoint

Complete exported Sequences, including Footage and acknowledgements. Sizes are in KiB.

**↑ Scale up (0 → 25,000 Strips)**

| Encoding           | 1,000 Strips<br>50,871 Frames | 5,000 Strips<br>252,214 Frames | 10,000 Strips<br>504,871 Frames | 15,000 Strips<br>758,280 Frames | 20,000 Strips<br>1,010,749 Frames | 25,000 Strips<br>1,264,003 Frames |
| ------------------ | ----------------------------: | -----------------------------: | ------------------------------: | ------------------------------: | --------------------------------: | --------------------------------: |
| JSON               |                        277.53 |                       1,620.47 |                        3,266.04 |                        4,934.24 |                          7,111.34 |                          9,266.24 |
| JSON + gzip        |                         14.60 |                          73.43 |                          148.98 |                          225.95 |                            310.88 |                            392.61 |
| MessagePack        |                        164.81 |                         818.92 |                        1,646.03 |                        3,553.60 |                          5,126.26 |                          6,551.31 |
| MessagePack + gzip |                         12.38 |                          61.63 |                          124.81 |                          200.05 |                            263.47 |                            335.09 |

**↓ Scale down (25,000 → 0 Strips)**

| Encoding           | 20,000 Strips<br>1,012,742 Frames | 15,000 Strips<br>755,860 Frames | 10,000 Strips<br>504,103 Frames | 5,000 Strips<br>251,203 Frames | 1,000 Strips<br>51,057 Frames | 0 Strips<br>0 Frames |
| ------------------ | --------------------------------: | ------------------------------: | ------------------------------: | -----------------------------: | ----------------------------: | -------------------: |
| JSON               |                          7,570.04 |                        5,701.31 |                        3,809.47 |                       1,889.09 |                        381.08 |                 0.02 |
| JSON + gzip        |                            326.35 |                          247.11 |                          164.73 |                          79.64 |                         15.97 |                 0.03 |
| MessagePack        |                          5,314.83 |                        3,986.78 |                        2,658.67 |                       1,319.82 |                        266.79 |                 0.01 |
| MessagePack + gzip |                            278.14 |                          209.80 |                          139.97 |                          67.73 |                         13.65 |                 0.03 |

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

2026-12-30T00:48:48.475Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/52648070772)

Arithmetic means of 3 runs. Ordinary Projection versus a static tuple with maxLength. Both contain the same values; replacements preserve the field count.

#### Throughput (ops/s)

| Indices | Method / case   | Projection | Static tuple | Tuple / Projection |
| ------: | --------------- | ---------: | -----------: | -----------------: |
|       2 | create.sequence |  1,063,029 |      952,112 |              0.90× |
|       2 | batch.insert    |  3,872,765 |    1,316,290 |              0.34× |
|       2 | replace.random  |  1,826,336 |    2,405,476 |              1.32× |
|       2 | apply.replace   |    944,637 |    1,326,042 |              1.40× |
|       2 | value.random    | 41,066,074 |   73,042,635 |              1.78× |
|       4 | create.sequence |    804,671 |      815,414 |              1.01× |
|       4 | batch.insert    |  4,177,892 |    1,139,296 |              0.27× |
|       4 | replace.random  |  1,406,382 |    2,401,560 |              1.71× |
|       4 | apply.replace   |    852,122 |    1,364,487 |              1.60× |
|       4 | value.random    | 31,653,844 |   72,901,477 |              2.30× |
|       8 | create.sequence |    570,601 |      630,451 |              1.10× |
|       8 | batch.insert    |  3,905,696 |      843,876 |              0.22× |
|       8 | replace.random  |  1,273,179 |    2,286,802 |              1.80× |
|       8 | apply.replace   |    828,383 |    1,397,278 |              1.69× |
|       8 | value.random    | 25,422,234 |   71,695,412 |              2.82× |
|     100 | create.sequence |     95,729 |      108,050 |              1.13× |
|     100 | batch.insert    |  4,105,615 |      134,973 |              0.03× |
|     100 | replace.random  |  1,314,531 |    2,264,226 |              1.72× |
|     100 | apply.replace   |    865,847 |    1,450,956 |              1.68× |
|     100 | value.random    | 17,823,789 |   68,586,671 |              3.85× |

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

Measured on Node 24.24.0, V8 13.6.233.17-node.66, linux x64, AMD EPYC 9V74 80-Core Processor. Fixtures are hydrated compacted snapshots after one replacement per field. Each case warms up for ≥25 ms and measures ≥50 ms of API time; mutation bursts restart after 4,096 replacements. Batch insertions use 512 fresh instances per burst, constructed outside timing. Peer authoring, encoding, result checks, destruction and explicit JS process garbage collection are outside API timings. Memory estimates are the increase in live native allocator bytes plus retained JS array slots for one instance, including exercised runtime buffers. Unused WASM capacity, JS object headers and referenced payload objects are excluded.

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

2026-12-30T00:49:35.881Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/52648070772)

3 runs; median throughput in ops/s. Sizes are UTF-16 code units.

| Operation            | 1,024 array | 1,024 string | 65,536 array | 65,536 string | 1,048,576 array | 1,048,576 string |
| -------------------- | ----------: | -----------: | -----------: | ------------: | --------------: | ---------------: |
| insert               |     728,509 |    2,758,213 |        4,029 |     2,494,520 |             253 |        2,559,743 |
| insert.append        |      78,666 |      440,181 |          961 |       107,748 |              44 |            2,327 |
| replace              |     475,866 |      930,569 |        3,427 |       913,308 |             234 |          868,604 |
| remove               |   1,397,090 |    1,586,371 |      467,632 |     1,450,960 |          97,840 |        1,405,450 |
| remove.middle        |     724,614 |    1,469,125 |        3,551 |     1,420,664 |             245 |        1,576,302 |
| replace.middle       |     590,485 |    1,007,444 |        3,414 |       989,959 |             264 |        1,021,685 |
| apply                |   1,215,779 |    1,279,874 |    1,047,973 |     1,581,032 |       1,181,211 |        1,339,316 |
| apply.array          |   2,047,551 |      670,146 |    1,974,515 |         4,269 |       2,223,167 |              276 |
| concurrent.apply     |      30,257 |      411,667 |          365 |         8,904 |              21 |              559 |
| merge                |     487,343 |    1,066,996 |        3,894 |       984,162 |             249 |          971,685 |
| create               |     510,858 |    1,286,974 |        4,205 |     1,324,592 |             249 |        1,306,865 |
| value.random         |  29,782,451 |   29,425,948 |   25,429,858 |    29,943,408 |      34,776,167 |       24,990,419 |
| values.range         |  12,701,980 |   10,393,082 |   14,297,291 |    10,315,550 |      13,965,479 |       10,332,234 |
| values.array         |   1,211,456 |      909,559 |        4,543 |         4,351 |             250 |              250 |
| values.text          |     135,286 |   19,586,410 |        1,721 |    21,563,520 |             106 |       25,164,705 |
| sequence.array       |   1,021,619 |      870,004 |        4,589 |         4,354 |             254 |              253 |
| sequence.text        |     190,853 |    8,259,428 |        2,996 |     7,792,714 |              91 |        9,319,388 |
| sequence.edited.text |     191,080 |    4,334,669 |        3,171 |     4,079,383 |              40 |        4,760,481 |
| sequence.masked.text |     153,954 |      445,835 |        3,079 |       439,230 |              90 |          472,070 |

Encoded snapshots use string Footage in both representations.

#### Memory and encoded size

| UTF-16 code units | Representation | Estimated MiB | Snapshot MessagePack KiB | Snapshot gzip KiB | Gossip MessagePack KiB | Gossip gzip KiB |
| ----------------: | -------------- | ------------: | -----------------------: | ----------------: | ---------------------: | --------------: |
|              1024 | array          |        0.0082 |                     1.02 |              0.05 |                   2.02 |            0.05 |
|              1024 | string         |        0.0023 |                     1.02 |              0.05 |                   1.02 |            0.05 |
|             65536 | array          |        0.5004 |                    64.02 |              0.12 |                 128.02 |            0.18 |
|             65536 | string         |        0.1254 |                    64.02 |              0.12 |                  64.02 |            0.12 |
|           1048576 | array          |        8.0004 |                  1024.02 |              1.05 |                2048.02 |            2.04 |
|           1048576 | string         |        2.0004 |                  1024.02 |              1.05 |                1024.02 |            1.05 |

Measured on Node 24.24.0, V8 13.6.233.17-node.66, linux x64, AMD EPYC 9V74 80-Core Processor. Splitting and text assembly are included where required; peer preparation, encoding and explicit JS process garbage collection are outside API timings.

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

2026-12-30T00:50:51.207Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/52648070772)

3 runs, 6,000 edits. Median results; string Footage in both modes.

| Workload   | Words    | Snapshot KiB | Snapshot gzip KiB | Mean update B | Encode ops/s | Load ops/s | Receive batches/s |
| ---------- | -------- | -----------: | ----------------: | ------------: | -----------: | ---------: | ----------------: |
| append     | unpacked |         5.90 |              3.61 |         22.88 |       67,068 |    277,097 |               468 |
| append     | packed   |         5.90 |              3.61 |         13.98 |       62,404 |    391,649 |               515 |
| prepend    | unpacked |        40.07 |             18.07 |         22.94 |        3,704 |      1,299 |               378 |
| prepend    | packed   |         5.90 |              3.62 |         13.99 |       68,291 |      2,578 |               395 |
| random     | unpacked |       138.05 |             57.31 |         39.88 |          882 |        324 |               139 |
| random     | packed   |        49.58 |             35.37 |         23.45 |       38,932 |        760 |               192 |
| concurrent | unpacked |        92.22 |             42.73 |         32.34 |        1,224 |        378 |               186 |
| concurrent | packed   |        38.94 |             28.16 |         20.71 |       40,104 |        835 |               224 |

Measured on Node 24.24.0, V8 13.6.233.17-node.66, linux x64, AMD EPYC 9V74 80-Core Processor. Random and concurrent workloads mix insertion, removal and replacement. Concurrent authors edit independent views. Sizes use MessagePack; updates are encoded individually. Load includes decoding and construction. Receive includes decoding and applying one complete edit batch. Preparation, checks, destruction and explicit JS process garbage collection are outside timings.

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

2026-12-30T00:51:10.055Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/52648070772)

3 runs, 6,000 edits per author. Concurrent authors edit independent views; causal authors exchange history before the second author edits. Median results.

| Workload              | Mode       | Author edits/s | Apply edits/s | Receive edits/s | Update/author KiB | Document KiB | Memory MiB |
| --------------------- | ---------- | -------------: | ------------: | --------------: | ----------------: | -----------: | ---------: |
| append                | individual |      3,261,685 |     3,445,296 |       1,695,101 |             76.05 |         5.99 |      0.012 |
| append                | batch      |      2,618,909 |   454,545,455 |     461,183,705 |              5.88 |         5.99 |      0.012 |
| prepend               | individual |      2,526,257 |     3,328,165 |       1,888,166 |             76.11 |         5.99 |      0.896 |
| prepend               | batch      |      2,412,748 |     4,405,636 |       3,904,316 |              5.89 |         5.99 |      0.896 |
| random.characters     | individual |      1,416,773 |     2,172,891 |       1,452,383 |             82.09 |        28.31 |      0.917 |
| random.characters     | batch      |      1,384,095 |     2,542,662 |       2,505,267 |             22.95 |        28.31 |      0.917 |
| random.words          | individual |      1,498,984 |     1,798,582 |       1,495,034 |            125.68 |        73.88 |      0.991 |
| random.words          | batch      |      1,414,559 |     2,256,559 |       2,278,598 |             59.71 |        73.88 |      0.991 |
| concurrent.characters | individual |      1,791,657 |     1,967,306 |       1,288,592 |             82.04 |        56.41 |      1.834 |
| concurrent.characters | batch      |      1,679,430 |     2,358,198 |       2,134,528 |             22.92 |        56.41 |      1.834 |
| concurrent.words      | individual |      1,774,188 |     1,821,566 |       1,171,801 |            125.74 |       147.81 |      1.981 |
| concurrent.words      | batch      |      1,283,665 |     2,286,996 |       2,043,016 |             59.79 |       147.81 |      1.981 |
| concurrent.mixed      | individual |      1,181,390 |     1,338,401 |       1,083,469 |            154.61 |        97.83 |      1.505 |
| concurrent.mixed      | batch      |      1,268,140 |     1,722,119 |       1,600,107 |             56.87 |        97.83 |      1.505 |
| causal.characters     | individual |      1,562,040 |     1,916,117 |       1,511,289 |             88.96 |        63.81 |      1.842 |
| causal.characters     | batch      |      1,501,770 |     2,402,531 |       2,162,971 |             23.18 |        63.81 |      1.842 |
| causal.words          | individual |      1,488,698 |     1,621,143 |       1,367,688 |            135.13 |       156.41 |      1.989 |
| causal.words          | batch      |      1,331,087 |     2,219,915 |       1,931,182 |             60.68 |       156.41 |      1.989 |
| causal.mixed          | individual |      1,090,867 |     1,271,899 |         925,161 |            161.05 |       103.75 |      1.509 |
| causal.mixed          | batch      |      1,236,129 |     1,673,979 |       1,546,295 |             57.34 |       103.75 |      1.509 |

Measured on Node 24.24.0, V8 13.6.233.17-node.66, linux x64, AMD EPYC 9V74 80-Core Processor. Both modes group each author's binary Gossip into one MessagePack message. Batch Footage is uncompressed. Receive includes MessagePack decoding; apply excludes it. Document size follows complete acknowledgement exchange. Memory estimates use one receiver recreated from that compact checkpoint in a fresh runtime, excluding the author runtime. Preparation, verification, destruction and explicit JS process garbage collection are outside timings.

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

2026-12-30T00:51:17.787Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/52648070772)

3 runs; median throughput in ops/s. One attachment value per range, not per Frame.

| Frames | Operation            |  disabled |   enabled | single.range |    ranges |
| -----: | -------------------- | --------: | --------: | -----------: | --------: |
|    100 | insert               | 1,525,151 | 1,168,571 |    1,303,827 | 1,179,193 |
|    100 | replace              |   643,596 |   499,691 |      564,023 |   629,352 |
|    100 | remove               | 1,127,537 |   828,441 |      884,026 |   806,249 |
|    100 | apply                | 1,434,954 |   675,746 |      564,401 |   483,797 |
|    100 | sequence             | 1,929,742 | 1,215,888 |    1,039,239 |   650,753 |
|    100 | create               | 1,226,038 |   496,279 |      413,530 |   394,722 |
|    100 | create.empty         | 2,800,916 |   940,154 |      781,416 |   739,110 |
|    100 | attachments          | 5,750,221 | 3,543,763 |    2,219,691 | 1,880,889 |
|    100 | value.attached       | 4,052,705 | 2,572,269 |    2,335,163 | 2,846,379 |
|    100 | values.attached      | 2,138,835 | 2,336,893 |    1,793,289 | 1,247,263 |
|    100 | values.attached.text | 2,543,601 | 1,933,905 |    2,982,194 | 2,400,818 |
|   6000 | insert               | 1,382,453 | 1,280,034 |    1,222,689 |   490,129 |
|   6000 | replace              |   700,062 |   526,088 |      562,137 |   385,509 |
|   6000 | remove               | 1,141,665 |   786,004 |      829,404 |   576,118 |
|   6000 | apply                |   992,243 |   792,814 |      712,394 |   371,165 |
|   6000 | sequence             | 1,610,831 | 1,113,808 |      875,051 |    62,130 |
|   6000 | create               | 1,078,437 |   468,222 |      405,550 |    73,614 |
|   6000 | create.empty         | 2,170,953 |   714,274 |      811,531 |   544,742 |
|   6000 | attachments          | 6,144,605 | 3,625,034 |    2,666,703 |   236,172 |
|   6000 | value.attached       | 3,667,303 | 2,665,184 |    2,953,505 | 3,065,845 |
|   6000 | values.attached      |   181,949 |   188,834 |      166,567 |    60,660 |
|   6000 | values.attached.text | 2,754,817 | 1,314,386 |    2,245,550 |   116,508 |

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

Measured on Node 24.24.0, V8 13.6.233.17-node.66, linux x64, AMD EPYC 9V74 80-Core Processor. Payloads, transport encoding and explicit JS process garbage collection are outside API timings. Memory estimates cover one instance’s native allocation and JS binding slots, excluding application-owned attachment payloads.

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

2026-12-30T00:46:33.425Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/52648070772)

The latest verification passed 1136 Vitest tests and 171 compatibility checks.
The configured 100% coverage threshold is met (100% statements, 100% branches, 100% functions, 100% lines).
See the [test suites](test/README.md) and
[automated test report](https://sovereignbase.dev/sequencer/tests/).

### Works everywhere where JavaScript and Wasm works

2026-12-30T00:46:33.437Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/52648070772)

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
