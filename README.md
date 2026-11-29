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

2026-11-29T08:33:08.521Z · local run

#### Moderate bundle size

| Format   | Raw (KiB) | Minified (KiB) | Minified + gzip (KiB) |
| -------- | --------: | -------------: | --------------------: |
| ESM      |    225.32 |         181.17 |                 62.85 |
| CommonJS |    225.52 |         183.58 |                 63.14 |

Both bundles include WASM. Terser uses three compression passes; gzip uses level 9.

#### Average throughput during editing to checkpoint

Arithmetic means of 5 runs, in ops/s, from each phase's start to checkpoint.
Strips contain 1–100 Frames (visible entries). Headers show Strip counts and mean Frame counts.

**↑ Scale up (0 → 25,000 Strips)**

| Method / case  | 1,000 Strips<br>50,378 Frames | 5,000 Strips<br>253,466 Frames | 10,000 Strips<br>507,223 Frames | 15,000 Strips<br>759,425 Frames | 20,000 Strips<br>1,010,222 Frames | 25,000 Strips<br>1,259,630 Frames |
| -------------- | ----------------------------: | -----------------------------: | ------------------------------: | ------------------------------: | --------------------------------: | --------------------------------: |
| apply.random   |                       240,408 |                        287,648 |                         287,467 |                         299,549 |                           300,649 |                           302,880 |
| insert.head    |                       841,493 |                        967,357 |                         984,976 |                       1,032,201 |                         1,080,543 |                         1,123,072 |
| insert.random  |                       470,805 |                        465,576 |                         494,916 |                         534,271 |                           538,480 |                           544,580 |
| insert.tail    |                       939,035 |                      1,134,382 |                       1,235,330 |                       1,282,218 |                         1,311,563 |                         1,305,405 |
| remove.head    |                             — |                              — |                               — |                               — |                                 — |                                 — |
| remove.random  |                       369,819 |                        440,030 |                         436,430 |                         447,671 |                           446,997 |                           441,384 |
| remove.tail    |                             — |                              — |                               — |                               — |                                 — |                                 — |
| replace.head   |                       333,210 |                        424,877 |                         460,866 |                         483,072 |                           488,830 |                           477,748 |
| replace.random |                       311,352 |                        331,397 |                         333,700 |                         335,776 |                           336,059 |                           336,648 |
| replace.tail   |                       402,564 |                        464,628 |                         464,704 |                         491,855 |                           475,686 |                           475,276 |
| value.head     |                     1,393,761 |                      2,365,572 |                       2,661,185 |                       2,882,849 |                         2,984,273 |                         3,055,624 |
| value.random   |                     1,065,372 |                        955,088 |                         891,842 |                         894,882 |                           890,873 |                           883,712 |
| value.tail     |                     4,532,789 |                      5,067,169 |                       5,207,530 |                       5,646,869 |                         5,890,839 |                         6,020,160 |

**↓ Scale down (25,000 → 0 Strips)**

| Method / case  | 20,000 Strips<br>1,010,259 Frames | 15,000 Strips<br>757,489 Frames | 10,000 Strips<br>505,651 Frames | 5,000 Strips<br>251,976 Frames | 1,000 Strips<br>50,090 Frames | 0 Strips<br>0 Frames |
| -------------- | --------------------------------: | ------------------------------: | ------------------------------: | -----------------------------: | ----------------------------: | -------------------: |
| apply.random   |                           311,382 |                         316,520 |                         319,671 |                        322,555 |                       332,193 |              335,887 |
| insert.head    |                                 — |                               — |                               — |                              — |                             — |                    — |
| insert.random  |                           492,270 |                         494,382 |                         529,725 |                        548,240 |                       571,907 |              582,075 |
| insert.tail    |                                 — |                               — |                               — |                              — |                             — |                    — |
| remove.head    |                           690,519 |                         690,270 |                         658,881 |                        680,051 |                       697,631 |              702,619 |
| remove.random  |                           660,427 |                         524,794 |                         504,574 |                        510,189 |                       522,245 |              528,920 |
| remove.tail    |                           742,231 |                         736,762 |                         746,843 |                        757,391 |                       773,331 |              779,047 |
| replace.head   |                           759,799 |                         549,424 |                         512,156 |                        503,776 |                       509,278 |              512,812 |
| replace.random |                           382,424 |                         353,005 |                         358,922 |                        362,770 |                       375,991 |              382,037 |
| replace.tail   |                           449,182 |                         150,822 |                         187,332 |                        183,613 |                       197,667 |              203,064 |
| value.head     |                         2,876,822 |                       2,560,520 |                       2,518,878 |                      2,487,547 |                     2,496,807 |            2,510,141 |
| value.random   |                         1,172,175 |                         983,989 |                         972,336 |                        970,370 |                       998,361 |            1,015,730 |
| value.tail     |                         3,777,006 |                       3,994,449 |                       4,079,157 |                      4,108,495 |                     4,139,376 |            4,179,000 |

#### API throughput at checkpoint

Checkpoint calls, in ops/s, averaged across runs.

**↑ Scale up (0 → 25,000 Strips)**

| Method                            | 1,000 Strips<br>50,378 Frames | 5,000 Strips<br>253,466 Frames | 10,000 Strips<br>507,223 Frames | 15,000 Strips<br>759,425 Frames | 20,000 Strips<br>1,010,222 Frames | 25,000 Strips<br>1,259,630 Frames |
| --------------------------------- | ----------------------------: | -----------------------------: | ------------------------------: | ------------------------------: | --------------------------------: | --------------------------------: |
| new Projection(actorID, sequence) |                         2,092 |                            979 |                             570 |                             407 |                               296 |                               250 |
| sequence()                        |                           388 |                            111 |                              73 |                              68 |                                48 |                                43 |
| values()                          |                           541 |                            224 |                             155 |                             139 |                               108 |                                91 |

**↓ Scale down (25,000 → 0 Strips)**

| Method                            | 20,000 Strips<br>1,010,259 Frames | 15,000 Strips<br>757,489 Frames | 10,000 Strips<br>505,651 Frames | 5,000 Strips<br>251,976 Frames | 1,000 Strips<br>50,090 Frames | 0 Strips<br>0 Frames |
| --------------------------------- | --------------------------------: | ------------------------------: | ------------------------------: | -----------------------------: | ----------------------------: | -------------------: |
| new Projection(actorID, sequence) |                               281 |                             370 |                             502 |                          1,177 |                         6,448 |               27,552 |
| sequence()                        |                                53 |                              63 |                              78 |                            106 |                           158 |               12,951 |
| values()                          |                               113 |                             159 |                             216 |                            417 |                         2,169 |               66,160 |

#### Sequence disk size at checkpoint

Complete exported Sequences, including Footage and acknowledgements. Sizes are in KiB.

**↑ Scale up (0 → 25,000 Strips)**

| Encoding           | 1,000 Strips<br>50,378 Frames | 5,000 Strips<br>253,466 Frames | 10,000 Strips<br>507,223 Frames | 15,000 Strips<br>759,425 Frames | 20,000 Strips<br>1,010,222 Frames | 25,000 Strips<br>1,259,630 Frames |
| ------------------ | ----------------------------: | -----------------------------: | ------------------------------: | ------------------------------: | --------------------------------: | --------------------------------: |
| JSON               |                        273.81 |                       1,628.82 |                        3,271.29 |                        4,935.41 |                          7,102.38 |                          9,232.99 |
| JSON + gzip        |                         14.54 |                          73.39 |                          148.76 |                          226.03 |                            311.09 |                            392.33 |
| MessagePack        |                        163.16 |                         822.71 |                        1,652.78 |                        3,555.65 |                          5,124.99 |                          6,530.68 |
| MessagePack + gzip |                         12.35 |                          61.62 |                          124.74 |                          200.13 |                            263.48 |                            334.92 |

**↓ Scale down (25,000 → 0 Strips)**

| Encoding           | 20,000 Strips<br>1,010,259 Frames | 15,000 Strips<br>757,489 Frames | 10,000 Strips<br>505,651 Frames | 5,000 Strips<br>251,976 Frames | 1,000 Strips<br>50,090 Frames | 0 Strips<br>0 Frames |
| ------------------ | --------------------------------: | ------------------------------: | ------------------------------: | -----------------------------: | ----------------------------: | -------------------: |
| JSON               |                          7,559.55 |                        5,714.04 |                        3,822.43 |                       1,894.47 |                        373.91 |                 0.02 |
| JSON + gzip        |                            326.54 |                          247.27 |                          164.92 |                          79.70 |                         15.96 |                 0.03 |
| MessagePack        |                          5,305.92 |                        3,994.26 |                        2,666.42 |                       1,324.12 |                        262.08 |                 0.01 |
| MessagePack + gzip |                            278.16 |                          209.81 |                          139.86 |                          67.83 |                         13.63 |                 0.03 |

#### Memory usage at checkpoint

One instance after checkpoint compaction and recreation: live native allocation plus retained JS array slots and string code units, in MiB (1,048,576 bytes). Unused WASM capacity is excluded.

**↑ Scale up (0 → 25,000 Strips)**

| Measurement            | 1,000 Strips<br>50,378 Frames | 5,000 Strips<br>253,466 Frames | 10,000 Strips<br>507,223 Frames | 15,000 Strips<br>759,425 Frames | 20,000 Strips<br>1,010,222 Frames | 25,000 Strips<br>1,259,630 Frames |
| ---------------------- | ----------------------------: | -----------------------------: | ------------------------------: | ------------------------------: | --------------------------------: | --------------------------------: |
| Estimated memory (MiB) |                          0.62 |                           3.10 |                            6.21 |                            9.44 |                             12.82 |                             16.24 |

**↓ Scale down (25,000 → 0 Strips)**

| Measurement            | 20,000 Strips<br>1,010,259 Frames | 15,000 Strips<br>757,489 Frames | 10,000 Strips<br>505,651 Frames | 5,000 Strips<br>251,976 Frames | 1,000 Strips<br>50,090 Frames | 0 Strips<br>0 Frames |
| ---------------------- | --------------------------------: | ------------------------------: | ------------------------------: | -----------------------------: | ----------------------------: | -------------------: |
| Estimated memory (MiB) |                             13.32 |                            9.91 |                            7.15 |                           4.08 |                          1.80 |                 1.23 |

Measured on Node 24.16.0, V8 13.6.233.17-node.49,
win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz.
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

2026-11-29T08:34:51.797Z · local run

Arithmetic means of 5 runs. Ordinary Projection versus a static tuple with maxLength. Both contain the same values; replacements preserve the field count.

#### Throughput (ops/s)

| Indices | Method / case   | Projection | Static tuple | Tuple / Projection |
| ------: | --------------- | ---------: | -----------: | -----------------: |
|       2 | create.sequence |    712,454 |      721,585 |              1.01× |
|       2 | batch.insert    |  1,942,615 |      846,403 |              0.44× |
|       2 | replace.random  |  1,056,229 |    1,162,887 |              1.10× |
|       2 | apply.replace   |    624,453 |      578,211 |              0.93× |
|       2 | value.random    | 31,131,834 |   50,807,067 |              1.63× |
|       4 | create.sequence |    621,153 |      502,241 |              0.81× |
|       4 | batch.insert    |  2,101,084 |      714,159 |              0.34× |
|       4 | replace.random  |    890,098 |    1,068,212 |              1.20× |
|       4 | apply.replace   |    552,643 |      635,779 |              1.15× |
|       4 | value.random    | 21,387,330 |   47,758,792 |              2.23× |
|       8 | create.sequence |    381,906 |      397,711 |              1.04× |
|       8 | batch.insert    |  2,118,057 |      519,992 |              0.25× |
|       8 | replace.random  |    901,866 |    1,108,952 |              1.23× |
|       8 | apply.replace   |    518,706 |      555,004 |              1.07× |
|       8 | value.random    | 16,202,755 |   43,484,352 |              2.68× |
|     100 | create.sequence |     59,252 |       74,805 |              1.26× |
|     100 | batch.insert    |  1,951,072 |       95,840 |              0.05× |
|     100 | replace.random  |    810,958 |    1,146,848 |              1.41× |
|     100 | apply.replace   |    548,931 |      591,828 |              1.08× |
|     100 | value.random    | 11,405,805 |   45,725,173 |              4.01× |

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

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. Fixtures are hydrated compacted snapshots after one replacement per field. Each case warms up for ≥25 ms and measures ≥50 ms of API time; mutation bursts restart after 4,096 replacements. Batch insertions use 512 fresh instances per burst, constructed outside timing. Peer authoring, encoding, result checks, destruction and explicit JS process garbage collection are outside API timings. Memory estimates are the increase in live native allocator bytes plus retained JS array slots for one instance, including exercised runtime buffers. Unused WASM capacity, JS object headers and referenced payload objects are excluded.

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

2026-11-29T08:35:23.447Z · local run

5 runs; median throughput in ops/s. Sizes are UTF-16 code units.

| Operation            | 1,024 array | 1,024 string | 65,536 array | 65,536 string | 1,048,576 array | 1,048,576 string |
| -------------------- | ----------: | -----------: | -----------: | ------------: | --------------: | ---------------: |
| insert               |     402,852 |    2,219,994 |        3,422 |     2,289,035 |             287 |        2,542,915 |
| insert.append        |      79,936 |      227,568 |          883 |        45,982 |              38 |            1,697 |
| replace              |     284,260 |      794,985 |        3,542 |       789,362 |             261 |          651,265 |
| remove               |     850,631 |    1,015,898 |      350,644 |     1,046,580 |          76,621 |          957,860 |
| remove.middle        |     455,040 |      932,902 |        4,156 |     1,001,137 |             311 |          882,911 |
| replace.middle       |     380,411 |      657,654 |        4,213 |       759,003 |             329 |          727,111 |
| apply                |   1,057,332 |      903,626 |    1,014,426 |     1,099,199 |         620,277 |          898,059 |
| apply.array          |   1,569,710 |      364,273 |    1,626,268 |         3,822 |       1,420,693 |              276 |
| concurrent.apply     |      15,539 |      241,912 |          244 |         7,067 |              14 |              578 |
| merge                |     308,008 |      632,387 |        4,630 |       855,642 |             303 |          746,832 |
| create               |     271,744 |      615,671 |        4,676 |       646,332 |             309 |          536,874 |
| value.random         |  16,123,405 |   16,082,454 |   19,699,411 |    20,671,209 |      23,972,054 |       21,072,330 |
| values.range         |   8,802,686 |    6,151,824 |    7,084,743 |     6,568,906 |       8,507,191 |        6,431,372 |
| values.array         |     669,273 |      514,232 |        4,725 |         4,723 |             419 |              283 |
| values.text          |      72,942 |   14,745,582 |        1,269 |    15,206,098 |              77 |       14,695,488 |
| sequence.array       |     313,757 |      433,697 |        4,525 |         3,892 |             417 |              277 |
| sequence.text        |      97,445 |    4,184,729 |        1,295 |     4,116,414 |              17 |        3,355,512 |
| sequence.edited.text |      93,263 |    1,928,672 |        1,442 |     2,497,680 |              17 |        2,397,550 |
| sequence.masked.text |      81,933 |      248,161 |        1,316 |       290,773 |              17 |          285,747 |

Encoded snapshots use string Footage in both representations.

#### Memory and encoded size

| UTF-16 code units | Representation | Estimated MiB | Snapshot MessagePack KiB | Snapshot gzip KiB | Gossip MessagePack KiB | Gossip gzip KiB |
| ----------------: | -------------- | ------------: | -----------------------: | ----------------: | ---------------------: | --------------: |
|              1024 | array          |        0.0082 |                     1.02 |              0.04 |                   2.02 |            0.05 |
|              1024 | string         |        0.0023 |                     1.02 |              0.04 |                   1.02 |            0.05 |
|             65536 | array          |        0.5004 |                    64.02 |              0.12 |                 128.02 |            0.18 |
|             65536 | string         |        0.1254 |                    64.02 |              0.12 |                  64.02 |            0.12 |
|           1048576 | array          |        8.0004 |                  1024.02 |              1.05 |                2048.02 |            2.05 |
|           1048576 | string         |        2.0004 |                  1024.02 |              1.05 |                1024.02 |            1.05 |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. Splitting and text assembly are included where required; peer preparation, encoding and explicit JS process garbage collection are outside API timings.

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

2026-11-29T08:36:05.531Z · local run

5 runs, 6,000 edits. Median results; string Footage in both modes.

| Workload   | Words    | Snapshot KiB | Snapshot gzip KiB | Mean update B | Encode ops/s | Load ops/s | Receive batches/s |
| ---------- | -------- | -----------: | ----------------: | ------------: | -----------: | ---------: | ----------------: |
| append     | unpacked |         5.90 |              3.61 |         22.88 |       30,112 |    126,914 |               197 |
| append     | packed   |         5.90 |              3.61 |         13.98 |       26,395 |    155,953 |               277 |
| prepend    | unpacked |        40.07 |             18.06 |         22.94 |        1,616 |        686 |               216 |
| prepend    | packed   |         5.90 |              3.62 |         13.99 |       30,830 |      1,579 |               236 |
| random     | unpacked |       138.05 |             57.31 |         39.88 |          454 |        191 |                78 |
| random     | packed   |        49.58 |             35.38 |         23.45 |       14,137 |        473 |               117 |
| concurrent | unpacked |        92.24 |             42.76 |         32.34 |          671 |        238 |                90 |
| concurrent | packed   |        38.94 |             28.15 |         20.71 |       15,547 |        409 |               136 |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. Random and concurrent workloads mix insertion, removal and replacement. Concurrent authors edit independent views. Sizes use MessagePack; updates are encoded individually. Load includes decoding and construction. Receive includes decoding and applying one complete edit batch. Preparation, checks, destruction and explicit JS process garbage collection are outside timings.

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

2026-11-29T08:36:19.858Z · local run

5 runs, 6,000 edits per author. Concurrent authors edit independent views; causal authors exchange history before the second author edits. Median results.

| Workload              | Mode       | Author edits/s | Apply edits/s | Receive edits/s | Update/author KiB | Document KiB | Memory MiB |
| --------------------- | ---------- | -------------: | ------------: | --------------: | ----------------: | -----------: | ---------: |
| append                | individual |      2,231,645 |       772,211 |         587,953 |             76.05 |         5.99 |      0.012 |
| append                | batch      |      1,676,586 |   220,588,235 |     209,790,210 |              5.88 |         5.99 |      0.012 |
| prepend               | individual |      1,118,777 |     1,238,595 |         669,045 |             76.11 |         5.99 |      0.896 |
| prepend               | batch      |      1,347,073 |     1,861,677 |       1,858,909 |              5.89 |         5.99 |      0.896 |
| random.characters     | individual |        722,048 |     1,171,532 |         769,843 |             82.09 |        28.31 |      0.917 |
| random.characters     | batch      |      1,044,805 |     1,869,683 |       1,758,345 |             22.95 |        28.31 |      0.917 |
| random.words          | individual |        973,141 |     1,279,100 |         842,862 |            125.68 |        73.88 |      0.991 |
| random.words          | batch      |      1,091,127 |     1,709,889 |       1,604,836 |             59.71 |        73.88 |      0.991 |
| concurrent.characters | individual |        959,892 |     1,354,325 |         891,511 |             82.04 |        56.41 |      1.834 |
| concurrent.characters | batch      |      1,214,403 |     1,773,705 |       1,585,163 |             22.92 |        56.41 |      1.834 |
| concurrent.words      | individual |      1,200,384 |     1,273,683 |         843,650 |            125.74 |       147.81 |      1.981 |
| concurrent.words      | batch      |      1,155,335 |     1,634,632 |       1,437,659 |             59.79 |       147.81 |      1.981 |
| concurrent.mixed      | individual |        609,434 |       866,464 |         634,571 |            154.61 |        97.82 |      1.505 |
| concurrent.mixed      | batch      |        836,336 |     1,176,240 |       1,092,468 |             56.87 |        97.82 |      1.505 |
| causal.characters     | individual |      1,077,161 |     1,239,733 |         905,012 |             88.96 |        63.81 |      1.842 |
| causal.characters     | batch      |      1,154,490 |     1,595,511 |       1,587,785 |             23.18 |        63.81 |      1.842 |
| causal.words          | individual |      1,007,168 |     1,079,214 |         746,649 |            135.13 |       156.41 |      1.989 |
| causal.words          | batch      |      1,113,968 |     1,477,851 |       1,465,846 |             60.68 |       156.41 |      1.989 |
| causal.mixed          | individual |        704,035 |       955,444 |         685,405 |            161.05 |       103.75 |      1.509 |
| causal.mixed          | batch      |        945,247 |     1,138,822 |       1,115,812 |             57.34 |       103.75 |      1.509 |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. Both modes group each author's binary Gossip into one MessagePack message. Batch Footage is uncompressed. Receive includes MessagePack decoding; apply excludes it. Document size follows complete acknowledgement exchange. Memory estimates use one receiver recreated from that compact checkpoint in a fresh runtime, excluding the author runtime. Preparation, verification, destruction and explicit JS process garbage collection are outside timings.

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

2026-11-29T08:36:27.017Z · local run

5 runs; median throughput in ops/s. One attachment value per range, not per Frame.

| Frames | Operation            |  disabled |   enabled | single.range |    ranges |
| -----: | -------------------- | --------: | --------: | -----------: | --------: |
|    100 | insert               |   913,246 |   684,698 |      631,290 |   700,830 |
|    100 | replace              |   328,376 |   313,941 |      265,721 |   290,969 |
|    100 | remove               |   707,030 |   504,993 |      503,380 |   412,842 |
|    100 | apply                |   609,207 |   373,647 |      396,715 |   269,323 |
|    100 | sequence             | 1,074,037 |   916,229 |      764,101 |   458,021 |
|    100 | create               |   596,350 |   385,246 |      255,523 |   273,025 |
|    100 | create.empty         | 1,740,276 |   566,603 |      422,188 |   456,957 |
|    100 | attachments          | 4,184,716 | 2,341,709 |    1,719,780 | 1,108,675 |
|    100 | value.attached       | 2,999,744 | 2,704,344 |    1,879,287 | 2,083,842 |
|    100 | values.attached      | 1,588,059 | 1,433,973 |      557,059 |   372,459 |
|    100 | values.attached.text | 2,569,072 | 2,056,277 |    1,887,340 |   993,403 |
|   6000 | insert               | 1,108,825 |   783,384 |      744,220 |   332,298 |
|   6000 | replace              |   403,863 |   356,971 |      315,314 |   193,470 |
|   6000 | remove               |   526,109 |   432,904 |      404,853 |   304,170 |
|   6000 | apply                |   324,927 |   270,007 |      252,908 |   294,108 |
|   6000 | sequence             |   811,378 |   996,230 |      574,724 |    32,784 |
|   6000 | create               |   692,934 |   259,698 |      211,602 |    46,053 |
|   6000 | create.empty         | 1,862,072 |   433,116 |      466,391 |   400,261 |
|   6000 | attachments          | 2,921,020 | 2,413,458 |    1,237,051 |   121,840 |
|   6000 | value.attached       | 3,096,696 | 2,782,798 |    3,137,856 | 2,317,529 |
|   6000 | values.attached      |    52,753 |    68,597 |        7,356 |    10,441 |
|   6000 | values.attached.text | 1,699,726 | 1,938,889 |    1,283,711 |    41,845 |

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

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. Payloads, transport encoding and explicit JS process garbage collection are outside API timings. Memory estimates cover one instance’s native allocation and JS binding slots, excluding application-owned attachment payloads.

[Full attachments results](benchmark/.results/attachments.md).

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

2026-11-29T08:44:02.492Z · local run

The latest verification passed 463 Vitest tests and 152 compatibility checks.
The configured 100% coverage threshold is met (100% statements, 100% branches, 100% functions, 100% lines).
See the [test suites](test/README.md) and
[automated test report](https://sovereignbase.dev/sequencer/tests/).

### Works everywhere where JavaScript and Wasm works

2026-11-29T08:44:52.490Z · local run

Runtimes covered by the latest compatibility verification:

- Node.js, ESM: passed
- Node.js, CommonJS: passed
- Deno: passed
- Bun: passed
- Edge Runtime: passed
- Cloudflare Workers through workerd: passed
- Chromium browser windows: passed
- Firefox browser windows: skipped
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
