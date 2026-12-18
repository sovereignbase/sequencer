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
- [Gossip and snapshots](#gossip-and-snapshots) · [Group](#group) · [Attachments](#attachments)
- [Validation](#validation) · [Errors](#errors) · [Tests](#tests) · [Credits](#credits) · [License](#license)

## Dict mode

An unordered dictionary. Writing a key replaces its observed value; concurrent
writes use the same deterministic ordering as Tuple values. Numeric and string
keys are distinct.

<a id="dict-usage"></a>

### Usage

```ts
import { Projection } from '@sovereignbase/sequencer'

const dict = new Projection<'dict', string>({ mode: 'dict', actorID: 1 })
dict.insert('Ada', 'name')
dict.replace('Lovelace', 'name')
console.log(dict.frame({ at: 'name' })) // 'Lovelace'
console.log(dict.attachments()) // ['name']
console.log(dict.footage()) // ['Lovelace']
console.log(dict.footage(undefined, undefined, true)) // [['name', 'Lovelace']]
dict.remove('name')
dict.destroy()
```

Separate key and value reads do not promise matching order. Request entries when
the association matters. `remove()` clears all keys.

<a id="dict-benchmarks"></a>

### Benchmarks

<!-- BEGIN GENERATED:dict:benchmarks -->

2026-12-18T17:58:08.620Z · local run

3 runs; median results.

#### Lifecycle checkpoints

| Indices / keys | Edits | Create ops/s | Sequence ops/s | Footage ops/s | Estimated KiB | Snapshot KiB | gzip KiB | Mean update KiB |
| -------------: | ----: | -----------: | -------------: | ------------: | ------------: | -----------: | -------: | --------------: |
|              8 |     0 |       10,695 |        156,250 |       270,270 |          3.30 |         0.08 |     0.09 |            0.00 |
|              8 |   100 |        8,354 |         18,215 |       204,082 |          3.23 |         0.08 |     0.10 |            0.05 |
|              8 |  1000 |       10,246 |         12,771 |       172,414 |          3.23 |         0.09 |     0.12 |            0.05 |
|              8 | 10000 |        6,640 |            785 |       142,857 |          3.23 |         0.09 |     0.12 |            0.05 |
|           1000 |     0 |        2,834 |          5,097 |        10,977 |        106.70 |         8.93 |     4.39 |            0.00 |
|           1000 |   100 |        2,932 |          4,342 |        13,812 |        106.68 |         8.97 |     4.47 |            0.05 |
|           1000 |  1000 |        2,765 |          4,596 |        21,142 |        106.97 |         9.32 |     4.81 |            0.05 |
|           1000 | 10000 |        2,275 |          1,007 |        15,625 |        107.66 |        10.26 |     6.17 |            0.05 |
|           6000 |     0 |          593 |            749 |         1,917 |        606.19 |        57.76 |    27.88 |            0.00 |
|           6000 |   100 |          603 |          1,314 |         4,297 |        606.16 |        57.79 |    28.02 |            0.05 |
|           6000 |  1000 |          592 |          1,127 |         4,029 |        606.46 |        58.10 |    28.66 |            0.05 |
|           6000 | 10000 |          592 |            641 |         2,382 |        609.16 |        60.85 |    30.82 |            0.05 |

#### Independent throughput

| Indices / keys | Operation       |     ops/s |
| -------------: | --------------- | --------: |
|              8 | create.sequence |   102,123 |
|              8 | apply.replace   |   298,900 |
|              8 | sequence        |   641,790 |
|              8 | footage         | 1,489,644 |
|              8 | frame.random    | 8,686,331 |
|              8 | replace.random  |   598,253 |
|           1000 | create.sequence |     4,501 |
|           1000 | apply.replace   |   210,485 |
|           1000 | sequence        |    11,312 |
|           1000 | footage         |    28,470 |
|           1000 | frame.random    | 6,560,639 |
|           1000 | replace.random  |   561,954 |
|           6000 | create.sequence |       706 |
|           6000 | apply.replace   |   206,188 |
|           6000 | sequence        |     1,917 |
|           6000 | footage         |     4,627 |
|           6000 | frame.random    | 4,023,259 |
|           6000 | replace.random  |   489,882 |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. Lifecycle checkpoints compact, destroy and recreate both peers. Memory estimates cover one instance's native allocation and JS containers; application payload contents and the separate peer runtime are excluded. Peer authoring, synchronization, encoding and explicit JS process garbage collection are outside API timings.

[Full dict results](benchmark/.results/dict.md).

<!-- END GENERATED:dict:benchmarks -->

## List mode

An ordered list of application values. Indices shift with insertions and removals;
all ranges are half-open.

<a id="list-usage"></a>

### Usage

```ts
const list = new Projection<'list', string>({ mode: 'list', actorID: 1 })
list.insert(['Hello', 'World'], 0)
list.replace(['Dude'], 1, 2)
console.log(list.frame()) // 'Hello'
console.log(list.footage()) // ['Hello', 'Dude']
list.remove(0, 1)
console.log(list.length) // 1
list.destroy()
```

<a id="list-benchmarks"></a>

### Benchmarks

<!-- BEGIN GENERATED:projection:benchmarks -->

2026-12-18T17:52:50.137Z · local run

#### Moderate bundle size

| Format   | Raw (KiB) | Minified (KiB) | Minified + gzip (KiB) |
| -------- | --------: | -------------: | --------------------: |
| ESM      |    219.69 |         168.22 |                 59.47 |
| CommonJS |    220.05 |         172.18 |                 59.86 |

Both bundles include WASM. Terser uses three compression passes; gzip uses level 9.

#### Average throughput during editing to checkpoint

Arithmetic means of 3 runs, in ops/s, from each phase's start to checkpoint.
Strips contain 1–100 Frames (visible entries). Headers show Strip counts and mean Frame counts.

**↑ Scale up (0 → 25,000 Strips)**

| Method / case  | 1,000 Strips<br>50,871 Frames | 5,000 Strips<br>252,214 Frames | 10,000 Strips<br>504,871 Frames | 15,000 Strips<br>758,280 Frames | 20,000 Strips<br>1,010,749 Frames | 25,000 Strips<br>1,264,003 Frames |
| -------------- | ----------------------------: | -----------------------------: | ------------------------------: | ------------------------------: | --------------------------------: | --------------------------------: |
| apply.random   |                       185,504 |                        182,531 |                         182,623 |                         188,543 |                           183,752 |                           184,240 |
| insert.head    |                       452,921 |                        377,789 |                         437,024 |                         477,859 |                           498,214 |                           512,755 |
| insert.random  |                       344,830 |                        306,097 |                         311,986 |                         335,229 |                           335,375 |                           340,111 |
| insert.tail    |                       470,195 |                        402,377 |                         479,838 |                         510,462 |                           534,880 |                           544,227 |
| remove.head    |                             — |                              — |                               — |                               — |                                 — |                                 — |
| remove.random  |                       338,094 |                        296,738 |                         294,825 |                         310,761 |                           309,645 |                           314,026 |
| remove.tail    |                             — |                              — |                               — |                               — |                                 — |                                 — |
| replace.head   |                       272,587 |                        284,408 |                         287,903 |                         294,610 |                           293,550 |                           297,463 |
| replace.random |                       260,032 |                        237,479 |                         248,280 |                         252,469 |                           251,734 |                           253,535 |
| replace.tail   |                       281,315 |                        290,151 |                         313,206 |                         321,059 |                           326,007 |                           331,702 |
| frame.head     |                     1,793,178 |                      1,491,061 |                       1,939,934 |                       2,251,096 |                         2,472,197 |                         2,649,966 |
| frame.random   |                     1,242,502 |                        820,921 |                         795,851 |                         801,450 |                           786,929 |                           792,008 |
| frame.tail     |                     4,451,566 |                      3,302,363 |                       4,117,178 |                       4,657,911 |                         4,993,580 |                         5,286,127 |

**↓ Scale down (25,000 → 0 Strips)**

| Method / case  | 20,000 Strips<br>1,012,742 Frames | 15,000 Strips<br>755,860 Frames | 10,000 Strips<br>504,103 Frames | 5,000 Strips<br>251,203 Frames | 1,000 Strips<br>51,057 Frames | 0 Strips<br>0 Frames |
| -------------- | --------------------------------: | ------------------------------: | ------------------------------: | -----------------------------: | ----------------------------: | -------------------: |
| apply.random   |                           186,576 |                         190,778 |                         189,280 |                        191,682 |                       194,667 |              195,078 |
| insert.head    |                                 — |                               — |                               — |                              — |                             — |                    — |
| insert.random  |                           351,135 |                         359,151 |                         357,760 |                        365,494 |                       372,649 |              375,447 |
| insert.tail    |                                 — |                               — |                               — |                              — |                             — |                    — |
| remove.head    |                           487,238 |                         486,687 |                         471,911 |                        479,524 |                       487,353 |              487,091 |
| remove.random  |                           349,016 |                         351,423 |                         349,826 |                        352,259 |                       359,968 |              362,585 |
| remove.tail    |                           430,072 |                         456,598 |                         472,940 |                        486,213 |                       495,098 |              495,266 |
| replace.head   |                           329,786 |                         264,292 |                         270,378 |                        275,795 |                       279,550 |              280,336 |
| replace.random |                           246,117 |                         247,417 |                         256,624 |                        241,493 |                       249,609 |              252,275 |
| replace.tail   |                           297,959 |                         235,286 |                         164,022 |                        173,749 |                       179,776 |              182,908 |
| frame.head     |                         2,450,863 |                       2,449,934 |                       2,441,761 |                      2,445,354 |                     2,465,755 |            2,473,444 |
| frame.random   |                           847,297 |                         847,969 |                         859,174 |                        859,190 |                       878,588 |              894,129 |
| frame.tail     |                         4,231,155 |                       4,175,086 |                       4,134,987 |                      4,101,933 |                     4,103,950 |            4,132,094 |

#### API throughput at checkpoint

Checkpoint calls, in ops/s, averaged across runs.

**↑ Scale up (0 → 25,000 Strips)**

| Method                                             | 1,000 Strips<br>50,871 Frames | 5,000 Strips<br>252,214 Frames | 10,000 Strips<br>504,871 Frames | 15,000 Strips<br>758,280 Frames | 20,000 Strips<br>1,010,749 Frames | 25,000 Strips<br>1,264,003 Frames |
| -------------------------------------------------- | ----------------------------: | -----------------------------: | ------------------------------: | ------------------------------: | --------------------------------: | --------------------------------: |
| new Projection({ mode, actorID, trustedSequence }) |                         3,516 |                            984 |                             548 |                             392 |                               274 |                               217 |
| sequence()                                         |                           944 |                            171 |                             113 |                              84 |                                57 |                                51 |
| footage()                                          |                         1,203 |                            239 |                             125 |                             138 |                               117 |                                95 |

**↓ Scale down (25,000 → 0 Strips)**

| Method                                             | 20,000 Strips<br>1,012,742 Frames | 15,000 Strips<br>755,860 Frames | 10,000 Strips<br>504,103 Frames | 5,000 Strips<br>251,203 Frames | 1,000 Strips<br>51,057 Frames | 0 Strips<br>0 Frames |
| -------------------------------------------------- | --------------------------------: | ------------------------------: | ------------------------------: | -----------------------------: | ----------------------------: | -------------------: |
| new Projection({ mode, actorID, trustedSequence }) |                               267 |                             344 |                             528 |                          1,074 |                         3,608 |                9,871 |
| sequence()                                         |                                62 |                              86 |                             114 |                            164 |                           243 |                6,592 |
| footage()                                          |                               131 |                             144 |                             201 |                            366 |                         1,661 |               97,704 |

#### Sequence disk size at checkpoint

Complete exported Sequences, including Footage and acknowledgements. Sizes are in KiB.

**↑ Scale up (0 → 25,000 Strips)**

| Encoding           | 1,000 Strips<br>50,871 Frames | 5,000 Strips<br>252,214 Frames | 10,000 Strips<br>504,871 Frames | 15,000 Strips<br>758,280 Frames | 20,000 Strips<br>1,010,749 Frames | 25,000 Strips<br>1,264,003 Frames |
| ------------------ | ----------------------------: | -----------------------------: | ------------------------------: | ------------------------------: | --------------------------------: | --------------------------------: |
| JSON               |                        314.85 |                       1,837.50 |                        3,718.26 |                        5,636.56 |                          8,088.07 |                         10,520.60 |
| JSON + gzip        |                         27.68 |                         141.26 |                          289.99 |                          447.97 |                            614.61 |                            779.17 |
| MessagePack        |                        155.70 |                         772.07 |                        1,547.61 |                        3,394.82 |                          4,904.89 |                          6,265.30 |
| MessagePack + gzip |                          9.34 |                          45.72 |                           92.30 |                          150.57 |                            198.14 |                            251.26 |

**↓ Scale down (25,000 → 0 Strips)**

| Encoding           | 20,000 Strips<br>1,012,742 Frames | 15,000 Strips<br>755,860 Frames | 10,000 Strips<br>504,103 Frames | 5,000 Strips<br>251,203 Frames | 1,000 Strips<br>51,057 Frames | 0 Strips<br>0 Frames |
| ------------------ | --------------------------------: | ------------------------------: | ------------------------------: | -----------------------------: | ----------------------------: | -------------------: |
| JSON               |                          8,619.85 |                        6,460.82 |                        4,293.29 |                       2,121.97 |                        420.30 |                 0.07 |
| JSON + gzip        |                            669.68 |                          500.77 |                          328.48 |                         158.08 |                         29.73 |                 0.08 |
| MessagePack        |                          5,055.47 |                        3,789.98 |                        2,533.10 |                       1,263.31 |                        256.40 |                 0.03 |
| MessagePack + gzip |                            214.19 |                          160.84 |                          106.51 |                          51.40 |                         10.40 |                 0.05 |

#### Memory usage at checkpoint

One instance after checkpoint compaction and recreation: live native allocations and JS array slots, including Footage arrays. Referenced application data and unused WASM capacity are excluded.

**↑ Scale up (0 → 25,000 Strips)**

| Measurement            | 1,000 Strips<br>50,871 Frames | 5,000 Strips<br>252,214 Frames | 10,000 Strips<br>504,871 Frames | 15,000 Strips<br>758,280 Frames | 20,000 Strips<br>1,010,749 Frames | 25,000 Strips<br>1,264,003 Frames |
| ---------------------- | ----------------------------: | -----------------------------: | ------------------------------: | ------------------------------: | --------------------------------: | --------------------------------: |
| Estimated memory (MiB) |                          0.58 |                           2.96 |                            5.92 |                            8.73 |                             11.86 |                             14.85 |

**↓ Scale down (25,000 → 0 Strips)**

| Measurement            | 20,000 Strips<br>1,012,742 Frames | 15,000 Strips<br>755,860 Frames | 10,000 Strips<br>504,103 Frames | 5,000 Strips<br>251,203 Frames | 1,000 Strips<br>51,057 Frames | 0 Strips<br>0 Frames |
| ---------------------- | --------------------------------: | ------------------------------: | ------------------------------: | -----------------------------: | ----------------------------: | -------------------: |
| Estimated memory (MiB) |                             11.91 |                            8.93 |                            6.18 |                           3.32 |                          1.12 |                 0.56 |

Measured on Node 24.16.0, V8 13.6.233.17-node.49,
win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz.
Peer synchronization, encoding and explicit JS process garbage collection are outside API timings.
[Full lifecycle results](benchmark/.results/lifecycle.md) · [Throughput results](benchmark/.results/throughput.md).

<!-- END GENERATED:projection:benchmarks -->

## Text mode

Text stays in strings. Indices and lengths count UTF-16 code units.

<a id="text-usage"></a>

### Usage

```ts
const text = new Projection({ mode: 'text', actorID: 1 })
text.insert('Hello', 0)
text.replace('h', 0, 1)
console.log(text.frame()) // 'h'
console.log(text.footage(0, 4)) // 'hell'
const snapshot = text.sequence()
const restored = new Projection({
  mode: 'text',
  actorID: 2,
  trustedSequence: snapshot,
})
console.log(restored.footage()) // 'hello'
text.destroy()
restored.destroy()
```

<a id="text-benchmarks"></a>

### Benchmarks

<!-- BEGIN GENERATED:text:lifecycle -->

2026-12-18T17:56:18.310Z · local run

#### Moderate bundle size

| Format   | Raw (KiB) | Minified (KiB) | Minified + gzip (KiB) |
| -------- | --------: | -------------: | --------------------: |
| ESM      |    219.69 |         168.22 |                 59.47 |
| CommonJS |    220.05 |         172.18 |                 59.86 |

Both bundles include WASM. Terser uses three compression passes; gzip uses level 9.

#### Average throughput during editing to checkpoint

Arithmetic means of 3 runs, in ops/s, from each phase's start to checkpoint.
Strips contain 1–100 Frames (visible entries). Headers show Strip counts and mean Frame counts.

**↑ Scale up (0 → 25,000 Strips)**

| Method / case  | 1,000 Strips<br>50,871 Frames | 5,000 Strips<br>252,214 Frames | 10,000 Strips<br>504,871 Frames | 15,000 Strips<br>758,280 Frames | 20,000 Strips<br>1,010,749 Frames | 25,000 Strips<br>1,264,003 Frames |
| -------------- | ----------------------------: | -----------------------------: | ------------------------------: | ------------------------------: | --------------------------------: | --------------------------------: |
| apply.random   |                       182,211 |                        170,178 |                         175,497 |                         177,120 |                           175,883 |                           175,772 |
| insert.head    |                       379,758 |                        377,037 |                         391,348 |                         432,743 |                           453,605 |                           469,968 |
| insert.random  |                       344,342 |                        315,439 |                         329,949 |                         330,845 |                           332,608 |                           338,440 |
| insert.tail    |                       445,853 |                        454,620 |                         508,678 |                         520,794 |                           537,941 |                           541,836 |
| remove.head    |                             — |                              — |                               — |                               — |                                 — |                                 — |
| remove.random  |                       324,024 |                        287,283 |                         291,234 |                         308,759 |                           319,478 |                           324,505 |
| remove.tail    |                             — |                              — |                               — |                               — |                                 — |                                 — |
| replace.head   |                       251,808 |                        267,104 |                         292,890 |                         302,131 |                           309,568 |                           308,482 |
| replace.random |                       266,137 |                        219,656 |                         232,212 |                         238,223 |                           239,971 |                           244,629 |
| replace.tail   |                       265,756 |                        280,182 |                         311,763 |                         324,365 |                           327,828 |                           327,018 |
| frame.head     |                       623,605 |                        523,541 |                         583,525 |                         614,436 |                           629,933 |                           637,537 |
| frame.random   |                       708,261 |                        515,691 |                         540,287 |                         556,464 |                           571,321 |                           582,997 |
| frame.tail     |                     1,252,551 |                      1,116,481 |                       1,202,837 |                       1,247,732 |                         1,281,676 |                         1,302,604 |

**↓ Scale down (25,000 → 0 Strips)**

| Method / case  | 20,000 Strips<br>1,012,742 Frames | 15,000 Strips<br>755,860 Frames | 10,000 Strips<br>504,103 Frames | 5,000 Strips<br>251,203 Frames | 1,000 Strips<br>51,057 Frames | 0 Strips<br>0 Frames |
| -------------- | --------------------------------: | ------------------------------: | ------------------------------: | -----------------------------: | ----------------------------: | -------------------: |
| apply.random   |                           175,350 |                         181,327 |                         184,425 |                        184,700 |                       186,296 |              186,737 |
| insert.head    |                                 — |                               — |                               — |                              — |                             — |                    — |
| insert.random  |                           314,144 |                         326,518 |                         335,044 |                        333,510 |                       342,625 |              345,370 |
| insert.tail    |                                 — |                               — |                               — |                              — |                             — |                    — |
| remove.head    |                           441,527 |                         455,274 |                         450,565 |                        435,888 |                       447,141 |              448,093 |
| remove.random  |                           326,825 |                         339,178 |                         346,861 |                        350,077 |                       358,591 |              361,107 |
| remove.tail    |                           483,412 |                         457,469 |                         475,293 |                        483,327 |                       489,103 |              489,232 |
| replace.head   |                           270,595 |                         280,553 |                         289,744 |                        285,517 |                       285,975 |              286,384 |
| replace.random |                           206,132 |                         217,201 |                         231,324 |                        238,029 |                       242,383 |              244,784 |
| replace.tail   |                           223,686 |                         183,619 |                         182,951 |                        196,092 |                       196,019 |              198,866 |
| frame.head     |                           751,447 |                         756,860 |                         768,123 |                        772,649 |                       777,371 |              779,636 |
| frame.random   |                           609,661 |                         631,943 |                         638,432 |                        636,657 |                       643,690 |              649,996 |
| frame.tail     |                         1,140,800 |                       1,178,404 |                       1,210,030 |                      1,223,078 |                     1,234,293 |            1,240,383 |

#### API throughput at checkpoint

Checkpoint calls, in ops/s, averaged across runs.

**↑ Scale up (0 → 25,000 Strips)**

| Method                                             | 1,000 Strips<br>50,871 Frames | 5,000 Strips<br>252,214 Frames | 10,000 Strips<br>504,871 Frames | 15,000 Strips<br>758,280 Frames | 20,000 Strips<br>1,010,749 Frames | 25,000 Strips<br>1,264,003 Frames |
| -------------------------------------------------- | ----------------------------: | -----------------------------: | ------------------------------: | ------------------------------: | --------------------------------: | --------------------------------: |
| new Projection({ mode, actorID, trustedSequence }) |                         3,396 |                            950 |                             555 |                             394 |                               268 |                               231 |
| sequence()                                         |                         1,328 |                            263 |                             179 |                             158 |                               125 |                               106 |
| footage()                                          |                         4,141 |                            895 |                             587 |                             519 |                               358 |                               334 |

**↓ Scale down (25,000 → 0 Strips)**

| Method                                             | 20,000 Strips<br>1,012,742 Frames | 15,000 Strips<br>755,860 Frames | 10,000 Strips<br>504,103 Frames | 5,000 Strips<br>251,203 Frames | 1,000 Strips<br>51,057 Frames | 0 Strips<br>0 Frames |
| -------------------------------------------------- | --------------------------------: | ------------------------------: | ------------------------------: | -----------------------------: | ----------------------------: | -------------------: |
| new Projection({ mode, actorID, trustedSequence }) |                               258 |                             329 |                             542 |                          1,076 |                         4,339 |               12,910 |
| sequence()                                         |                                98 |                              97 |                             161 |                            180 |                           288 |               12,803 |
| footage()                                          |                               375 |                             407 |                             615 |                          1,034 |                         3,175 |              122,657 |

#### Sequence disk size at checkpoint

Complete exported Sequences, including Footage and acknowledgements. Sizes are in KiB.

**↑ Scale up (0 → 25,000 Strips)**

| Encoding           | 1,000 Strips<br>50,871 Frames | 5,000 Strips<br>252,214 Frames | 10,000 Strips<br>504,871 Frames | 15,000 Strips<br>758,280 Frames | 20,000 Strips<br>1,010,749 Frames | 25,000 Strips<br>1,264,003 Frames |
| ------------------ | ----------------------------: | -----------------------------: | ------------------------------: | ------------------------------: | --------------------------------: | --------------------------------: |
| JSON               |                        214.90 |                       1,101.61 |                        2,407.98 |                        3,446.96 |                          4,813.03 |                          5,889.61 |
| JSON + gzip        |                         26.93 |                         135.87 |                          282.77 |                          434.61 |                            592.99 |                            747.40 |
| MessagePack        |                        155.08 |                         772.07 |                        1,547.48 |                        2,307.76 |                          3,096.80 |                          3,845.26 |
| MessagePack + gzip |                          9.67 |                          46.67 |                           93.80 |                          143.54 |                            191.06 |                            240.32 |

**↓ Scale down (25,000 → 0 Strips)**

| Encoding           | 20,000 Strips<br>1,012,742 Frames | 15,000 Strips<br>755,860 Frames | 10,000 Strips<br>504,103 Frames | 5,000 Strips<br>251,203 Frames | 1,000 Strips<br>51,057 Frames | 0 Strips<br>0 Frames |
| ------------------ | --------------------------------: | ------------------------------: | ------------------------------: | -----------------------------: | ----------------------------: | -------------------: |
| JSON               |                          4,824.97 |                        3,598.14 |                        2,342.11 |                       1,155.23 |                        220.79 |                 0.07 |
| JSON + gzip        |                            644.49 |                          483.24 |                          314.73 |                         153.52 |                         28.63 |                 0.08 |
| MessagePack        |                          3,108.74 |                        2,302.58 |                        1,547.91 |                         754.20 |                        156.61 |                 0.03 |
| MessagePack + gzip |                            206.38 |                          154.92 |                          102.62 |                          50.63 |                         10.39 |                 0.05 |

#### Memory usage at checkpoint

One instance after checkpoint compaction and recreation: live native allocations and JS array slots, including Footage arrays. Referenced application data and unused WASM capacity are excluded.

**↑ Scale up (0 → 25,000 Strips)**

| Measurement            | 1,000 Strips<br>50,871 Frames | 5,000 Strips<br>252,214 Frames | 10,000 Strips<br>504,871 Frames | 15,000 Strips<br>758,280 Frames | 20,000 Strips<br>1,010,749 Frames | 25,000 Strips<br>1,264,003 Frames |
| ---------------------- | ----------------------------: | -----------------------------: | ------------------------------: | ------------------------------: | --------------------------------: | --------------------------------: |
| Estimated memory (MiB) |                          0.29 |                           1.52 |                            3.03 |                            4.39 |                              6.08 |                              7.62 |

**↓ Scale down (25,000 → 0 Strips)**

| Measurement            | 20,000 Strips<br>1,012,742 Frames | 15,000 Strips<br>755,860 Frames | 10,000 Strips<br>504,103 Frames | 5,000 Strips<br>251,203 Frames | 1,000 Strips<br>51,057 Frames | 0 Strips<br>0 Frames |
| ---------------------- | --------------------------------: | ------------------------------: | ------------------------------: | -----------------------------: | ----------------------------: | -------------------: |
| Estimated memory (MiB) |                              6.12 |                            4.61 |                            3.29 |                           1.88 |                          0.83 |                 0.56 |

Measured on Node 24.16.0, V8 13.6.233.17-node.49,
win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz.
Peer synchronization, encoding and explicit JS process garbage collection are outside API timings.
[Full lifecycle results](benchmark/.results/text-lifecycle.md) · [Throughput results](benchmark/.results/text-throughput.md).

<!-- END GENERATED:text:lifecycle -->

#### Large strings

<!-- BEGIN GENERATED:text:benchmarks -->

2026-12-18T17:58:31.895Z · local run

3 runs; median throughput in ops/s. Sizes are UTF-16 code units.

| Operation        | 1,024 list | 1,024 text | 65,536 list | 65,536 text | 1,048,576 list | 1,048,576 text |
| ---------------- | ---------: | ---------: | ----------: | ----------: | -------------: | -------------: |
| insert           |    329,357 |    298,853 |     202,070 |     346,394 |         37,789 |        344,429 |
| insert.append    |     16,678 |     41,869 |         427 |      60,477 |             46 |         47,896 |
| replace          |    226,534 |    235,634 |     180,585 |     223,263 |         54,353 |        271,471 |
| remove           |    257,983 |    327,506 |     240,178 |     323,077 |         53,659 |        310,751 |
| remove.middle    |    148,691 |    305,051 |       6,102 |     298,422 |            432 |        299,412 |
| replace.middle   |    132,674 |    236,778 |       5,570 |     274,465 |            385 |        271,182 |
| apply            |    294,096 |    270,666 |     209,984 |     273,019 |         29,623 |        299,710 |
| concurrent.apply |     94,593 |    102,429 |      97,699 |     105,277 |         20,687 |        115,798 |
| merge            |    219,419 |    220,657 |     186,435 |     265,590 |         29,912 |        164,008 |
| create           |    122,853 |    136,872 |     108,460 |     143,927 |         16,512 |        125,025 |
| frame.random     |  9,392,409 |  9,108,358 |   9,576,176 |   9,624,555 |     13,102,745 |     10,288,226 |
| footage.range    |  7,737,472 | 10,872,743 |   8,297,219 |  10,738,589 |      7,265,310 |      7,784,344 |
| footage          |    741,114 |  9,808,209 |       4,257 |   9,974,658 |            335 |      8,877,210 |
| sequence         |    433,835 |  1,416,716 |       4,132 |   1,775,930 |            352 |      1,540,645 |
| sequence.edited  |    229,794 |  1,292,099 |       1,940 |   1,054,564 |            119 |      1,054,189 |
| sequence.masked  |    212,376 |    125,904 |     228,359 |     136,688 |        166,675 |        137,622 |

Each mode exports its native Footage representation.

#### Memory and encoded size

| UTF-16 code units | Representation | Estimated MiB | Snapshot MessagePack KiB | Snapshot gzip KiB | Gossip MessagePack KiB | Gossip gzip KiB |
| ----------------: | -------------- | ------------: | -----------------------: | ----------------: | ---------------------: | --------------: |
|              1024 | list           |          0.01 |                     2.04 |              0.08 |                   2.04 |            0.07 |
|              1024 | text           |          0.00 |                     1.04 |              0.07 |                   1.04 |            0.06 |
|             65536 | list           |          0.50 |                   128.04 |              0.22 |                 128.04 |            0.22 |
|             65536 | text           |          0.13 |                    64.04 |              0.16 |                  64.04 |            0.15 |
|           1048576 | list           |          8.00 |                  2048.04 |              2.08 |                2048.04 |            2.08 |
|           1048576 | text           |          2.00 |                  1024.04 |              1.09 |                1024.04 |            1.08 |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. Payload preparation, peer authoring, encoding and explicit JS process garbage collection are outside API timings. insert.append inserts 16 chunks; concurrent.apply applies four concurrent messages.

[Full text results](benchmark/.results/text.md).

<!-- END GENERATED:text:benchmarks -->

## Tuple mode

Each index retains its position after removals. Empty slots read as `undefined`.
Omit `maxLength` to allow the index extent to grow.

<a id="tuple-usage"></a>

### Usage

```ts
const tuple = new Projection<'tuple', string>({
  mode: 'tuple',
  actorID: 1,
  maxLength: 4,
})
tuple.insert(['hello'], 2)
tuple.replace(['world'], 2, 3)
tuple.remove(2, 3)
console.log(tuple.footage()) // [undefined, undefined, undefined, undefined]
tuple.destroy()
```

<a id="tuple-benchmarks"></a>

### Benchmarks

<!-- BEGIN GENERATED:tuple:benchmarks -->

2026-12-18T17:57:21.168Z · local run

Arithmetic means of 3 runs. A List versus a static tuple with maxLength. Both contain the same values; replacements preserve the field count.

#### Throughput (ops/s)

| Indices | Method / case   |       List | Static tuple | Tuple / List |
| ------: | --------------- | ---------: | -----------: | -----------: |
|       2 | create.sequence |    160,774 |      152,599 |        0.95× |
|       2 | group.insert    |    594,580 |      534,792 |        0.90× |
|       2 | replace.random  |    385,756 |      336,208 |        0.87× |
|       2 | apply.replace   |    205,312 |      260,544 |        1.27× |
|       2 | frame.random    | 16,204,150 |   17,047,910 |        1.05× |
|       4 | create.sequence |    146,060 |      162,896 |        1.12× |
|       4 | group.insert    |    806,834 |      644,207 |        0.80× |
|       4 | replace.random  |    394,756 |      402,255 |        1.02× |
|       4 | apply.replace   |    245,304 |      233,782 |        0.95× |
|       4 | frame.random    | 12,468,413 |   18,068,772 |        1.45× |
|       8 | create.sequence |    140,221 |      141,461 |        1.01× |
|       8 | group.insert    |    838,826 |      463,995 |        0.55× |
|       8 | replace.random  |    312,350 |      326,200 |        1.04× |
|       8 | apply.replace   |    168,503 |      247,692 |        1.47× |
|       8 | frame.random    |  8,821,528 |   18,024,609 |        2.04× |
|     100 | create.sequence |     50,818 |       60,033 |        1.18× |
|     100 | group.insert    |    916,945 |       92,821 |        0.10× |
|     100 | replace.random  |    414,520 |      483,524 |        1.17× |
|     100 | apply.replace   |    235,528 |      285,630 |        1.21× |
|     100 | frame.random    |  5,948,846 |   18,507,518 |        3.11× |

#### Memory and encoded size

| Indices | Mode         | Estimated allocated memory (KiB) | MessagePack (KiB) | MessagePack + gzip (KiB) |
| ------: | ------------ | -------------------------------: | ----------------: | -----------------------: |
|       2 | List         |                             0.60 |              0.04 |                     0.06 |
|       2 | Static tuple |                             0.64 |              0.04 |                     0.06 |
|       4 | List         |                             1.26 |              0.05 |                     0.07 |
|       4 | Static tuple |                             0.82 |              0.05 |                     0.07 |
|       8 | List         |                             2.02 |              0.06 |                     0.08 |
|       8 | Static tuple |                             1.18 |              0.07 |                     0.09 |
|     100 | List         |                            19.38 |              0.44 |                     0.43 |
|     100 | Static tuple |                            10.01 |              0.43 |                     0.34 |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. Fixtures are hydrated compacted snapshots after one replacement per field. Each case warms up for ≥25 ms and measures ≥50 ms of API time; mutation bursts restart after 4,096 replacements. Grouped insertions use 512 fresh instances per burst, constructed outside timing. Peer authoring, encoding, result checks, destruction and explicit JS process garbage collection are outside API timings. Memory estimates include live native allocations, exercised runtime buffers and JS array slots, including Footage arrays, for one instance. Referenced payload contents, unused WASM capacity and JS object headers are excluded.

[Full tuple results](benchmark/.results/tuple.md).

<!-- END GENERATED:tuple:benchmarks -->

<!-- BEGIN GENERATED:tuple:lifecycle -->

2026-12-18T17:58:06.196Z · local run

3 runs; median results.

#### Lifecycle checkpoints

| Indices / keys | Edits | Create ops/s | Sequence ops/s | Footage ops/s | Estimated KiB | Snapshot KiB | gzip KiB | Mean update KiB |
| -------------: | ----: | -----------: | -------------: | ------------: | ------------: | -----------: | -------: | --------------: |
|              2 |     0 |        7,391 |        128,205 |       243,902 |          0.66 |         0.04 |     0.06 |            0.00 |
|              2 |   100 |        7,225 |         52,910 |       500,000 |          0.59 |         0.04 |     0.06 |            0.04 |
|              2 |  1000 |        6,485 |         10,030 |       555,556 |          0.59 |         0.04 |     0.07 |            0.04 |
|              2 | 10000 |        4,274 |          1,014 |       416,667 |          0.59 |         0.04 |     0.07 |            0.04 |
|              4 |     0 |        3,709 |        100,000 |       256,410 |          0.84 |         0.05 |     0.07 |            0.00 |
|              4 |   100 |        7,326 |         19,763 |       303,030 |          0.74 |         0.05 |     0.07 |            0.04 |
|              4 |  1000 |        5,952 |         10,101 |       384,615 |          0.74 |         0.06 |     0.08 |            0.04 |
|              4 | 10000 |        5,420 |          1,159 |       357,143 |          0.74 |         0.06 |     0.08 |            0.05 |
|              8 |     0 |        6,274 |         96,154 |       256,410 |          1.20 |         0.07 |     0.09 |            0.00 |
|              8 |   100 |        8,826 |         31,250 |       243,902 |          1.15 |         0.07 |     0.09 |            0.04 |
|              8 |  1000 |        8,532 |         10,661 |       166,667 |          1.15 |         0.08 |     0.11 |            0.04 |
|              8 | 10000 |        6,748 |          1,280 |       217,391 |          1.15 |         0.08 |     0.11 |            0.05 |
|            100 |     0 |        9,814 |         29,940 |        81,301 |         10.03 |         0.43 |     0.34 |            0.00 |
|            100 |   100 |        7,369 |         19,569 |        79,365 |         10.02 |         0.47 |     0.40 |            0.04 |
|            100 |  1000 |        6,258 |          8,446 |        90,909 |         10.08 |         0.64 |     0.52 |            0.04 |
|            100 | 10000 |        7,107 |          1,276 |       169,492 |         10.07 |         0.72 |     0.57 |            0.05 |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. Lifecycle checkpoints compact, destroy and recreate both peers. Memory estimates cover one instance's native allocation and JS containers; application payload contents and the separate peer runtime are excluded. Peer authoring, synchronization, encoding and explicit JS process garbage collection are outside API timings.

[Full tuple results](benchmark/.results/tuple-lifecycle.md).

<!-- END GENERATED:tuple:lifecycle -->

## Value mode

One application value without a single-element Footage wrapper. `undefined`
means empty, with length 0; any other value has length 1. Value uses the same
conflict and causality rules as Tuple.

<a id="value-usage"></a>

### Usage

```ts
const value = new Projection<'value', number[]>({ mode: 'value', actorID: 1 })
value.insert([10, 20])
console.log(value.frame()) // [10, 20]
console.log(value.footage()) // [10, 20]
value.replace([30])
value.remove()
console.log(value.length) // 0
value.destroy()
```

<a id="value-benchmarks"></a>

### Benchmarks

<!-- BEGIN GENERATED:value:benchmarks -->

2026-12-18T17:58:23.493Z · local run

3 runs; median results.

#### Lifecycle checkpoints

| Indices / keys | Edits | Create ops/s | Sequence ops/s | Footage ops/s | Estimated B | Snapshot KiB | gzip KiB | Mean update KiB |
| -------------: | ----: | -----------: | -------------: | ------------: | ----------: | -----------: | -------: | --------------: |
|              1 |     0 |        6,993 |        103,093 |        54,945 |      584.00 |         0.04 |     0.06 |            0.00 |
|              1 |   100 |       14,164 |         71,942 |     1,000,000 |      424.00 |         0.03 |     0.05 |            0.04 |
|              1 |  1000 |       10,163 |         11,377 |       232,558 |      424.00 |         0.03 |     0.05 |            0.05 |
|              1 | 10000 |        9,643 |          1,412 |       714,286 |      424.00 |         0.03 |     0.05 |            0.05 |

#### Independent throughput

| Indices / keys | Operation       |     ops/s |
| -------------: | --------------- | --------: |
|              1 | create.sequence |   207,526 |
|              1 | apply.replace   |   267,007 |
|              1 | sequence        |   664,353 |
|              1 | footage         | 1,253,078 |
|              1 | frame.random    | 9,343,344 |
|              1 | replace.random  |   390,235 |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. Lifecycle checkpoints compact, destroy and recreate both peers. Memory estimates cover one instance's native allocation and JS containers; application payload contents and the separate peer runtime are excluded. Peer authoring, synchronization, encoding and explicit JS process garbage collection are outside API timings.

[Full value results](benchmark/.results/value.md).

<!-- END GENERATED:value:benchmarks -->

## Gossip and snapshots

`gossip` events carry Insertions and Acknowledgements. Deliver them in both
directions, including acknowledgements. Replicas share the identifier in their
initial Sequence. Register all participating Actors before acknowledging removals;
fully acknowledged removals are discarded when exporting a Sequence.

```ts
const a = new Projection({ mode: 'text', actorID: 1 })
const b = new Projection({
  mode: 'text',
  actorID: 2,
  trustedSequence: a.sequence(),
})
a.merge(b.sequence())
a.addEventListener('gossip', ({ detail }) => b.apply(detail))
b.addEventListener('gossip', ({ detail }) => a.apply(detail))
a.insert('Hello', 0)
console.log(b.footage()) // 'Hello'
a.destroy()
b.destroy()
```

`sequence()` exports retained state; `merge(sequence)` validates and integrates
it. Cues are always `Uint8Array`; use a binary-aware serializer or structured
clone to preserve them. Footage remains application data in JavaScript.

<!-- BEGIN GENERATED:words:benchmarks -->

2026-12-18T18:01:42.271Z · local run

3 runs, 6,000 edits. Median results.

| Workload   | Mode  | Snapshot KiB | Snapshot gzip KiB | Mean update B | Encode ops/s | Load ops/s | Receive batches/s |
| ---------- | ----- | -----------: | ----------------: | ------------: | -----------: | ---------: | ----------------: |
| append     | dict  |        90.38 |             35.04 |         58.38 |        4,450 |        335 |                27 |
| append     | list  |        11.78 |              4.91 |         37.98 |        2,763 |      1,647 |                50 |
| append     | text  |         5.92 |              3.64 |         36.98 |       23,788 |     56,777 |                79 |
| append     | tuple |        29.18 |              5.37 |         38.30 |        3,292 |        710 |                76 |
| append     | value |        62.31 |             23.01 |         55.61 |        7,044 |        311 |                30 |
| prepend    | dict  |        62.31 |             23.01 |         58.61 |        4,633 |        313 |                29 |
| prepend    | list  |        11.78 |              4.91 |         37.99 |        2,806 |        595 |                45 |
| prepend    | text  |         5.92 |              3.65 |         36.99 |       28,913 |      1,538 |                80 |
| prepend    | tuple |        11.78 |              4.91 |         37.31 |        3,009 |        765 |                69 |
| prepend    | value |        62.31 |             23.00 |         55.61 |        5,098 |        345 |                25 |
| random     | dict  |        59.55 |             33.55 |         52.96 |        5,916 |        413 |                33 |
| random     | list  |        40.51 |             27.78 |         45.54 |        4,830 |        411 |                34 |
| random     | text  |        38.95 |             27.43 |         44.77 |       17,340 |        617 |                38 |
| random     | tuple |        46.84 |             27.46 |         45.29 |        6,390 |        430 |                39 |
| random     | value |        44.73 |             18.31 |         49.61 |        6,748 |        518 |                35 |
| concurrent | dict  |        63.73 |             33.60 |         56.96 |        5,446 |        394 |                37 |
| concurrent | list  |        36.83 |             21.28 |         44.97 |        4,707 |        417 |                34 |
| concurrent | text  |        33.93 |             21.10 |         44.11 |       20,797 |        583 |                41 |
| concurrent | tuple |        44.50 |             22.90 |         40.98 |        4,508 |        580 |                65 |
| concurrent | value |        61.24 |             24.00 |         52.15 |        5,329 |        337 |                24 |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. Random and concurrent workloads mix insertion, removal and replacement. Concurrent authors edit independent views. Sizes use MessagePack; updates are encoded individually. Load includes decoding and construction. Receive includes decoding and applying one complete edit batch. Preparation, checks, destruction and explicit JS process garbage collection are outside timings.

[Full Cues results](benchmark/.results/words.md).

<!-- END GENERATED:words:benchmarks -->

## Group

`group()` packs synchronous edits into one Gossip. Edits and `change` events are
immediate. `batchFor` also groups Gossip across calls for a fixed number of
milliseconds after the first edit, including `group()` calls within that window.
`destroy()` sends outstanding Gossip before releasing the instance.

```ts
const text = new Projection({ mode: 'text', actorID: 1, batchFor: 10 })
text.group((edit) => {
  edit.insert('hello', 0)
  edit.replace('H', 0, 1)
})
console.log(text.footage()) // 'Hello'
text.destroy()
```

<!-- BEGIN GENERATED:batch:benchmarks -->

2026-12-18T18:02:15.086Z · local run

3 runs, 6,000 edits per author. Concurrent authors edit independent views; causal authors exchange history before the second author edits. Median results.

| Workload              | Mode       | Author edits/s | Apply edits/s | Receive edits/s | Update/author KiB | Document KiB | Memory MiB |
| --------------------- | ---------- | -------------: | ------------: | --------------: | ----------------: | -----------: | ---------: |
| append                | individual |        369,151 |       613,221 |         582,270 |             76.07 |         6.01 |       0.00 |
| append                | group      |        663,379 |   136,054,422 |     157,068,063 |              5.91 |         6.01 |       0.00 |
| prepend               | individual |        765,345 |       673,061 |         589,599 |             76.14 |         6.02 |       0.88 |
| prepend               | group      |        639,891 |     1,901,080 |       1,803,860 |              5.91 |         6.02 |       0.88 |
| random.characters     | individual |        545,688 |       530,771 |         580,131 |             82.11 |        28.33 |       0.91 |
| random.characters     | group      |        592,979 |     1,395,057 |       1,291,100 |             22.97 |        28.33 |       0.91 |
| random.words          | individual |        325,728 |       298,423 |         388,853 |            125.70 |        73.90 |       0.92 |
| random.words          | group      |        351,422 |       856,751 |       1,015,297 |             59.73 |        73.90 |       0.92 |
| concurrent.characters | individual |        361,609 |       543,481 |         484,463 |             82.07 |        56.43 |       1.81 |
| concurrent.characters | group      |        502,092 |     1,027,732 |       1,005,278 |             22.94 |        56.43 |       1.81 |
| concurrent.words      | individual |        417,008 |       430,569 |         516,473 |            125.77 |       147.83 |       1.84 |
| concurrent.words      | group      |        662,705 |     1,017,561 |       1,026,975 |             59.81 |       147.83 |       1.84 |
| concurrent.mixed      | individual |        399,439 |       420,924 |         384,760 |            154.63 |        97.85 |       1.42 |
| concurrent.mixed      | group      |        462,561 |     1,010,603 |       1,009,914 |             56.89 |        97.85 |       1.42 |
| causal.characters     | individual |        514,271 |       565,507 |         532,160 |             88.99 |        63.83 |       1.82 |
| causal.characters     | group      |        633,255 |     1,372,778 |       1,286,891 |             23.21 |        63.83 |       1.82 |
| causal.words          | individual |        476,984 |       594,309 |         525,403 |            135.16 |       156.43 |       1.85 |
| causal.words          | group      |        672,243 |     1,271,617 |       1,205,715 |             60.70 |       156.43 |       1.85 |
| causal.mixed          | individual |        399,208 |       418,709 |         376,013 |            161.08 |       103.77 |       1.42 |
| causal.mixed          | group      |        461,425 |     1,077,344 |       1,098,690 |             57.36 |       103.77 |       1.42 |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. Both modes group each author's binary Gossip into one MessagePack message. Batch Footage is uncompressed. Receive includes MessagePack decoding; apply excludes it. Document size follows complete acknowledgement exchange. Memory estimates include native allocations and JS array slots, including Footage arrays, for one receiver recreated from that compact checkpoint in a fresh runtime. The author runtime and referenced payload contents are excluded. Preparation, verification, destruction and explicit JS process garbage collection are outside timings.

[Full batch results](benchmark/.results/batch.md).

<!-- END GENERATED:batch:benchmarks -->

## Attachments

List and Text edits may carry one attachment per Insertion. Attachments follow
their Footage through splitting, deletion and compaction. With inheritance,
omitting an attachment uses the preceding Frame's attachment, or the first
Frame's attachment at index 0.

```ts
const text = new Projection<'text', never, { bold: boolean }>({
  mode: 'text',
  actorID: 1,
  attachments: { inheritance: true },
})
text.insert('Hello', 0, { bold: true })
text.insert('!', text.length)
console.log(text.frame({ at: 1, withAttachment: true })) // ['e', { bold: true }]
for (const [content, attachment] of text.footage(0, text.length, true)) {
  console.log(content, attachment)
}
text.destroy()
```

`attachments()` returns flat `[start, end, attachment, ...]` ranges. With the
attachment flag, `footage()` returns consecutive `[content, attachment?]`
segments in one read. Ordinary reads keep their usual return type.

List and Text `change` events contain Splices in these forms:

```text
[start, end]
[start, end, footage]
[start, end, footage, attachment]
```

Absent attachments omit the field. Dict changes use `[key, value]` or `[key]`
for deletion; Tuple changes use `[index, value?]`; Value changes carry the new
value directly. Attachment-specific storage is allocated only when used.

<!-- BEGIN GENERATED:attachments:benchmarks -->

2026-12-18T18:02:31.207Z · local run

3 runs; median throughput in ops/s. One attachment value per range, not per Frame.

| Frames | Operation        |  disabled |   enabled | single.range |    ranges |
| -----: | ---------------- | --------: | --------: | -----------: | --------: |
|    100 | insert           |   215,485 |   200,989 |      178,998 |   167,058 |
|    100 | replace          |   126,259 |   106,725 |       91,919 |   125,437 |
|    100 | remove           |   139,950 |   133,780 |      133,751 |   124,622 |
|    100 | apply            |   174,190 |   136,296 |      142,969 |   128,988 |
|    100 | sequence         |   816,278 |   704,046 |      536,045 |   336,337 |
|    100 | create           |   124,085 |    91,055 |       85,835 |    81,928 |
|    100 | create.empty     |   105,444 |    83,912 |       77,907 |    83,278 |
|    100 | attachments      | 3,121,475 | 1,898,626 |    1,842,306 | 1,963,520 |
|    100 | frame.attached   | 3,199,125 | 1,893,622 |    1,590,371 | 1,872,885 |
|    100 | footage.attached | 2,984,118 | 1,472,719 |    1,795,625 |   982,973 |
|   6000 | insert           |   192,541 |   188,015 |      164,821 |   120,997 |
|   6000 | replace          |   127,351 |   117,679 |      110,226 |    84,765 |
|   6000 | remove           |   147,531 |   139,652 |      136,811 |   122,354 |
|   6000 | apply            |   151,371 |   145,365 |      143,418 |   134,301 |
|   6000 | sequence         |   824,128 |   667,117 |      511,646 |    37,794 |
|   6000 | create           |   128,488 |    93,308 |       90,915 |    34,348 |
|   6000 | create.empty     |   109,586 |    88,646 |       76,332 |    80,013 |
|   6000 | attachments      | 2,994,699 | 2,371,194 |    1,703,614 |   200,528 |
|   6000 | frame.attached   | 1,989,025 | 2,170,354 |    1,845,502 | 1,856,502 |
|   6000 | footage.attached | 2,778,079 | 1,719,816 |    1,922,193 |   101,350 |

| Frames | Mode         | Estimated KiB | Snapshot KiB | Snapshot gzip KiB | Update bytes |
| -----: | ------------ | ------------: | -----------: | ----------------: | -----------: |
|    100 | disabled     |          0.47 |         0.14 |              0.06 |           36 |
|    100 | enabled      |          0.47 |         0.14 |              0.07 |           36 |
|    100 | single.range |          0.48 |         0.14 |              0.07 |           36 |
|    100 | ranges       |          0.95 |         0.16 |              0.08 |           37 |
|   6000 | disabled     |          0.47 |         5.90 |              0.10 |           37 |
|   6000 | enabled      |          0.47 |         5.91 |              0.10 |           37 |
|   6000 | single.range |          0.48 |         5.91 |              0.11 |           37 |
|   6000 | ranges       |         24.73 |         6.10 |              0.12 |           38 |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. Payloads, transport encoding and explicit JS process garbage collection are outside API timings. Memory estimates cover one instance’s native allocation and JS array slots, including Footage arrays. Referenced Footage and attachment payload contents are excluded.

[Full attachment results](benchmark/.results/attachments.md).

<!-- END GENERATED:attachments:benchmarks -->

## Validation

Predicates receive one application value and the Projection; Tuple predicates
also receive the stable index first, and Dict predicates receive the key first.
Text accepts strings directly. Undefined placeholders are not passed to predicates.

```ts
const tuple = new Projection<'tuple', string>({
  mode: 'tuple',
  actorID: 1,
  maxLength: 4,
  isValidFootage: (index, value): value is string =>
    index < 4 && typeof value === 'string',
})
```

List and Text attachment predicates belong in `attachments.validator`; Dict
uses it to validate keys. Local invalid edits throw before mutation. Remote
validation rejects the whole Insertion, packed group or merged Sequence;
other entries in the same Gossip can still apply. `violation` carries the
original rejected apply/merge input. Trusted constructor Sequences bypass
application predicates.

## Errors

| Code                           | Meaning                                                                               |
| ------------------------------ | ------------------------------------------------------------------------------------- |
| `CALLER_ERROR`                 | A local argument is invalid for the configured mode.                                  |
| `INVALID_CONFIGURATION`        | Constructor options are invalid.                                                      |
| `PROJECTION_DESTROYED`         | An operation requires a live Projection.                                              |
| `NATIVE_OPERATION_FAILED`      | The native runtime reported a failure.                                                |
| `FOOTAGE_VALIDATION_FAILED`    | A local application value was rejected.                                               |
| `ATTACHMENT_VALIDATION_FAILED` | A local attachment or Dict key was rejected.                                          |
| `UNKNOWN_ERROR`                | An unexpected error; the public call is named and `cause` retains the original error. |

## Tests

### Behaviour guaranteed by excessive tests

2026-12-18T18:08:20.454Z · local run

The latest verification passed 603 Vitest tests and 342 compatibility checks.
The configured 100% coverage threshold is met (100% statements, 100% branches, 100% functions, 100% lines).
See the [test suites](test/README.md) and
[automated test report](https://sovereignbase.dev/sequencer/tests/).

### Works everywhere where JavaScript and Wasm works

2026-12-18T18:08:20.472Z · local run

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
- [WebSocket fanout](test/integration/fanout_websocket/README.md): three browser peers converge through a stateless binary Gossip relay.

## Credits

This could not have been made without years of work from many great engineers of many great projects, to mention a few:

- [AUTOMERGE](https://github.com/automerge)

- [YJS](https://github.com/yjs)

- [DIAMOND TYPES](https://github.com/josephg/diamond-types)

## License

Licensed under the Apache License, Version 2.0.

Copyright © 2026 Sovereignbase.
