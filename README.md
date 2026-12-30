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

2026-12-30T02:49:34.226Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/52665409490)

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
| apply.random   |                       451,070 |                        418,709 |                         403,624 |                         407,053 |                           394,980 |                           391,065 |
| insert.head    |                     1,592,821 |                      1,600,293 |                       1,612,351 |                       1,647,652 |                         1,635,032 |                         1,643,411 |
| insert.random  |                       946,405 |                        801,301 |                         751,249 |                         744,612 |                           693,978 |                           690,991 |
| insert.tail    |                     1,891,519 |                      1,916,953 |                       1,885,596 |                       1,815,628 |                         1,831,879 |                         1,791,246 |
| remove.head    |                             — |                              — |                               — |                               — |                                 — |                                 — |
| remove.random  |                       875,701 |                        681,591 |                         662,260 |                         663,417 |                           648,371 |                           644,980 |
| remove.tail    |                             — |                              — |                               — |                               — |                                 — |                                 — |
| replace.head   |                       731,618 |                        765,868 |                         786,648 |                         789,163 |                           753,733 |                           739,067 |
| replace.random |                       566,725 |                        477,308 |                         455,720 |                         442,088 |                           430,675 |                           432,411 |
| replace.tail   |                       667,755 |                        682,731 |                         718,817 |                         748,625 |                           731,444 |                           730,871 |
| value.head     |                     3,898,858 |                      5,149,949 |                       5,520,686 |                       5,882,330 |                         6,078,750 |                         6,245,520 |
| value.random   |                     1,882,917 |                      1,266,571 |                       1,128,542 |                       1,078,270 |                         1,021,334 |                         1,000,691 |
| value.tail     |                     7,439,434 |                      8,463,348 |                       8,748,705 |                       9,431,332 |                         9,794,930 |                        10,043,986 |

**↓ Scale down (25,000 → 0 Strips)**

| Method / case  | 20,000 Strips<br>1,012,742 Frames | 15,000 Strips<br>755,860 Frames | 10,000 Strips<br>504,103 Frames | 5,000 Strips<br>251,203 Frames | 1,000 Strips<br>51,057 Frames | 0 Strips<br>0 Frames |
| -------------- | --------------------------------: | ------------------------------: | ------------------------------: | -----------------------------: | ----------------------------: | -------------------: |
| apply.random   |                           362,247 |                         375,075 |                         387,257 |                        387,507 |                       399,149 |              404,374 |
| insert.head    |                                 — |                               — |                               — |                              — |                             — |                    — |
| insert.random  |                           608,878 |                         626,543 |                         646,561 |                        670,369 |                       694,763 |              708,339 |
| insert.tail    |                                 — |                               — |                               — |                              — |                             — |                    — |
| remove.head    |                         1,215,744 |                       1,230,241 |                       1,155,662 |                      1,185,142 |                     1,205,043 |            1,212,143 |
| remove.random  |                           636,316 |                         644,350 |                         652,956 |                        671,103 |                       692,665 |              704,980 |
| remove.tail    |                         1,252,784 |                       1,297,847 |                       1,310,970 |                      1,313,220 |                     1,319,680 |            1,327,128 |
| replace.head   |                           692,693 |                         682,136 |                         673,251 |                        676,750 |                       684,940 |              691,839 |
| replace.random |                           428,358 |                         419,598 |                         434,939 |                        441,495 |                       454,765 |              463,978 |
| replace.tail   |                           585,580 |                         265,884 |                         242,865 |                        256,960 |                       283,459 |              291,226 |
| value.head     |                         3,756,513 |                       3,643,142 |                       3,616,747 |                      3,589,607 |                     3,560,732 |            3,588,072 |
| value.random   |                           895,324 |                         892,068 |                         909,047 |                        935,466 |                       976,732 |              999,713 |
| value.tail     |                         5,287,790 |                       5,178,258 |                       5,139,569 |                      5,068,579 |                     5,112,613 |            5,148,979 |

#### API throughput at checkpoint

Checkpoint calls, in ops/s, averaged across runs.

**↑ Scale up (0 → 25,000 Strips)**

| Method                            | 1,000 Strips<br>50,871 Frames | 5,000 Strips<br>252,214 Frames | 10,000 Strips<br>504,871 Frames | 15,000 Strips<br>758,280 Frames | 20,000 Strips<br>1,010,749 Frames | 25,000 Strips<br>1,264,003 Frames |
| --------------------------------- | ----------------------------: | -----------------------------: | ------------------------------: | ------------------------------: | --------------------------------: | --------------------------------: |
| new Projection(actorID, sequence) |                         5,542 |                          1,533 |                             867 |                             585 |                               417 |                               356 |
| sequence()                        |                           787 |                            172 |                             113 |                              83 |                                51 |                                45 |
| values()                          |                         1,165 |                            291 |                             150 |                             123 |                                96 |                                82 |

**↓ Scale down (25,000 → 0 Strips)**

| Method                            | 20,000 Strips<br>1,012,742 Frames | 15,000 Strips<br>755,860 Frames | 10,000 Strips<br>504,103 Frames | 5,000 Strips<br>251,203 Frames | 1,000 Strips<br>51,057 Frames | 0 Strips<br>0 Frames |
| --------------------------------- | --------------------------------: | ------------------------------: | ------------------------------: | -----------------------------: | ----------------------------: | -------------------: |
| new Projection(actorID, sequence) |                               409 |                             549 |                             800 |                          1,628 |                         6,781 |               36,618 |
| sequence()                        |                                64 |                              74 |                              98 |                            140 |                           265 |               59,095 |
| values()                          |                               103 |                             130 |                             193 |                            360 |                         1,682 |              138,018 |

#### Sequence disk size at checkpoint

Complete exported Sequences, including Footage and acknowledgements. Sizes are in KiB.

**↑ Scale up (0 → 25,000 Strips)**

| Encoding           | 1,000 Strips<br>50,871 Frames | 5,000 Strips<br>252,214 Frames | 10,000 Strips<br>504,871 Frames | 15,000 Strips<br>758,280 Frames | 20,000 Strips<br>1,010,749 Frames | 25,000 Strips<br>1,264,003 Frames |
| ------------------ | ----------------------------: | -----------------------------: | ------------------------------: | ------------------------------: | --------------------------------: | --------------------------------: |
| JSON               |                        277.29 |                       1,621.52 |                        3,266.29 |                        4,927.99 |                          7,100.36 |                          9,258.23 |
| JSON + gzip        |                         14.59 |                          73.42 |                          148.98 |                          225.90 |                            310.88 |                            392.56 |
| MessagePack        |                        164.81 |                         818.92 |                        1,646.03 |                        3,553.60 |                          5,126.26 |                          6,551.31 |
| MessagePack + gzip |                         12.38 |                          61.63 |                          124.81 |                          200.05 |                            263.48 |                            335.06 |

**↓ Scale down (25,000 → 0 Strips)**

| Encoding           | 20,000 Strips<br>1,012,742 Frames | 15,000 Strips<br>755,860 Frames | 10,000 Strips<br>504,103 Frames | 5,000 Strips<br>251,203 Frames | 1,000 Strips<br>51,057 Frames | 0 Strips<br>0 Frames |
| ------------------ | --------------------------------: | ------------------------------: | ------------------------------: | -----------------------------: | ----------------------------: | -------------------: |
| JSON               |                          7,567.53 |                        5,703.03 |                        3,807.74 |                       1,886.77 |                        381.23 |                 0.02 |
| JSON + gzip        |                            326.50 |                          247.41 |                          164.64 |                          79.57 |                         15.97 |                 0.03 |
| MessagePack        |                          5,314.83 |                        3,986.78 |                        2,658.67 |                       1,319.82 |                        266.79 |                 0.01 |
| MessagePack + gzip |                            278.12 |                          209.80 |                          139.97 |                          67.74 |                         13.66 |                 0.03 |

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

2026-12-30T02:51:31.747Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/52665409490)

Arithmetic means of 3 runs. Ordinary Projection versus a static tuple with maxLength. Both contain the same values; replacements preserve the field count.

#### Throughput (ops/s)

| Indices | Method / case   | Projection | Static tuple | Tuple / Projection |
| ------: | --------------- | ---------: | -----------: | -----------------: |
|       2 | create.sequence |  1,070,638 |      935,635 |              0.87× |
|       2 | batch.insert    |  3,558,893 |    1,298,008 |              0.36× |
|       2 | replace.random  |  1,698,621 |    2,366,037 |              1.39× |
|       2 | apply.replace   |    918,012 |    1,395,330 |              1.52× |
|       2 | value.random    | 39,763,054 |   70,975,534 |              1.78× |
|       4 | create.sequence |    820,190 |      806,024 |              0.98× |
|       4 | batch.insert    |  4,042,152 |    1,115,212 |              0.28× |
|       4 | replace.random  |  1,444,281 |    2,418,247 |              1.67× |
|       4 | apply.replace   |    889,002 |    1,350,684 |              1.52× |
|       4 | value.random    | 31,282,581 |   72,542,879 |              2.32× |
|       8 | create.sequence |    574,868 |      615,185 |              1.07× |
|       8 | batch.insert    |  3,258,132 |      835,655 |              0.26× |
|       8 | replace.random  |  1,280,996 |    2,191,663 |              1.71× |
|       8 | apply.replace   |    858,055 |    1,478,637 |              1.72× |
|       8 | value.random    | 24,829,304 |   72,271,002 |              2.91× |
|     100 | create.sequence |     94,748 |       97,013 |              1.02× |
|     100 | batch.insert    |  4,102,509 |      134,296 |              0.03× |
|     100 | replace.random  |  1,304,885 |    2,368,305 |              1.81× |
|     100 | apply.replace   |    851,342 |    1,462,786 |              1.72× |
|     100 | value.random    | 17,746,613 |   70,670,950 |              3.98× |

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

Measured on Node 24.24.0, V8 13.6.233.17-node.66, linux x64, AMD EPYC 9V74 80-Core Processor. Fixtures are hydrated compacted snapshots after one replacement per field. Each case warms up for ≥25 ms and measures ≥50 ms of API time; mutation bursts restart after 4,096 replacements. Batch insertions use 512 fresh instances per burst, constructed outside timing. Peer authoring, encoding, result checks, destruction and explicit JS process garbage collection are outside API timings. Memory estimates are the increase in live native allocator bytes plus retained JS array slots for one instance, including exercised runtime buffers. Unused WASM capacity, JS object headers and referenced payload objects are excluded.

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

2026-12-30T02:52:14.725Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/52665409490)

3 runs; median throughput in ops/s. Sizes are UTF-16 code units.

| Operation            | 1,024 array | 1,024 string | 65,536 array | 65,536 string | 1,048,576 array | 1,048,576 string |
| -------------------- | ----------: | -----------: | -----------: | ------------: | --------------: | ---------------: |
| insert               |     705,763 |    2,607,473 |        4,212 |     2,959,171 |             249 |        2,503,663 |
| insert.append        |      77,380 |      424,792 |          948 |       101,178 |              44 |            2,313 |
| replace              |     456,325 |      829,150 |        3,300 |       915,124 |             235 |          996,230 |
| remove               |   1,423,157 |    1,569,486 |      453,709 |     1,340,023 |          99,649 |        1,443,318 |
| remove.middle        |     690,619 |    1,427,772 |        3,470 |     1,456,779 |             237 |        1,458,628 |
| replace.middle       |     583,096 |    1,016,893 |        3,555 |     1,062,677 |             267 |        1,083,680 |
| apply                |   1,451,881 |    1,441,062 |    1,221,727 |     1,386,791 |       1,128,371 |        1,327,427 |
| apply.array          |   1,912,456 |      636,301 |    1,730,220 |         4,057 |       2,176,160 |              259 |
| concurrent.apply     |      30,004 |      385,753 |          369 |         9,312 |              21 |              577 |
| merge                |     476,820 |    1,080,888 |        4,267 |     1,068,063 |             248 |        1,030,813 |
| create               |     511,651 |    1,103,682 |        4,420 |     1,317,563 |             248 |        1,290,369 |
| value.random         |  30,512,430 |   26,376,940 |   31,843,032 |    24,089,605 |      35,534,821 |       30,517,836 |
| values.range         |  13,737,485 |   11,187,692 |   14,224,565 |     9,873,349 |      16,009,580 |       11,149,194 |
| values.array         |   1,146,019 |    1,067,261 |        4,578 |         4,338 |             250 |              255 |
| values.text          |     140,668 |   19,500,366 |        1,713 |    23,377,161 |             105 |       22,303,693 |
| sequence.array       |     935,465 |      863,096 |        4,548 |         4,318 |             250 |              250 |
| sequence.text        |     180,387 |    8,835,383 |        3,196 |     7,787,254 |              91 |        8,608,597 |
| sequence.edited.text |     182,460 |    4,560,908 |        3,188 |     4,441,671 |              39 |        4,210,931 |
| sequence.masked.text |     155,266 |      449,884 |        2,790 |       455,648 |              92 |          449,971 |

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

Measured on Node 24.24.0, V8 13.6.233.17-node.66, linux x64, AMD EPYC 9V74 80-Core Processor. Splitting and text assembly are included where required; peer preparation, encoding and explicit JS process garbage collection are outside API timings.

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

2026-12-30T02:53:26.119Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/52665409490)

3 runs, 6,000 edits. Median results; string Footage in both modes.

| Workload   | Words    | Snapshot KiB | Snapshot gzip KiB | Mean update B | Encode ops/s | Load ops/s | Receive batches/s |
| ---------- | -------- | -----------: | ----------------: | ------------: | -----------: | ---------: | ----------------: |
| append     | unpacked |         5.90 |              3.61 |         22.88 |       62,347 |    273,972 |               437 |
| append     | packed   |         5.90 |              3.61 |         13.98 |       68,217 |    380,209 |               488 |
| prepend    | unpacked |        40.07 |             18.07 |         22.94 |        3,250 |      1,251 |               353 |
| prepend    | packed   |         5.90 |              3.62 |         13.99 |       67,858 |      2,643 |               389 |
| random     | unpacked |       138.05 |             57.31 |         39.88 |          877 |        309 |               135 |
| random     | packed   |        49.58 |             35.38 |         23.45 |       35,249 |        755 |               183 |
| concurrent | unpacked |        92.23 |             42.78 |         32.34 |        1,159 |        386 |               171 |
| concurrent | packed   |        38.94 |             28.17 |         20.71 |       39,951 |        828 |               210 |

Measured on Node 24.24.0, V8 13.6.233.17-node.66, linux x64, AMD EPYC 9V74 80-Core Processor. Random and concurrent workloads mix insertion, removal and replacement. Concurrent authors edit independent views. Sizes use MessagePack; updates are encoded individually. Load includes decoding and construction. Receive includes decoding and applying one complete edit batch. Preparation, checks, destruction and explicit JS process garbage collection are outside timings.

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

2026-12-30T02:53:45.160Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/52665409490)

3 runs, 6,000 edits per author. Concurrent authors edit independent views; causal authors exchange history before the second author edits. Median results.

| Workload              | Mode       | Author edits/s | Apply edits/s | Receive edits/s | Update/author KiB | Document KiB | Memory MiB |
| --------------------- | ---------- | -------------: | ------------: | --------------: | ----------------: | -----------: | ---------: |
| append                | individual |      2,481,789 |     3,325,083 |       1,748,063 |             76.05 |         5.99 |      0.012 |
| append                | batch      |      2,867,752 |   297,781,528 |     420,138,646 |              5.88 |         5.99 |      0.012 |
| prepend               | individual |      2,037,670 |     2,292,521 |       1,995,170 |             76.11 |         5.99 |      0.896 |
| prepend               | batch      |      2,022,202 |     3,180,736 |       3,317,791 |              5.89 |         5.99 |      0.896 |
| random.characters     | individual |      1,393,855 |     1,668,919 |       1,490,855 |             82.09 |        28.31 |      0.917 |
| random.characters     | batch      |      1,369,622 |     2,479,980 |       2,462,489 |             22.95 |        28.31 |      0.917 |
| random.words          | individual |      1,457,180 |     1,779,750 |       1,360,203 |            125.68 |        73.88 |      0.991 |
| random.words          | batch      |      1,419,008 |     2,414,681 |       2,265,295 |             59.71 |        73.88 |      0.991 |
| concurrent.characters | individual |      1,441,506 |     1,940,861 |       1,204,539 |             82.04 |        56.41 |      1.834 |
| concurrent.characters | batch      |      1,684,344 |     2,418,107 |       2,132,487 |             22.92 |        56.41 |      1.834 |
| concurrent.words      | individual |      1,712,228 |     1,776,489 |       1,152,799 |            125.74 |       147.81 |      1.981 |
| concurrent.words      | batch      |      1,304,780 |     2,317,260 |       2,008,376 |             59.79 |       147.81 |      1.981 |
| concurrent.mixed      | individual |      1,022,356 |     1,368,114 |       1,109,320 |            154.61 |        97.82 |      1.505 |
| concurrent.mixed      | batch      |      1,261,786 |     1,723,528 |       1,576,007 |             56.87 |        97.82 |      1.505 |
| causal.characters     | individual |      1,404,901 |     1,971,518 |       1,216,808 |             88.96 |        63.81 |      1.842 |
| causal.characters     | batch      |      1,584,731 |     2,376,591 |       2,093,753 |             23.18 |        63.81 |      1.842 |
| causal.words          | individual |      1,365,648 |     1,622,974 |       1,370,267 |            135.13 |       156.41 |      1.989 |
| causal.words          | batch      |      1,393,421 |     2,226,253 |       1,884,880 |             60.68 |       156.41 |      1.989 |
| causal.mixed          | individual |        919,020 |     1,348,109 |       1,098,410 |            161.05 |       103.75 |      1.509 |
| causal.mixed          | batch      |      1,026,530 |     1,646,122 |       1,505,803 |             57.34 |       103.75 |      1.509 |

Measured on Node 24.24.0, V8 13.6.233.17-node.66, linux x64, AMD EPYC 9V74 80-Core Processor. Both modes group each author's binary Gossip into one MessagePack message. Batch Footage is uncompressed. Receive includes MessagePack decoding; apply excludes it. Document size follows complete acknowledgement exchange. Memory estimates use one receiver recreated from that compact checkpoint in a fresh runtime, excluding the author runtime. Preparation, verification, destruction and explicit JS process garbage collection are outside timings.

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

2026-12-30T02:53:52.964Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/52665409490)

3 runs; median throughput in ops/s. One attachment value per range, not per Frame.

| Frames | Operation            |  disabled |   enabled | single.range |    ranges |
| -----: | -------------------- | --------: | --------: | -----------: | --------: |
|    100 | insert               | 1,391,475 | 1,333,014 |    1,333,604 | 1,229,642 |
|    100 | replace              |   672,192 |   446,593 |      546,637 |   531,718 |
|    100 | remove               | 1,153,931 |   843,583 |      740,577 |   809,937 |
|    100 | apply                | 1,050,098 |   630,399 |      695,506 |   623,737 |
|    100 | sequence             | 1,926,980 | 1,132,349 |    1,023,385 |   606,595 |
|    100 | create               | 1,199,849 |   519,975 |      402,994 |   374,832 |
|    100 | create.empty         | 2,799,343 |   866,495 |      881,961 |   841,443 |
|    100 | attachments          | 6,061,754 | 3,439,810 |    2,661,963 | 2,104,930 |
|    100 | value.attached       | 5,756,714 | 3,534,295 |    3,810,054 | 3,112,677 |
|    100 | values.attached      | 1,898,406 | 2,024,605 |    1,358,206 | 1,195,710 |
|    100 | values.attached.text | 3,457,402 | 2,098,700 |    2,136,883 | 1,461,718 |
|   6000 | insert               | 1,463,270 | 1,393,195 |    1,237,362 |   587,520 |
|   6000 | replace              |   677,091 |   516,495 |      511,035 |   385,304 |
|   6000 | remove               |   925,833 |   827,670 |      824,467 |   579,948 |
|   6000 | apply                | 1,115,849 |   683,757 |      603,170 |   310,594 |
|   6000 | sequence             | 1,652,759 | 1,149,764 |    1,137,873 |    70,160 |
|   6000 | create               | 1,234,431 |   559,219 |      466,562 |    70,108 |
|   6000 | create.empty         | 2,774,356 |   758,092 |      729,793 |   665,756 |
|   6000 | attachments          | 6,334,115 | 4,075,591 |    2,243,079 |   237,788 |
|   6000 | value.attached       | 4,017,835 | 2,585,441 |    2,993,586 | 3,211,688 |
|   6000 | values.attached      |   181,064 |   186,121 |      144,616 |    70,776 |
|   6000 | values.attached.text | 2,956,876 | 2,052,578 |    2,309,348 |   113,249 |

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

Measured on Node 24.24.0, V8 13.6.233.17-node.66, linux x64, AMD EPYC 9V74 80-Core Processor. Payloads, transport encoding and explicit JS process garbage collection are outside API timings. Memory estimates cover one instance’s native allocation and JS binding slots, excluding application-owned attachment payloads.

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

2026-12-30T02:49:16.684Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/52665409490)

The latest verification passed 1136 Vitest tests and 171 compatibility checks.
The configured 100% coverage threshold is met (100% statements, 100% branches, 100% functions, 100% lines).
See the [test suites](test/README.md) and
[automated test report](https://sovereignbase.dev/sequencer/tests/).

### Works everywhere where JavaScript and Wasm works

2026-12-30T02:49:16.696Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/52665409490)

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
