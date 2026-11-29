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

2026-11-29T19:19:53.708Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/46299978117)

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
| apply.random   |                       359,571 |                        455,065 |                         476,245 |                         491,343 |                           488,880 |                           483,147 |
| insert.head    |                     1,591,870 |                      1,697,416 |                       1,806,737 |                       1,863,332 |                         1,872,398 |                         1,875,318 |
| insert.random  |                       969,355 |                        984,623 |                         980,793 |                         990,997 |                           942,182 |                           938,803 |
| insert.tail    |                     1,844,858 |                      1,996,693 |                       2,054,214 |                       2,026,016 |                         2,076,218 |                         1,862,515 |
| remove.head    |                             — |                              — |                               — |                               — |                                 — |                                 — |
| remove.random  |                       783,547 |                        773,195 |                         786,377 |                         801,890 |                           812,963 |                           805,525 |
| remove.tail    |                             — |                              — |                               — |                               — |                                 — |                                 — |
| replace.head   |                       636,555 |                        755,190 |                         823,386 |                         839,521 |                           832,289 |                           813,611 |
| replace.random |                       578,049 |                        565,863 |                         574,606 |                         558,779 |                           557,768 |                           557,110 |
| replace.tail   |                       594,925 |                        704,016 |                         746,666 |                         791,880 |                           797,458 |                           812,881 |
| value.head     |                     3,503,179 |                      4,958,494 |                       5,539,088 |                       5,999,650 |                         6,265,122 |                         6,445,558 |
| value.random   |                     2,401,797 |                      1,834,736 |                       1,647,497 |                       1,581,815 |                         1,546,810 |                         1,505,406 |
| value.tail     |                     6,704,586 |                      8,312,870 |                       8,885,247 |                       9,690,221 |                        10,149,133 |                        10,502,205 |

**↓ Scale down (25,000 → 0 Strips)**

| Method / case  | 20,000 Strips<br>1,012,742 Frames | 15,000 Strips<br>755,860 Frames | 10,000 Strips<br>504,103 Frames | 5,000 Strips<br>251,203 Frames | 1,000 Strips<br>51,057 Frames | 0 Strips<br>0 Frames |
| -------------- | --------------------------------: | ------------------------------: | ------------------------------: | -----------------------------: | ----------------------------: | -------------------: |
| apply.random   |                           480,653 |                         493,151 |                         503,087 |                        506,504 |                       517,777 |              521,148 |
| insert.head    |                                 — |                               — |                               — |                              — |                             — |                    — |
| insert.random  |                           812,350 |                         871,366 |                         898,472 |                        934,088 |                       959,187 |              972,481 |
| insert.tail    |                                 — |                               — |                               — |                              — |                             — |                    — |
| remove.head    |                         1,231,345 |                       1,248,292 |                       1,168,322 |                      1,203,113 |                     1,225,107 |            1,230,492 |
| remove.random  |                           809,808 |                         853,722 |                         859,687 |                        883,671 |                       903,420 |              913,972 |
| remove.tail    |                         1,059,852 |                       1,153,302 |                       1,198,291 |                      1,233,008 |                     1,256,507 |            1,264,421 |
| replace.head   |                           768,757 |                         754,826 |                         771,559 |                        777,364 |                       789,646 |              795,898 |
| replace.random |                           539,597 |                         539,478 |                         562,065 |                        572,471 |                       593,289 |              602,403 |
| replace.tail   |                           691,735 |                         379,010 |                         391,873 |                        446,704 |                       472,474 |              481,324 |
| value.head     |                         4,102,393 |                       4,159,751 |                       4,168,281 |                      4,185,968 |                     4,232,525 |            4,270,759 |
| value.random   |                         1,361,822 |                       1,401,940 |                       1,419,174 |                      1,442,953 |                     1,490,059 |            1,521,232 |
| value.tail     |                         5,876,913 |                       5,983,463 |                       5,975,569 |                      6,027,510 |                     6,117,940 |            6,163,300 |

#### API throughput at checkpoint

Checkpoint calls, in ops/s, averaged across runs.

**↑ Scale up (0 → 25,000 Strips)**

| Method                            | 1,000 Strips<br>50,871 Frames | 5,000 Strips<br>252,214 Frames | 10,000 Strips<br>504,871 Frames | 15,000 Strips<br>758,280 Frames | 20,000 Strips<br>1,010,749 Frames | 25,000 Strips<br>1,264,003 Frames |
| --------------------------------- | ----------------------------: | -----------------------------: | ------------------------------: | ------------------------------: | --------------------------------: | --------------------------------: |
| new Projection(actorID, sequence) |                         4,729 |                          1,672 |                             754 |                             582 |                               406 |                               348 |
| sequence()                        |                           709 |                            163 |                             102 |                              84 |                                55 |                                47 |
| values()                          |                           833 |                            270 |                             244 |                             165 |                               126 |                                98 |

**↓ Scale down (25,000 → 0 Strips)**

| Method                            | 20,000 Strips<br>1,012,742 Frames | 15,000 Strips<br>755,860 Frames | 10,000 Strips<br>504,103 Frames | 5,000 Strips<br>251,203 Frames | 1,000 Strips<br>51,057 Frames | 0 Strips<br>0 Frames |
| --------------------------------- | --------------------------------: | ------------------------------: | ------------------------------: | -----------------------------: | ----------------------------: | -------------------: |
| new Projection(actorID, sequence) |                               407 |                             540 |                             793 |                          1,687 |                         6,594 |               50,340 |
| sequence()                        |                                65 |                              79 |                              99 |                            127 |                           192 |               82,804 |
| values()                          |                               133 |                             176 |                             255 |                            492 |                         1,965 |              219,120 |

#### Sequence disk size at checkpoint

Complete exported Sequences, including Footage and acknowledgements. Sizes are in KiB.

**↑ Scale up (0 → 25,000 Strips)**

| Encoding           | 1,000 Strips<br>50,871 Frames | 5,000 Strips<br>252,214 Frames | 10,000 Strips<br>504,871 Frames | 15,000 Strips<br>758,280 Frames | 20,000 Strips<br>1,010,749 Frames | 25,000 Strips<br>1,264,003 Frames |
| ------------------ | ----------------------------: | -----------------------------: | ------------------------------: | ------------------------------: | --------------------------------: | --------------------------------: |
| JSON               |                        277.41 |                       1,620.42 |                        3,265.50 |                        4,927.08 |                          7,103.12 |                          9,260.09 |
| JSON + gzip        |                         14.60 |                          73.44 |                          148.96 |                          225.77 |                            310.86 |                            392.58 |
| MessagePack        |                        164.81 |                         818.92 |                        1,646.03 |                        3,553.60 |                          5,126.26 |                          6,551.31 |
| MessagePack + gzip |                         12.38 |                          61.63 |                          124.81 |                          200.05 |                            263.46 |                            335.08 |

**↓ Scale down (25,000 → 0 Strips)**

| Encoding           | 20,000 Strips<br>1,012,742 Frames | 15,000 Strips<br>755,860 Frames | 10,000 Strips<br>504,103 Frames | 5,000 Strips<br>251,203 Frames | 1,000 Strips<br>51,057 Frames | 0 Strips<br>0 Frames |
| ------------------ | --------------------------------: | ------------------------------: | ------------------------------: | -----------------------------: | ----------------------------: | -------------------: |
| JSON               |                          7,567.89 |                        5,704.93 |                        3,812.19 |                       1,888.02 |                        381.08 |                 0.02 |
| JSON + gzip        |                            326.56 |                          247.53 |                          164.91 |                          79.57 |                         15.98 |                 0.03 |
| MessagePack        |                          5,314.83 |                        3,986.78 |                        2,658.67 |                       1,319.12 |                        266.79 |                 0.01 |
| MessagePack + gzip |                            278.14 |                          209.79 |                          139.93 |                          67.72 |                         13.65 |                 0.03 |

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

2026-11-29T19:21:45.646Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/46299978117)

Arithmetic means of 3 runs. Ordinary Projection versus a static tuple with maxLength. Both contain the same values; replacements preserve the field count.

#### Throughput (ops/s)

| Indices | Method / case   | Projection | Static tuple | Tuple / Projection |
| ------: | --------------- | ---------: | -----------: | -----------------: |
|       2 | create.sequence |    942,167 |      757,273 |              0.80× |
|       2 | batch.insert    |  3,727,996 |    1,264,777 |              0.34× |
|       2 | replace.random  |  1,334,891 |    2,043,977 |              1.53× |
|       2 | apply.replace   |    784,407 |      872,287 |              1.11× |
|       2 | value.random    | 40,625,275 |   69,773,265 |              1.72× |
|       4 | create.sequence |    684,963 |      710,209 |              1.04× |
|       4 | batch.insert    |  3,819,825 |    1,120,440 |              0.29× |
|       4 | replace.random  |  1,106,745 |    1,715,049 |              1.55× |
|       4 | apply.replace   |    785,892 |      995,462 |              1.27× |
|       4 | value.random    | 30,000,886 |   71,508,213 |              2.38× |
|       8 | create.sequence |    507,752 |      543,750 |              1.07× |
|       8 | batch.insert    |  3,807,998 |      818,489 |              0.21× |
|       8 | replace.random  |  1,085,241 |    1,967,189 |              1.81× |
|       8 | apply.replace   |    780,525 |      992,479 |              1.27× |
|       8 | value.random    | 24,693,207 |   71,468,537 |              2.89× |
|     100 | create.sequence |     91,430 |      101,425 |              1.11× |
|     100 | batch.insert    |  3,817,510 |      135,607 |              0.04× |
|     100 | replace.random  |  1,149,093 |    2,094,020 |              1.82× |
|     100 | apply.replace   |    774,607 |      993,950 |              1.28× |
|     100 | value.random    | 16,758,645 |   68,239,548 |              4.07× |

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

2026-11-29T19:22:31.538Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/46299978117)

3 runs; median throughput in ops/s. Sizes are UTF-16 code units.

| Operation            | 1,024 array | 1,024 string | 65,536 array | 65,536 string | 1,048,576 array | 1,048,576 string |
| -------------------- | ----------: | -----------: | -----------: | ------------: | --------------: | ---------------: |
| insert               |     713,252 |    2,658,214 |        4,366 |     2,505,906 |             245 |        2,674,334 |
| insert.append        |      73,415 |      426,032 |          954 |       102,426 |              43 |            2,191 |
| replace              |     430,852 |      785,690 |        3,423 |       899,996 |             235 |          826,714 |
| remove               |   1,308,456 |    1,424,786 |      474,185 |     1,426,259 |         142,872 |        1,336,848 |
| remove.middle        |     696,873 |    1,289,150 |        3,551 |     1,315,338 |             248 |        1,321,511 |
| replace.middle       |     573,606 |      953,239 |        3,498 |       975,679 |             266 |          965,319 |
| apply                |   1,452,082 |    1,309,222 |    1,234,258 |     1,261,084 |       1,117,269 |        1,232,410 |
| apply.array          |   2,313,777 |      658,388 |    2,093,792 |         4,299 |       2,221,452 |              245 |
| concurrent.apply     |      31,097 |      399,617 |          373 |         8,903 |              21 |              536 |
| merge                |     506,933 |    1,039,676 |        4,308 |     1,054,381 |             259 |        1,075,811 |
| create               |     484,571 |      931,515 |        4,307 |     1,031,182 |             253 |        1,059,837 |
| value.random         |  23,693,232 |   23,786,157 |   24,542,745 |    30,628,672 |      34,015,855 |       31,878,758 |
| values.range         |  12,151,981 |   11,405,966 |   13,227,970 |    11,493,597 |      15,115,698 |       11,460,748 |
| values.array         |   1,304,966 |    1,165,347 |        4,379 |         4,198 |             248 |              249 |
| values.text          |     144,819 |   23,178,905 |        1,689 |    21,421,460 |             104 |       24,515,221 |
| sequence.array       |     900,154 |      738,614 |        4,388 |         4,326 |             250 |              253 |
| sequence.text        |     186,341 |    7,966,066 |        3,031 |     7,722,947 |              39 |        8,663,488 |
| sequence.edited.text |     189,422 |    4,323,428 |        2,988 |     4,689,293 |              37 |        4,633,074 |
| sequence.masked.text |     160,031 |      443,265 |        2,890 |       455,446 |              37 |          449,125 |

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

2026-11-29T19:23:59.782Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/46299978117)

3 runs, 6,000 edits. Median results; string Footage in both modes.

| Workload   | Words    | Snapshot KiB | Snapshot gzip KiB | Mean update B | Encode ops/s | Load ops/s | Receive batches/s |
| ---------- | -------- | -----------: | ----------------: | ------------: | -----------: | ---------: | ----------------: |
| append     | unpacked |         5.90 |              3.61 |         22.88 |       65,250 |    254,115 |               472 |
| append     | packed   |         5.90 |              3.61 |         13.98 |       67,596 |    297,394 |               498 |
| prepend    | unpacked |        40.07 |             18.07 |         22.94 |        3,628 |      1,231 |               375 |
| prepend    | packed   |         5.90 |              3.62 |         13.99 |       65,985 |      1,929 |               400 |
| random     | unpacked |       138.05 |             57.31 |         39.88 |          890 |        308 |               146 |
| random     | packed   |        49.58 |             35.37 |         23.45 |       40,572 |        718 |               175 |
| concurrent | unpacked |        92.22 |             42.77 |         32.34 |        1,149 |        369 |               174 |
| concurrent | packed   |        38.94 |             28.17 |         20.71 |       40,295 |        767 |               223 |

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

2026-11-29T19:24:18.752Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/46299978117)

3 runs, 6,000 edits per author. Concurrent authors edit independent views; causal authors exchange history before the second author edits. Median results.

| Workload              | Mode       | Author edits/s | Apply edits/s | Receive edits/s | Update/author KiB | Document KiB | Memory MiB |
| --------------------- | ---------- | -------------: | ------------: | --------------: | ----------------: | -----------: | ---------: |
| append                | individual |      3,810,165 |     3,305,335 |       1,875,849 |             76.05 |         5.99 |      0.012 |
| append                | batch      |      2,563,515 |   571,156,592 |     432,245,515 |              5.88 |         5.99 |      0.012 |
| prepend               | individual |      2,362,141 |     2,567,723 |       1,603,177 |             76.11 |         5.99 |      0.896 |
| prepend               | batch      |      1,950,964 |     3,475,869 |       3,428,979 |              5.89 |         5.99 |      0.896 |
| random.characters     | individual |      1,556,564 |     1,520,903 |       1,507,251 |             82.09 |        28.31 |      0.917 |
| random.characters     | batch      |      1,365,877 |     2,427,854 |       2,494,387 |             22.95 |        28.31 |      0.917 |
| random.words          | individual |      1,545,933 |     1,805,581 |       1,372,865 |            125.68 |        73.88 |      0.991 |
| random.words          | batch      |      1,369,214 |     2,378,448 |       2,254,193 |             59.71 |        73.88 |      0.991 |
| concurrent.characters | individual |      1,638,413 |     1,803,817 |       1,422,849 |             82.04 |        56.41 |      1.834 |
| concurrent.characters | batch      |      1,292,838 |     2,423,058 |       2,156,720 |             22.92 |        56.41 |      1.834 |
| concurrent.words      | individual |      1,732,965 |     1,818,686 |       1,158,066 |            125.74 |       147.81 |      1.981 |
| concurrent.words      | batch      |      1,654,934 |     2,250,586 |       1,953,486 |             59.79 |       147.81 |      1.981 |
| concurrent.mixed      | individual |      1,136,898 |     1,365,376 |       1,069,165 |            154.61 |        97.83 |      1.505 |
| concurrent.mixed      | batch      |      1,280,198 |     1,700,282 |       1,540,083 |             56.87 |        97.82 |      1.505 |
| causal.characters     | individual |      1,563,176 |     2,009,923 |       1,245,791 |             88.96 |        63.81 |      1.842 |
| causal.characters     | batch      |      1,441,737 |     2,347,223 |       2,078,574 |             23.18 |        63.81 |      1.842 |
| causal.words          | individual |      1,525,581 |     1,771,580 |       1,300,959 |            135.13 |       156.41 |      1.989 |
| causal.words          | batch      |      1,601,174 |     2,179,797 |       1,884,531 |             60.68 |       156.41 |      1.989 |
| causal.mixed          | individual |        991,922 |     1,253,281 |       1,081,248 |            161.05 |       103.75 |      1.509 |
| causal.mixed          | batch      |      1,001,264 |     1,659,736 |       1,512,118 |             57.34 |       103.75 |      1.509 |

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

2026-11-29T19:24:26.452Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/46299978117)

3 runs; median throughput in ops/s. One attachment value per range, not per Frame.

| Frames | Operation            |  disabled |   enabled | single.range |    ranges |
| -----: | -------------------- | --------: | --------: | -----------: | --------: |
|    100 | insert               | 1,328,834 | 1,057,471 |    1,135,141 | 1,208,998 |
|    100 | replace              |   629,181 |   602,376 |      522,503 |   578,986 |
|    100 | remove               |   811,872 |   814,524 |      750,373 |   715,507 |
|    100 | apply                |   673,970 |   621,392 |      730,785 |   659,480 |
|    100 | sequence             | 1,314,507 | 1,514,282 |      898,673 |   661,619 |
|    100 | create               |   863,677 |   422,051 |      377,173 |   270,662 |
|    100 | create.empty         | 2,480,314 |   711,845 |      768,795 |   756,426 |
|    100 | attachments          | 6,021,652 | 4,116,012 |    2,137,693 | 2,142,683 |
|    100 | value.attached       | 4,188,602 | 3,922,881 |    3,761,199 | 3,512,923 |
|    100 | values.attached      | 1,896,870 | 2,128,393 |      596,664 |   758,238 |
|    100 | values.attached.text | 3,461,158 | 1,909,622 |    1,983,863 | 1,503,241 |
|   6000 | insert               | 1,371,602 | 1,101,593 |    1,237,566 |   460,263 |
|   6000 | replace              |   606,630 |   469,180 |      579,536 |   336,788 |
|   6000 | remove               |   803,704 |   850,011 |      683,484 |   574,439 |
|   6000 | apply                |   760,677 |   599,196 |      594,977 |   385,781 |
|   6000 | sequence             | 1,592,300 | 1,414,609 |      802,716 |    36,332 |
|   6000 | create               |   606,953 |   398,188 |      347,917 |    52,579 |
|   6000 | create.empty         | 2,042,310 |   680,134 |      690,951 |   645,961 |
|   6000 | attachments          | 5,138,960 | 4,041,841 |    2,539,616 |   199,717 |
|   6000 | value.attached       | 5,577,031 | 3,473,443 |    3,619,925 | 3,669,010 |
|   6000 | values.attached      |   110,848 |   110,133 |       13,443 |    15,713 |
|   6000 | values.attached.text | 2,317,938 | 2,057,354 |    2,000,129 |   110,830 |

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

2026-11-29T19:19:38.567Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/46299978117)

The latest verification passed 494 Vitest tests and 171 compatibility checks.
The configured 100% coverage threshold is met (100% statements, 100% branches, 100% functions, 100% lines).
See the [test suites](test/README.md) and
[automated test report](https://sovereignbase.dev/sequencer/tests/).

### Works everywhere where JavaScript and Wasm works

2026-11-29T19:19:38.575Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/46299978117)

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
