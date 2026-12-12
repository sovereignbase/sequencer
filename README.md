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

2026-12-12T15:34:05.635Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/48991815778)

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
| apply.random   |                       379,036 |                        405,152 |                         405,269 |                         398,018 |                           400,549 |                           400,728 |
| insert.head    |                     1,256,963 |                      1,343,772 |                       1,447,020 |                       1,520,703 |                         1,541,031 |                         1,568,479 |
| insert.random  |                       748,765 |                        802,284 |                         806,033 |                         820,084 |                           791,018 |                           798,691 |
| insert.tail    |                     1,452,141 |                      1,652,382 |                       1,733,385 |                       1,692,938 |                         1,728,105 |                         1,556,308 |
| remove.head    |                             — |                              — |                               — |                               — |                                 — |                                 — |
| remove.random  |                       666,457 |                        652,767 |                         636,817 |                         654,788 |                           671,205 |                           675,118 |
| remove.tail    |                             — |                              — |                               — |                               — |                                 — |                                 — |
| replace.head   |                       571,145 |                        640,683 |                         698,672 |                         714,218 |                           706,994 |                           692,336 |
| replace.random |                       480,486 |                        456,974 |                         474,901 |                         480,903 |                           484,790 |                           491,149 |
| replace.tail   |                       521,775 |                        611,905 |                         669,912 |                         700,378 |                           700,516 |                           702,892 |
| value.head     |                     2,722,183 |                      3,835,940 |                       4,211,950 |                       4,589,424 |                         4,824,559 |                         4,979,967 |
| value.random   |                     1,698,336 |                      1,482,716 |                       1,361,374 |                       1,327,312 |                         1,323,952 |                         1,312,771 |
| value.tail     |                     5,324,174 |                      6,415,444 |                       6,719,654 |                       7,433,162 |                         7,903,792 |                         8,147,374 |

**↓ Scale down (25,000 → 0 Strips)**

| Method / case  | 20,000 Strips<br>1,012,742 Frames | 15,000 Strips<br>755,860 Frames | 10,000 Strips<br>504,103 Frames | 5,000 Strips<br>251,203 Frames | 1,000 Strips<br>51,057 Frames | 0 Strips<br>0 Frames |
| -------------- | --------------------------------: | ------------------------------: | ------------------------------: | -----------------------------: | ----------------------------: | -------------------: |
| apply.random   |                           408,675 |                         413,081 |                         427,513 |                        432,577 |                       442,718 |              446,300 |
| insert.head    |                                 — |                               — |                               — |                              — |                             — |                    — |
| insert.random  |                           759,664 |                         778,459 |                         796,608 |                        819,855 |                       836,836 |              847,319 |
| insert.tail    |                                 — |                               — |                               — |                              — |                             — |                    — |
| remove.head    |                         1,108,300 |                       1,101,743 |                       1,017,097 |                      1,053,813 |                     1,077,135 |            1,082,976 |
| remove.random  |                           778,226 |                         776,535 |                         754,356 |                        777,757 |                       795,741 |              804,736 |
| remove.tail    |                           968,516 |                       1,039,381 |                       1,076,804 |                      1,112,364 |                     1,135,708 |            1,143,455 |
| replace.head   |                           711,170 |                         673,190 |                         686,818 |                        690,524 |                       699,985 |              704,374 |
| replace.random |                           532,291 |                         499,407 |                         517,310 |                        523,350 |                       541,209 |              548,733 |
| replace.tail   |                           619,201 |                         400,046 |                         402,556 |                        335,783 |                       362,253 |              370,204 |
| value.head     |                         3,572,419 |                       3,482,908 |                       3,484,308 |                      3,495,269 |                     3,537,706 |            3,564,216 |
| value.random   |                         1,358,706 |                       1,318,053 |                       1,326,081 |                      1,340,378 |                     1,365,437 |            1,388,229 |
| value.tail     |                         5,510,800 |                       5,416,940 |                       5,413,556 |                      5,413,374 |                     5,487,920 |            5,533,316 |

#### API throughput at checkpoint

Checkpoint calls, in ops/s, averaged across runs.

**↑ Scale up (0 → 25,000 Strips)**

| Method                            | 1,000 Strips<br>50,871 Frames | 5,000 Strips<br>252,214 Frames | 10,000 Strips<br>504,871 Frames | 15,000 Strips<br>758,280 Frames | 20,000 Strips<br>1,010,749 Frames | 25,000 Strips<br>1,264,003 Frames |
| --------------------------------- | ----------------------------: | -----------------------------: | ------------------------------: | ------------------------------: | --------------------------------: | --------------------------------: |
| new Projection(actorID, sequence) |                         4,237 |                          1,281 |                             690 |                             468 |                               327 |                               282 |
| sequence()                        |                           732 |                            214 |                             129 |                              96 |                                57 |                                49 |
| values()                          |                         1,314 |                            403 |                             233 |                             154 |                               126 |                                97 |

**↓ Scale down (25,000 → 0 Strips)**

| Method                            | 20,000 Strips<br>1,012,742 Frames | 15,000 Strips<br>755,860 Frames | 10,000 Strips<br>504,103 Frames | 5,000 Strips<br>251,203 Frames | 1,000 Strips<br>51,057 Frames | 0 Strips<br>0 Frames |
| --------------------------------- | --------------------------------: | ------------------------------: | ------------------------------: | -----------------------------: | ----------------------------: | -------------------: |
| new Projection(actorID, sequence) |                               316 |                             437 |                             647 |                          1,363 |                         5,803 |               50,438 |
| sequence()                        |                                73 |                              90 |                             115 |                            171 |                           283 |               84,057 |
| values()                          |                               124 |                             163 |                             257 |                            482 |                         1,856 |              200,405 |

#### Sequence disk size at checkpoint

Complete exported Sequences, including Footage and acknowledgements. Sizes are in KiB.

**↑ Scale up (0 → 25,000 Strips)**

| Encoding           | 1,000 Strips<br>50,871 Frames | 5,000 Strips<br>252,214 Frames | 10,000 Strips<br>504,871 Frames | 15,000 Strips<br>758,280 Frames | 20,000 Strips<br>1,010,749 Frames | 25,000 Strips<br>1,264,003 Frames |
| ------------------ | ----------------------------: | -----------------------------: | ------------------------------: | ------------------------------: | --------------------------------: | --------------------------------: |
| JSON               |                        277.64 |                       1,619.36 |                        3,266.39 |                        4,934.26 |                          7,110.48 |                          9,264.76 |
| JSON + gzip        |                         14.59 |                          73.37 |                          149.04 |                          226.07 |                            310.88 |                            392.64 |
| MessagePack        |                        164.81 |                         817.86 |                        1,645.75 |                        3,553.49 |                          5,126.21 |                          6,551.27 |
| MessagePack + gzip |                         12.38 |                          61.62 |                          124.84 |                          200.06 |                            263.47 |                            335.05 |

**↓ Scale down (25,000 → 0 Strips)**

| Encoding           | 20,000 Strips<br>1,012,742 Frames | 15,000 Strips<br>755,860 Frames | 10,000 Strips<br>504,103 Frames | 5,000 Strips<br>251,203 Frames | 1,000 Strips<br>51,057 Frames | 0 Strips<br>0 Frames |
| ------------------ | --------------------------------: | ------------------------------: | ------------------------------: | -----------------------------: | ----------------------------: | -------------------: |
| JSON               |                          7,569.45 |                        5,703.72 |                        3,813.73 |                       1,888.34 |                        381.23 |                 0.02 |
| JSON + gzip        |                            326.52 |                          247.26 |                          164.85 |                          79.59 |                         15.97 |                 0.03 |
| MessagePack        |                          5,314.81 |                        3,986.77 |                        2,658.67 |                       1,319.82 |                        266.79 |                 0.01 |
| MessagePack + gzip |                            278.05 |                          209.79 |                          139.96 |                          67.74 |                         13.66 |                 0.03 |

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

Measured on Node 24.22.3, V8 13.6.233.17-node.63,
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

2026-12-12T15:36:28.514Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/48991815778)

Arithmetic means of 3 runs. Ordinary Projection versus a static tuple with maxLength. Both contain the same values; replacements preserve the field count.

#### Throughput (ops/s)

| Indices | Method / case   | Projection | Static tuple | Tuple / Projection |
| ------: | --------------- | ---------: | -----------: | -----------------: |
|       2 | create.sequence |    807,592 |      751,260 |              0.93× |
|       2 | batch.insert    |  2,725,086 |      925,118 |              0.34× |
|       2 | replace.random  |  1,344,248 |    1,724,805 |              1.28× |
|       2 | apply.replace   |    768,678 |    1,006,641 |              1.31× |
|       2 | value.random    | 33,589,955 |   55,656,928 |              1.66× |
|       4 | create.sequence |    652,575 |      648,790 |              0.99× |
|       4 | batch.insert    |  2,951,097 |      800,778 |              0.27× |
|       4 | replace.random  |  1,107,601 |    1,681,334 |              1.52× |
|       4 | apply.replace   |    715,589 |    1,021,034 |              1.43× |
|       4 | value.random    | 25,667,602 |   58,982,061 |              2.30× |
|       8 | create.sequence |    459,871 |      497,950 |              1.08× |
|       8 | batch.insert    |  2,677,150 |      586,280 |              0.22× |
|       8 | replace.random  |  1,043,808 |    1,583,812 |              1.52× |
|       8 | apply.replace   |    702,035 |    1,080,202 |              1.54× |
|       8 | value.random    | 18,540,292 |   58,374,495 |              3.15× |
|     100 | create.sequence |     82,980 |       84,713 |              1.02× |
|     100 | batch.insert    |  3,108,876 |      104,243 |              0.03× |
|     100 | replace.random  |  1,065,210 |    1,640,823 |              1.54× |
|     100 | apply.replace   |    712,702 |    1,077,002 |              1.51× |
|     100 | value.random    | 14,193,465 |   56,622,489 |              3.99× |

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

Measured on Node 24.22.3, V8 13.6.233.17-node.63, linux x64, AMD EPYC 7763 64-Core Processor. Fixtures are hydrated compacted snapshots after one replacement per field. Each case warms up for ≥25 ms and measures ≥50 ms of API time; mutation bursts restart after 4,096 replacements. Batch insertions use 512 fresh instances per burst, constructed outside timing. Peer authoring, encoding, result checks, destruction and explicit JS process garbage collection are outside API timings. Memory estimates are the increase in live native allocator bytes plus retained JS array slots for one instance, including exercised runtime buffers. Unused WASM capacity, JS object headers and referenced payload objects are excluded.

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

2026-12-12T15:37:12.655Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/48991815778)

3 runs; median throughput in ops/s. Sizes are UTF-16 code units.

| Operation            | 1,024 array | 1,024 string | 65,536 array | 65,536 string | 1,048,576 array | 1,048,576 string |
| -------------------- | ----------: | -----------: | -----------: | ------------: | --------------: | ---------------: |
| insert               |     745,572 |    1,929,020 |        3,583 |     1,935,862 |             242 |        1,949,975 |
| insert.append        |      69,290 |      337,796 |          882 |        99,399 |              40 |            2,146 |
| replace              |     421,366 |      669,839 |        2,737 |       640,396 |             196 |          627,299 |
| remove               |     961,974 |    1,144,380 |      355,416 |     1,155,560 |         141,002 |        1,067,843 |
| remove.middle        |     680,089 |    1,137,656 |        3,223 |     1,125,413 |             213 |        1,259,719 |
| replace.middle       |     581,701 |      833,557 |        3,195 |       832,535 |             247 |          785,988 |
| apply                |   1,004,784 |    1,036,873 |      959,861 |       919,822 |         905,262 |          991,182 |
| apply.array          |   1,677,087 |      675,028 |    1,770,396 |         3,588 |       1,680,479 |              241 |
| concurrent.apply     |      23,424 |      323,090 |          238 |         7,567 |              17 |              555 |
| merge                |     474,901 |      853,429 |        3,527 |       842,549 |             240 |          880,284 |
| create               |     536,841 |    1,007,133 |        3,507 |       846,983 |             245 |        1,052,410 |
| value.random         |  24,992,492 |   18,602,623 |   25,425,113 |    20,030,212 |      21,204,347 |       24,291,567 |
| values.range         |  10,788,259 |    9,187,259 |    9,997,769 |     9,394,332 |      12,393,984 |        8,173,776 |
| values.array         |   1,252,055 |      971,745 |        4,209 |         3,655 |             235 |              241 |
| values.text          |     106,997 |   18,734,525 |        1,350 |    15,693,840 |              82 |       15,866,863 |
| sequence.array       |   1,041,317 |      885,639 |        4,178 |         3,680 |             235 |              245 |
| sequence.text        |     144,333 |    5,547,523 |        2,344 |     5,348,837 |              69 |        6,148,644 |
| sequence.edited.text |     156,702 |    2,650,515 |        2,354 |     2,623,381 |              28 |        2,829,613 |
| sequence.masked.text |     116,692 |      357,396 |        2,351 |       352,855 |              69 |          345,002 |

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

Measured on Node 24.22.3, V8 13.6.233.17-node.63, linux x64, AMD EPYC 7763 64-Core Processor. Splitting and text assembly are included where required; peer preparation, encoding and explicit JS process garbage collection are outside API timings.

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

2026-12-12T15:38:50.598Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/48991815778)

3 runs, 6,000 edits. Median results; string Footage in both modes.

| Workload   | Words    | Snapshot KiB | Snapshot gzip KiB | Mean update B | Encode ops/s | Load ops/s | Receive batches/s |
| ---------- | -------- | -----------: | ----------------: | ------------: | -----------: | ---------: | ----------------: |
| append     | unpacked |         5.90 |              3.61 |         22.88 |       52,393 |    239,392 |               375 |
| append     | packed   |         5.90 |              3.61 |         13.98 |       48,204 |    271,673 |               410 |
| prepend    | unpacked |        40.07 |             18.07 |         22.94 |        2,559 |        909 |               258 |
| prepend    | packed   |         5.90 |              3.62 |         13.99 |       48,604 |      1,939 |               290 |
| random     | unpacked |       138.05 |             57.31 |         39.88 |          679 |        239 |               126 |
| random     | packed   |        49.58 |             35.37 |         23.45 |       30,705 |        604 |               137 |
| concurrent | unpacked |        92.24 |             42.80 |         32.34 |          936 |        294 |               139 |
| concurrent | packed   |        38.94 |             28.16 |         20.71 |       31,810 |        671 |               167 |

Measured on Node 24.22.3, V8 13.6.233.17-node.63, linux x64, AMD EPYC 7763 64-Core Processor. Random and concurrent workloads mix insertion, removal and replacement. Concurrent authors edit independent views. Sizes use MessagePack; updates are encoded individually. Load includes decoding and construction. Receive includes decoding and applying one complete edit batch. Preparation, checks, destruction and explicit JS process garbage collection are outside timings.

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

2026-12-12T15:39:11.318Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/48991815778)

3 runs, 6,000 edits per author. Concurrent authors edit independent views; causal authors exchange history before the second author edits. Median results.

| Workload              | Mode       | Author edits/s | Apply edits/s | Receive edits/s | Update/author KiB | Document KiB | Memory MiB |
| --------------------- | ---------- | -------------: | ------------: | --------------: | ----------------: | -----------: | ---------: |
| append                | individual |      2,795,001 |     2,945,297 |       1,303,277 |             76.05 |         5.99 |      0.012 |
| append                | batch      |      2,725,710 |   605,571,256 |     293,427,230 |              5.88 |         5.99 |      0.012 |
| prepend               | individual |      1,868,624 |     2,163,644 |       1,454,197 |             76.11 |         5.99 |      0.896 |
| prepend               | batch      |      1,407,353 |     2,988,106 |       3,167,633 |              5.89 |         5.99 |      0.896 |
| random.characters     | individual |      1,099,375 |     1,860,347 |       1,163,335 |             82.09 |        28.31 |      0.917 |
| random.characters     | batch      |      1,069,475 |     1,998,355 |       2,133,421 |             22.95 |        28.31 |      0.917 |
| random.words          | individual |      1,203,806 |     1,774,956 |       1,209,610 |            125.68 |        73.88 |      0.991 |
| random.words          | batch      |      1,062,102 |     1,975,078 |       1,906,178 |             59.71 |        73.88 |      0.991 |
| concurrent.characters | individual |      1,326,277 |     1,436,178 |       1,080,729 |             82.04 |        56.41 |      1.834 |
| concurrent.characters | batch      |      1,253,813 |     1,997,645 |       1,756,744 |             22.92 |        56.41 |      1.834 |
| concurrent.words      | individual |      1,383,481 |     1,630,162 |         921,947 |            125.74 |       147.81 |      1.981 |
| concurrent.words      | batch      |      1,313,788 |     1,915,984 |       1,645,625 |             59.79 |       147.81 |      1.981 |
| concurrent.mixed      | individual |        933,911 |     1,082,248 |         919,175 |            154.61 |        97.82 |      1.505 |
| concurrent.mixed      | batch      |      1,043,524 |     1,409,088 |       1,287,363 |             56.87 |        97.83 |      1.505 |
| causal.characters     | individual |      1,201,664 |     1,596,930 |       1,271,765 |             88.96 |        63.81 |      1.842 |
| causal.characters     | batch      |      1,158,717 |     2,015,909 |       1,778,683 |             23.18 |        63.81 |      1.842 |
| causal.words          | individual |      1,265,379 |     1,583,191 |       1,056,403 |            135.13 |       156.41 |      1.989 |
| causal.words          | batch      |      1,290,330 |     1,842,708 |       1,603,127 |             60.68 |       156.41 |      1.989 |
| causal.mixed          | individual |        838,493 |     1,019,101 |         884,120 |            161.05 |       103.75 |      1.509 |
| causal.mixed          | batch      |        916,748 |     1,364,455 |       1,259,597 |             57.34 |       103.75 |      1.509 |

Measured on Node 24.22.3, V8 13.6.233.17-node.63, linux x64, AMD EPYC 7763 64-Core Processor. Both modes group each author's binary Gossip into one MessagePack message. Batch Footage is uncompressed. Receive includes MessagePack decoding; apply excludes it. Document size follows complete acknowledgement exchange. Memory estimates use one receiver recreated from that compact checkpoint in a fresh runtime, excluding the author runtime. Preparation, verification, destruction and explicit JS process garbage collection are outside timings.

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

2026-12-12T15:39:20.508Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/48991815778)

3 runs; median throughput in ops/s. One attachment value per range, not per Frame.

| Frames | Operation            |  disabled |   enabled | single.range |    ranges |
| -----: | -------------------- | --------: | --------: | -----------: | --------: |
|    100 | insert               | 1,186,511 |   973,499 |      885,567 |   900,871 |
|    100 | replace              |   550,384 |   376,172 |      416,061 |   416,382 |
|    100 | remove               |   926,693 |   622,368 |      662,833 |   480,177 |
|    100 | apply                | 1,018,976 |   327,326 |      521,519 |   332,371 |
|    100 | sequence             | 1,416,309 |   656,267 |      627,045 |   512,457 |
|    100 | create               |   962,924 |   430,600 |      249,127 |   352,108 |
|    100 | create.empty         | 2,279,910 |   778,662 |      701,748 |   774,276 |
|    100 | attachments          | 4,934,164 | 2,384,377 |    1,659,983 | 1,565,397 |
|    100 | value.attached       | 3,711,520 | 2,187,707 |    1,934,470 | 2,125,158 |
|    100 | values.attached      | 1,702,748 | 1,349,863 |    1,353,273 |   794,089 |
|    100 | values.attached.text | 1,878,089 | 1,399,472 |    1,782,188 |   962,560 |
|   6000 | insert               | 1,056,868 |   946,020 |      796,262 |   465,352 |
|   6000 | replace              |   596,835 |   367,330 |      358,787 |   257,596 |
|   6000 | remove               |   961,345 |   684,823 |      588,104 |   382,859 |
|   6000 | apply                |   647,616 |   413,359 |      464,929 |   240,460 |
|   6000 | sequence             | 1,254,693 |   805,943 |      725,609 |    34,729 |
|   6000 | create               |   918,429 |   342,447 |      302,168 |    52,863 |
|   6000 | create.empty         | 2,154,515 |   629,152 |      688,656 |   679,949 |
|   6000 | attachments          | 3,970,737 | 2,460,587 |    1,467,631 |   181,264 |
|   6000 | value.attached       | 3,087,747 | 3,100,424 |    2,128,647 | 2,471,370 |
|   6000 | values.attached      |   168,147 |   160,166 |      163,326 |    53,118 |
|   6000 | values.attached.text | 1,806,268 | 1,673,959 |    2,121,933 |    78,037 |

| Frames | Mode         | Estimated MiB | Snapshot KiB | Snapshot gzip KiB | Update bytes |
| -----: | ------------ | ------------: | -----------: | ----------------: | -----------: |
|    100 | disabled     |        0.0006 |         0.11 |              0.04 |           13 |
|    100 | enabled      |        0.0006 |         0.12 |              0.04 |           13 |
|    100 | single.range |        0.0007 |         0.12 |              0.04 |           13 |
|    100 | ranges       |        0.0010 |         0.13 |              0.06 |           14 |
|   6000 | disabled     |        0.0119 |         5.88 |              0.07 |           14 |
|   6000 | enabled      |        0.0119 |         5.88 |              0.07 |           14 |
|   6000 | single.range |        0.0119 |         5.88 |              0.07 |           14 |
|   6000 | ranges       |        0.0242 |         6.08 |              0.08 |           15 |

Measured on Node 24.22.3, V8 13.6.233.17-node.63, linux x64, AMD EPYC 7763 64-Core Processor. Payloads, transport encoding and explicit JS process garbage collection are outside API timings. Memory estimates cover one instance’s native allocation and JS binding slots, excluding application-owned attachment payloads.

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

2026-12-12T15:33:47.153Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/48991815778)

The latest verification passed 516 Vitest tests and 171 compatibility checks.
The configured 100% coverage threshold is met (100% statements, 100% branches, 100% functions, 100% lines).
See the [test suites](test/README.md) and
[automated test report](https://sovereignbase.dev/sequencer/tests/).

### Works everywhere where JavaScript and Wasm works

2026-12-12T15:33:47.162Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/48991815778)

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
