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

2026-11-29T18:56:30.865Z · local run

#### Moderate bundle size

| Format   | Raw (KiB) | Minified (KiB) | Minified + gzip (KiB) |
| -------- | --------: | -------------: | --------------------: |
| ESM      |    234.05 |         186.97 |                 65.06 |
| CommonJS |    234.27 |         189.77 |                 65.38 |

Both bundles include WASM. Terser uses three compression passes; gzip uses level 9.

#### Average throughput during editing to checkpoint

Arithmetic means of 3 runs, in ops/s, from each phase's start to checkpoint.
Strips contain 1–100 Frames (visible entries). Headers show Strip counts and mean Frame counts.

**↑ Scale up (0 → 25,000 Strips)**

| Method / case  | 1,000 Strips<br>50,871 Frames | 5,000 Strips<br>252,214 Frames | 10,000 Strips<br>504,871 Frames | 15,000 Strips<br>758,280 Frames | 20,000 Strips<br>1,010,749 Frames | 25,000 Strips<br>1,264,003 Frames |
| -------------- | ----------------------------: | -----------------------------: | ------------------------------: | ------------------------------: | --------------------------------: | --------------------------------: |
| apply.random   |                       195,286 |                        272,351 |                         295,400 |                         310,504 |                           305,462 |                           305,144 |
| insert.head    |                       793,415 |                      1,038,152 |                       1,139,156 |                       1,196,631 |                         1,230,171 |                         1,235,579 |
| insert.random  |                       462,678 |                        550,575 |                         588,727 |                         591,613 |                           582,228 |                           581,443 |
| insert.tail    |                       906,059 |                      1,133,968 |                       1,257,411 |                       1,235,753 |                         1,288,736 |                         1,261,946 |
| remove.head    |                             — |                              — |                               — |                               — |                                 — |                                 — |
| remove.random  |                       346,844 |                        410,374 |                         452,779 |                         468,644 |                           481,302 |                           482,113 |
| remove.tail    |                             — |                              — |                               — |                               — |                                 — |                                 — |
| replace.head   |                       346,460 |                        413,363 |                         476,718 |                         496,695 |                           514,188 |                           505,143 |
| replace.random |                       312,966 |                        326,787 |                         357,506 |                         363,979 |                           369,581 |                           368,900 |
| replace.tail   |                       301,388 |                        429,154 |                         487,319 |                         503,650 |                           513,071 |                           520,438 |
| value.head     |                     1,579,616 |                      2,487,112 |                       2,828,211 |                       3,044,860 |                         3,175,373 |                         3,212,459 |
| value.random   |                     1,137,406 |                        985,394 |                         994,013 |                         996,362 |                           996,999 |                           975,124 |
| value.tail     |                     3,777,594 |                      5,084,811 |                       5,612,970 |                       5,998,465 |                         6,290,846 |                         6,443,733 |

**↓ Scale down (25,000 → 0 Strips)**

| Method / case  | 20,000 Strips<br>1,012,742 Frames | 15,000 Strips<br>755,860 Frames | 10,000 Strips<br>504,103 Frames | 5,000 Strips<br>251,203 Frames | 1,000 Strips<br>51,057 Frames | 0 Strips<br>0 Frames |
| -------------- | --------------------------------: | ------------------------------: | ------------------------------: | -----------------------------: | ----------------------------: | -------------------: |
| apply.random   |                           332,842 |                         329,697 |                         324,242 |                        325,568 |                       329,264 |              330,560 |
| insert.head    |                                 — |                               — |                               — |                              — |                             — |                    — |
| insert.random  |                           534,484 |                         546,045 |                         547,722 |                        554,401 |                       560,584 |              566,699 |
| insert.tail    |                                 — |                               — |                               — |                              — |                             — |                    — |
| remove.head    |                           739,221 |                         738,246 |                         699,233 |                        714,503 |                       722,154 |              723,362 |
| remove.random  |                           427,599 |                         469,917 |                         486,591 |                        499,529 |                       509,823 |              514,676 |
| remove.tail    |                           781,297 |                         785,204 |                         784,706 |                        752,937 |                       761,039 |              763,866 |
| replace.head   |                           510,618 |                         488,704 |                         492,637 |                        486,634 |                       486,491 |              488,115 |
| replace.random |                           344,896 |                         331,532 |                         351,709 |                        355,882 |                       363,375 |              367,687 |
| replace.tail   |                           255,012 |                         205,919 |                         168,923 |                        192,439 |                       208,906 |              213,825 |
| value.head     |                         2,489,418 |                       2,488,684 |                       2,460,873 |                      2,424,883 |                     2,394,284 |            2,393,181 |
| value.random   |                           973,966 |                         944,911 |                         953,340 |                        955,436 |                       968,859 |              981,284 |
| value.tail     |                         4,501,283 |                       4,409,579 |                       4,372,927 |                      4,328,596 |                     4,325,698 |            4,281,038 |

#### API throughput at checkpoint

Checkpoint calls, in ops/s, averaged across runs.

**↑ Scale up (0 → 25,000 Strips)**

| Method                            | 1,000 Strips<br>50,871 Frames | 5,000 Strips<br>252,214 Frames | 10,000 Strips<br>504,871 Frames | 15,000 Strips<br>758,280 Frames | 20,000 Strips<br>1,010,749 Frames | 25,000 Strips<br>1,264,003 Frames |
| --------------------------------- | ----------------------------: | -----------------------------: | ------------------------------: | ------------------------------: | --------------------------------: | --------------------------------: |
| new Projection(actorID, sequence) |                         2,539 |                          1,288 |                             640 |                             428 |                               290 |                               216 |
| sequence()                        |                           532 |                            122 |                              86 |                              74 |                                51 |                                45 |
| values()                          |                           569 |                            191 |                             179 |                             146 |                               119 |                                92 |

**↓ Scale down (25,000 → 0 Strips)**

| Method                            | 20,000 Strips<br>1,012,742 Frames | 15,000 Strips<br>755,860 Frames | 10,000 Strips<br>504,103 Frames | 5,000 Strips<br>251,203 Frames | 1,000 Strips<br>51,057 Frames | 0 Strips<br>0 Frames |
| --------------------------------- | --------------------------------: | ------------------------------: | ------------------------------: | -----------------------------: | ----------------------------: | -------------------: |
| new Projection(actorID, sequence) |                               283 |                             313 |                             566 |                          1,064 |                         5,067 |               33,104 |
| sequence()                        |                                56 |                              58 |                              80 |                             99 |                           143 |               55,151 |
| values()                          |                               124 |                             125 |                             205 |                            361 |                         1,987 |              135,429 |

#### Sequence disk size at checkpoint

Complete exported Sequences, including Footage and acknowledgements. Sizes are in KiB.

**↑ Scale up (0 → 25,000 Strips)**

| Encoding           | 1,000 Strips<br>50,871 Frames | 5,000 Strips<br>252,214 Frames | 10,000 Strips<br>504,871 Frames | 15,000 Strips<br>758,280 Frames | 20,000 Strips<br>1,010,749 Frames | 25,000 Strips<br>1,264,003 Frames |
| ------------------ | ----------------------------: | -----------------------------: | ------------------------------: | ------------------------------: | --------------------------------: | --------------------------------: |
| JSON               |                        277.19 |                       1,621.52 |                        3,266.33 |                        4,932.75 |                          7,107.99 |                          9,266.52 |
| JSON + gzip        |                         14.58 |                          73.44 |                          148.93 |                          225.88 |                            310.79 |                            392.58 |
| MessagePack        |                        164.81 |                         818.92 |                        1,646.03 |                        3,553.60 |                          5,126.26 |                          6,551.31 |
| MessagePack + gzip |                         12.38 |                          61.63 |                          124.81 |                          200.05 |                            263.47 |                            335.09 |

**↓ Scale down (25,000 → 0 Strips)**

| Encoding           | 20,000 Strips<br>1,012,742 Frames | 15,000 Strips<br>755,860 Frames | 10,000 Strips<br>504,103 Frames | 5,000 Strips<br>251,203 Frames | 1,000 Strips<br>51,057 Frames | 0 Strips<br>0 Frames |
| ------------------ | --------------------------------: | ------------------------------: | ------------------------------: | -----------------------------: | ----------------------------: | -------------------: |
| JSON               |                          7,576.55 |                        5,709.13 |                        3,810.58 |                       1,886.26 |                        381.05 |                 0.02 |
| JSON + gzip        |                            326.62 |                          247.44 |                          164.63 |                          79.52 |                         15.97 |                 0.03 |
| MessagePack        |                          5,314.83 |                        3,986.78 |                        2,658.67 |                       1,318.44 |                        266.79 |                 0.01 |
| MessagePack + gzip |                            278.08 |                          209.77 |                          139.95 |                          67.75 |                         13.66 |                 0.03 |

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

2026-11-29T17:06:57.507Z · local run

The latest verification passed 494 Vitest tests and 152 compatibility checks (1 failed).
The configured 100% coverage threshold is met (100% statements, 100% branches, 100% functions, 100% lines).
See the [test suites](test/README.md) and
[automated test report](https://sovereignbase.dev/sequencer/tests/).

### Works everywhere where JavaScript and Wasm works

2026-11-29T15:11:16.798Z · local run

Runtimes covered by the latest compatibility verification:

- Node.js, ESM: passed
- Node.js, CommonJS: passed
- Deno: passed
- Bun: passed
- Edge Runtime: passed
- Cloudflare Workers through workerd: passed
- Chromium browser windows: passed
- Firefox browser windows: failed (matching Playwright browser binary unavailable)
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
