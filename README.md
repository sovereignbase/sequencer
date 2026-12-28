<!-- BEGIN GENERATED:badges -->

[![npm](https://img.shields.io/npm/v/@sovereignbase/sequencer)](https://www.npmjs.com/package/@sovereignbase/sequencer)
[![JSR](https://jsr.io/badges/@sovereignbase/sequencer)](https://jsr.io/@sovereignbase/sequencer)
[![CI](https://github.com/sovereignbase/sequencer/actions/workflows/ci.yaml/badge.svg?branch=refactor%2Fsimplify-public-api)](https://github.com/sovereignbase/sequencer/actions/workflows/ci.yaml?query=branch%3Arefactor%2Fsimplify-public-api)
[![Coverage](https://codecov.io/gh/sovereignbase/sequencer/branch/refactor%2Fsimplify-public-api/graph/badge.svg)](https://app.codecov.io/gh/sovereignbase/sequencer/tree/refactor%2Fsimplify-public-api)
[![License](https://img.shields.io/static/v1?label=License&message=Apache-2.0&color=blue)](https://github.com/sovereignbase/sequencer/blob/refactor%2Fsimplify-public-api/LICENSE)

<!-- END GENERATED:badges -->

# Sequencer

Provides a total order guarantee for distributed editing. It enables independently operating agents to concurrently edit a shared data structure and eventually converge on the same state without relying on network arrival order or perfectly synchronized clocks.

## Features

<!-- BEGIN GENERATED:benchmark:bundle -->

### Moderate bundle size 📦

| Format   | Bundle | Minified | Minified + gzip |
| :------- | -----: | -------: | --------------: |
| ESM      | 233 kB |   180 kB |         62.3 kB |
| CommonJS | 233 kB |   180 kB |         62.4 kB |

20 December 2026, 20:19 UTC · Local run · $`npm run bench:bundle`
<br>
<sub>Bundled and minified using tsdown. All measurements include WASM and external dependencies.</sub>

<!-- END GENERATED:benchmark:bundle -->

<!-- BEGIN GENERATED:test:compatibility -->

### Works in all runtimes that support WASM and JavaScript 🔀

| Runtime             |                                                    Tests passed |
| :------------------ | --------------------------------------------------------------: |
| Node.js (ESM & CJS) |                                                           38/38 |
| Deno (ESM & CJS)    |                                                           38/38 |
| Bun (ESM & CJS)     |                                                           38/38 |
| Edge Runtime        |                                                           38/38 |
| workerd             |                                                           38/38 |
| Chromium            |                                                           38/38 |
| Firefox             | 0/1 (1 failed) — matching Playwright browser binary unavailable |
| WebKit              |                                                           38/38 |

20 December 2026, 20:24 UTC · Local run · $`npm run test:compatibility`
<br>
<sub>Each runtime is tested against the same suite covering all public Projection methods.</sub>

<!-- END GENERATED:test:compatibility -->

<!-- BEGIN GENERATED:benchmark:summary -->

### No ever growing history

| Runtime             |                                               benchmarks passed |
| :------------------ | --------------------------------------------------------------: |
| Node.js (ESM & CJS) |                                                           38/38 |
| Deno (ESM & CJS)    |                                                           38/38 |
| Bun (ESM & CJS)     |                                                           38/38 |
| Edge Runtime        |                                                           38/38 |
| workerd             |                                                           38/38 |
| Chromium            |                                                           38/38 |
| Firefox             | 0/1 (1 failed) — matching Playwright browser binary unavailable |
| WebKit              |                                                           38/38 |

20 December 2026, 20:24 UTC · Local run · $`npm run benchmark:summary`
<br>
<sub>Each runtime is tested against the same suite covering all public Projection methods.</sub>

<!-- END GENERATED:benchmark:summary -->

## Contents

- [Map mode](#map-mode) · [Usage](#map-usage) · [Benchmarks](#map-benchmarks)
- [List mode](#list-mode) · [Usage](#list-usage) · [Benchmarks](#list-benchmarks)
- [Text mode](#text-mode) · [Usage](#text-usage) · [Benchmarks](#text-benchmarks)
- [Tuple mode](#tuple-mode) · [Usage](#tuple-usage) · [Benchmarks](#tuple-benchmarks)
- [Value mode](#value-mode) · [Usage](#value-usage) · [Benchmarks](#value-benchmarks)
- [Errors](#errors) · [Tests](#tests) · [Credits](#credits) · [License](#license)

Size and memory usage are measured in bytes (B), and time in seconds (s).
All values are automatically scaled using SI prefixes and displayed with up to
three significant figures.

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

20 December 2026, 16:35 UTC · Local run

Application validation: **disabled**. Attachments: **disabled**. batchFor: **disabled**.
Acknowledged compaction and checkpoint recreation: **enabled**. 3 runs; arithmetic means.

The axis counts visible workload Strips or Map entries. Headers also show visible Frames and retained snapshot Insertions.

**↑ Scale up**

#### Average throughput during editing to checkpoint (Hz)

| Method / measurement | 0 entries<br>0 Frames<br>0 retained Insertions<br>0 edits since recreation | 1,000 entries<br>1,000 Frames<br>1,000 retained Insertions<br>7,000 edits since recreation | 5,000 entries<br>5,000 Frames<br>5,000 retained Insertions<br>28,000 edits since recreation | 6,000 entries<br>6,000 Frames<br>6,000 retained Insertions<br>7,000 edits since recreation |
| -------------------- | -------------------------------------------------------------------------: | -----------------------------------------------------------------------------------------: | ------------------------------------------------------------------------------------------: | -----------------------------------------------------------------------------------------: |
| apply.insert         |                                                                          — |                                                                                    171 kHz |                                                                                     229 kHz |                                                                                    235 kHz |
| apply.remove         |                                                                          — |                                                                                    150 kHz |                                                                                     205 kHz |                                                                                    213 kHz |
| apply.replace        |                                                                          — |                                                                                    121 kHz |                                                                                     139 kHz |                                                                                    146 kHz |
| frame.random         |                                                                          — |                                                                                    626 kHz |                                                                                     860 kHz |                                                                                    890 kHz |
| insert               |                                                                          — |                                                                                    193 kHz |                                                                                     211 kHz |                                                                                    226 kHz |
| insert.random        |                                                                          — |                                                                                    209 kHz |                                                                                     254 kHz |                                                                                    267 kHz |
| remove.random        |                                                                          — |                                                                                    170 kHz |                                                                                     191 kHz |                                                                                    205 kHz |
| replace.random       |                                                                          — |                                                                                    173 kHz |                                                                                     204 kHz |                                                                                    213 kHz |

#### API throughput at checkpoint (Hz)

| Method / measurement | 0 entries<br>0 Frames<br>0 retained Insertions<br>0 edits since recreation | 1,000 entries<br>1,000 Frames<br>1,000 retained Insertions<br>7,000 edits since recreation | 5,000 entries<br>5,000 Frames<br>5,000 retained Insertions<br>28,000 edits since recreation | 6,000 entries<br>6,000 Frames<br>6,000 retained Insertions<br>7,000 edits since recreation |
| -------------------- | -------------------------------------------------------------------------: | -----------------------------------------------------------------------------------------: | ------------------------------------------------------------------------------------------: | -----------------------------------------------------------------------------------------: |
| project              |                                                                   32.2 kHz |                                                                                   2.89 kHz |                                                                                      629 Hz |                                                                                     646 Hz |
| sequence             |                                                                    119 kHz |                                                                                   1.32 kHz |                                                                                      292 Hz |                                                                                     741 Hz |
| footage              |                                                                    403 kHz |                                                                                   6.38 kHz |                                                                                    1.62 kHz |                                                                                    3.6 kHz |

#### Codec throughput at checkpoint (Hz)

| Method / measurement | 0 entries<br>0 Frames<br>0 retained Insertions<br>0 edits since recreation | 1,000 entries<br>1,000 Frames<br>1,000 retained Insertions<br>7,000 edits since recreation | 5,000 entries<br>5,000 Frames<br>5,000 retained Insertions<br>28,000 edits since recreation | 6,000 entries<br>6,000 Frames<br>6,000 retained Insertions<br>7,000 edits since recreation |
| -------------------- | -------------------------------------------------------------------------: | -----------------------------------------------------------------------------------------: | ------------------------------------------------------------------------------------------: | -----------------------------------------------------------------------------------------: |
| Sequence encode      |                                                                   71.6 kHz |                                                                                   3.37 kHz |                                                                                    2.08 kHz |                                                                                   2.25 kHz |
| Sequence decode      |                                                                    130 kHz |                                                                                   13.7 kHz |                                                                                    6.86 kHz |                                                                                   6.38 kHz |
| Sequence load        |                                                                   22.3 kHz |                                                                                   2.09 kHz |                                                                                      539 Hz |                                                                                     564 Hz |

#### Gossip and Sequence size

| Method / measurement           | 0 entries<br>0 Frames<br>0 retained Insertions<br>0 edits since recreation | 1,000 entries<br>1,000 Frames<br>1,000 retained Insertions<br>7,000 edits since recreation | 5,000 entries<br>5,000 Frames<br>5,000 retained Insertions<br>28,000 edits since recreation | 6,000 entries<br>6,000 Frames<br>6,000 retained Insertions<br>7,000 edits since recreation |
| ------------------------------ | -------------------------------------------------------------------------: | -----------------------------------------------------------------------------------------: | ------------------------------------------------------------------------------------------: | -----------------------------------------------------------------------------------------: |
| Sequence Cues                  |                                                                        8 B |                                                                                    5.43 kB |                                                                                     29.5 kB |                                                                                    34.7 kB |
| Sequence MessagePack           |                                                                       36 B |                                                                                      11 kB |                                                                                     59.1 kB |                                                                                    70.3 kB |
| Sequence MessagePack + gzip    |                                                                       56 B |                                                                                    7.63 kB |                                                                                     37.8 kB |                                                                                    46.7 kB |
| Mean Gossip Cues               |                                                                          — |                                                                                     13.4 B |                                                                                      13.8 B |                                                                                     13.8 B |
| Mean Gossip MessagePack        |                                                                          — |                                                                                     44.5 B |                                                                                      45.5 B |                                                                                     45.5 B |
| Mean Gossip MessagePack + gzip |                                                                          — |                                                                                     65.5 B |                                                                                      66.6 B |                                                                                     66.6 B |

#### Estimated library memory

| Method / measurement | 0 entries<br>0 Frames<br>0 retained Insertions<br>0 edits since recreation | 1,000 entries<br>1,000 Frames<br>1,000 retained Insertions<br>7,000 edits since recreation | 5,000 entries<br>5,000 Frames<br>5,000 retained Insertions<br>28,000 edits since recreation | 6,000 entries<br>6,000 Frames<br>6,000 retained Insertions<br>7,000 edits since recreation |
| -------------------- | -------------------------------------------------------------------------: | -----------------------------------------------------------------------------------------: | ------------------------------------------------------------------------------------------: | -----------------------------------------------------------------------------------------: |
| One instance         |                                                                      408 B |                                                                                     111 kB |                                                                                      554 kB |                                                                                     632 kB |

**↓ Scale down**

#### Average throughput during editing to checkpoint (Hz)

| Method / measurement | 5,000 entries<br>5,000 Frames<br>5,000 retained Insertions<br>7,000 edits since recreation | 1,000 entries<br>1,000 Frames<br>1,000 retained Insertions<br>28,000 edits since recreation | 0 entries<br>0 Frames<br>0 retained Insertions<br>6,994 edits since recreation |
| -------------------- | -----------------------------------------------------------------------------------------: | ------------------------------------------------------------------------------------------: | -----------------------------------------------------------------------------: |
| apply.insert         |                                                                                    287 kHz |                                                                                     311 kHz |                                                                        313 kHz |
| apply.remove         |                                                                                    278 kHz |                                                                                     285 kHz |                                                                        289 kHz |
| apply.replace        |                                                                                    206 kHz |                                                                                     208 kHz |                                                                        209 kHz |
| frame.random         |                                                                                    1.3 MHz |                                                                                    1.28 MHz |                                                                       1.26 MHz |
| insert.random        |                                                                                    353 kHz |                                                                                     368 kHz |                                                                        355 kHz |
| remove               |                                                                                    284 kHz |                                                                                     333 kHz |                                                                        342 kHz |
| remove.random        |                                                                                    353 kHz |                                                                                     336 kHz |                                                                        337 kHz |
| replace.random       |                                                                                    269 kHz |                                                                                     264 kHz |                                                                        271 kHz |

#### API throughput at checkpoint (Hz)

| Method / measurement | 5,000 entries<br>5,000 Frames<br>5,000 retained Insertions<br>7,000 edits since recreation | 1,000 entries<br>1,000 Frames<br>1,000 retained Insertions<br>28,000 edits since recreation | 0 entries<br>0 Frames<br>0 retained Insertions<br>6,994 edits since recreation |
| -------------------- | -----------------------------------------------------------------------------------------: | ------------------------------------------------------------------------------------------: | -----------------------------------------------------------------------------: |
| project              |                                                                                     734 Hz |                                                                                    3.14 kHz |                                                                       41.3 kHz |
| sequence             |                                                                                     772 Hz |                                                                                      415 Hz |                                                                       1.97 kHz |
| footage              |                                                                                   4.67 kHz |                                                                                    8.88 kHz |                                                                        245 kHz |

#### Codec throughput at checkpoint (Hz)

| Method / measurement | 5,000 entries<br>5,000 Frames<br>5,000 retained Insertions<br>7,000 edits since recreation | 1,000 entries<br>1,000 Frames<br>1,000 retained Insertions<br>28,000 edits since recreation | 0 entries<br>0 Frames<br>0 retained Insertions<br>6,994 edits since recreation |
| -------------------- | -----------------------------------------------------------------------------------------: | ------------------------------------------------------------------------------------------: | -----------------------------------------------------------------------------: |
| Sequence encode      |                                                                                   2.77 kHz |                                                                                    6.29 kHz |                                                                        232 kHz |
| Sequence decode      |                                                                                   7.62 kHz |                                                                                    15.3 kHz |                                                                        419 kHz |
| Sequence load        |                                                                                     518 Hz |                                                                                    1.45 kHz |                                                                       11.7 kHz |

#### Gossip and Sequence size

| Method / measurement           | 5,000 entries<br>5,000 Frames<br>5,000 retained Insertions<br>7,000 edits since recreation | 1,000 entries<br>1,000 Frames<br>1,000 retained Insertions<br>28,000 edits since recreation | 0 entries<br>0 Frames<br>0 retained Insertions<br>6,994 edits since recreation |
| ------------------------------ | -----------------------------------------------------------------------------------------: | ------------------------------------------------------------------------------------------: | -----------------------------------------------------------------------------: |
| Sequence Cues                  |                                                                                    28.5 kB |                                                                                     5.24 kB |                                                                            9 B |
| Sequence MessagePack           |                                                                                    58.2 kB |                                                                                     11.2 kB |                                                                           37 B |
| Sequence MessagePack + gzip    |                                                                                    37.5 kB |                                                                                     7.62 kB |                                                                           58 B |
| Mean Gossip Cues               |                                                                                     13.1 B |                                                                                      13.5 B |                                                                         13.4 B |
| Mean Gossip MessagePack        |                                                                                     44.1 B |                                                                                      44.5 B |                                                                         44.4 B |
| Mean Gossip MessagePack + gzip |                                                                                     65.3 B |                                                                                        66 B |                                                                         65.9 B |

#### Estimated library memory

| Method / measurement | 5,000 entries<br>5,000 Frames<br>5,000 retained Insertions<br>7,000 edits since recreation | 1,000 entries<br>1,000 Frames<br>1,000 retained Insertions<br>28,000 edits since recreation | 0 entries<br>0 Frames<br>0 retained Insertions<br>6,994 edits since recreation |
| -------------------- | -----------------------------------------------------------------------------------------: | ------------------------------------------------------------------------------------------: | -----------------------------------------------------------------------------: |
| One instance         |                                                                                     553 kB |                                                                                      111 kB |                                                                          416 B |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz.
API timings use a persistent Wasm singleton and exclude peer synchronization, codec probes and explicit JS process garbage collection. Memory is sampled from one separately hydrated owner in a fresh isolated runtime. Load includes MessagePack decoding and construction. Gossip sizes include actual messages and acknowledgements, encoded individually. Memory includes native allocations and JS containers, including Footage array slots; referenced application data is excluded, while Text includes its UTF-16 content.
[Full lifecycle results](benchmark/.results/map-lifecycle.md) · [Throughput results](benchmark/.results/map-throughput.md).

<!-- END GENERATED:map:benchmarks -->

#### Independent throughput

<!-- BEGIN GENERATED:map:throughput -->

20 December 2026, 16:35 UTC · Local run

Application validation: **disabled**. Attachments: **disabled**. batchFor: **disabled**.
3 runs; actual call-weighted throughput, in Hz. Each case starts from its own warmed fixture.
25 ms warmup; at least 100 ms measured API time per case.

| Method / case     | 8 keys<br>8 Frames | 1,000 keys<br>1,000 Frames | 6,000 keys<br>6,000 Frames |
| ----------------- | -----------------: | -------------------------: | -------------------------: |
| apply.duplicate   |            373 kHz |                    408 kHz |                    433 kHz |
| apply.insert      |            239 kHz |                    266 kHz |                    271 kHz |
| apply.remove      |            351 kHz |                    483 kHz |                    409 kHz |
| apply.replace     |            235 kHz |                    258 kHz |                    266 kHz |
| attachments       |           2.66 MHz |                   47.8 kHz |                   7.49 kHz |
| project.empty     |            152 kHz |                    190 kHz |                   96.3 kHz |
| project.sequence  |            112 kHz |                   5.45 kHz |                     746 Hz |
| footage           |           1.78 MHz |                   31.2 kHz |                   4.75 kHz |
| frame.head        |           9.29 MHz |                    7.5 MHz |                   7.87 MHz |
| frame.middle      |           9.47 MHz |                   7.58 MHz |                   7.91 MHz |
| frame.random      |           8.83 MHz |                   5.94 MHz |                   4.56 MHz |
| frame.sameIndex   |           9.23 MHz |                   7.29 MHz |                   7.85 MHz |
| frame.tail        |           9.08 MHz |                   7.79 MHz |                   8.14 MHz |
| group             |            237 kHz |                    316 kHz |                    307 kHz |
| insert.random     |            443 kHz |                    501 kHz |                    369 kHz |
| length            |             30 MHz |                   35.4 MHz |                   29.5 MHz |
| merge.duplicate   |            455 kHz |                   6.59 kHz |                   1.14 kHz |
| remove.all        |           88.7 kHz |                   1.07 kHz |                     161 Hz |
| remove.index      |            592 kHz |                    577 kHz |                    458 kHz |
| replace.head      |            440 kHz |                    489 kHz |                    428 kHz |
| replace.middle    |            461 kHz |                    464 kHz |                    385 kHz |
| replace.random    |            434 kHz |                    427 kHz |                    384 kHz |
| replace.sameIndex |            415 kHz |                    481 kHz |                    397 kHz |
| replace.tail      |            380 kHz |                    480 kHz |                    399 kHz |
| sequence          |            683 kHz |                   11.2 kHz |                   1.85 kHz |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. Preparation, serialization, verification, destruction and explicit JS process garbage collection are outside API timings. Time-limited bursts retain their actual call counts; final states with different call counts are different document sizes.
[Full throughput results](benchmark/.results/map-throughput.md).

<!-- END GENERATED:map:throughput -->

#### Gossip and Sequence

<!-- BEGIN GENERATED:map:words -->

20 December 2026, 16:42 UTC · Local run
Application validation: **disabled**. Attachments: **disabled**. batchFor: **disabled**.

3 runs, 6,000 edits. Median results.

| Workload   | Mode | Sequence | Sequence + gzip | Mean Gossip | Encode (Hz) | Load (Hz) | Receive batches (Hz) |
| ---------- | ---- | -------: | --------------: | ----------: | ----------: | --------: | -------------------: |
| append     | map  |  92.5 kB |         35.9 kB |      58.4 B |    4.84 kHz |    207 Hz |                23 Hz |
| prepend    | map  |  63.8 kB |         23.6 kB |      58.6 B |    4.72 kHz |    342 Hz |              31.1 Hz |
| random     | map  |    61 kB |         34.4 kB |        53 B |    5.82 kHz |    456 Hz |              32.1 Hz |
| concurrent | map  |  65.3 kB |         34.4 kB |        57 B |    5.58 kHz |    381 Hz |              34.1 Hz |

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

20 December 2026, 16:28 UTC · Local run

Application validation: **disabled**. Attachments: **disabled**. batchFor: **disabled**.
Acknowledged compaction and checkpoint recreation: **enabled**. 3 runs; arithmetic means.

The axis counts visible workload Strips or Map entries. Headers also show visible Frames and retained snapshot Insertions.

**↑ Scale up**

#### Average throughput during editing to checkpoint (Hz)

| Method / measurement | 1,000 Strips<br>50,014 Frames<br>1,000 retained Insertions<br>11,000 edits since recreation | 5,000 Strips<br>250,713 Frames<br>5,000 retained Insertions<br>44,000 edits since recreation | 10,000 Strips<br>504,975 Frames<br>10,000 retained Insertions<br>55,000 edits since recreation | 15,000 Strips<br>756,985 Frames<br>15,000 retained Insertions<br>55,000 edits since recreation | 20,000 Strips<br>1,010,696 Frames<br>20,000 retained Insertions<br>55,000 edits since recreation | 25,000 Strips<br>1,263,188 Frames<br>25,000 retained Insertions<br>55,000 edits since recreation |
| -------------------- | ------------------------------------------------------------------------------------------: | -------------------------------------------------------------------------------------------: | ---------------------------------------------------------------------------------------------: | ---------------------------------------------------------------------------------------------: | -----------------------------------------------------------------------------------------------: | -----------------------------------------------------------------------------------------------: |
| apply.insert         |                                                                                     172 kHz |                                                                                      207 kHz |                                                                                        209 kHz |                                                                                        210 kHz |                                                                                          207 kHz |                                                                                          205 kHz |
| apply.remove         |                                                                                     143 kHz |                                                                                      169 kHz |                                                                                        172 kHz |                                                                                        174 kHz |                                                                                          172 kHz |                                                                                          170 kHz |
| apply.replace        |                                                                                    99.6 kHz |                                                                                      129 kHz |                                                                                        130 kHz |                                                                                        131 kHz |                                                                                          130 kHz |                                                                                          129 kHz |
| frame.head           |                                                                                    2.62 MHz |                                                                                     3.33 MHz |                                                                                       3.48 MHz |                                                                                       3.46 MHz |                                                                                         3.39 MHz |                                                                                         3.31 MHz |
| frame.middle         |                                                                                     352 kHz |                                                                                      532 kHz |                                                                                        557 kHz |                                                                                        545 kHz |                                                                                          521 kHz |                                                                                          507 kHz |
| frame.random         |                                                                                     717 kHz |                                                                                      685 kHz |                                                                                        653 kHz |                                                                                        648 kHz |                                                                                          646 kHz |                                                                                          650 kHz |
| frame.sameIndex      |                                                                                    1.61 MHz |                                                                                     1.08 MHz |                                                                                        979 kHz |                                                                                        961 kHz |                                                                                          940 kHz |                                                                                          932 kHz |
| frame.tail           |                                                                                    1.98 MHz |                                                                                     3.63 MHz |                                                                                       4.05 MHz |                                                                                       4.09 MHz |                                                                                         4.09 MHz |                                                                                         4.07 MHz |
| insert.head          |                                                                                     204 kHz |                                                                                      270 kHz |                                                                                        302 kHz |                                                                                        316 kHz |                                                                                          318 kHz |                                                                                          318 kHz |
| insert.middle        |                                                                                     192 kHz |                                                                                      264 kHz |                                                                                        289 kHz |                                                                                        269 kHz |                                                                                          274 kHz |                                                                                          270 kHz |
| insert.random        |                                                                                     161 kHz |                                                                                      207 kHz |                                                                                        211 kHz |                                                                                        216 kHz |                                                                                          216 kHz |                                                                                          214 kHz |
| insert.sameIndex     |                                                                                     218 kHz |                                                                                      311 kHz |                                                                                        335 kHz |                                                                                        347 kHz |                                                                                          348 kHz |                                                                                          346 kHz |
| insert.tail          |                                                                                     209 kHz |                                                                                      299 kHz |                                                                                        313 kHz |                                                                                        329 kHz |                                                                                          331 kHz |                                                                                          327 kHz |
| remove.head          |                                                                                     170 kHz |                                                                                      225 kHz |                                                                                        213 kHz |                                                                                        230 kHz |                                                                                          237 kHz |                                                                                          240 kHz |
| remove.middle        |                                                                                     155 kHz |                                                                                      212 kHz |                                                                                        222 kHz |                                                                                        235 kHz |                                                                                          241 kHz |                                                                                          239 kHz |
| remove.random        |                                                                                     154 kHz |                                                                                      186 kHz |                                                                                        173 kHz |                                                                                        184 kHz |                                                                                          187 kHz |                                                                                          189 kHz |
| remove.sameIndex     |                                                                                     173 kHz |                                                                                      239 kHz |                                                                                        250 kHz |                                                                                        259 kHz |                                                                                          269 kHz |                                                                                          271 kHz |
| remove.tail          |                                                                                     123 kHz |                                                                                      184 kHz |                                                                                        202 kHz |                                                                                        218 kHz |                                                                                          227 kHz |                                                                                          230 kHz |
| replace.head         |                                                                                     127 kHz |                                                                                      173 kHz |                                                                                        188 kHz |                                                                                        194 kHz |                                                                                          196 kHz |                                                                                          192 kHz |
| replace.middle       |                                                                                     139 kHz |                                                                                      188 kHz |                                                                                        199 kHz |                                                                                        201 kHz |                                                                                          200 kHz |                                                                                          197 kHz |
| replace.random       |                                                                                     118 kHz |                                                                                      154 kHz |                                                                                        160 kHz |                                                                                        164 kHz |                                                                                          162 kHz |                                                                                          161 kHz |
| replace.sameIndex    |                                                                                     147 kHz |                                                                                      189 kHz |                                                                                        197 kHz |                                                                                        199 kHz |                                                                                          199 kHz |                                                                                          198 kHz |
| replace.tail         |                                                                                     133 kHz |                                                                                      193 kHz |                                                                                        204 kHz |                                                                                        207 kHz |                                                                                          205 kHz |                                                                                          204 kHz |

#### API throughput at checkpoint (Hz)

| Method / measurement | 1,000 Strips<br>50,014 Frames<br>1,000 retained Insertions<br>11,000 edits since recreation | 5,000 Strips<br>250,713 Frames<br>5,000 retained Insertions<br>44,000 edits since recreation | 10,000 Strips<br>504,975 Frames<br>10,000 retained Insertions<br>55,000 edits since recreation | 15,000 Strips<br>756,985 Frames<br>15,000 retained Insertions<br>55,000 edits since recreation | 20,000 Strips<br>1,010,696 Frames<br>20,000 retained Insertions<br>55,000 edits since recreation | 25,000 Strips<br>1,263,188 Frames<br>25,000 retained Insertions<br>55,000 edits since recreation |
| -------------------- | ------------------------------------------------------------------------------------------: | -------------------------------------------------------------------------------------------: | ---------------------------------------------------------------------------------------------: | ---------------------------------------------------------------------------------------------: | -----------------------------------------------------------------------------------------------: | -----------------------------------------------------------------------------------------------: |
| project              |                                                                                    4.97 kHz |                                                                                     1.14 kHz |                                                                                         640 Hz |                                                                                         383 Hz |                                                                                           303 Hz |                                                                                           252 Hz |
| sequence             |                                                                                      662 Hz |                                                                                       150 Hz |                                                                                        86.5 Hz |                                                                                          61 Hz |                                                                                            41 Hz |                                                                                          36.5 Hz |
| footage              |                                                                                    1.29 kHz |                                                                                       301 Hz |                                                                                         166 Hz |                                                                                         109 Hz |                                                                                          94.3 Hz |                                                                                          77.2 Hz |

#### Codec throughput at checkpoint (Hz)

| Method / measurement | 1,000 Strips<br>50,014 Frames<br>1,000 retained Insertions<br>11,000 edits since recreation | 5,000 Strips<br>250,713 Frames<br>5,000 retained Insertions<br>44,000 edits since recreation | 10,000 Strips<br>504,975 Frames<br>10,000 retained Insertions<br>55,000 edits since recreation | 15,000 Strips<br>756,985 Frames<br>15,000 retained Insertions<br>55,000 edits since recreation | 20,000 Strips<br>1,010,696 Frames<br>20,000 retained Insertions<br>55,000 edits since recreation | 25,000 Strips<br>1,263,188 Frames<br>25,000 retained Insertions<br>55,000 edits since recreation |
| -------------------- | ------------------------------------------------------------------------------------------: | -------------------------------------------------------------------------------------------: | ---------------------------------------------------------------------------------------------: | ---------------------------------------------------------------------------------------------: | -----------------------------------------------------------------------------------------------: | -----------------------------------------------------------------------------------------------: |
| Sequence encode      |                                                                                      186 Hz |                                                                                      83.9 Hz |                                                                                        41.1 Hz |                                                                                        27.1 Hz |                                                                                          21.9 Hz |                                                                                            17 Hz |
| Sequence decode      |                                                                                      180 Hz |                                                                                        94 Hz |                                                                                        75.9 Hz |                                                                                        57.1 Hz |                                                                                          45.7 Hz |                                                                                          42.5 Hz |
| Sequence load        |                                                                                      175 Hz |                                                                                      93.2 Hz |                                                                                        71.6 Hz |                                                                                        50.8 Hz |                                                                                          41.2 Hz |                                                                                          36.3 Hz |

#### Gossip and Sequence size

| Method / measurement           | 1,000 Strips<br>50,014 Frames<br>1,000 retained Insertions<br>11,000 edits since recreation | 5,000 Strips<br>250,713 Frames<br>5,000 retained Insertions<br>44,000 edits since recreation | 10,000 Strips<br>504,975 Frames<br>10,000 retained Insertions<br>55,000 edits since recreation | 15,000 Strips<br>756,985 Frames<br>15,000 retained Insertions<br>55,000 edits since recreation | 20,000 Strips<br>1,010,696 Frames<br>20,000 retained Insertions<br>55,000 edits since recreation | 25,000 Strips<br>1,263,188 Frames<br>25,000 retained Insertions<br>55,000 edits since recreation |
| ------------------------------ | ------------------------------------------------------------------------------------------: | -------------------------------------------------------------------------------------------: | ---------------------------------------------------------------------------------------------: | ---------------------------------------------------------------------------------------------: | -----------------------------------------------------------------------------------------------: | -----------------------------------------------------------------------------------------------: |
| Sequence Cues                  |                                                                                     6.78 kB |                                                                                      35.2 kB |                                                                                        71.1 kB |                                                                                         109 kB |                                                                                           148 kB |                                                                                           188 kB |
| Sequence MessagePack           |                                                                                      157 kB |                                                                                       787 kB |                                                                                        2.46 MB |                                                                                        3.87 MB |                                                                                          5.19 MB |                                                                                           6.5 MB |
| Sequence MessagePack + gzip    |                                                                                     9.63 kB |                                                                                      47.4 kB |                                                                                         101 kB |                                                                                         153 kB |                                                                                           203 kB |                                                                                           256 kB |
| Mean Gossip Cues               |                                                                                      18.7 B |                                                                                       18.9 B |                                                                                           19 B |                                                                                           19 B |                                                                                             19 B |                                                                                             19 B |
| Mean Gossip MessagePack        |                                                                                       118 B |                                                                                        119 B |                                                                                          136 B |                                                                                          146 B |                                                                                            152 B |                                                                                            155 B |
| Mean Gossip MessagePack + gzip |                                                                                      70.1 B |                                                                                       70.4 B |                                                                                           71 B |                                                                                         71.3 B |                                                                                           71.5 B |                                                                                           71.6 B |

#### Estimated library memory

| Method / measurement | 1,000 Strips<br>50,014 Frames<br>1,000 retained Insertions<br>11,000 edits since recreation | 5,000 Strips<br>250,713 Frames<br>5,000 retained Insertions<br>44,000 edits since recreation | 10,000 Strips<br>504,975 Frames<br>10,000 retained Insertions<br>55,000 edits since recreation | 15,000 Strips<br>756,985 Frames<br>15,000 retained Insertions<br>55,000 edits since recreation | 20,000 Strips<br>1,010,696 Frames<br>20,000 retained Insertions<br>55,000 edits since recreation | 25,000 Strips<br>1,263,188 Frames<br>25,000 retained Insertions<br>55,000 edits since recreation |
| -------------------- | ------------------------------------------------------------------------------------------: | -------------------------------------------------------------------------------------------: | ---------------------------------------------------------------------------------------------: | ---------------------------------------------------------------------------------------------: | -----------------------------------------------------------------------------------------------: | -----------------------------------------------------------------------------------------------: |
| One instance         |                                                                                      571 kB |                                                                                      2.83 MB |                                                                                        5.69 MB |                                                                                        8.62 MB |                                                                                          11.4 MB |                                                                                          14.5 MB |

**↓ Scale down**

#### Average throughput during editing to checkpoint (Hz)

| Method / measurement | 20,000 Strips<br>1,014,997 Frames<br>20,000 retained Insertions<br>55,000 edits since recreation | 15,000 Strips<br>761,998 Frames<br>15,000 retained Insertions<br>55,000 edits since recreation | 10,000 Strips<br>506,840 Frames<br>10,000 retained Insertions<br>55,000 edits since recreation | 5,000 Strips<br>253,899 Frames<br>5,000 retained Insertions<br>55,000 edits since recreation | 1,000 Strips<br>49,873 Frames<br>1,000 retained Insertions<br>44,000 edits since recreation | 0 Strips<br>0 Frames<br>0 retained Insertions<br>11,000 edits since recreation |
| -------------------- | -----------------------------------------------------------------------------------------------: | ---------------------------------------------------------------------------------------------: | ---------------------------------------------------------------------------------------------: | -------------------------------------------------------------------------------------------: | ------------------------------------------------------------------------------------------: | -----------------------------------------------------------------------------: |
| apply.insert         |                                                                                          221 kHz |                                                                                        213 kHz |                                                                                        211 kHz |                                                                                      212 kHz |                                                                                     214 kHz |                                                                        215 kHz |
| apply.remove         |                                                                                          146 kHz |                                                                                        152 kHz |                                                                                        157 kHz |                                                                                      162 kHz |                                                                                     165 kHz |                                                                        166 kHz |
| apply.replace        |                                                                                          135 kHz |                                                                                        130 kHz |                                                                                        130 kHz |                                                                                      132 kHz |                                                                                     133 kHz |                                                                        134 kHz |
| frame.head           |                                                                                         2.46 MHz |                                                                                       2.36 MHz |                                                                                       2.34 MHz |                                                                                     2.38 MHz |                                                                                     2.4 MHz |                                                                       2.42 MHz |
| frame.middle         |                                                                                          542 kHz |                                                                                        502 kHz |                                                                                        489 kHz |                                                                                      498 kHz |                                                                                     508 kHz |                                                                        513 kHz |
| frame.random         |                                                                                          716 kHz |                                                                                        695 kHz |                                                                                        681 kHz |                                                                                      672 kHz |                                                                                     669 kHz |                                                                        679 kHz |
| frame.sameIndex      |                                                                                          973 kHz |                                                                                        937 kHz |                                                                                        915 kHz |                                                                                      925 kHz |                                                                                     974 kHz |                                                                        992 kHz |
| frame.tail           |                                                                                          3.1 MHz |                                                                                       2.96 MHz |                                                                                       2.94 MHz |                                                                                     2.94 MHz |                                                                                    3.04 MHz |                                                                       3.06 MHz |
| insert.head          |                                                                                          326 kHz |                                                                                        321 kHz |                                                                                        322 kHz |                                                                                      326 kHz |                                                                                     331 kHz |                                                                        332 kHz |
| insert.middle        |                                                                                          298 kHz |                                                                                        289 kHz |                                                                                        290 kHz |                                                                                      290 kHz |                                                                                     296 kHz |                                                                        298 kHz |
| insert.random        |                                                                                          227 kHz |                                                                                        216 kHz |                                                                                        214 kHz |                                                                                      211 kHz |                                                                                     214 kHz |                                                                        216 kHz |
| insert.sameIndex     |                                                                                          349 kHz |                                                                                        332 kHz |                                                                                        327 kHz |                                                                                      334 kHz |                                                                                     341 kHz |                                                                        342 kHz |
| insert.tail          |                                                                                          346 kHz |                                                                                        334 kHz |                                                                                        329 kHz |                                                                                      335 kHz |                                                                                     341 kHz |                                                                        342 kHz |
| remove.head          |                                                                                          280 kHz |                                                                                        264 kHz |                                                                                        251 kHz |                                                                                      258 kHz |                                                                                     261 kHz |                                                                        261 kHz |
| remove.middle        |                                                                                          292 kHz |                                                                                        278 kHz |                                                                                        275 kHz |                                                                                      279 kHz |                                                                                     283 kHz |                                                                        284 kHz |
| remove.random        |                                                                                          233 kHz |                                                                                        224 kHz |                                                                                        222 kHz |                                                                                      223 kHz |                                                                                     225 kHz |                                                                        225 kHz |
| remove.sameIndex     |                                                                                          342 kHz |                                                                                        322 kHz |                                                                                        317 kHz |                                                                                      322 kHz |                                                                                     326 kHz |                                                                        326 kHz |
| remove.tail          |                                                                                          284 kHz |                                                                                        270 kHz |                                                                                        267 kHz |                                                                                      270 kHz |                                                                                     275 kHz |                                                                        276 kHz |
| replace.head         |                                                                                          191 kHz |                                                                                        170 kHz |                                                                                        176 kHz |                                                                                      181 kHz |                                                                                     186 kHz |                                                                        187 kHz |
| replace.middle       |                                                                                          208 kHz |                                                                                        199 kHz |                                                                                        197 kHz |                                                                                      199 kHz |                                                                                     203 kHz |                                                                        205 kHz |
| replace.random       |                                                                                          177 kHz |                                                                                        168 kHz |                                                                                        168 kHz |                                                                                      170 kHz |                                                                                     171 kHz |                                                                        173 kHz |
| replace.sameIndex    |                                                                                          216 kHz |                                                                                        206 kHz |                                                                                        204 kHz |                                                                                      205 kHz |                                                                                     208 kHz |                                                                        209 kHz |
| replace.tail         |                                                                                          121 kHz |                                                                                       83.6 kHz |                                                                                       64.5 kHz |                                                                                     63.2 kHz |                                                                                    69.5 kHz |                                                                       71.4 kHz |

#### API throughput at checkpoint (Hz)

| Method / measurement | 20,000 Strips<br>1,014,997 Frames<br>20,000 retained Insertions<br>55,000 edits since recreation | 15,000 Strips<br>761,998 Frames<br>15,000 retained Insertions<br>55,000 edits since recreation | 10,000 Strips<br>506,840 Frames<br>10,000 retained Insertions<br>55,000 edits since recreation | 5,000 Strips<br>253,899 Frames<br>5,000 retained Insertions<br>55,000 edits since recreation | 1,000 Strips<br>49,873 Frames<br>1,000 retained Insertions<br>44,000 edits since recreation | 0 Strips<br>0 Frames<br>0 retained Insertions<br>11,000 edits since recreation |
| -------------------- | -----------------------------------------------------------------------------------------------: | ---------------------------------------------------------------------------------------------: | ---------------------------------------------------------------------------------------------: | -------------------------------------------------------------------------------------------: | ------------------------------------------------------------------------------------------: | -----------------------------------------------------------------------------: |
| project              |                                                                                           199 Hz |                                                                                         408 Hz |                                                                                         513 Hz |                                                                                     1.03 kHz |                                                                                    3.59 kHz |                                                                       26.9 kHz |
| sequence             |                                                                                          44.1 Hz |                                                                                        67.6 Hz |                                                                                        82.1 Hz |                                                                                       114 Hz |                                                                                      181 Hz |                                                                       8.71 kHz |
| footage              |                                                                                           104 Hz |                                                                                         142 Hz |                                                                                         194 Hz |                                                                                       368 Hz |                                                                                    1.25 kHz |                                                                       66.8 kHz |

#### Codec throughput at checkpoint (Hz)

| Method / measurement | 20,000 Strips<br>1,014,997 Frames<br>20,000 retained Insertions<br>55,000 edits since recreation | 15,000 Strips<br>761,998 Frames<br>15,000 retained Insertions<br>55,000 edits since recreation | 10,000 Strips<br>506,840 Frames<br>10,000 retained Insertions<br>55,000 edits since recreation | 5,000 Strips<br>253,899 Frames<br>5,000 retained Insertions<br>55,000 edits since recreation | 1,000 Strips<br>49,873 Frames<br>1,000 retained Insertions<br>44,000 edits since recreation | 0 Strips<br>0 Frames<br>0 retained Insertions<br>11,000 edits since recreation |
| -------------------- | -----------------------------------------------------------------------------------------------: | ---------------------------------------------------------------------------------------------: | ---------------------------------------------------------------------------------------------: | -------------------------------------------------------------------------------------------: | ------------------------------------------------------------------------------------------: | -----------------------------------------------------------------------------: |
| Sequence encode      |                                                                                          23.7 Hz |                                                                                        29.4 Hz |                                                                                        45.3 Hz |                                                                                      80.4 Hz |                                                                                      197 Hz |                                                                       10.4 kHz |
| Sequence decode      |                                                                                          46.6 Hz |                                                                                        56.4 Hz |                                                                                        72.5 Hz |                                                                                      89.6 Hz |                                                                                      185 Hz |                                                                       9.17 kHz |
| Sequence load        |                                                                                          38.4 Hz |                                                                                        54.6 Hz |                                                                                        64.5 Hz |                                                                                      97.7 Hz |                                                                                      176 Hz |                                                                       8.41 kHz |

#### Gossip and Sequence size

| Method / measurement           | 20,000 Strips<br>1,014,997 Frames<br>20,000 retained Insertions<br>55,000 edits since recreation | 15,000 Strips<br>761,998 Frames<br>15,000 retained Insertions<br>55,000 edits since recreation | 10,000 Strips<br>506,840 Frames<br>10,000 retained Insertions<br>55,000 edits since recreation | 5,000 Strips<br>253,899 Frames<br>5,000 retained Insertions<br>55,000 edits since recreation | 1,000 Strips<br>49,873 Frames<br>1,000 retained Insertions<br>44,000 edits since recreation | 0 Strips<br>0 Frames<br>0 retained Insertions<br>11,000 edits since recreation |
| ------------------------------ | -----------------------------------------------------------------------------------------------: | ---------------------------------------------------------------------------------------------: | ---------------------------------------------------------------------------------------------: | -------------------------------------------------------------------------------------------: | ------------------------------------------------------------------------------------------: | -----------------------------------------------------------------------------: |
| Sequence Cues                  |                                                                                           160 kB |                                                                                         120 kB |                                                                                        78.3 kB |                                                                                      37.6 kB |                                                                                     7.44 kB |                                                                            7 B |
| Sequence MessagePack           |                                                                                          5.23 MB |                                                                                        3.93 MB |                                                                                        2.61 MB |                                                                                      1.31 MB |                                                                                      257 kB |                                                                           34 B |
| Sequence MessagePack + gzip    |                                                                                           218 kB |                                                                                         164 kB |                                                                                         107 kB |                                                                                      52.1 kB |                                                                                     10.9 kB |                                                                           54 B |
| Mean Gossip Cues               |                                                                                             19 B |                                                                                           19 B |                                                                                           19 B |                                                                                         19 B |                                                                                        19 B |                                                                           19 B |
| Mean Gossip MessagePack        |                                                                                            154 B |                                                                                          153 B |                                                                                          152 B |                                                                                        152 B |                                                                                       152 B |                                                                          152 B |
| Mean Gossip MessagePack + gzip |                                                                                           71.5 B |                                                                                         71.5 B |                                                                                         71.5 B |                                                                                       71.4 B |                                                                                      71.4 B |                                                                         71.4 B |

#### Estimated library memory

| Method / measurement | 20,000 Strips<br>1,014,997 Frames<br>20,000 retained Insertions<br>55,000 edits since recreation | 15,000 Strips<br>761,998 Frames<br>15,000 retained Insertions<br>55,000 edits since recreation | 10,000 Strips<br>506,840 Frames<br>10,000 retained Insertions<br>55,000 edits since recreation | 5,000 Strips<br>253,899 Frames<br>5,000 retained Insertions<br>55,000 edits since recreation | 1,000 Strips<br>49,873 Frames<br>1,000 retained Insertions<br>44,000 edits since recreation | 0 Strips<br>0 Frames<br>0 retained Insertions<br>11,000 edits since recreation |
| -------------------- | -----------------------------------------------------------------------------------------------: | ---------------------------------------------------------------------------------------------: | ---------------------------------------------------------------------------------------------: | -------------------------------------------------------------------------------------------: | ------------------------------------------------------------------------------------------: | -----------------------------------------------------------------------------: |
| One instance         |                                                                                          11.4 MB |                                                                                        8.67 MB |                                                                                        5.72 MB |                                                                                      2.86 MB |                                                                                      571 kB |                                                                          320 B |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz.
API timings use a persistent Wasm singleton and exclude peer synchronization, codec probes and explicit JS process garbage collection. Memory is sampled from one separately hydrated owner in a fresh isolated runtime. Load includes MessagePack decoding and construction. Gossip sizes include actual messages and acknowledgements, encoded individually. Memory includes native allocations and JS containers, including Footage array slots; referenced application data is excluded, while Text includes its UTF-16 content.
[Full lifecycle results](benchmark/.results/list-lifecycle.md) · [Throughput results](benchmark/.results/list-throughput.md).

<!-- END GENERATED:projection:benchmarks -->

#### Independent throughput

<!-- BEGIN GENERATED:list:throughput -->

20 December 2026, 16:31 UTC · Local run

Application validation: **disabled**. Attachments: **disabled**. batchFor: **disabled**.
3 runs; actual call-weighted throughput, in Hz. Each case starts from its own warmed fixture.

| Method / case          | 100 authored Strips<br>4,959 Frames | 1,000 authored Strips<br>51,335 Frames | 5,000 authored Strips<br>253,662 Frames | 10,000 authored Strips<br>505,598 Frames | 15,000 authored Strips<br>757,919 Frames | 20,000 authored Strips<br>1,012,086 Frames | 25,000 authored Strips<br>1,263,198 Frames |
| ---------------------- | ----------------------------------: | -------------------------------------: | --------------------------------------: | ---------------------------------------: | ---------------------------------------: | -----------------------------------------: | -----------------------------------------: |
| apply.duplicate        |                             470 kHz |                                600 kHz |                                 533 kHz |                                  706 kHz |                                  667 kHz |                                    718 kHz |                                    675 kHz |
| apply.duplicateRemove  |                             331 kHz |                                338 kHz |                                 330 kHz |                                  393 kHz |                                  413 kHz |                                    457 kHz |                                    273 kHz |
| apply.duplicateReplace |                             182 kHz |                                275 kHz |                                 271 kHz |                                  305 kHz |                                  323 kHz |                                    334 kHz |                                    213 kHz |
| apply.insert           |                             259 kHz |                                429 kHz |                                 444 kHz |                                  403 kHz |                                  438 kHz |                                    402 kHz |                                    377 kHz |
| apply.remove           |                             179 kHz |                                287 kHz |                                 267 kHz |                                  369 kHz |                                  355 kHz |                                    413 kHz |                                    389 kHz |
| apply.replace          |                             175 kHz |                                137 kHz |                                 185 kHz |                                  192 kHz |                                  187 kHz |                                    187 kHz |                                    169 kHz |
| project.empty          |                             143 kHz |                                141 kHz |                                 167 kHz |                                  164 kHz |                                  185 kHz |                                    152 kHz |                                    174 kHz |
| project.sequence       |                             133 kHz |                                135 kHz |                                 172 kHz |                                  170 kHz |                                  185 kHz |                                    183 kHz |                                    178 kHz |
| footage                |                             207 kHz |                                5.6 kHz |                                1.78 kHz |                                   914 Hz |                                   547 Hz |                                     381 Hz |                                     302 Hz |
| footage.head           |                            2.75 MHz |                               2.42 MHz |                                2.82 MHz |                                 2.81 MHz |                                 2.68 MHz |                                   1.94 MHz |                                   2.75 MHz |
| footage.middle         |                             2.5 MHz |                               2.06 MHz |                                2.43 MHz |                                 3.02 MHz |                                 3.19 MHz |                                   2.63 MHz |                                   2.99 MHz |
| footage.random         |                            2.09 MHz |                               1.87 MHz |                                2.26 MHz |                                 2.31 MHz |                                 2.21 MHz |                                   1.69 MHz |                                   2.15 MHz |
| footage.sameIndex      |                            2.53 MHz |                               2.25 MHz |                                2.86 MHz |                                 2.68 MHz |                                 3.08 MHz |                                   2.01 MHz |                                   2.79 MHz |
| footage.tail           |                            2.47 MHz |                               2.37 MHz |                                2.81 MHz |                                  2.5 MHz |                                 3.13 MHz |                                   2.56 MHz |                                   3.07 MHz |
| frame.head             |                            2.92 MHz |                               2.32 MHz |                                 3.8 MHz |                                 3.86 MHz |                                 3.88 MHz |                                   2.81 MHz |                                   3.99 MHz |
| frame.middle           |                            3.11 MHz |                                2.5 MHz |                                3.36 MHz |                                 3.62 MHz |                                 3.59 MHz |                                   3.51 MHz |                                   3.58 MHz |
| frame.random           |                            3.46 MHz |                               2.06 MHz |                                 3.1 MHz |                                 2.98 MHz |                                 3.21 MHz |                                   2.83 MHz |                                    3.1 MHz |
| frame.sameIndex        |                            2.99 MHz |                               3.19 MHz |                                4.03 MHz |                                 4.13 MHz |                                 4.43 MHz |                                   4.27 MHz |                                   4.34 MHz |
| frame.tail             |                            3.59 MHz |                               3.25 MHz |                                3.89 MHz |                                 3.67 MHz |                                 3.74 MHz |                                   3.92 MHz |                                   4.05 MHz |
| insert.head            |                             350 kHz |                                292 kHz |                                 412 kHz |                                  419 kHz |                                  389 kHz |                                    397 kHz |                                    407 kHz |
| insert.middle          |                             324 kHz |                                333 kHz |                                 394 kHz |                                  381 kHz |                                  415 kHz |                                    472 kHz |                                    446 kHz |
| insert.random          |                             325 kHz |                                316 kHz |                                 387 kHz |                                  372 kHz |                                  361 kHz |                                    329 kHz |                                    340 kHz |
| insert.sameIndex       |                             380 kHz |                                322 kHz |                                 422 kHz |                                  475 kHz |                                  490 kHz |                                    496 kHz |                                    491 kHz |
| insert.tail            |                             285 kHz |                                299 kHz |                                 297 kHz |                                  338 kHz |                                  358 kHz |                                    367 kHz |                                    357 kHz |
| length                 |                            8.05 MHz |                               7.96 MHz |                                7.69 MHz |                                 8.11 MHz |                                 6.36 MHz |                                   8.96 MHz |                                   8.51 MHz |
| merge.duplicate        |                             482 kHz |                                451 kHz |                                 491 kHz |                                  541 kHz |                                  523 kHz |                                    534 kHz |                                    530 kHz |
| merge.insert           |                            83.8 kHz |                               82.9 kHz |                                89.9 kHz |                                 90.6 kHz |                                 91.6 kHz |                                     92 kHz |                                   90.1 kHz |
| remove.head            |                             262 kHz |                                296 kHz |                                 343 kHz |                                  320 kHz |                                  324 kHz |                                    335 kHz |                                    317 kHz |
| remove.middle          |                             305 kHz |                                333 kHz |                                 360 kHz |                                  357 kHz |                                  353 kHz |                                    312 kHz |                                    350 kHz |
| remove.random          |                             276 kHz |                                305 kHz |                                 318 kHz |                                  299 kHz |                                  328 kHz |                                    315 kHz |                                    289 kHz |
| remove.sameIndex       |                             247 kHz |                                321 kHz |                                 332 kHz |                                  353 kHz |                                  359 kHz |                                    347 kHz |                                    347 kHz |
| remove.tail            |                             294 kHz |                                401 kHz |                                 396 kHz |                                  385 kHz |                                  386 kHz |                                    400 kHz |                                    371 kHz |
| replace.head           |                             283 kHz |                                288 kHz |                                 288 kHz |                                  298 kHz |                                  271 kHz |                                    269 kHz |                                    300 kHz |
| replace.middle         |                             304 kHz |                                264 kHz |                                 265 kHz |                                  304 kHz |                                  286 kHz |                                    299 kHz |                                    279 kHz |
| replace.random         |                             227 kHz |                                225 kHz |                                 258 kHz |                                  255 kHz |                                  262 kHz |                                    245 kHz |                                    258 kHz |
| replace.sameIndex      |                             283 kHz |                                273 kHz |                                 296 kHz |                                  288 kHz |                                  323 kHz |                                    313 kHz |                                    303 kHz |
| replace.tail           |                             282 kHz |                                217 kHz |                                 294 kHz |                                  256 kHz |                                  286 kHz |                                    262 kHz |                                    267 kHz |
| retire                 |                            2.43 MHz |                               1.67 MHz |                                2.53 MHz |                                 2.58 MHz |                                 2.62 MHz |                                   2.79 MHz |                                   2.64 MHz |
| sequence               |                             602 kHz |                                371 kHz |                                 620 kHz |                                  597 kHz |                                  605 kHz |                                    530 kHz |                                    652 kHz |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. Preparation, serialization, verification, destruction and explicit JS process garbage collection are outside API timings. Time-limited bursts retain their actual call counts; final states with different call counts are different document sizes.
[Full throughput results](benchmark/.results/list-throughput.md).

<!-- END GENERATED:list:throughput -->

#### Gossip and Sequence

<!-- BEGIN GENERATED:list:words -->

20 December 2026, 16:42 UTC · Local run
Application validation: **disabled**. Attachments: **disabled**. batchFor: **disabled**.

3 runs, 6,000 edits. Median results.

| Workload   | Mode | Sequence | Sequence + gzip | Mean Gossip | Encode (Hz) | Load (Hz) | Receive batches (Hz) |
| ---------- | ---- | -------: | --------------: | ----------: | ----------: | --------: | -------------------: |
| append     | list |  12.1 kB |         5.02 kB |        38 B |    2.83 kHz |  1.85 kHz |              42.7 Hz |
| prepend    | list |  12.1 kB |         5.03 kB |        38 B |    2.99 kHz |    806 Hz |              79.6 Hz |
| random     | list |  41.5 kB |         28.4 kB |      45.5 B |     4.9 kHz |    502 Hz |              33.9 Hz |
| concurrent | list |  37.7 kB |         21.8 kB |        45 B |    4.34 kHz |    376 Hz |                31 Hz |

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

20 December 2026, 16:34 UTC · Local run

Application validation: **disabled**. Attachments: **disabled**. batchFor: **disabled**.
Acknowledged compaction and checkpoint recreation: **enabled**. 3 runs; arithmetic means.

The axis counts visible workload Strips or Map entries. Headers also show visible Frames and retained snapshot Insertions.

**↑ Scale up**

#### Average throughput during editing to checkpoint (Hz)

| Method / measurement | 1,000 Strips<br>50,014 Frames<br>1,000 retained Insertions<br>11,000 edits since recreation | 5,000 Strips<br>250,713 Frames<br>5,000 retained Insertions<br>44,000 edits since recreation | 10,000 Strips<br>504,975 Frames<br>10,000 retained Insertions<br>55,000 edits since recreation | 15,000 Strips<br>756,985 Frames<br>15,000 retained Insertions<br>55,000 edits since recreation | 20,000 Strips<br>1,010,696 Frames<br>20,000 retained Insertions<br>55,000 edits since recreation | 25,000 Strips<br>1,263,188 Frames<br>25,000 retained Insertions<br>55,000 edits since recreation |
| -------------------- | ------------------------------------------------------------------------------------------: | -------------------------------------------------------------------------------------------: | ---------------------------------------------------------------------------------------------: | ---------------------------------------------------------------------------------------------: | -----------------------------------------------------------------------------------------------: | -----------------------------------------------------------------------------------------------: |
| apply.insert         |                                                                                     151 kHz |                                                                                      185 kHz |                                                                                        195 kHz |                                                                                        198 kHz |                                                                                          202 kHz |                                                                                          202 kHz |
| apply.remove         |                                                                                     139 kHz |                                                                                      166 kHz |                                                                                        168 kHz |                                                                                        171 kHz |                                                                                          174 kHz |                                                                                          176 kHz |
| apply.replace        |                                                                                    91.3 kHz |                                                                                      118 kHz |                                                                                        123 kHz |                                                                                        125 kHz |                                                                                          127 kHz |                                                                                          128 kHz |
| frame.head           |                                                                                    2.17 MHz |                                                                                     3.02 MHz |                                                                                       3.07 MHz |                                                                                       3.07 MHz |                                                                                         3.08 MHz |                                                                                         3.07 MHz |
| frame.middle         |                                                                                     313 kHz |                                                                                      472 kHz |                                                                                        537 kHz |                                                                                        538 kHz |                                                                                          536 kHz |                                                                                          534 kHz |
| frame.random         |                                                                                     684 kHz |                                                                                      651 kHz |                                                                                        646 kHz |                                                                                        644 kHz |                                                                                          652 kHz |                                                                                          659 kHz |
| frame.sameIndex      |                                                                                    1.18 MHz |                                                                                      951 kHz |                                                                                        947 kHz |                                                                                        948 kHz |                                                                                          964 kHz |                                                                                          973 kHz |
| frame.tail           |                                                                                    1.67 MHz |                                                                                     2.96 MHz |                                                                                       3.44 MHz |                                                                                       3.52 MHz |                                                                                         3.55 MHz |                                                                                         3.56 MHz |
| insert.head          |                                                                                     191 kHz |                                                                                      261 kHz |                                                                                        297 kHz |                                                                                        311 kHz |                                                                                          318 kHz |                                                                                          323 kHz |
| insert.middle        |                                                                                     184 kHz |                                                                                      251 kHz |                                                                                        283 kHz |                                                                                        293 kHz |                                                                                          299 kHz |                                                                                          302 kHz |
| insert.random        |                                                                                     165 kHz |                                                                                      194 kHz |                                                                                        206 kHz |                                                                                        213 kHz |                                                                                          218 kHz |                                                                                          219 kHz |
| insert.sameIndex     |                                                                                     204 kHz |                                                                                      281 kHz |                                                                                        279 kHz |                                                                                        300 kHz |                                                                                          314 kHz |                                                                                          323 kHz |
| insert.tail          |                                                                                     198 kHz |                                                                                      277 kHz |                                                                                        315 kHz |                                                                                        329 kHz |                                                                                          337 kHz |                                                                                          338 kHz |
| remove.head          |                                                                                     168 kHz |                                                                                      215 kHz |                                                                                        235 kHz |                                                                                        250 kHz |                                                                                          262 kHz |                                                                                          267 kHz |
| remove.middle        |                                                                                     161 kHz |                                                                                      152 kHz |                                                                                        170 kHz |                                                                                        186 kHz |                                                                                          198 kHz |                                                                                          206 kHz |
| remove.random        |                                                                                     153 kHz |                                                                                      183 kHz |                                                                                        181 kHz |                                                                                        194 kHz |                                                                                          202 kHz |                                                                                          206 kHz |
| remove.sameIndex     |                                                                                     176 kHz |                                                                                      236 kHz |                                                                                        256 kHz |                                                                                        278 kHz |                                                                                          291 kHz |                                                                                          298 kHz |
| remove.tail          |                                                                                     172 kHz |                                                                                      195 kHz |                                                                                        219 kHz |                                                                                        236 kHz |                                                                                          250 kHz |                                                                                          257 kHz |
| replace.head         |                                                                                     123 kHz |                                                                                      172 kHz |                                                                                        192 kHz |                                                                                        199 kHz |                                                                                          206 kHz |                                                                                          206 kHz |
| replace.middle       |                                                                                     136 kHz |                                                                                      183 kHz |                                                                                        204 kHz |                                                                                        210 kHz |                                                                                          215 kHz |                                                                                          213 kHz |
| replace.random       |                                                                                     124 kHz |                                                                                      156 kHz |                                                                                        164 kHz |                                                                                        171 kHz |                                                                                          171 kHz |                                                                                          173 kHz |
| replace.sameIndex    |                                                                                     141 kHz |                                                                                      178 kHz |                                                                                        197 kHz |                                                                                        198 kHz |                                                                                          204 kHz |                                                                                          207 kHz |
| replace.tail         |                                                                                     120 kHz |                                                                                      180 kHz |                                                                                        203 kHz |                                                                                        210 kHz |                                                                                          214 kHz |                                                                                          217 kHz |

#### API throughput at checkpoint (Hz)

| Method / measurement | 1,000 Strips<br>50,014 Frames<br>1,000 retained Insertions<br>11,000 edits since recreation | 5,000 Strips<br>250,713 Frames<br>5,000 retained Insertions<br>44,000 edits since recreation | 10,000 Strips<br>504,975 Frames<br>10,000 retained Insertions<br>55,000 edits since recreation | 15,000 Strips<br>756,985 Frames<br>15,000 retained Insertions<br>55,000 edits since recreation | 20,000 Strips<br>1,010,696 Frames<br>20,000 retained Insertions<br>55,000 edits since recreation | 25,000 Strips<br>1,263,188 Frames<br>25,000 retained Insertions<br>55,000 edits since recreation |
| -------------------- | ------------------------------------------------------------------------------------------: | -------------------------------------------------------------------------------------------: | ---------------------------------------------------------------------------------------------: | ---------------------------------------------------------------------------------------------: | -----------------------------------------------------------------------------------------------: | -----------------------------------------------------------------------------------------------: |
| project              |                                                                                    4.67 kHz |                                                                                     1.19 kHz |                                                                                         529 Hz |                                                                                         419 Hz |                                                                                           324 Hz |                                                                                           247 Hz |
| sequence             |                                                                                      991 Hz |                                                                                       213 Hz |                                                                                         111 Hz |                                                                                         109 Hz |                                                                                          87.6 Hz |                                                                                          76.3 Hz |
| footage              |                                                                                    4.56 kHz |                                                                                       663 Hz |                                                                                         401 Hz |                                                                                         412 Hz |                                                                                           312 Hz |                                                                                           285 Hz |

#### Codec throughput at checkpoint (Hz)

| Method / measurement | 1,000 Strips<br>50,014 Frames<br>1,000 retained Insertions<br>11,000 edits since recreation | 5,000 Strips<br>250,713 Frames<br>5,000 retained Insertions<br>44,000 edits since recreation | 10,000 Strips<br>504,975 Frames<br>10,000 retained Insertions<br>55,000 edits since recreation | 15,000 Strips<br>756,985 Frames<br>15,000 retained Insertions<br>55,000 edits since recreation | 20,000 Strips<br>1,010,696 Frames<br>20,000 retained Insertions<br>55,000 edits since recreation | 25,000 Strips<br>1,263,188 Frames<br>25,000 retained Insertions<br>55,000 edits since recreation |
| -------------------- | ------------------------------------------------------------------------------------------: | -------------------------------------------------------------------------------------------: | ---------------------------------------------------------------------------------------------: | ---------------------------------------------------------------------------------------------: | -----------------------------------------------------------------------------------------------: | -----------------------------------------------------------------------------------------------: |
| Sequence encode      |                                                                                      722 Hz |                                                                                       162 Hz |                                                                                        59.4 Hz |                                                                                        54.9 Hz |                                                                                          40.6 Hz |                                                                                          32.1 Hz |
| Sequence decode      |                                                                                    4.81 kHz |                                                                                     1.43 kHz |                                                                                         621 Hz |                                                                                         467 Hz |                                                                                           323 Hz |                                                                                           407 Hz |
| Sequence load        |                                                                                    2.29 kHz |                                                                                       578 Hz |                                                                                         273 Hz |                                                                                         212 Hz |                                                                                           159 Hz |                                                                                           150 Hz |

#### Gossip and Sequence size

| Method / measurement           | 1,000 Strips<br>50,014 Frames<br>1,000 retained Insertions<br>11,000 edits since recreation | 5,000 Strips<br>250,713 Frames<br>5,000 retained Insertions<br>44,000 edits since recreation | 10,000 Strips<br>504,975 Frames<br>10,000 retained Insertions<br>55,000 edits since recreation | 15,000 Strips<br>756,985 Frames<br>15,000 retained Insertions<br>55,000 edits since recreation | 20,000 Strips<br>1,010,696 Frames<br>20,000 retained Insertions<br>55,000 edits since recreation | 25,000 Strips<br>1,263,188 Frames<br>25,000 retained Insertions<br>55,000 edits since recreation |
| ------------------------------ | ------------------------------------------------------------------------------------------: | -------------------------------------------------------------------------------------------: | ---------------------------------------------------------------------------------------------: | ---------------------------------------------------------------------------------------------: | -----------------------------------------------------------------------------------------------: | -----------------------------------------------------------------------------------------------: |
| Sequence Cues                  |                                                                                     6.78 kB |                                                                                      35.2 kB |                                                                                        71.1 kB |                                                                                         109 kB |                                                                                           148 kB |                                                                                           188 kB |
| Sequence MessagePack           |                                                                                      157 kB |                                                                                       787 kB |                                                                                        1.58 MB |                                                                                        2.36 MB |                                                                                          3.14 MB |                                                                                          3.91 MB |
| Sequence MessagePack + gzip    |                                                                                     10.1 kB |                                                                                      48.7 kB |                                                                                        97.4 kB |                                                                                         147 kB |                                                                                           197 kB |                                                                                           247 kB |
| Mean Gossip Cues               |                                                                                      18.7 B |                                                                                       18.9 B |                                                                                           19 B |                                                                                           19 B |                                                                                             19 B |                                                                                             19 B |
| Mean Gossip MessagePack        |                                                                                       114 B |                                                                                        118 B |                                                                                          118 B |                                                                                          118 B |                                                                                            118 B |                                                                                            118 B |
| Mean Gossip MessagePack + gzip |                                                                                      69.6 B |                                                                                       70.2 B |                                                                                         70.1 B |                                                                                         70.2 B |                                                                                           70.3 B |                                                                                           70.3 B |

#### Estimated library memory

| Method / measurement | 1,000 Strips<br>50,014 Frames<br>1,000 retained Insertions<br>11,000 edits since recreation | 5,000 Strips<br>250,713 Frames<br>5,000 retained Insertions<br>44,000 edits since recreation | 10,000 Strips<br>504,975 Frames<br>10,000 retained Insertions<br>55,000 edits since recreation | 15,000 Strips<br>756,985 Frames<br>15,000 retained Insertions<br>55,000 edits since recreation | 20,000 Strips<br>1,010,696 Frames<br>20,000 retained Insertions<br>55,000 edits since recreation | 25,000 Strips<br>1,263,188 Frames<br>25,000 retained Insertions<br>55,000 edits since recreation |
| -------------------- | ------------------------------------------------------------------------------------------: | -------------------------------------------------------------------------------------------: | ---------------------------------------------------------------------------------------------: | ---------------------------------------------------------------------------------------------: | -----------------------------------------------------------------------------------------------: | -----------------------------------------------------------------------------------------------: |
| One instance         |                                                                                      271 kB |                                                                                      1.33 MB |                                                                                        2.66 MB |                                                                                        4.08 MB |                                                                                          5.33 MB |                                                                                          6.95 MB |

**↓ Scale down**

#### Average throughput during editing to checkpoint (Hz)

| Method / measurement | 20,000 Strips<br>1,014,997 Frames<br>20,000 retained Insertions<br>55,000 edits since recreation | 15,000 Strips<br>761,998 Frames<br>15,000 retained Insertions<br>55,000 edits since recreation | 10,000 Strips<br>506,840 Frames<br>10,000 retained Insertions<br>55,000 edits since recreation | 5,000 Strips<br>253,899 Frames<br>5,000 retained Insertions<br>55,000 edits since recreation | 1,000 Strips<br>49,873 Frames<br>1,000 retained Insertions<br>44,000 edits since recreation | 0 Strips<br>0 Frames<br>0 retained Insertions<br>11,000 edits since recreation |
| -------------------- | -----------------------------------------------------------------------------------------------: | ---------------------------------------------------------------------------------------------: | ---------------------------------------------------------------------------------------------: | -------------------------------------------------------------------------------------------: | ------------------------------------------------------------------------------------------: | -----------------------------------------------------------------------------: |
| apply.insert         |                                                                                          213 kHz |                                                                                        209 kHz |                                                                                        211 kHz |                                                                                      210 kHz |                                                                                     210 kHz |                                                                        211 kHz |
| apply.remove         |                                                                                          181 kHz |                                                                                        180 kHz |                                                                                        182 kHz |                                                                                      181 kHz |                                                                                     182 kHz |                                                                        183 kHz |
| apply.replace        |                                                                                          132 kHz |                                                                                        130 kHz |                                                                                        132 kHz |                                                                                      132 kHz |                                                                                     133 kHz |                                                                        133 kHz |
| frame.head           |                                                                                         2.31 MHz |                                                                                       2.33 MHz |                                                                                       2.35 MHz |                                                                                     2.35 MHz |                                                                                    2.37 MHz |                                                                       2.37 MHz |
| frame.middle         |                                                                                          529 kHz |                                                                                        527 kHz |                                                                                        530 kHz |                                                                                      533 kHz |                                                                                     539 kHz |                                                                        542 kHz |
| frame.random         |                                                                                          713 kHz |                                                                                        704 kHz |                                                                                        698 kHz |                                                                                      682 kHz |                                                                                     673 kHz |                                                                        682 kHz |
| frame.sameIndex      |                                                                                          947 kHz |                                                                                        948 kHz |                                                                                        961 kHz |                                                                                      955 kHz |                                                                                     993 kHz |                                                                       1.01 MHz |
| frame.tail           |                                                                                         2.71 MHz |                                                                                       2.63 MHz |                                                                                       2.65 MHz |                                                                                     2.65 MHz |                                                                                    2.74 MHz |                                                                       2.76 MHz |
| insert.head          |                                                                                          319 kHz |                                                                                        323 kHz |                                                                                        325 kHz |                                                                                      327 kHz |                                                                                     330 kHz |                                                                        329 kHz |
| insert.middle        |                                                                                          298 kHz |                                                                                        295 kHz |                                                                                        294 kHz |                                                                                      295 kHz |                                                                                     299 kHz |                                                                        300 kHz |
| insert.random        |                                                                                          218 kHz |                                                                                        209 kHz |                                                                                        212 kHz |                                                                                      209 kHz |                                                                                     210 kHz |                                                                        211 kHz |
| insert.sameIndex     |                                                                                          346 kHz |                                                                                        341 kHz |                                                                                        342 kHz |                                                                                      343 kHz |                                                                                     348 kHz |                                                                        348 kHz |
| insert.tail          |                                                                                          340 kHz |                                                                                        332 kHz |                                                                                        339 kHz |                                                                                      340 kHz |                                                                                     344 kHz |                                                                        344 kHz |
| remove.head          |                                                                                          294 kHz |                                                                                        285 kHz |                                                                                        282 kHz |                                                                                      285 kHz |                                                                                     285 kHz |                                                                        285 kHz |
| remove.middle        |                                                                                          304 kHz |                                                                                        299 kHz |                                                                                        298 kHz |                                                                                      300 kHz |                                                                                     300 kHz |                                                                        301 kHz |
| remove.random        |                                                                                          245 kHz |                                                                                        239 kHz |                                                                                        239 kHz |                                                                                      240 kHz |                                                                                     241 kHz |                                                                        242 kHz |
| remove.sameIndex     |                                                                                          354 kHz |                                                                                        345 kHz |                                                                                        347 kHz |                                                                                      351 kHz |                                                                                     351 kHz |                                                                        351 kHz |
| remove.tail          |                                                                                          297 kHz |                                                                                        291 kHz |                                                                                        292 kHz |                                                                                      293 kHz |                                                                                     296 kHz |                                                                        297 kHz |
| replace.head         |                                                                                          197 kHz |                                                                                        203 kHz |                                                                                        207 kHz |                                                                                      207 kHz |                                                                                     210 kHz |                                                                        209 kHz |
| replace.middle       |                                                                                          217 kHz |                                                                                        214 kHz |                                                                                        216 kHz |                                                                                      217 kHz |                                                                                     217 kHz |                                                                        215 kHz |
| replace.random       |                                                                                          181 kHz |                                                                                        177 kHz |                                                                                        180 kHz |                                                                                      181 kHz |                                                                                     182 kHz |                                                                        183 kHz |
| replace.sameIndex    |                                                                                          223 kHz |                                                                                        220 kHz |                                                                                        221 kHz |                                                                                      219 kHz |                                                                                     221 kHz |                                                                        222 kHz |
| replace.tail         |                                                                                          146 kHz |                                                                                       59.2 kHz |                                                                                       66.3 kHz |                                                                                     58.1 kHz |                                                                                    64.1 kHz |                                                                       65.9 kHz |

#### API throughput at checkpoint (Hz)

| Method / measurement | 20,000 Strips<br>1,014,997 Frames<br>20,000 retained Insertions<br>55,000 edits since recreation | 15,000 Strips<br>761,998 Frames<br>15,000 retained Insertions<br>55,000 edits since recreation | 10,000 Strips<br>506,840 Frames<br>10,000 retained Insertions<br>55,000 edits since recreation | 5,000 Strips<br>253,899 Frames<br>5,000 retained Insertions<br>55,000 edits since recreation | 1,000 Strips<br>49,873 Frames<br>1,000 retained Insertions<br>44,000 edits since recreation | 0 Strips<br>0 Frames<br>0 retained Insertions<br>11,000 edits since recreation |
| -------------------- | -----------------------------------------------------------------------------------------------: | ---------------------------------------------------------------------------------------------: | ---------------------------------------------------------------------------------------------: | -------------------------------------------------------------------------------------------: | ------------------------------------------------------------------------------------------: | -----------------------------------------------------------------------------: |
| project              |                                                                                           227 Hz |                                                                                         392 Hz |                                                                                         536 Hz |                                                                                     1.13 kHz |                                                                                    4.51 kHz |                                                                       13.9 kHz |
| sequence             |                                                                                            68 Hz |                                                                                         103 Hz |                                                                                         109 Hz |                                                                                       130 Hz |                                                                                      222 Hz |                                                                       8.51 kHz |
| footage              |                                                                                           260 Hz |                                                                                         365 Hz |                                                                                         456 Hz |                                                                                       773 Hz |                                                                                    1.77 kHz |                                                                       56.1 kHz |

#### Codec throughput at checkpoint (Hz)

| Method / measurement | 20,000 Strips<br>1,014,997 Frames<br>20,000 retained Insertions<br>55,000 edits since recreation | 15,000 Strips<br>761,998 Frames<br>15,000 retained Insertions<br>55,000 edits since recreation | 10,000 Strips<br>506,840 Frames<br>10,000 retained Insertions<br>55,000 edits since recreation | 5,000 Strips<br>253,899 Frames<br>5,000 retained Insertions<br>55,000 edits since recreation | 1,000 Strips<br>49,873 Frames<br>1,000 retained Insertions<br>44,000 edits since recreation | 0 Strips<br>0 Frames<br>0 retained Insertions<br>11,000 edits since recreation |
| -------------------- | -----------------------------------------------------------------------------------------------: | ---------------------------------------------------------------------------------------------: | ---------------------------------------------------------------------------------------------: | -------------------------------------------------------------------------------------------: | ------------------------------------------------------------------------------------------: | -----------------------------------------------------------------------------: |
| Sequence encode      |                                                                                          34.5 Hz |                                                                                          53 Hz |                                                                                        77.2 Hz |                                                                                       163 Hz |                                                                                      816 Hz |                                                                        9.9 kHz |
| Sequence decode      |                                                                                           301 Hz |                                                                                         470 Hz |                                                                                         574 Hz |                                                                                     1.34 kHz |                                                                                    4.66 kHz |                                                                       8.74 kHz |
| Sequence load        |                                                                                           129 Hz |                                                                                         200 Hz |                                                                                         302 Hz |                                                                                       563 Hz |                                                                                    1.78 kHz |                                                                        7.4 kHz |

#### Gossip and Sequence size

| Method / measurement           | 20,000 Strips<br>1,014,997 Frames<br>20,000 retained Insertions<br>55,000 edits since recreation | 15,000 Strips<br>761,998 Frames<br>15,000 retained Insertions<br>55,000 edits since recreation | 10,000 Strips<br>506,840 Frames<br>10,000 retained Insertions<br>55,000 edits since recreation | 5,000 Strips<br>253,899 Frames<br>5,000 retained Insertions<br>55,000 edits since recreation | 1,000 Strips<br>49,873 Frames<br>1,000 retained Insertions<br>44,000 edits since recreation | 0 Strips<br>0 Frames<br>0 retained Insertions<br>11,000 edits since recreation |
| ------------------------------ | -----------------------------------------------------------------------------------------------: | ---------------------------------------------------------------------------------------------: | ---------------------------------------------------------------------------------------------: | -------------------------------------------------------------------------------------------: | ------------------------------------------------------------------------------------------: | -----------------------------------------------------------------------------: |
| Sequence Cues                  |                                                                                           160 kB |                                                                                         120 kB |                                                                                        78.3 kB |                                                                                      37.6 kB |                                                                                     7.44 kB |                                                                            7 B |
| Sequence MessagePack           |                                                                                          3.18 MB |                                                                                        2.39 MB |                                                                                        1.58 MB |                                                                                       780 kB |                                                                                      157 kB |                                                                           34 B |
| Sequence MessagePack + gzip    |                                                                                           209 kB |                                                                                         157 kB |                                                                                         104 kB |                                                                                      50.9 kB |                                                                                     10.8 kB |                                                                           54 B |
| Mean Gossip Cues               |                                                                                             19 B |                                                                                           19 B |                                                                                           19 B |                                                                                         19 B |                                                                                        19 B |                                                                           19 B |
| Mean Gossip MessagePack        |                                                                                            116 B |                                                                                          115 B |                                                                                          114 B |                                                                                        113 B |                                                                                       113 B |                                                                          113 B |
| Mean Gossip MessagePack + gzip |                                                                                           70.2 B |                                                                                         70.2 B |                                                                                         70.1 B |                                                                                       70.1 B |                                                                                        70 B |                                                                           70 B |

#### Estimated library memory

| Method / measurement | 20,000 Strips<br>1,014,997 Frames<br>20,000 retained Insertions<br>55,000 edits since recreation | 15,000 Strips<br>761,998 Frames<br>15,000 retained Insertions<br>55,000 edits since recreation | 10,000 Strips<br>506,840 Frames<br>10,000 retained Insertions<br>55,000 edits since recreation | 5,000 Strips<br>253,899 Frames<br>5,000 retained Insertions<br>55,000 edits since recreation | 1,000 Strips<br>49,873 Frames<br>1,000 retained Insertions<br>44,000 edits since recreation | 0 Strips<br>0 Frames<br>0 retained Insertions<br>11,000 edits since recreation |
| -------------------- | -----------------------------------------------------------------------------------------------: | ---------------------------------------------------------------------------------------------: | ---------------------------------------------------------------------------------------------: | -------------------------------------------------------------------------------------------: | ------------------------------------------------------------------------------------------: | -----------------------------------------------------------------------------: |
| One instance         |                                                                                          5.35 MB |                                                                                         4.1 MB |                                                                                        2.67 MB |                                                                                      1.34 MB |                                                                                      271 kB |                                                                          320 B |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz.
API timings use a persistent Wasm singleton and exclude peer synchronization, codec probes and explicit JS process garbage collection. Memory is sampled from one separately hydrated owner in a fresh isolated runtime. Load includes MessagePack decoding and construction. Gossip sizes include actual messages and acknowledgements, encoded individually. Memory includes native allocations and JS containers, including Footage array slots; referenced application data is excluded, while Text includes its UTF-16 content.
[Full lifecycle results](benchmark/.results/text-lifecycle.md) · [Throughput results](benchmark/.results/text-throughput.md).

<!-- END GENERATED:text:lifecycle -->

#### Large strings

<!-- BEGIN GENERATED:text:benchmarks -->

20 December 2026, 16:38 UTC · Local run
Application validation: **disabled**. Attachments: **disabled**. batchFor: **disabled**.

3 runs; median throughput in Hz. Sizes are UTF-16 code units.

| Operation        | 1,024 list | 1,024 text | 65,536 list | 65,536 text | 1,048,576 list | 1,048,576 text |
| ---------------- | ---------: | ---------: | ----------: | ----------: | -------------: | -------------: |
| insert           |    267 kHz |    288 kHz |     224 kHz |     301 kHz |         51 kHz |        299 kHz |
| insert.append    |   17.6 kHz |   36.4 kHz |      719 Hz |      43 kHz |        52.1 Hz |       51.8 kHz |
| replace          |    202 kHz |    200 kHz |     182 kHz |     207 kHz |       55.6 kHz |        216 kHz |
| remove           |    239 kHz |    268 kHz |     269 kHz |     305 kHz |       60.6 kHz |        284 kHz |
| remove.middle    |    146 kHz |    261 kHz |    7.27 kHz |     248 kHz |         466 Hz |        241 kHz |
| replace.middle   |    118 kHz |    186 kHz |    6.92 kHz |     192 kHz |         465 Hz |        216 kHz |
| apply            |    238 kHz |    288 kHz |     222 kHz |     247 kHz |       37.6 kHz |        326 kHz |
| concurrent.apply |     97 kHz |   96.1 kHz |    95.5 kHz |    85.5 kHz |       23.5 kHz |        104 kHz |
| merge            |    213 kHz |    228 kHz |     165 kHz |     235 kHz |       34.3 kHz |        252 kHz |
| project          |    135 kHz |    132 kHz |    93.7 kHz |     130 kHz |       18.7 kHz |        117 kHz |
| frame.random     |   10.6 MHz |     10 MHz |    10.6 MHz |    10.3 MHz |         21 MHz |       18.4 MHz |
| footage.range    |   6.96 MHz |   11.2 MHz |    8.53 MHz |    10.6 MHz |       7.46 MHz |       10.3 MHz |
| footage          |    790 kHz |   8.62 MHz |    5.03 kHz |    9.31 MHz |         434 Hz |       8.72 MHz |
| sequence         |    493 kHz |   1.43 MHz |    4.41 kHz |    1.68 MHz |         469 Hz |       1.93 MHz |
| sequence.edited  |    247 kHz |   1.22 MHz |    2.08 kHz |    1.29 MHz |         155 Hz |       1.26 MHz |
| sequence.masked  |    246 kHz |    157 kHz |     247 kHz |     147 kHz |        202 kHz |        165 kHz |

Each mode exports its native Footage representation.

#### Memory and encoded size

| UTF-16 code units | Representation | Estimated memory | Snapshot MessagePack | Snapshot gzip | Gossip MessagePack | Gossip gzip |
| ----------------: | -------------- | ---------------: | -------------------: | ------------: | -----------------: | ----------: |
|              1024 | list           |          8.62 kB |              2.09 kB |          78 B |            2.08 kB |        73 B |
|              1024 | text           |          2.48 kB |              1.07 kB |          71 B |            1.06 kB |        66 B |
|             65536 | list           |           525 kB |               131 kB |         225 B |             131 kB |       222 B |
|             65536 | text           |           132 kB |              65.6 kB |         161 B |            65.6 kB |       159 B |
|           1048576 | list           |          8.39 MB |               2.1 MB |       2.13 kB |             2.1 MB |     2.13 kB |
|           1048576 | text           |           2.1 MB |              1.05 MB |       1.11 kB |            1.05 MB |     1.11 kB |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. Payload preparation, peer authoring, encoding and explicit JS process garbage collection are outside API timings. insert.append inserts 16 chunks; concurrent.apply applies four concurrent messages.

[Full text results](benchmark/.results/text.md).

<!-- END GENERATED:text:benchmarks -->

#### Independent throughput

<!-- BEGIN GENERATED:text:throughput -->

20 December 2026, 16:35 UTC · Local run

Application validation: **disabled**. Attachments: **disabled**. batchFor: **disabled**.
3 runs; actual call-weighted throughput, in Hz. Each case starts from its own warmed fixture.

| Method / case          | 100 authored Strips<br>4,959 Frames | 1,000 authored Strips<br>51,335 Frames | 5,000 authored Strips<br>253,662 Frames | 10,000 authored Strips<br>505,598 Frames | 15,000 authored Strips<br>757,919 Frames | 20,000 authored Strips<br>1,012,086 Frames | 25,000 authored Strips<br>1,263,198 Frames |
| ---------------------- | ----------------------------------: | -------------------------------------: | --------------------------------------: | ---------------------------------------: | ---------------------------------------: | -----------------------------------------: | -----------------------------------------: |
| apply.duplicate        |                             386 kHz |                                593 kHz |                                 614 kHz |                                  556 kHz |                                  576 kHz |                                    579 kHz |                                    577 kHz |
| apply.duplicateRemove  |                             233 kHz |                                349 kHz |                                 368 kHz |                                  303 kHz |                                  330 kHz |                                    317 kHz |                                    282 kHz |
| apply.duplicateReplace |                             268 kHz |                                289 kHz |                                 324 kHz |                                  267 kHz |                                  242 kHz |                                    181 kHz |                                    268 kHz |
| apply.insert           |                             223 kHz |                                384 kHz |                                 343 kHz |                                  336 kHz |                                  406 kHz |                                    424 kHz |                                    480 kHz |
| apply.remove           |                             156 kHz |                                273 kHz |                                 305 kHz |                                  311 kHz |                                  361 kHz |                                    401 kHz |                                    330 kHz |
| apply.replace          |                             136 kHz |                                180 kHz |                                 159 kHz |                                  149 kHz |                                  194 kHz |                                    200 kHz |                                    218 kHz |
| project.empty          |                             118 kHz |                                151 kHz |                                 156 kHz |                                  149 kHz |                                  159 kHz |                                    163 kHz |                                    160 kHz |
| project.sequence       |                             126 kHz |                                165 kHz |                                 158 kHz |                                  147 kHz |                                  157 kHz |                                    156 kHz |                                    165 kHz |
| footage                |                            3.47 MHz |                               3.38 MHz |                                3.47 MHz |                                 3.33 MHz |                                 3.48 MHz |                                   3.54 MHz |                                    3.6 MHz |
| footage.head           |                            2.78 MHz |                               2.95 MHz |                                 2.9 MHz |                                 3.04 MHz |                                 2.95 MHz |                                   2.97 MHz |                                   2.84 MHz |
| footage.middle         |                            2.95 MHz |                               2.96 MHz |                                2.68 MHz |                                 2.95 MHz |                                 2.87 MHz |                                   2.96 MHz |                                   2.94 MHz |
| footage.random         |                            2.86 MHz |                               2.68 MHz |                                2.65 MHz |                                 2.46 MHz |                                 2.72 MHz |                                   2.82 MHz |                                   2.87 MHz |
| footage.sameIndex      |                            2.89 MHz |                               2.72 MHz |                                2.79 MHz |                                  2.9 MHz |                                  2.9 MHz |                                   2.94 MHz |                                   2.98 MHz |
| footage.tail           |                            2.83 MHz |                               2.76 MHz |                                2.57 MHz |                                 2.88 MHz |                                 2.79 MHz |                                   2.95 MHz |                                   2.79 MHz |
| frame.head             |                            3.02 MHz |                               3.16 MHz |                                 2.9 MHz |                                 3.44 MHz |                                 3.49 MHz |                                   3.26 MHz |                                   3.45 MHz |
| frame.middle           |                            2.76 MHz |                               2.49 MHz |                                2.62 MHz |                                 2.11 MHz |                                 2.65 MHz |                                   3.01 MHz |                                   2.62 MHz |
| frame.random           |                            3.25 MHz |                               3.08 MHz |                                3.12 MHz |                                 3.08 MHz |                                  2.6 MHz |                                   2.83 MHz |                                   2.85 MHz |
| frame.sameIndex        |                            3.72 MHz |                               3.46 MHz |                                2.68 MHz |                                 3.45 MHz |                                 3.58 MHz |                                   3.61 MHz |                                   3.51 MHz |
| frame.tail             |                             3.4 MHz |                               3.04 MHz |                                 2.9 MHz |                                 3.31 MHz |                                 3.28 MHz |                                   3.34 MHz |                                   3.22 MHz |
| insert.head            |                             330 kHz |                                408 kHz |                                 432 kHz |                                  415 kHz |                                  366 kHz |                                    335 kHz |                                    342 kHz |
| insert.middle          |                             304 kHz |                                361 kHz |                                 393 kHz |                                  390 kHz |                                  368 kHz |                                    406 kHz |                                    434 kHz |
| insert.random          |                             274 kHz |                                324 kHz |                                 357 kHz |                                  331 kHz |                                  336 kHz |                                    336 kHz |                                    334 kHz |
| insert.sameIndex       |                             342 kHz |                                422 kHz |                                 405 kHz |                                  387 kHz |                                  419 kHz |                                    427 kHz |                                    422 kHz |
| insert.tail            |                             404 kHz |                                491 kHz |                                 510 kHz |                                  421 kHz |                                  479 kHz |                                    432 kHz |                                    436 kHz |
| length                 |                            7.57 MHz |                               8.45 MHz |                                 7.5 MHz |                                 7.62 MHz |                                 8.46 MHz |                                   8.14 MHz |                                   8.18 MHz |
| merge.duplicate        |                             428 kHz |                                447 kHz |                                 453 kHz |                                  419 kHz |                                  456 kHz |                                    421 kHz |                                    420 kHz |
| merge.insert           |                            83.6 kHz |                               87.2 kHz |                                86.4 kHz |                                 84.4 kHz |                                 86.7 kHz |                                   84.8 kHz |                                   82.7 kHz |
| remove.head            |                             284 kHz |                                207 kHz |                                 357 kHz |                                  373 kHz |                                  409 kHz |                                    367 kHz |                                    391 kHz |
| remove.middle          |                             285 kHz |                                403 kHz |                                 512 kHz |                                  558 kHz |                                  336 kHz |                                    345 kHz |                                    342 kHz |
| remove.random          |                             240 kHz |                                292 kHz |                                 273 kHz |                                  293 kHz |                                  309 kHz |                                    336 kHz |                                    315 kHz |
| remove.sameIndex       |                             223 kHz |                                405 kHz |                                 400 kHz |                                  384 kHz |                                  362 kHz |                                    347 kHz |                                    324 kHz |
| remove.tail            |                             257 kHz |                                360 kHz |                                 347 kHz |                                  387 kHz |                                  408 kHz |                                    364 kHz |                                    443 kHz |
| replace.head           |                             251 kHz |                                276 kHz |                                 251 kHz |                                  276 kHz |                                  285 kHz |                                    306 kHz |                                    287 kHz |
| replace.middle         |                             215 kHz |                                267 kHz |                                 267 kHz |                                  272 kHz |                                  280 kHz |                                    285 kHz |                                    296 kHz |
| replace.random         |                             213 kHz |                                239 kHz |                                 240 kHz |                                  236 kHz |                                  250 kHz |                                    227 kHz |                                    231 kHz |
| replace.sameIndex      |                             267 kHz |                                286 kHz |                                 288 kHz |                                  300 kHz |                                  298 kHz |                                    309 kHz |                                    304 kHz |
| replace.tail           |                             252 kHz |                                288 kHz |                                 272 kHz |                                  266 kHz |                                  275 kHz |                                    285 kHz |                                    292 kHz |
| retire                 |                            2.57 MHz |                                2.6 MHz |                                2.47 MHz |                                 2.41 MHz |                                 2.51 MHz |                                   2.42 MHz |                                    2.5 MHz |
| sequence               |                             666 kHz |                                622 kHz |                                 564 kHz |                                  595 kHz |                                  575 kHz |                                    544 kHz |                                    605 kHz |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. Preparation, serialization, verification, destruction and explicit JS process garbage collection are outside API timings. Time-limited bursts retain their actual call counts; final states with different call counts are different document sizes.
[Full throughput results](benchmark/.results/text-throughput.md).

<!-- END GENERATED:text:throughput -->

#### Gossip and Sequence

<!-- BEGIN GENERATED:text:words -->

20 December 2026, 16:42 UTC · Local run
Application validation: **disabled**. Attachments: **disabled**. batchFor: **disabled**.

3 runs, 6,000 edits. Median results.

| Workload   | Mode | Sequence | Sequence + gzip | Mean Gossip | Encode (Hz) | Load (Hz) | Receive batches (Hz) |
| ---------- | ---- | -------: | --------------: | ----------: | ----------: | --------: | -------------------: |
| append     | text |  6.06 kB |         3.73 kB |        37 B |    27.4 kHz |  47.5 kHz |              48.6 Hz |
| prepend    | text |  6.06 kB |         3.73 kB |        37 B |    27.5 kHz |  1.47 kHz |              75.7 Hz |
| random     | text |  39.9 kB |         28.1 kB |      44.8 B |    17.5 kHz |    627 Hz |              37.8 Hz |
| concurrent | text |  34.7 kB |         21.6 kB |      44.1 B |    18.2 kHz |    518 Hz |              47.6 Hz |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. Random and concurrent workloads mix insertion, removal and replacement. Concurrent authors edit independent views. Sizes use MessagePack; updates are encoded individually. Load includes decoding and construction. Receive includes decoding and applying one complete edit batch. Preparation, checks, destruction and explicit JS process garbage collection are outside timings.

[Full Cues results](benchmark/.results/words.md).

<!-- END GENERATED:text:words -->

#### Grouped text edits

<!-- BEGIN GENERATED:batch:benchmarks -->

20 December 2026, 16:42 UTC · Local run
Text mode. Application validation: **disabled**. Attachments: **disabled**. batchFor: **disabled**. Grouping follows the delivery column.

3 runs, 6,000 edits per author. Concurrent authors edit independent views; causal authors exchange history before the second author edits. Median results.

| Workload              | Delivery   | Author edits (Hz) | Apply edits (Hz) | Receive edits (Hz) | Gossip/author | Sequence |  Memory |
| --------------------- | ---------- | ----------------: | ---------------: | -----------------: | ------------: | -------: | ------: |
| append                | individual |           442 kHz |          554 kHz |            453 kHz |       77.9 kB |  6.16 kB |   656 B |
| append                | group      |           651 kHz |          164 MHz |            208 MHz |       6.05 kB |  6.16 kB |   656 B |
| prepend               | individual |           656 kHz |          622 kHz |            667 kHz |         78 kB |  6.16 kB |  927 kB |
| prepend               | group      |           622 kHz |         1.87 MHz |           1.95 MHz |       6.05 kB |  6.16 kB |  927 kB |
| random.characters     | individual |           417 kHz |          513 kHz |            577 kHz |       84.1 kB |    29 kB |  949 kB |
| random.characters     | group      |           548 kHz |         1.35 MHz |           1.36 MHz |       23.5 kB |    29 kB |  949 kB |
| random.words          | individual |           507 kHz |          536 kHz |            509 kHz |        129 kB |  75.7 kB |  966 kB |
| random.words          | group      |           573 kHz |         1.06 MHz |            998 kHz |       61.2 kB |  75.7 kB |  966 kB |
| concurrent.characters | individual |           470 kHz |          582 kHz |            445 kHz |         84 kB |  57.8 kB |  1.9 MB |
| concurrent.characters | group      |           623 kHz |         1.05 MHz |           1.18 MHz |       23.5 kB |  57.8 kB |  1.9 MB |
| concurrent.words      | individual |           438 kHz |          607 kHz |            555 kHz |        129 kB |   151 kB | 1.93 MB |
| concurrent.words      | group      |           642 kHz |         1.21 MHz |           1.13 MHz |       61.2 kB |   151 kB | 1.93 MB |
| concurrent.mixed      | individual |           322 kHz |          443 kHz |            393 kHz |        159 kB |   100 kB | 1.49 MB |
| concurrent.mixed      | group      |           543 kHz |         1.05 MHz |           1.11 MHz |       58.2 kB |   100 kB | 1.49 MB |
| causal.characters     | individual |           364 kHz |          557 kHz |            560 kHz |       91.1 kB |  65.4 kB | 1.91 MB |
| causal.characters     | group      |           417 kHz |         1.16 MHz |           1.14 MHz |       23.8 kB |  65.4 kB | 1.91 MB |
| causal.words          | individual |           339 kHz |          560 kHz |            497 kHz |        138 kB |   160 kB | 1.94 MB |
| causal.words          | group      |           572 kHz |         1.19 MHz |           1.19 MHz |       62.2 kB |   160 kB | 1.94 MB |
| causal.mixed          | individual |           336 kHz |          421 kHz |            306 kHz |        165 kB |   106 kB | 1.49 MB |
| causal.mixed          | group      |           452 kHz |         1.03 MHz |           1.09 MHz |       58.7 kB |   106 kB | 1.49 MB |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. Both modes group each author's binary Gossip into one MessagePack message. Batch Footage is uncompressed. Receive includes MessagePack decoding; apply excludes it. Document size follows complete acknowledgement exchange. Memory estimates include native allocations and JS array slots, including Footage arrays, for one receiver recreated from that compact checkpoint in a fresh runtime. The author runtime and referenced payload contents are excluded. Preparation, verification, destruction and explicit JS process garbage collection are outside timings.

[Full batch results](benchmark/.results/batch.md).

<!-- END GENERATED:batch:benchmarks -->

#### Text attachments

<!-- BEGIN GENERATED:attachments:benchmarks -->

20 December 2026, 16:42 UTC · Local run
Text mode. Application validation: **disabled**. batchFor: **disabled**. Attachment settings are shown per case.

3 runs; median throughput in Hz. One attachment value per range, not per Frame.

| Frames | Operation        | disabled |  enabled | single.range |   ranges |
| -----: | ---------------- | -------: | -------: | -----------: | -------: |
|    100 | insert           |  174 kHz |  161 kHz |      162 kHz |  154 kHz |
|    100 | replace          |  114 kHz |  115 kHz |     79.3 kHz |  102 kHz |
|    100 | remove           |  138 kHz |  136 kHz |      122 kHz |  110 kHz |
|    100 | apply            |  163 kHz |  142 kHz |      122 kHz |  154 kHz |
|    100 | sequence         |  398 kHz |  631 kHz |      398 kHz |  319 kHz |
|    100 | create           |  124 kHz | 99.6 kHz |     99.2 kHz | 79.6 kHz |
|    100 | project.empty    |  105 kHz | 86.2 kHz |     78.4 kHz | 69.4 kHz |
|    100 | attachments      | 3.03 MHz | 2.18 MHz |     2.29 MHz | 1.92 MHz |
|    100 | frame.attached   | 2.58 MHz | 1.26 MHz |     1.93 MHz | 1.76 MHz |
|    100 | footage.attached | 2.85 MHz | 1.18 MHz |     1.52 MHz | 1.02 MHz |
|   6000 | insert           |  166 kHz |  141 kHz |      157 kHz |  138 kHz |
|   6000 | replace          | 88.2 kHz | 97.1 kHz |     98.7 kHz | 95.2 kHz |
|   6000 | remove           |  150 kHz |  114 kHz |      134 kHz |  122 kHz |
|   6000 | apply            |  140 kHz |  123 kHz |      148 kHz |  133 kHz |
|   6000 | sequence         |  681 kHz |  544 kHz |      438 kHz | 38.7 kHz |
|   6000 | create           |  114 kHz |   93 kHz |      102 kHz | 34.8 kHz |
|   6000 | project.empty    | 84.5 kHz | 80.3 kHz |     80.6 kHz | 87.1 kHz |
|   6000 | attachments      | 2.38 MHz | 2.12 MHz |     2.48 MHz |  219 kHz |
|   6000 | frame.attached   | 1.65 MHz | 2.26 MHz |     2.12 MHz | 2.17 MHz |
|   6000 | footage.attached | 1.64 MHz | 1.57 MHz |     2.13 MHz |  108 kHz |

| Frames | Mode         | Estimated memory | Sequence | Sequence + gzip | Update |
| -----: | ------------ | ---------------: | -------: | --------------: | -----: |
|    100 | disabled     |            480 B |    140 B |            63 B |   36 B |
|    100 | enabled      |            480 B |    145 B |            69 B |   36 B |
|    100 | single.range |            496 B |    147 B |            71 B |   36 B |
|    100 | ranges       |            976 B |    159 B |            83 B |   37 B |
|   6000 | disabled     |            480 B |  6.04 kB |           101 B |   37 B |
|   6000 | enabled      |            480 B |  6.05 kB |           105 B |   37 B |
|   6000 | single.range |            496 B |  6.05 kB |           105 B |   37 B |
|   6000 | ranges       |          25.3 kB |  6.25 kB |           121 B |   38 B |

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

20 December 2026, 16:37 UTC · Local run

Application validation: **disabled**. Attachments: **disabled**. batchFor: **disabled**.
3 runs; actual call-weighted throughput, in Hz. Each case starts from its own warmed fixture.
25 ms warmup; at least 100 ms measured API time per case.

| Method / case     | 2 capacity<br>2 Frames | 4 capacity<br>4 Frames | 8 capacity<br>8 Frames | 100 capacity<br>100 Frames |
| ----------------- | ---------------------: | ---------------------: | ---------------------: | -------------------------: |
| apply.duplicate   |                257 kHz |                371 kHz |                369 kHz |                    396 kHz |
| apply.insert      |                531 kHz |                697 kHz |                753 kHz |                    605 kHz |
| apply.remove      |                228 kHz |                372 kHz |                326 kHz |                    434 kHz |
| apply.replace     |                200 kHz |                229 kHz |                206 kHz |                    238 kHz |
| project.empty     |               79.7 kHz |                149 kHz |                143 kHz |                    164 kHz |
| project.sequence  |                100 kHz |                138 kHz |                136 kHz |                   51.9 kHz |
| footage           |               3.04 MHz |               1.98 MHz |               2.15 MHz |                    427 kHz |
| frame.head        |               6.51 MHz |               3.55 MHz |               5.32 MHz |                   5.64 MHz |
| frame.middle      |               6.67 MHz |               4.16 MHz |               5.47 MHz |                   6.02 MHz |
| frame.random      |               6.39 MHz |               4.59 MHz |               5.66 MHz |                   5.99 MHz |
| frame.sameIndex   |               6.72 MHz |               5.12 MHz |               5.21 MHz |                    5.6 MHz |
| frame.tail        |               5.81 MHz |               5.51 MHz |               5.58 MHz |                   5.23 MHz |
| group             |                151 kHz |                240 kHz |                237 kHz |                    243 kHz |
| insert.random     |                637 kHz |                482 kHz |                577 kHz |                    488 kHz |
| length            |               14.8 MHz |               8.15 MHz |               15.4 MHz |                   15.9 MHz |
| merge.duplicate   |                756 kHz |                484 kHz |                498 kHz |                   95.9 kHz |
| remove.all        |                194 kHz |                181 kHz |                142 kHz |                     26 kHz |
| remove.index      |                292 kHz |                314 kHz |                419 kHz |                    424 kHz |
| replace.head      |                368 kHz |                312 kHz |                380 kHz |                    373 kHz |
| replace.middle    |                363 kHz |                289 kHz |                363 kHz |                    346 kHz |
| replace.random    |                352 kHz |                360 kHz |                370 kHz |                    358 kHz |
| replace.sameIndex |                328 kHz |                292 kHz |                367 kHz |                    339 kHz |
| replace.tail      |                327 kHz |                313 kHz |                347 kHz |                    353 kHz |
| sequence          |                959 kHz |                724 kHz |                710 kHz |                    122 kHz |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. Preparation, serialization, verification, destruction and explicit JS process garbage collection are outside API timings. Time-limited bursts retain their actual call counts; final states with different call counts are different document sizes.
[Full throughput results](benchmark/.results/tuple-throughput.md).

<!-- END GENERATED:tuple:throughput -->

<!-- BEGIN GENERATED:tuple:lifecycle -->

20 December 2026, 16:36 UTC · Local run

Application validation: **disabled**. Attachments: **disabled**. batchFor: **disabled**.
Acknowledged compaction and checkpoint recreation: **enabled**. 3 runs; arithmetic means.

The axis counts edits. Tuple capacity and Value capacity stay fixed; history grows between checkpoint recreations. Frames mean Projection.length, including empty fixed Tuple indices.

#### Capacity: 2

**Editing history**

#### Average throughput during editing to checkpoint (Hz)

| Method / measurement | 0 edits<br>2 Frames<br>2 retained Insertions<br>0 edits since recreation | 1,000 edits<br>2 Frames<br>1 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>2 Frames<br>2 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>2 Frames<br>1 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>2 Frames<br>2 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>2 Frames<br>2 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>2 Frames<br>1 retained Insertions<br>5,000 edits since recreation |
| -------------------- | -----------------------------------------------------------------------: | -------------------------------------------------------------------------------: | -------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: |
| apply.insert         |                                                                        — |                                                                          161 kHz |                                                                          151 kHz |                                                                           176 kHz |                                                                           202 kHz |                                                                           222 kHz |                                                                           234 kHz |
| apply.remove         |                                                                        — |                                                                          121 kHz |                                                                          115 kHz |                                                                           136 kHz |                                                                           147 kHz |                                                                           159 kHz |                                                                           168 kHz |
| apply.replace        |                                                                        — |                                                                         85.5 kHz |                                                                         82.9 kHz |                                                                          97.1 kHz |                                                                           111 kHz |                                                                           120 kHz |                                                                           127 kHz |
| frame.random         |                                                                        — |                                                                          761 kHz |                                                                          788 kHz |                                                                           819 kHz |                                                                             1 MHz |                                                                          1.19 MHz |                                                                          1.34 MHz |
| insert.random        |                                                                        — |                                                                          177 kHz |                                                                          175 kHz |                                                                           175 kHz |                                                                           209 kHz |                                                                           233 kHz |                                                                           257 kHz |
| remove.random        |                                                                        — |                                                                          118 kHz |                                                                          125 kHz |                                                                           133 kHz |                                                                           153 kHz |                                                                           170 kHz |                                                                           181 kHz |
| replace.random       |                                                                        — |                                                                          111 kHz |                                                                          113 kHz |                                                                           121 kHz |                                                                           139 kHz |                                                                           153 kHz |                                                                           164 kHz |

#### API throughput at checkpoint (Hz)

| Method / measurement | 0 edits<br>2 Frames<br>2 retained Insertions<br>0 edits since recreation | 1,000 edits<br>2 Frames<br>1 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>2 Frames<br>2 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>2 Frames<br>1 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>2 Frames<br>2 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>2 Frames<br>2 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>2 Frames<br>1 retained Insertions<br>5,000 edits since recreation |
| -------------------- | -----------------------------------------------------------------------: | -------------------------------------------------------------------------------: | -------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: |
| project              |                                                                 26.5 kHz |                                                                         30.9 kHz |                                                                         29.5 kHz |                                                                          29.4 kHz |                                                                          36.7 kHz |                                                                          33.9 kHz |                                                                          37.9 kHz |
| sequence             |                                                                 53.5 kHz |                                                                         9.44 kHz |                                                                         2.56 kHz |                                                                          2.15 kHz |                                                                          2.39 kHz |                                                                          2.33 kHz |                                                                          2.59 kHz |
| footage              |                                                                  142 kHz |                                                                          420 kHz |                                                                          368 kHz |                                                                           509 kHz |                                                                           482 kHz |                                                                           517 kHz |                                                                           543 kHz |

#### Codec throughput at checkpoint (Hz)

| Method / measurement | 0 edits<br>2 Frames<br>2 retained Insertions<br>0 edits since recreation | 1,000 edits<br>2 Frames<br>1 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>2 Frames<br>2 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>2 Frames<br>1 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>2 Frames<br>2 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>2 Frames<br>2 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>2 Frames<br>1 retained Insertions<br>5,000 edits since recreation |
| -------------------- | -----------------------------------------------------------------------: | -------------------------------------------------------------------------------: | -------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: |
| Sequence encode      |                                                                   62 kHz |                                                                          182 kHz |                                                                          152 kHz |                                                                           129 kHz |                                                                           175 kHz |                                                                           146 kHz |                                                                           217 kHz |
| Sequence decode      |                                                                 98.9 kHz |                                                                          293 kHz |                                                                          282 kHz |                                                                           223 kHz |                                                                           285 kHz |                                                                           301 kHz |                                                                           400 kHz |
| Sequence load        |                                                                 16.2 kHz |                                                                           11 kHz |                                                                         8.83 kHz |                                                                          7.17 kHz |                                                                          11.1 kHz |                                                                            10 kHz |                                                                          11.4 kHz |

#### Gossip and Sequence size

| Method / measurement           | 0 edits<br>2 Frames<br>2 retained Insertions<br>0 edits since recreation | 1,000 edits<br>2 Frames<br>1 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>2 Frames<br>2 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>2 Frames<br>1 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>2 Frames<br>2 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>2 Frames<br>2 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>2 Frames<br>1 retained Insertions<br>5,000 edits since recreation |
| ------------------------------ | -----------------------------------------------------------------------: | -------------------------------------------------------------------------------: | -------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: |
| Sequence Cues                  |                                                                     16 B |                                                                             16 B |                                                                             25 B |                                                                              16 B |                                                                              19 B |                                                                              25 B |                                                                              16 B |
| Sequence MessagePack           |                                                                     45 B |                                                                             46 B |                                                                             58 B |                                                                              46 B |                                                                              52 B |                                                                              58 B |                                                                              46 B |
| Sequence MessagePack + gzip    |                                                                   65.7 B |                                                                             67 B |                                                                             79 B |                                                                              67 B |                                                                              73 B |                                                                              79 B |                                                                              67 B |
| Mean Gossip Cues               |                                                                        — |                                                                           11.8 B |                                                                           11.9 B |                                                                            11.9 B |                                                                            11.9 B |                                                                            11.9 B |                                                                            11.9 B |
| Mean Gossip MessagePack        |                                                                        — |                                                                           40.4 B |                                                                           40.7 B |                                                                            40.7 B |                                                                            40.7 B |                                                                            40.7 B |                                                                            40.7 B |
| Mean Gossip MessagePack + gzip |                                                                        — |                                                                           60.8 B |                                                                             61 B |                                                                            61.1 B |                                                                            61.1 B |                                                                            61.1 B |                                                                            61.1 B |

#### Estimated library memory

| Method / measurement | 0 edits<br>2 Frames<br>2 retained Insertions<br>0 edits since recreation | 1,000 edits<br>2 Frames<br>1 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>2 Frames<br>2 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>2 Frames<br>1 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>2 Frames<br>2 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>2 Frames<br>2 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>2 Frames<br>1 retained Insertions<br>5,000 edits since recreation |
| -------------------- | -----------------------------------------------------------------------: | -------------------------------------------------------------------------------: | -------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: |
| One instance         |                                                                    680 B |                                                                            600 B |                                                                            712 B |                                                                             600 B |                                                                             688 B |                                                                             712 B |                                                                             600 B |

#### Capacity: 4

**Editing history**

#### Average throughput during editing to checkpoint (Hz)

| Method / measurement | 0 edits<br>4 Frames<br>4 retained Insertions<br>0 edits since recreation | 1,000 edits<br>4 Frames<br>3 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>4 Frames<br>4 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>4 Frames<br>3 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>4 Frames<br>4 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>4 Frames<br>4 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>4 Frames<br>3 retained Insertions<br>5,000 edits since recreation |
| -------------------- | -----------------------------------------------------------------------: | -------------------------------------------------------------------------------: | -------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: |
| apply.insert         |                                                                        — |                                                                          212 kHz |                                                                          221 kHz |                                                                           238 kHz |                                                                           260 kHz |                                                                           275 kHz |                                                                           285 kHz |
| apply.remove         |                                                                        — |                                                                          142 kHz |                                                                          166 kHz |                                                                           181 kHz |                                                                           189 kHz |                                                                           184 kHz |                                                                           193 kHz |
| apply.replace        |                                                                        — |                                                                          115 kHz |                                                                          123 kHz |                                                                           130 kHz |                                                                           142 kHz |                                                                           149 kHz |                                                                           153 kHz |
| frame.random         |                                                                        — |                                                                          963 kHz |                                                                         1.27 MHz |                                                                          1.11 MHz |                                                                          1.24 MHz |                                                                          1.41 MHz |                                                                          1.54 MHz |
| insert.random        |                                                                        — |                                                                          176 kHz |                                                                          229 kHz |                                                                           191 kHz |                                                                           214 kHz |                                                                           227 kHz |                                                                           242 kHz |
| remove.random        |                                                                        — |                                                                          117 kHz |                                                                          163 kHz |                                                                           167 kHz |                                                                           180 kHz |                                                                           189 kHz |                                                                           199 kHz |
| replace.random       |                                                                        — |                                                                          140 kHz |                                                                          150 kHz |                                                                           141 kHz |                                                                           147 kHz |                                                                           155 kHz |                                                                           163 kHz |

#### API throughput at checkpoint (Hz)

| Method / measurement | 0 edits<br>4 Frames<br>4 retained Insertions<br>0 edits since recreation | 1,000 edits<br>4 Frames<br>3 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>4 Frames<br>4 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>4 Frames<br>3 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>4 Frames<br>4 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>4 Frames<br>4 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>4 Frames<br>3 retained Insertions<br>5,000 edits since recreation |
| -------------------- | -----------------------------------------------------------------------: | -------------------------------------------------------------------------------: | -------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: |
| project              |                                                                 34.5 kHz |                                                                           39 kHz |                                                                         34.9 kHz |                                                                            31 kHz |                                                                          39.3 kHz |                                                                          38.7 kHz |                                                                          33.8 kHz |
| sequence             |                                                                 83.5 kHz |                                                                         11.1 kHz |                                                                         3.03 kHz |                                                                          2.51 kHz |                                                                          2.44 kHz |                                                                           2.5 kHz |                                                                          2.39 kHz |
| footage              |                                                                  232 kHz |                                                                          420 kHz |                                                                          443 kHz |                                                                           495 kHz |                                                                           512 kHz |                                                                           508 kHz |                                                                           434 kHz |

#### Codec throughput at checkpoint (Hz)

| Method / measurement | 0 edits<br>4 Frames<br>4 retained Insertions<br>0 edits since recreation | 1,000 edits<br>4 Frames<br>3 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>4 Frames<br>4 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>4 Frames<br>3 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>4 Frames<br>4 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>4 Frames<br>4 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>4 Frames<br>3 retained Insertions<br>5,000 edits since recreation |
| -------------------- | -----------------------------------------------------------------------: | -------------------------------------------------------------------------------: | -------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: |
| Sequence encode      |                                                                 92.7 kHz |                                                                          224 kHz |                                                                          185 kHz |                                                                           153 kHz |                                                                           185 kHz |                                                                           201 kHz |                                                                           144 kHz |
| Sequence decode      |                                                                  155 kHz |                                                                          319 kHz |                                                                          308 kHz |                                                                           292 kHz |                                                                           376 kHz |                                                                           383 kHz |                                                                           253 kHz |
| Sequence load        |                                                                 23.3 kHz |                                                                         14.3 kHz |                                                                         10.1 kHz |                                                                          9.97 kHz |                                                                          10.6 kHz |                                                                          9.91 kHz |                                                                          8.35 kHz |

#### Gossip and Sequence size

| Method / measurement           | 0 edits<br>4 Frames<br>4 retained Insertions<br>0 edits since recreation | 1,000 edits<br>4 Frames<br>3 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>4 Frames<br>4 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>4 Frames<br>3 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>4 Frames<br>4 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>4 Frames<br>4 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>4 Frames<br>3 retained Insertions<br>5,000 edits since recreation |
| ------------------------------ | -----------------------------------------------------------------------: | -------------------------------------------------------------------------------: | -------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: |
| Sequence Cues                  |                                                                     22 B |                                                                             23 B |                                                                             33 B |                                                                              23 B |                                                                              27 B |                                                                              33 B |                                                                              23 B |
| Sequence MessagePack           |                                                                     53 B |                                                                             59 B |                                                                             72 B |                                                                              59 B |                                                                              66 B |                                                                              72 B |                                                                              59 B |
| Sequence MessagePack + gzip    |                                                                   73.3 B |                                                                             80 B |                                                                           93.7 B |                                                                              80 B |                                                                              89 B |                                                                            93.7 B |                                                                              80 B |
| Mean Gossip Cues               |                                                                        — |                                                                             12 B |                                                                           12.1 B |                                                                            12.1 B |                                                                            12.1 B |                                                                            12.1 B |                                                                            12.1 B |
| Mean Gossip MessagePack        |                                                                        — |                                                                           40.6 B |                                                                           40.9 B |                                                                            40.9 B |                                                                            40.9 B |                                                                            40.9 B |                                                                            40.9 B |
| Mean Gossip MessagePack + gzip |                                                                        — |                                                                           60.9 B |                                                                           61.1 B |                                                                            61.2 B |                                                                            61.3 B |                                                                            61.3 B |                                                                            61.3 B |

#### Estimated library memory

| Method / measurement | 0 edits<br>4 Frames<br>4 retained Insertions<br>0 edits since recreation | 1,000 edits<br>4 Frames<br>3 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>4 Frames<br>4 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>4 Frames<br>3 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>4 Frames<br>4 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>4 Frames<br>4 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>4 Frames<br>3 retained Insertions<br>5,000 edits since recreation |
| -------------------- | -----------------------------------------------------------------------: | -------------------------------------------------------------------------------: | -------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: |
| One instance         |                                                                    864 B |                                                                            760 B |                                                                            896 B |                                                                             760 B |                                                                             872 B |                                                                             896 B |                                                                             760 B |

#### Capacity: 8

**Editing history**

#### Average throughput during editing to checkpoint (Hz)

| Method / measurement | 0 edits<br>8 Frames<br>8 retained Insertions<br>0 edits since recreation | 1,000 edits<br>8 Frames<br>7 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>8 Frames<br>8 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>8 Frames<br>7 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>8 Frames<br>8 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>8 Frames<br>8 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>8 Frames<br>7 retained Insertions<br>5,000 edits since recreation |
| -------------------- | -----------------------------------------------------------------------: | -------------------------------------------------------------------------------: | -------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: |
| apply.insert         |                                                                        — |                                                                          197 kHz |                                                                          155 kHz |                                                                           187 kHz |                                                                           213 kHz |                                                                           230 kHz |                                                                           242 kHz |
| apply.remove         |                                                                        — |                                                                          156 kHz |                                                                          123 kHz |                                                                           147 kHz |                                                                           166 kHz |                                                                           174 kHz |                                                                           182 kHz |
| apply.replace        |                                                                        — |                                                                         91.4 kHz |                                                                         75.6 kHz |                                                                          96.4 kHz |                                                                           108 kHz |                                                                           120 kHz |                                                                           127 kHz |
| frame.random         |                                                                        — |                                                                          896 kHz |                                                                          895 kHz |                                                                           892 kHz |                                                                          1.02 MHz |                                                                          1.18 MHz |                                                                          1.31 MHz |
| insert.random        |                                                                        — |                                                                          212 kHz |                                                                          180 kHz |                                                                           194 kHz |                                                                           224 kHz |                                                                           242 kHz |                                                                           264 kHz |
| remove.random        |                                                                        — |                                                                          130 kHz |                                                                          134 kHz |                                                                           149 kHz |                                                                           172 kHz |                                                                           187 kHz |                                                                           199 kHz |
| replace.random       |                                                                        — |                                                                          139 kHz |                                                                          122 kHz |                                                                           128 kHz |                                                                           146 kHz |                                                                           150 kHz |                                                                           154 kHz |

#### API throughput at checkpoint (Hz)

| Method / measurement | 0 edits<br>8 Frames<br>8 retained Insertions<br>0 edits since recreation | 1,000 edits<br>8 Frames<br>7 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>8 Frames<br>8 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>8 Frames<br>7 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>8 Frames<br>8 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>8 Frames<br>8 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>8 Frames<br>7 retained Insertions<br>5,000 edits since recreation |
| -------------------- | -----------------------------------------------------------------------: | -------------------------------------------------------------------------------: | -------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: |
| project              |                                                                   21 kHz |                                                                         35.2 kHz |                                                                         31.6 kHz |                                                                          33.3 kHz |                                                                            36 kHz |                                                                          34.3 kHz |                                                                          37.2 kHz |
| sequence             |                                                                 63.5 kHz |                                                                         10.5 kHz |                                                                         2.75 kHz |                                                                          2.53 kHz |                                                                          2.48 kHz |                                                                          2.33 kHz |                                                                          2.67 kHz |
| footage              |                                                                  137 kHz |                                                                          449 kHz |                                                                          364 kHz |                                                                           428 kHz |                                                                           451 kHz |                                                                           432 kHz |                                                                           433 kHz |

#### Codec throughput at checkpoint (Hz)

| Method / measurement | 0 edits<br>8 Frames<br>8 retained Insertions<br>0 edits since recreation | 1,000 edits<br>8 Frames<br>7 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>8 Frames<br>8 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>8 Frames<br>7 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>8 Frames<br>8 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>8 Frames<br>8 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>8 Frames<br>7 retained Insertions<br>5,000 edits since recreation |
| -------------------- | -----------------------------------------------------------------------: | -------------------------------------------------------------------------------: | -------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: |
| Sequence encode      |                                                                   74 kHz |                                                                          222 kHz |                                                                          155 kHz |                                                                           171 kHz |                                                                           192 kHz |                                                                           183 kHz |                                                                           210 kHz |
| Sequence decode      |                                                                  128 kHz |                                                                          356 kHz |                                                                          257 kHz |                                                                           314 kHz |                                                                           348 kHz |                                                                           342 kHz |                                                                           385 kHz |
| Sequence load        |                                                                   20 kHz |                                                                         12.6 kHz |                                                                          9.1 kHz |                                                                          10.3 kHz |                                                                          10.7 kHz |                                                                          9.12 kHz |                                                                          10.4 kHz |

#### Gossip and Sequence size

| Method / measurement           | 0 edits<br>8 Frames<br>8 retained Insertions<br>0 edits since recreation | 1,000 edits<br>8 Frames<br>7 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>8 Frames<br>8 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>8 Frames<br>7 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>8 Frames<br>8 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>8 Frames<br>8 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>8 Frames<br>7 retained Insertions<br>5,000 edits since recreation |
| ------------------------------ | -----------------------------------------------------------------------: | -------------------------------------------------------------------------------: | -------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: |
| Sequence Cues                  |                                                                     34 B |                                                                             39 B |                                                                             49 B |                                                                              39 B |                                                                              43 B |                                                                              49 B |                                                                              39 B |
| Sequence MessagePack           |                                                                     69 B |                                                                             87 B |                                                                            100 B |                                                                              87 B |                                                                              94 B |                                                                             100 B |                                                                              87 B |
| Sequence MessagePack + gzip    |                                                                   89.7 B |                                                                            110 B |                                                                            123 B |                                                                             110 B |                                                                             117 B |                                                                             123 B |                                                                             110 B |
| Mean Gossip Cues               |                                                                        — |                                                                           12.1 B |                                                                           12.2 B |                                                                            12.2 B |                                                                            12.2 B |                                                                            12.2 B |                                                                            12.2 B |
| Mean Gossip MessagePack        |                                                                        — |                                                                           40.7 B |                                                                             41 B |                                                                              41 B |                                                                              41 B |                                                                              41 B |                                                                              41 B |
| Mean Gossip MessagePack + gzip |                                                                        — |                                                                             61 B |                                                                           61.4 B |                                                                            61.4 B |                                                                            61.4 B |                                                                            61.4 B |                                                                            61.4 B |

#### Estimated library memory

| Method / measurement | 0 edits<br>8 Frames<br>8 retained Insertions<br>0 edits since recreation | 1,000 edits<br>8 Frames<br>7 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>8 Frames<br>8 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>8 Frames<br>7 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>8 Frames<br>8 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>8 Frames<br>8 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>8 Frames<br>7 retained Insertions<br>5,000 edits since recreation |
| -------------------- | -----------------------------------------------------------------------: | -------------------------------------------------------------------------------: | -------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: |
| One instance         |                                                                  1.23 kB |                                                                          1.18 kB |                                                                          1.26 kB |                                                                           1.18 kB |                                                                           1.24 kB |                                                                           1.26 kB |                                                                           1.18 kB |

#### Capacity: 100

**Editing history**

#### Average throughput during editing to checkpoint (Hz)

| Method / measurement | 0 edits<br>100 Frames<br>100 retained Insertions<br>0 edits since recreation | 1,000 edits<br>100 Frames<br>99 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>100 Frames<br>100 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>100 Frames<br>99 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>100 Frames<br>100 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>100 Frames<br>100 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>100 Frames<br>99 retained Insertions<br>5,000 edits since recreation |
| -------------------- | ---------------------------------------------------------------------------: | ----------------------------------------------------------------------------------: | -----------------------------------------------------------------------------------: | -----------------------------------------------------------------------------------: | ------------------------------------------------------------------------------------: | ------------------------------------------------------------------------------------: | -----------------------------------------------------------------------------------: |
| apply.insert         |                                                                            — |                                                                             195 kHz |                                                                              200 kHz |                                                                              232 kHz |                                                                               258 kHz |                                                                               267 kHz |                                                                              280 kHz |
| apply.remove         |                                                                            — |                                                                             152 kHz |                                                                              157 kHz |                                                                              181 kHz |                                                                               198 kHz |                                                                               200 kHz |                                                                              207 kHz |
| apply.replace        |                                                                            — |                                                                             107 kHz |                                                                              109 kHz |                                                                              114 kHz |                                                                               129 kHz |                                                                               133 kHz |                                                                              141 kHz |
| frame.random         |                                                                            — |                                                                             890 kHz |                                                                             1.21 MHz |                                                                             1.21 MHz |                                                                              1.38 MHz |                                                                              1.45 MHz |                                                                             1.57 MHz |
| insert.random        |                                                                            — |                                                                             209 kHz |                                                                              236 kHz |                                                                              205 kHz |                                                                               230 kHz |                                                                               242 kHz |                                                                              262 kHz |
| remove.random        |                                                                            — |                                                                             123 kHz |                                                                              161 kHz |                                                                              175 kHz |                                                                               191 kHz |                                                                               194 kHz |                                                                              205 kHz |
| replace.random       |                                                                            — |                                                                             136 kHz |                                                                              127 kHz |                                                                              142 kHz |                                                                               154 kHz |                                                                               160 kHz |                                                                              170 kHz |

#### API throughput at checkpoint (Hz)

| Method / measurement | 0 edits<br>100 Frames<br>100 retained Insertions<br>0 edits since recreation | 1,000 edits<br>100 Frames<br>99 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>100 Frames<br>100 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>100 Frames<br>99 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>100 Frames<br>100 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>100 Frames<br>100 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>100 Frames<br>99 retained Insertions<br>5,000 edits since recreation |
| -------------------- | ---------------------------------------------------------------------------: | ----------------------------------------------------------------------------------: | -----------------------------------------------------------------------------------: | -----------------------------------------------------------------------------------: | ------------------------------------------------------------------------------------: | ------------------------------------------------------------------------------------: | -----------------------------------------------------------------------------------: |
| project              |                                                                     15.8 kHz |                                                                            25.3 kHz |                                                                             20.6 kHz |                                                                             17.8 kHz |                                                                              21.8 kHz |                                                                              26.4 kHz |                                                                             25.8 kHz |
| sequence             |                                                                       21 kHz |                                                                            8.82 kHz |                                                                              2.9 kHz |                                                                             2.29 kHz |                                                                              1.89 kHz |                                                                               2.5 kHz |                                                                             2.58 kHz |
| footage              |                                                                     65.1 kHz |                                                                             140 kHz |                                                                              136 kHz |                                                                              126 kHz |                                                                               138 kHz |                                                                               172 kHz |                                                                              177 kHz |

#### Codec throughput at checkpoint (Hz)

| Method / measurement | 0 edits<br>100 Frames<br>100 retained Insertions<br>0 edits since recreation | 1,000 edits<br>100 Frames<br>99 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>100 Frames<br>100 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>100 Frames<br>99 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>100 Frames<br>100 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>100 Frames<br>100 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>100 Frames<br>99 retained Insertions<br>5,000 edits since recreation |
| -------------------- | ---------------------------------------------------------------------------: | ----------------------------------------------------------------------------------: | -----------------------------------------------------------------------------------: | -----------------------------------------------------------------------------------: | ------------------------------------------------------------------------------------: | ------------------------------------------------------------------------------------: | -----------------------------------------------------------------------------------: |
| Sequence encode      |                                                                     38.4 kHz |                                                                            97.9 kHz |                                                                              107 kHz |                                                                             86.1 kHz |                                                                              89.5 kHz |                                                                               128 kHz |                                                                              129 kHz |
| Sequence decode      |                                                                     15.7 kHz |                                                                             130 kHz |                                                                              105 kHz |                                                                              102 kHz |                                                                              92.9 kHz |                                                                               130 kHz |                                                                              142 kHz |
| Sequence load        |                                                                     6.47 kHz |                                                                            11.8 kHz |                                                                             8.14 kHz |                                                                             8.25 kHz |                                                                              7.14 kHz |                                                                              9.01 kHz |                                                                               10 kHz |

#### Gossip and Sequence size

| Method / measurement           | 0 edits<br>100 Frames<br>100 retained Insertions<br>0 edits since recreation | 1,000 edits<br>100 Frames<br>99 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>100 Frames<br>100 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>100 Frames<br>99 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>100 Frames<br>100 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>100 Frames<br>100 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>100 Frames<br>99 retained Insertions<br>5,000 edits since recreation |
| ------------------------------ | ---------------------------------------------------------------------------: | ----------------------------------------------------------------------------------: | -----------------------------------------------------------------------------------: | -----------------------------------------------------------------------------------: | ------------------------------------------------------------------------------------: | ------------------------------------------------------------------------------------: | -----------------------------------------------------------------------------------: |
| Sequence Cues                  |                                                                        310 B |                                                                               390 B |                                                                                417 B |                                                                                407 B |                                                                                 411 B |                                                                                 417 B |                                                                                407 B |
| Sequence MessagePack           |                                                                        440 B |                                                                               648 B |                                                                                747 B |                                                                                734 B |                                                                                 741 B |                                                                                 747 B |                                                                                734 B |
| Sequence MessagePack + gzip    |                                                                        348 B |                                                                               531 B |                                                                                609 B |                                                                                581 B |                                                                                 587 B |                                                                                 593 B |                                                                                582 B |
| Mean Gossip Cues               |                                                                            — |                                                                              12.1 B |                                                                               12.3 B |                                                                               12.3 B |                                                                                12.3 B |                                                                                12.3 B |                                                                               12.3 B |
| Mean Gossip MessagePack        |                                                                            — |                                                                              40.9 B |                                                                               41.1 B |                                                                               41.1 B |                                                                                41.1 B |                                                                                41.1 B |                                                                               41.1 B |
| Mean Gossip MessagePack + gzip |                                                                            — |                                                                              61.1 B |                                                                               61.4 B |                                                                               61.5 B |                                                                                61.5 B |                                                                                61.5 B |                                                                               61.5 B |

#### Estimated library memory

| Method / measurement | 0 edits<br>100 Frames<br>100 retained Insertions<br>0 edits since recreation | 1,000 edits<br>100 Frames<br>99 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>100 Frames<br>100 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>100 Frames<br>99 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>100 Frames<br>100 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>100 Frames<br>100 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>100 Frames<br>99 retained Insertions<br>5,000 edits since recreation |
| -------------------- | ---------------------------------------------------------------------------: | ----------------------------------------------------------------------------------: | -----------------------------------------------------------------------------------: | -----------------------------------------------------------------------------------: | ------------------------------------------------------------------------------------: | ------------------------------------------------------------------------------------: | -----------------------------------------------------------------------------------: |
| One instance         |                                                                      10.3 kB |                                                                             10.3 kB |                                                                              10.4 kB |                                                                              10.3 kB |                                                                               10.4 kB |                                                                               10.4 kB |                                                                              10.3 kB |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz.
API timings use a persistent Wasm singleton and exclude peer synchronization, codec probes and explicit JS process garbage collection. Memory is sampled from one separately hydrated owner in a fresh isolated runtime. Load includes MessagePack decoding and construction. Gossip sizes include actual messages and acknowledgements, encoded individually. Memory includes native allocations and JS containers, including Footage array slots; referenced application data is excluded, while Text includes its UTF-16 content.
[Full lifecycle results](benchmark/.results/tuple-lifecycle.md) · [Throughput results](benchmark/.results/tuple-throughput.md).

<!-- END GENERATED:tuple:lifecycle -->

#### Gossip and Sequence

<!-- BEGIN GENERATED:tuple:words -->

20 December 2026, 16:42 UTC · Local run
Application validation: **disabled**. Attachments: **disabled**. batchFor: **disabled**.

3 runs, 6,000 edits. Median results.

| Workload   | Mode  | Sequence | Sequence + gzip | Mean Gossip | Encode (Hz) | Load (Hz) | Receive batches (Hz) |
| ---------- | ----- | -------: | --------------: | ----------: | ----------: | --------: | -------------------: |
| append     | tuple |  29.9 kB |          5.5 kB |      38.3 B |    2.69 kHz |    449 Hz |              48.3 Hz |
| prepend    | tuple |  12.1 kB |         5.03 kB |      37.3 B |    3.06 kHz |    898 Hz |              68.3 Hz |
| random     | tuple |    48 kB |         28.1 kB |      45.3 B |    6.62 kHz |    429 Hz |              41.6 Hz |
| concurrent | tuple |  45.6 kB |         23.4 kB |        41 B |    4.25 kHz |    543 Hz |              49.4 Hz |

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

20 December 2026, 16:38 UTC · Local run

Application validation: **disabled**. Attachments: **disabled**. batchFor: **disabled**.
Acknowledged compaction and checkpoint recreation: **enabled**. 3 runs; arithmetic means.

The axis counts edits. Tuple capacity and Value capacity stay fixed; history grows between checkpoint recreations. Frames mean Projection.length, including empty fixed Tuple indices.

#### Capacity: 1

**Editing history**

#### Average throughput during editing to checkpoint (Hz)

| Method / measurement | 0 edits<br>1 Frames<br>1 retained Insertions<br>0 edits since recreation | 1,000 edits<br>0 Frames<br>0 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>1 Frames<br>1 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>0 Frames<br>0 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>1 Frames<br>1 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>1 Frames<br>1 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>0 Frames<br>0 retained Insertions<br>5,000 edits since recreation |
| -------------------- | -----------------------------------------------------------------------: | -------------------------------------------------------------------------------: | -------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: |
| apply.insert         |                                                                        — |                                                                          154 kHz |                                                                          171 kHz |                                                                           192 kHz |                                                                           207 kHz |                                                                           223 kHz |                                                                           233 kHz |
| apply.remove         |                                                                        — |                                                                          165 kHz |                                                                          178 kHz |                                                                           194 kHz |                                                                           212 kHz |                                                                           217 kHz |                                                                           227 kHz |
| apply.replace        |                                                                        — |                                                                          109 kHz |                                                                          125 kHz |                                                                           140 kHz |                                                                           152 kHz |                                                                           160 kHz |                                                                           166 kHz |
| frame                |                                                                        — |                                                                          1.2 MHz |                                                                          1.7 MHz |                                                                          1.74 MHz |                                                                          1.86 MHz |                                                                          2.09 MHz |                                                                          2.28 MHz |
| insert               |                                                                        — |                                                                          130 kHz |                                                                          166 kHz |                                                                           158 kHz |                                                                           180 kHz |                                                                           200 kHz |                                                                           212 kHz |
| remove               |                                                                        — |                                                                          124 kHz |                                                                          186 kHz |                                                                           167 kHz |                                                                           194 kHz |                                                                           213 kHz |                                                                           226 kHz |
| replace              |                                                                        — |                                                                          160 kHz |                                                                          189 kHz |                                                                           200 kHz |                                                                           217 kHz |                                                                           228 kHz |                                                                           238 kHz |

#### API throughput at checkpoint (Hz)

| Method / measurement | 0 edits<br>1 Frames<br>1 retained Insertions<br>0 edits since recreation | 1,000 edits<br>0 Frames<br>0 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>1 Frames<br>1 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>0 Frames<br>0 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>1 Frames<br>1 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>1 Frames<br>1 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>0 Frames<br>0 retained Insertions<br>5,000 edits since recreation |
| -------------------- | -----------------------------------------------------------------------: | -------------------------------------------------------------------------------: | -------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: |
| project              |                                                                 27.3 kHz |                                                                         40.3 kHz |                                                                         36.3 kHz |                                                                          32.7 kHz |                                                                            39 kHz |                                                                          38.6 kHz |                                                                          42.6 kHz |
| sequence             |                                                                 74.9 kHz |                                                                           11 kHz |                                                                          3.2 kHz |                                                                          2.26 kHz |                                                                          2.25 kHz |                                                                          2.83 kHz |                                                                          2.73 kHz |
| footage              |                                                                  291 kHz |                                                                          447 kHz |                                                                          357 kHz |                                                                           721 kHz |                                                                           698 kHz |                                                                           798 kHz |                                                                           719 kHz |

#### Codec throughput at checkpoint (Hz)

| Method / measurement | 0 edits<br>1 Frames<br>1 retained Insertions<br>0 edits since recreation | 1,000 edits<br>0 Frames<br>0 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>1 Frames<br>1 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>0 Frames<br>0 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>1 Frames<br>1 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>1 Frames<br>1 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>0 Frames<br>0 retained Insertions<br>5,000 edits since recreation |
| -------------------- | -----------------------------------------------------------------------: | -------------------------------------------------------------------------------: | -------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: |
| Sequence encode      |                                                                 55.6 kHz |                                                                          119 kHz |                                                                          220 kHz |                                                                          8.36 kHz |                                                                           116 kHz |                                                                           203 kHz |                                                                          7.99 kHz |
| Sequence decode      |                                                                  104 kHz |                                                                          404 kHz |                                                                          402 kHz |                                                                           204 kHz |                                                                           271 kHz |                                                                           435 kHz |                                                                           188 kHz |
| Sequence load        |                                                                 16.2 kHz |                                                                         13.6 kHz |                                                                         11.1 kHz |                                                                            12 kHz |                                                                          11.2 kHz |                                                                            10 kHz |                                                                            13 kHz |

#### Gossip and Sequence size

| Method / measurement           | 0 edits<br>1 Frames<br>1 retained Insertions<br>0 edits since recreation | 1,000 edits<br>0 Frames<br>0 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>1 Frames<br>1 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>0 Frames<br>0 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>1 Frames<br>1 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>1 Frames<br>1 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>0 Frames<br>0 retained Insertions<br>5,000 edits since recreation |
| ------------------------------ | -----------------------------------------------------------------------: | -------------------------------------------------------------------------------: | -------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: |
| Sequence Cues                  |                                                                     14 B |                                                                              8 B |                                                                             16 B |                                                                               8 B |                                                                              16 B |                                                                              16 B |                                                                               8 B |
| Sequence MessagePack           |                                                                     41 B |                                                                             35 B |                                                                             45 B |                                                                              35 B |                                                                              45 B |                                                                              45 B |                                                                              35 B |
| Sequence MessagePack + gzip    |                                                                     61 B |                                                                             55 B |                                                                           65.7 B |                                                                              55 B |                                                                              66 B |                                                                            65.3 B |                                                                              55 B |
| Mean Gossip Cues               |                                                                        — |                                                                           13.1 B |                                                                           13.3 B |                                                                            13.3 B |                                                                            13.3 B |                                                                            13.3 B |                                                                            13.3 B |
| Mean Gossip MessagePack        |                                                                        — |                                                                           41.8 B |                                                                           42.1 B |                                                                            42.1 B |                                                                            42.1 B |                                                                            42.1 B |                                                                            42.1 B |
| Mean Gossip MessagePack + gzip |                                                                        — |                                                                             62 B |                                                                           62.3 B |                                                                            62.3 B |                                                                            62.4 B |                                                                            62.4 B |                                                                            62.4 B |

#### Estimated library memory

| Method / measurement | 0 edits<br>1 Frames<br>1 retained Insertions<br>0 edits since recreation | 1,000 edits<br>0 Frames<br>0 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>1 Frames<br>1 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>0 Frames<br>0 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>1 Frames<br>1 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>1 Frames<br>1 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>0 Frames<br>0 retained Insertions<br>5,000 edits since recreation |
| -------------------- | -----------------------------------------------------------------------: | -------------------------------------------------------------------------------: | -------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: | --------------------------------------------------------------------------------: |
| One instance         |                                                                    584 B |                                                                            424 B |                                                                            584 B |                                                                             424 B |                                                                             584 B |                                                                             584 B |                                                                             424 B |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz.
API timings use a persistent Wasm singleton and exclude peer synchronization, codec probes and explicit JS process garbage collection. Memory is sampled from one separately hydrated owner in a fresh isolated runtime. Load includes MessagePack decoding and construction. Gossip sizes include actual messages and acknowledgements, encoded individually. Memory includes native allocations and JS containers, including Footage array slots; referenced application data is excluded, while Text includes its UTF-16 content.
[Full lifecycle results](benchmark/.results/value-lifecycle.md) · [Throughput results](benchmark/.results/value-throughput.md).

<!-- END GENERATED:value:benchmarks -->

#### Independent throughput

<!-- BEGIN GENERATED:value:throughput -->

20 December 2026, 16:38 UTC · Local run

Application validation: **disabled**. Attachments: **disabled**. batchFor: **disabled**.
3 runs; actual call-weighted throughput, in Hz. Each case starts from its own warmed fixture.
25 ms warmup; at least 100 ms measured API time per case.

| Method / case     | 1 capacity<br>1 Frames |
| ----------------- | ---------------------: |
| apply.duplicate   |                410 kHz |
| apply.insert      |                164 kHz |
| apply.remove      |                206 kHz |
| apply.replace     |                285 kHz |
| project.empty     |                164 kHz |
| project.sequence  |                186 kHz |
| footage           |               9.81 MHz |
| frame.head        |               14.3 MHz |
| frame.middle      |                 14 MHz |
| frame.random      |               13.7 MHz |
| frame.sameIndex   |               12.7 MHz |
| frame.tail        |                 12 MHz |
| group             |                273 kHz |
| insert.random     |                428 kHz |
| length            |               28.5 MHz |
| merge.duplicate   |               1.18 MHz |
| remove.index      |                360 kHz |
| replace.head      |                481 kHz |
| replace.middle    |                426 kHz |
| replace.random    |                434 kHz |
| replace.sameIndex |                416 kHz |
| replace.tail      |                463 kHz |
| sequence          |               1.59 MHz |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. Preparation, serialization, verification, destruction and explicit JS process garbage collection are outside API timings. Time-limited bursts retain their actual call counts; final states with different call counts are different document sizes.
[Full throughput results](benchmark/.results/value-throughput.md).

<!-- END GENERATED:value:throughput -->

#### Gossip and Sequence

<!-- BEGIN GENERATED:value:words -->

20 December 2026, 16:42 UTC · Local run
Application validation: **disabled**. Attachments: **disabled**. batchFor: **disabled**.

3 runs, 6,000 edits. Median results.

| Workload   | Mode  | Sequence | Sequence + gzip | Mean Gossip | Encode (Hz) | Load (Hz) | Receive batches (Hz) |
| ---------- | ----- | -------: | --------------: | ----------: | ----------: | --------: | -------------------: |
| append     | value |  63.8 kB |         23.6 kB |      55.6 B |    6.49 kHz |    347 Hz |              29.9 Hz |
| prepend    | value |  63.8 kB |         23.6 kB |      55.6 B |    5.67 kHz |    325 Hz |              30.7 Hz |
| random     | value |  45.8 kB |         18.8 kB |      49.6 B |     6.6 kHz |    561 Hz |              37.4 Hz |
| concurrent | value |  62.7 kB |         24.6 kB |      52.2 B |     5.9 kHz |    352 Hz |              31.3 Hz |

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

20 December 2026, 20:24 UTC · Local run

The latest verification passed 615 Vitest tests and 380 compatibility checks (1 failed).
The configured 100% coverage threshold is met (100% statements, 100% branches, 100% functions, 100% lines).
See the [test suites](test/README.md) and
[automated test report](https://sovereignbase.dev/sequencer/tests/).

### Tested realtime and offline text editing behaviour examples

- [Online and offline editors](test/invariants/convergence/delivery/offline_realtime_editing/README.md): six editors converge through delayed, reversed and shuffled delivery, including offline changes arriving during online editing.
- [Concurrent replacements](test/invariants/convergence/delivery/concurrent_replacement_delivery/README.md): independent replacement histories retain the same surviving content across delivery orders.
- [Restart and redelivery](test/invariants/convergence/persistence/restart_redelivery/README.md): stored Sequences preserve visible content through hydration, duplicate delivery and further edits.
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
