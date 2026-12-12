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

2026-12-10T12:58:21.084Z · local run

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
| apply.random   |                       341,513 |                        316,697 |                         311,895 |                         316,480 |                           315,510 |                           311,476 |
| insert.head    |                     1,134,389 |                      1,151,420 |                       1,203,313 |                       1,221,665 |                         1,230,719 |                         1,236,222 |
| insert.random  |                       670,356 |                        599,949 |                         582,368 |                         578,197 |                           557,839 |                           554,663 |
| insert.tail    |                     1,288,096 |                      1,355,066 |                       1,377,370 |                       1,296,128 |                         1,325,101 |                         1,296,475 |
| remove.head    |                             — |                              — |                               — |                               — |                                 — |                                 — |
| remove.random  |                       597,901 |                        482,218 |                         480,634 |                         479,291 |                           482,229 |                           480,839 |
| remove.tail    |                             — |                              — |                               — |                               — |                                 — |                                 — |
| replace.head   |                       527,312 |                        523,390 |                         516,164 |                         531,355 |                           541,490 |                           530,339 |
| replace.random |                       424,278 |                        357,790 |                         355,827 |                         349,552 |                           351,648 |                           352,186 |
| replace.tail   |                       493,488 |                        461,631 |                         497,337 |                         510,096 |                           518,136 |                           527,778 |
| value.head     |                     2,330,899 |                      2,835,062 |                       2,976,555 |                       3,149,532 |                         3,241,452 |                         3,272,101 |
| value.random   |                     1,324,543 |                        936,808 |                         891,021 |                         870,464 |                           861,596 |                           852,046 |
| value.tail     |                     4,730,546 |                      5,082,590 |                       5,575,277 |                       5,947,974 |                         6,238,448 |                         6,368,744 |

**↓ Scale down (25,000 → 0 Strips)**

| Method / case  | 20,000 Strips<br>1,012,742 Frames | 15,000 Strips<br>755,860 Frames | 10,000 Strips<br>504,103 Frames | 5,000 Strips<br>251,203 Frames | 1,000 Strips<br>51,057 Frames | 0 Strips<br>0 Frames |
| -------------- | --------------------------------: | ------------------------------: | ------------------------------: | -----------------------------: | ----------------------------: | -------------------: |
| apply.random   |                           316,655 |                         309,118 |                         314,557 |                        315,009 |                       321,504 |              325,150 |
| insert.head    |                                 — |                               — |                               — |                              — |                             — |                    — |
| insert.random  |                           493,700 |                         502,729 |                         508,118 |                        513,796 |                       528,274 |              537,433 |
| insert.tail    |                                 — |                               — |                               — |                              — |                             — |                    — |
| remove.head    |                           788,362 |                         783,403 |                         747,326 |                        759,911 |                       776,408 |              782,160 |
| remove.random  |                           450,093 |                         470,148 |                         481,978 |                        490,299 |                       504,775 |              512,805 |
| remove.tail    |                           848,646 |                         770,218 |                         799,276 |                        819,625 |                       836,744 |              845,213 |
| replace.head   |                           518,624 |                         497,379 |                         508,209 |                        502,598 |                       503,390 |              507,921 |
| replace.random |                           313,704 |                         320,854 |                         339,222 |                        343,321 |                       355,976 |              362,006 |
| replace.tail   |                           247,631 |                         159,979 |                         157,643 |                        157,597 |                       168,514 |              173,526 |
| value.head     |                         2,439,052 |                       2,378,844 |                       2,390,498 |                      2,382,586 |                     2,382,627 |            2,397,646 |
| value.random   |                           832,655 |                         827,562 |                         832,242 |                        835,918 |                       858,689 |              874,376 |
| value.tail     |                         4,336,584 |                       4,162,624 |                       4,173,046 |                      4,161,084 |                     4,169,925 |            4,198,875 |

#### API throughput at checkpoint

Checkpoint calls, in ops/s, averaged across runs.

**↑ Scale up (0 → 25,000 Strips)**

| Method                            | 1,000 Strips<br>50,871 Frames | 5,000 Strips<br>252,214 Frames | 10,000 Strips<br>504,871 Frames | 15,000 Strips<br>758,280 Frames | 20,000 Strips<br>1,010,749 Frames | 25,000 Strips<br>1,264,003 Frames |
| --------------------------------- | ----------------------------: | -----------------------------: | ------------------------------: | ------------------------------: | --------------------------------: | --------------------------------: |
| new Projection(actorID, sequence) |                         4,890 |                          1,231 |                             625 |                             418 |                               287 |                               227 |
| sequence()                        |                           943 |                            167 |                             115 |                              84 |                                57 |                                43 |
| values()                          |                         1,423 |                            322 |                             222 |                             142 |                               121 |                                79 |

**↓ Scale down (25,000 → 0 Strips)**

| Method                            | 20,000 Strips<br>1,012,742 Frames | 15,000 Strips<br>755,860 Frames | 10,000 Strips<br>504,103 Frames | 5,000 Strips<br>251,203 Frames | 1,000 Strips<br>51,057 Frames | 0 Strips<br>0 Frames |
| --------------------------------- | --------------------------------: | ------------------------------: | ------------------------------: | -----------------------------: | ----------------------------: | -------------------: |
| new Projection(actorID, sequence) |                               270 |                             384 |                             555 |                          1,195 |                         5,763 |               34,001 |
| sequence()                        |                                63 |                              79 |                             116 |                            160 |                           286 |               64,066 |
| values()                          |                               119 |                             157 |                             198 |                            437 |                         2,020 |              107,769 |

#### Sequence disk size at checkpoint

Complete exported Sequences, including Footage and acknowledgements. Sizes are in KiB.

**↑ Scale up (0 → 25,000 Strips)**

| Encoding           | 1,000 Strips<br>50,871 Frames | 5,000 Strips<br>252,214 Frames | 10,000 Strips<br>504,871 Frames | 15,000 Strips<br>758,280 Frames | 20,000 Strips<br>1,010,749 Frames | 25,000 Strips<br>1,264,003 Frames |
| ------------------ | ----------------------------: | -----------------------------: | ------------------------------: | ------------------------------: | --------------------------------: | --------------------------------: |
| JSON               |                        277.64 |                       1,619.85 |                        3,266.52 |                        4,928.89 |                          7,105.79 |                          9,265.53 |
| JSON + gzip        |                         14.60 |                          73.44 |                          148.93 |                          225.87 |                            310.87 |                            392.76 |
| MessagePack        |                        164.81 |                         818.92 |                        1,646.03 |                        3,551.05 |                          5,124.46 |                          6,550.30 |
| MessagePack + gzip |                         12.38 |                          61.63 |                          124.79 |                          200.12 |                            263.59 |                            335.16 |

**↓ Scale down (25,000 → 0 Strips)**

| Encoding           | 20,000 Strips<br>1,012,742 Frames | 15,000 Strips<br>755,860 Frames | 10,000 Strips<br>504,103 Frames | 5,000 Strips<br>251,203 Frames | 1,000 Strips<br>51,057 Frames | 0 Strips<br>0 Frames |
| ------------------ | --------------------------------: | ------------------------------: | ------------------------------: | -----------------------------: | ----------------------------: | -------------------: |
| JSON               |                          7,574.73 |                        5,702.34 |                        3,808.89 |                       1,889.55 |                        381.24 |                 0.02 |
| JSON + gzip        |                            326.71 |                          247.14 |                          164.74 |                          79.63 |                         15.96 |                 0.03 |
| MessagePack        |                          5,314.27 |                        3,984.05 |                        2,657.76 |                       1,319.75 |                        266.79 |                 0.01 |
| MessagePack + gzip |                            278.13 |                          209.90 |                          140.03 |                          67.74 |                         13.66 |                 0.03 |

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

2026-12-10T13:00:53.693Z · local run

Arithmetic means of 3 runs. Ordinary Projection versus a static tuple with maxLength. Both contain the same values; replacements preserve the field count.

#### Throughput (ops/s)

| Indices | Method / case   | Projection | Static tuple | Tuple / Projection |
| ------: | --------------- | ---------: | -----------: | -----------------: |
|       2 | create.sequence |    793,010 |      708,528 |              0.89× |
|       2 | batch.insert    |  2,198,383 |      826,326 |              0.38× |
|       2 | replace.random  |  1,217,418 |    1,403,976 |              1.15× |
|       2 | apply.replace   |    662,520 |      888,270 |              1.34× |
|       2 | value.random    | 31,015,406 |   47,262,909 |              1.52× |
|       4 | create.sequence |    629,997 |      650,057 |              1.03× |
|       4 | batch.insert    |  2,108,598 |      801,220 |              0.38× |
|       4 | replace.random  |  1,029,095 |    1,451,609 |              1.41× |
|       4 | apply.replace   |    645,517 |      920,274 |              1.43× |
|       4 | value.random    | 21,747,783 |   49,898,639 |              2.29× |
|       8 | create.sequence |    439,660 |      507,023 |              1.15× |
|       8 | batch.insert    |  2,359,882 |      543,787 |              0.23× |
|       8 | replace.random  |    997,932 |    1,426,997 |              1.43× |
|       8 | apply.replace   |    640,368 |      950,458 |              1.48× |
|       8 | value.random    | 16,816,157 |   47,114,516 |              2.80× |
|     100 | create.sequence |     65,852 |       80,334 |              1.22× |
|     100 | batch.insert    |  2,193,091 |       96,284 |              0.04× |
|     100 | replace.random  |    986,971 |    1,500,182 |              1.52× |
|     100 | apply.replace   |    632,441 |      918,550 |              1.45× |
|     100 | value.random    | 11,676,482 |   46,848,626 |              4.01× |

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

2026-12-10T13:01:42.244Z · local run

3 runs; median throughput in ops/s. Sizes are UTF-16 code units.

| Operation            | 1,024 array | 1,024 string | 65,536 array | 65,536 string | 1,048,576 array | 1,048,576 string |
| -------------------- | ----------: | -----------: | -----------: | ------------: | --------------: | ---------------: |
| insert               |     457,462 |    2,078,238 |        3,625 |     2,651,819 |             282 |        2,774,128 |
| insert.append        |      57,202 |      226,215 |          826 |        59,448 |              39 |            1,787 |
| replace              |     278,994 |      651,695 |        2,897 |       661,632 |             258 |          655,586 |
| remove               |     934,275 |      883,759 |      331,763 |     1,023,488 |          70,512 |        1,080,824 |
| remove.middle        |     487,054 |    1,038,882 |        3,396 |     1,017,867 |             267 |        1,202,796 |
| replace.middle       |     396,241 |      740,199 |        3,748 |       773,042 |             300 |          721,482 |
| apply                |     980,280 |      901,061 |    1,028,164 |       948,027 |         624,343 |        1,102,913 |
| apply.array          |   1,711,015 |      412,101 |    1,557,385 |         4,934 |       1,620,734 |              285 |
| concurrent.apply     |      16,472 |      233,994 |          252 |         6,627 |              14 |              667 |
| merge                |     355,195 |      760,872 |        4,274 |       783,541 |             277 |          771,571 |
| create               |     367,684 |      960,724 |        4,544 |     1,042,173 |             270 |          906,566 |
| value.random         |  19,245,577 |   19,742,138 |   18,758,873 |    20,113,865 |      22,417,733 |       14,132,514 |
| values.range         |   8,401,028 |    6,293,822 |    8,013,842 |     5,572,552 |       8,788,049 |        6,130,503 |
| values.array         |     655,807 |      550,492 |        4,504 |         4,806 |             350 |              288 |
| values.text          |      74,543 |   17,350,648 |        1,236 |    13,049,131 |              75 |       16,413,750 |
| sequence.array       |     546,427 |      459,283 |        4,356 |         3,859 |             357 |              288 |
| sequence.text        |     100,299 |    4,720,621 |        1,462 |     4,835,499 |              49 |        4,958,583 |
| sequence.edited.text |      92,996 |    2,013,776 |        1,628 |     2,584,579 |              17 |        2,549,020 |
| sequence.masked.text |      84,131 |      267,767 |        1,515 |       287,631 |              49 |          289,886 |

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

2026-12-10T13:02:41.217Z · local run

3 runs, 6,000 edits. Median results; string Footage in both modes.

| Workload   | Words    | Snapshot KiB | Snapshot gzip KiB | Mean update B | Encode ops/s | Load ops/s | Receive batches/s |
| ---------- | -------- | -----------: | ----------------: | ------------: | -----------: | ---------: | ----------------: |
| append     | unpacked |         5.90 |              3.61 |         22.88 |       29,052 |    166,938 |               256 |
| append     | packed   |         5.90 |              3.61 |         13.98 |       27,404 |    197,997 |               309 |
| prepend    | unpacked |        40.07 |             18.07 |         22.94 |        1,799 |        786 |               211 |
| prepend    | packed   |         5.90 |              3.61 |         13.99 |       28,856 |      1,643 |               259 |
| random     | unpacked |       138.05 |             57.31 |         39.88 |          463 |        242 |                90 |
| random     | packed   |        49.58 |             35.37 |         23.45 |       14,203 |        517 |               129 |
| concurrent | unpacked |        92.24 |             42.79 |         32.34 |          634 |        237 |               108 |
| concurrent | packed   |        38.94 |             28.23 |         20.71 |       17,225 |        560 |               144 |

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

2026-12-10T13:03:05.704Z · local run

3 runs, 6,000 edits per author. Concurrent authors edit independent views; causal authors exchange history before the second author edits. Median results.

| Workload              | Mode       | Author edits/s | Apply edits/s | Receive edits/s | Update/author KiB | Document KiB | Memory MiB |
| --------------------- | ---------- | -------------: | ------------: | --------------: | ----------------: | -----------: | ---------: |
| append                | individual |      2,483,444 |     3,354,579 |       1,347,558 |             76.05 |         5.99 |      0.012 |
| append                | batch      |      2,039,914 |   422,535,211 |     408,163,265 |              5.88 |         5.99 |      0.012 |
| prepend               | individual |      1,777,725 |     2,262,870 |       1,162,746 |             76.11 |         5.99 |      0.896 |
| prepend               | batch      |      1,675,042 |     3,010,537 |       2,740,727 |              5.89 |         5.99 |      0.896 |
| random.characters     | individual |      1,118,235 |     1,436,747 |         914,035 |             82.09 |        28.31 |      0.917 |
| random.characters     | batch      |        961,816 |     1,539,211 |       1,362,119 |             22.95 |        28.31 |      0.917 |
| random.words          | individual |        983,865 |     1,202,959 |         780,579 |            125.68 |        73.88 |      0.991 |
| random.words          | batch      |        866,614 |     1,497,380 |       1,413,494 |             59.71 |        73.88 |      0.991 |
| concurrent.characters | individual |      1,201,947 |     1,310,788 |         952,011 |             82.04 |        56.41 |      1.834 |
| concurrent.characters | batch      |      1,101,847 |     1,749,144 |       1,525,669 |             22.92 |        56.41 |      1.834 |
| concurrent.words      | individual |      1,145,771 |     1,181,323 |         815,472 |            125.74 |       147.81 |      1.981 |
| concurrent.words      | batch      |        968,828 |     1,599,083 |       1,395,187 |             59.79 |       147.81 |      1.981 |
| concurrent.mixed      | individual |        730,985 |       932,821 |         691,296 |            154.61 |        97.82 |      1.505 |
| concurrent.mixed      | batch      |        913,965 |     1,158,268 |       1,105,828 |             56.87 |        97.83 |      1.505 |
| causal.characters     | individual |        994,052 |     1,260,385 |         878,657 |             88.96 |        63.81 |      1.842 |
| causal.characters     | batch      |      1,161,913 |     1,785,608 |       1,497,436 |             23.18 |        63.81 |      1.842 |
| causal.words          | individual |      1,071,792 |     1,241,041 |         801,775 |            135.13 |       156.41 |      1.989 |
| causal.words          | batch      |      1,114,920 |     1,571,524 |       1,322,416 |             60.68 |       156.41 |      1.989 |
| causal.mixed          | individual |        747,976 |       956,137 |         695,567 |            161.05 |       103.75 |      1.509 |
| causal.mixed          | batch      |        874,158 |     1,176,840 |       1,091,485 |             57.34 |       103.75 |      1.509 |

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

2026-12-10T13:03:18.598Z · local run

3 runs; median throughput in ops/s. One attachment value per range, not per Frame.

| Frames | Operation            |  disabled |   enabled | single.range |    ranges |
| -----: | -------------------- | --------: | --------: | -----------: | --------: |
|    100 | insert               | 1,147,966 |   611,407 |      654,674 |   681,502 |
|    100 | replace              |   496,374 |   283,396 |      333,116 |   317,043 |
|    100 | remove               |   880,207 |   581,030 |      423,969 |   529,579 |
|    100 | apply                |   810,969 |   467,851 |      340,122 |   342,550 |
|    100 | sequence             | 1,472,904 | 1,021,090 |      696,563 |   530,758 |
|    100 | create               |   842,400 |   259,352 |      205,205 |   230,856 |
|    100 | create.empty         | 1,803,492 |   519,793 |      377,967 |   500,997 |
|    100 | attachments          | 5,048,998 | 3,326,160 |    2,203,157 | 1,885,082 |
|    100 | value.attached       | 3,161,958 | 2,186,924 |    2,341,977 | 2,575,696 |
|    100 | values.attached      | 1,337,142 | 1,346,217 |    1,240,742 |   806,156 |
|    100 | values.attached.text | 1,779,593 | 2,098,898 |    2,257,496 |   956,183 |
|   6000 | insert               | 1,168,466 |   798,838 |      697,221 |   361,850 |
|   6000 | replace              |   471,867 |   325,062 |      323,510 |   212,150 |
|   6000 | remove               |   927,169 |   713,875 |      384,772 |   287,505 |
|   6000 | apply                |   663,089 |   611,065 |      447,634 |   197,423 |
|   6000 | sequence             | 1,536,125 |   835,790 |      679,535 |    30,848 |
|   6000 | create               |   817,891 |   275,700 |      244,772 |    46,325 |
|   6000 | create.empty         | 1,635,750 |   414,434 |      478,432 |   417,503 |
|   6000 | attachments          | 4,846,477 | 2,598,243 |    2,227,782 |   151,131 |
|   6000 | value.attached       | 3,065,524 | 2,514,735 |    3,638,948 | 3,818,046 |
|   6000 | values.attached      |    74,226 |    75,595 |       77,913 |    27,487 |
|   6000 | values.attached.text | 2,164,733 | 1,825,271 |    1,914,019 |    71,996 |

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

2026-12-12T14:56:10.320Z · local run

The latest verification passed 516 Vitest tests and 171 compatibility checks.
Coverage was not collected in the latest Vitest run.
See the [test suites](test/README.md) and
[automated test report](https://sovereignbase.dev/sequencer/tests/).

### Works everywhere where JavaScript and Wasm works

2026-12-12T14:56:25.908Z · local run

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
