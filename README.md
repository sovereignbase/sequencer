[![npm version](https://img.shields.io/npm/v/@sovereignbase/sequencer)](https://www.npmjs.com/package/@sovereignbase/sequencer)
[![JSR](https://jsr.io/badges/@sovereignbase/sequencer)](https://jsr.io/@sovereignbase/sequencer)
[![CI](https://github.com/sovereignbase/sequencer/actions/workflows/ci.yaml/badge.svg?branch=master)](https://github.com/sovereignbase/sequencer/actions/workflows/ci.yaml)
[![codecov](https://codecov.io/gh/sovereignbase/sequencer/branch/master/graph/badge.svg)](https://codecov.io/gh/sovereignbase/sequencer)
[![license](https://img.shields.io/npm/l/@sovereignbase/sequencer)](https://github.com/sovereignbase/sequencer/blob/master/LICENSE)

# Sequencer

Sequencer provides a total order guarantee for distributed editing. It allows independently operating actors to make concurrent edits and eventually converge on the same state without relying on network arrival order or perfectly synchronized clocks.

## Contents

- [Dict mode](#dict-mode) · [Usage](#dict-usage) · [Benchmarks](#dict-benchmarks)
- [List mode](#list-mode) · [Usage](#list-usage) · [Benchmarks](#list-benchmarks)
- [Text mode](#text-mode) · [Usage](#text-usage) · [Benchmarks](#text-benchmarks)
- [Tuple mode](#tuple-mode) · [Usage](#tuple-usage) · [Benchmarks](#tuple-benchmarks)
- [Value mode](#value-mode) · [Usage](#value-usage) · [Benchmarks](#value-benchmarks)
- [Errors](#errors) · [Tests](#tests) · [Credits](#credits) · [License](#license)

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

2026-12-12T17:44:54.582Z · local run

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
| apply.random   |                       330,161 |                        305,937 |                         299,600 |                         294,595 |                           294,333 |                           293,067 |
| insert.head    |                       992,253 |                      1,096,509 |                       1,060,310 |                       1,074,535 |                         1,108,974 |                         1,121,091 |
| insert.random  |                       620,711 |                        520,940 |                         521,665 |                         516,769 |                           504,122 |                           505,962 |
| insert.tail    |                     1,212,365 |                      1,159,854 |                       1,213,921 |                       1,149,659 |                         1,198,096 |                         1,191,737 |
| remove.head    |                             — |                              — |                               — |                               — |                                 — |                                 — |
| remove.random  |                       565,647 |                        446,702 |                         447,831 |                         433,487 |                           431,852 |                           433,476 |
| remove.tail    |                             — |                              — |                               — |                               — |                                 — |                                 — |
| replace.head   |                       482,793 |                        509,677 |                         530,487 |                         501,686 |                           502,258 |                           495,276 |
| replace.random |                       422,511 |                        354,912 |                         347,208 |                         328,399 |                           332,979 |                           335,714 |
| replace.tail   |                       440,262 |                        479,253 |                         488,556 |                         483,694 |                           491,244 |                           485,072 |
| value.head     |                     2,345,144 |                      2,859,352 |                       2,996,012 |                       3,018,844 |                         3,102,563 |                         3,126,035 |
| value.random   |                     1,339,330 |                        982,611 |                         885,987 |                         821,962 |                           817,632 |                           812,166 |
| value.tail     |                     3,953,040 |                      4,517,353 |                       5,128,586 |                       5,417,188 |                         5,718,381 |                         5,815,308 |

**↓ Scale down (25,000 → 0 Strips)**

| Method / case  | 20,000 Strips<br>1,012,742 Frames | 15,000 Strips<br>755,860 Frames | 10,000 Strips<br>504,103 Frames | 5,000 Strips<br>251,203 Frames | 1,000 Strips<br>51,057 Frames | 0 Strips<br>0 Frames |
| -------------- | --------------------------------: | ------------------------------: | ------------------------------: | -----------------------------: | ----------------------------: | -------------------: |
| apply.random   |                           306,840 |                         292,548 |                         298,157 |                        299,519 |                       294,809 |              298,212 |
| insert.head    |                                 — |                               — |                               — |                              — |                             — |                    — |
| insert.random  |                           482,916 |                         472,213 |                         481,495 |                        492,635 |                       494,709 |              502,117 |
| insert.tail    |                                 — |                               — |                               — |                              — |                             — |                    — |
| remove.head    |                           756,645 |                         727,666 |                         692,226 |                        713,321 |                       712,245 |              717,968 |
| remove.random  |                           393,780 |                         403,520 |                         424,385 |                        442,164 |                       441,033 |              447,932 |
| remove.tail    |                           791,942 |                         771,133 |                         785,287 |                        801,874 |                       792,764 |              798,619 |
| replace.head   |                           461,232 |                         444,953 |                         459,853 |                        464,313 |                       459,865 |              461,622 |
| replace.random |                           341,177 |                         318,657 |                         332,486 |                        331,453 |                       329,389 |              334,705 |
| replace.tail   |                           324,490 |                         141,925 |                         133,573 |                        148,234 |                       153,745 |              158,053 |
| value.head     |                         2,368,363 |                       2,238,308 |                       2,260,170 |                      2,266,164 |                     2,164,325 |            2,173,315 |
| value.random   |                           815,391 |                         776,247 |                         788,915 |                        792,661 |                       797,102 |              810,579 |
| value.tail     |                         4,176,172 |                       3,959,026 |                       3,898,550 |                      3,884,279 |                     3,823,732 |            3,834,791 |

#### API throughput at checkpoint

Checkpoint calls, in ops/s, averaged across runs.

**↑ Scale up (0 → 25,000 Strips)**

| Method                            | 1,000 Strips<br>50,871 Frames | 5,000 Strips<br>252,214 Frames | 10,000 Strips<br>504,871 Frames | 15,000 Strips<br>758,280 Frames | 20,000 Strips<br>1,010,749 Frames | 25,000 Strips<br>1,264,003 Frames |
| --------------------------------- | ----------------------------: | -----------------------------: | ------------------------------: | ------------------------------: | --------------------------------: | --------------------------------: |
| new Projection(actorID, sequence) |                         4,876 |                          1,115 |                             485 |                             420 |                               286 |                               238 |
| sequence()                        |                           806 |                            189 |                              92 |                              79 |                                59 |                                52 |
| values()                          |                         1,012 |                            296 |                             185 |                             152 |                               114 |                                98 |

**↓ Scale down (25,000 → 0 Strips)**

| Method                            | 20,000 Strips<br>1,012,742 Frames | 15,000 Strips<br>755,860 Frames | 10,000 Strips<br>504,103 Frames | 5,000 Strips<br>251,203 Frames | 1,000 Strips<br>51,057 Frames | 0 Strips<br>0 Frames |
| --------------------------------- | --------------------------------: | ------------------------------: | ------------------------------: | -----------------------------: | ----------------------------: | -------------------: |
| new Projection(actorID, sequence) |                               227 |                             367 |                             546 |                          1,184 |                         5,671 |               27,585 |
| sequence()                        |                                34 |                              77 |                              97 |                            129 |                           253 |               55,583 |
| values()                          |                                98 |                             118 |                             186 |                            268 |                         1,710 |               91,545 |

#### Sequence disk size at checkpoint

Complete exported Sequences, including Footage and acknowledgements. Sizes are in KiB.

**↑ Scale up (0 → 25,000 Strips)**

| Encoding           | 1,000 Strips<br>50,871 Frames | 5,000 Strips<br>252,214 Frames | 10,000 Strips<br>504,871 Frames | 15,000 Strips<br>758,280 Frames | 20,000 Strips<br>1,010,749 Frames | 25,000 Strips<br>1,264,003 Frames |
| ------------------ | ----------------------------: | -----------------------------: | ------------------------------: | ------------------------------: | --------------------------------: | --------------------------------: |
| JSON               |                        277.52 |                       1,619.31 |                        3,261.74 |                        4,928.75 |                          7,104.09 |                          9,262.33 |
| JSON + gzip        |                         14.58 |                          73.42 |                          148.79 |                          225.85 |                            310.73 |                            392.43 |
| MessagePack        |                        164.81 |                         818.92 |                        1,643.74 |                        3,551.21 |                          5,125.02 |                          6,550.56 |
| MessagePack + gzip |                         12.38 |                          61.63 |                          124.81 |                          200.20 |                            263.58 |                            335.16 |

**↓ Scale down (25,000 → 0 Strips)**

| Encoding           | 20,000 Strips<br>1,012,742 Frames | 15,000 Strips<br>755,860 Frames | 10,000 Strips<br>504,103 Frames | 5,000 Strips<br>251,203 Frames | 1,000 Strips<br>51,057 Frames | 0 Strips<br>0 Frames |
| ------------------ | --------------------------------: | ------------------------------: | ------------------------------: | -----------------------------: | ----------------------------: | -------------------: |
| JSON               |                          7,564.56 |                        5,701.91 |                        3,810.03 |                       1,887.71 |                        380.92 |                 0.02 |
| JSON + gzip        |                            326.39 |                          247.38 |                          164.93 |                          79.60 |                         15.97 |                 0.03 |
| MessagePack        |                          5,314.43 |                        3,986.62 |                        2,657.59 |                       1,319.68 |                        266.79 |                 0.01 |
| MessagePack + gzip |                            278.16 |                          209.80 |                          139.94 |                          67.74 |                         13.65 |                 0.03 |

#### Memory usage at checkpoint

One instance after checkpoint compaction and recreation: live native allocations and JS array slots, including Footage arrays. Referenced application data and unused WASM capacity are excluded.

**↑ Scale up (0 → 25,000 Strips)**

| Measurement            | 1,000 Strips<br>50,871 Frames | 5,000 Strips<br>252,214 Frames | 10,000 Strips<br>504,871 Frames | 15,000 Strips<br>758,280 Frames | 20,000 Strips<br>1,010,749 Frames | 25,000 Strips<br>1,264,003 Frames |
| ---------------------- | ----------------------------: | -----------------------------: | ------------------------------: | ------------------------------: | --------------------------------: | --------------------------------: |
| Estimated memory (MiB) |                          0.62 |                           3.09 |                            6.19 |                            9.34 |                             12.44 |                             16.03 |

**↓ Scale down (25,000 → 0 Strips)**

| Measurement            | 20,000 Strips<br>1,012,742 Frames | 15,000 Strips<br>755,860 Frames | 10,000 Strips<br>504,103 Frames | 5,000 Strips<br>251,203 Frames | 1,000 Strips<br>51,057 Frames | 0 Strips<br>0 Frames |
| ---------------------- | --------------------------------: | ------------------------------: | ------------------------------: | -----------------------------: | ----------------------------: | -------------------: |
| Estimated memory (MiB) |                             13.09 |                            9.65 |                            6.89 |                           3.83 |                          1.56 |                 0.98 |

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

2026-12-12T17:47:54.716Z · local run

Arithmetic means of 3 runs. Ordinary Projection versus a static tuple with maxLength. Both contain the same values; replacements preserve the field count.

#### Throughput (ops/s)

| Indices | Method / case   | Projection | Static tuple | Tuple / Projection |
| ------: | --------------- | ---------: | -----------: | -----------------: |
|       2 | create.sequence |    742,471 |      707,269 |              0.95× |
|       2 | batch.insert    |  1,414,509 |      705,816 |              0.50× |
|       2 | replace.random  |  1,080,700 |      999,359 |              0.92× |
|       2 | apply.replace   |    468,031 |      733,176 |              1.57× |
|       2 | value.random    | 21,476,483 |   33,918,186 |              1.58× |
|       4 | create.sequence |    528,156 |      490,758 |              0.93× |
|       4 | batch.insert    |  1,514,965 |      673,642 |              0.44× |
|       4 | replace.random  |    906,734 |    1,324,280 |              1.46× |
|       4 | apply.replace   |    560,171 |      843,565 |              1.51× |
|       4 | value.random    | 18,666,467 |   46,019,545 |              2.47× |
|       8 | create.sequence |    365,439 |      424,484 |              1.16× |
|       8 | batch.insert    |  1,882,618 |      435,373 |              0.23× |
|       8 | replace.random  |    805,339 |    1,063,418 |              1.32× |
|       8 | apply.replace   |    469,159 |      794,977 |              1.69× |
|       8 | value.random    | 13,215,202 |   45,285,664 |              3.43× |
|     100 | create.sequence |     56,820 |       76,472 |              1.35× |
|     100 | batch.insert    |  2,089,436 |       88,930 |              0.04× |
|     100 | replace.random  |    958,009 |    1,253,459 |              1.31× |
|     100 | apply.replace   |    623,300 |      900,192 |              1.44× |
|     100 | value.random    |  9,984,433 |   43,102,721 |              4.32× |

#### Memory and encoded size

| Indices | Mode         | Estimated allocated memory (KiB) | MessagePack (KiB) | MessagePack + gzip (KiB) |
| ------: | ------------ | -------------------------------: | ----------------: | -----------------------: |
|       2 | Projection   |                             0.63 |              0.03 |                     0.04 |
|       2 | Static tuple |                             0.68 |              0.04 |                     0.05 |
|       4 | Projection   |                             1.33 |              0.06 |                     0.05 |
|       4 | Static tuple |                             0.90 |              0.06 |                     0.07 |
|       8 | Projection   |                             2.17 |              0.12 |                     0.08 |
|       8 | Static tuple |                             1.34 |              0.10 |                     0.09 |
|     100 | Projection   |                            20.08 |              0.67 |                     0.57 |
|     100 | Static tuple |                            11.29 |              0.51 |                     0.35 |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. Fixtures are hydrated compacted snapshots after one replacement per field. Each case warms up for ≥25 ms and measures ≥50 ms of API time; mutation bursts restart after 4,096 replacements. Batch insertions use 512 fresh instances per burst, constructed outside timing. Peer authoring, encoding, result checks, destruction and explicit JS process garbage collection are outside API timings. Memory estimates include live native allocations, exercised runtime buffers and JS array slots, including Footage arrays, for one instance. Referenced payload contents, unused WASM capacity and JS object headers are excluded.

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

2026-12-12T17:48:41.229Z · local run

3 runs; median throughput in ops/s. Sizes are UTF-16 code units.

| Operation            | 1,024 array | 1,024 string | 65,536 array | 65,536 string | 1,048,576 array | 1,048,576 string |
| -------------------- | ----------: | -----------: | -----------: | ------------: | --------------: | ---------------: |
| insert               |     433,425 |    1,509,990 |        3,804 |     2,325,555 |             240 |        2,404,320 |
| insert.append        |      54,708 |      146,798 |          888 |        56,723 |              34 |            1,782 |
| replace              |     277,039 |      501,552 |        3,354 |       615,523 |             229 |          639,575 |
| remove               |     887,627 |      817,557 |      224,295 |       840,878 |          49,876 |          894,587 |
| remove.middle        |     481,860 |      988,775 |        3,757 |       956,518 |             178 |        1,104,043 |
| replace.middle       |     391,986 |      649,927 |        3,318 |       716,886 |             272 |          788,526 |
| apply                |     960,420 |      755,406 |      789,469 |       751,629 |         798,168 |          852,286 |
| apply.array          |   1,637,287 |      401,480 |    1,290,323 |         4,270 |       1,337,513 |              264 |
| concurrent.apply     |      15,904 |      243,381 |          237 |         6,568 |              12 |              604 |
| merge                |     311,793 |      768,697 |        3,926 |       721,927 |             256 |          678,382 |
| create               |     350,990 |      724,366 |        3,899 |       911,154 |             271 |          761,706 |
| value.random         |  12,849,566 |   14,740,109 |   15,249,087 |    12,253,613 |      15,879,431 |        9,789,602 |
| values.range         |   7,044,761 |    4,469,445 |    4,422,247 |     5,683,068 |       7,048,511 |        5,383,121 |
| values.array         |     704,277 |      445,316 |        3,826 |         3,727 |             400 |              209 |
| values.text          |      77,746 |   12,036,660 |        1,047 |    15,976,792 |              74 |        8,254,840 |
| sequence.array       |     594,781 |      396,997 |        4,469 |         3,865 |             423 |              225 |
| sequence.text        |     102,032 |    4,644,538 |        1,110 |     3,774,921 |              49 |        3,428,192 |
| sequence.edited.text |     101,927 |    1,629,060 |        1,343 |     2,221,004 |              15 |        1,656,014 |
| sequence.masked.text |      89,505 |      266,014 |        1,140 |       219,695 |              45 |          217,346 |

Encoded snapshots use string Footage in both representations.

#### Memory and encoded size

| UTF-16 code units | Representation | Estimated MiB | Snapshot MessagePack KiB | Snapshot gzip KiB | Gossip MessagePack KiB | Gossip gzip KiB |
| ----------------: | -------------- | ------------: | -----------------------: | ----------------: | ---------------------: | --------------: |
|              1024 | array          |          0.01 |                     1.02 |              0.05 |                   2.02 |            0.05 |
|              1024 | string         |          0.00 |                     1.02 |              0.05 |                   1.02 |            0.05 |
|             65536 | array          |          0.50 |                    64.02 |              0.12 |                 128.02 |            0.18 |
|             65536 | string         |          0.13 |                    64.02 |              0.12 |                  64.02 |            0.12 |
|           1048576 | array          |          8.00 |                  1024.02 |              1.05 |                2048.02 |            2.04 |
|           1048576 | string         |          2.00 |                  1024.02 |              1.05 |                1024.02 |            1.05 |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. Memory includes the identical text payload in both representations. Splitting and text assembly are included where required; peer preparation, encoding and explicit JS process garbage collection are outside API timings.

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

2026-12-12T17:49:32.218Z · local run

3 runs, 6,000 edits. Median results; string Footage in both modes.

| Workload   | Words    | Snapshot KiB | Snapshot gzip KiB | Mean update B | Encode ops/s | Load ops/s | Receive batches/s |
| ---------- | -------- | -----------: | ----------------: | ------------: | -----------: | ---------: | ----------------: |
| append     | unpacked |         5.90 |              3.61 |         22.88 |       23,528 |    144,098 |               117 |
| append     | packed   |         5.90 |              3.61 |         13.98 |       21,372 |    192,671 |               200 |
| prepend    | unpacked |        40.07 |             18.07 |         22.94 |        1,355 |        554 |               133 |
| prepend    | packed   |         5.90 |              3.61 |         13.99 |       22,209 |      1,243 |               179 |
| random     | unpacked |       138.05 |             57.31 |         39.88 |          354 |        144 |                52 |
| random     | packed   |        49.58 |             35.37 |         23.45 |       11,887 |        279 |                74 |
| concurrent | unpacked |        92.24 |             42.76 |         32.34 |          487 |        158 |                36 |
| concurrent | packed   |        38.94 |             28.17 |         20.71 |       15,401 |        385 |                93 |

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

2026-12-12T17:49:56.854Z · local run

3 runs, 6,000 edits per author. Concurrent authors edit independent views; causal authors exchange history before the second author edits. Median results.

| Workload              | Mode       | Author edits/s | Apply edits/s | Receive edits/s | Update/author KiB | Document KiB | Memory MiB |
| --------------------- | ---------- | -------------: | ------------: | --------------: | ----------------: | -----------: | ---------: |
| append                | individual |      1,432,186 |     2,233,389 |       1,120,825 |             76.05 |         5.99 |       0.00 |
| append                | batch      |        912,631 |   273,972,603 |     217,391,304 |              5.88 |         5.99 |       0.00 |
| prepend               | individual |      1,089,780 |     1,653,211 |         597,455 |             76.11 |         5.99 |       0.88 |
| prepend               | batch      |      1,154,957 |     1,744,642 |       1,618,603 |              5.89 |         5.99 |       0.88 |
| random.characters     | individual |        637,728 |       678,695 |         564,069 |             82.09 |        28.31 |       0.91 |
| random.characters     | batch      |        549,330 |     1,048,658 |       1,367,771 |             22.95 |        28.31 |       0.91 |
| random.words          | individual |        846,621 |     1,039,951 |         613,365 |            125.68 |        73.88 |       0.92 |
| random.words          | batch      |        803,546 |     1,188,613 |         688,563 |             59.71 |        73.88 |       0.92 |
| concurrent.characters | individual |      1,028,472 |       821,468 |         644,680 |             82.04 |        56.41 |       1.81 |
| concurrent.characters | batch      |        841,208 |     1,487,818 |       1,370,927 |             22.92 |        56.41 |       1.81 |
| concurrent.words      | individual |        712,230 |       514,845 |         443,815 |            125.74 |       147.81 |       1.84 |
| concurrent.words      | batch      |        677,342 |     1,157,910 |         974,089 |             59.79 |       147.81 |       1.84 |
| concurrent.mixed      | individual |        533,416 |       585,869 |         387,224 |            154.61 |        97.82 |       1.42 |
| concurrent.mixed      | batch      |        401,387 |       793,835 |         688,385 |             56.87 |        97.82 |       1.42 |
| causal.characters     | individual |        553,965 |       791,447 |         454,241 |             88.96 |        63.81 |       1.82 |
| causal.characters     | batch      |        313,621 |       774,653 |         842,969 |             23.18 |        63.81 |       1.82 |
| causal.words          | individual |        737,903 |       721,644 |         500,532 |            135.13 |       156.41 |       1.85 |
| causal.words          | batch      |        705,675 |     1,175,249 |         997,556 |             60.68 |       156.41 |       1.85 |
| causal.mixed          | individual |        400,001 |       567,744 |         450,089 |            161.05 |       103.75 |       1.42 |
| causal.mixed          | batch      |        498,996 |       721,622 |         796,792 |             57.34 |       103.75 |       1.42 |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. Both modes group each author's binary Gossip into one MessagePack message. Batch Footage is uncompressed. Receive includes MessagePack decoding; apply excludes it. Document size follows complete acknowledgement exchange. Memory estimates include native allocations and JS array slots, including Footage arrays, for one receiver recreated from that compact checkpoint in a fresh runtime. The author runtime and referenced payload contents are excluded. Preparation, verification, destruction and explicit JS process garbage collection are outside timings.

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

2026-12-12T17:50:11.834Z · local run

3 runs; median throughput in ops/s. One attachment value per range, not per Frame.

| Frames | Operation            |  disabled |   enabled | single.range |    ranges |
| -----: | -------------------- | --------: | --------: | -----------: | --------: |
|    100 | insert               |   839,198 |   387,349 |      426,583 |   455,564 |
|    100 | replace              |   208,778 |   143,439 |      137,565 |   167,101 |
|    100 | remove               |   355,298 |   218,313 |      180,886 |   128,294 |
|    100 | apply                |   439,034 |   331,849 |      124,431 |   110,121 |
|    100 | sequence             |   777,783 |   472,108 |      356,533 |   136,187 |
|    100 | create               |   362,989 |    54,664 |      153,437 |   148,574 |
|    100 | create.empty         |   971,295 |   206,552 |      213,203 |   286,084 |
|    100 | attachments          | 1,797,161 | 1,395,690 |    1,062,461 | 1,065,973 |
|    100 | value.attached       | 1,408,649 |   867,365 |    1,507,850 | 1,478,193 |
|    100 | values.attached      |   702,338 |   627,658 |      794,268 |   535,357 |
|    100 | values.attached.text | 1,332,791 | 1,021,281 |    1,426,606 |   630,571 |
|   6000 | insert               |   603,236 |   327,963 |      380,321 |   140,619 |
|   6000 | replace              |   158,460 |    38,313 |      186,191 |    44,171 |
|   6000 | remove               |   180,796 |   128,356 |      185,803 |    80,496 |
|   6000 | apply                |   304,030 |   131,037 |      142,560 |   104,367 |
|   6000 | sequence             |   591,997 |   447,379 |      289,912 |    13,916 |
|   6000 | create               |   354,507 |   118,760 |      122,432 |    20,297 |
|   6000 | create.empty         | 1,203,980 |   182,591 |      250,953 |   195,303 |
|   6000 | attachments          | 2,385,001 | 1,428,621 |      873,757 |   102,321 |
|   6000 | value.attached       | 1,693,122 | 1,230,473 |    1,254,038 | 1,382,756 |
|   6000 | values.attached      |    46,816 |    38,100 |       43,922 |    18,128 |
|   6000 | values.attached.text |   882,901 |   880,406 |      922,782 |    21,101 |

| Frames | Mode         | Estimated KiB | Snapshot KiB | Snapshot gzip KiB | Update bytes |
| -----: | ------------ | ------------: | -----------: | ----------------: | -----------: |
|    100 | disabled     |          0.47 |         0.11 |              0.04 |           13 |
|    100 | enabled      |          0.47 |         0.12 |              0.04 |           13 |
|    100 | single.range |          0.48 |         0.12 |              0.04 |           13 |
|    100 | ranges       |          0.95 |         0.13 |              0.06 |           14 |
|   6000 | disabled     |          0.47 |         5.88 |              0.07 |           14 |
|   6000 | enabled      |          0.47 |         5.88 |              0.07 |           14 |
|   6000 | single.range |          0.48 |         5.88 |              0.07 |           14 |
|   6000 | ranges       |         24.73 |         6.08 |              0.09 |           15 |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. Payloads, transport encoding and explicit JS process garbage collection are outside API timings. Memory estimates cover one instance’s native allocation and JS array slots, including Footage arrays. Referenced Footage and attachment payload contents are excluded.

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

2026-12-12T15:47:17.496Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/48993212821)

The latest verification passed 516 Vitest tests and 171 compatibility checks.
The configured 100% coverage threshold is met (100% statements, 100% branches, 100% functions, 100% lines).
See the [test suites](test/README.md) and
[automated test report](https://sovereignbase.dev/sequencer/tests/).

### Works everywhere where JavaScript and Wasm works

2026-12-12T15:47:17.504Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/48993212821)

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
