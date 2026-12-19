[![npm version](https://img.shields.io/npm/v/@sovereignbase/sequencer)](https://www.npmjs.com/package/@sovereignbase/sequencer)
[![JSR](https://jsr.io/badges/@sovereignbase/sequencer)](https://jsr.io/@sovereignbase/sequencer)
[![CI](https://github.com/sovereignbase/sequencer/actions/workflows/ci.yaml/badge.svg?branch=master)](https://github.com/sovereignbase/sequencer/actions/workflows/ci.yaml)
[![codecov](https://codecov.io/gh/sovereignbase/sequencer/branch/master/graph/badge.svg)](https://codecov.io/gh/sovereignbase/sequencer)
[![license](https://img.shields.io/npm/l/@sovereignbase/sequencer)](https://github.com/sovereignbase/sequencer/blob/master/LICENSE)

# Sequencer

Sequencer provides a total order guarantee for distributed editing. It allows independently operating actors to make concurrent edits and eventually converge on the same state without relying on network arrival order or perfectly synchronized clocks.

## Contents

- [Map mode](#map-mode) · [Usage](#map-usage) · [Benchmarks](#map-benchmarks)
- [List mode](#list-mode) · [Usage](#list-usage) · [Benchmarks](#list-benchmarks)
- [Text mode](#text-mode) · [Usage](#text-usage) · [Benchmarks](#text-benchmarks)
- [Tuple mode](#tuple-mode) · [Usage](#tuple-usage) · [Benchmarks](#tuple-benchmarks)
- [Value mode](#value-mode) · [Usage](#value-usage) · [Benchmarks](#value-benchmarks)
- [Gossip and snapshots](#gossip-and-snapshots) · [Group](#group) · [Attachments](#attachments)
- [Validation](#validation) · [Errors](#errors) · [Tests](#tests) · [Credits](#credits) · [License](#license)

## Map mode

An unordered map. Writing a key replaces its observed value; concurrent
writes use the same deterministic ordering as Tuple values. Numeric and string
keys are distinct.

<a id="map-usage"></a>

### Usage

```ts
import { Projection } from '@sovereignbase/sequencer'

const map = new Projection<'map', string>({ mode: 'map', actorID: 1 })
map.insert({ value: 'Ada', at: 'name' })
map.replace({ value: 'Lovelace', start: 'name' })
console.log(map.frame({ at: 'name' })) // 'Lovelace'
console.log(map.attachments()) // ['name']
console.log(map.footage()) // ['Lovelace']
console.log(map.footage({ withAttachments: true })) // [['name', 'Lovelace']]
map.remove({ start: 'name' })
map.destroy()
```

Separate key and value reads do not promise matching order. Request entries when
the association matters. `remove()` clears all keys.

<a id="map-benchmarks"></a>

### Benchmarks

<!-- BEGIN GENERATED:map:benchmarks -->

2026-12-19T10:18:47.634Z · local run

3 runs; median results.

#### Lifecycle checkpoints

| Indices / keys | Edits | Create ops/s | Sequence ops/s | Footage ops/s | Estimated KiB | Snapshot KiB | gzip KiB | Mean update KiB |
| -------------: | ----: | -----------: | -------------: | ------------: | ------------: | -----------: | -------: | --------------: |
|              8 |     0 |        8,795 |        109,890 |        57,471 |          3.30 |         0.08 |     0.09 |            0.00 |
|              8 |   100 |       10,650 |         26,178 |       204,082 |          3.23 |         0.08 |     0.10 |            0.05 |
|              8 |  1000 |        8,177 |         12,376 |       169,492 |          3.23 |         0.09 |     0.12 |            0.05 |
|              8 | 10000 |        7,082 |          1,079 |       163,934 |          3.23 |         0.09 |     0.12 |            0.05 |
|           1000 |     0 |        2,968 |         11,481 |        26,247 |        106.70 |         8.93 |     4.39 |            0.00 |
|           1000 |   100 |        3,073 |          7,819 |        14,306 |        106.68 |         8.97 |     4.46 |            0.05 |
|           1000 |  1000 |        2,599 |          5,149 |        23,148 |        106.97 |         9.32 |     4.81 |            0.05 |
|           1000 | 10000 |        2,840 |          1,114 |        17,007 |        107.66 |        10.26 |     6.17 |            0.05 |
|           6000 |     0 |          547 |          1,686 |         3,960 |        606.19 |        57.76 |    27.89 |            0.00 |
|           6000 |   100 |          548 |          1,271 |         4,188 |        606.16 |        57.79 |    28.02 |            0.05 |
|           6000 |  1000 |          571 |          1,209 |         4,155 |        606.46 |        58.10 |    28.66 |            0.05 |
|           6000 | 10000 |          573 |            630 |         2,656 |        609.16 |        60.85 |    30.82 |            0.05 |

#### Independent throughput

| Indices / keys | Operation       |     ops/s |
| -------------: | --------------- | --------: |
|              8 | create.sequence |   103,025 |
|              8 | apply.replace   |   233,143 |
|              8 | sequence        |   668,151 |
|              8 | footage         | 1,094,222 |
|              8 | frame.random    | 7,901,235 |
|              8 | replace.random  |   536,551 |
|           1000 | create.sequence |     4,809 |
|           1000 | apply.replace   |   281,079 |
|           1000 | sequence        |    10,804 |
|           1000 | footage         |    28,357 |
|           1000 | frame.random    | 6,214,064 |
|           1000 | replace.random  |   373,934 |
|           6000 | create.sequence |       706 |
|           6000 | apply.replace   |   297,029 |
|           6000 | sequence        |     1,482 |
|           6000 | footage         |     4,049 |
|           6000 | frame.random    | 4,859,503 |
|           6000 | replace.random  |   453,742 |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. Lifecycle checkpoints compact, destroy and recreate both peers. Memory estimates cover one instance's native allocation and JS containers; application payload contents and the separate peer runtime are excluded. Peer authoring, synchronization, encoding and explicit JS process garbage collection are outside API timings.

[Full map results](benchmark/.results/map.md).

<!-- END GENERATED:map:benchmarks -->

## List mode

An ordered list of application values. Indices shift with insertions and removals;
all ranges are half-open.

<a id="list-usage"></a>

### Usage

```ts
const list = new Projection<'list', string>({ mode: 'list', actorID: 1 })
list.insert({ value: ['Hello', 'World'], at: 0 })
list.replace({ value: ['Dude'], start: 1, end: 2 })
console.log(list.frame()) // 'Hello'
console.log(list.footage()) // ['Hello', 'Dude']
list.remove({ start: 0, end: 1 })
console.log(list.length) // 1
list.destroy()
```

<a id="list-benchmarks"></a>

### Benchmarks

<!-- BEGIN GENERATED:projection:benchmarks -->

2026-12-19T19:19:19.681Z · local run

#### Moderate bundle size

| Format   | Raw (KiB) | Minified (KiB) | Minified + gzip (KiB) |
| -------- | --------: | -------------: | --------------------: |
| ESM      |    221.11 |         168.50 |                 59.52 |
| CommonJS |    221.47 |         172.33 |                 59.91 |

Both bundles include WASM. Terser uses three compression passes; gzip uses level 9.

#### Average throughput during editing to checkpoint

Arithmetic means of 3 runs, in ops/s, from each phase's start to checkpoint.
Strips contain 1–100 Frames (visible entries). Headers show Strip counts and mean Frame counts.

**↑ Scale up (0 → 25,000 Strips)**

| Method / case  | 1,000 Strips<br>50,871 Frames | 5,000 Strips<br>252,214 Frames | 10,000 Strips<br>504,871 Frames | 15,000 Strips<br>758,280 Frames | 20,000 Strips<br>1,010,749 Frames | 25,000 Strips<br>1,264,003 Frames |
| -------------- | ----------------------------: | -----------------------------: | ------------------------------: | ------------------------------: | --------------------------------: | --------------------------------: |
| apply.random   |                        51,425 |                         42,381 |                          44,078 |                          44,129 |                            44,139 |                            44,699 |
| insert.head    |                       117,837 |                         91,517 |                         107,973 |                         113,005 |                           117,648 |                           120,573 |
| insert.random  |                        88,943 |                         67,387 |                          81,017 |                          82,328 |                            85,100 |                            88,061 |
| insert.tail    |                       112,892 |                         96,059 |                         112,215 |                         117,535 |                           123,352 |                           126,668 |
| remove.head    |                             — |                              — |                               — |                               — |                                 — |                                 — |
| remove.random  |                        78,582 |                         62,114 |                          65,351 |                          69,921 |                            74,430 |                            76,392 |
| remove.tail    |                             — |                              — |                               — |                               — |                                 — |                                 — |
| replace.head   |                        75,382 |                         62,931 |                          71,875 |                          71,047 |                            73,671 |                            75,031 |
| replace.random |                        68,079 |                         56,794 |                          61,189 |                          60,111 |                            61,707 |                            63,843 |
| replace.tail   |                        74,200 |                         64,019 |                          74,120 |                          74,250 |                            75,186 |                            76,839 |
| frame.head     |                       447,458 |                        274,906 |                         369,564 |                         408,253 |                           457,567 |                           487,277 |
| frame.random   |                       308,041 |                        204,784 |                         227,692 |                         230,530 |                           239,765 |                           247,592 |
| frame.tail     |                     1,167,619 |                        742,682 |                       1,007,251 |                       1,058,466 |                         1,188,219 |                         1,280,594 |

**↓ Scale down (25,000 → 0 Strips)**

| Method / case  | 20,000 Strips<br>1,012,742 Frames | 15,000 Strips<br>755,860 Frames | 10,000 Strips<br>504,103 Frames | 5,000 Strips<br>251,203 Frames | 1,000 Strips<br>51,057 Frames | 0 Strips<br>0 Frames |
| -------------- | --------------------------------: | ------------------------------: | ------------------------------: | -----------------------------: | ----------------------------: | -------------------: |
| apply.random   |                            45,691 |                          48,205 |                          48,434 |                         48,292 |                        48,591 |               48,466 |
| insert.head    |                                 — |                               — |                               — |                              — |                             — |                    — |
| insert.random  |                            81,470 |                          84,104 |                          84,286 |                         84,125 |                        85,626 |               86,389 |
| insert.tail    |                                 — |                               — |                               — |                              — |                             — |                    — |
| remove.head    |                           102,860 |                         105,736 |                         103,993 |                        103,345 |                       105,475 |              104,224 |
| remove.random  |                            82,640 |                          87,316 |                          86,851 |                         87,478 |                        88,297 |               88,707 |
| remove.tail    |                           102,288 |                         103,140 |                         108,178 |                        109,661 |                       110,107 |              110,595 |
| replace.head   |                            66,819 |                          69,923 |                          70,786 |                         70,552 |                        71,473 |               71,458 |
| replace.random |                            66,094 |                          65,511 |                          63,988 |                         63,684 |                        64,893 |               65,223 |
| replace.tail   |                            59,715 |                          54,212 |                          53,771 |                         49,768 |                        51,408 |               52,204 |
| frame.head     |                           394,983 |                         435,386 |                         407,394 |                        423,266 |                       435,692 |              434,719 |
| frame.random   |                           269,248 |                         277,745 |                         271,458 |                        266,333 |                       266,899 |              269,660 |
| frame.tail     |                         1,199,404 |                       1,252,738 |                       1,251,502 |                      1,215,761 |                     1,232,964 |            1,238,378 |

#### API throughput at checkpoint

Checkpoint calls, in ops/s, averaged across runs.

**↑ Scale up (0 → 25,000 Strips)**

| Method                                             | 1,000 Strips<br>50,871 Frames | 5,000 Strips<br>252,214 Frames | 10,000 Strips<br>504,871 Frames | 15,000 Strips<br>758,280 Frames | 20,000 Strips<br>1,010,749 Frames | 25,000 Strips<br>1,264,003 Frames |
| -------------------------------------------------- | ----------------------------: | -----------------------------: | ------------------------------: | ------------------------------: | --------------------------------: | --------------------------------: |
| new Projection({ mode, actorID, trustedSequence }) |                           983 |                            377 |                             195 |                              98 |                                54 |                                64 |
| sequence()                                         |                           225 |                             67 |                              37 |                              26 |                                17 |                                20 |
| footage()                                          |                           352 |                            139 |                              67 |                              64 |                                40 |                                42 |

**↓ Scale down (25,000 → 0 Strips)**

| Method                                             | 20,000 Strips<br>1,012,742 Frames | 15,000 Strips<br>755,860 Frames | 10,000 Strips<br>504,103 Frames | 5,000 Strips<br>251,203 Frames | 1,000 Strips<br>51,057 Frames | 0 Strips<br>0 Frames |
| -------------------------------------------------- | --------------------------------: | ------------------------------: | ------------------------------: | -----------------------------: | ----------------------------: | -------------------: |
| new Projection({ mode, actorID, trustedSequence }) |                                71 |                             116 |                             181 |                            348 |                         1,048 |                4,282 |
| sequence()                                         |                                23 |                              32 |                              36 |                             61 |                            81 |                3,240 |
| footage()                                          |                                63 |                              67 |                              87 |                            218 |                           778 |               47,924 |

#### Sequence disk size at checkpoint

Complete exported Sequences, including Footage and acknowledgements. Sizes are in KiB.

**↑ Scale up (0 → 25,000 Strips)**

| Encoding           | 1,000 Strips<br>50,871 Frames | 5,000 Strips<br>252,214 Frames | 10,000 Strips<br>504,871 Frames | 15,000 Strips<br>758,280 Frames | 20,000 Strips<br>1,010,749 Frames | 25,000 Strips<br>1,264,003 Frames |
| ------------------ | ----------------------------: | -----------------------------: | ------------------------------: | ------------------------------: | --------------------------------: | --------------------------------: |
| JSON               |                        314.85 |                       1,837.50 |                        3,718.25 |                        5,636.55 |                          8,088.07 |                         10,520.60 |
| JSON + gzip        |                         27.68 |                         141.26 |                          289.99 |                          447.97 |                            614.61 |                            779.17 |
| MessagePack        |                        155.70 |                         772.07 |                        1,547.61 |                        3,394.82 |                          4,904.89 |                          6,265.30 |
| MessagePack + gzip |                          9.34 |                          45.72 |                           92.31 |                          150.57 |                            198.14 |                            251.26 |

**↓ Scale down (25,000 → 0 Strips)**

| Encoding           | 20,000 Strips<br>1,012,742 Frames | 15,000 Strips<br>755,860 Frames | 10,000 Strips<br>504,103 Frames | 5,000 Strips<br>251,203 Frames | 1,000 Strips<br>51,057 Frames | 0 Strips<br>0 Frames |
| ------------------ | --------------------------------: | ------------------------------: | ------------------------------: | -----------------------------: | ----------------------------: | -------------------: |
| JSON               |                          8,619.85 |                        6,460.81 |                        4,293.29 |                       2,121.96 |                        420.30 |                 0.07 |
| JSON + gzip        |                            669.68 |                          500.78 |                          328.50 |                         158.09 |                         29.73 |                 0.08 |
| MessagePack        |                          5,055.47 |                        3,789.98 |                        2,533.10 |                       1,263.31 |                        256.40 |                 0.03 |
| MessagePack + gzip |                            214.19 |                          160.84 |                          106.51 |                          51.41 |                         10.40 |                 0.05 |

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
text.insert({ value: 'Hello', at: 0 })
text.replace({ value: 'h', start: 0, end: 1 })
console.log(text.frame()) // 'h'
console.log(text.footage({ inclusiveStart: 0, exclusiveEnd: 4 })) // 'hell'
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

2026-12-19T10:16:56.309Z · local run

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
| apply.random   |                       185,752 |                        164,548 |                         168,853 |                         173,705 |                           174,994 |                           173,817 |
| insert.head    |                       424,076 |                        394,217 |                         436,398 |                         460,579 |                           475,767 |                           483,296 |
| insert.random  |                       354,907 |                        309,990 |                         321,426 |                         321,783 |                           317,778 |                           315,071 |
| insert.tail    |                       413,722 |                        412,012 |                         452,796 |                         470,016 |                           491,579 |                           498,556 |
| remove.head    |                             — |                              — |                               — |                               — |                                 — |                                 — |
| remove.random  |                       302,303 |                        256,945 |                         270,651 |                         287,292 |                           299,028 |                           305,044 |
| remove.tail    |                             — |                              — |                               — |                               — |                                 — |                                 — |
| replace.head   |                       241,506 |                        242,043 |                         253,850 |                         259,387 |                           260,526 |                           265,295 |
| replace.random |                       232,543 |                        214,261 |                         226,113 |                         229,233 |                           233,329 |                           236,341 |
| replace.tail   |                       266,375 |                        264,962 |                         289,865 |                         289,974 |                           296,094 |                           301,266 |
| frame.head     |                       593,129 |                        487,422 |                         556,574 |                         596,381 |                           619,773 |                           637,190 |
| frame.random   |                       702,075 |                        501,893 |                         516,528 |                         533,664 |                           552,132 |                           566,749 |
| frame.tail     |                     1,272,218 |                      1,037,217 |                       1,164,740 |                       1,228,407 |                         1,268,483 |                         1,292,600 |

**↓ Scale down (25,000 → 0 Strips)**

| Method / case  | 20,000 Strips<br>1,012,742 Frames | 15,000 Strips<br>755,860 Frames | 10,000 Strips<br>504,103 Frames | 5,000 Strips<br>251,203 Frames | 1,000 Strips<br>51,057 Frames | 0 Strips<br>0 Frames |
| -------------- | --------------------------------: | ------------------------------: | ------------------------------: | -----------------------------: | ----------------------------: | -------------------: |
| apply.random   |                           171,830 |                         175,868 |                         176,539 |                        180,458 |                       182,718 |              182,554 |
| insert.head    |                                 — |                               — |                               — |                              — |                             — |                    — |
| insert.random  |                           314,730 |                         326,394 |                         327,750 |                        335,923 |                       341,766 |              342,801 |
| insert.tail    |                                 — |                               — |                               — |                              — |                             — |                    — |
| remove.head    |                           440,840 |                         446,589 |                         433,878 |                        442,440 |                       448,150 |              446,266 |
| remove.random  |                           323,488 |                         334,524 |                         335,648 |                        343,012 |                       349,142 |              350,178 |
| remove.tail    |                           467,997 |                         471,846 |                         471,780 |                        476,370 |                       477,387 |              475,447 |
| replace.head   |                           278,256 |                         276,474 |                         277,955 |                        280,680 |                       276,319 |              275,754 |
| replace.random |                           238,388 |                         239,994 |                         244,089 |                        243,016 |                       248,476 |              249,872 |
| replace.tail   |                           227,612 |                         119,959 |                         131,520 |                        132,338 |                       143,045 |              145,793 |
| frame.head     |                           812,148 |                         809,356 |                         802,509 |                        802,459 |                       803,489 |              803,008 |
| frame.random   |                           644,524 |                         640,547 |                         636,098 |                        632,607 |                       640,145 |              646,170 |
| frame.tail     |                         1,206,888 |                       1,221,431 |                       1,220,785 |                      1,234,483 |                     1,252,772 |            1,256,642 |

#### API throughput at checkpoint

Checkpoint calls, in ops/s, averaged across runs.

**↑ Scale up (0 → 25,000 Strips)**

| Method                                             | 1,000 Strips<br>50,871 Frames | 5,000 Strips<br>252,214 Frames | 10,000 Strips<br>504,871 Frames | 15,000 Strips<br>758,280 Frames | 20,000 Strips<br>1,010,749 Frames | 25,000 Strips<br>1,264,003 Frames |
| -------------------------------------------------- | ----------------------------: | -----------------------------: | ------------------------------: | ------------------------------: | --------------------------------: | --------------------------------: |
| new Projection({ mode, actorID, trustedSequence }) |                         3,689 |                            936 |                             547 |                             386 |                               285 |                               240 |
| sequence()                                         |                         1,311 |                            245 |                             155 |                             147 |                               134 |                               115 |
| footage()                                          |                         4,370 |                            876 |                             567 |                             480 |                               387 |                               380 |

**↓ Scale down (25,000 → 0 Strips)**

| Method                                             | 20,000 Strips<br>1,012,742 Frames | 15,000 Strips<br>755,860 Frames | 10,000 Strips<br>504,103 Frames | 5,000 Strips<br>251,203 Frames | 1,000 Strips<br>51,057 Frames | 0 Strips<br>0 Frames |
| -------------------------------------------------- | --------------------------------: | ------------------------------: | ------------------------------: | -----------------------------: | ----------------------------: | -------------------: |
| new Projection({ mode, actorID, trustedSequence }) |                               262 |                             365 |                             516 |                          1,155 |                         4,561 |                9,389 |
| sequence()                                         |                               123 |                             143 |                             164 |                            191 |                           308 |                8,149 |
| footage()                                          |                               354 |                             475 |                             644 |                            849 |                         3,694 |               87,846 |

#### Sequence disk size at checkpoint

Complete exported Sequences, including Footage and acknowledgements. Sizes are in KiB.

**↑ Scale up (0 → 25,000 Strips)**

| Encoding           | 1,000 Strips<br>50,871 Frames | 5,000 Strips<br>252,214 Frames | 10,000 Strips<br>504,871 Frames | 15,000 Strips<br>758,280 Frames | 20,000 Strips<br>1,010,749 Frames | 25,000 Strips<br>1,264,003 Frames |
| ------------------ | ----------------------------: | -----------------------------: | ------------------------------: | ------------------------------: | --------------------------------: | --------------------------------: |
| JSON               |                        214.90 |                       1,101.61 |                        2,407.98 |                        3,446.96 |                          4,813.03 |                          5,889.61 |
| JSON + gzip        |                         26.93 |                         135.86 |                          282.78 |                          434.60 |                            593.00 |                            747.41 |
| MessagePack        |                        155.08 |                         772.07 |                        1,547.48 |                        2,307.76 |                          3,096.80 |                          3,845.26 |
| MessagePack + gzip |                          9.67 |                          46.67 |                           93.80 |                          143.54 |                            191.05 |                            240.32 |

**↓ Scale down (25,000 → 0 Strips)**

| Encoding           | 20,000 Strips<br>1,012,742 Frames | 15,000 Strips<br>755,860 Frames | 10,000 Strips<br>504,103 Frames | 5,000 Strips<br>251,203 Frames | 1,000 Strips<br>51,057 Frames | 0 Strips<br>0 Frames |
| ------------------ | --------------------------------: | ------------------------------: | ------------------------------: | -----------------------------: | ----------------------------: | -------------------: |
| JSON               |                          4,824.97 |                        3,598.14 |                        2,342.11 |                       1,155.22 |                        220.79 |                 0.07 |
| JSON + gzip        |                            644.49 |                          483.24 |                          314.73 |                         153.51 |                         28.63 |                 0.08 |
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

2026-12-19T10:19:10.509Z · local run

3 runs; median throughput in ops/s. Sizes are UTF-16 code units.

| Operation        | 1,024 list | 1,024 text | 65,536 list | 65,536 text | 1,048,576 list | 1,048,576 text |
| ---------------- | ---------: | ---------: | ----------: | ----------: | -------------: | -------------: |
| insert           |    301,779 |    234,799 |     206,399 |     250,510 |         32,167 |        270,868 |
| insert.append    |     24,997 |     28,891 |         513 |      27,735 |             49 |         45,677 |
| replace          |    185,470 |    252,495 |     163,615 |     243,939 |         59,078 |        237,401 |
| remove           |    184,396 |    300,977 |     249,795 |     298,159 |         58,197 |        286,792 |
| remove.middle    |    139,116 |    253,188 |       5,419 |     284,024 |            452 |        289,358 |
| replace.middle   |    128,939 |    208,542 |       6,849 |     219,675 |            439 |        185,707 |
| apply            |    242,789 |    281,878 |     177,774 |     242,227 |         30,510 |        209,194 |
| concurrent.apply |     93,478 |     97,677 |      71,224 |      94,148 |         21,820 |         76,514 |
| merge            |    195,068 |    197,532 |     146,347 |     212,466 |         31,096 |        193,639 |
| create           |    119,458 |    118,042 |      97,387 |     143,438 |         17,420 |        119,570 |
| frame.random     | 21,076,057 |  9,099,126 |  14,635,432 |   9,658,954 |      8,237,564 |     13,943,385 |
| footage.range    |  8,338,126 |  9,470,520 |   8,849,161 |   9,849,631 |      8,657,961 |     13,668,711 |
| footage          |    685,872 | 10,459,569 |       4,333 |   9,811,072 |            330 |      8,223,919 |
| sequence         |    337,890 |  1,427,989 |       4,386 |   1,596,278 |            398 |      1,768,860 |
| sequence.edited  |    212,914 |  1,131,244 |       1,908 |   1,069,366 |            144 |      1,151,309 |
| sequence.masked  |    239,820 |    145,983 |     202,648 |     140,430 |        190,908 |        150,590 |

Each mode exports its native Footage representation.

#### Memory and encoded size

| UTF-16 code units | Representation | Estimated MiB | Snapshot MessagePack KiB | Snapshot gzip KiB | Gossip MessagePack KiB | Gossip gzip KiB |
| ----------------: | -------------- | ------------: | -----------------------: | ----------------: | ---------------------: | --------------: |
|              1024 | list           |          0.01 |                     2.04 |              0.08 |                   2.04 |            0.07 |
|              1024 | text           |          0.00 |                     1.04 |              0.07 |                   1.04 |            0.06 |
|             65536 | list           |          0.50 |                   128.04 |              0.22 |                 128.04 |            0.22 |
|             65536 | text           |          0.13 |                    64.04 |              0.16 |                  64.04 |            0.16 |
|           1048576 | list           |          8.00 |                  2048.04 |              2.08 |                2048.04 |            2.08 |
|           1048576 | text           |          2.00 |                  1024.04 |              1.09 |                1024.04 |            1.09 |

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
tuple.insert({ value: ['hello'], at: 2 })
tuple.replace({ value: ['world'], start: 2, end: 3 })
tuple.remove({ start: 2, end: 3 })
console.log(tuple.footage()) // [undefined, undefined, undefined, undefined]
tuple.destroy()
```

<a id="tuple-benchmarks"></a>

### Benchmarks

<!-- BEGIN GENERATED:tuple:benchmarks -->

2026-12-19T10:17:59.895Z · local run

Arithmetic means of 3 runs. A List versus a static tuple with maxLength. Both contain the same values; replacements preserve the field count.

#### Throughput (ops/s)

| Indices | Method / case   |       List | Static tuple | Tuple / List |
| ------: | --------------- | ---------: | -----------: | -----------: |
|       2 | create.sequence |    165,400 |      166,256 |        1.01× |
|       2 | group.insert    |    711,566 |      623,993 |        0.88× |
|       2 | replace.random  |    391,280 |      363,526 |        0.93× |
|       2 | apply.replace   |    229,884 |      243,618 |        1.06× |
|       2 | frame.random    | 16,041,979 |   18,166,001 |        1.13× |
|       4 | create.sequence |    169,455 |      157,627 |        0.93× |
|       4 | group.insert    |    844,556 |      563,771 |        0.67× |
|       4 | replace.random  |    477,403 |      498,234 |        1.04× |
|       4 | apply.replace   |    240,636 |      264,232 |        1.10× |
|       4 | frame.random    | 11,393,900 |   14,343,286 |        1.26× |
|       8 | create.sequence |    143,632 |      148,895 |        1.04× |
|       8 | group.insert    |    902,484 |      546,003 |        0.61× |
|       8 | replace.random  |    475,026 |      512,194 |        1.08× |
|       8 | apply.replace   |    238,676 |      282,153 |        1.18× |
|       8 | frame.random    | 10,115,150 |   18,618,979 |        1.84× |
|     100 | create.sequence |     49,622 |       58,610 |        1.18× |
|     100 | group.insert    |    808,589 |       98,623 |        0.12× |
|     100 | replace.random  |    435,630 |      472,477 |        1.08× |
|     100 | apply.replace   |    238,228 |      284,366 |        1.19× |
|     100 | frame.random    |  7,320,242 |   19,311,523 |        2.64× |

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

2026-12-19T10:18:44.412Z · local run

3 runs; median results.

#### Lifecycle checkpoints

| Indices / keys | Edits | Create ops/s | Sequence ops/s | Footage ops/s | Estimated KiB | Snapshot KiB | gzip KiB | Mean update KiB |
| -------------: | ----: | -----------: | -------------: | ------------: | ------------: | -----------: | -------: | --------------: |
|              2 |     0 |        5,379 |         90,090 |       294,118 |          0.66 |         0.04 |     0.06 |            0.00 |
|              2 |   100 |        3,308 |         27,322 |       384,615 |          0.59 |         0.04 |     0.06 |            0.04 |
|              2 |  1000 |        3,250 |          6,793 |       243,902 |          0.59 |         0.04 |     0.07 |            0.04 |
|              2 | 10000 |        5,071 |          1,058 |       370,370 |          0.59 |         0.04 |     0.07 |            0.04 |
|              4 |     0 |        6,266 |         73,529 |       270,270 |          0.84 |         0.05 |     0.07 |            0.00 |
|              4 |   100 |        6,254 |         25,381 |       384,615 |          0.74 |         0.05 |     0.07 |            0.04 |
|              4 |  1000 |        4,897 |          7,605 |       312,500 |          0.74 |         0.06 |     0.08 |            0.04 |
|              4 | 10000 |        6,098 |          1,000 |       357,143 |          0.74 |         0.06 |     0.08 |            0.05 |
|              8 |     0 |        6,588 |         82,645 |       263,158 |          1.20 |         0.07 |     0.09 |            0.00 |
|              8 |   100 |        6,873 |         16,367 |       294,118 |          1.15 |         0.07 |     0.09 |            0.04 |
|              8 |  1000 |        5,546 |          9,911 |       161,290 |          1.15 |         0.08 |     0.11 |            0.04 |
|              8 | 10000 |        5,035 |            983 |       136,986 |          1.15 |         0.08 |     0.11 |            0.05 |
|            100 |     0 |        6,570 |         19,531 |        67,568 |         10.03 |         0.43 |     0.34 |            0.00 |
|            100 |   100 |        4,581 |         18,382 |        74,074 |         10.02 |         0.47 |     0.41 |            0.04 |
|            100 |  1000 |        5,556 |          7,013 |        65,359 |         10.08 |         0.64 |     0.52 |            0.04 |
|            100 | 10000 |        5,168 |            971 |        63,291 |         10.07 |         0.72 |     0.57 |            0.05 |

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
value.insert({ value: [10, 20] })
console.log(value.frame()) // [10, 20]
console.log(value.footage()) // [10, 20]
value.replace({ value: [30] })
value.remove()
console.log(value.length) // 0
value.destroy()
```

<a id="value-benchmarks"></a>

### Benchmarks

<!-- BEGIN GENERATED:value:benchmarks -->

2026-12-19T10:19:02.632Z · local run

3 runs; median results.

#### Lifecycle checkpoints

| Indices / keys | Edits | Create ops/s | Sequence ops/s | Footage ops/s | Estimated B | Snapshot KiB | gzip KiB | Mean update KiB |
| -------------: | ----: | -----------: | -------------: | ------------: | ----------: | -----------: | -------: | --------------: |
|              1 |     0 |       11,050 |        161,290 |        69,930 |      584.00 |         0.04 |     0.06 |            0.00 |
|              1 |   100 |       14,306 |         67,114 |       909,091 |      424.00 |         0.03 |     0.05 |            0.04 |
|              1 |  1000 |       11,377 |         13,550 |       227,273 |      424.00 |         0.03 |     0.05 |            0.05 |
|              1 | 10000 |        7,348 |          1,318 |       625,000 |      424.00 |         0.03 |     0.05 |            0.05 |

#### Independent throughput

| Indices / keys | Operation       |     ops/s |
| -------------: | --------------- | --------: |
|              1 | create.sequence |   173,749 |
|              1 | apply.replace   |   194,232 |
|              1 | sequence        |   816,815 |
|              1 | footage         | 2,726,201 |
|              1 | frame.random    | 9,220,350 |
|              1 | replace.random  |   299,687 |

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
a.insert({ value: 'Hello', at: 0 })
console.log(b.footage()) // 'Hello'
a.destroy()
b.destroy()
```

`sequence()` exports retained state; `merge(sequence)` validates and integrates
it. Cues are always `Uint8Array`; use a binary-aware serializer or structured
clone to preserve them. Footage remains application data in JavaScript.

<!-- BEGIN GENERATED:words:benchmarks -->

2026-12-19T10:22:08.919Z · local run

3 runs, 6,000 edits. Median results.

| Workload   | Mode  | Snapshot KiB | Snapshot gzip KiB | Mean update B | Encode ops/s | Load ops/s | Receive batches/s |
| ---------- | ----- | -----------: | ----------------: | ------------: | -----------: | ---------: | ----------------: |
| append     | map   |        90.38 |             35.04 |         58.38 |        4,266 |        309 |                27 |
| append     | list  |        11.78 |              4.91 |         37.98 |        2,753 |      1,372 |                69 |
| append     | text  |         5.92 |              3.64 |         36.98 |       27,995 |     60,468 |                80 |
| append     | tuple |        29.18 |              5.37 |         38.30 |        3,489 |        875 |                69 |
| append     | value |        62.31 |             23.01 |         55.61 |        7,046 |        349 |                28 |
| prepend    | map   |        62.31 |             23.01 |         58.61 |        5,355 |        357 |                27 |
| prepend    | list  |        11.78 |              4.91 |         37.99 |        2,747 |        549 |                74 |
| prepend    | text  |         5.92 |              3.65 |         36.99 |       29,743 |      1,571 |                91 |
| prepend    | tuple |        11.78 |              4.92 |         37.31 |        2,877 |        920 |                83 |
| prepend    | value |        62.31 |             23.01 |         55.61 |        5,467 |        350 |                29 |
| random     | map   |        59.55 |             33.55 |         52.96 |        6,316 |        442 |                35 |
| random     | list  |        40.51 |             27.78 |         45.54 |        5,148 |        420 |                34 |
| random     | text  |        38.95 |             27.43 |         44.77 |       17,449 |        388 |                32 |
| random     | tuple |        46.84 |             27.47 |         45.29 |        6,567 |        460 |                42 |
| random     | value |        44.73 |             18.32 |         49.61 |        6,047 |        485 |                32 |
| concurrent | map   |        63.73 |             33.60 |         56.96 |        4,688 |        393 |                43 |
| concurrent | list  |        36.83 |             21.18 |         44.97 |        4,543 |        385 |                31 |
| concurrent | text  |        33.93 |             20.86 |         44.11 |       19,282 |        568 |                43 |
| concurrent | tuple |        44.50 |             22.90 |         40.98 |        4,311 |        588 |                47 |
| concurrent | value |        61.24 |             24.00 |         52.15 |        5,463 |        283 |                32 |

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
  edit.insert({ value: 'hello', at: 0 })
  edit.replace({ value: 'H', start: 0, end: 1 })
})
console.log(text.footage()) // 'Hello'
text.destroy()
```

<!-- BEGIN GENERATED:batch:benchmarks -->

2026-12-19T10:22:41.736Z · local run

3 runs, 6,000 edits per author. Concurrent authors edit independent views; causal authors exchange history before the second author edits. Median results.

| Workload              | Mode       | Author edits/s | Apply edits/s | Receive edits/s | Update/author KiB | Document KiB | Memory MiB |
| --------------------- | ---------- | -------------: | ------------: | --------------: | ----------------: | -----------: | ---------: |
| append                | individual |        345,969 |       752,908 |         701,968 |             76.07 |         6.01 |       0.00 |
| append                | group      |        744,934 |   207,612,457 |     220,588,235 |              5.91 |         6.01 |       0.00 |
| prepend               | individual |        389,633 |       682,361 |         660,924 |             76.14 |         6.02 |       0.88 |
| prepend               | group      |        675,858 |     2,007,831 |       1,880,170 |              5.91 |         6.02 |       0.88 |
| random.characters     | individual |        331,161 |       543,311 |         540,448 |             82.11 |        28.33 |       0.91 |
| random.characters     | group      |        534,993 |     1,450,502 |       1,383,030 |             22.97 |        28.33 |       0.91 |
| random.words          | individual |        491,537 |       390,691 |         530,532 |            125.70 |        73.90 |       0.92 |
| random.words          | group      |        552,059 |     1,112,347 |       1,044,859 |             59.73 |        73.90 |       0.92 |
| concurrent.characters | individual |        384,320 |       498,045 |         508,169 |             82.07 |        56.43 |       1.81 |
| concurrent.characters | group      |        696,375 |     1,116,030 |       1,284,535 |             22.94 |        56.43 |       1.81 |
| concurrent.words      | individual |        526,947 |       567,419 |         540,713 |            125.77 |       147.83 |       1.84 |
| concurrent.words      | group      |        671,592 |     1,150,571 |       1,211,595 |             59.81 |       147.83 |       1.84 |
| concurrent.mixed      | individual |        342,113 |       430,986 |         395,002 |            154.63 |        97.85 |       1.42 |
| concurrent.mixed      | group      |        513,624 |     1,069,252 |       1,007,624 |             56.89 |        97.85 |       1.42 |
| causal.characters     | individual |        530,131 |       606,652 |         572,929 |             88.99 |        63.83 |       1.82 |
| causal.characters     | group      |        600,577 |     1,353,424 |       1,291,795 |             23.21 |        63.83 |       1.82 |
| causal.words          | individual |        474,680 |       631,260 |         496,147 |            135.16 |       156.43 |       1.85 |
| causal.words          | group      |        626,331 |     1,267,133 |       1,188,943 |             60.70 |       156.43 |       1.85 |
| causal.mixed          | individual |        406,868 |       415,491 |         364,612 |            161.08 |       103.77 |       1.42 |
| causal.mixed          | group      |        500,384 |     1,088,376 |       1,124,912 |             57.36 |       103.77 |       1.42 |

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
text.insert({ value: 'Hello', at: 0, attachment: { bold: true } })
text.insert({ value: '!', at: text.length })
console.log(text.frame({ at: 1, withAttachment: true })) // ['e', { bold: true }]
for (const [content, attachment] of text.footage({
  inclusiveStart: 0,
  exclusiveEnd: text.length,
  withAttachments: true,
})) {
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

Absent attachments omit the field. map changes use `[key, value]` or `[key]`
for deletion; Tuple changes use `[index, value?]`; Value changes carry the new
value directly. Attachment-specific storage is allocated only when used.

<!-- BEGIN GENERATED:attachments:benchmarks -->

2026-12-19T10:22:56.908Z · local run

3 runs; median throughput in ops/s. One attachment value per range, not per Frame.

| Frames | Operation        |  disabled |   enabled | single.range |    ranges |
| -----: | ---------------- | --------: | --------: | -----------: | --------: |
|    100 | insert           |   197,714 |   178,701 |      159,726 |   155,163 |
|    100 | replace          |   125,680 |   116,457 |       98,199 |   104,398 |
|    100 | remove           |   151,099 |   144,192 |      127,575 |   129,257 |
|    100 | apply            |   194,761 |   137,277 |      140,083 |   140,993 |
|    100 | sequence         |   709,454 |   638,001 |      455,518 |   332,049 |
|    100 | create           |   126,591 |    87,763 |       90,651 |    85,932 |
|    100 | create.empty     |   105,890 |    79,718 |       74,883 |    80,281 |
|    100 | attachments      | 3,054,209 | 1,361,815 |    1,886,384 | 1,765,860 |
|    100 | frame.attached   | 2,602,453 | 1,648,588 |    1,692,667 | 2,160,565 |
|    100 | footage.attached | 3,501,753 | 1,212,480 |    1,546,244 | 1,282,565 |
|   6000 | insert           |   235,632 |   181,800 |      174,278 |   137,359 |
|   6000 | replace          |   124,895 |   118,312 |      109,684 |    93,835 |
|   6000 | remove           |   153,630 |   156,238 |      136,686 |   118,617 |
|   6000 | apply            |   180,362 |   139,993 |      144,473 |   129,519 |
|   6000 | sequence         |   677,081 |   615,528 |      437,594 |    24,856 |
|   6000 | create           |   134,130 |   100,134 |       87,171 |    24,925 |
|   6000 | create.empty     |   101,772 |    84,776 |       74,445 |    59,666 |
|   6000 | attachments      | 3,008,668 | 2,295,771 |    1,246,861 |   185,654 |
|   6000 | frame.attached   | 2,508,037 | 1,995,907 |    1,679,308 | 2,222,825 |
|   6000 | footage.attached | 2,090,596 | 1,818,585 |    1,558,926 |    74,432 |

| Frames | Mode         | Estimated KiB | Snapshot KiB | Snapshot gzip KiB | Update bytes |
| -----: | ------------ | ------------: | -----------: | ----------------: | -----------: |
|    100 | disabled     |          0.47 |         0.14 |              0.06 |           36 |
|    100 | enabled      |          0.47 |         0.14 |              0.07 |           36 |
|    100 | single.range |          0.48 |         0.14 |              0.07 |           36 |
|    100 | ranges       |          0.95 |         0.16 |              0.08 |           37 |
|   6000 | disabled     |          0.47 |         5.90 |              0.10 |           37 |
|   6000 | enabled      |          0.47 |         5.91 |              0.10 |           37 |
|   6000 | single.range |          0.48 |         5.91 |              0.10 |           37 |
|   6000 | ranges       |         24.73 |         6.10 |              0.12 |           38 |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. Payloads, transport encoding and explicit JS process garbage collection are outside API timings. Memory estimates cover one instance’s native allocation and JS array slots, including Footage arrays. Referenced Footage and attachment payload contents are excluded.

[Full attachment results](benchmark/.results/attachments.md).

<!-- END GENERATED:attachments:benchmarks -->

## Validation

Predicates receive one application value and the Projection; Tuple predicates
also receive the stable index first, and map predicates receive the key first.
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

List and Text attachment predicates belong in `attachments.validator`; map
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
| `ATTACHMENT_VALIDATION_FAILED` | A local attachment or map key was rejected.                                           |
| `UNKNOWN_ERROR`                | An unexpected error; the public call is named and `cause` retains the original error. |

## Tests

### Behaviour guaranteed by excessive tests

2026-12-19T19:16:29.649Z · local run

The latest verification passed 611 Vitest tests and 342 compatibility checks.
The configured 100% coverage threshold is met (100% statements, 100% branches, 100% functions, 100% lines).
See the [test suites](test/README.md) and
[automated test report](https://sovereignbase.dev/sequencer/tests/).

### Works everywhere where JavaScript and Wasm works

2026-12-19T19:16:29.688Z · local run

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
