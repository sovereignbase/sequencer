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

2026-11-29T09:08:28.831Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/46245647538)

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
| apply.random   |                       377,457 |                        451,000 |                         461,442 |                         472,043 |                           470,809 |                           454,257 |
| insert.head    |                     1,555,792 |                      1,742,155 |                       1,865,870 |                       1,928,775 |                         1,934,889 |                         1,910,964 |
| insert.random  |                       905,353 |                        873,705 |                         855,498 |                         853,838 |                           814,264 |                           804,750 |
| insert.tail    |                     1,696,886 |                      1,898,746 |                       2,036,610 |                       1,972,000 |                         2,039,580 |                         1,838,356 |
| remove.head    |                             — |                              — |                               — |                               — |                                 — |                                 — |
| remove.random  |                       771,060 |                        712,584 |                         725,485 |                         732,480 |                           739,216 |                           730,184 |
| remove.tail    |                             — |                              — |                               — |                               — |                                 — |                                 — |
| replace.head   |                       681,331 |                        803,736 |                         856,928 |                         864,194 |                           876,476 |                           846,838 |
| replace.random |                       571,140 |                        539,214 |                         547,269 |                         540,733 |                           539,562 |                           536,492 |
| replace.tail   |                       633,294 |                        742,658 |                         818,219 |                         854,044 |                           851,397 |                           861,323 |
| value.head     |                     3,463,041 |                      4,933,430 |                       5,529,373 |                       6,092,670 |                         6,410,743 |                         6,622,294 |
| value.random   |                     1,703,130 |                      1,269,256 |                       1,191,476 |                       1,160,724 |                         1,150,245 |                         1,128,123 |
| value.tail     |                     6,491,708 |                      8,234,414 |                       8,896,714 |                       9,577,402 |                        10,088,703 |                        10,407,764 |

**↓ Scale down (25,000 → 0 Strips)**

| Method / case  | 20,000 Strips<br>1,012,742 Frames | 15,000 Strips<br>755,860 Frames | 10,000 Strips<br>504,103 Frames | 5,000 Strips<br>251,203 Frames | 1,000 Strips<br>51,057 Frames | 0 Strips<br>0 Frames |
| -------------- | --------------------------------: | ------------------------------: | ------------------------------: | -----------------------------: | ----------------------------: | -------------------: |
| apply.random   |                           483,948 |                         479,008 |                         482,802 |                        484,410 |                       495,426 |              501,536 |
| insert.head    |                                 — |                               — |                               — |                              — |                             — |                    — |
| insert.random  |                           703,413 |                         730,420 |                         731,052 |                        755,194 |                       776,632 |              790,188 |
| insert.tail    |                                 — |                               — |                               — |                              — |                             — |                    — |
| remove.head    |                         1,298,381 |                       1,307,769 |                       1,192,555 |                      1,231,195 |                     1,254,750 |            1,259,933 |
| remove.random  |                           768,992 |                         783,062 |                         770,227 |                        791,728 |                       809,962 |              823,670 |
| remove.tail    |                         1,372,004 |                       1,423,158 |                       1,422,512 |                      1,360,053 |                     1,376,408 |            1,387,369 |
| replace.head   |                           802,379 |                         767,900 |                         750,219 |                        758,054 |                       768,962 |              774,626 |
| replace.random |                           548,267 |                         522,028 |                         537,406 |                        544,712 |                       564,133 |              574,381 |
| replace.tail   |                           362,260 |                         465,564 |                         286,629 |                        315,524 |                       340,954 |              349,966 |
| value.head     |                         3,715,502 |                       3,774,052 |                       3,663,763 |                      3,626,086 |                     3,615,703 |            3,638,750 |
| value.random   |                         1,094,104 |                       1,111,764 |                       1,087,957 |                      1,103,316 |                     1,133,852 |            1,159,400 |
| value.tail     |                         5,192,436 |                       5,360,640 |                       5,254,471 |                      5,213,079 |                     5,209,234 |            5,264,785 |

#### API throughput at checkpoint

Checkpoint calls, in ops/s, averaged across runs.

**↑ Scale up (0 → 25,000 Strips)**

| Method                            | 1,000 Strips<br>50,871 Frames | 5,000 Strips<br>252,214 Frames | 10,000 Strips<br>504,871 Frames | 15,000 Strips<br>758,280 Frames | 20,000 Strips<br>1,010,749 Frames | 25,000 Strips<br>1,264,003 Frames |
| --------------------------------- | ----------------------------: | -----------------------------: | ------------------------------: | ------------------------------: | --------------------------------: | --------------------------------: |
| new Projection(actorID, sequence) |                         4,499 |                          1,856 |                             671 |                             624 |                               406 |                               349 |
| sequence()                        |                           820 |                            163 |                             110 |                              95 |                                62 |                                52 |
| values()                          |                           899 |                            281 |                             261 |                             186 |                               145 |                               116 |

**↓ Scale down (25,000 → 0 Strips)**

| Method                            | 20,000 Strips<br>1,012,742 Frames | 15,000 Strips<br>755,860 Frames | 10,000 Strips<br>504,103 Frames | 5,000 Strips<br>251,203 Frames | 1,000 Strips<br>51,057 Frames | 0 Strips<br>0 Frames |
| --------------------------------- | --------------------------------: | ------------------------------: | ------------------------------: | -----------------------------: | ----------------------------: | -------------------: |
| new Projection(actorID, sequence) |                               419 |                             554 |                             858 |                          1,761 |                         7,647 |               45,956 |
| sequence()                        |                                69 |                              82 |                             109 |                            127 |                           199 |               78,094 |
| values()                          |                               134 |                             180 |                             275 |                            515 |                         2,163 |              200,502 |

#### Sequence disk size at checkpoint

Complete exported Sequences, including Footage and acknowledgements. Sizes are in KiB.

**↑ Scale up (0 → 25,000 Strips)**

| Encoding           | 1,000 Strips<br>50,871 Frames | 5,000 Strips<br>252,214 Frames | 10,000 Strips<br>504,871 Frames | 15,000 Strips<br>758,280 Frames | 20,000 Strips<br>1,010,749 Frames | 25,000 Strips<br>1,264,003 Frames |
| ------------------ | ----------------------------: | -----------------------------: | ------------------------------: | ------------------------------: | --------------------------------: | --------------------------------: |
| JSON               |                        277.64 |                       1,620.98 |                        3,263.55 |                        4,927.95 |                          7,100.67 |                          9,260.93 |
| JSON + gzip        |                         14.59 |                          73.45 |                          148.92 |                          225.83 |                            310.53 |                            392.48 |
| MessagePack        |                        164.81 |                         818.92 |                        1,646.03 |                        3,553.60 |                          5,126.26 |                          6,551.31 |
| MessagePack + gzip |                         12.38 |                          61.63 |                          124.81 |                          200.05 |                            263.47 |                            335.01 |

**↓ Scale down (25,000 → 0 Strips)**

| Encoding           | 20,000 Strips<br>1,012,742 Frames | 15,000 Strips<br>755,860 Frames | 10,000 Strips<br>504,103 Frames | 5,000 Strips<br>251,203 Frames | 1,000 Strips<br>51,057 Frames | 0 Strips<br>0 Frames |
| ------------------ | --------------------------------: | ------------------------------: | ------------------------------: | -----------------------------: | ----------------------------: | -------------------: |
| JSON               |                          7,567.97 |                        5,701.67 |                        3,807.77 |                       1,889.33 |                        381.08 |                 0.02 |
| JSON + gzip        |                            326.36 |                          247.02 |                          164.58 |                          79.66 |                         15.97 |                 0.03 |
| MessagePack        |                          5,314.83 |                        3,986.78 |                        2,658.67 |                       1,319.82 |                        266.79 |                 0.01 |
| MessagePack + gzip |                            278.08 |                          209.79 |                          139.96 |                          67.74 |                         13.65 |                 0.03 |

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

2026-11-29T09:10:11.312Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/46245647538)

Arithmetic means of 3 runs. Ordinary Projection versus a static tuple with maxLength. Both contain the same values; replacements preserve the field count.

#### Throughput (ops/s)

| Indices | Method / case   | Projection | Static tuple | Tuple / Projection |
| ------: | --------------- | ---------: | -----------: | -----------------: |
|       2 | create.sequence |  1,346,121 |    1,177,654 |              0.87× |
|       2 | batch.insert    |  4,573,493 |    1,834,588 |              0.40× |
|       2 | replace.random  |  1,811,227 |    2,656,751 |              1.47× |
|       2 | apply.replace   |    999,848 |    1,193,100 |              1.19× |
|       2 | value.random    | 43,304,058 |   85,654,413 |              1.98× |
|       4 | create.sequence |    973,219 |      934,060 |              0.96× |
|       4 | batch.insert    |  4,495,560 |    1,428,860 |              0.32× |
|       4 | replace.random  |  1,423,293 |    2,606,715 |              1.83× |
|       4 | apply.replace   |    825,289 |    1,512,504 |              1.83× |
|       4 | value.random    | 31,199,625 |   85,500,795 |              2.74× |
|       8 | create.sequence |    710,479 |      764,209 |              1.08× |
|       8 | batch.insert    |  4,607,400 |    1,053,322 |              0.23× |
|       8 | replace.random  |  1,245,630 |    2,160,927 |              1.73× |
|       8 | apply.replace   |    855,190 |    1,499,620 |              1.75× |
|       8 | value.random    | 23,471,377 |   88,490,198 |              3.77× |
|     100 | create.sequence |    111,579 |      120,544 |              1.08× |
|     100 | batch.insert    |  4,470,579 |      157,039 |              0.04× |
|     100 | replace.random  |  1,376,559 |    2,454,439 |              1.78× |
|     100 | apply.replace   |    747,041 |    1,503,030 |              2.01× |
|     100 | value.random    | 16,386,714 |   88,119,067 |              5.38× |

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

Measured on Node 24.22.3, V8 13.6.233.17-node.63, linux x64, Intel(R) Xeon(R) 6975P-C. Fixtures are hydrated compacted snapshots after one replacement per field. Each case warms up for ≥25 ms and measures ≥50 ms of API time; mutation bursts restart after 4,096 replacements. Batch insertions use 512 fresh instances per burst, constructed outside timing. Peer authoring, encoding, result checks, destruction and explicit JS process garbage collection are outside API timings. Memory estimates are the increase in live native allocator bytes plus retained JS array slots for one instance, including exercised runtime buffers. Unused WASM capacity, JS object headers and referenced payload objects are excluded.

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

2026-11-29T09:10:53.894Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/46245647538)

3 runs; median throughput in ops/s. Sizes are UTF-16 code units.

| Operation            | 1,024 array | 1,024 string | 65,536 array | 65,536 string | 1,048,576 array | 1,048,576 string |
| -------------------- | ----------: | -----------: | -----------: | ------------: | --------------: | ---------------: |
| insert               |     969,640 |    3,711,870 |        5,095 |     4,311,570 |             295 |        3,593,146 |
| insert.append        |      98,105 |      503,449 |        1,173 |       124,144 |              50 |            2,351 |
| replace              |     591,217 |    1,129,767 |        4,990 |     1,030,364 |             296 |          985,120 |
| remove               |   1,740,604 |    1,831,049 |      890,292 |     1,893,577 |         142,503 |        1,646,075 |
| remove.middle        |     782,161 |    1,789,064 |        4,746 |     1,775,713 |             226 |        1,606,608 |
| replace.middle       |     689,501 |    1,242,262 |        4,805 |     1,255,419 |             274 |        1,137,280 |
| apply                |   2,008,992 |    2,147,681 |    2,086,799 |     2,065,128 |       1,588,040 |        1,718,593 |
| apply.array          |   2,958,320 |      875,627 |    2,725,363 |         5,017 |       2,831,107 |              293 |
| concurrent.apply     |      32,009 |      539,723 |          418 |         9,296 |              20 |              609 |
| merge                |     679,699 |    1,322,077 |        4,951 |     1,442,686 |             308 |        1,445,476 |
| create               |     567,606 |    1,250,673 |        4,981 |     1,237,090 |             336 |        1,246,592 |
| value.random         |  39,156,746 |   26,766,841 |   36,435,203 |    27,939,723 |      29,321,034 |       28,294,217 |
| values.range         |  17,311,555 |   12,134,011 |   10,979,531 |    11,815,479 |      17,359,854 |       10,896,531 |
| values.array         |   1,532,956 |    1,320,520 |        4,794 |         4,986 |             291 |              307 |
| values.text          |     148,049 |   25,639,451 |        1,921 |    25,216,852 |             114 |       27,165,514 |
| sequence.array       |   1,367,178 |    1,067,012 |        4,810 |         5,015 |             287 |              311 |
| sequence.text        |     254,393 |    9,975,563 |        3,348 |     9,374,613 |              34 |        9,601,919 |
| sequence.edited.text |     251,205 |    5,197,620 |        3,477 |     5,335,727 |              33 |        5,342,636 |
| sequence.masked.text |     188,371 |      466,872 |        3,628 |       487,737 |              34 |          494,560 |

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

Measured on Node 24.22.3, V8 13.6.233.17-node.63, linux x64, Intel(R) Xeon(R) 6975P-C. Splitting and text assembly are included where required; peer preparation, encoding and explicit JS process garbage collection are outside API timings.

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

2026-11-29T09:12:01.086Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/46245647538)

3 runs, 6,000 edits. Median results; string Footage in both modes.

| Workload   | Words    | Snapshot KiB | Snapshot gzip KiB | Mean update B | Encode ops/s | Load ops/s | Receive batches/s |
| ---------- | -------- | -----------: | ----------------: | ------------: | -----------: | ---------: | ----------------: |
| append     | unpacked |         5.90 |              3.61 |         22.88 |       66,736 |    295,758 |               550 |
| append     | packed   |         5.90 |              3.61 |         13.98 |       66,448 |    436,731 |               609 |
| prepend    | unpacked |        40.07 |             18.07 |         22.94 |        4,174 |      1,389 |               440 |
| prepend    | packed   |         5.90 |              3.61 |         13.99 |       62,692 |      2,438 |               472 |
| random     | unpacked |       138.05 |             57.31 |         39.88 |          917 |        349 |               148 |
| random     | packed   |        49.58 |             35.37 |         23.45 |       31,863 |        830 |               207 |
| concurrent | unpacked |        92.22 |             42.77 |         32.34 |        1,325 |        445 |               209 |
| concurrent | packed   |        38.94 |             28.16 |         20.71 |       39,180 |        562 |               231 |

Measured on Node 24.22.3, V8 13.6.233.17-node.63, linux x64, Intel(R) Xeon(R) 6975P-C. Random and concurrent workloads mix insertion, removal and replacement. Concurrent authors edit independent views. Sizes use MessagePack; updates are encoded individually. Load includes decoding and construction. Receive includes decoding and applying one complete edit batch. Preparation, checks, destruction and explicit JS process garbage collection are outside timings.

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

2026-11-29T09:12:19.470Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/46245647538)

3 runs, 6,000 edits per author. Concurrent authors edit independent views; causal authors exchange history before the second author edits. Median results.

| Workload              | Mode       | Author edits/s | Apply edits/s | Receive edits/s | Update/author KiB | Document KiB | Memory MiB |
| --------------------- | ---------- | -------------: | ------------: | --------------: | ----------------: | -----------: | ---------: |
| append                | individual |      2,852,603 |     4,252,035 |       1,993,151 |             76.05 |         5.99 |      0.012 |
| append                | batch      |      2,566,211 |   462,891,529 |     497,141,437 |              5.88 |         5.99 |      0.012 |
| prepend               | individual |      2,287,540 |     2,939,986 |       1,716,449 |             76.11 |         5.99 |      0.896 |
| prepend               | batch      |      2,063,510 |     4,159,030 |       3,804,521 |              5.89 |         5.99 |      0.896 |
| random.characters     | individual |      1,485,738 |     1,975,685 |       1,722,600 |             82.09 |        28.31 |      0.917 |
| random.characters     | batch      |      1,622,554 |     2,528,715 |       2,842,931 |             22.95 |        28.31 |      0.917 |
| random.words          | individual |      1,526,890 |     2,324,296 |       1,538,411 |            125.68 |        73.88 |      0.991 |
| random.words          | batch      |      1,672,949 |     2,677,459 |       2,490,273 |             59.71 |        73.88 |      0.991 |
| concurrent.characters | individual |      1,850,449 |     1,994,724 |       1,381,049 |             82.04 |        56.41 |      1.834 |
| concurrent.characters | batch      |      1,820,653 |     2,729,576 |       2,366,178 |             22.92 |        56.41 |      1.834 |
| concurrent.words      | individual |      1,863,398 |     2,067,925 |       1,463,111 |            125.74 |       147.81 |      1.981 |
| concurrent.words      | batch      |      1,823,477 |     2,455,292 |       2,158,779 |             59.79 |       147.81 |      1.981 |
| concurrent.mixed      | individual |      1,150,094 |     1,364,669 |       1,149,621 |            154.61 |        97.83 |      1.505 |
| concurrent.mixed      | batch      |      1,344,835 |     1,799,519 |       1,654,790 |             56.87 |        97.82 |      1.505 |
| causal.characters     | individual |      1,626,061 |     2,133,491 |       1,567,016 |             88.96 |        63.81 |      1.842 |
| causal.characters     | batch      |      1,730,408 |     2,637,524 |       2,287,982 |             23.18 |        63.81 |      1.842 |
| causal.words          | individual |      1,718,848 |     1,971,391 |       1,391,369 |            135.13 |       156.41 |      1.989 |
| causal.words          | batch      |      1,723,763 |     2,391,406 |       2,119,412 |             60.68 |       156.41 |      1.989 |
| causal.mixed          | individual |      1,056,278 |     1,263,220 |       1,091,738 |            161.05 |       103.75 |      1.509 |
| causal.mixed          | batch      |      1,353,964 |     1,736,776 |       1,578,404 |             57.34 |       103.75 |      1.509 |

Measured on Node 24.22.3, V8 13.6.233.17-node.63, linux x64, Intel(R) Xeon(R) 6975P-C. Both modes group each author's binary Gossip into one MessagePack message. Batch Footage is uncompressed. Receive includes MessagePack decoding; apply excludes it. Document size follows complete acknowledgement exchange. Memory estimates use one receiver recreated from that compact checkpoint in a fresh runtime, excluding the author runtime. Preparation, verification, destruction and explicit JS process garbage collection are outside timings.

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

2026-11-29T09:12:26.675Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/46245647538)

3 runs; median throughput in ops/s. One attachment value per range, not per Frame.

| Frames | Operation            |  disabled |   enabled | single.range |    ranges |
| -----: | -------------------- | --------: | --------: | -----------: | --------: |
|    100 | insert               | 1,599,773 | 1,544,674 |    1,223,380 | 1,196,951 |
|    100 | replace              |   652,200 |   702,185 |      629,097 |   657,776 |
|    100 | remove               | 1,034,370 |   927,627 |      890,250 |   922,966 |
|    100 | apply                |   800,315 |   700,610 |      618,216 |   694,269 |
|    100 | sequence             | 2,158,070 | 1,945,023 |      929,577 |   945,122 |
|    100 | create               |   818,917 |   535,507 |      426,208 |   297,089 |
|    100 | create.empty         | 2,420,061 |   744,712 |      732,474 |   758,825 |
|    100 | attachments          | 5,721,010 | 4,442,497 |    2,803,360 | 2,417,408 |
|    100 | value.attached       | 5,725,512 | 4,999,921 |    5,283,539 | 4,673,705 |
|    100 | values.attached      | 2,337,573 | 1,841,702 |      795,371 |   596,441 |
|    100 | values.attached.text | 3,449,636 | 3,111,365 |    3,836,895 | 1,127,893 |
|   6000 | insert               | 1,279,904 | 1,495,003 |    1,290,578 |   582,197 |
|   6000 | replace              |   614,056 |   575,351 |      589,944 |   379,577 |
|   6000 | remove               |   996,593 |   808,470 |      733,735 |   634,477 |
|   6000 | apply                |   546,408 |   768,123 |      606,020 |   508,485 |
|   6000 | sequence             | 2,203,800 | 1,873,309 |    1,460,232 |    45,863 |
|   6000 | create               |   762,738 |   344,801 |      334,731 |    60,228 |
|   6000 | create.empty         | 1,415,111 |   617,504 |      609,200 |   596,553 |
|   6000 | attachments          | 6,990,185 | 4,805,729 |    3,592,778 |   179,526 |
|   6000 | value.attached       | 5,408,092 | 4,574,310 |    4,580,610 | 4,504,626 |
|   6000 | values.attached      |   156,142 |   157,437 |       16,897 |    16,242 |
|   6000 | values.attached.text | 3,296,786 | 2,826,440 |    4,170,636 |   137,659 |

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

Measured on Node 24.22.3, V8 13.6.233.17-node.63, linux x64, Intel(R) Xeon(R) 6975P-C. Payloads, transport encoding and explicit JS process garbage collection are outside API timings. Memory estimates cover one instance’s native allocation and JS binding slots, excluding application-owned attachment payloads.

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

2026-11-29T09:08:13.857Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/46245647538)

The latest verification passed 463 Vitest tests and 171 compatibility checks.
The configured 100% coverage threshold is met (100% statements, 100% branches, 100% functions, 100% lines).
See the [test suites](test/README.md) and
[automated test report](https://sovereignbase.dev/sequencer/tests/).

### Works everywhere where JavaScript and Wasm works

2026-11-29T09:08:13.863Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/46245647538)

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
