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

2026-11-28T15:20:07.210Z · local run

#### Moderate bundle size

| Format   | Raw (KiB) | Minified (KiB) | Minified + gzip (KiB) |
| -------- | --------: | -------------: | --------------------: |
| ESM      |    278.29 |         231.60 |                 78.90 |
| CommonJS |    278.49 |         234.11 |                 79.07 |

Both bundles include WASM. Terser uses three compression passes; gzip uses level 9.

#### Average throughput during editing to checkpoint

Arithmetic means of 5 runs, in ops/s, from each phase's start to checkpoint.
Strips contain 1–100 Frames (visible entries). Headers show Strip counts and mean Frame counts.

**↑ Scale up (0 → 25,000 Strips)**

| Method / case  | 1,000 Strips<br>50,378 Frames | 5,000 Strips<br>253,466 Frames | 10,000 Strips<br>507,223 Frames | 15,000 Strips<br>759,425 Frames | 20,000 Strips<br>1,010,222 Frames | 25,000 Strips<br>1,259,630 Frames |
| -------------- | ----------------------------: | -----------------------------: | ------------------------------: | ------------------------------: | --------------------------------: | --------------------------------: |
| apply.random   |                       229,186 |                        254,233 |                         269,479 |                         283,446 |                           291,144 |                           297,640 |
| insert.head    |                       728,911 |                        872,739 |                       1,042,366 |                       1,044,547 |                         1,104,486 |                         1,150,916 |
| insert.random  |                       416,867 |                        438,896 |                         495,549 |                         532,734 |                           539,206 |                           548,366 |
| insert.tail    |                       769,447 |                        868,180 |                       1,065,464 |                       1,138,458 |                         1,131,490 |                         1,159,934 |
| remove.head    |                             — |                              — |                               — |                               — |                                 — |                                 — |
| remove.random  |                       365,535 |                        416,283 |                         435,549 |                         458,575 |                           463,618 |                           472,000 |
| remove.tail    |                             — |                              — |                               — |                               — |                                 — |                                 — |
| replace.head   |                       357,613 |                        393,692 |                         439,806 |                         472,239 |                           488,366 |                           486,451 |
| replace.random |                       325,217 |                        290,029 |                         322,255 |                         331,514 |                           333,640 |                           336,386 |
| replace.tail   |                       389,426 |                        418,342 |                         452,549 |                         483,740 |                           484,594 |                           495,378 |
| value.head     |                     1,178,033 |                      2,055,297 |                       2,510,019 |                       2,766,508 |                         2,915,827 |                         3,018,854 |
| value.random   |                     1,081,034 |                        838,189 |                         850,802 |                         858,859 |                           865,169 |                           869,698 |
| value.tail     |                     4,896,460 |                      4,837,090 |                       5,342,342 |                       5,733,972 |                         6,033,170 |                         6,255,545 |

**↓ Scale down (25,000 → 0 Strips)**

| Method / case  | 20,000 Strips<br>1,010,259 Frames | 15,000 Strips<br>757,489 Frames | 10,000 Strips<br>505,651 Frames | 5,000 Strips<br>251,976 Frames | 1,000 Strips<br>50,090 Frames | 0 Strips<br>0 Frames |
| -------------- | --------------------------------: | ------------------------------: | ------------------------------: | -----------------------------: | ----------------------------: | -------------------: |
| apply.random   |                           255,675 |                         280,803 |                         293,646 |                        304,881 |                       314,690 |              318,505 |
| insert.head    |                                 — |                               — |                               — |                              — |                             — |                    — |
| insert.random  |                           425,558 |                         468,238 |                         507,199 |                        533,418 |                       557,412 |              567,516 |
| insert.tail    |                                 — |                               — |                               — |                              — |                             — |                    — |
| remove.head    |                           703,735 |                         710,549 |                         682,376 |                        709,005 |                       723,551 |              729,065 |
| remove.random  |                           434,037 |                         449,685 |                         461,784 |                        480,428 |                       494,474 |              501,946 |
| remove.tail    |                           755,767 |                         758,342 |                         771,446 |                        784,012 |                       794,872 |              801,335 |
| replace.head   |                           425,463 |                         442,663 |                         454,581 |                        465,978 |                       477,836 |              482,939 |
| replace.random |                           463,000 |                         383,357 |                         384,837 |                        386,673 |                       396,610 |              402,339 |
| replace.tail   |                           297,553 |                         137,752 |                         173,920 |                        174,907 |                       188,312 |              193,595 |
| value.head     |                         1,825,347 |                       2,014,231 |                       2,128,982 |                      2,200,590 |                     2,240,075 |            2,261,956 |
| value.random   |                           934,124 |                         878,632 |                         891,282 |                        908,358 |                       937,852 |              954,469 |
| value.tail     |                         4,110,131 |                       4,166,631 |                       4,156,291 |                      4,189,140 |                     4,207,588 |            4,233,298 |

#### API throughput at checkpoint

Checkpoint calls, in ops/s, averaged across runs.

**↑ Scale up (0 → 25,000 Strips)**

| Method                            | 1,000 Strips<br>50,378 Frames | 5,000 Strips<br>253,466 Frames | 10,000 Strips<br>507,223 Frames | 15,000 Strips<br>759,425 Frames | 20,000 Strips<br>1,010,222 Frames | 25,000 Strips<br>1,259,630 Frames |
| --------------------------------- | ----------------------------: | -----------------------------: | ------------------------------: | ------------------------------: | --------------------------------: | --------------------------------: |
| new Projection(actorID, sequence) |                         2,263 |                            832 |                             549 |                             407 |                               294 |                               229 |
| sequence()                        |                           342 |                            122 |                              76 |                              72 |                                49 |                                43 |
| values()                          |                           510 |                            204 |                             177 |                             131 |                               109 |                                94 |

**↓ Scale down (25,000 → 0 Strips)**

| Method                            | 20,000 Strips<br>1,010,259 Frames | 15,000 Strips<br>757,489 Frames | 10,000 Strips<br>505,651 Frames | 5,000 Strips<br>251,976 Frames | 1,000 Strips<br>50,090 Frames | 0 Strips<br>0 Frames |
| --------------------------------- | --------------------------------: | ------------------------------: | ------------------------------: | -----------------------------: | ----------------------------: | -------------------: |
| new Projection(actorID, sequence) |                               279 |                             385 |                             541 |                          1,192 |                         6,653 |               41,700 |
| sequence()                        |                                55 |                              66 |                              79 |                            106 |                           176 |               10,736 |
| values()                          |                               122 |                             142 |                             212 |                            346 |                         2,296 |               76,814 |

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

2026-11-28T15:20:55.787Z · local run

Arithmetic means of 5 runs. Ordinary Projection versus a static tuple with maxLength. Both contain the same values; replacements preserve the field count.

#### Throughput (ops/s)

| Indices | Method / case   | Projection | Static tuple | Tuple / Projection |
| ------: | --------------- | ---------: | -----------: | -----------------: |
|       2 | create.sequence |    893,421 |      707,126 |              0.79× |
|       2 | batch.insert    |  2,311,960 |      908,349 |              0.39× |
|       2 | replace.random  |  1,198,667 |    1,440,012 |              1.20× |
|       2 | apply.replace   |    664,547 |      868,820 |              1.31× |
|       2 | value.random    | 33,881,438 |   53,117,020 |              1.57× |
|       4 | create.sequence |    687,327 |      692,609 |              1.01× |
|       4 | batch.insert    |  2,169,705 |      756,030 |              0.35× |
|       4 | replace.random  |    953,074 |    1,385,590 |              1.45× |
|       4 | apply.replace   |    530,739 |      815,545 |              1.54× |
|       4 | value.random    | 22,958,798 |   53,275,013 |              2.32× |
|       8 | create.sequence |    465,057 |      526,849 |              1.13× |
|       8 | batch.insert    |  2,290,606 |      581,964 |              0.25× |
|       8 | replace.random  |    909,956 |    1,516,634 |              1.67× |
|       8 | apply.replace   |    611,108 |      962,412 |              1.57× |
|       8 | value.random    | 17,980,097 |   53,964,293 |              3.00× |
|     100 | create.sequence |     65,662 |       82,779 |              1.26× |
|     100 | batch.insert    |  2,175,481 |      101,864 |              0.05× |
|     100 | replace.random  |    965,571 |    1,467,704 |              1.52× |
|     100 | apply.replace   |    566,697 |      837,293 |              1.48× |
|     100 | value.random    | 12,684,253 |   52,402,284 |              4.13× |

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

2026-11-28T15:21:11.975Z · local run

5 runs; median throughput in ops/s. Sizes are UTF-16 code units.

| Operation            | 1,024 array | 1,024 string | 65,536 array | 65,536 string | 1,048,576 array | 1,048,576 string |
| -------------------- | ----------: | -----------: | -----------: | ------------: | --------------: | ---------------: |
| insert               |     432,432 |    2,349,095 |        3,789 |     2,287,182 |             293 |        2,628,168 |
| insert.append        |      75,572 |      244,108 |          908 |        43,237 |              40 |            1,833 |
| replace              |     288,295 |      792,156 |        4,068 |       752,706 |             304 |          713,695 |
| remove               |     891,297 |    1,037,067 |      388,666 |       988,107 |          89,039 |          944,791 |
| remove.middle        |     479,336 |    1,000,085 |        4,285 |     1,005,141 |             306 |        1,050,593 |
| replace.middle       |     390,931 |      635,147 |        4,163 |       772,029 |             375 |          708,020 |
| apply                |   1,001,908 |    1,037,159 |      999,719 |     1,160,784 |         879,650 |          988,202 |
| apply.array          |   1,492,983 |      370,781 |    1,786,774 |         3,909 |       1,382,196 |              283 |
| concurrent.apply     |      15,068 |      237,414 |          253 |         7,218 |              13 |              709 |
| merge                |     330,553 |      672,490 |        4,695 |       879,933 |             301 |          839,594 |
| create               |     323,595 |      886,945 |        4,677 |     1,096,668 |             310 |        1,087,568 |
| value.random         |  20,843,458 |   17,136,507 |   20,193,194 |    16,774,425 |      20,386,033 |       17,228,634 |
| values.range         |   8,558,016 |    6,215,507 |    7,447,484 |     6,416,448 |       9,494,187 |        7,022,830 |
| values.array         |     763,154 |      512,116 |        4,713 |         3,767 |             421 |              304 |
| values.text          |      74,010 |   14,577,809 |        1,276 |    15,405,374 |              76 |       16,331,331 |
| sequence.array       |     586,440 |      485,420 |        4,880 |         3,981 |             412 |              301 |
| sequence.text        |     103,939 |    4,970,367 |        1,331 |     5,667,709 |              17 |        5,552,769 |
| sequence.edited.text |     106,571 |    2,118,952 |        1,383 |     2,798,880 |              17 |        2,822,995 |
| sequence.masked.text |      91,652 |      260,738 |        1,410 |       299,473 |              16 |          290,864 |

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

2026-11-28T15:21:33.837Z · local run

5 runs, 6,000 edits. Median results; string Footage in both modes.

| Workload   | Words    | Snapshot KiB | Snapshot gzip KiB | Mean update B | Encode ops/s | Load ops/s | Receive batches/s |
| ---------- | -------- | -----------: | ----------------: | ------------: | -----------: | ---------: | ----------------: |
| append     | unpacked |         5.90 |              3.61 |         22.88 |       30,296 |    152,078 |               170 |
| append     | packed   |         5.90 |              3.61 |         13.98 |       24,479 |    201,062 |               283 |
| prepend    | unpacked |        40.07 |             18.06 |         22.94 |        1,626 |        790 |               248 |
| prepend    | packed   |         5.90 |              3.62 |         13.99 |       30,728 |      1,618 |               250 |
| random     | unpacked |       138.05 |             57.31 |         39.88 |          475 |        255 |                80 |
| random     | packed   |        49.58 |             35.38 |         23.45 |       14,206 |        515 |               124 |
| concurrent | unpacked |        92.24 |             42.76 |         32.34 |          610 |        209 |                95 |
| concurrent | packed   |        38.94 |             28.15 |         20.71 |       16,614 |        432 |               137 |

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

2026-11-28T15:21:40.831Z · local run

5 runs, 6,000 edits per author. Concurrent authors edit independent views; causal authors exchange history before the second author edits. Median results.

| Workload              | Mode       | Author edits/s | Apply edits/s | Receive edits/s | Update/author KiB | Document KiB | Memory MiB |
| --------------------- | ---------- | -------------: | ------------: | --------------: | ----------------: | -----------: | ---------: |
| append                | individual |      1,778,726 |     1,115,014 |         578,860 |             76.05 |         5.99 |      0.012 |
| append                | batch      |      2,294,455 |   246,913,580 |     212,014,134 |              5.88 |         5.99 |      0.012 |
| prepend               | individual |      1,617,425 |     1,476,959 |         846,489 |             76.11 |         5.99 |      0.896 |
| prepend               | batch      |      1,719,888 |     2,424,144 |       2,255,894 |              5.89 |         5.99 |      0.896 |
| random.characters     | individual |        816,704 |     1,228,602 |         769,468 |             82.09 |        28.31 |      0.917 |
| random.characters     | batch      |      1,041,486 |     1,596,891 |       1,528,546 |             22.95 |        28.31 |      0.917 |
| random.words          | individual |      1,049,098 |     1,017,294 |         760,389 |            125.68 |        73.88 |      0.991 |
| random.words          | batch      |      1,051,138 |     1,725,874 |       1,646,181 |             59.71 |        73.88 |      0.991 |
| concurrent.characters | individual |      1,305,511 |     1,210,788 |         802,633 |             82.04 |        56.41 |      1.834 |
| concurrent.characters | batch      |      1,310,144 |     1,789,309 |       1,618,341 |             22.92 |        56.41 |      1.834 |
| concurrent.words      | individual |      1,124,765 |     1,296,274 |         872,911 |            125.74 |       147.81 |      1.981 |
| concurrent.words      | batch      |      1,324,884 |     1,714,433 |       1,542,734 |             59.79 |       147.81 |      1.981 |
| concurrent.mixed      | individual |        668,226 |       909,532 |         675,900 |            154.61 |        97.82 |      1.505 |
| concurrent.mixed      | batch      |      1,041,305 |     1,190,582 |       1,197,509 |             56.87 |        97.82 |      1.505 |
| causal.characters     | individual |      1,199,760 |     1,442,481 |         977,079 |             88.96 |        63.81 |      1.842 |
| causal.characters     | batch      |      1,314,982 |     1,822,794 |       1,618,210 |             23.18 |        63.81 |      1.842 |
| causal.words          | individual |      1,144,623 |     1,316,093 |         819,264 |            135.13 |       156.41 |      1.989 |
| causal.words          | batch      |      1,192,689 |     1,604,107 |       1,515,190 |             60.68 |       156.41 |      1.989 |
| causal.mixed          | individual |        732,632 |       970,183 |         686,452 |            161.05 |       103.75 |      1.509 |
| causal.mixed          | batch      |        874,534 |     1,158,458 |       1,114,817 |             57.34 |       103.75 |      1.509 |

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
const assignment = text.attach(0, 4, { bold: false })
console.log(text.attachments()) // [start, exclusiveEnd, attachment] ranges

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

Attachments belong to their original Footage. Partial deletion retains surviving
ranges; compaction removes deleted values and preserves surviving assignments.
Each Frame has one assignment: causally newer settings win, with a stable Session
tie-break for concurrent settings. Concurrent inserts carry their own attachment.
Pending attachment Gossip must be delivered before acknowledging complete history.

`inherited` applies to local inserts and replacements when no explicit attachment
is supplied. It uses the preceding Frame; the resolved assignment travels with
the update. Batch editors accept attachments and `attach()` too. Range arguments
are inclusive, like the existing editing methods.

Enabled snapshots and Insertions can have a third field containing attachment
metadata and values. `apply()` and `merge()` may return a third field with changed
attachment ranges in final visible positions, after the content Splices. Hydration
restores attachment mode; explicit constructor options override inheritance.
Disabled Projections retain the existing two-field format and allocate no
attachment storage.

<a id="attachment-benchmarks"></a>

### Benchmarks

<!-- BEGIN GENERATED:attachments:benchmarks -->

2026-11-28T15:22:07.205Z · local run

3 runs; median throughput in ops/s. One attachment value per range, not per Frame.

| Frames | Operation    |  disabled |   enabled | single.range |    ranges |
| -----: | ------------ | --------: | --------: | -----------: | --------: |
|    100 | insert       | 1,544,990 | 1,144,278 |      290,192 |   354,681 |
|    100 | replace      |   578,257 |   485,994 |      173,386 |   219,826 |
|    100 | remove       |   936,742 |   763,346 |      414,853 |   589,705 |
|    100 | apply        | 1,122,730 |   549,463 |      592,545 |   615,903 |
|    100 | sequence     | 1,488,913 |   735,163 |      594,713 |   511,089 |
|    100 | create       | 1,013,774 |   281,071 |      283,892 |   272,313 |
|    100 | create.empty | 2,160,053 |   407,859 |      415,714 |   398,459 |
|    100 | attachments  | 6,736,842 | 3,292,869 |    3,262,056 | 2,830,782 |
|    100 | attach       |         — |   421,732 |      433,710 |   409,966 |
|   6000 | insert       | 1,666,429 | 1,069,312 |      326,447 |   319,876 |
|   6000 | replace      |   640,225 |   501,650 |      196,434 |   153,328 |
|   6000 | remove       |   989,109 |   711,964 |      575,438 |   314,150 |
|   6000 | apply        | 1,761,228 |   860,577 |      564,849 |   113,456 |
|   6000 | sequence     | 2,519,763 |   738,231 |      576,074 |    50,850 |
|   6000 | create       | 1,058,877 |   309,715 |      300,529 |    58,392 |
|   6000 | create.empty | 2,256,501 |   438,757 |      398,275 |   552,066 |
|   6000 | attachments  | 6,467,709 | 4,647,680 |    2,777,232 |   329,927 |
|   6000 | attach       |         — |   478,149 |      472,667 |   119,147 |

| Frames | Mode         | Estimated MiB | Snapshot KiB | Snapshot gzip KiB | Update bytes |
| -----: | ------------ | ------------: | -----------: | ----------------: | -----------: |
|    100 | disabled     |        0.0006 |         0.11 |              0.04 |           13 |
|    100 | enabled      |        0.0006 |         0.12 |              0.05 |           13 |
|    100 | single.range |        0.0010 |         0.14 |              0.06 |           28 |
|    100 | ranges       |        0.0011 |         0.15 |              0.07 |           28 |
|   6000 | disabled     |        0.0119 |         5.88 |              0.07 |           14 |
|   6000 | enabled      |        0.0119 |         5.89 |              0.08 |           14 |
|   6000 | single.range |        0.0123 |         5.90 |              0.09 |           29 |
|   6000 | ranges       |        0.0188 |         7.17 |              0.71 |           29 |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. Payloads, transport encoding and explicit JS process garbage collection are outside API timings. Memory estimates cover one instance’s native allocation and JS binding slots, excluding application-owned attachment payloads.

[Full attachment results](benchmark/.results/attachments.md).

<!-- END GENERATED:attachments:benchmarks -->

## Errors

| Code                      | Meaning                                                             |
| ------------------------- | ------------------------------------------------------------------- |
| `PROJECTION_DESTROYED`    | An operation was called after the Projection was destroyed.         |
| `BATCH_CLOSED`            | An editor was used after its batch callback finished.               |
| `NATIVE_OPERATION_FAILED` | The native runtime reported an initialization or operation failure. |
| `STRING_ENCODING_FAILED`  | Footage concatenation as text failed.                               |
| `ATTACHMENTS_DISABLED`    | An attachment assignment requires attachment mode.                  |
| `INVALID_ATTACHMENTS`     | Snapshot attachment metadata is invalid or explicitly disabled.     |
| `UNKNOWN_ERROR`           | All other errors.                                                   |

Invalid input to `apply()` or `merge()` returns `undefined` instead of throwing.

## Tests

### Behaviour guaranteed by excessive tests

2026-11-28T15:11:44.951Z · local run

The latest verification passed 449 Vitest tests and 152 compatibility checks.
The configured 100% coverage threshold is met (100% statements, 100% branches, 100% functions, 100% lines).
See the [test suites](test/README.md) and
[automated test report](https://sovereignbase.dev/sequencer/tests/).

### Works everywhere where JavaScript and Wasm works

2026-11-28T15:12:13.718Z · local run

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
