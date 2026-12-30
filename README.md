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
> welcome. Branch from `1.x` using `1.x-{type}/detail` and open pull requests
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

2026-12-30T01:57:09.110Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/52658166918)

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
| apply.random   |                       377,080 |                        404,603 |                         403,605 |                         413,110 |                           409,013 |                           407,208 |
| insert.head    |                     1,137,775 |                      1,360,667 |                       1,460,768 |                       1,528,944 |                         1,537,296 |                         1,559,611 |
| insert.random  |                       773,076 |                        821,614 |                         819,520 |                         834,141 |                           795,211 |                           804,131 |
| insert.tail    |                     1,462,621 |                      1,702,288 |                       1,735,982 |                       1,698,362 |                         1,741,175 |                         1,707,479 |
| remove.head    |                             — |                              — |                               — |                               — |                                 — |                                 — |
| remove.random  |                       698,017 |                        666,946 |                         655,999 |                         668,377 |                           676,553 |                           680,161 |
| remove.tail    |                             — |                              — |                               — |                               — |                                 — |                                 — |
| replace.head   |                       568,920 |                        642,578 |                         692,641 |                         706,480 |                           693,924 |                           680,065 |
| replace.random |                       468,294 |                        474,871 |                         483,467 |                         473,695 |                           472,794 |                           480,167 |
| replace.tail   |                       525,001 |                        612,325 |                         662,788 |                         692,388 |                           688,434 |                           691,495 |
| value.head     |                     2,675,203 |                      3,824,498 |                       4,246,680 |                       4,581,498 |                         4,773,618 |                         4,913,999 |
| value.random   |                     1,715,162 |                      1,460,279 |                       1,376,431 |                       1,339,215 |                         1,312,680 |                         1,309,166 |
| value.tail     |                     5,149,038 |                      6,763,709 |                       7,080,121 |                       7,674,128 |                         8,074,947 |                         8,320,070 |

**↓ Scale down (25,000 → 0 Strips)**

| Method / case  | 20,000 Strips<br>1,012,742 Frames | 15,000 Strips<br>755,860 Frames | 10,000 Strips<br>504,103 Frames | 5,000 Strips<br>251,203 Frames | 1,000 Strips<br>51,057 Frames | 0 Strips<br>0 Frames |
| -------------- | --------------------------------: | ------------------------------: | ------------------------------: | -----------------------------: | ----------------------------: | -------------------: |
| apply.random   |                           425,771 |                         425,068 |                         433,760 |                        436,665 |                       443,751 |              447,197 |
| insert.head    |                                 — |                               — |                               — |                              — |                             — |                    — |
| insert.random  |                           730,820 |                         756,209 |                         779,463 |                        805,169 |                       819,516 |              829,237 |
| insert.tail    |                                 — |                               — |                               — |                              — |                             — |                    — |
| remove.head    |                         1,071,567 |                       1,082,662 |                       1,005,687 |                      1,034,050 |                     1,052,799 |            1,058,061 |
| remove.random  |                           664,385 |                         697,454 |                         711,450 |                        736,036 |                       751,551 |              760,379 |
| remove.tail    |                         1,173,630 |                       1,181,719 |                       1,180,779 |                      1,186,647 |                     1,190,396 |            1,195,179 |
| replace.head   |                           676,153 |                         657,781 |                         673,273 |                        676,224 |                       683,514 |              686,863 |
| replace.random |                           505,648 |                         484,911 |                         506,107 |                        513,058 |                       523,637 |              531,067 |
| replace.tail   |                           638,768 |                         420,311 |                         299,791 |                        278,080 |                       305,213 |              312,269 |
| value.head     |                         3,427,721 |                       3,344,395 |                       3,356,518 |                      3,372,747 |                     3,408,519 |            3,432,938 |
| value.random   |                         1,294,328 |                       1,274,433 |                       1,291,483 |                      1,298,180 |                     1,316,987 |            1,339,045 |
| value.tail     |                         5,233,991 |                       5,211,850 |                       5,240,114 |                      5,231,331 |                     5,288,002 |            5,323,091 |

#### API throughput at checkpoint

Checkpoint calls, in ops/s, averaged across runs.

**↑ Scale up (0 → 25,000 Strips)**

| Method                            | 1,000 Strips<br>50,871 Frames | 5,000 Strips<br>252,214 Frames | 10,000 Strips<br>504,871 Frames | 15,000 Strips<br>758,280 Frames | 20,000 Strips<br>1,010,749 Frames | 25,000 Strips<br>1,264,003 Frames |
| --------------------------------- | ----------------------------: | -----------------------------: | ------------------------------: | ------------------------------: | --------------------------------: | --------------------------------: |
| new Projection(actorID, sequence) |                         4,451 |                          1,379 |                             601 |                             470 |                               341 |                               288 |
| sequence()                        |                           741 |                            203 |                             117 |                              96 |                                57 |                                49 |
| values()                          |                         1,359 |                            361 |                             223 |                             150 |                               118 |                               100 |

**↓ Scale down (25,000 → 0 Strips)**

| Method                            | 20,000 Strips<br>1,012,742 Frames | 15,000 Strips<br>755,860 Frames | 10,000 Strips<br>504,103 Frames | 5,000 Strips<br>251,203 Frames | 1,000 Strips<br>51,057 Frames | 0 Strips<br>0 Frames |
| --------------------------------- | --------------------------------: | ------------------------------: | ------------------------------: | -----------------------------: | ----------------------------: | -------------------: |
| new Projection(actorID, sequence) |                               330 |                             453 |                             672 |                          1,332 |                         6,929 |               50,439 |
| sequence()                        |                                72 |                              91 |                             120 |                            167 |                           323 |               93,160 |
| values()                          |                               121 |                             163 |                             242 |                            492 |                         2,090 |              193,237 |

#### Sequence disk size at checkpoint

Complete exported Sequences, including Footage and acknowledgements. Sizes are in KiB.

**↑ Scale up (0 → 25,000 Strips)**

| Encoding           | 1,000 Strips<br>50,871 Frames | 5,000 Strips<br>252,214 Frames | 10,000 Strips<br>504,871 Frames | 15,000 Strips<br>758,280 Frames | 20,000 Strips<br>1,010,749 Frames | 25,000 Strips<br>1,264,003 Frames |
| ------------------ | ----------------------------: | -----------------------------: | ------------------------------: | ------------------------------: | --------------------------------: | --------------------------------: |
| JSON               |                        277.29 |                       1,621.51 |                        3,266.33 |                        4,934.05 |                          7,107.01 |                          9,262.58 |
| JSON + gzip        |                         14.59 |                          73.43 |                          148.97 |                          226.08 |                            310.74 |                            392.33 |
| MessagePack        |                        164.81 |                         818.92 |                        1,646.03 |                        3,553.60 |                          5,126.26 |                          6,551.31 |
| MessagePack + gzip |                         12.38 |                          61.63 |                          124.81 |                          200.05 |                            263.47 |                            335.06 |

**↓ Scale down (25,000 → 0 Strips)**

| Encoding           | 20,000 Strips<br>1,012,742 Frames | 15,000 Strips<br>755,860 Frames | 10,000 Strips<br>504,103 Frames | 5,000 Strips<br>251,203 Frames | 1,000 Strips<br>51,057 Frames | 0 Strips<br>0 Frames |
| ------------------ | --------------------------------: | ------------------------------: | ------------------------------: | -----------------------------: | ----------------------------: | -------------------: |
| JSON               |                          7,570.65 |                        5,705.31 |                        3,814.13 |                       1,889.61 |                        381.23 |                 0.02 |
| JSON + gzip        |                            326.45 |                          247.24 |                          164.77 |                          79.60 |                         15.97 |                 0.03 |
| MessagePack        |                          5,314.83 |                        3,986.78 |                        2,658.67 |                       1,319.82 |                        266.79 |                 0.01 |
| MessagePack + gzip |                            278.13 |                          209.79 |                          139.97 |                          67.74 |                         13.66 |                 0.03 |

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

2026-12-30T01:59:29.265Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/52658166918)

Arithmetic means of 3 runs. Ordinary Projection versus a static tuple with maxLength. Both contain the same values; replacements preserve the field count.

#### Throughput (ops/s)

| Indices | Method / case   | Projection | Static tuple | Tuple / Projection |
| ------: | --------------- | ---------: | -----------: | -----------------: |
|       2 | create.sequence |    805,130 |      727,658 |              0.90× |
|       2 | batch.insert    |  2,644,240 |      921,889 |              0.35× |
|       2 | replace.random  |  1,319,441 |    1,319,516 |              1.00× |
|       2 | apply.replace   |    753,267 |    1,043,667 |              1.39× |
|       2 | value.random    | 35,344,407 |   56,980,375 |              1.61× |
|       4 | create.sequence |    636,103 |      638,455 |              1.00× |
|       4 | batch.insert    |  3,004,907 |      801,900 |              0.27× |
|       4 | replace.random  |  1,008,487 |    1,564,544 |              1.55× |
|       4 | apply.replace   |    709,948 |    1,004,258 |              1.41× |
|       4 | value.random    | 26,026,803 |   59,055,180 |              2.27× |
|       8 | create.sequence |    464,486 |      492,365 |              1.06× |
|       8 | batch.insert    |  2,776,323 |      600,315 |              0.22× |
|       8 | replace.random  |  1,076,767 |    1,556,076 |              1.45× |
|       8 | apply.replace   |    705,824 |    1,053,399 |              1.49× |
|       8 | value.random    | 19,288,930 |   58,337,793 |              3.02× |
|     100 | create.sequence |     81,334 |       84,280 |              1.04× |
|     100 | batch.insert    |  2,908,035 |      103,329 |              0.04× |
|     100 | replace.random  |    997,301 |    1,578,395 |              1.58× |
|     100 | apply.replace   |    700,276 |    1,088,753 |              1.55× |
|     100 | value.random    | 14,176,722 |   59,146,511 |              4.17× |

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

Measured on Node 24.24.0, V8 13.6.233.17-node.66, linux x64, AMD EPYC 7763 64-Core Processor. Fixtures are hydrated compacted snapshots after one replacement per field. Each case warms up for ≥25 ms and measures ≥50 ms of API time; mutation bursts restart after 4,096 replacements. Batch insertions use 512 fresh instances per burst, constructed outside timing. Peer authoring, encoding, result checks, destruction and explicit JS process garbage collection are outside API timings. Memory estimates are the increase in live native allocator bytes plus retained JS array slots for one instance, including exercised runtime buffers. Unused WASM capacity, JS object headers and referenced payload objects are excluded.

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

2026-12-30T02:00:14.024Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/52658166918)

3 runs; median throughput in ops/s. Sizes are UTF-16 code units.

| Operation            | 1,024 array | 1,024 string | 65,536 array | 65,536 string | 1,048,576 array | 1,048,576 string |
| -------------------- | ----------: | -----------: | -----------: | ------------: | --------------: | ---------------: |
| insert               |     698,435 |    2,164,667 |        3,556 |     1,984,789 |             245 |        2,652,783 |
| insert.append        |      72,692 |      296,222 |          861 |        94,057 |              39 |            2,172 |
| replace              |     430,981 |      695,745 |        2,737 |       643,861 |             207 |          693,776 |
| remove               |   1,155,839 |    1,084,532 |      368,086 |     1,108,394 |         127,487 |        1,141,984 |
| remove.middle        |     703,348 |    1,165,946 |        3,137 |     1,131,649 |             212 |        1,246,230 |
| replace.middle       |     587,776 |      844,990 |        3,177 |       858,090 |             244 |          851,624 |
| apply                |   1,085,802 |    1,107,588 |      976,246 |     1,003,880 |         842,262 |          990,461 |
| apply.array          |   1,661,046 |      663,156 |    1,741,713 |         3,647 |       1,691,689 |              243 |
| concurrent.apply     |      23,575 |      306,807 |          298 |         7,729 |              17 |              560 |
| merge                |     494,036 |      827,409 |        3,648 |       830,909 |             244 |          873,258 |
| create               |     489,721 |    1,071,105 |        3,679 |       980,198 |             245 |        1,031,633 |
| value.random         |  24,548,063 |   27,227,718 |   22,382,376 |    23,626,057 |      23,852,419 |       24,547,267 |
| values.range         |  11,597,099 |    8,966,350 |    8,670,556 |     7,444,719 |      10,817,125 |        7,805,309 |
| values.array         |   1,318,539 |    1,000,869 |        4,299 |         3,722 |             236 |              247 |
| values.text          |     105,379 |   14,076,635 |        1,320 |    19,841,170 |              82 |       19,011,796 |
| sequence.array       |   1,003,350 |      741,862 |        4,290 |         3,674 |             229 |              248 |
| sequence.text        |     163,069 |    4,894,666 |        2,331 |     5,365,809 |              68 |        7,389,004 |
| sequence.edited.text |     155,887 |    2,386,761 |        2,341 |     2,979,675 |              29 |        2,463,638 |
| sequence.masked.text |     130,260 |      364,817 |        2,322 |       370,154 |              69 |          366,948 |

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

Measured on Node 24.24.0, V8 13.6.233.17-node.66, linux x64, AMD EPYC 7763 64-Core Processor. Splitting and text assembly are included where required; peer preparation, encoding and explicit JS process garbage collection are outside API timings.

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

2026-12-30T02:01:47.152Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/52658166918)

3 runs, 6,000 edits. Median results; string Footage in both modes.

| Workload   | Words    | Snapshot KiB | Snapshot gzip KiB | Mean update B | Encode ops/s | Load ops/s | Receive batches/s |
| ---------- | -------- | -----------: | ----------------: | ------------: | -----------: | ---------: | ----------------: |
| append     | unpacked |         5.90 |              3.61 |         22.88 |       50,621 |    227,848 |               357 |
| append     | packed   |         5.90 |              3.61 |         13.98 |       53,757 |    277,484 |               397 |
| prepend    | unpacked |        40.07 |             18.07 |         22.94 |        2,665 |        974 |               296 |
| prepend    | packed   |         5.90 |              3.61 |         13.99 |       40,733 |      2,015 |               293 |
| random     | unpacked |       138.05 |             57.31 |         39.88 |          676 |        298 |               108 |
| random     | packed   |        49.58 |             35.37 |         23.45 |       30,238 |        605 |               140 |
| concurrent | unpacked |        92.24 |             42.74 |         32.34 |          965 |        373 |               138 |
| concurrent | packed   |        38.94 |             28.16 |         20.71 |       32,353 |        667 |               149 |

Measured on Node 24.24.0, V8 13.6.233.17-node.66, linux x64, AMD EPYC 7763 64-Core Processor. Random and concurrent workloads mix insertion, removal and replacement. Concurrent authors edit independent views. Sizes use MessagePack; updates are encoded individually. Load includes decoding and construction. Receive includes decoding and applying one complete edit batch. Preparation, checks, destruction and explicit JS process garbage collection are outside timings.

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

2026-12-30T02:02:07.892Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/52658166918)

3 runs, 6,000 edits per author. Concurrent authors edit independent views; causal authors exchange history before the second author edits. Median results.

| Workload              | Mode       | Author edits/s | Apply edits/s | Receive edits/s | Update/author KiB | Document KiB | Memory MiB |
| --------------------- | ---------- | -------------: | ------------: | --------------: | ----------------: | -----------: | ---------: |
| append                | individual |      2,388,657 |     2,845,464 |       1,191,733 |             76.05 |         5.99 |      0.012 |
| append                | batch      |      2,029,197 |   795,334,040 |     449,606,594 |              5.88 |         5.99 |      0.012 |
| prepend               | individual |      1,945,657 |     2,088,899 |       1,578,291 |             76.11 |         5.99 |      0.896 |
| prepend               | batch      |      1,516,837 |     3,731,824 |       3,478,136 |              5.89 |         5.99 |      0.896 |
| random.characters     | individual |      1,128,262 |     1,810,747 |       1,228,536 |             82.09 |        28.31 |      0.917 |
| random.characters     | batch      |      1,060,581 |     2,164,511 |       2,117,303 |             22.95 |        28.31 |      0.917 |
| random.words          | individual |      1,229,857 |     1,515,045 |       1,116,539 |            125.68 |        73.88 |      0.991 |
| random.words          | batch      |      1,040,886 |     2,066,198 |       1,932,759 |             59.71 |        73.88 |      0.991 |
| concurrent.characters | individual |      1,317,430 |     1,781,273 |         994,000 |             82.04 |        56.41 |      1.834 |
| concurrent.characters | batch      |      1,246,328 |     2,073,810 |       1,774,698 |             22.92 |        56.41 |      1.834 |
| concurrent.words      | individual |      1,408,456 |     1,572,427 |       1,151,180 |            125.74 |       147.81 |      1.981 |
| concurrent.words      | batch      |      1,303,395 |     1,958,747 |       1,726,889 |             59.79 |       147.81 |      1.981 |
| concurrent.mixed      | individual |        910,845 |     1,134,747 |         743,053 |            154.61 |        97.83 |      1.505 |
| concurrent.mixed      | batch      |      1,086,415 |     1,429,895 |       1,333,333 |             56.87 |        97.82 |      1.505 |
| causal.characters     | individual |      1,221,649 |     1,626,898 |       1,212,977 |             88.96 |        63.81 |      1.842 |
| causal.characters     | batch      |      1,169,937 |     2,029,621 |       1,806,977 |             23.18 |        63.81 |      1.842 |
| causal.words          | individual |      1,270,969 |     1,535,096 |       1,050,643 |            135.13 |       156.41 |      1.989 |
| causal.words          | batch      |      1,286,738 |     1,864,833 |       1,630,078 |             60.68 |       156.41 |      1.989 |
| causal.mixed          | individual |        840,930 |     1,106,564 |         734,253 |            161.05 |       103.75 |      1.509 |
| causal.mixed          | batch      |        943,648 |     1,388,401 |       1,294,321 |             57.34 |       103.75 |      1.509 |

Measured on Node 24.24.0, V8 13.6.233.17-node.66, linux x64, AMD EPYC 7763 64-Core Processor. Both modes group each author's binary Gossip into one MessagePack message. Batch Footage is uncompressed. Receive includes MessagePack decoding; apply excludes it. Document size follows complete acknowledgement exchange. Memory estimates use one receiver recreated from that compact checkpoint in a fresh runtime, excluding the author runtime. Preparation, verification, destruction and explicit JS process garbage collection are outside timings.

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

2026-12-30T02:02:17.079Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/52658166918)

3 runs; median throughput in ops/s. One attachment value per range, not per Frame.

| Frames | Operation            |  disabled |   enabled | single.range |    ranges |
| -----: | -------------------- | --------: | --------: | -----------: | --------: |
|    100 | insert               | 1,257,611 |   946,755 |      952,172 | 1,015,499 |
|    100 | replace              |   535,020 |   408,844 |      362,781 |   379,627 |
|    100 | remove               | 1,006,759 |   590,756 |      628,558 |   747,188 |
|    100 | apply                |   727,009 |   327,971 |      454,723 |   590,242 |
|    100 | sequence             | 1,131,928 | 1,087,089 |      624,244 |   505,862 |
|    100 | create               |   915,537 |   405,242 |      282,498 |   260,942 |
|    100 | create.empty         | 2,215,080 |   676,560 |      711,132 |   713,707 |
|    100 | attachments          | 4,753,483 | 2,667,675 |    1,571,539 | 1,722,256 |
|    100 | value.attached       | 3,706,345 | 2,358,697 |    1,997,179 | 2,349,192 |
|    100 | values.attached      | 1,710,000 | 1,300,251 |    1,280,838 |   792,347 |
|    100 | values.attached.text | 2,234,995 | 1,858,448 |    1,374,915 |   929,754 |
|   6000 | insert               | 1,192,655 |   955,756 |      838,063 |   477,891 |
|   6000 | replace              |   518,853 |   371,655 |      368,319 |   268,236 |
|   6000 | remove               |   877,536 |   620,760 |      524,173 |   462,363 |
|   6000 | apply                |   968,342 |   320,959 |      464,126 |   352,843 |
|   6000 | sequence             | 1,215,635 |   771,776 |      636,807 |    37,821 |
|   6000 | create               |   917,428 |   387,060 |      350,373 |    55,820 |
|   6000 | create.empty         | 2,177,687 |   712,098 |      683,127 |   664,049 |
|   6000 | attachments          | 3,944,802 | 2,948,670 |    1,516,148 |   171,624 |
|   6000 | value.attached       | 3,188,969 | 2,475,522 |    2,044,710 | 2,380,364 |
|   6000 | values.attached      |   148,583 |   153,569 |      156,174 |    46,733 |
|   6000 | values.attached.text | 1,617,012 | 1,345,908 |    1,482,991 |    79,565 |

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

Measured on Node 24.24.0, V8 13.6.233.17-node.66, linux x64, AMD EPYC 7763 64-Core Processor. Payloads, transport encoding and explicit JS process garbage collection are outside API timings. Memory estimates cover one instance’s native allocation and JS binding slots, excluding application-owned attachment payloads.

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

2026-12-30T01:56:50.589Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/52658166918)

The latest verification passed 1136 Vitest tests and 171 compatibility checks.
The configured 100% coverage threshold is met (100% statements, 100% branches, 100% functions, 100% lines).
See the [test suites](test/README.md) and
[automated test report](https://sovereignbase.dev/sequencer/tests/).

### Works everywhere where JavaScript and Wasm works

2026-12-30T01:56:50.603Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/52658166918)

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
