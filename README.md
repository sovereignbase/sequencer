[![npm version](https://img.shields.io/npm/v/@sovereignbase/sequencer)](https://www.npmjs.com/package/@sovereignbase/sequencer)
[![JSR](https://jsr.io/badges/@sovereignbase/sequencer)](https://jsr.io/@sovereignbase/sequencer)
[![CI](https://github.com/sovereignbase/sequencer/actions/workflows/ci.yaml/badge.svg?branch=master)](https://github.com/sovereignbase/sequencer/actions/workflows/ci.yaml)
[![codecov](https://codecov.io/gh/sovereignbase/sequencer/branch/master/graph/badge.svg)](https://codecov.io/gh/sovereignbase/sequencer)
[![license](https://img.shields.io/npm/l/@sovereignbase/sequencer)](https://github.com/sovereignbase/sequencer/blob/master/LICENSE)

# Sequencer

Sequencer provides a total order guarantee for distributed editing. It allows independently operating agents to make concurrent edits and eventually converge on the same state without relying on network arrival order or perfectly synchronized clocks.

<!-- BEGIN GENERATED:benchmark:bundle -->

### Moderate bundle size

| Format   | bundle kB | min kB | min + gzip kB |
| -------- | --------: | -----: | ------------: |
| ESM      |    226.35 | 177.69 |         61.69 |
| CommonJS |    226.73 | 177.86 |         61.82 |

All measurements include WASM. Bundled and minified using tsdown.
Reproduce with `npm run bench:bundle`.

20 December 2026, 15:17 UTC · local run

<!-- END GENERATED:benchmark:bundle -->

## Contents

- [Map mode](#map-mode) · [Usage](#map-usage) · [Benchmarks](#map-benchmarks)
- [List mode](#list-mode) · [Usage](#list-usage) · [Benchmarks](#list-benchmarks)
- [Text mode](#text-mode) · [Usage](#text-usage) · [Benchmarks](#text-benchmarks)
- [Tuple mode](#tuple-mode) · [Usage](#tuple-usage) · [Benchmarks](#tuple-benchmarks)
- [Value mode](#value-mode) · [Usage](#value-usage) · [Benchmarks](#value-benchmarks)
- [Errors](#errors) · [Tests](#tests) · [Credits](#credits) · [License](#license)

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

Application validation uses `isValidFootage(key, value, projection)` for values and
`attachments.validator(key, projection)` for keys. Undefined values bypass the
value predicate. Changes contain `[key, value]`, or `[key]` for deletion.

Invalid local edits throw before mutation. Remote application validation rejects
the whole Insertion, packed group or merged Sequence; other Gossip entries may
still apply. The `violation` event carries the original rejected input.
`trustedSequence` bypasses application predicates.

`group()` packs synchronous edits into one Gossip while edits and `change` events
remain immediate. Optional `batchFor` starts a Gossip window at the first edit,
including grouped edits. `destroy()` sends pending Gossip before releasing state.

For synchronization, initialize peers from `map.sequence()`, register them
with `merge()` and exchange `gossip` events through `apply()` in both directions.
Actors must be registered before acknowledging removals; `sequence()` discards
fully acknowledged removals. Sequence Cues are `Uint8Array`; preserve them with
a binary-aware serializer or structured clone.

<a id="map-benchmarks"></a>

### Benchmarks

<!-- BEGIN GENERATED:map:benchmarks -->

20 December 2026, 14:31 UTC · local run

Application validation: **disabled**. Attachments: **disabled**. batchFor: **disabled**.
Acknowledged compaction and checkpoint recreation: **enabled**. 3 runs; arithmetic means.

The axis counts visible workload Strips or Map entries. Headers also show visible Frames and retained snapshot Insertions.

**↑ Scale up**

#### Average throughput during editing to checkpoint (ops/s)

| Method / measurement | 0 entries<br>0 Frames<br>0 retained Insertions<br>0 edits since recreation | 1,000 entries<br>1,000 Frames<br>1,000 retained Insertions<br>3,000 edits since recreation | 5,000 entries<br>5,000 Frames<br>5,000 retained Insertions<br>12,000 edits since recreation | 6,000 entries<br>6,000 Frames<br>6,000 retained Insertions<br>3,000 edits since recreation |
| -------------------- | -------------------------------------------------------------------------: | -----------------------------------------------------------------------------------------: | ------------------------------------------------------------------------------------------: | -----------------------------------------------------------------------------------------: |
| apply.insert         |                                                                          — |                                                                                    143,079 |                                                                                     173,739 |                                                                                    181,423 |
| apply.replace        |                                                                          — |                                                                                     99,344 |                                                                                     119,651 |                                                                                    124,402 |
| frame.random         |                                                                          — |                                                                                    522,327 |                                                                                     647,018 |                                                                                    667,262 |
| insert               |                                                                          — |                                                                                    140,248 |                                                                                     163,721 |                                                                                    172,852 |
| replace.random       |                                                                          — |                                                                                    161,024 |                                                                                     156,995 |                                                                                    163,794 |

#### API throughput at checkpoint (ops/s)

| Method / measurement | 0 entries<br>0 Frames<br>0 retained Insertions<br>0 edits since recreation | 1,000 entries<br>1,000 Frames<br>1,000 retained Insertions<br>3,000 edits since recreation | 5,000 entries<br>5,000 Frames<br>5,000 retained Insertions<br>12,000 edits since recreation | 6,000 entries<br>6,000 Frames<br>6,000 retained Insertions<br>3,000 edits since recreation |
| -------------------- | -------------------------------------------------------------------------: | -----------------------------------------------------------------------------------------: | ------------------------------------------------------------------------------------------: | -----------------------------------------------------------------------------------------: |
| create               |                                                                     30,872 |                                                                                      1,440 |                                                                                         473 |                                                                                        496 |
| sequence             |                                                                    111,635 |                                                                                      1,961 |                                                                                         512 |                                                                                        894 |
| footage              |                                                                    491,988 |                                                                                      5,483 |                                                                                       2,122 |                                                                                      3,667 |

#### Codec throughput at checkpoint (ops/s)

| Method / measurement | 0 entries<br>0 Frames<br>0 retained Insertions<br>0 edits since recreation | 1,000 entries<br>1,000 Frames<br>1,000 retained Insertions<br>3,000 edits since recreation | 5,000 entries<br>5,000 Frames<br>5,000 retained Insertions<br>12,000 edits since recreation | 6,000 entries<br>6,000 Frames<br>6,000 retained Insertions<br>3,000 edits since recreation |
| -------------------- | -------------------------------------------------------------------------: | -----------------------------------------------------------------------------------------: | ------------------------------------------------------------------------------------------: | -----------------------------------------------------------------------------------------: |
| Sequence encode      |                                                                     75,634 |                                                                                      7,608 |                                                                                       1,898 |                                                                                      1,774 |
| Sequence decode      |                                                                    111,397 |                                                                                      9,689 |                                                                                       5,519 |                                                                                      6,256 |
| Sequence load        |                                                                     21,139 |                                                                                      1,154 |                                                                                         389 |                                                                                        503 |

#### Gossip and Sequence size (KiB)

| Method / measurement           | 0 entries<br>0 Frames<br>0 retained Insertions<br>0 edits since recreation | 1,000 entries<br>1,000 Frames<br>1,000 retained Insertions<br>3,000 edits since recreation | 5,000 entries<br>5,000 Frames<br>5,000 retained Insertions<br>12,000 edits since recreation | 6,000 entries<br>6,000 Frames<br>6,000 retained Insertions<br>3,000 edits since recreation |
| ------------------------------ | -------------------------------------------------------------------------: | -----------------------------------------------------------------------------------------: | ------------------------------------------------------------------------------------------: | -----------------------------------------------------------------------------------------: |
| Sequence Cues                  |                                                                       0.01 |                                                                                       5.11 |                                                                                       27.31 |                                                                                      32.28 |
| Sequence MessagePack           |                                                                       0.04 |                                                                                      10.56 |                                                                                       56.25 |                                                                                      67.07 |
| Sequence MessagePack + gzip    |                                                                       0.05 |                                                                                       7.32 |                                                                                       35.94 |                                                                                      44.31 |
| Mean Gossip Cues               |                                                                          — |                                                                                       0.01 |                                                                                        0.01 |                                                                                       0.01 |
| Mean Gossip MessagePack        |                                                                          — |                                                                                       0.05 |                                                                                        0.05 |                                                                                       0.05 |
| Mean Gossip MessagePack + gzip |                                                                          — |                                                                                       0.07 |                                                                                        0.07 |                                                                                       0.07 |

#### Estimated library memory (KiB)

| Method / measurement | 0 entries<br>0 Frames<br>0 retained Insertions<br>0 edits since recreation | 1,000 entries<br>1,000 Frames<br>1,000 retained Insertions<br>3,000 edits since recreation | 5,000 entries<br>5,000 Frames<br>5,000 retained Insertions<br>12,000 edits since recreation | 6,000 entries<br>6,000 Frames<br>6,000 retained Insertions<br>3,000 edits since recreation |
| -------------------- | -------------------------------------------------------------------------: | -----------------------------------------------------------------------------------------: | ------------------------------------------------------------------------------------------: | -----------------------------------------------------------------------------------------: |
| One instance         |                                                                       0.40 |                                                                                     108.03 |                                                                                      539.91 |                                                                                     615.19 |

**↓ Scale down**

#### Average throughput during editing to checkpoint (ops/s)

| Method / measurement | 5,000 entries<br>5,000 Frames<br>5,000 retained Insertions<br>3,000 edits since recreation | 1,000 entries<br>1,000 Frames<br>1,000 retained Insertions<br>12,000 edits since recreation | 0 entries<br>0 Frames<br>0 retained Insertions<br>2,998 edits since recreation |
| -------------------- | -----------------------------------------------------------------------------------------: | ------------------------------------------------------------------------------------------: | -----------------------------------------------------------------------------: |
| apply.remove         |                                                                                    194,782 |                                                                                     223,781 |                                                                        230,485 |
| apply.replace        |                                                                                    160,237 |                                                                                     178,057 |                                                                        182,731 |
| frame.random         |                                                                                    946,727 |                                                                                   1,038,037 |                                                                      1,046,412 |
| remove               |                                                                                    203,597 |                                                                                     242,400 |                                                                        253,566 |
| replace.random       |                                                                                    221,246 |                                                                                     234,673 |                                                                        244,428 |

#### API throughput at checkpoint (ops/s)

| Method / measurement | 5,000 entries<br>5,000 Frames<br>5,000 retained Insertions<br>3,000 edits since recreation | 1,000 entries<br>1,000 Frames<br>1,000 retained Insertions<br>12,000 edits since recreation | 0 entries<br>0 Frames<br>0 retained Insertions<br>2,998 edits since recreation |
| -------------------- | -----------------------------------------------------------------------------------------: | ------------------------------------------------------------------------------------------: | -----------------------------------------------------------------------------: |
| create               |                                                                                        716 |                                                                                       3,459 |                                                                         43,712 |
| sequence             |                                                                                        787 |                                                                                         640 |                                                                          3,056 |
| footage              |                                                                                      4,750 |                                                                                       9,617 |                                                                        308,545 |

#### Codec throughput at checkpoint (ops/s)

| Method / measurement | 5,000 entries<br>5,000 Frames<br>5,000 retained Insertions<br>3,000 edits since recreation | 1,000 entries<br>1,000 Frames<br>1,000 retained Insertions<br>12,000 edits since recreation | 0 entries<br>0 Frames<br>0 retained Insertions<br>2,998 edits since recreation |
| -------------------- | -----------------------------------------------------------------------------------------: | ------------------------------------------------------------------------------------------: | -----------------------------------------------------------------------------: |
| Sequence encode      |                                                                                      2,382 |                                                                                       7,542 |                                                                        254,925 |
| Sequence decode      |                                                                                      7,121 |                                                                                      14,862 |                                                                        429,563 |
| Sequence load        |                                                                                        474 |                                                                                       1,998 |                                                                         12,500 |

#### Gossip and Sequence size (KiB)

| Method / measurement           | 5,000 entries<br>5,000 Frames<br>5,000 retained Insertions<br>3,000 edits since recreation | 1,000 entries<br>1,000 Frames<br>1,000 retained Insertions<br>12,000 edits since recreation | 0 entries<br>0 Frames<br>0 retained Insertions<br>2,998 edits since recreation |
| ------------------------------ | -----------------------------------------------------------------------------------------: | ------------------------------------------------------------------------------------------: | -----------------------------------------------------------------------------: |
| Sequence Cues                  |                                                                                      26.26 |                                                                                        4.72 |                                                                           0.01 |
| Sequence MessagePack           |                                                                                      55.27 |                                                                                       10.53 |                                                                           0.04 |
| Sequence MessagePack + gzip    |                                                                                      36.58 |                                                                                        7.74 |                                                                           0.06 |
| Mean Gossip Cues               |                                                                                       0.01 |                                                                                        0.01 |                                                                           0.01 |
| Mean Gossip MessagePack        |                                                                                       0.04 |                                                                                        0.04 |                                                                           0.04 |
| Mean Gossip MessagePack + gzip |                                                                                       0.07 |                                                                                        0.07 |                                                                           0.07 |

#### Estimated library memory (KiB)

| Method / measurement | 5,000 entries<br>5,000 Frames<br>5,000 retained Insertions<br>3,000 edits since recreation | 1,000 entries<br>1,000 Frames<br>1,000 retained Insertions<br>12,000 edits since recreation | 0 entries<br>0 Frames<br>0 retained Insertions<br>2,998 edits since recreation |
| -------------------- | -----------------------------------------------------------------------------------------: | ------------------------------------------------------------------------------------------: | -----------------------------------------------------------------------------: |
| One instance         |                                                                                     538.92 |                                                                                      107.74 |                                                                           0.41 |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz.
API timings use a persistent Wasm singleton and exclude peer synchronization, codec probes and explicit JS process garbage collection. Memory is sampled from one separately hydrated owner in a fresh isolated runtime. Load includes MessagePack decoding and construction. Gossip sizes include actual messages and acknowledgements, encoded individually. Memory includes native allocations and JS containers, including Footage array slots; referenced application data is excluded, while Text includes its UTF-16 content.
[Full lifecycle results](benchmark/.results/map-lifecycle.md) · [Throughput results](benchmark/.results/map-throughput.md).

<!-- END GENERATED:map:benchmarks -->

#### Independent throughput

<!-- BEGIN GENERATED:map:throughput -->

20 December 2026, 14:32 UTC · local run

Application validation: **disabled**. Attachments: **disabled**. batchFor: **disabled**.
3 runs; actual call-weighted throughput, in ops/s. Each case starts from its own warmed fixture.

| Method / case     | 8 keys<br>8 Frames | 1,000 keys<br>1,000 Frames | 6,000 keys<br>6,000 Frames |
| ----------------- | -----------------: | -------------------------: | -------------------------: |
| apply.duplicate   |            243,584 |                    376,338 |                    393,134 |
| apply.remove      |            113,585 |                    258,923 |                    289,435 |
| apply.replace     |            168,279 |                    256,713 |                    239,292 |
| attachments       |          1,689,615 |                     44,275 |                      8,106 |
| create.empty      |            119,312 |                    141,490 |                     60,971 |
| create.sequence   |             81,538 |                      4,940 |                        751 |
| footage           |            862,663 |                     29,990 |                      5,031 |
| frame.head        |          6,203,661 |                  6,677,855 |                  7,550,328 |
| frame.middle      |          4,649,564 |                  7,009,735 |                  7,295,101 |
| frame.random      |          5,461,777 |                  5,647,495 |                  4,133,441 |
| frame.sameIndex   |          5,369,467 |                  7,005,347 |                  7,244,708 |
| frame.tail        |          5,658,804 |                  7,625,357 |                  7,627,286 |
| group             |            136,728 |                    245,981 |                    275,877 |
| insert.random     |            255,367 |                    508,913 |                    477,784 |
| length            |          5,930,235 |                 10,537,342 |                 14,531,565 |
| merge.duplicate   |            222,338 |                      5,625 |                        871 |
| remove.all        |             54,741 |                      1,104 |                        168 |
| remove.index      |            180,509 |                    332,563 |                    468,777 |
| replace.head      |            464,190 |                    584,739 |                    473,011 |
| replace.middle    |            396,415 |                    603,597 |                    470,591 |
| replace.random    |            390,390 |                    603,385 |                    568,292 |
| replace.sameIndex |            373,236 |                    355,282 |                    483,409 |
| replace.tail      |            475,063 |                    603,671 |                    446,238 |
| sequence          |            409,491 |                      8,392 |                      1,756 |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. Preparation, serialization, verification, destruction and explicit JS process garbage collection are outside API timings. Time-limited bursts retain their actual call counts; final states with different call counts are different document sizes.
[Full throughput results](benchmark/.results/map-throughput.md).

<!-- END GENERATED:map:throughput -->

#### Gossip and Sequence

<!-- BEGIN GENERATED:map:words -->

20 December 2026, 14:35 UTC · local run
Application validation: **disabled**. Attachments: **disabled**. batchFor: **disabled**.

3 runs, 6,000 edits. Median results.

| Workload   | Mode | Sequence KiB | Sequence + gzip KiB | Mean Gossip B | Encode ops/s | Load ops/s | Receive batches/s |
| ---------- | ---- | -----------: | ------------------: | ------------: | -----------: | ---------: | ----------------: |
| append     | map  |        90.38 |               35.04 |         58.38 |        2,942 |        185 |                23 |
| prepend    | map  |        62.31 |               23.01 |         58.61 |        4,958 |        199 |                20 |
| random     | map  |        59.55 |               33.54 |         52.96 |        2,580 |        272 |                19 |
| concurrent | map  |        63.73 |               33.60 |         56.96 |        3,569 |        277 |                29 |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. Random and concurrent workloads mix insertion, removal and replacement. Concurrent authors edit independent views. Sizes use MessagePack; updates are encoded individually. Load includes decoding and construction. Receive includes decoding and applying one complete edit batch. Preparation, checks, destruction and explicit JS process garbage collection are outside timings.

[Full Cues results](benchmark/.results/words.md).

<!-- END GENERATED:map:words -->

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

Application validation uses `isValidFootage(value, projection)` for each defined
Frame and `attachments.validator(attachment, projection)` for attachments.
Each Insertion can carry one attachment. It follows its Footage through splitting,
deletion and compaction. With `attachments: { inheritance: true }`, an omitted
attachment inherits from the preceding Frame, or the first Frame at index 0.
`frame({ withAttachment: true })` returns `[value, attachment?]`;
`footage({ withAttachments: true })` returns `[values, attachment?][]` in one read.
`attachments()` returns flat `[start, end, attachment, ...]` ranges.
Changes contain `[start, end]`, `[start, end, footage]`, or
`[start, end, footage, attachment]`; absent attachments omit the field.

Invalid local edits throw before mutation. Remote application validation rejects
the whole Insertion, packed group or merged Sequence; other Gossip entries may
still apply. The `violation` event carries the original rejected input.
`trustedSequence` bypasses application predicates.

`group()` packs synchronous edits into one Gossip while edits and `change` events
remain immediate. Optional `batchFor` starts a Gossip window at the first edit,
including grouped edits. `destroy()` sends pending Gossip before releasing state.

For synchronization, initialize peers from `list.sequence()`, register them
with `merge()` and exchange `gossip` events through `apply()` in both directions.
Actors must be registered before acknowledging removals; `sequence()` discards
fully acknowledged removals. Sequence Cues are `Uint8Array`; preserve them with
a binary-aware serializer or structured clone.

<a id="list-benchmarks"></a>

### Benchmarks

<!-- BEGIN GENERATED:projection:benchmarks -->

20 December 2026, 14:25 UTC · local run

Application validation: **disabled**. Attachments: **disabled**. batchFor: **disabled**.
Acknowledged compaction and checkpoint recreation: **enabled**. 3 runs; arithmetic means.

The axis counts visible workload Strips or Map entries. Headers also show visible Frames and retained snapshot Insertions.

**↑ Scale up**

#### Average throughput during editing to checkpoint (ops/s)

| Method / measurement | 1,000 Strips<br>50,871 Frames<br>1,000 retained Insertions<br>7,000 edits since recreation | 5,000 Strips<br>252,214 Frames<br>5,000 retained Insertions<br>28,000 edits since recreation | 10,000 Strips<br>504,871 Frames<br>10,000 retained Insertions<br>35,000 edits since recreation | 15,000 Strips<br>758,280 Frames<br>15,000 retained Insertions<br>35,000 edits since recreation | 20,000 Strips<br>1,010,749 Frames<br>20,000 retained Insertions<br>35,000 edits since recreation | 25,000 Strips<br>1,264,003 Frames<br>25,000 retained Insertions<br>35,000 edits since recreation |
| -------------------- | -----------------------------------------------------------------------------------------: | -------------------------------------------------------------------------------------------: | ---------------------------------------------------------------------------------------------: | ---------------------------------------------------------------------------------------------: | -----------------------------------------------------------------------------------------------: | -----------------------------------------------------------------------------------------------: |
| apply.replace        |                                                                                     74,339 |                                                                                       89,885 |                                                                                         91,677 |                                                                                         94,125 |                                                                                           94,974 |                                                                                           94,532 |
| frame.head           |                                                                                    437,606 |                                                                                      739,704 |                                                                                        794,926 |                                                                                        817,788 |                                                                                          893,849 |                                                                                          938,152 |
| frame.random         |                                                                                    541,486 |                                                                                      525,947 |                                                                                        508,657 |                                                                                        509,878 |                                                                                          514,947 |                                                                                          518,492 |
| frame.tail           |                                                                                  1,930,893 |                                                                                    2,925,711 |                                                                                      3,144,119 |                                                                                      3,250,340 |                                                                                        3,462,150 |                                                                                        3,588,309 |
| insert.head          |                                                                                    146,667 |                                                                                      193,158 |                                                                                        221,112 |                                                                                        235,581 |                                                                                          246,387 |                                                                                          250,760 |
| insert.random        |                                                                                    134,076 |                                                                                      152,558 |                                                                                        163,372 |                                                                                        172,837 |                                                                                          175,191 |                                                                                          177,977 |
| insert.tail          |                                                                                    166,452 |                                                                                      208,106 |                                                                                        222,457 |                                                                                        239,501 |                                                                                          251,755 |                                                                                          256,352 |
| remove.head          |                                                                                          — |                                                                                            — |                                                                                              — |                                                                                              — |                                                                                                — |                                                                                                — |
| remove.random        |                                                                                    119,827 |                                                                                      139,809 |                                                                                        143,367 |                                                                                        151,293 |                                                                                          157,505 |                                                                                          160,213 |
| remove.tail          |                                                                                          — |                                                                                            — |                                                                                              — |                                                                                              — |                                                                                                — |                                                                                                — |
| replace.head         |                                                                                    107,718 |                                                                                      138,439 |                                                                                        149,943 |                                                                                        153,066 |                                                                                          155,202 |                                                                                          154,195 |
| replace.random       |                                                                                    101,932 |                                                                                      118,537 |                                                                                        123,265 |                                                                                        126,321 |                                                                                          128,624 |                                                                                          127,150 |
| replace.tail         |                                                                                    101,538 |                                                                                      134,149 |                                                                                        146,882 |                                                                                        151,514 |                                                                                          153,575 |                                                                                          144,217 |

#### API throughput at checkpoint (ops/s)

| Method / measurement | 1,000 Strips<br>50,871 Frames<br>1,000 retained Insertions<br>7,000 edits since recreation | 5,000 Strips<br>252,214 Frames<br>5,000 retained Insertions<br>28,000 edits since recreation | 10,000 Strips<br>504,871 Frames<br>10,000 retained Insertions<br>35,000 edits since recreation | 15,000 Strips<br>758,280 Frames<br>15,000 retained Insertions<br>35,000 edits since recreation | 20,000 Strips<br>1,010,749 Frames<br>20,000 retained Insertions<br>35,000 edits since recreation | 25,000 Strips<br>1,264,003 Frames<br>25,000 retained Insertions<br>35,000 edits since recreation |
| -------------------- | -----------------------------------------------------------------------------------------: | -------------------------------------------------------------------------------------------: | ---------------------------------------------------------------------------------------------: | ---------------------------------------------------------------------------------------------: | -----------------------------------------------------------------------------------------------: | -----------------------------------------------------------------------------------------------: |
| create               |                                                                                      3,690 |                                                                                        1,118 |                                                                                            479 |                                                                                            321 |                                                                                              172 |                                                                                              199 |
| sequence             |                                                                                        721 |                                                                                          189 |                                                                                             83 |                                                                                             64 |                                                                                               38 |                                                                                               35 |
| footage              |                                                                                      1,098 |                                                                                          292 |                                                                                            126 |                                                                                            119 |                                                                                              101 |                                                                                               79 |

#### Codec throughput at checkpoint (ops/s)

| Method / measurement | 1,000 Strips<br>50,871 Frames<br>1,000 retained Insertions<br>7,000 edits since recreation | 5,000 Strips<br>252,214 Frames<br>5,000 retained Insertions<br>28,000 edits since recreation | 10,000 Strips<br>504,871 Frames<br>10,000 retained Insertions<br>35,000 edits since recreation | 15,000 Strips<br>758,280 Frames<br>15,000 retained Insertions<br>35,000 edits since recreation | 20,000 Strips<br>1,010,749 Frames<br>20,000 retained Insertions<br>35,000 edits since recreation | 25,000 Strips<br>1,264,003 Frames<br>25,000 retained Insertions<br>35,000 edits since recreation |
| -------------------- | -----------------------------------------------------------------------------------------: | -------------------------------------------------------------------------------------------: | ---------------------------------------------------------------------------------------------: | ---------------------------------------------------------------------------------------------: | -----------------------------------------------------------------------------------------------: | -----------------------------------------------------------------------------------------------: |
| Sequence encode      |                                                                                        116 |                                                                                           60 |                                                                                             31 |                                                                                             17 |                                                                                               13 |                                                                                               12 |
| Sequence decode      |                                                                                        119 |                                                                                           73 |                                                                                             53 |                                                                                             30 |                                                                                               34 |                                                                                               31 |
| Sequence load        |                                                                                        128 |                                                                                           69 |                                                                                             44 |                                                                                             40 |                                                                                               29 |                                                                                               27 |

#### Gossip and Sequence size (KiB)

| Method / measurement           | 1,000 Strips<br>50,871 Frames<br>1,000 retained Insertions<br>7,000 edits since recreation | 5,000 Strips<br>252,214 Frames<br>5,000 retained Insertions<br>28,000 edits since recreation | 10,000 Strips<br>504,871 Frames<br>10,000 retained Insertions<br>35,000 edits since recreation | 15,000 Strips<br>758,280 Frames<br>15,000 retained Insertions<br>35,000 edits since recreation | 20,000 Strips<br>1,010,749 Frames<br>20,000 retained Insertions<br>35,000 edits since recreation | 25,000 Strips<br>1,264,003 Frames<br>25,000 retained Insertions<br>35,000 edits since recreation |
| ------------------------------ | -----------------------------------------------------------------------------------------: | -------------------------------------------------------------------------------------------: | ---------------------------------------------------------------------------------------------: | ---------------------------------------------------------------------------------------------: | -----------------------------------------------------------------------------------------------: | -----------------------------------------------------------------------------------------------: |
| Sequence Cues                  |                                                                                       6.63 |                                                                                        33.13 |                                                                                          68.47 |                                                                                         106.43 |                                                                                           144.54 |                                                                                           182.93 |
| Sequence MessagePack           |                                                                                     155.70 |                                                                                       772.07 |                                                                                        1547.61 |                                                                                        3394.82 |                                                                                          4904.89 |                                                                                          6265.30 |
| Sequence MessagePack + gzip    |                                                                                       9.34 |                                                                                        45.72 |                                                                                          92.31 |                                                                                         150.57 |                                                                                           198.14 |                                                                                           251.26 |
| Mean Gossip Cues               |                                                                                       0.02 |                                                                                         0.02 |                                                                                           0.02 |                                                                                           0.02 |                                                                                             0.02 |                                                                                             0.02 |
| Mean Gossip MessagePack        |                                                                                       0.12 |                                                                                         0.12 |                                                                                           0.12 |                                                                                           0.13 |                                                                                             0.14 |                                                                                             0.15 |
| Mean Gossip MessagePack + gzip |                                                                                       0.07 |                                                                                         0.07 |                                                                                           0.07 |                                                                                           0.07 |                                                                                             0.07 |                                                                                             0.07 |

#### Estimated library memory (MiB)

| Method / measurement | 1,000 Strips<br>50,871 Frames<br>1,000 retained Insertions<br>7,000 edits since recreation | 5,000 Strips<br>252,214 Frames<br>5,000 retained Insertions<br>28,000 edits since recreation | 10,000 Strips<br>504,871 Frames<br>10,000 retained Insertions<br>35,000 edits since recreation | 15,000 Strips<br>758,280 Frames<br>15,000 retained Insertions<br>35,000 edits since recreation | 20,000 Strips<br>1,010,749 Frames<br>20,000 retained Insertions<br>35,000 edits since recreation | 25,000 Strips<br>1,264,003 Frames<br>25,000 retained Insertions<br>35,000 edits since recreation |
| -------------------- | -----------------------------------------------------------------------------------------: | -------------------------------------------------------------------------------------------: | ---------------------------------------------------------------------------------------------: | ---------------------------------------------------------------------------------------------: | -----------------------------------------------------------------------------------------------: | -----------------------------------------------------------------------------------------------: |
| One instance         |                                                                                       0.55 |                                                                                         2.71 |                                                                                           5.43 |                                                                                           8.23 |                                                                                            10.87 |                                                                                            13.86 |

**↓ Scale down**

#### Average throughput during editing to checkpoint (ops/s)

| Method / measurement | 20,000 Strips<br>1,012,742 Frames<br>20,000 retained Insertions<br>35,000 edits since recreation | 15,000 Strips<br>755,860 Frames<br>15,000 retained Insertions<br>35,000 edits since recreation | 10,000 Strips<br>504,103 Frames<br>10,000 retained Insertions<br>35,000 edits since recreation | 5,000 Strips<br>251,203 Frames<br>5,000 retained Insertions<br>35,000 edits since recreation | 1,000 Strips<br>51,057 Frames<br>1,000 retained Insertions<br>28,000 edits since recreation | 0 Strips<br>0 Frames<br>0 retained Insertions<br>6,999 edits since recreation |
| -------------------- | -----------------------------------------------------------------------------------------------: | ---------------------------------------------------------------------------------------------: | ---------------------------------------------------------------------------------------------: | -------------------------------------------------------------------------------------------: | ------------------------------------------------------------------------------------------: | ----------------------------------------------------------------------------: |
| apply.replace        |                                                                                           90,833 |                                                                                         93,438 |                                                                                         93,244 |                                                                                       93,856 |                                                                                      92,181 |                                                                        92,325 |
| frame.head           |                                                                                          907,597 |                                                                                        923,646 |                                                                                        907,455 |                                                                                      917,617 |                                                                                     907,499 |                                                                       909,703 |
| frame.random         |                                                                                          538,924 |                                                                                        550,863 |                                                                                        543,791 |                                                                                      541,187 |                                                                                     530,377 |                                                                       536,649 |
| frame.tail           |                                                                                        2,791,894 |                                                                                      2,882,596 |                                                                                      2,855,027 |                                                                                    2,878,945 |                                                                                   2,861,668 |                                                                     2,843,510 |
| insert.head          |                                                                                                — |                                                                                              — |                                                                                              — |                                                                                            — |                                                                                           — |                                                                             — |
| insert.random        |                                                                                          171,685 |                                                                                        173,879 |                                                                                        174,747 |                                                                                      177,020 |                                                                                     176,046 |                                                                       177,069 |
| insert.tail          |                                                                                                — |                                                                                              — |                                                                                              — |                                                                                            — |                                                                                           — |                                                                             — |
| remove.head          |                                                                                          202,886 |                                                                                        212,849 |                                                                                        208,702 |                                                                                      213,009 |                                                                                     211,386 |                                                                       211,290 |
| remove.random        |                                                                                          172,361 |                                                                                        178,551 |                                                                                        176,401 |                                                                                      177,929 |                                                                                     176,811 |                                                                       177,431 |
| remove.tail          |                                                                                          216,220 |                                                                                        221,271 |                                                                                        222,224 |                                                                                      224,748 |                                                                                     223,751 |                                                                       223,879 |
| replace.head         |                                                                                          142,377 |                                                                                        144,227 |                                                                                        144,084 |                                                                                      144,887 |                                                                                     143,373 |                                                                       143,536 |
| replace.random       |                                                                                          129,477 |                                                                                        131,088 |                                                                                        131,610 |                                                                                      131,865 |                                                                                     130,935 |                                                                       131,484 |
| replace.tail         |                                                                                          135,830 |                                                                                        123,861 |                                                                                        111,655 |                                                                                       92,941 |                                                                                      97,720 |                                                                        98,976 |

#### API throughput at checkpoint (ops/s)

| Method / measurement | 20,000 Strips<br>1,012,742 Frames<br>20,000 retained Insertions<br>35,000 edits since recreation | 15,000 Strips<br>755,860 Frames<br>15,000 retained Insertions<br>35,000 edits since recreation | 10,000 Strips<br>504,103 Frames<br>10,000 retained Insertions<br>35,000 edits since recreation | 5,000 Strips<br>251,203 Frames<br>5,000 retained Insertions<br>35,000 edits since recreation | 1,000 Strips<br>51,057 Frames<br>1,000 retained Insertions<br>28,000 edits since recreation | 0 Strips<br>0 Frames<br>0 retained Insertions<br>6,999 edits since recreation |
| -------------------- | -----------------------------------------------------------------------------------------------: | ---------------------------------------------------------------------------------------------: | ---------------------------------------------------------------------------------------------: | -------------------------------------------------------------------------------------------: | ------------------------------------------------------------------------------------------: | ----------------------------------------------------------------------------: |
| create               |                                                                                              257 |                                                                                            315 |                                                                                            494 |                                                                                        1,035 |                                                                                       2,976 |                                                                        18,433 |
| sequence             |                                                                                               48 |                                                                                             66 |                                                                                             75 |                                                                                          126 |                                                                                         160 |                                                                         6,342 |
| footage              |                                                                                              110 |                                                                                            132 |                                                                                            169 |                                                                                          347 |                                                                                         762 |                                                                        55,277 |

#### Codec throughput at checkpoint (ops/s)

| Method / measurement | 20,000 Strips<br>1,012,742 Frames<br>20,000 retained Insertions<br>35,000 edits since recreation | 15,000 Strips<br>755,860 Frames<br>15,000 retained Insertions<br>35,000 edits since recreation | 10,000 Strips<br>504,103 Frames<br>10,000 retained Insertions<br>35,000 edits since recreation | 5,000 Strips<br>251,203 Frames<br>5,000 retained Insertions<br>35,000 edits since recreation | 1,000 Strips<br>51,057 Frames<br>1,000 retained Insertions<br>28,000 edits since recreation | 0 Strips<br>0 Frames<br>0 retained Insertions<br>6,999 edits since recreation |
| -------------------- | -----------------------------------------------------------------------------------------------: | ---------------------------------------------------------------------------------------------: | ---------------------------------------------------------------------------------------------: | -------------------------------------------------------------------------------------------: | ------------------------------------------------------------------------------------------: | ----------------------------------------------------------------------------: |
| Sequence encode      |                                                                                               19 |                                                                                             21 |                                                                                             30 |                                                                                           51 |                                                                                         102 |                                                                         7,763 |
| Sequence decode      |                                                                                               38 |                                                                                             40 |                                                                                             48 |                                                                                           63 |                                                                                         104 |                                                                         6,272 |
| Sequence load        |                                                                                               32 |                                                                                             37 |                                                                                             46 |                                                                                           83 |                                                                                         102 |                                                                         6,665 |

#### Gossip and Sequence size (KiB)

| Method / measurement           | 20,000 Strips<br>1,012,742 Frames<br>20,000 retained Insertions<br>35,000 edits since recreation | 15,000 Strips<br>755,860 Frames<br>15,000 retained Insertions<br>35,000 edits since recreation | 10,000 Strips<br>504,103 Frames<br>10,000 retained Insertions<br>35,000 edits since recreation | 5,000 Strips<br>251,203 Frames<br>5,000 retained Insertions<br>35,000 edits since recreation | 1,000 Strips<br>51,057 Frames<br>1,000 retained Insertions<br>28,000 edits since recreation | 0 Strips<br>0 Frames<br>0 retained Insertions<br>6,999 edits since recreation |
| ------------------------------ | -----------------------------------------------------------------------------------------------: | ---------------------------------------------------------------------------------------------: | ---------------------------------------------------------------------------------------------: | -------------------------------------------------------------------------------------------: | ------------------------------------------------------------------------------------------: | ----------------------------------------------------------------------------: |
| Sequence Cues                  |                                                                                           158.19 |                                                                                         118.50 |                                                                                          77.30 |                                                                                        37.00 |                                                                                        7.07 |                                                                          0.01 |
| Sequence MessagePack           |                                                                                          5055.47 |                                                                                        3789.98 |                                                                                        2533.10 |                                                                                      1263.31 |                                                                                      256.40 |                                                                          0.03 |
| Sequence MessagePack + gzip    |                                                                                           214.19 |                                                                                         160.84 |                                                                                         106.51 |                                                                                        51.40 |                                                                                       10.40 |                                                                          0.05 |
| Mean Gossip Cues               |                                                                                             0.02 |                                                                                           0.02 |                                                                                           0.02 |                                                                                         0.02 |                                                                                        0.02 |                                                                          0.02 |
| Mean Gossip MessagePack        |                                                                                             0.15 |                                                                                           0.15 |                                                                                           0.15 |                                                                                         0.15 |                                                                                        0.14 |                                                                          0.14 |
| Mean Gossip MessagePack + gzip |                                                                                             0.07 |                                                                                           0.07 |                                                                                           0.07 |                                                                                         0.07 |                                                                                        0.07 |                                                                          0.07 |

#### Estimated library memory (MiB)

| Method / measurement | 20,000 Strips<br>1,012,742 Frames<br>20,000 retained Insertions<br>35,000 edits since recreation | 15,000 Strips<br>755,860 Frames<br>15,000 retained Insertions<br>35,000 edits since recreation | 10,000 Strips<br>504,103 Frames<br>10,000 retained Insertions<br>35,000 edits since recreation | 5,000 Strips<br>251,203 Frames<br>5,000 retained Insertions<br>35,000 edits since recreation | 1,000 Strips<br>51,057 Frames<br>1,000 retained Insertions<br>28,000 edits since recreation | 0 Strips<br>0 Frames<br>0 retained Insertions<br>6,999 edits since recreation |
| -------------------- | -----------------------------------------------------------------------------------------------: | ---------------------------------------------------------------------------------------------: | ---------------------------------------------------------------------------------------------: | -------------------------------------------------------------------------------------------: | ------------------------------------------------------------------------------------------: | ----------------------------------------------------------------------------: |
| One instance         |                                                                                            10.90 |                                                                                           8.23 |                                                                                           5.43 |                                                                                         2.71 |                                                                                        0.55 |                                                                          0.00 |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz.
API timings use a persistent Wasm singleton and exclude peer synchronization, codec probes and explicit JS process garbage collection. Memory is sampled from one separately hydrated owner in a fresh isolated runtime. Load includes MessagePack decoding and construction. Gossip sizes include actual messages and acknowledgements, encoded individually. Memory includes native allocations and JS containers, including Footage array slots; referenced application data is excluded, while Text includes its UTF-16 content.
[Full lifecycle results](benchmark/.results/list-lifecycle.md) · [Throughput results](benchmark/.results/list-throughput.md).

<!-- END GENERATED:projection:benchmarks -->

#### Independent throughput

<!-- BEGIN GENERATED:list:throughput -->

20 December 2026, 14:28 UTC · local run

Application validation: **disabled**. Attachments: **disabled**. batchFor: **disabled**.
3 runs; actual call-weighted throughput, in ops/s. Each case starts from its own warmed fixture.

| Method / case          | 100 authored Strips<br>4,959 Frames | 1,000 authored Strips<br>51,335 Frames | 5,000 authored Strips<br>253,662 Frames | 10,000 authored Strips<br>505,598 Frames | 15,000 authored Strips<br>757,919 Frames | 20,000 authored Strips<br>1,012,086 Frames | 25,000 authored Strips<br>1,263,198 Frames |
| ---------------------- | ----------------------------------: | -------------------------------------: | --------------------------------------: | ---------------------------------------: | ---------------------------------------: | -----------------------------------------: | -----------------------------------------: |
| apply.duplicate        |                             519,956 |                                495,455 |                                 372,677 |                                  513,333 |                                  583,737 |                                    595,222 |                                    680,996 |
| apply.duplicateRemove  |                             319,887 |                                275,595 |                                 233,783 |                                  334,411 |                                  326,543 |                                    344,176 |                                    348,134 |
| apply.duplicateReplace |                             241,878 |                                204,559 |                                 116,584 |                                  239,330 |                                  261,243 |                                    267,847 |                                    235,814 |
| apply.insert           |                             249,306 |                                321,681 |                                 200,294 |                                  246,779 |                                  262,069 |                                    297,896 |                                    328,663 |
| apply.remove           |                             208,187 |                                240,691 |                                 186,223 |                                  262,361 |                                  322,468 |                                    322,395 |                                    251,172 |
| apply.replace          |                             156,222 |                                147,192 |                                 141,016 |                                  159,442 |                                  149,804 |                                    158,788 |                                    204,875 |
| create.empty           |                             122,911 |                                145,597 |                                 138,850 |                                  159,671 |                                  159,753 |                                    169,157 |                                    158,166 |
| create.sequence        |                             129,273 |                                155,980 |                                 143,597 |                                  163,726 |                                  151,101 |                                    177,033 |                                    175,324 |
| footage                |                             158,849 |                                  4,777 |                                   1,605 |                                      757 |                                      328 |                                        266 |                                        243 |
| footage.head           |                           1,627,701 |                                768,624 |                               2,321,137 |                                2,268,328 |                                1,969,732 |                                  2,139,480 |                                  2,648,118 |
| footage.middle         |                           2,128,218 |                              1,635,983 |                               2,463,135 |                                2,473,288 |                                2,024,524 |                                  2,565,813 |                                  2,757,581 |
| footage.random         |                           2,066,030 |                                813,065 |                               2,109,512 |                                1,801,942 |                                1,337,143 |                                  1,375,629 |                                  1,701,404 |
| footage.sameIndex      |                           2,156,706 |                              1,320,330 |                               1,959,145 |                                1,961,695 |                                2,460,004 |                                  2,310,536 |                                  2,315,333 |
| footage.tail           |                           2,216,541 |                              1,722,050 |                               2,191,685 |                                1,839,994 |                                2,221,432 |                                  2,622,997 |                                  2,692,926 |
| frame.head             |                           2,558,374 |                              2,429,838 |                               2,986,709 |                                3,300,366 |                                  486,924 |                                  2,949,853 |                                  3,374,844 |
| frame.middle           |                           2,420,721 |                              2,329,590 |                               2,371,448 |                                2,716,555 |                                2,724,029 |                                  3,114,165 |                                  2,936,628 |
| frame.random           |                           2,642,590 |                              1,855,678 |                               2,544,421 |                                2,351,152 |                                2,487,253 |                                  2,550,934 |                                  2,588,729 |
| frame.sameIndex        |                           3,357,921 |                                563,750 |                               2,758,139 |                                3,157,928 |                                3,062,975 |                                  2,827,361 |                                  3,822,143 |
| frame.tail             |                           2,936,541 |                                929,463 |                               3,227,924 |                                2,569,439 |                                3,383,293 |                                  2,739,176 |                                  2,710,027 |
| insert.head            |                             286,596 |                                303,270 |                                 209,059 |                                  281,374 |                                  305,794 |                                    341,536 |                                    381,227 |
| insert.middle          |                             324,614 |                                370,666 |                                 284,847 |                                  320,030 |                                  365,659 |                                    369,257 |                                    332,335 |
| insert.random          |                             269,701 |                                279,891 |                                 273,216 |                                  287,702 |                                  291,564 |                                    297,341 |                                    289,680 |
| insert.sameIndex       |                             227,073 |                                346,868 |                                 336,716 |                                  335,226 |                                  354,472 |                                    429,810 |                                    401,938 |
| insert.tail            |                             274,232 |                                282,557 |                                 308,067 |                                  295,431 |                                  310,510 |                                    313,867 |                                    322,719 |
| length                 |                           5,571,548 |                              6,871,278 |                               6,703,311 |                                7,127,245 |                                6,758,583 |                                  6,532,105 |                                  7,297,495 |
| merge.duplicate        |                             404,901 |                                411,378 |                                 445,582 |                                  483,124 |                                  411,991 |                                    507,494 |                                    427,001 |
| merge.insert           |                              81,711 |                                 80,615 |                                  73,713 |                                   80,354 |                                   86,711 |                                     86,373 |                                     87,563 |
| remove.head            |                             250,404 |                                131,275 |                                 205,038 |                                  219,911 |                                  256,030 |                                    232,000 |                                    283,684 |
| remove.middle          |                             214,700 |                                145,346 |                                 255,540 |                                  236,431 |                                  281,072 |                                    267,233 |                                    292,217 |
| remove.random          |                             214,160 |                                181,327 |                                 193,554 |                                  242,122 |                                  278,016 |                                    253,162 |                                    278,526 |
| remove.sameIndex       |                             188,766 |                                245,428 |                                 223,579 |                                  269,171 |                                  291,596 |                                    259,838 |                                    310,767 |
| remove.tail            |                             242,888 |                                239,999 |                                 267,116 |                                  273,847 |                                  314,647 |                                    380,601 |                                    321,602 |
| replace.head           |                             232,480 |                                223,704 |                                 220,510 |                                  224,098 |                                  218,723 |                                    229,877 |                                    239,358 |
| replace.middle         |                             230,195 |                                211,178 |                                 222,584 |                                  244,373 |                                  178,942 |                                    259,551 |                                    238,507 |
| replace.random         |                             159,829 |                                206,508 |                                 187,934 |                                  204,418 |                                  173,297 |                                    179,464 |                                    217,004 |
| replace.sameIndex      |                             213,547 |                                162,369 |                                 230,239 |                                  230,156 |                                  220,000 |                                    256,185 |                                    244,484 |
| replace.tail           |                             185,836 |                                192,009 |                                 236,993 |                                  235,158 |                                  106,472 |                                    247,307 |                                    219,678 |
| retire                 |                           2,362,763 |                              1,706,844 |                               2,440,671 |                                2,296,563 |                                2,617,230 |                                  2,511,658 |                                  2,497,752 |
| sequence               |                             532,593 |                                357,239 |                                 539,982 |                                  485,581 |                                  534,399 |                                    582,970 |                                    570,383 |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. Preparation, serialization, verification, destruction and explicit JS process garbage collection are outside API timings. Time-limited bursts retain their actual call counts; final states with different call counts are different document sizes.
[Full throughput results](benchmark/.results/list-throughput.md).

<!-- END GENERATED:list:throughput -->

#### Gossip and Sequence

<!-- BEGIN GENERATED:list:words -->

20 December 2026, 14:35 UTC · local run
Application validation: **disabled**. Attachments: **disabled**. batchFor: **disabled**.

3 runs, 6,000 edits. Median results.

| Workload   | Mode | Sequence KiB | Sequence + gzip KiB | Mean Gossip B | Encode ops/s | Load ops/s | Receive batches/s |
| ---------- | ---- | -----------: | ------------------: | ------------: | -----------: | ---------: | ----------------: |
| append     | list |        11.78 |                4.90 |         37.98 |        2,866 |      1,032 |                43 |
| prepend    | list |        11.78 |                4.91 |         37.99 |        2,681 |        480 |                37 |
| random     | list |        40.51 |               27.78 |         45.54 |        2,600 |        243 |                21 |
| concurrent | list |        36.83 |               21.28 |         44.97 |        2,603 |        225 |                19 |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. Random and concurrent workloads mix insertion, removal and replacement. Concurrent authors edit independent views. Sizes use MessagePack; updates are encoded individually. Load includes decoding and construction. Receive includes decoding and applying one complete edit batch. Preparation, checks, destruction and explicit JS process garbage collection are outside timings.

[Full Cues results](benchmark/.results/words.md).

<!-- END GENERATED:list:words -->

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

Text Footage is checked as a string; it does not take an application Footage
predicate. Optional attachments use `attachments.validator(attachment, projection)`.
Each Insertion can carry one attachment, which follows its text through splitting,
deletion and compaction. With `attachments: { inheritance: true }`, an omitted
attachment inherits from the preceding character, or the first character at index 0.

```ts
const formatted = new Projection<'text', never, { bold: boolean }>({
  mode: 'text',
  actorID: 1,
  attachments: { inheritance: true },
})
formatted.insert({ value: 'Hello', at: 0, attachment: { bold: true } })
formatted.insert({ value: '!', at: formatted.length })
for (const [text, attachment] of formatted.footage({ withAttachments: true })) {
  console.log(text, attachment)
}
formatted.destroy()
```

`attachments()` returns flat `[start, end, attachment, ...]` ranges.
`frame({ withAttachment: true })` returns `[character, attachment?]`.
Changes contain `[start, end]`, `[start, end, text]`, or
`[start, end, text, attachment]`; absent attachments omit the field.

Invalid local edits throw before mutation. Remote application validation rejects
the whole Insertion, packed group or merged Sequence; other Gossip entries may
still apply. The `violation` event carries the original rejected input.
`trustedSequence` bypasses application predicates.

`group()` packs synchronous edits into one Gossip while edits and `change` events
remain immediate. Optional `batchFor` starts a Gossip window at the first edit,
including grouped edits. `destroy()` sends pending Gossip before releasing state.

For synchronization, initialize peers from `text.sequence()`, register them
with `merge()` and exchange `gossip` events through `apply()` in both directions.
Actors must be registered before acknowledging removals; `sequence()` discards
fully acknowledged removals. Sequence Cues are `Uint8Array`; preserve them with
a binary-aware serializer or structured clone.

<a id="text-benchmarks"></a>

### Benchmarks

<!-- BEGIN GENERATED:text:lifecycle -->

20 December 2026, 14:30 UTC · local run

Application validation: **disabled**. Attachments: **disabled**. batchFor: **disabled**.
Acknowledged compaction and checkpoint recreation: **enabled**. 3 runs; arithmetic means.

The axis counts visible workload Strips or Map entries. Headers also show visible Frames and retained snapshot Insertions.

**↑ Scale up**

#### Average throughput during editing to checkpoint (ops/s)

| Method / measurement | 1,000 Strips<br>50,871 Frames<br>1,000 retained Insertions<br>7,000 edits since recreation | 5,000 Strips<br>252,214 Frames<br>5,000 retained Insertions<br>28,000 edits since recreation | 10,000 Strips<br>504,871 Frames<br>10,000 retained Insertions<br>35,000 edits since recreation | 15,000 Strips<br>758,280 Frames<br>15,000 retained Insertions<br>35,000 edits since recreation | 20,000 Strips<br>1,010,749 Frames<br>20,000 retained Insertions<br>35,000 edits since recreation | 25,000 Strips<br>1,264,003 Frames<br>25,000 retained Insertions<br>35,000 edits since recreation |
| -------------------- | -----------------------------------------------------------------------------------------: | -------------------------------------------------------------------------------------------: | ---------------------------------------------------------------------------------------------: | ---------------------------------------------------------------------------------------------: | -----------------------------------------------------------------------------------------------: | -----------------------------------------------------------------------------------------------: |
| apply.replace        |                                                                                     70,372 |                                                                                       94,421 |                                                                                        101,363 |                                                                                        105,663 |                                                                                          105,529 |                                                                                          106,508 |
| frame.head           |                                                                                    373,267 |                                                                                      654,631 |                                                                                        742,931 |                                                                                        786,981 |                                                                                          849,690 |                                                                                          906,921 |
| frame.random         |                                                                                    478,547 |                                                                                      470,583 |                                                                                        474,759 |                                                                                        479,976 |                                                                                          481,651 |                                                                                          489,063 |
| frame.tail           |                                                                                  1,698,557 |                                                                                    2,787,917 |                                                                                      3,019,442 |                                                                                      2,512,934 |                                                                                        2,652,463 |                                                                                        2,799,815 |
| insert.head          |                                                                                    150,752 |                                                                                      199,657 |                                                                                        241,677 |                                                                                        267,246 |                                                                                          276,715 |                                                                                          286,737 |
| insert.random        |                                                                                    126,690 |                                                                                      149,655 |                                                                                        172,259 |                                                                                        182,510 |                                                                                          186,678 |                                                                                          193,354 |
| insert.tail          |                                                                                    154,606 |                                                                                      207,611 |                                                                                        254,586 |                                                                                        277,718 |                                                                                          290,249 |                                                                                          300,120 |
| remove.head          |                                                                                          — |                                                                                            — |                                                                                              — |                                                                                              — |                                                                                                — |                                                                                                — |
| remove.random        |                                                                                    113,046 |                                                                                      143,844 |                                                                                        158,410 |                                                                                        171,597 |                                                                                          178,048 |                                                                                          183,805 |
| remove.tail          |                                                                                          — |                                                                                            — |                                                                                              — |                                                                                              — |                                                                                                — |                                                                                                — |
| replace.head         |                                                                                    104,420 |                                                                                      149,248 |                                                                                        167,679 |                                                                                        178,769 |                                                                                          181,837 |                                                                                          184,914 |
| replace.random       |                                                                                     98,423 |                                                                                      128,412 |                                                                                        141,829 |                                                                                        148,007 |                                                                                          148,331 |                                                                                          151,999 |
| replace.tail         |                                                                                    103,860 |                                                                                      148,037 |                                                                                        168,252 |                                                                                        179,949 |                                                                                          181,978 |                                                                                          186,884 |

#### API throughput at checkpoint (ops/s)

| Method / measurement | 1,000 Strips<br>50,871 Frames<br>1,000 retained Insertions<br>7,000 edits since recreation | 5,000 Strips<br>252,214 Frames<br>5,000 retained Insertions<br>28,000 edits since recreation | 10,000 Strips<br>504,871 Frames<br>10,000 retained Insertions<br>35,000 edits since recreation | 15,000 Strips<br>758,280 Frames<br>15,000 retained Insertions<br>35,000 edits since recreation | 20,000 Strips<br>1,010,749 Frames<br>20,000 retained Insertions<br>35,000 edits since recreation | 25,000 Strips<br>1,264,003 Frames<br>25,000 retained Insertions<br>35,000 edits since recreation |
| -------------------- | -----------------------------------------------------------------------------------------: | -------------------------------------------------------------------------------------------: | ---------------------------------------------------------------------------------------------: | ---------------------------------------------------------------------------------------------: | -----------------------------------------------------------------------------------------------: | -----------------------------------------------------------------------------------------------: |
| create               |                                                                                      4,219 |                                                                                        1,161 |                                                                                            554 |                                                                                            379 |                                                                                              245 |                                                                                              224 |
| sequence             |                                                                                        995 |                                                                                          258 |                                                                                            155 |                                                                                            124 |                                                                                              100 |                                                                                              110 |
| footage              |                                                                                      4,816 |                                                                                          702 |                                                                                            512 |                                                                                            345 |                                                                                              273 |                                                                                              251 |

#### Codec throughput at checkpoint (ops/s)

| Method / measurement | 1,000 Strips<br>50,871 Frames<br>1,000 retained Insertions<br>7,000 edits since recreation | 5,000 Strips<br>252,214 Frames<br>5,000 retained Insertions<br>28,000 edits since recreation | 10,000 Strips<br>504,871 Frames<br>10,000 retained Insertions<br>35,000 edits since recreation | 15,000 Strips<br>758,280 Frames<br>15,000 retained Insertions<br>35,000 edits since recreation | 20,000 Strips<br>1,010,749 Frames<br>20,000 retained Insertions<br>35,000 edits since recreation | 25,000 Strips<br>1,264,003 Frames<br>25,000 retained Insertions<br>35,000 edits since recreation |
| -------------------- | -----------------------------------------------------------------------------------------: | -------------------------------------------------------------------------------------------: | ---------------------------------------------------------------------------------------------: | ---------------------------------------------------------------------------------------------: | -----------------------------------------------------------------------------------------------: | -----------------------------------------------------------------------------------------------: |
| Sequence encode      |                                                                                        761 |                                                                                          190 |                                                                                             74 |                                                                                             51 |                                                                                               35 |                                                                                               32 |
| Sequence decode      |                                                                                      3,373 |                                                                                        1,259 |                                                                                            586 |                                                                                            347 |                                                                                              329 |                                                                                              351 |
| Sequence load        |                                                                                      1,769 |                                                                                          498 |                                                                                            287 |                                                                                            159 |                                                                                              132 |                                                                                              136 |

#### Gossip and Sequence size (KiB)

| Method / measurement           | 1,000 Strips<br>50,871 Frames<br>1,000 retained Insertions<br>7,000 edits since recreation | 5,000 Strips<br>252,214 Frames<br>5,000 retained Insertions<br>28,000 edits since recreation | 10,000 Strips<br>504,871 Frames<br>10,000 retained Insertions<br>35,000 edits since recreation | 15,000 Strips<br>758,280 Frames<br>15,000 retained Insertions<br>35,000 edits since recreation | 20,000 Strips<br>1,010,749 Frames<br>20,000 retained Insertions<br>35,000 edits since recreation | 25,000 Strips<br>1,264,003 Frames<br>25,000 retained Insertions<br>35,000 edits since recreation |
| ------------------------------ | -----------------------------------------------------------------------------------------: | -------------------------------------------------------------------------------------------: | ---------------------------------------------------------------------------------------------: | ---------------------------------------------------------------------------------------------: | -----------------------------------------------------------------------------------------------: | -----------------------------------------------------------------------------------------------: |
| Sequence Cues                  |                                                                                       6.63 |                                                                                        33.13 |                                                                                          68.47 |                                                                                         106.43 |                                                                                           144.54 |                                                                                           182.93 |
| Sequence MessagePack           |                                                                                     155.08 |                                                                                       772.07 |                                                                                        1547.48 |                                                                                        2307.76 |                                                                                          3096.80 |                                                                                          3845.26 |
| Sequence MessagePack + gzip    |                                                                                       9.67 |                                                                                        46.67 |                                                                                          93.80 |                                                                                         143.54 |                                                                                           191.05 |                                                                                           240.32 |
| Mean Gossip Cues               |                                                                                       0.02 |                                                                                         0.02 |                                                                                           0.02 |                                                                                           0.02 |                                                                                             0.02 |                                                                                             0.02 |
| Mean Gossip MessagePack        |                                                                                       0.11 |                                                                                         0.12 |                                                                                           0.12 |                                                                                           0.12 |                                                                                             0.12 |                                                                                             0.12 |
| Mean Gossip MessagePack + gzip |                                                                                       0.07 |                                                                                         0.07 |                                                                                           0.07 |                                                                                           0.07 |                                                                                             0.07 |                                                                                             0.07 |

#### Estimated library memory (MiB)

| Method / measurement | 1,000 Strips<br>50,871 Frames<br>1,000 retained Insertions<br>7,000 edits since recreation | 5,000 Strips<br>252,214 Frames<br>5,000 retained Insertions<br>28,000 edits since recreation | 10,000 Strips<br>504,871 Frames<br>10,000 retained Insertions<br>35,000 edits since recreation | 15,000 Strips<br>758,280 Frames<br>15,000 retained Insertions<br>35,000 edits since recreation | 20,000 Strips<br>1,010,749 Frames<br>20,000 retained Insertions<br>35,000 edits since recreation | 25,000 Strips<br>1,264,003 Frames<br>25,000 retained Insertions<br>35,000 edits since recreation |
| -------------------- | -----------------------------------------------------------------------------------------: | -------------------------------------------------------------------------------------------: | ---------------------------------------------------------------------------------------------: | ---------------------------------------------------------------------------------------------: | -----------------------------------------------------------------------------------------------: | -----------------------------------------------------------------------------------------------: |
| One instance         |                                                                                       0.26 |                                                                                         1.27 |                                                                                           2.54 |                                                                                           3.89 |                                                                                             5.09 |                                                                                             6.63 |

**↓ Scale down**

#### Average throughput during editing to checkpoint (ops/s)

| Method / measurement | 20,000 Strips<br>1,012,742 Frames<br>20,000 retained Insertions<br>35,000 edits since recreation | 15,000 Strips<br>755,860 Frames<br>15,000 retained Insertions<br>35,000 edits since recreation | 10,000 Strips<br>504,103 Frames<br>10,000 retained Insertions<br>35,000 edits since recreation | 5,000 Strips<br>251,203 Frames<br>5,000 retained Insertions<br>35,000 edits since recreation | 1,000 Strips<br>51,057 Frames<br>1,000 retained Insertions<br>28,000 edits since recreation | 0 Strips<br>0 Frames<br>0 retained Insertions<br>6,999 edits since recreation |
| -------------------- | -----------------------------------------------------------------------------------------------: | ---------------------------------------------------------------------------------------------: | ---------------------------------------------------------------------------------------------: | -------------------------------------------------------------------------------------------: | ------------------------------------------------------------------------------------------: | ----------------------------------------------------------------------------: |
| apply.replace        |                                                                                          110,184 |                                                                                        110,015 |                                                                                        104,864 |                                                                                      106,395 |                                                                                     107,426 |                                                                       107,441 |
| frame.head           |                                                                                        1,055,887 |                                                                                      1,061,710 |                                                                                        949,768 |                                                                                      923,243 |                                                                                     946,124 |                                                                       948,894 |
| frame.random         |                                                                                          553,710 |                                                                                        549,199 |                                                                                        528,389 |                                                                                      525,845 |                                                                                     526,641 |                                                                       533,921 |
| frame.tail           |                                                                                        2,785,885 |                                                                                      2,761,406 |                                                                                      2,619,142 |                                                                                    2,649,145 |                                                                                   2,671,390 |                                                                     2,677,865 |
| insert.head          |                                                                                                — |                                                                                              — |                                                                                              — |                                                                                            — |                                                                                           — |                                                                             — |
| insert.random        |                                                                                          210,640 |                                                                                        210,546 |                                                                                        200,037 |                                                                                      203,467 |                                                                                     205,117 |                                                                       206,448 |
| insert.tail          |                                                                                                — |                                                                                              — |                                                                                              — |                                                                                            — |                                                                                           — |                                                                             — |
| remove.head          |                                                                                          269,756 |                                                                                        274,118 |                                                                                        257,201 |                                                                                      266,519 |                                                                                     271,457 |                                                                       271,614 |
| remove.random        |                                                                                          216,593 |                                                                                        216,081 |                                                                                        206,457 |                                                                                      210,531 |                                                                                     212,103 |                                                                       212,991 |
| remove.tail          |                                                                                          290,179 |                                                                                        289,762 |                                                                                        276,499 |                                                                                      284,071 |                                                                                     287,339 |                                                                       287,472 |
| replace.head         |                                                                                          191,915 |                                                                                        188,187 |                                                                                        179,448 |                                                                                      179,624 |                                                                                     181,239 |                                                                       181,310 |
| replace.random       |                                                                                          163,868 |                                                                                        160,714 |                                                                                        155,638 |                                                                                      157,120 |                                                                                     158,493 |                                                                       159,201 |
| replace.tail         |                                                                                          150,226 |                                                                                        118,347 |                                                                                         97,254 |                                                                                      109,856 |                                                                                     116,613 |                                                                       118,306 |

#### API throughput at checkpoint (ops/s)

| Method / measurement | 20,000 Strips<br>1,012,742 Frames<br>20,000 retained Insertions<br>35,000 edits since recreation | 15,000 Strips<br>755,860 Frames<br>15,000 retained Insertions<br>35,000 edits since recreation | 10,000 Strips<br>504,103 Frames<br>10,000 retained Insertions<br>35,000 edits since recreation | 5,000 Strips<br>251,203 Frames<br>5,000 retained Insertions<br>35,000 edits since recreation | 1,000 Strips<br>51,057 Frames<br>1,000 retained Insertions<br>28,000 edits since recreation | 0 Strips<br>0 Frames<br>0 retained Insertions<br>6,999 edits since recreation |
| -------------------- | -----------------------------------------------------------------------------------------------: | ---------------------------------------------------------------------------------------------: | ---------------------------------------------------------------------------------------------: | -------------------------------------------------------------------------------------------: | ------------------------------------------------------------------------------------------: | ----------------------------------------------------------------------------: |
| create               |                                                                                              257 |                                                                                            354 |                                                                                            505 |                                                                                          970 |                                                                                       3,213 |                                                                        22,365 |
| sequence             |                                                                                              114 |                                                                                            127 |                                                                                            128 |                                                                                          172 |                                                                                         284 |                                                                         8,509 |
| footage              |                                                                                              376 |                                                                                            411 |                                                                                            397 |                                                                                          821 |                                                                                       1,939 |                                                                        55,415 |

#### Codec throughput at checkpoint (ops/s)

| Method / measurement | 20,000 Strips<br>1,012,742 Frames<br>20,000 retained Insertions<br>35,000 edits since recreation | 15,000 Strips<br>755,860 Frames<br>15,000 retained Insertions<br>35,000 edits since recreation | 10,000 Strips<br>504,103 Frames<br>10,000 retained Insertions<br>35,000 edits since recreation | 5,000 Strips<br>251,203 Frames<br>5,000 retained Insertions<br>35,000 edits since recreation | 1,000 Strips<br>51,057 Frames<br>1,000 retained Insertions<br>28,000 edits since recreation | 0 Strips<br>0 Frames<br>0 retained Insertions<br>6,999 edits since recreation |
| -------------------- | -----------------------------------------------------------------------------------------------: | ---------------------------------------------------------------------------------------------: | ---------------------------------------------------------------------------------------------: | -------------------------------------------------------------------------------------------: | ------------------------------------------------------------------------------------------: | ----------------------------------------------------------------------------: |
| Sequence encode      |                                                                                               40 |                                                                                             53 |                                                                                             68 |                                                                                          164 |                                                                                         674 |                                                                         8,909 |
| Sequence decode      |                                                                                              318 |                                                                                            432 |                                                                                            644 |                                                                                        1,343 |                                                                                       4,186 |                                                                         8,340 |
| Sequence load        |                                                                                              133 |                                                                                            176 |                                                                                            247 |                                                                                          547 |                                                                                       1,423 |                                                                         7,739 |

#### Gossip and Sequence size (KiB)

| Method / measurement           | 20,000 Strips<br>1,012,742 Frames<br>20,000 retained Insertions<br>35,000 edits since recreation | 15,000 Strips<br>755,860 Frames<br>15,000 retained Insertions<br>35,000 edits since recreation | 10,000 Strips<br>504,103 Frames<br>10,000 retained Insertions<br>35,000 edits since recreation | 5,000 Strips<br>251,203 Frames<br>5,000 retained Insertions<br>35,000 edits since recreation | 1,000 Strips<br>51,057 Frames<br>1,000 retained Insertions<br>28,000 edits since recreation | 0 Strips<br>0 Frames<br>0 retained Insertions<br>6,999 edits since recreation |
| ------------------------------ | -----------------------------------------------------------------------------------------------: | ---------------------------------------------------------------------------------------------: | ---------------------------------------------------------------------------------------------: | -------------------------------------------------------------------------------------------: | ------------------------------------------------------------------------------------------: | ----------------------------------------------------------------------------: |
| Sequence Cues                  |                                                                                           158.19 |                                                                                         118.50 |                                                                                          77.30 |                                                                                        37.00 |                                                                                        7.07 |                                                                          0.01 |
| Sequence MessagePack           |                                                                                          3108.74 |                                                                                        2302.58 |                                                                                        1547.91 |                                                                                       754.20 |                                                                                      156.61 |                                                                          0.03 |
| Sequence MessagePack + gzip    |                                                                                           206.38 |                                                                                         154.92 |                                                                                         102.62 |                                                                                        50.62 |                                                                                       10.39 |                                                                          0.05 |
| Mean Gossip Cues               |                                                                                             0.02 |                                                                                           0.02 |                                                                                           0.02 |                                                                                         0.02 |                                                                                        0.02 |                                                                          0.02 |
| Mean Gossip MessagePack        |                                                                                             0.12 |                                                                                           0.11 |                                                                                           0.11 |                                                                                         0.11 |                                                                                        0.11 |                                                                          0.11 |
| Mean Gossip MessagePack + gzip |                                                                                             0.07 |                                                                                           0.07 |                                                                                           0.07 |                                                                                         0.07 |                                                                                        0.07 |                                                                          0.07 |

#### Estimated library memory (MiB)

| Method / measurement | 20,000 Strips<br>1,012,742 Frames<br>20,000 retained Insertions<br>35,000 edits since recreation | 15,000 Strips<br>755,860 Frames<br>15,000 retained Insertions<br>35,000 edits since recreation | 10,000 Strips<br>504,103 Frames<br>10,000 retained Insertions<br>35,000 edits since recreation | 5,000 Strips<br>251,203 Frames<br>5,000 retained Insertions<br>35,000 edits since recreation | 1,000 Strips<br>51,057 Frames<br>1,000 retained Insertions<br>28,000 edits since recreation | 0 Strips<br>0 Frames<br>0 retained Insertions<br>6,999 edits since recreation |
| -------------------- | -----------------------------------------------------------------------------------------------: | ---------------------------------------------------------------------------------------------: | ---------------------------------------------------------------------------------------------: | -------------------------------------------------------------------------------------------: | ------------------------------------------------------------------------------------------: | ----------------------------------------------------------------------------: |
| One instance         |                                                                                             5.10 |                                                                                           3.90 |                                                                                           2.55 |                                                                                         1.27 |                                                                                        0.26 |                                                                          0.00 |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz.
API timings use a persistent Wasm singleton and exclude peer synchronization, codec probes and explicit JS process garbage collection. Memory is sampled from one separately hydrated owner in a fresh isolated runtime. Load includes MessagePack decoding and construction. Gossip sizes include actual messages and acknowledgements, encoded individually. Memory includes native allocations and JS containers, including Footage array slots; referenced application data is excluded, while Text includes its UTF-16 content.
[Full lifecycle results](benchmark/.results/text-lifecycle.md) · [Throughput results](benchmark/.results/text-throughput.md).

<!-- END GENERATED:text:lifecycle -->

#### Large strings

<!-- BEGIN GENERATED:text:benchmarks -->

20 December 2026, 14:33 UTC · local run
Application validation: **disabled**. Attachments: **disabled**. batchFor: **disabled**.

3 runs; median throughput in ops/s. Sizes are UTF-16 code units.

| Operation        | 1,024 list | 1,024 text | 65,536 list | 65,536 text | 1,048,576 list | 1,048,576 text |
| ---------------- | ---------: | ---------: | ----------: | ----------: | -------------: | -------------: |
| insert           |    121,779 |    165,658 |      46,603 |     176,622 |         17,188 |         77,788 |
| insert.append    |      8,410 |     12,481 |         381 |      22,439 |             36 |         10,704 |
| replace          |     91,877 |    105,949 |      71,953 |     185,038 |         31,119 |        119,792 |
| remove           |    135,238 |    116,710 |     101,511 |     143,869 |         35,453 |        121,662 |
| remove.middle    |    101,578 |    135,914 |       4,991 |     155,934 |            346 |        141,832 |
| replace.middle   |     94,656 |    109,748 |       5,457 |     124,666 |            419 |        102,661 |
| apply            |    190,686 |    121,216 |      70,235 |     139,864 |         19,463 |         90,906 |
| concurrent.apply |     72,502 |     42,865 |      23,551 |      60,478 |          9,919 |         40,060 |
| merge            |    134,020 |    151,189 |      96,133 |     159,409 |         18,859 |        119,139 |
| create           |     86,412 |     81,714 |      62,579 |     100,824 |          9,016 |         81,807 |
| frame.random     |  9,324,588 |  7,938,994 |   6,073,068 |   8,691,201 |     14,296,684 |      7,844,348 |
| footage.range    |  4,289,616 |  5,913,200 |   4,206,049 |   7,156,890 |      4,473,001 |      5,042,192 |
| footage          |    544,920 | 10,023,554 |       4,169 |   6,499,266 |            272 |      8,340,248 |
| sequence         |    314,265 |    509,469 |       4,041 |     591,460 |            217 |        544,729 |
| sequence.edited  |    127,710 |    536,234 |       1,982 |     927,592 |            107 |        551,508 |
| sequence.masked  |    123,325 |     81,846 |     112,360 |     105,788 |        128,594 |         88,178 |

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

#### Independent throughput

<!-- BEGIN GENERATED:text:throughput -->

20 December 2026, 14:31 UTC · local run

Application validation: **disabled**. Attachments: **disabled**. batchFor: **disabled**.
3 runs; actual call-weighted throughput, in ops/s. Each case starts from its own warmed fixture.

| Method / case          | 100 authored Strips<br>4,959 Frames | 1,000 authored Strips<br>51,335 Frames | 5,000 authored Strips<br>253,662 Frames | 10,000 authored Strips<br>505,598 Frames | 15,000 authored Strips<br>757,919 Frames | 20,000 authored Strips<br>1,012,086 Frames | 25,000 authored Strips<br>1,263,198 Frames |
| ---------------------- | ----------------------------------: | -------------------------------------: | --------------------------------------: | ---------------------------------------: | ---------------------------------------: | -----------------------------------------: | -----------------------------------------: |
| apply.duplicate        |                             537,110 |                                599,006 |                                 703,773 |                                  676,440 |                                  693,244 |                                    707,235 |                                    662,516 |
| apply.duplicateRemove  |                             296,979 |                                341,082 |                                 331,846 |                                  313,413 |                                  321,082 |                                    316,743 |                                    321,349 |
| apply.duplicateReplace |                             287,961 |                                306,819 |                                 284,641 |                                  241,828 |                                  257,824 |                                    208,312 |                                    252,456 |
| apply.insert           |                             391,392 |                                466,078 |                                 416,658 |                                  462,501 |                                  492,784 |                                    391,051 |                                    455,917 |
| apply.remove           |                             194,463 |                                248,230 |                                 314,313 |                                  341,054 |                                  325,291 |                                    370,053 |                                    387,314 |
| apply.replace          |                             156,370 |                                170,054 |                                 149,368 |                                  149,431 |                                  228,316 |                                    164,185 |                                    193,096 |
| create.empty           |                             127,107 |                                141,226 |                                 146,022 |                                  139,761 |                                  153,008 |                                    140,206 |                                    149,608 |
| create.sequence        |                             140,343 |                                151,891 |                                 156,062 |                                  153,572 |                                  170,312 |                                    148,287 |                                    164,639 |
| footage                |                           2,950,462 |                              3,238,692 |                               3,299,023 |                                3,131,426 |                                3,546,560 |                                  3,359,387 |                                  3,655,550 |
| footage.head           |                           2,736,203 |                              2,630,633 |                               2,835,726 |                                2,840,344 |                                2,880,489 |                                  2,793,348 |                                  2,983,946 |
| footage.middle         |                           2,925,602 |                              2,505,094 |                               2,543,084 |                                2,858,259 |                                2,627,983 |                                  2,805,626 |                                  2,960,945 |
| footage.random         |                           2,767,553 |                              2,085,564 |                               2,641,705 |                                2,616,112 |                                2,442,400 |                                  2,641,124 |                                  2,885,975 |
| footage.sameIndex      |                           2,615,770 |                              2,428,678 |                               2,651,231 |                                2,797,568 |                                2,618,601 |                                  2,700,221 |                                  2,948,780 |
| footage.tail           |                           2,727,843 |                              2,595,829 |                               2,624,557 |                                2,420,292 |                                2,738,351 |                                  2,553,800 |                                  2,941,061 |
| frame.head             |                           2,926,858 |                              2,568,405 |                               3,249,109 |                                3,065,541 |                                2,782,828 |                                  3,245,910 |                                  3,667,033 |
| frame.middle           |                           2,623,937 |                              2,460,993 |                               2,792,828 |                                2,141,893 |                                2,441,307 |                                  2,882,592 |                                  3,068,426 |
| frame.random           |                           3,132,603 |                              3,071,599 |                               2,573,164 |                                2,615,496 |                                2,809,068 |                                  2,199,381 |                                  2,552,974 |
| frame.sameIndex        |                           3,330,040 |                              2,612,922 |                               3,113,907 |                                3,434,774 |                                3,543,963 |                                  3,117,952 |                                  3,679,808 |
| frame.tail             |                           2,919,140 |                              2,778,189 |                               3,162,222 |                                3,150,466 |                                3,236,455 |                                  2,969,180 |                                  3,468,288 |
| insert.head            |                             327,836 |                                373,519 |                                 396,146 |                                  360,087 |                                  331,520 |                                    329,169 |                                    361,178 |
| insert.middle          |                             335,557 |                                361,460 |                                 308,886 |                                  345,158 |                                  372,200 |                                    341,499 |                                    351,412 |
| insert.random          |                             261,401 |                                327,041 |                                 300,260 |                                  331,613 |                                  319,276 |                                    327,587 |                                    348,038 |
| insert.sameIndex       |                             336,037 |                                351,045 |                                 357,329 |                                  376,865 |                                  414,108 |                                    361,468 |                                    371,923 |
| insert.tail            |                             382,053 |                                407,737 |                                 427,249 |                                  470,873 |                                  430,934 |                                    369,911 |                                    440,542 |
| length                 |                           7,349,699 |                              7,452,120 |                               6,729,173 |                                7,100,424 |                                8,014,319 |                                  7,329,408 |                                  7,257,772 |
| merge.duplicate        |                             459,880 |                                524,575 |                                 507,716 |                                  529,307 |                                  490,694 |                                    489,222 |                                    534,459 |
| merge.insert           |                              82,010 |                                 83,763 |                                  83,472 |                                   83,335 |                                   83,842 |                                     76,899 |                                     83,368 |
| remove.head            |                             279,275 |                                299,604 |                                 295,095 |                                  301,782 |                                  391,744 |                                    302,599 |                                    356,215 |
| remove.middle          |                             272,062 |                                298,965 |                                 423,766 |                                  349,216 |                                  203,022 |                                    290,337 |                                    326,323 |
| remove.random          |                             239,520 |                                283,996 |                                 256,825 |                                  263,917 |                                  228,901 |                                    260,754 |                                    299,099 |
| remove.sameIndex       |                             225,638 |                                358,002 |                                 347,154 |                                  360,086 |                                  285,514 |                                    151,898 |                                    338,347 |
| remove.tail            |                             300,861 |                                400,611 |                                 375,969 |                                  333,206 |                                  379,303 |                                    298,088 |                                    348,442 |
| replace.head           |                             239,288 |                                276,216 |                                 270,082 |                                  291,148 |                                  242,085 |                                    197,488 |                                    279,539 |
| replace.middle         |                             237,039 |                                264,088 |                                 242,301 |                                  247,069 |                                  252,048 |                                    217,383 |                                    286,782 |
| replace.random         |                             201,680 |                                228,658 |                                 206,140 |                                  246,788 |                                  210,829 |                                    200,960 |                                    214,732 |
| replace.sameIndex      |                             234,301 |                                286,101 |                                 260,567 |                                  226,532 |                                  269,493 |                                    251,251 |                                    275,069 |
| replace.tail           |                             261,765 |                                156,612 |                                 258,343 |                                  260,318 |                                  252,955 |                                    249,112 |                                    263,024 |
| retire                 |                           2,770,799 |                              2,706,653 |                               3,301,347 |                                3,254,573 |                                3,287,347 |                                  3,110,613 |                                  3,445,227 |
| sequence               |                             705,035 |                                599,764 |                                 699,965 |                                  665,715 |                                  704,751 |                                    663,288 |                                    711,437 |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. Preparation, serialization, verification, destruction and explicit JS process garbage collection are outside API timings. Time-limited bursts retain their actual call counts; final states with different call counts are different document sizes.
[Full throughput results](benchmark/.results/text-throughput.md).

<!-- END GENERATED:text:throughput -->

#### Gossip and Sequence

<!-- BEGIN GENERATED:text:words -->

20 December 2026, 14:35 UTC · local run
Application validation: **disabled**. Attachments: **disabled**. batchFor: **disabled**.

3 runs, 6,000 edits. Median results.

| Workload   | Mode | Sequence KiB | Sequence + gzip KiB | Mean Gossip B | Encode ops/s | Load ops/s | Receive batches/s |
| ---------- | ---- | -----------: | ------------------: | ------------: | -----------: | ---------: | ----------------: |
| append     | text |         5.92 |                3.64 |         36.98 |       20,230 |     44,996 |                35 |
| prepend    | text |         5.92 |                3.65 |         36.99 |       24,270 |      1,167 |                45 |
| random     | text |        38.95 |               27.42 |         44.77 |       16,136 |        484 |                27 |
| concurrent | text |        33.93 |               21.11 |         44.11 |       12,005 |        264 |                20 |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. Random and concurrent workloads mix insertion, removal and replacement. Concurrent authors edit independent views. Sizes use MessagePack; updates are encoded individually. Load includes decoding and construction. Receive includes decoding and applying one complete edit batch. Preparation, checks, destruction and explicit JS process garbage collection are outside timings.

[Full Cues results](benchmark/.results/words.md).

<!-- END GENERATED:text:words -->

#### Grouped text edits

<!-- BEGIN GENERATED:batch:benchmarks -->

20 December 2026, 14:36 UTC · local run
Text mode. Application validation: **disabled**. Attachments: **disabled**. batchFor: **disabled**. Grouping follows the delivery column.

3 runs, 6,000 edits per author. Concurrent authors edit independent views; causal authors exchange history before the second author edits. Median results.

| Workload              | Delivery   | Author edits/s | Apply edits/s | Receive edits/s | Gossip/author KiB | Sequence KiB | Memory MiB |
| --------------------- | ---------- | -------------: | ------------: | --------------: | ----------------: | -----------: | ---------: |
| append                | individual |        205,774 |       495,925 |         369,720 |             76.07 |         6.01 |       0.00 |
| append                | group      |        321,690 |   113,207,547 |     107,526,882 |              5.91 |         6.01 |       0.00 |
| prepend               | individual |        418,854 |       384,465 |         398,449 |             76.14 |         6.02 |       0.88 |
| prepend               | group      |        448,957 |       830,059 |         912,131 |              5.91 |         6.02 |       0.88 |
| random.characters     | individual |        370,828 |       331,603 |         331,364 |             82.11 |        28.33 |       0.91 |
| random.characters     | group      |        348,975 |     1,087,370 |       1,195,767 |             22.97 |        28.33 |       0.91 |
| random.words          | individual |        428,872 |       331,442 |         354,118 |            125.70 |        73.90 |       0.92 |
| random.words          | group      |        423,224 |       778,240 |         867,880 |             59.73 |        73.90 |       0.92 |
| concurrent.characters | individual |        313,467 |       445,871 |         366,748 |             82.07 |        56.43 |       1.81 |
| concurrent.characters | group      |        458,912 |       911,626 |         967,875 |             22.94 |        56.43 |       1.81 |
| concurrent.words      | individual |        272,884 |       374,473 |         335,620 |            125.77 |       147.83 |       1.84 |
| concurrent.words      | group      |        386,739 |       910,761 |         960,430 |             59.81 |       147.83 |       1.84 |
| concurrent.mixed      | individual |        250,880 |       329,240 |         258,712 |            155.01 |        97.86 |       1.42 |
| concurrent.mixed      | group      |        281,779 |       538,725 |         666,341 |             56.79 |        97.86 |       1.42 |
| causal.characters     | individual |        364,935 |       512,339 |         437,085 |             88.99 |        63.83 |       1.82 |
| causal.characters     | group      |        415,280 |     1,104,433 |       1,032,871 |             23.21 |        63.83 |       1.82 |
| causal.words          | individual |        305,004 |       501,786 |         380,532 |            135.16 |       156.43 |       1.85 |
| causal.words          | group      |        362,118 |       906,522 |         775,054 |             60.70 |       156.43 |       1.85 |
| causal.mixed          | individual |        235,431 |       283,394 |         273,318 |            161.30 |       103.77 |       1.42 |
| causal.mixed          | group      |        318,525 |       823,706 |         803,025 |             57.32 |       103.77 |       1.42 |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. Both modes group each author's binary Gossip into one MessagePack message. Batch Footage is uncompressed. Receive includes MessagePack decoding; apply excludes it. Document size follows complete acknowledgement exchange. Memory estimates include native allocations and JS array slots, including Footage arrays, for one receiver recreated from that compact checkpoint in a fresh runtime. The author runtime and referenced payload contents are excluded. Preparation, verification, destruction and explicit JS process garbage collection are outside timings.

[Full batch results](benchmark/.results/batch.md).

<!-- END GENERATED:batch:benchmarks -->

#### Text attachments

<!-- BEGIN GENERATED:attachments:benchmarks -->

20 December 2026, 14:37 UTC · local run
Text mode. Application validation: **disabled**. batchFor: **disabled**. Attachment settings are shown per case.

3 runs; median throughput in ops/s. One attachment value per range, not per Frame.

| Frames | Operation        |  disabled |   enabled | single.range |    ranges |
| -----: | ---------------- | --------: | --------: | -----------: | --------: |
|    100 | insert           |    94,197 |   115,777 |      127,654 |   119,290 |
|    100 | replace          |    73,953 |    61,068 |       80,356 |    75,925 |
|    100 | remove           |   101,667 |    74,434 |       87,788 |    90,591 |
|    100 | apply            |   105,897 |   101,561 |      108,958 |    98,763 |
|    100 | sequence         |   353,172 |   321,293 |      283,351 |   169,227 |
|    100 | create           |    78,973 |    65,362 |       63,947 |    65,535 |
|    100 | create.empty     |    57,980 |    61,281 |       52,140 |    54,517 |
|    100 | attachments      | 1,961,122 | 1,623,947 |    1,204,405 |   982,596 |
|    100 | frame.attached   | 1,812,029 | 1,246,823 |    1,239,428 | 1,075,023 |
|    100 | footage.attached | 1,321,717 | 1,153,640 |    1,287,261 |   745,921 |
|   6000 | insert           |   119,838 |   133,412 |      117,905 |    89,059 |
|   6000 | replace          |    87,374 |    84,623 |       71,929 |    56,332 |
|   6000 | remove           |    59,704 |    97,613 |       80,134 |    73,691 |
|   6000 | apply            |    93,249 |   101,104 |      103,970 |    77,469 |
|   6000 | sequence         |   389,126 |   362,083 |      258,933 |    15,412 |
|   6000 | create           |    71,429 |    66,139 |       58,398 |    23,972 |
|   6000 | create.empty     |    72,235 |    49,916 |       58,145 |    52,463 |
|   6000 | attachments      | 2,218,491 |   950,558 |    1,548,875 |   111,279 |
|   6000 | frame.attached   | 1,759,753 | 1,541,733 |    1,090,827 | 1,252,983 |
|   6000 | footage.attached | 1,180,880 | 1,230,455 |      700,992 |    63,849 |

| Frames | Mode         | Estimated KiB | Sequence KiB | Sequence + gzip KiB | Update bytes |
| -----: | ------------ | ------------: | -----------: | ------------------: | -----------: |
|    100 | disabled     |          0.47 |         0.14 |                0.06 |           36 |
|    100 | enabled      |          0.47 |         0.14 |                0.07 |           36 |
|    100 | single.range |          0.48 |         0.14 |                0.07 |           36 |
|    100 | ranges       |          0.95 |         0.16 |                0.08 |           37 |
|   6000 | disabled     |          0.47 |         5.90 |                0.10 |           37 |
|   6000 | enabled      |          0.47 |         5.91 |                0.10 |           37 |
|   6000 | single.range |          0.48 |         5.91 |                0.10 |           37 |
|   6000 | ranges       |         24.73 |         6.10 |                0.12 |           38 |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. Payloads, transport encoding and explicit JS process garbage collection are outside API timings. Memory estimates cover one instance’s native allocation and JS array slots, including Footage arrays. Referenced Footage and attachment payload contents are excluded.

[Full attachment results](benchmark/.results/attachments.md).

<!-- END GENERATED:attachments:benchmarks -->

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

Application validation uses `isValidFootage(index, value, projection)` for each
defined Frame, including its stable index. Undefined slots bypass the predicate.
Changes contain `[index, value?]`. Tuple does not support attachments.

Invalid local edits throw before mutation. Remote application validation rejects
the whole Insertion, packed group or merged Sequence; other Gossip entries may
still apply. The `violation` event carries the original rejected input.
`trustedSequence` bypasses application predicates.

`group()` packs synchronous edits into one Gossip while edits and `change` events
remain immediate. Optional `batchFor` starts a Gossip window at the first edit,
including grouped edits. `destroy()` sends pending Gossip before releasing state.

For synchronization, initialize peers from `tuple.sequence()`, register them
with `merge()` and exchange `gossip` events through `apply()` in both directions.
Actors must be registered before acknowledging removals; `sequence()` discards
fully acknowledged removals. Sequence Cues are `Uint8Array`; preserve them with
a binary-aware serializer or structured clone.

<a id="tuple-benchmarks"></a>

### Benchmarks

<!-- BEGIN GENERATED:tuple:throughput -->

20 December 2026, 14:32 UTC · local run

Application validation: **disabled**. Attachments: **disabled**. batchFor: **disabled**.
3 runs; actual call-weighted throughput, in ops/s. Each case starts from its own warmed fixture.

| Method / case     | 2 capacity<br>2 Frames | 4 capacity<br>4 Frames | 8 capacity<br>8 Frames | 100 capacity<br>100 Frames |
| ----------------- | ---------------------: | ---------------------: | ---------------------: | -------------------------: |
| apply.duplicate   |                352,833 |                399,169 |                517,975 |                    430,650 |
| apply.remove      |                 70,503 |                225,133 |                228,126 |                    396,479 |
| apply.replace     |                191,390 |                258,217 |                236,763 |                    234,923 |
| create.empty      |                129,913 |                160,867 |                177,404 |                    151,409 |
| create.sequence   |                 94,836 |                143,662 |                159,396 |                     39,470 |
| footage           |              1,473,809 |              1,757,708 |              2,055,780 |                    488,202 |
| frame.head        |              5,223,674 |              6,518,755 |              5,367,854 |                  5,320,569 |
| frame.middle      |              3,433,670 |              5,625,242 |              5,787,309 |                  5,815,084 |
| frame.random      |              4,623,532 |              6,191,171 |              6,330,207 |                  5,982,353 |
| frame.sameIndex   |              5,144,519 |              6,407,192 |              6,237,742 |                  5,775,484 |
| frame.tail        |              4,754,244 |              6,657,401 |              5,981,701 |                  6,299,580 |
| group             |                130,785 |                233,673 |                220,996 |                    206,375 |
| insert.random     |                590,903 |                583,720 |                596,434 |                    557,475 |
| length            |              3,984,384 |              6,580,195 |              9,498,946 |                  8,495,715 |
| merge.duplicate   |                570,256 |                662,701 |                491,805 |                     68,212 |
| remove.all        |                 78,857 |                107,099 |                 56,895 |                     21,969 |
| remove.index      |                105,757 |                150,974 |                307,078 |                    384,950 |
| replace.head      |                351,923 |                396,828 |                535,291 |                    502,777 |
| replace.middle    |                249,773 |                493,089 |                520,632 |                    448,743 |
| replace.random    |                421,114 |                394,352 |                432,930 |                    508,080 |
| replace.sameIndex |                423,135 |                503,210 |                357,819 |                    391,013 |
| replace.tail      |                344,443 |                265,991 |                487,013 |                    522,211 |
| sequence          |                535,208 |                913,814 |                748,698 |                    111,499 |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. Preparation, serialization, verification, destruction and explicit JS process garbage collection are outside API timings. Time-limited bursts retain their actual call counts; final states with different call counts are different document sizes.
[Full throughput results](benchmark/.results/tuple-throughput.md).

<!-- END GENERATED:tuple:throughput -->

<!-- BEGIN GENERATED:tuple:lifecycle -->

20 December 2026, 14:32 UTC · local run

Application validation: **disabled**. Attachments: **disabled**. batchFor: **disabled**.
Acknowledged compaction and checkpoint recreation: **enabled**. 3 runs; arithmetic means.

The axis counts edits. Tuple capacity and Value capacity stay fixed; history grows between checkpoint recreations. Frames mean Projection.length, including empty fixed Tuple indices.

#### Capacity: 2

**Editing history**

#### Average throughput during editing to checkpoint (ops/s)

| Method / measurement | 0 edits<br>2 Frames<br>2 retained Insertions<br>0 edits since recreation | 1,000 edits<br>2 Frames<br>1 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>2 Frames<br>2 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>2 Frames<br>1 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>2 Frames<br>2 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>2 Frames<br>2 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>2 Frames<br>1 retained Insertions<br>5,000 edits since recreation |
| -------------------- | -----------------------------------------------------------------------: | -------------------------------------------------------------------------------: | -------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: |
| apply.insert         |                                                                        — |                                                                          199,516 |                                                                          246,191 |                                                                           248,930 |                                                                           259,799 |                                                                           266,803 |                                                                           267,940 |
| apply.remove         |                                                                        — |                                                                          142,312 |                                                                          165,030 |                                                                           176,346 |                                                                           182,597 |                                                                           191,953 |                                                                           193,788 |
| apply.replace        |                                                                        — |                                                                           98,320 |                                                                          126,250 |                                                                           125,504 |                                                                           123,238 |                                                                           128,802 |                                                                           130,029 |
| frame.random         |                                                                        — |                                                                          846,320 |                                                                        1,566,002 |                                                                         1,497,827 |                                                                         1,539,859 |                                                                         1,658,183 |                                                                         1,749,582 |
| insert.random        |                                                                        — |                                                                          173,273 |                                                                          264,041 |                                                                           258,063 |                                                                           262,479 |                                                                           265,916 |                                                                           269,532 |
| remove.random        |                                                                        — |                                                                          126,800 |                                                                          186,281 |                                                                           173,695 |                                                                           165,438 |                                                                           154,715 |                                                                           163,033 |
| replace.random       |                                                                        — |                                                                          124,108 |                                                                          169,419 |                                                                           165,852 |                                                                           168,637 |                                                                           172,493 |                                                                           167,987 |

#### API throughput at checkpoint (ops/s)

| Method / measurement | 0 edits<br>2 Frames<br>2 retained Insertions<br>0 edits since recreation | 1,000 edits<br>2 Frames<br>1 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>2 Frames<br>2 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>2 Frames<br>1 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>2 Frames<br>2 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>2 Frames<br>2 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>2 Frames<br>1 retained Insertions<br>5,000 edits since recreation |
| -------------------- | -----------------------------------------------------------------------: | -------------------------------------------------------------------------------: | -------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: |
| create               |                                                                   32,410 |                                                                           36,749 |                                                                           28,862 |                                                                            31,197 |                                                                            37,683 |                                                                            37,918 |                                                                            36,803 |
| sequence             |                                                                   78,128 |                                                                           10,380 |                                                                            2,445 |                                                                             2,237 |                                                                             2,172 |                                                                             2,469 |                                                                             2,403 |
| footage              |                                                                  165,806 |                                                                          525,794 |                                                                          447,281 |                                                                           530,807 |                                                                           508,418 |                                                                           451,437 |                                                                           627,839 |

#### Codec throughput at checkpoint (ops/s)

| Method / measurement | 0 edits<br>2 Frames<br>2 retained Insertions<br>0 edits since recreation | 1,000 edits<br>2 Frames<br>1 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>2 Frames<br>2 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>2 Frames<br>1 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>2 Frames<br>2 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>2 Frames<br>2 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>2 Frames<br>1 retained Insertions<br>5,000 edits since recreation |
| -------------------- | -----------------------------------------------------------------------: | -------------------------------------------------------------------------------: | -------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: |
| Sequence encode      |                                                                   73,741 |                                                                          217,023 |                                                                          142,206 |                                                                           152,800 |                                                                           199,213 |                                                                           141,270 |                                                                           204,594 |
| Sequence decode      |                                                                  157,220 |                                                                          381,563 |                                                                          303,030 |                                                                           235,922 |                                                                           329,900 |                                                                           375,397 |                                                                           399,791 |
| Sequence load        |                                                                   22,126 |                                                                           10,413 |                                                                            8,623 |                                                                             8,768 |                                                                            11,394 |                                                                             9,354 |                                                                             9,360 |

#### Gossip and Sequence size (KiB)

| Method / measurement           | 0 edits<br>2 Frames<br>2 retained Insertions<br>0 edits since recreation | 1,000 edits<br>2 Frames<br>1 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>2 Frames<br>2 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>2 Frames<br>1 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>2 Frames<br>2 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>2 Frames<br>2 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>2 Frames<br>1 retained Insertions<br>5,000 edits since recreation |
| ------------------------------ | -----------------------------------------------------------------------: | -------------------------------------------------------------------------------: | -------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: |
| Sequence Cues                  |                                                                     0.02 |                                                                             0.02 |                                                                             0.02 |                                                                              0.02 |                                                                              0.02 |                                                                              0.02 |                                                                              0.02 |
| Sequence MessagePack           |                                                                     0.04 |                                                                             0.04 |                                                                             0.06 |                                                                              0.04 |                                                                              0.05 |                                                                              0.06 |                                                                              0.04 |
| Sequence MessagePack + gzip    |                                                                     0.06 |                                                                             0.07 |                                                                             0.08 |                                                                              0.07 |                                                                              0.07 |                                                                              0.08 |                                                                              0.07 |
| Mean Gossip Cues               |                                                                        — |                                                                             0.01 |                                                                             0.01 |                                                                              0.01 |                                                                              0.01 |                                                                              0.01 |                                                                              0.01 |
| Mean Gossip MessagePack        |                                                                        — |                                                                             0.04 |                                                                             0.04 |                                                                              0.04 |                                                                              0.04 |                                                                              0.04 |                                                                              0.04 |
| Mean Gossip MessagePack + gzip |                                                                        — |                                                                             0.06 |                                                                             0.06 |                                                                              0.06 |                                                                              0.06 |                                                                              0.06 |                                                                              0.06 |

#### Estimated library memory (KiB)

| Method / measurement | 0 edits<br>2 Frames<br>2 retained Insertions<br>0 edits since recreation | 1,000 edits<br>2 Frames<br>1 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>2 Frames<br>2 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>2 Frames<br>1 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>2 Frames<br>2 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>2 Frames<br>2 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>2 Frames<br>1 retained Insertions<br>5,000 edits since recreation |
| -------------------- | -----------------------------------------------------------------------: | -------------------------------------------------------------------------------: | -------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: |
| One instance         |                                                                     0.66 |                                                                             0.59 |                                                                             0.70 |                                                                              0.59 |                                                                              0.67 |                                                                              0.70 |                                                                              0.59 |

#### Capacity: 4

**Editing history**

#### Average throughput during editing to checkpoint (ops/s)

| Method / measurement | 0 edits<br>4 Frames<br>4 retained Insertions<br>0 edits since recreation | 1,000 edits<br>4 Frames<br>3 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>4 Frames<br>4 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>4 Frames<br>3 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>4 Frames<br>4 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>4 Frames<br>4 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>4 Frames<br>3 retained Insertions<br>5,000 edits since recreation |
| -------------------- | -----------------------------------------------------------------------: | -------------------------------------------------------------------------------: | -------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: |
| apply.insert         |                                                                        — |                                                                          223,184 |                                                                          177,900 |                                                                           213,702 |                                                                           237,051 |                                                                           253,557 |                                                                           270,078 |
| apply.remove         |                                                                        — |                                                                          155,691 |                                                                          121,136 |                                                                           144,393 |                                                                           157,799 |                                                                           166,219 |                                                                           168,697 |
| apply.replace        |                                                                        — |                                                                          119,553 |                                                                           97,840 |                                                                           115,376 |                                                                           128,868 |                                                                           136,669 |                                                                           142,753 |
| frame.random         |                                                                        — |                                                                          924,774 |                                                                          966,554 |                                                                           984,406 |                                                                         1,114,227 |                                                                         1,256,779 |                                                                         1,386,992 |
| insert.random        |                                                                        — |                                                                          228,861 |                                                                          208,105 |                                                                           221,761 |                                                                           244,145 |                                                                           263,357 |                                                                           285,718 |
| remove.random        |                                                                        — |                                                                          154,325 |                                                                          136,213 |                                                                           149,585 |                                                                           169,101 |                                                                           181,452 |                                                                           195,471 |
| replace.random       |                                                                        — |                                                                          147,830 |                                                                          125,877 |                                                                           134,643 |                                                                           145,708 |                                                                           157,478 |                                                                           169,278 |

#### API throughput at checkpoint (ops/s)

| Method / measurement | 0 edits<br>4 Frames<br>4 retained Insertions<br>0 edits since recreation | 1,000 edits<br>4 Frames<br>3 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>4 Frames<br>4 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>4 Frames<br>3 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>4 Frames<br>4 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>4 Frames<br>4 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>4 Frames<br>3 retained Insertions<br>5,000 edits since recreation |
| -------------------- | -----------------------------------------------------------------------: | -------------------------------------------------------------------------------: | -------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: |
| create               |                                                                   35,930 |                                                                           35,258 |                                                                           36,334 |                                                                            38,000 |                                                                            32,197 |                                                                            32,910 |                                                                            39,553 |
| sequence             |                                                                   92,098 |                                                                           10,229 |                                                                            3,329 |                                                                             2,620 |                                                                             2,334 |                                                                             2,382 |                                                                             2,594 |
| footage              |                                                                  242,939 |                                                                          434,641 |                                                                          520,299 |                                                                           530,994 |                                                                           465,920 |                                                                           585,689 |                                                                           499,513 |

#### Codec throughput at checkpoint (ops/s)

| Method / measurement | 0 edits<br>4 Frames<br>4 retained Insertions<br>0 edits since recreation | 1,000 edits<br>4 Frames<br>3 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>4 Frames<br>4 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>4 Frames<br>3 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>4 Frames<br>4 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>4 Frames<br>4 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>4 Frames<br>3 retained Insertions<br>5,000 edits since recreation |
| -------------------- | -----------------------------------------------------------------------: | -------------------------------------------------------------------------------: | -------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: |
| Sequence encode      |                                                                  104,896 |                                                                          227,961 |                                                                          219,068 |                                                                           216,954 |                                                                           157,408 |                                                                           200,053 |                                                                           177,392 |
| Sequence decode      |                                                                  189,672 |                                                                          347,749 |                                                                          363,622 |                                                                           401,338 |                                                                           281,025 |                                                                           392,720 |                                                                           361,919 |
| Sequence load        |                                                                   23,428 |                                                                           10,835 |                                                                           10,852 |                                                                            11,498 |                                                                             8,911 |                                                                             6,590 |                                                                             9,646 |

#### Gossip and Sequence size (KiB)

| Method / measurement           | 0 edits<br>4 Frames<br>4 retained Insertions<br>0 edits since recreation | 1,000 edits<br>4 Frames<br>3 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>4 Frames<br>4 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>4 Frames<br>3 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>4 Frames<br>4 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>4 Frames<br>4 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>4 Frames<br>3 retained Insertions<br>5,000 edits since recreation |
| ------------------------------ | -----------------------------------------------------------------------: | -------------------------------------------------------------------------------: | -------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: |
| Sequence Cues                  |                                                                     0.02 |                                                                             0.02 |                                                                             0.03 |                                                                              0.02 |                                                                              0.03 |                                                                              0.03 |                                                                              0.02 |
| Sequence MessagePack           |                                                                     0.05 |                                                                             0.06 |                                                                             0.07 |                                                                              0.06 |                                                                              0.06 |                                                                              0.07 |                                                                              0.06 |
| Sequence MessagePack + gzip    |                                                                     0.07 |                                                                             0.08 |                                                                             0.09 |                                                                              0.08 |                                                                              0.09 |                                                                              0.09 |                                                                              0.08 |
| Mean Gossip Cues               |                                                                        — |                                                                             0.01 |                                                                             0.01 |                                                                              0.01 |                                                                              0.01 |                                                                              0.01 |                                                                              0.01 |
| Mean Gossip MessagePack        |                                                                        — |                                                                             0.04 |                                                                             0.04 |                                                                              0.04 |                                                                              0.04 |                                                                              0.04 |                                                                              0.04 |
| Mean Gossip MessagePack + gzip |                                                                        — |                                                                             0.06 |                                                                             0.06 |                                                                              0.06 |                                                                              0.06 |                                                                              0.06 |                                                                              0.06 |

#### Estimated library memory (KiB)

| Method / measurement | 0 edits<br>4 Frames<br>4 retained Insertions<br>0 edits since recreation | 1,000 edits<br>4 Frames<br>3 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>4 Frames<br>4 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>4 Frames<br>3 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>4 Frames<br>4 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>4 Frames<br>4 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>4 Frames<br>3 retained Insertions<br>5,000 edits since recreation |
| -------------------- | -----------------------------------------------------------------------: | -------------------------------------------------------------------------------: | -------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: |
| One instance         |                                                                     0.84 |                                                                             0.74 |                                                                             0.88 |                                                                              0.74 |                                                                              0.85 |                                                                              0.88 |                                                                              0.74 |

#### Capacity: 8

**Editing history**

#### Average throughput during editing to checkpoint (ops/s)

| Method / measurement | 0 edits<br>8 Frames<br>8 retained Insertions<br>0 edits since recreation | 1,000 edits<br>8 Frames<br>7 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>8 Frames<br>8 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>8 Frames<br>7 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>8 Frames<br>8 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>8 Frames<br>8 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>8 Frames<br>7 retained Insertions<br>5,000 edits since recreation |
| -------------------- | -----------------------------------------------------------------------: | -------------------------------------------------------------------------------: | -------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: |
| apply.insert         |                                                                        — |                                                                          215,549 |                                                                          213,184 |                                                                           235,187 |                                                                           257,072 |                                                                           269,732 |                                                                           280,037 |
| apply.remove         |                                                                        — |                                                                          160,267 |                                                                          156,172 |                                                                           164,787 |                                                                           180,725 |                                                                           172,260 |                                                                           182,158 |
| apply.replace        |                                                                        — |                                                                          122,798 |                                                                          112,321 |                                                                           126,271 |                                                                           134,620 |                                                                           142,510 |                                                                           148,409 |
| frame.random         |                                                                        — |                                                                          927,960 |                                                                        1,212,520 |                                                                         1,115,350 |                                                                         1,212,126 |                                                                         1,349,891 |                                                                         1,461,978 |
| insert.random        |                                                                        — |                                                                          224,745 |                                                                          205,631 |                                                                           198,518 |                                                                           205,088 |                                                                           213,847 |                                                                           226,644 |
| remove.random        |                                                                        — |                                                                          137,963 |                                                                          166,746 |                                                                           168,462 |                                                                           170,602 |                                                                           178,332 |                                                                           189,357 |
| replace.random       |                                                                        — |                                                                          113,144 |                                                                          141,745 |                                                                           135,577 |                                                                           148,558 |                                                                           156,075 |                                                                           161,353 |

#### API throughput at checkpoint (ops/s)

| Method / measurement | 0 edits<br>8 Frames<br>8 retained Insertions<br>0 edits since recreation | 1,000 edits<br>8 Frames<br>7 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>8 Frames<br>8 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>8 Frames<br>7 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>8 Frames<br>8 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>8 Frames<br>8 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>8 Frames<br>7 retained Insertions<br>5,000 edits since recreation |
| -------------------- | -----------------------------------------------------------------------: | -------------------------------------------------------------------------------: | -------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: |
| create               |                                                                   30,005 |                                                                           39,791 |                                                                           29,142 |                                                                            36,040 |                                                                            25,908 |                                                                            36,582 |                                                                            39,177 |
| sequence             |                                                                   86,281 |                                                                           10,711 |                                                                            3,037 |                                                                             2,486 |                                                                             1,876 |                                                                             2,321 |                                                                             2,583 |
| footage              |                                                                  209,275 |                                                                          582,071 |                                                                          538,446 |                                                                           525,866 |                                                                           389,831 |                                                                           495,430 |                                                                           556,391 |

#### Codec throughput at checkpoint (ops/s)

| Method / measurement | 0 edits<br>8 Frames<br>8 retained Insertions<br>0 edits since recreation | 1,000 edits<br>8 Frames<br>7 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>8 Frames<br>8 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>8 Frames<br>7 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>8 Frames<br>8 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>8 Frames<br>8 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>8 Frames<br>7 retained Insertions<br>5,000 edits since recreation |
| -------------------- | -----------------------------------------------------------------------: | -------------------------------------------------------------------------------: | -------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: |
| Sequence encode      |                                                                   83,107 |                                                                          227,503 |                                                                          141,967 |                                                                           209,091 |                                                                            90,696 |                                                                           182,089 |                                                                           207,977 |
| Sequence decode      |                                                                  116,142 |                                                                          376,481 |                                                                          258,644 |                                                                           355,829 |                                                                           263,116 |                                                                           337,925 |                                                                           388,889 |
| Sequence load        |                                                                   24,641 |                                                                           10,964 |                                                                            8,746 |                                                                             9,882 |                                                                             8,332 |                                                                             9,742 |                                                                             9,189 |

#### Gossip and Sequence size (KiB)

| Method / measurement           | 0 edits<br>8 Frames<br>8 retained Insertions<br>0 edits since recreation | 1,000 edits<br>8 Frames<br>7 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>8 Frames<br>8 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>8 Frames<br>7 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>8 Frames<br>8 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>8 Frames<br>8 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>8 Frames<br>7 retained Insertions<br>5,000 edits since recreation |
| ------------------------------ | -----------------------------------------------------------------------: | -------------------------------------------------------------------------------: | -------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: |
| Sequence Cues                  |                                                                     0.03 |                                                                             0.04 |                                                                             0.05 |                                                                              0.04 |                                                                              0.04 |                                                                              0.05 |                                                                              0.04 |
| Sequence MessagePack           |                                                                     0.07 |                                                                             0.08 |                                                                             0.10 |                                                                              0.08 |                                                                              0.09 |                                                                              0.10 |                                                                              0.08 |
| Sequence MessagePack + gzip    |                                                                     0.09 |                                                                             0.11 |                                                                             0.12 |                                                                              0.11 |                                                                              0.11 |                                                                              0.12 |                                                                              0.11 |
| Mean Gossip Cues               |                                                                        — |                                                                             0.01 |                                                                             0.01 |                                                                              0.01 |                                                                              0.01 |                                                                              0.01 |                                                                              0.01 |
| Mean Gossip MessagePack        |                                                                        — |                                                                             0.04 |                                                                             0.04 |                                                                              0.04 |                                                                              0.04 |                                                                              0.04 |                                                                              0.04 |
| Mean Gossip MessagePack + gzip |                                                                        — |                                                                             0.06 |                                                                             0.06 |                                                                              0.06 |                                                                              0.06 |                                                                              0.06 |                                                                              0.06 |

#### Estimated library memory (KiB)

| Method / measurement | 0 edits<br>8 Frames<br>8 retained Insertions<br>0 edits since recreation | 1,000 edits<br>8 Frames<br>7 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>8 Frames<br>8 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>8 Frames<br>7 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>8 Frames<br>8 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>8 Frames<br>8 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>8 Frames<br>7 retained Insertions<br>5,000 edits since recreation |
| -------------------- | -----------------------------------------------------------------------: | -------------------------------------------------------------------------------: | -------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: |
| One instance         |                                                                     1.20 |                                                                             1.15 |                                                                             1.23 |                                                                              1.15 |                                                                              1.21 |                                                                              1.23 |                                                                              1.15 |

#### Capacity: 100

**Editing history**

#### Average throughput during editing to checkpoint (ops/s)

| Method / measurement | 0 edits<br>100 Frames<br>100 retained Insertions<br>0 edits since recreation | 1,000 edits<br>100 Frames<br>99 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>100 Frames<br>100 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>100 Frames<br>99 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>100 Frames<br>100 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>100 Frames<br>100 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>100 Frames<br>99 retained Insertions<br>5,000 edits since recreation |
| -------------------- | ---------------------------------------------------------------------------: | ----------------------------------------------------------------------------------: | -----------------------------------------------------------------------------------: | -----------------------------------------------------------------------------------: | ------------------------------------------------------------------------------------: | ------------------------------------------------------------------------------------: | -----------------------------------------------------------------------------------: |
| apply.insert         |                                                                            — |                                                                             238,237 |                                                                              184,605 |                                                                              189,536 |                                                                               217,456 |                                                                               239,611 |                                                                              256,644 |
| apply.remove         |                                                                            — |                                                                             165,253 |                                                                              142,563 |                                                                              163,012 |                                                                               179,498 |                                                                               189,750 |                                                                              199,972 |
| apply.replace        |                                                                            — |                                                                             122,680 |                                                                              101,174 |                                                                              106,291 |                                                                               120,732 |                                                                               132,438 |                                                                              139,376 |
| frame.random         |                                                                            — |                                                                           1,000,392 |                                                                            1,016,975 |                                                                              976,408 |                                                                             1,112,837 |                                                                             1,280,008 |                                                                            1,413,886 |
| insert.random        |                                                                            — |                                                                             239,682 |                                                                              206,319 |                                                                              212,069 |                                                                               242,554 |                                                                               251,582 |                                                                              275,508 |
| remove.random        |                                                                            — |                                                                             160,544 |                                                                              155,133 |                                                                              165,623 |                                                                               185,216 |                                                                               199,765 |                                                                              212,461 |
| replace.random       |                                                                            — |                                                                             163,659 |                                                                              134,309 |                                                                              143,202 |                                                                               157,473 |                                                                               172,003 |                                                                              184,810 |

#### API throughput at checkpoint (ops/s)

| Method / measurement | 0 edits<br>100 Frames<br>100 retained Insertions<br>0 edits since recreation | 1,000 edits<br>100 Frames<br>99 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>100 Frames<br>100 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>100 Frames<br>99 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>100 Frames<br>100 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>100 Frames<br>100 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>100 Frames<br>99 retained Insertions<br>5,000 edits since recreation |
| -------------------- | ---------------------------------------------------------------------------: | ----------------------------------------------------------------------------------: | -----------------------------------------------------------------------------------: | -----------------------------------------------------------------------------------: | ------------------------------------------------------------------------------------: | ------------------------------------------------------------------------------------: | -----------------------------------------------------------------------------------: |
| create               |                                                                       24,824 |                                                                              25,384 |                                                                               22,655 |                                                                               22,560 |                                                                                24,633 |                                                                                25,479 |                                                                               22,546 |
| sequence             |                                                                       34,620 |                                                                               8,042 |                                                                                2,865 |                                                                                2,253 |                                                                                 2,360 |                                                                                 2,456 |                                                                                2,348 |
| footage              |                                                                      127,756 |                                                                             176,953 |                                                                              151,924 |                                                                              158,800 |                                                                               162,153 |                                                                               175,214 |                                                                              132,160 |

#### Codec throughput at checkpoint (ops/s)

| Method / measurement | 0 edits<br>100 Frames<br>100 retained Insertions<br>0 edits since recreation | 1,000 edits<br>100 Frames<br>99 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>100 Frames<br>100 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>100 Frames<br>99 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>100 Frames<br>100 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>100 Frames<br>100 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>100 Frames<br>99 retained Insertions<br>5,000 edits since recreation |
| -------------------- | ---------------------------------------------------------------------------: | ----------------------------------------------------------------------------------: | -----------------------------------------------------------------------------------: | -----------------------------------------------------------------------------------: | ------------------------------------------------------------------------------------: | ------------------------------------------------------------------------------------: | -----------------------------------------------------------------------------------: |
| Sequence encode      |                                                                       50,446 |                                                                              84,995 |                                                                              111,122 |                                                                              113,095 |                                                                               126,313 |                                                                               131,826 |                                                                               99,640 |
| Sequence decode      |                                                                       23,270 |                                                                             108,226 |                                                                              122,502 |                                                                               80,577 |                                                                               118,991 |                                                                               141,409 |                                                                              110,215 |
| Sequence load        |                                                                       12,377 |                                                                              11,975 |                                                                                7,559 |                                                                                8,022 |                                                                                 8,855 |                                                                                 7,904 |                                                                                7,442 |

#### Gossip and Sequence size (KiB)

| Method / measurement           | 0 edits<br>100 Frames<br>100 retained Insertions<br>0 edits since recreation | 1,000 edits<br>100 Frames<br>99 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>100 Frames<br>100 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>100 Frames<br>99 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>100 Frames<br>100 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>100 Frames<br>100 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>100 Frames<br>99 retained Insertions<br>5,000 edits since recreation |
| ------------------------------ | ---------------------------------------------------------------------------: | ----------------------------------------------------------------------------------: | -----------------------------------------------------------------------------------: | -----------------------------------------------------------------------------------: | ------------------------------------------------------------------------------------: | ------------------------------------------------------------------------------------: | -----------------------------------------------------------------------------------: |
| Sequence Cues                  |                                                                         0.30 |                                                                                0.38 |                                                                                 0.41 |                                                                                 0.40 |                                                                                  0.40 |                                                                                  0.41 |                                                                                 0.40 |
| Sequence MessagePack           |                                                                         0.43 |                                                                                0.63 |                                                                                 0.73 |                                                                                 0.72 |                                                                                  0.72 |                                                                                  0.73 |                                                                                 0.72 |
| Sequence MessagePack + gzip    |                                                                         0.34 |                                                                                0.52 |                                                                                 0.60 |                                                                                 0.57 |                                                                                  0.57 |                                                                                  0.58 |                                                                                 0.57 |
| Mean Gossip Cues               |                                                                            — |                                                                                0.01 |                                                                                 0.01 |                                                                                 0.01 |                                                                                  0.01 |                                                                                  0.01 |                                                                                 0.01 |
| Mean Gossip MessagePack        |                                                                            — |                                                                                0.04 |                                                                                 0.04 |                                                                                 0.04 |                                                                                  0.04 |                                                                                  0.04 |                                                                                 0.04 |
| Mean Gossip MessagePack + gzip |                                                                            — |                                                                                0.06 |                                                                                 0.06 |                                                                                 0.06 |                                                                                  0.06 |                                                                                  0.06 |                                                                                 0.06 |

#### Estimated library memory (KiB)

| Method / measurement | 0 edits<br>100 Frames<br>100 retained Insertions<br>0 edits since recreation | 1,000 edits<br>100 Frames<br>99 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>100 Frames<br>100 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>100 Frames<br>99 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>100 Frames<br>100 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>100 Frames<br>100 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>100 Frames<br>99 retained Insertions<br>5,000 edits since recreation |
| -------------------- | ---------------------------------------------------------------------------: | ----------------------------------------------------------------------------------: | -----------------------------------------------------------------------------------: | -----------------------------------------------------------------------------------: | ------------------------------------------------------------------------------------: | ------------------------------------------------------------------------------------: | -----------------------------------------------------------------------------------: |
| One instance         |                                                                        10.03 |                                                                               10.07 |                                                                                10.16 |                                                                                10.07 |                                                                                 10.13 |                                                                                 10.16 |                                                                                10.07 |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz.
API timings use a persistent Wasm singleton and exclude peer synchronization, codec probes and explicit JS process garbage collection. Memory is sampled from one separately hydrated owner in a fresh isolated runtime. Load includes MessagePack decoding and construction. Gossip sizes include actual messages and acknowledgements, encoded individually. Memory includes native allocations and JS containers, including Footage array slots; referenced application data is excluded, while Text includes its UTF-16 content.
[Full lifecycle results](benchmark/.results/tuple-lifecycle.md) · [Throughput results](benchmark/.results/tuple-throughput.md).

<!-- END GENERATED:tuple:lifecycle -->

#### Gossip and Sequence

<!-- BEGIN GENERATED:tuple:words -->

20 December 2026, 14:35 UTC · local run
Application validation: **disabled**. Attachments: **disabled**. batchFor: **disabled**.

3 runs, 6,000 edits. Median results.

| Workload   | Mode  | Sequence KiB | Sequence + gzip KiB | Mean Gossip B | Encode ops/s | Load ops/s | Receive batches/s |
| ---------- | ----- | -----------: | ------------------: | ------------: | -----------: | ---------: | ----------------: |
| append     | tuple |        29.18 |                5.37 |         38.30 |        2,980 |        320 |                37 |
| prepend    | tuple |        11.78 |                4.91 |         37.31 |        1,529 |        328 |                35 |
| random     | tuple |        46.84 |               27.46 |         45.29 |        4,831 |        326 |                22 |
| concurrent | tuple |        44.50 |               22.90 |         40.98 |        3,078 |        277 |                23 |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. Random and concurrent workloads mix insertion, removal and replacement. Concurrent authors edit independent views. Sizes use MessagePack; updates are encoded individually. Load includes decoding and construction. Receive includes decoding and applying one complete edit batch. Preparation, checks, destruction and explicit JS process garbage collection are outside timings.

[Full Cues results](benchmark/.results/words.md).

<!-- END GENERATED:tuple:words -->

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

Application validation uses `isValidFootage(value, projection)` for a defined
value. Undefined bypasses the predicate and means an empty register. Changes carry
the new value directly. Value does not support attachments.

Invalid local edits throw before mutation. Remote application validation rejects
the whole Insertion, packed group or merged Sequence; other Gossip entries may
still apply. The `violation` event carries the original rejected input.
`trustedSequence` bypasses application predicates.

`group()` packs synchronous edits into one Gossip while edits and `change` events
remain immediate. Optional `batchFor` starts a Gossip window at the first edit,
including grouped edits. `destroy()` sends pending Gossip before releasing state.

For synchronization, initialize peers from `value.sequence()`, register them
with `merge()` and exchange `gossip` events through `apply()` in both directions.
Actors must be registered before acknowledging removals; `sequence()` discards
fully acknowledged removals. Sequence Cues are `Uint8Array`; preserve them with
a binary-aware serializer or structured clone.

<a id="value-benchmarks"></a>

### Benchmarks

<!-- BEGIN GENERATED:value:benchmarks -->

20 December 2026, 14:33 UTC · local run

Application validation: **disabled**. Attachments: **disabled**. batchFor: **disabled**.
Acknowledged compaction and checkpoint recreation: **enabled**. 3 runs; arithmetic means.

The axis counts edits. Tuple capacity and Value capacity stay fixed; history grows between checkpoint recreations. Frames mean Projection.length, including empty fixed Tuple indices.

#### Capacity: 1

**Editing history**

#### Average throughput during editing to checkpoint (ops/s)

| Method / measurement | 0 edits<br>1 Frames<br>1 retained Insertions<br>0 edits since recreation | 1,000 edits<br>0 Frames<br>0 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>1 Frames<br>1 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>0 Frames<br>0 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>1 Frames<br>1 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>1 Frames<br>1 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>0 Frames<br>0 retained Insertions<br>5,000 edits since recreation |
| -------------------- | -----------------------------------------------------------------------: | -------------------------------------------------------------------------------: | -------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: |
| apply.insert         |                                                                        — |                                                                          111,133 |                                                                          107,509 |                                                                           129,185 |                                                                           142,037 |                                                                           157,414 |                                                                           170,183 |
| apply.remove         |                                                                        — |                                                                          116,832 |                                                                          112,455 |                                                                           133,860 |                                                                           149,011 |                                                                           163,267 |                                                                           175,741 |
| apply.replace        |                                                                        — |                                                                           79,575 |                                                                           79,257 |                                                                            95,742 |                                                                            99,075 |                                                                           109,660 |                                                                           119,214 |
| frame                |                                                                        — |                                                                          777,495 |                                                                        1,032,471 |                                                                         1,140,529 |                                                                         1,203,221 |                                                                         1,380,370 |                                                                         1,544,728 |
| insert               |                                                                        — |                                                                          124,263 |                                                                          130,074 |                                                                           139,707 |                                                                           156,247 |                                                                           172,529 |                                                                           184,948 |
| remove               |                                                                        — |                                                                           99,421 |                                                                          119,819 |                                                                           130,576 |                                                                           147,408 |                                                                           163,629 |                                                                           177,650 |
| replace              |                                                                        — |                                                                          114,416 |                                                                          126,127 |                                                                           141,666 |                                                                           156,288 |                                                                           169,312 |                                                                           182,147 |

#### API throughput at checkpoint (ops/s)

| Method / measurement | 0 edits<br>1 Frames<br>1 retained Insertions<br>0 edits since recreation | 1,000 edits<br>0 Frames<br>0 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>1 Frames<br>1 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>0 Frames<br>0 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>1 Frames<br>1 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>1 Frames<br>1 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>0 Frames<br>0 retained Insertions<br>5,000 edits since recreation |
| -------------------- | -----------------------------------------------------------------------: | -------------------------------------------------------------------------------: | -------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: |
| create               |                                                                   11,617 |                                                                           29,773 |                                                                           17,152 |                                                                            25,455 |                                                                            33,561 |                                                                            34,729 |                                                                            30,821 |
| sequence             |                                                                   41,065 |                                                                            7,653 |                                                                            1,684 |                                                                             1,712 |                                                                             1,891 |                                                                             2,253 |                                                                             1,941 |
| footage              |                                                                  181,467 |                                                                          396,825 |                                                                          249,410 |                                                                           704,265 |                                                                           733,586 |                                                                           844,697 |                                                                           803,144 |

#### Codec throughput at checkpoint (ops/s)

| Method / measurement | 0 edits<br>1 Frames<br>1 retained Insertions<br>0 edits since recreation | 1,000 edits<br>0 Frames<br>0 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>1 Frames<br>1 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>0 Frames<br>0 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>1 Frames<br>1 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>1 Frames<br>1 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>0 Frames<br>0 retained Insertions<br>5,000 edits since recreation |
| -------------------- | -----------------------------------------------------------------------: | -------------------------------------------------------------------------------: | -------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: |
| Sequence encode      |                                                                   19,204 |                                                                           79,828 |                                                                           75,340 |                                                                             4,637 |                                                                           129,324 |                                                                           168,651 |                                                                             4,675 |
| Sequence decode      |                                                                   35,798 |                                                                          319,192 |                                                                          133,911 |                                                                           118,328 |                                                                           264,660 |                                                                           313,657 |                                                                           165,139 |
| Sequence load        |                                                                    4,470 |                                                                           11,468 |                                                                            7,479 |                                                                             9,447 |                                                                            12,074 |                                                                            10,609 |                                                                             8,976 |

#### Gossip and Sequence size (KiB)

| Method / measurement           | 0 edits<br>1 Frames<br>1 retained Insertions<br>0 edits since recreation | 1,000 edits<br>0 Frames<br>0 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>1 Frames<br>1 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>0 Frames<br>0 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>1 Frames<br>1 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>1 Frames<br>1 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>0 Frames<br>0 retained Insertions<br>5,000 edits since recreation |
| ------------------------------ | -----------------------------------------------------------------------: | -------------------------------------------------------------------------------: | -------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: |
| Sequence Cues                  |                                                                     0.01 |                                                                             0.01 |                                                                             0.02 |                                                                              0.01 |                                                                              0.02 |                                                                              0.02 |                                                                              0.01 |
| Sequence MessagePack           |                                                                     0.04 |                                                                             0.03 |                                                                             0.04 |                                                                              0.03 |                                                                              0.04 |                                                                              0.04 |                                                                              0.03 |
| Sequence MessagePack + gzip    |                                                                     0.06 |                                                                             0.05 |                                                                             0.06 |                                                                              0.05 |                                                                              0.06 |                                                                              0.06 |                                                                              0.05 |
| Mean Gossip Cues               |                                                                        — |                                                                             0.01 |                                                                             0.01 |                                                                              0.01 |                                                                              0.01 |                                                                              0.01 |                                                                              0.01 |
| Mean Gossip MessagePack        |                                                                        — |                                                                             0.04 |                                                                             0.04 |                                                                              0.04 |                                                                              0.04 |                                                                              0.04 |                                                                              0.04 |
| Mean Gossip MessagePack + gzip |                                                                        — |                                                                             0.06 |                                                                             0.06 |                                                                              0.06 |                                                                              0.06 |                                                                              0.06 |                                                                              0.06 |

#### Estimated library memory (B)

| Method / measurement | 0 edits<br>1 Frames<br>1 retained Insertions<br>0 edits since recreation | 1,000 edits<br>0 Frames<br>0 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>1 Frames<br>1 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>0 Frames<br>0 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>1 Frames<br>1 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>1 Frames<br>1 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>0 Frames<br>0 retained Insertions<br>5,000 edits since recreation |
| -------------------- | -----------------------------------------------------------------------: | -------------------------------------------------------------------------------: | -------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: |
| One instance         |                                                                   584.00 |                                                                           424.00 |                                                                           584.00 |                                                                            424.00 |                                                                            584.00 |                                                                            584.00 |                                                                            424.00 |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz.
API timings use a persistent Wasm singleton and exclude peer synchronization, codec probes and explicit JS process garbage collection. Memory is sampled from one separately hydrated owner in a fresh isolated runtime. Load includes MessagePack decoding and construction. Gossip sizes include actual messages and acknowledgements, encoded individually. Memory includes native allocations and JS containers, including Footage array slots; referenced application data is excluded, while Text includes its UTF-16 content.
[Full lifecycle results](benchmark/.results/value-lifecycle.md) · [Throughput results](benchmark/.results/value-throughput.md).

<!-- END GENERATED:value:benchmarks -->

#### Independent throughput

<!-- BEGIN GENERATED:value:throughput -->

20 December 2026, 14:33 UTC · local run

Application validation: **disabled**. Attachments: **disabled**. batchFor: **disabled**.
3 runs; actual call-weighted throughput, in ops/s. Each case starts from its own warmed fixture.

| Method / case     | 1 capacity<br>1 Frames |
| ----------------- | ---------------------: |
| apply.duplicate   |                336,547 |
| apply.remove      |                120,591 |
| apply.replace     |                189,465 |
| create.empty      |                113,553 |
| create.sequence   |                132,846 |
| footage           |              2,131,400 |
| frame.head        |              7,968,372 |
| frame.middle      |              4,220,478 |
| frame.random      |              5,920,695 |
| frame.sameIndex   |              6,362,121 |
| frame.tail        |              5,811,213 |
| group             |                185,590 |
| insert.random     |                344,441 |
| length            |              4,831,744 |
| merge.duplicate   |                595,493 |
| remove.index      |                190,027 |
| replace.head      |                324,196 |
| replace.middle    |                217,262 |
| replace.random    |                368,641 |
| replace.sameIndex |                338,524 |
| replace.tail      |                329,498 |
| sequence          |                737,287 |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. Preparation, serialization, verification, destruction and explicit JS process garbage collection are outside API timings. Time-limited bursts retain their actual call counts; final states with different call counts are different document sizes.
[Full throughput results](benchmark/.results/value-throughput.md).

<!-- END GENERATED:value:throughput -->

#### Gossip and Sequence

<!-- BEGIN GENERATED:value:words -->

20 December 2026, 14:35 UTC · local run
Application validation: **disabled**. Attachments: **disabled**. batchFor: **disabled**.

3 runs, 6,000 edits. Median results.

| Workload   | Mode  | Sequence KiB | Sequence + gzip KiB | Mean Gossip B | Encode ops/s | Load ops/s | Receive batches/s |
| ---------- | ----- | -----------: | ------------------: | ------------: | -----------: | ---------: | ----------------: |
| append     | value |        62.31 |               23.01 |         55.61 |        7,549 |        222 |                20 |
| prepend    | value |        62.31 |               23.01 |         55.61 |        4,182 |        179 |                18 |
| random     | value |        44.73 |               18.31 |         49.61 |        5,326 |        275 |                25 |
| concurrent | value |        61.24 |               24.00 |         52.15 |        3,784 |        200 |                20 |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. Random and concurrent workloads mix insertion, removal and replacement. Concurrent authors edit independent views. Sizes use MessagePack; updates are encoded individually. Load includes decoding and construction. Receive includes decoding and applying one complete edit batch. Preparation, checks, destruction and explicit JS process garbage collection are outside timings.

[Full Cues results](benchmark/.results/words.md).

<!-- END GENERATED:value:words -->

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

20 December 2026, 13:37 UTC · local run

The latest verification passed 615 Vitest tests and 342 compatibility checks.
The configured 100% coverage threshold is met (100% statements, 100% branches, 100% functions, 100% lines).
See the [test suites](test/README.md) and
[automated test report](https://sovereignbase.dev/sequencer/tests/).

### Works everywhere where JavaScript and Wasm works

20 December 2026, 13:37 UTC · local run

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
