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

2026-12-12T15:47:32.440Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/48993212821)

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
| apply.random   |                       478,898 |                        504,672 |                         483,931 |                         485,654 |                           482,817 |                           474,197 |
| insert.head    |                     1,698,484 |                      1,981,612 |                       2,000,764 |                       2,015,173 |                         2,011,889 |                         1,999,803 |
| insert.random  |                     1,003,710 |                      1,004,688 |                         952,088 |                         885,629 |                           849,227 |                           848,372 |
| insert.tail    |                     2,125,786 |                      2,465,751 |                       2,440,400 |                       2,237,860 |                         2,303,627 |                         2,033,620 |
| remove.head    |                             — |                              — |                               — |                               — |                                 — |                                 — |
| remove.random  |                       936,343 |                        819,146 |                         793,651 |                         730,162 |                           745,905 |                           741,489 |
| remove.tail    |                             — |                              — |                               — |                               — |                                 — |                                 — |
| replace.head   |                       823,213 |                        905,879 |                         937,070 |                         919,412 |                           920,980 |                           877,136 |
| replace.random |                       660,961 |                        610,826 |                         599,599 |                         581,198 |                           572,648 |                           568,678 |
| replace.tail   |                       744,387 |                        856,327 |                         901,384 |                         916,739 |                           901,533 |                           886,906 |
| value.head     |                     3,703,723 |                      5,346,673 |                       6,008,413 |                       6,384,487 |                         6,724,683 |                         6,875,740 |
| value.random   |                     1,817,540 |                      1,406,439 |                       1,293,161 |                       1,249,109 |                         1,229,366 |                         1,203,704 |
| value.tail     |                     7,162,068 |                      8,610,350 |                       9,306,272 |                       9,586,380 |                         9,860,544 |                         9,986,182 |

**↓ Scale down (25,000 → 0 Strips)**

| Method / case  | 20,000 Strips<br>1,012,742 Frames | 15,000 Strips<br>755,860 Frames | 10,000 Strips<br>504,103 Frames | 5,000 Strips<br>251,203 Frames | 1,000 Strips<br>51,057 Frames | 0 Strips<br>0 Frames |
| -------------- | --------------------------------: | ------------------------------: | ------------------------------: | -----------------------------: | ----------------------------: | -------------------: |
| apply.random   |                           460,767 |                         450,085 |                         462,154 |                        465,123 |                       478,360 |              483,582 |
| insert.head    |                                 — |                               — |                               — |                              — |                             — |                    — |
| insert.random  |                           712,730 |                         725,033 |                         749,698 |                        774,567 |                       797,045 |              810,877 |
| insert.tail    |                                 — |                               — |                               — |                              — |                             — |                    — |
| remove.head    |                         1,214,675 |                       1,224,738 |                       1,133,538 |                      1,176,239 |                     1,206,315 |            1,217,263 |
| remove.random  |                           760,118 |                         760,466 |                         770,835 |                        795,986 |                       819,383 |              832,743 |
| remove.tail    |                         1,275,804 |                       1,305,572 |                       1,331,985 |                      1,357,339 |                     1,378,017 |            1,391,007 |
| replace.head   |                           771,593 |                         739,017 |                         759,202 |                        766,968 |                       777,754 |              786,912 |
| replace.random |                           539,594 |                         509,039 |                         531,964 |                        540,669 |                       562,608 |              572,853 |
| replace.tail   |                           450,009 |                         182,692 |                         210,517 |                        246,518 |                       268,399 |              276,287 |
| value.head     |                         3,653,172 |                       3,604,102 |                       3,616,610 |                      3,614,940 |                     3,620,864 |            3,640,064 |
| value.random   |                         1,107,286 |                       1,071,987 |                       1,091,801 |                      1,106,564 |                     1,138,143 |            1,162,612 |
| value.tail     |                         5,095,351 |                       4,985,126 |                       4,985,404 |                      4,953,855 |                     4,987,584 |            5,023,061 |

#### API throughput at checkpoint

Checkpoint calls, in ops/s, averaged across runs.

**↑ Scale up (0 → 25,000 Strips)**

| Method                            | 1,000 Strips<br>50,871 Frames | 5,000 Strips<br>252,214 Frames | 10,000 Strips<br>504,871 Frames | 15,000 Strips<br>758,280 Frames | 20,000 Strips<br>1,010,749 Frames | 25,000 Strips<br>1,264,003 Frames |
| --------------------------------- | ----------------------------: | -----------------------------: | ------------------------------: | ------------------------------: | --------------------------------: | --------------------------------: |
| new Projection(actorID, sequence) |                         6,188 |                          1,899 |                             852 |                             626 |                               450 |                               314 |
| sequence()                        |                         1,182 |                            252 |                             157 |                             123 |                                70 |                                60 |
| values()                          |                         1,582 |                            451 |                             256 |                             181 |                               144 |                               110 |

**↓ Scale down (25,000 → 0 Strips)**

| Method                            | 20,000 Strips<br>1,012,742 Frames | 15,000 Strips<br>755,860 Frames | 10,000 Strips<br>504,103 Frames | 5,000 Strips<br>251,203 Frames | 1,000 Strips<br>51,057 Frames | 0 Strips<br>0 Frames |
| --------------------------------- | --------------------------------: | ------------------------------: | ------------------------------: | -----------------------------: | ----------------------------: | -------------------: |
| new Projection(actorID, sequence) |                               402 |                             555 |                             856 |                          1,709 |                         7,533 |               46,327 |
| sequence()                        |                                84 |                             108 |                             136 |                            201 |                           405 |               77,668 |
| values()                          |                               144 |                             188 |                             275 |                            550 |                         2,425 |              209,404 |

#### Sequence disk size at checkpoint

Complete exported Sequences, including Footage and acknowledgements. Sizes are in KiB.

**↑ Scale up (0 → 25,000 Strips)**

| Encoding           | 1,000 Strips<br>50,871 Frames | 5,000 Strips<br>252,214 Frames | 10,000 Strips<br>504,871 Frames | 15,000 Strips<br>758,280 Frames | 20,000 Strips<br>1,010,749 Frames | 25,000 Strips<br>1,264,003 Frames |
| ------------------ | ----------------------------: | -----------------------------: | ------------------------------: | ------------------------------: | --------------------------------: | --------------------------------: |
| JSON               |                        277.29 |                       1,620.98 |                        3,267.19 |                        4,933.24 |                          7,108.28 |                          9,266.73 |
| JSON + gzip        |                         14.59 |                          73.43 |                          148.99 |                          226.06 |                            310.82 |                            392.49 |
| MessagePack        |                        164.81 |                         818.92 |                        1,646.03 |                        3,553.60 |                          5,126.26 |                          6,551.31 |
| MessagePack + gzip |                         12.38 |                          61.63 |                          124.81 |                          200.06 |                            263.47 |                            335.09 |

**↓ Scale down (25,000 → 0 Strips)**

| Encoding           | 20,000 Strips<br>1,012,742 Frames | 15,000 Strips<br>755,860 Frames | 10,000 Strips<br>504,103 Frames | 5,000 Strips<br>251,203 Frames | 1,000 Strips<br>51,057 Frames | 0 Strips<br>0 Frames |
| ------------------ | --------------------------------: | ------------------------------: | ------------------------------: | -----------------------------: | ----------------------------: | -------------------: |
| JSON               |                          7,576.71 |                        5,704.26 |                        3,811.71 |                       1,889.39 |                        380.95 |                 0.02 |
| JSON + gzip        |                            326.57 |                          247.01 |                          164.81 |                          79.65 |                         15.97 |                 0.03 |
| MessagePack        |                          5,314.83 |                        3,986.78 |                        2,658.67 |                       1,319.82 |                        266.79 |                 0.01 |
| MessagePack + gzip |                            278.14 |                          209.79 |                          139.92 |                          67.73 |                         13.65 |                 0.03 |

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
linux x64, Intel(R) Xeon(R) 6973P-C.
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

2026-12-12T15:49:13.433Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/48993212821)

Arithmetic means of 3 runs. Ordinary Projection versus a static tuple with maxLength. Both contain the same values; replacements preserve the field count.

#### Throughput (ops/s)

| Indices | Method / case   | Projection | Static tuple | Tuple / Projection |
| ------: | --------------- | ---------: | -----------: | -----------------: |
|       2 | create.sequence |  1,528,804 |    1,344,716 |              0.88× |
|       2 | batch.insert    |  4,182,143 |    1,825,186 |              0.44× |
|       2 | replace.random  |  2,117,463 |    2,657,641 |              1.26× |
|       2 | apply.replace   |  1,149,017 |    1,579,219 |              1.37× |
|       2 | value.random    | 47,676,259 |   94,305,712 |              1.98× |
|       4 | create.sequence |  1,083,149 |    1,137,626 |              1.05× |
|       4 | batch.insert    |  3,754,995 |    1,370,029 |              0.36× |
|       4 | replace.random  |  1,686,190 |    2,415,881 |              1.43× |
|       4 | apply.replace   |  1,036,860 |    1,604,363 |              1.55× |
|       4 | value.random    | 31,103,295 |   86,955,604 |              2.80× |
|       8 | create.sequence |    768,961 |      837,499 |              1.09× |
|       8 | batch.insert    |  3,836,814 |    1,079,043 |              0.28× |
|       8 | replace.random  |  1,469,354 |    2,453,321 |              1.67× |
|       8 | apply.replace   |    958,160 |    1,548,826 |              1.62× |
|       8 | value.random    | 26,171,692 |   94,659,526 |              3.62× |
|     100 | create.sequence |    136,194 |      139,821 |              1.03× |
|     100 | batch.insert    |  3,998,518 |      166,387 |              0.04× |
|     100 | replace.random  |  1,586,419 |    2,516,690 |              1.59× |
|     100 | apply.replace   |    995,530 |    1,690,651 |              1.70× |
|     100 | value.random    | 18,345,296 |   94,731,056 |              5.16× |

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

Measured on Node 24.22.3, V8 13.6.233.17-node.63, linux x64, Intel(R) Xeon(R) 6973P-C. Fixtures are hydrated compacted snapshots after one replacement per field. Each case warms up for ≥25 ms and measures ≥50 ms of API time; mutation bursts restart after 4,096 replacements. Batch insertions use 512 fresh instances per burst, constructed outside timing. Peer authoring, encoding, result checks, destruction and explicit JS process garbage collection are outside API timings. Memory estimates are the increase in live native allocator bytes plus retained JS array slots for one instance, including exercised runtime buffers. Unused WASM capacity, JS object headers and referenced payload objects are excluded.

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

2026-12-12T15:49:54.910Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/48993212821)

3 runs; median throughput in ops/s. Sizes are UTF-16 code units.

| Operation            | 1,024 array | 1,024 string | 65,536 array | 65,536 string | 1,048,576 array | 1,048,576 string |
| -------------------- | ----------: | -----------: | -----------: | ------------: | --------------: | ---------------: |
| insert               |     788,440 |    3,405,477 |        4,604 |     3,720,961 |             286 |        3,498,273 |
| insert.append        |      88,403 |      483,482 |        1,131 |        91,985 |              52 |            2,344 |
| replace              |     511,022 |    1,186,704 |        4,661 |     1,331,485 |             293 |        1,316,861 |
| remove               |   1,815,238 |    2,150,829 |      971,025 |     2,025,858 |         154,080 |        2,079,731 |
| remove.middle        |     861,206 |    2,075,269 |        4,581 |     2,047,241 |             222 |        2,112,485 |
| replace.middle       |     649,912 |    1,399,938 |        4,527 |     1,399,887 |             278 |        1,431,809 |
| apply                |   2,250,348 |    1,853,538 |    2,053,255 |     2,208,801 |       1,837,620 |        2,421,557 |
| apply.array          |   2,892,030 |      758,932 |    3,004,351 |         4,562 |       2,966,345 |              287 |
| concurrent.apply     |      32,390 |      421,185 |          432 |         9,871 |              20 |              626 |
| merge                |     547,790 |    1,278,020 |        4,960 |     1,342,503 |             275 |        1,313,663 |
| create               |     596,287 |    1,527,815 |        5,004 |     1,778,795 |             315 |        1,698,168 |
| value.random         |  42,765,283 |   27,677,698 |   38,698,119 |    39,680,250 |      35,540,255 |       38,121,608 |
| values.range         |  11,947,080 |   10,218,916 |   10,386,948 |     9,080,405 |       9,852,307 |       10,483,845 |
| values.array         |   1,603,236 |      970,266 |        4,761 |         4,661 |             259 |              285 |
| values.text          |     151,091 |   24,663,806 |        1,969 |    29,102,691 |             112 |       30,013,716 |
| sequence.array       |   1,364,387 |      942,505 |        4,655 |         4,666 |             269 |              295 |
| sequence.text        |     176,104 |   11,432,925 |        2,340 |    10,745,580 |              86 |       10,299,932 |
| sequence.edited.text |     168,606 |    5,872,879 |        2,358 |     5,863,022 |              30 |        5,341,174 |
| sequence.masked.text |     153,085 |      503,955 |        2,392 |       517,355 |              96 |          523,930 |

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

Measured on Node 24.22.3, V8 13.6.233.17-node.63, linux x64, Intel(R) Xeon(R) 6973P-C. Splitting and text assembly are included where required; peer preparation, encoding and explicit JS process garbage collection are outside API timings.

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

2026-12-12T15:50:59.750Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/48993212821)

3 runs, 6,000 edits. Median results; string Footage in both modes.

| Workload   | Words    | Snapshot KiB | Snapshot gzip KiB | Mean update B | Encode ops/s | Load ops/s | Receive batches/s |
| ---------- | -------- | -----------: | ----------------: | ------------: | -----------: | ---------: | ----------------: |
| append     | unpacked |         5.90 |              3.61 |         22.88 |       68,242 |    325,041 |               546 |
| append     | packed   |         5.90 |              3.61 |         13.98 |       67,407 |    400,584 |               570 |
| prepend    | unpacked |        40.07 |             18.07 |         22.94 |        4,317 |      1,590 |               432 |
| prepend    | packed   |         5.90 |              3.62 |         13.99 |       70,455 |      3,040 |               485 |
| random     | unpacked |       138.05 |             57.31 |         39.88 |          988 |        413 |               158 |
| random     | packed   |        49.58 |             35.38 |         23.45 |       33,810 |        973 |               211 |
| concurrent | unpacked |        92.23 |             42.78 |         32.34 |        1,405 |        480 |               193 |
| concurrent | packed   |        38.94 |             28.17 |         20.71 |       40,629 |      1,012 |               246 |

Measured on Node 24.22.3, V8 13.6.233.17-node.63, linux x64, Intel(R) Xeon(R) 6973P-C. Random and concurrent workloads mix insertion, removal and replacement. Concurrent authors edit independent views. Sizes use MessagePack; updates are encoded individually. Load includes decoding and construction. Receive includes decoding and applying one complete edit batch. Preparation, checks, destruction and explicit JS process garbage collection are outside timings.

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

2026-12-12T15:51:17.916Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/48993212821)

3 runs, 6,000 edits per author. Concurrent authors edit independent views; causal authors exchange history before the second author edits. Median results.

| Workload              | Mode       | Author edits/s | Apply edits/s | Receive edits/s | Update/author KiB | Document KiB | Memory MiB |
| --------------------- | ---------- | -------------: | ------------: | --------------: | ----------------: | -----------: | ---------: |
| append                | individual |      3,976,122 |     4,550,809 |       2,012,816 |             76.05 |         5.99 |      0.012 |
| append                | batch      |      2,649,632 |   850,581,230 |     666,296,502 |              5.88 |         5.99 |      0.012 |
| prepend               | individual |      3,054,736 |     4,029,913 |       2,140,167 |             76.11 |         5.99 |      0.896 |
| prepend               | batch      |      2,090,299 |     3,961,965 |       3,710,082 |              5.89 |         5.99 |      0.896 |
| random.characters     | individual |      1,902,203 |     1,880,279 |       1,688,625 |             82.09 |        28.31 |      0.917 |
| random.characters     | batch      |      1,680,862 |     3,031,229 |       2,974,579 |             22.95 |        28.31 |      0.917 |
| random.words          | individual |      1,878,373 |     1,924,068 |       1,466,271 |            125.68 |        73.88 |      0.991 |
| random.words          | batch      |      1,301,323 |     2,529,492 |       2,663,466 |             59.71 |        73.88 |      0.991 |
| concurrent.characters | individual |      1,985,186 |     2,005,315 |       1,426,450 |             82.04 |        56.41 |      1.834 |
| concurrent.characters | batch      |      1,780,672 |     2,811,052 |       2,393,867 |             22.92 |        56.41 |      1.834 |
| concurrent.words      | individual |      2,012,481 |     1,965,848 |       1,561,987 |            125.74 |       147.81 |      1.981 |
| concurrent.words      | batch      |      1,759,338 |     2,635,436 |       2,267,078 |             59.79 |       147.81 |      1.981 |
| concurrent.mixed      | individual |      1,432,237 |     1,537,938 |       1,084,583 |            154.61 |        97.83 |      1.505 |
| concurrent.mixed      | batch      |      1,401,110 |     1,898,247 |       1,732,239 |             56.87 |        97.83 |      1.505 |
| causal.characters     | individual |      1,776,719 |     2,021,778 |       1,647,301 |             88.96 |        63.81 |      1.842 |
| causal.characters     | batch      |      1,718,071 |     2,780,104 |       2,360,622 |             23.18 |        63.81 |      1.842 |
| causal.words          | individual |      1,857,686 |     1,958,808 |       1,522,980 |            135.13 |       156.41 |      1.989 |
| causal.words          | batch      |      1,733,506 |     2,488,198 |       2,208,517 |             60.68 |       156.41 |      1.989 |
| causal.mixed          | individual |      1,225,701 |     1,436,728 |       1,032,268 |            161.05 |       103.75 |      1.509 |
| causal.mixed          | batch      |      1,298,481 |     1,833,971 |       1,714,833 |             57.34 |       103.75 |      1.509 |

Measured on Node 24.22.3, V8 13.6.233.17-node.63, linux x64, Intel(R) Xeon(R) 6973P-C. Both modes group each author's binary Gossip into one MessagePack message. Batch Footage is uncompressed. Receive includes MessagePack decoding; apply excludes it. Document size follows complete acknowledgement exchange. Memory estimates use one receiver recreated from that compact checkpoint in a fresh runtime, excluding the author runtime. Preparation, verification, destruction and explicit JS process garbage collection are outside timings.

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

2026-12-12T15:51:24.918Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/48993212821)

3 runs; median throughput in ops/s. One attachment value per range, not per Frame.

| Frames | Operation            |  disabled |   enabled | single.range |    ranges |
| -----: | -------------------- | --------: | --------: | -----------: | --------: |
|    100 | insert               | 1,881,237 | 1,624,872 |    1,244,438 | 1,711,142 |
|    100 | replace              |   913,551 |   655,032 |      637,735 |   659,311 |
|    100 | remove               | 1,549,030 | 1,027,439 |      985,602 | 1,055,176 |
|    100 | apply                | 1,281,806 |   722,052 |      837,404 |   782,345 |
|    100 | sequence             | 2,949,553 | 1,700,022 |    1,199,126 |   870,872 |
|    100 | create               | 1,642,386 |   624,693 |      519,719 |   509,393 |
|    100 | create.empty         | 3,114,922 | 1,060,048 |      865,773 | 1,006,986 |
|    100 | attachments          | 7,494,413 | 4,945,346 |    3,334,299 | 2,809,574 |
|    100 | value.attached       | 5,611,435 | 4,907,511 |    4,178,954 | 3,948,511 |
|    100 | values.attached      | 2,123,412 | 2,197,586 |    2,003,120 | 1,371,280 |
|    100 | values.attached.text | 3,740,554 | 2,706,938 |    3,115,514 | 2,693,538 |
|   6000 | insert               | 1,926,216 | 1,564,745 |    1,305,764 |   648,814 |
|   6000 | replace              |   994,420 |   708,158 |      652,508 |   443,490 |
|   6000 | remove               | 1,474,206 |   894,243 |      817,068 |   702,311 |
|   6000 | apply                | 1,214,794 |   762,057 |      761,414 |   503,380 |
|   6000 | sequence             | 2,462,588 | 1,867,948 |    1,113,454 |    58,587 |
|   6000 | create               | 1,325,943 |   604,415 |      483,577 |    81,748 |
|   6000 | create.empty         | 2,291,059 |   810,988 |      846,823 |   820,753 |
|   6000 | attachments          | 7,446,217 | 5,023,215 |    3,262,656 |   236,230 |
|   6000 | value.attached       | 3,845,702 | 4,464,028 |    4,526,422 | 4,225,756 |
|   6000 | values.attached      |   138,889 |   143,304 |      147,392 |    45,000 |
|   6000 | values.attached.text | 3,124,441 | 2,666,467 |    2,780,626 |   120,533 |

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

Measured on Node 24.22.3, V8 13.6.233.17-node.63, linux x64, Intel(R) Xeon(R) 6973P-C. Payloads, transport encoding and explicit JS process garbage collection are outside API timings. Memory estimates cover one instance’s native allocation and JS binding slots, excluding application-owned attachment payloads.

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

2026-12-29T22:03:31.936Z · local run

The latest verification passed 1136 Vitest tests and 171 compatibility checks.
The configured 100% coverage threshold is met (100% statements, 100% branches, 100% functions, 100% lines).
See the [test suites](test/README.md) and
[automated test report](https://sovereignbase.dev/sequencer/tests/).

### Works everywhere where JavaScript and Wasm works

2026-12-29T22:03:31.962Z · local run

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
