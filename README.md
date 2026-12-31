<a id="top"></a>

# Sequencer

<!-- BEGIN GENERATED:badges -->

[![npm](https://img.shields.io/npm/v/@sovereignbase/sequencer?logo=npm&logoColor=white&color=CB3837)](https://www.npmjs.com/package/@sovereignbase/sequencer)
[![JSR](https://jsr.io/badges/@sovereignbase/sequencer)](https://jsr.io/@sovereignbase/sequencer)
[![GitHub](https://img.shields.io/static/v1?label=GitHub&message=perf%2Fno-acknowledgements&color=181717&logo=github&logoColor=white)](https://github.com/sovereignbase/sequencer/tree/perf%2Fno-acknowledgements)
[![CI status](https://github.com/sovereignbase/sequencer/actions/workflows/ci.yaml/badge.svg?branch=perf%2Fno-acknowledgements)](https://github.com/sovereignbase/sequencer/actions/workflows/ci.yaml?query=branch%3Aperf%2Fno-acknowledgements)
[![Vitest](https://img.shields.io/badge/Vitest-Test%20report-6E9F18?logo=vitest)](https://sovereignbase.dev/sequencer/tests/)
[![Coverage](https://codecov.io/gh/sovereignbase/sequencer/branch/perf%2Fno-acknowledgements/graph/badge.svg)](https://app.codecov.io/gh/sovereignbase/sequencer/tree/perf%2Fno-acknowledgements)
[![License](https://img.shields.io/static/v1?label=License&message=Apache-2.0&color=blue)](https://github.com/sovereignbase/sequencer/blob/perf%2Fno-acknowledgements/LICENSE)

<!-- END GENERATED:badges -->

Provides a total order guarantee for distributed editing. It enables independently operating agents to concurrently edit a shared data structure and eventually converge on the same state without relying on network arrival order or perfectly synchronized clocks.

<a id="sequencer-features"></a>

## Key features <a href="#table-of-contents"><img align="right" src="./assets/jump-to-contents.svg" alt="↓ Jump to contents"></a>

<!-- BEGIN GENERATED:benchmark:bundle -->

### Moderate bundle size 📦

| Format   | Bundle | Minified | Minified + gzip |
| :------- | -----: | -------: | --------------: |
| ESM      | 228 kB |   175 kB |         61.5 kB |
| CommonJS | 228 kB |   175 kB |         61.5 kB |

31 December 2026, 01:51 UTC · Local run · $`npm run bench:bundle`
<br>
<sub>Bundled and minified using [tsdown](https://github.com/rolldown/tsdown). All measurements include WASM and external dependencies.</sub>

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

31 December 2026, 01:37 UTC · Local run · $`npm run test:compatibility`
<br>
<sub>Each runtime is tested against the same suite covering all public Projection methods.</sub>

<!-- END GENERATED:test:compatibility -->

<!-- BEGIN GENERATED:benchmark:summary -->

### Lifecycle performance

<pre><img src="benchmark/.results/summary.svg#gh-light-mode-only" alt="Lifecycle summary"><img src="benchmark/.results/summary.svg#gh-dark-mode-only" alt="Lifecycle summary"></pre>

31 December 2026, 01:48 UTC · Local run · $`npm run bench:summary`
<br>
<sub>Averages across list, map, text, tuple, value and all runs. Checkpoints count surviving positive Insertions. Removal history is retained. Memory overhead is the extra memory needed to use Sequencer. Storage and Gossip overhead are the extra bytes saved and sent with your content. Your content is excluded from these overheads. Edit time averages insert, replace and delete. Read time measures resolving a single frame. Apply time averages all sequential and concurrent cases, weighted by call count.</sub>

<!-- END GENERATED:benchmark:summary -->

## Table of Contents

- [Intro](#top)
- [Key features](#sequencer-features)
- [Map mode](#map-mode) · [Usage](#map-usage) · [Benchmarks](#map-benchmarks)
- [List mode](#list-mode) · [Usage](#list-usage) · [Benchmarks](#list-benchmarks)
- [Text mode](#text-mode) · [Usage](#text-usage) · [Benchmarks](#text-benchmarks)
- [Tuple mode](#tuple-mode) · [Usage](#tuple-usage) · [Benchmarks](#tuple-benchmarks)
- [Value mode](#value-mode) · [Usage](#value-usage) · [Benchmarks](#value-benchmarks)
- [Errors](#errors) · [Tests](#tests) · [Alternatives](#alternatives) · [License](#license)

Benchmark sizes and memory usage are measured in bytes (B), and throughput in hertz (Hz). All values are scaled using SI prefixes and displayed with up to three significant figures. Each power of ten represents a measurement checkpoint with the corresponding number of causal entries after compaction.

## Map mode

An unordered mapping of autonymous keys to application-defined values,
where each value is resolved through a partial view of its sequence.

<a id="map-usage"></a>

### Usage <a href="#table-of-contents"><img align="right" src="./assets/back-to-contents.svg" alt="↑ Back to contents"></a>

```ts
import { Projection } from '@sovereignbase/sequencer'

const map = new Projection<'map', string>({ mode: 'map' })

void map.replace({ value: 'Ada', start: 'name' })

// Export the sequence
const sequence = map.sequence() // [cues, footage?, attachments?]

// Create another replica
const replica = new Projection<'map', string>({
  mode: 'map',
  trustedSequence: sequence,
})

// Synchronize both replicas
void map.addEventListener('gossip', ({ detail }) => replica.apply(detail))
void replica.addEventListener('gossip', ({ detail }) => map.apply(detail))

// Listen for changes
void replica.addEventListener('change', ({ detail }) => console.log(detail)) // [key, value?]

// insert() and replace() are equivalent in map mode
void map.insert({ value: 'Lovelace', at: 'name' })

const value = replica.frame({ at: 'name' })
console.log(value) // 'Lovelace'

const keys = replica.attachments()
console.log(keys) // ['name']

const values = replica.footage()
console.log(values) // ['Lovelace']

const entries = replica.footage({ withAttachments: true })
console.log(entries) // [['name', 'Lovelace']]

void replica.remove({ start: 'name' })
console.log(map.frame({ at: 'name' })) // undefined

void map.destroy()
void replica.destroy()
```

Keys and values are returned in associative order while the projection remains
unchanged. Use `footage({ withAttachments: true })` to retrieve key–value pairs
in a single read. Calling `remove()` without arguments clears all keys.

Configure application-specific validation when constructing a `Projection`:

- `isValidFootage(key, value, projection)` validates values.
- `attachments.validator(key, projection)` validates keys.

Invalid local edits throw before mutation. Remote validation rejects the entire
Insertion, packed group or merged Sequence without preventing other Gossip
entries from applying. The `violation` event carries the rejected input.
Application predicates do not validate `trustedSequence`.

The `change` event carries `[key, value]` or `[key]` for deletion.

`group()` packs synchronous edits into one Gossip while edits and `change`
events remain immediate. Optional `batchFor` opens a Gossip window at the first
edit, including grouped edits. `destroy()` sends pending Gossip before releasing
state.

Initialize replicas from `sequence()`, register peers through `merge()` and
exchange `gossip` events through `apply()`.

Sequence Cues are `Uint8Array`. Use a binary-aware
serializer or structured clone to preserve them.

<a id="map-benchmarks"></a>

### Benchmarks

<!-- BEGIN GENERATED:benchmark:lifecycle:map -->

#### Scale up (Hz) <a href="#table-of-contents"><img align="right" src="./assets/back-to-contents.svg" alt="↑ Back to contents"></a>

| Method                          |      10¹ |      10² |      10³ |      10⁴ |
| :------------------------------ | -------: | -------: | -------: | -------: |
| apply.average                   |  235 kHz |  255 kHz |  238 kHz |  229 kHz |
| apply.concurrent                |  287 kHz |  290 kHz |  266 kHz |  280 kHz |
| apply.insert                    |  231 kHz |  301 kHz |  304 kHz |  246 kHz |
| apply.insert.concurrent         |  289 kHz |  306 kHz |  269 kHz |  299 kHz |
| apply.remove                    |  244 kHz |  251 kHz |  235 kHz |  209 kHz |
| apply.remove.concurrent         |  391 kHz |  388 kHz |  354 kHz |  375 kHz |
| apply.replace                   |  162 kHz |  171 kHz |  156 kHz |  156 kHz |
| apply.replace.concurrent        |  230 kHz |  223 kHz |  213 kHz |  213 kHz |
| attachments (after compaction)  |  403 kHz |  107 kHz | 14.9 kHz | 1.29 kHz |
| attachments (before compaction) |  334 kHz |   90 kHz | 10.5 kHz |  1.7 kHz |
| constructor                     | 13.8 kHz | 4.23 kHz |   391 Hz |  32.6 Hz |
| footage (after compaction)      |  338 kHz |  111 kHz | 13.4 kHz | 1.28 kHz |
| footage (before compaction)     |  260 kHz | 85.2 kHz | 7.93 kHz | 1.19 kHz |
| frame                           |  781 kHz |  733 kHz |  530 kHz |  447 kHz |
| insert                          |  235 kHz |  232 kHz |  206 kHz |  249 kHz |
| merge                           |   22 kHz | 3.04 kHz |   302 Hz |  22.7 Hz |
| remove                          |  226 kHz |  221 kHz |  211 kHz |  223 kHz |
| replace                         |  186 kHz |  170 kHz |  173 kHz |  180 kHz |
| sequence                        | 54.9 kHz | 12.4 kHz | 1.22 kHz |   121 Hz |

#### Scale down (Hz) <a href="#table-of-contents"><img align="right" src="./assets/back-to-contents.svg" alt="↑ Back to contents"></a>

| Method                          |      10³ |      10² |      10¹ |      10⁰ |
| :------------------------------ | -------: | -------: | -------: | -------: |
| apply.average                   |  247 kHz |  204 kHz | 86.2 kHz |   15 kHz |
| apply.concurrent                |  299 kHz |  313 kHz |  332 kHz |  349 kHz |
| apply.insert                    |  289 kHz |  311 kHz |  281 kHz |  106 kHz |
| apply.insert.concurrent         |  329 kHz |  353 kHz |  386 kHz |  365 kHz |
| apply.remove                    |  232 kHz |  259 kHz |  292 kHz |  274 kHz |
| apply.remove.concurrent         |  381 kHz |  409 kHz |  427 kHz |  466 kHz |
| apply.replace                   |  154 kHz | 80.3 kHz | 18.8 kHz | 2.66 kHz |
| apply.replace.concurrent        |  230 kHz |  233 kHz |  246 kHz |  281 kHz |
| attachments (after compaction)  |  8.4 kHz | 13.5 kHz | 15.1 kHz | 16.7 kHz |
| attachments (before compaction) | 8.96 kHz | 15.5 kHz | 16.6 kHz | 14.9 kHz |
| constructor                     |  19.5 Hz |  19.6 Hz |    23 Hz |  24.9 Hz |
| footage (after compaction)      | 8.62 kHz | 13.3 kHz | 13.7 kHz | 15.5 kHz |
| footage (before compaction)     | 7.87 kHz | 14.5 kHz | 13.9 kHz | 14.5 kHz |
| frame                           |  556 kHz |  737 kHz |  984 kHz |  907 kHz |
| insert                          |  235 kHz |  246 kHz |  306 kHz |  274 kHz |
| merge                           |  14.3 Hz |  14.5 Hz |  13.4 Hz |  14.9 Hz |
| remove                          |  242 kHz |  257 kHz |  337 kHz |  325 kHz |
| replace                         |  186 kHz |  219 kHz |  244 kHz |  184 kHz |
| sequence                        |  91.3 Hz |  93.8 Hz |  85.4 Hz |    88 Hz |

31 December 2026, 01:44 UTC · Local run · $`npm run bench:map:lifecycle`
<br>
<sub>Mean Hz across 5 runs. Checkpoints count causal entries after compaction. Application validation, optional attachments and batching disabled. Merge imports the compacted snapshot into an empty Projection.</sub>

[Full lifecycle results](benchmark/.results/map-lifecycle.md).

<!-- END GENERATED:benchmark:lifecycle:map -->

## List mode

An ordered sequence of application-defined values. Duplicates are allowed.
Indices shift with insertions and removals. All ranges are half-open.

<a id="list-usage"></a>

### Usage <a href="#table-of-contents"><img align="right" src="./assets/back-to-contents.svg" alt="↑ Back to contents"></a>

```ts
import { Projection } from '@sovereignbase/sequencer'

const list = new Projection<'list', string>({ mode: 'list' })

void list.insert({ value: ['Hello', 'World'], at: 0 })

// Export the sequence
const sequence = list.sequence() // [cues, footage?, attachments?]

// Create another replica
const replica = new Projection<'list', string>({
  mode: 'list',
  trustedSequence: sequence,
})

// Synchronize both replicas
void list.addEventListener('gossip', ({ detail }) => replica.apply(detail))
void replica.addEventListener('gossip', ({ detail }) => list.apply(detail))

// Listen for changes
void replica.addEventListener('change', ({ detail }) => console.log(detail))

void list.replace({ value: ['Dude'], start: 1, end: 2 })

const value = replica.frame({ at: 1 })
console.log(value) // 'Dude'

const values = replica.footage()
console.log(values) // ['Hello', 'Dude']

void replica.remove({ start: 0, end: 1 })
console.log(list.footage()) // ['Dude']
console.log(list.length) // 1

void list.destroy()
void replica.destroy()
```

Configure application-specific validation when constructing a `Projection`:

- `isValidFootage(value, projection)` validates individual values.
- `attachments.validator(attachment, projection)` validates attachments.

Each Insertion can carry one attachment that follows its Footage through
splitting, deletion and compaction. With `attachments: { inheritance: true }`,
an omitted attachment inherits from the preceding Frame, or the first Frame
when inserting at index 0.

- `frame({ withAttachment: true })` returns `[value, attachment?]`.
- `footage({ withAttachments: true })` returns `[values, attachment?][]`.
- `attachments()` returns flat `[start, end, attachment, ...]` ranges.

Invalid local edits throw before mutation. Remote application validation rejects
the entire Insertion, packed group or merged Sequence. Other Gossip entries may
still apply.

The `violation` event carries the original rejected input.

Changes contain `[start, end]` for deletion, `[start, end, footage]` or
`[start, end, footage, attachment]` for insertion.

`trustedSequence` is not validated by application predicates.

`group()` packs synchronous edits into one Gossip while edits and `change`
events remain immediate. Optional `batchFor` starts a Gossip window at the first
edit, including grouped edits. `destroy()` sends pending Gossip before releasing
state.

For synchronization, initialize peers from `list.sequence()`, register them
with `merge()` and exchange `gossip` events through `apply()` in both directions.

Sequence Cues are `Uint8Array`, preserve them with
a binary-aware serializer or structured clone.

<a id="list-benchmarks"></a>

### Benchmarks

<!-- BEGIN GENERATED:benchmark:lifecycle:list -->

#### Scale up (Hz) <a href="#table-of-contents"><img align="right" src="./assets/back-to-contents.svg" alt="↑ Back to contents"></a>

| Method                          |      10¹ |      10² |      10³ |      10⁴ |
| :------------------------------ | -------: | -------: | -------: | -------: |
| apply.average                   |  224 kHz |  223 kHz |  182 kHz | 97.7 kHz |
| apply.concurrent                |  287 kHz |  226 kHz |  177 kHz |   84 kHz |
| apply.insert                    |  188 kHz |  248 kHz |  243 kHz |  218 kHz |
| apply.insert.concurrent         |  314 kHz |  231 kHz |  239 kHz |  181 kHz |
| apply.insert.concurrent.head    |  260 kHz |  228 kHz |  211 kHz |  188 kHz |
| apply.insert.concurrent.middle  |  331 kHz |  265 kHz |  244 kHz |  177 kHz |
| apply.insert.concurrent.random  |  356 kHz |  253 kHz |  252 kHz |  179 kHz |
| apply.insert.concurrent.tail    |  377 kHz |  222 kHz |  299 kHz |  252 kHz |
| apply.insert.head               |  110 kHz |  216 kHz |  216 kHz |  212 kHz |
| apply.insert.middle             |  269 kHz |  250 kHz |  266 kHz |  227 kHz |
| apply.insert.random             |  264 kHz |  274 kHz |  250 kHz |  199 kHz |
| apply.insert.tail               |  229 kHz |  266 kHz |  255 kHz |  259 kHz |
| apply.remove                    |  265 kHz |  285 kHz |  231 kHz |  241 kHz |
| apply.remove.concurrent         |  369 kHz |  338 kHz |  333 kHz |  276 kHz |
| apply.remove.concurrent.head    |  327 kHz |  402 kHz |  348 kHz |  249 kHz |
| apply.remove.concurrent.middle  |  447 kHz |  372 kHz |  334 kHz |  279 kHz |
| apply.remove.concurrent.random  |  303 kHz |  318 kHz |  338 kHz |  298 kHz |
| apply.remove.concurrent.tail    |  452 kHz |  322 kHz |  375 kHz |  293 kHz |
| apply.remove.head               |  254 kHz |  269 kHz |  257 kHz |  248 kHz |
| apply.remove.middle             |  249 kHz |  297 kHz |  234 kHz |  261 kHz |
| apply.remove.random             |  312 kHz |  284 kHz |  240 kHz |  200 kHz |
| apply.remove.tail               |  258 kHz |  295 kHz |  260 kHz |  270 kHz |
| apply.replace                   |  144 kHz |  167 kHz |  158 kHz |  150 kHz |
| apply.replace.concurrent        |  224 kHz |  169 kHz |  119 kHz | 64.3 kHz |
| apply.replace.concurrent.head   |  220 kHz |  140 kHz |  149 kHz |  112 kHz |
| apply.replace.concurrent.middle |  222 kHz |  196 kHz |  107 kHz |  129 kHz |
| apply.replace.concurrent.random |  229 kHz |  177 kHz |  145 kHz | 68.4 kHz |
| apply.replace.concurrent.tail   |  230 kHz |  191 kHz |  112 kHz |   70 kHz |
| apply.replace.head              |  117 kHz |  155 kHz |  149 kHz |  150 kHz |
| apply.replace.middle            |  150 kHz |  174 kHz |  170 kHz |  157 kHz |
| apply.replace.random            |  147 kHz |  174 kHz |  149 kHz |  135 kHz |
| apply.replace.tail              |  174 kHz |  175 kHz |  164 kHz |  162 kHz |
| attachments (after compaction)  | 1.27 MHz |  858 kHz |  433 kHz |  248 kHz |
| attachments (before compaction) |  853 kHz |  547 kHz |  390 kHz |  284 kHz |
| constructor                     | 14.2 kHz | 3.59 kHz |   224 Hz |  1.63 Hz |
| footage (after compaction)      |  390 kHz |  124 kHz | 18.5 kHz | 1.41 kHz |
| footage (before compaction)     |  246 kHz | 76.7 kHz | 9.24 kHz |   838 Hz |
| frame                           | 1.05 MHz |  642 kHz |  542 kHz |  599 kHz |
| frame.head                      |  689 kHz |  468 kHz |  518 kHz |  557 kHz |
| frame.middle                    | 1.13 MHz |  752 kHz |  716 kHz |  953 kHz |
| frame.random                    | 1.25 MHz |  605 kHz |  403 kHz |  347 kHz |
| frame.tail                      | 1.56 MHz |  947 kHz |  688 kHz | 1.11 MHz |
| insert                          |  340 kHz |  272 kHz |  235 kHz |  241 kHz |
| insert.head                     |  318 kHz |  288 kHz |  237 kHz |  261 kHz |
| insert.middle                   |  315 kHz |  253 kHz |  250 kHz |  230 kHz |
| insert.random                   |  346 kHz |  285 kHz |  223 kHz |  195 kHz |
| insert.tail                     |  428 kHz |  291 kHz |  293 kHz |  310 kHz |
| merge                           | 15.4 kHz | 2.27 kHz |   166 Hz |  1.82 Hz |
| remove                          |  294 kHz |  197 kHz |  209 kHz |  178 kHz |
| remove.head                     |  310 kHz |  216 kHz |  220 kHz |  164 kHz |
| remove.middle                   |  270 kHz |  190 kHz |  218 kHz |  212 kHz |
| remove.random                   |  283 kHz |  207 kHz |  190 kHz |  163 kHz |
| remove.tail                     |  277 kHz |  201 kHz |  213 kHz |  182 kHz |
| replace                         |  170 kHz |  143 kHz |  157 kHz |  127 kHz |
| replace.head                    |  184 kHz |  145 kHz |  154 kHz |  124 kHz |
| replace.middle                  |  143 kHz |  157 kHz |  166 kHz |  127 kHz |
| replace.random                  |  205 kHz |  157 kHz |  147 kHz |  118 kHz |
| replace.tail                    |  197 kHz |  160 kHz |  164 kHz |  150 kHz |
| sequence                        | 25.8 kHz | 5.42 kHz |   500 Hz |  38.8 Hz |

#### Scale down (Hz) <a href="#table-of-contents"><img align="right" src="./assets/back-to-contents.svg" alt="↑ Back to contents"></a>

| Method                          |      10³ |      10² |      10¹ |      10⁰ |
| :------------------------------ | -------: | -------: | -------: | -------: |
| apply.average                   |  146 kHz |  130 kHz |  174 kHz |  191 kHz |
| apply.concurrent                |  148 kHz | 92.1 kHz |  154 kHz |  209 kHz |
| apply.insert                    |  163 kHz |  247 kHz |  208 kHz |  165 kHz |
| apply.insert.concurrent         |  166 kHz | 56.4 kHz |  169 kHz |  249 kHz |
| apply.insert.concurrent.head    |  258 kHz | 40.9 kHz |  152 kHz |  213 kHz |
| apply.insert.concurrent.middle  |  171 kHz | 42.7 kHz |  175 kHz |  261 kHz |
| apply.insert.concurrent.random  |  203 kHz | 70.9 kHz |  176 kHz |  271 kHz |
| apply.insert.concurrent.tail    |  189 kHz |  326 kHz |  302 kHz |  273 kHz |
| apply.insert.head               |  208 kHz |  250 kHz |  161 kHz | 87.4 kHz |
| apply.insert.middle             |  200 kHz |  270 kHz |  243 kHz |  233 kHz |
| apply.insert.random             |  190 kHz |  244 kHz |  259 kHz |  293 kHz |
| apply.insert.tail               |  164 kHz |  231 kHz |  207 kHz |  235 kHz |
| apply.remove                    |  239 kHz |  268 kHz |  273 kHz |  286 kHz |
| apply.remove.concurrent         |  290 kHz |  399 kHz |  394 kHz |  351 kHz |
| apply.remove.concurrent.head    |  280 kHz |  446 kHz |  374 kHz |  366 kHz |
| apply.remove.concurrent.middle  |  318 kHz |  421 kHz |  422 kHz |  370 kHz |
| apply.remove.concurrent.random  |  281 kHz |  364 kHz |  395 kHz |  409 kHz |
| apply.remove.concurrent.tail    |  286 kHz |  377 kHz |  392 kHz |  336 kHz |
| apply.remove.head               |  259 kHz |  303 kHz |  279 kHz |  239 kHz |
| apply.remove.middle             |  267 kHz |  291 kHz |  276 kHz |  356 kHz |
| apply.remove.random             |  190 kHz |  232 kHz |  261 kHz |  291 kHz |
| apply.remove.tail               |  269 kHz |  325 kHz |  290 kHz |  359 kHz |
| apply.replace                   |  144 kHz |  182 kHz |  164 kHz |  179 kHz |
| apply.replace.concurrent        |  135 kHz | 93.4 kHz |  118 kHz |  149 kHz |
| apply.replace.concurrent.head   |  144 kHz | 55.9 kHz |  135 kHz |  190 kHz |
| apply.replace.concurrent.middle |  135 kHz |  169 kHz |  134 kHz |  138 kHz |
| apply.replace.concurrent.random |  149 kHz |  125 kHz |  131 kHz |  190 kHz |
| apply.replace.concurrent.tail   |  147 kHz |  166 kHz |  170 kHz |  175 kHz |
| apply.replace.head              |  147 kHz |  184 kHz |  151 kHz |  149 kHz |
| apply.replace.middle            |  146 kHz |  197 kHz |  175 kHz |  203 kHz |
| apply.replace.random            |  135 kHz |  163 kHz |  161 kHz |  196 kHz |
| apply.replace.tail              |  153 kHz |  189 kHz |  177 kHz |  185 kHz |
| attachments (after compaction)  |  293 kHz |  302 kHz |  278 kHz |  416 kHz |
| attachments (before compaction) |  366 kHz |  465 kHz |  382 kHz |  481 kHz |
| constructor                     | 0.632 Hz |  0.56 Hz | 0.561 Hz | 0.567 Hz |
| footage (after compaction)      | 2.25 kHz | 3.28 kHz | 18.7 kHz | 86.3 kHz |
| footage (before compaction)     |   932 Hz | 3.22 kHz | 12.9 kHz |  134 kHz |
| frame                           |  689 kHz | 1.01 MHz | 1.07 MHz | 1.13 MHz |
| frame.head                      |  719 kHz | 1.15 MHz | 1.08 MHz |  748 kHz |
| frame.middle                    | 1.13 MHz | 1.54 MHz | 1.34 MHz |  1.6 MHz |
| frame.random                    |  363 kHz |  548 kHz |  744 kHz | 1.28 MHz |
| frame.tail                      | 1.32 MHz | 1.69 MHz | 1.43 MHz | 1.72 MHz |
| insert                          | 46.9 kHz |  281 kHz |  248 kHz |  147 kHz |
| insert.head                     |  247 kHz |  324 kHz |  305 kHz |  107 kHz |
| insert.middle                   |  211 kHz |  284 kHz |  232 kHz |  260 kHz |
| insert.random                   |  179 kHz |  216 kHz |  238 kHz |  260 kHz |
| insert.tail                     | 14.2 kHz |  371 kHz |  267 kHz |  281 kHz |
| merge                           | 0.582 Hz | 0.568 Hz | 0.538 Hz | 0.552 Hz |
| remove                          |  222 kHz |  289 kHz |  279 kHz |  266 kHz |
| remove.head                     |  220 kHz |  305 kHz |  282 kHz |  292 kHz |
| remove.middle                   |  245 kHz |  314 kHz |  283 kHz |  284 kHz |
| remove.random                   |  185 kHz |  237 kHz |  251 kHz |  230 kHz |
| remove.tail                     |  255 kHz |  318 kHz |  308 kHz |  300 kHz |
| replace                         |  139 kHz |  171 kHz |  183 kHz |  159 kHz |
| replace.head                    |  131 kHz |  160 kHz |  178 kHz |  156 kHz |
| replace.middle                  |  156 kHz |  191 kHz |  202 kHz |  174 kHz |
| replace.random                  |  129 kHz |  168 kHz |  173 kHz |  179 kHz |
| replace.tail                    |  144 kHz |  202 kHz |  184 kHz |  154 kHz |
| sequence                        |  7.54 Hz |  9.87 Hz |  8.75 Hz |   8.8 Hz |

31 December 2026, 01:44 UTC · Local run · $`npm run bench:list:lifecycle`
<br>
<sub>Mean Hz across 5 runs. Checkpoints count causal entries after compaction. Application validation, optional attachments and batching disabled. Merge imports the compacted snapshot into an empty Projection.</sub>

[Full lifecycle results](benchmark/.results/list-lifecycle.md).

<!-- END GENERATED:benchmark:lifecycle:list -->

## Text mode

An ordered sequence of UTF-16 code units. Indices shift with insertions and removals, all ranges are half-open.
<a id="text-usage"></a>

### Usage <a href="#table-of-contents"><img align="right" src="./assets/back-to-contents.svg" alt="↑ Back to contents"></a>

```ts
const text = new Projection({ mode: 'text' })
text.insert({ value: 'Hello', at: 0 })
text.replace({ value: 'h', start: 0, end: 1 })
console.log(text.frame()) // 'h'
console.log(text.footage({ inclusiveStart: 0, exclusiveEnd: 4 })) // 'hell'
const snapshot = text.sequence()
const restored = new Projection({
  mode: 'text',
  trustedSequence: snapshot,
})
console.log(restored.footage()) // 'hello'
text.destroy()
restored.destroy()
```

Text Footage must be a string. Optional `isValidFootage(value, projection)`
validates the complete string. Optional attachments use `attachments.validator(attachment, projection)`.
Each Insertion can carry one attachment, which follows its text through splitting,
deletion and compaction. With `attachments: { inheritance: true }`, an omitted
attachment inherits from the preceding character, or the first character at index 0.

```ts
const formatted = new Projection<'text', never, { bold: boolean }>({
  mode: 'text',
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
Sequence Cues are `Uint8Array`; preserve them with
a binary-aware serializer or structured clone.

<a id="text-benchmarks"></a>

### Benchmarks

<!-- BEGIN GENERATED:benchmark:lifecycle:text -->

#### Scale up (Hz) <a href="#table-of-contents"><img align="right" src="./assets/back-to-contents.svg" alt="↑ Back to contents"></a>

| Method                          |      10¹ |      10² |      10³ |      10⁴ |
| :------------------------------ | -------: | -------: | -------: | -------: |
| apply.average                   |  243 kHz |  277 kHz |  165 kHz | 43.7 kHz |
| apply.concurrent                |  321 kHz |  308 kHz |  147 kHz | 25.5 kHz |
| apply.insert                    |  203 kHz |  278 kHz |  235 kHz |  242 kHz |
| apply.insert.concurrent         |  395 kHz |  352 kHz |  173 kHz |  111 kHz |
| apply.insert.concurrent.head    |  362 kHz |  324 kHz |  135 kHz | 99.9 kHz |
| apply.insert.concurrent.middle  |  422 kHz |  388 kHz |  183 kHz |  125 kHz |
| apply.insert.concurrent.random  |  435 kHz |  392 kHz |  189 kHz |  124 kHz |
| apply.insert.concurrent.tail    |  382 kHz |  335 kHz |  284 kHz |  269 kHz |
| apply.insert.head               |  118 kHz |  234 kHz |  246 kHz |  256 kHz |
| apply.insert.middle             |  296 kHz |  307 kHz |  240 kHz |  234 kHz |
| apply.insert.random             |  313 kHz |  301 kHz |  230 kHz |  228 kHz |
| apply.insert.tail               |  242 kHz |  318 kHz |  234 kHz |  276 kHz |
| apply.remove                    |  267 kHz |  318 kHz |  251 kHz |  271 kHz |
| apply.remove.concurrent         |  377 kHz |  426 kHz |  349 kHz |  332 kHz |
| apply.remove.concurrent.head    |  340 kHz |  440 kHz |  383 kHz |  332 kHz |
| apply.remove.concurrent.middle  |  391 kHz |  440 kHz |  377 kHz |  314 kHz |
| apply.remove.concurrent.random  |  334 kHz |  404 kHz |  333 kHz |  345 kHz |
| apply.remove.concurrent.tail    |  513 kHz |  450 kHz |  321 kHz |  361 kHz |
| apply.remove.head               |  260 kHz |  311 kHz |  244 kHz |  272 kHz |
| apply.remove.middle             |  250 kHz |  317 kHz |  275 kHz |  301 kHz |
| apply.remove.random             |  346 kHz |  338 kHz |  229 kHz |  228 kHz |
| apply.remove.tail               |  286 kHz |  315 kHz |  261 kHz |  296 kHz |
| apply.replace                   |  160 kHz |  201 kHz |  155 kHz |  166 kHz |
| apply.replace.concurrent        |  243 kHz |  221 kHz | 96.5 kHz | 12.8 kHz |
| apply.replace.concurrent.head   |  259 kHz |  193 kHz |  109 kHz | 66.6 kHz |
| apply.replace.concurrent.middle |  251 kHz |  252 kHz |  105 kHz |  115 kHz |
| apply.replace.concurrent.random |  234 kHz |  239 kHz |  127 kHz | 21.7 kHz |
| apply.replace.concurrent.tail   |  273 kHz |  222 kHz |  127 kHz | 48.2 kHz |
| apply.replace.head              |  132 kHz |  176 kHz |  152 kHz |  163 kHz |
| apply.replace.middle            |  157 kHz |  205 kHz |  165 kHz |  171 kHz |
| apply.replace.random            |  178 kHz |  214 kHz |  151 kHz |  152 kHz |
| apply.replace.tail              |  196 kHz |  217 kHz |  153 kHz |  182 kHz |
| attachments (after compaction)  |  994 kHz |  798 kHz |  389 kHz |  212 kHz |
| attachments (before compaction) |  651 kHz |  480 kHz |  405 kHz |  286 kHz |
| constructor                     | 11.6 kHz | 3.36 kHz |   211 Hz |  2.09 Hz |
| footage (after compaction)      |  238 kHz | 87.6 kHz | 10.2 kHz | 1.11 kHz |
| footage (before compaction)     |  180 kHz |   68 kHz | 8.15 kHz | 1.07 kHz |
| frame                           |  644 kHz |  695 kHz |  488 kHz |  574 kHz |
| frame.head                      |  422 kHz |  519 kHz |  409 kHz |  496 kHz |
| frame.middle                    |  844 kHz |  776 kHz |  611 kHz |  837 kHz |
| frame.random                    |  982 kHz |  691 kHz |  417 kHz |  376 kHz |
| frame.tail                      | 1.07 MHz |  957 kHz |  602 kHz |  954 kHz |
| insert                          |  322 kHz |  323 kHz |  240 kHz |  269 kHz |
| insert.head                     |  362 kHz |  349 kHz |  241 kHz |  276 kHz |
| insert.middle                   |  279 kHz |  306 kHz |  245 kHz |  273 kHz |
| insert.random                   |  335 kHz |  332 kHz |  211 kHz |  220 kHz |
| insert.tail                     |  336 kHz |  314 kHz |  274 kHz |  341 kHz |
| merge                           | 14.2 kHz | 2.46 kHz |   152 Hz |  1.96 Hz |
| remove                          |  263 kHz |  254 kHz |  211 kHz |  211 kHz |
| remove.head                     |  267 kHz |  247 kHz |  216 kHz |  210 kHz |
| remove.middle                   |  239 kHz |  269 kHz |  224 kHz |  239 kHz |
| remove.random                   |  273 kHz |  244 kHz |  190 kHz |  191 kHz |
| remove.tail                     |  280 kHz |  274 kHz |  217 kHz |  214 kHz |
| replace                         |  183 kHz |  185 kHz |  153 kHz |  142 kHz |
| replace.head                    |  199 kHz |  172 kHz |  152 kHz |  146 kHz |
| replace.middle                  |  168 kHz |  187 kHz |  161 kHz |  133 kHz |
| replace.random                  |  189 kHz |  201 kHz |  146 kHz |  141 kHz |
| replace.tail                    |  189 kHz |  194 kHz |  154 kHz |  156 kHz |
| sequence                        | 24.2 kHz | 4.78 kHz |   449 Hz |  59.6 Hz |

#### Scale down (Hz) <a href="#table-of-contents"><img align="right" src="./assets/back-to-contents.svg" alt="↑ Back to contents"></a>

| Method                          |      10³ |      10² |      10¹ |      10⁰ |
| :------------------------------ | -------: | -------: | -------: | -------: |
| apply.average                   |  113 kHz |  155 kHz |  242 kHz |  148 kHz |
| apply.concurrent                |  108 kHz |  145 kHz |  235 kHz |  143 kHz |
| apply.insert                    |  143 kHz |  219 kHz |  257 kHz |  142 kHz |
| apply.insert.concurrent         | 82.3 kHz |  138 kHz |  265 kHz |  222 kHz |
| apply.insert.concurrent.head    |  162 kHz |  119 kHz |  244 kHz |  214 kHz |
| apply.insert.concurrent.middle  | 61.6 kHz |  150 kHz |  271 kHz |  290 kHz |
| apply.insert.concurrent.random  |  135 kHz |  151 kHz |  263 kHz |  203 kHz |
| apply.insert.concurrent.tail    |  225 kHz |  292 kHz |  373 kHz |  326 kHz |
| apply.insert.head               |  209 kHz |  218 kHz |  217 kHz |   74 kHz |
| apply.insert.middle             |  202 kHz |  235 kHz |  305 kHz |  188 kHz |
| apply.insert.random             |  201 kHz |  226 kHz |  290 kHz |  259 kHz |
| apply.insert.tail               |  129 kHz |  209 kHz |  252 kHz |  234 kHz |
| apply.remove                    |  256 kHz |  276 kHz |  350 kHz |  273 kHz |
| apply.remove.concurrent         |  316 kHz |  364 kHz |  484 kHz |  380 kHz |
| apply.remove.concurrent.head    |  311 kHz |  401 kHz |  457 kHz |  357 kHz |
| apply.remove.concurrent.middle  |  361 kHz |  397 kHz |  524 kHz |  508 kHz |
| apply.remove.concurrent.random  |  301 kHz |  332 kHz |  482 kHz |  320 kHz |
| apply.remove.concurrent.tail    |  300 kHz |  346 kHz |  492 kHz |  464 kHz |
| apply.remove.head               |  272 kHz |  268 kHz |  360 kHz |  270 kHz |
| apply.remove.middle             |  305 kHz |  311 kHz |  353 kHz |  312 kHz |
| apply.remove.random             |  192 kHz |  239 kHz |  317 kHz |  258 kHz |
| apply.remove.tail               |  295 kHz |  298 kHz |  383 kHz |  274 kHz |
| apply.replace                   |  149 kHz |  166 kHz |  209 kHz |  136 kHz |
| apply.replace.concurrent        |  108 kHz |  113 kHz |  180 kHz | 88.5 kHz |
| apply.replace.concurrent.head   |  100 kHz |  104 kHz |  191 kHz |  160 kHz |
| apply.replace.concurrent.middle |  104 kHz |  138 kHz |  208 kHz | 76.6 kHz |
| apply.replace.concurrent.random |  117 kHz |  130 kHz |  186 kHz |  109 kHz |
| apply.replace.concurrent.tail   |  118 kHz |  148 kHz |  218 kHz | 96.3 kHz |
| apply.replace.head              |  153 kHz |  165 kHz |  198 kHz |  132 kHz |
| apply.replace.middle            |  176 kHz |  185 kHz |  232 kHz |  173 kHz |
| apply.replace.random            |  128 kHz |  145 kHz |  200 kHz |  163 kHz |
| apply.replace.tail              |  151 kHz |  174 kHz |  211 kHz |  147 kHz |
| attachments (after compaction)  |  209 kHz |  376 kHz |  400 kHz |  311 kHz |
| attachments (before compaction) |  269 kHz |  370 kHz |  438 kHz |  407 kHz |
| constructor                     | 0.562 Hz | 0.583 Hz | 0.613 Hz | 0.516 Hz |
| footage (after compaction)      | 2.17 kHz | 4.02 kHz | 19.2 kHz | 89.2 kHz |
| footage (before compaction)     |   828 Hz | 2.65 kHz | 24.9 kHz |  155 kHz |
| frame                           |  645 kHz |  719 kHz | 1.07 MHz | 1.04 MHz |
| frame.head                      |  642 kHz |  807 kHz |  919 kHz |  620 kHz |
| frame.middle                    | 1.03 MHz | 1.17 MHz | 1.55 MHz | 1.42 MHz |
| frame.random                    |  358 kHz |  424 kHz |  909 kHz | 1.34 MHz |
| frame.tail                      | 1.18 MHz | 1.39 MHz | 1.77 MHz | 1.61 MHz |
| insert                          |  122 kHz |  198 kHz |  306 kHz |  129 kHz |
| insert.head                     |  271 kHz |  286 kHz |  367 kHz |  102 kHz |
| insert.middle                   |  219 kHz |  239 kHz |  321 kHz |  253 kHz |
| insert.random                   |  178 kHz |  178 kHz |  295 kHz |  286 kHz |
| insert.tail                     |  126 kHz |  230 kHz |  300 kHz |  252 kHz |
| merge                           | 0.578 Hz | 0.569 Hz | 0.607 Hz | 0.517 Hz |
| remove                          |  235 kHz |  256 kHz |  355 kHz |  283 kHz |
| remove.head                     |  231 kHz |  246 kHz |  357 kHz |  280 kHz |
| remove.middle                   |  280 kHz |  295 kHz |  384 kHz |  272 kHz |
| remove.random                   |  192 kHz |  215 kHz |  314 kHz |  276 kHz |
| remove.tail                     |  259 kHz |  298 kHz |  380 kHz |  326 kHz |
| replace                         |  144 kHz |  161 kHz |  226 kHz |  161 kHz |
| replace.head                    |  136 kHz |  166 kHz |  205 kHz |  142 kHz |
| replace.middle                  |  158 kHz |  195 kHz |  261 kHz |  189 kHz |
| replace.random                  |  131 kHz |  132 kHz |  211 kHz |  172 kHz |
| replace.tail                    |  156 kHz |  172 kHz |  237 kHz |  159 kHz |
| sequence                        |  6.75 Hz |  8.47 Hz |  9.55 Hz |  8.98 Hz |

31 December 2026, 01:48 UTC · Local run · $`npm run bench:text:lifecycle`
<br>
<sub>Mean Hz across 5 runs. Checkpoints count causal entries after compaction. Application validation, optional attachments and batching disabled. Merge imports the compacted snapshot into an empty Projection.</sub>

[Full lifecycle results](benchmark/.results/text-lifecycle.md).

<!-- END GENERATED:benchmark:lifecycle:text -->

## Tuple mode

Each index retains its position after removals. Empty slots read as `undefined`.
Omit `maxLength` to allow the index extent to grow.

<a id="tuple-usage"></a>

### Usage <a href="#table-of-contents"><img align="right" src="./assets/back-to-contents.svg" alt="↑ Back to contents"></a>

```ts
const tuple = new Projection<'tuple', string>({
  mode: 'tuple',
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
Sequence Cues are `Uint8Array`; preserve them with
a binary-aware serializer or structured clone.

<a id="tuple-benchmarks"></a>

### Benchmarks

<!-- BEGIN GENERATED:benchmark:lifecycle:tuple -->

#### Scale up (Hz) <a href="#table-of-contents"><img align="right" src="./assets/back-to-contents.svg" alt="↑ Back to contents"></a>

| Method                          |      10¹ |      10² |      10³ |      10⁴ |
| :------------------------------ | -------: | -------: | -------: | -------: |
| apply.average                   |  219 kHz |  278 kHz |  216 kHz |  100 kHz |
| apply.concurrent                |  250 kHz |  357 kHz |  237 kHz |  156 kHz |
| apply.insert                    |  214 kHz |  224 kHz |  223 kHz |  119 kHz |
| apply.insert.concurrent         |  280 kHz |  448 kHz |  273 kHz |  259 kHz |
| apply.insert.concurrent.head    |  276 kHz |  393 kHz |  261 kHz |  213 kHz |
| apply.insert.concurrent.middle  |  314 kHz |  445 kHz |  311 kHz |  281 kHz |
| apply.insert.concurrent.random  |  300 kHz |  495 kHz |  271 kHz |  261 kHz |
| apply.insert.concurrent.tail    |  342 kHz |  479 kHz |  303 kHz |  320 kHz |
| apply.insert.head               |  123 kHz |  125 kHz |  124 kHz | 55.2 kHz |
| apply.insert.middle             |  268 kHz |  270 kHz |  308 kHz |  212 kHz |
| apply.insert.random             |  304 kHz |  379 kHz |  342 kHz |  223 kHz |
| apply.insert.tail               |  297 kHz |  333 kHz |  299 kHz |  241 kHz |
| apply.remove                    |  225 kHz |  292 kHz |  257 kHz |  154 kHz |
| apply.remove.concurrent         |  308 kHz |  411 kHz |  315 kHz |  176 kHz |
| apply.remove.concurrent.head    |  284 kHz |  363 kHz |  333 kHz |  238 kHz |
| apply.remove.concurrent.middle  |  322 kHz |  432 kHz |  339 kHz |  241 kHz |
| apply.remove.concurrent.random  |  396 kHz |  443 kHz |  360 kHz |  142 kHz |
| apply.remove.concurrent.tail    |  303 kHz |  424 kHz |  290 kHz |  222 kHz |
| apply.remove.head               |  199 kHz |  261 kHz |  264 kHz |  189 kHz |
| apply.remove.middle             |  271 kHz |  283 kHz |  314 kHz |  220 kHz |
| apply.remove.random             |  283 kHz |  315 kHz |  190 kHz |  106 kHz |
| apply.remove.tail               |  256 kHz |  368 kHz |  343 kHz |  208 kHz |
| apply.replace                   |  181 kHz |  192 kHz |  165 kHz | 45.3 kHz |
| apply.replace.concurrent        |  196 kHz |  269 kHz |  175 kHz |  121 kHz |
| apply.replace.concurrent.head   |  150 kHz |  210 kHz |  165 kHz |  139 kHz |
| apply.replace.concurrent.middle |  187 kHz |  238 kHz |  185 kHz |  151 kHz |
| apply.replace.concurrent.random |  368 kHz |  552 kHz |  199 kHz | 80.5 kHz |
| apply.replace.concurrent.tail   |  205 kHz |  252 kHz |  184 kHz |  156 kHz |
| apply.replace.head              |  134 kHz |  126 kHz |  108 kHz | 30.1 kHz |
| apply.replace.middle            |  166 kHz |  195 kHz |  177 kHz | 67.8 kHz |
| apply.replace.random            |  291 kHz |  353 kHz |  313 kHz |  114 kHz |
| apply.replace.tail              |  203 kHz |  220 kHz |  178 kHz | 47.9 kHz |
| constructor                     | 11.4 kHz | 8.53 kHz | 2.74 kHz |   451 Hz |
| footage (after compaction)      |  224 kHz |  123 kHz |  118 kHz | 80.7 kHz |
| footage (before compaction)     |  134 kHz | 68.8 kHz |   62 kHz | 67.7 kHz |
| frame                           |  715 kHz |  651 kHz |  407 kHz |  376 kHz |
| frame.head                      |  460 kHz |  374 kHz |  236 kHz |  186 kHz |
| frame.middle                    |  839 kHz |  779 kHz |  539 kHz |  487 kHz |
| frame.random                    | 1.15 MHz |  938 kHz |  680 kHz |  720 kHz |
| frame.tail                      |  934 kHz |  987 kHz |  561 kHz |  625 kHz |
| insert                          |  352 kHz |  408 kHz |  261 kHz |  246 kHz |
| insert.head                     |  336 kHz |  332 kHz |  215 kHz |  203 kHz |
| insert.middle                   |  375 kHz |  432 kHz |  241 kHz |  231 kHz |
| insert.random                   |  356 kHz |  416 kHz |  263 kHz |  246 kHz |
| insert.tail                     |  380 kHz |  376 kHz |  289 kHz |  263 kHz |
| merge                           | 20.4 kHz | 6.81 kHz | 1.78 kHz |   290 Hz |
| remove                          |  150 kHz |  168 kHz |  101 kHz |   97 kHz |
| remove.head                     |  137 kHz |  192 kHz |  102 kHz |  105 kHz |
| remove.middle                   |  176 kHz |  143 kHz |  121 kHz |  117 kHz |
| remove.random                   |  204 kHz |  215 kHz |  145 kHz | 74.6 kHz |
| remove.tail                     |  136 kHz |  218 kHz |  114 kHz |  119 kHz |
| replace                         |  122 kHz |  147 kHz | 85.9 kHz | 74.3 kHz |
| replace.head                    |  104 kHz |  123 kHz |   88 kHz | 70.9 kHz |
| replace.middle                  |  118 kHz |  139 kHz | 86.7 kHz | 94.3 kHz |
| replace.random                  |  171 kHz |  195 kHz | 93.1 kHz | 55.8 kHz |
| replace.tail                    |  122 kHz |  151 kHz | 91.3 kHz |  107 kHz |
| sequence                        | 48.1 kHz |   22 kHz | 4.04 kHz |   419 Hz |

#### Scale down (Hz) <a href="#table-of-contents"><img align="right" src="./assets/back-to-contents.svg" alt="↑ Back to contents"></a>

| Method                          |      10³ |      10² |      10¹ |      10⁰ |
| :------------------------------ | -------: | -------: | -------: | -------: |
| apply.average                   | 48.2 kHz | 64.5 kHz | 93.4 kHz | 56.9 kHz |
| apply.concurrent                |  134 kHz |  317 kHz |  280 kHz |  207 kHz |
| apply.insert                    | 92.7 kHz |  150 kHz |  195 kHz |  124 kHz |
| apply.insert.concurrent         |  468 kHz |  443 kHz |  409 kHz |  264 kHz |
| apply.insert.concurrent.head    |  381 kHz |  384 kHz |  351 kHz |  275 kHz |
| apply.insert.concurrent.middle  |  503 kHz |  477 kHz |  428 kHz |  312 kHz |
| apply.insert.concurrent.random  |  525 kHz |  456 kHz |  528 kHz |  266 kHz |
| apply.insert.concurrent.tail    |  502 kHz |  476 kHz |  445 kHz |  282 kHz |
| apply.insert.head               | 29.2 kHz | 58.5 kHz |   83 kHz | 56.3 kHz |
| apply.insert.middle             |  325 kHz |  337 kHz |  359 kHz |  239 kHz |
| apply.insert.random             |  440 kHz |  372 kHz |  357 kHz |  230 kHz |
| apply.insert.tail               |  369 kHz |  347 kHz |  370 kHz |  268 kHz |
| apply.remove                    | 66.6 kHz |  164 kHz |  311 kHz |  188 kHz |
| apply.remove.concurrent         | 88.4 kHz |  330 kHz |  303 kHz |  256 kHz |
| apply.remove.concurrent.head    |  422 kHz |  384 kHz |  366 kHz |  274 kHz |
| apply.remove.concurrent.middle  |  203 kHz |  396 kHz |  288 kHz |  313 kHz |
| apply.remove.concurrent.random  | 33.4 kHz |  275 kHz |  490 kHz |  273 kHz |
| apply.remove.concurrent.tail    |  455 kHz |  412 kHz |  414 kHz |  308 kHz |
| apply.remove.head               |  250 kHz |  262 kHz |  293 kHz |  157 kHz |
| apply.remove.middle             |  323 kHz |  232 kHz |  384 kHz |  260 kHz |
| apply.remove.random             | 20.6 kHz |  243 kHz |  363 kHz |  184 kHz |
| apply.remove.tail               |  325 kHz |  360 kHz |  332 kHz |  294 kHz |
| apply.replace                   | 13.4 kHz |   18 kHz | 23.1 kHz | 13.6 kHz |
| apply.replace.concurrent        |  143 kHz |  249 kHz |  243 kHz |  154 kHz |
| apply.replace.concurrent.head   |  228 kHz |  202 kHz |  186 kHz |  103 kHz |
| apply.replace.concurrent.middle |  263 kHz |  219 kHz |  219 kHz |  154 kHz |
| apply.replace.concurrent.random |  154 kHz |  477 kHz |  532 kHz |  292 kHz |
| apply.replace.concurrent.tail   |  271 kHz |  232 kHz |  238 kHz |  179 kHz |
| apply.replace.head              |  7.4 kHz | 5.49 kHz | 6.17 kHz | 3.63 kHz |
| apply.replace.middle            | 15.1 kHz |  220 kHz |  233 kHz |  149 kHz |
| apply.replace.random            |  103 kHz |  259 kHz |  385 kHz |  267 kHz |
| apply.replace.tail              | 15.8 kHz |  189 kHz |  261 kHz |  181 kHz |
| constructor                     |   216 Hz |   244 Hz |   240 Hz |   208 Hz |
| footage (after compaction)      | 93.1 kHz | 96.5 kHz | 95.2 kHz |  121 kHz |
| footage (before compaction)     | 65.6 kHz |  114 kHz |  110 kHz |  101 kHz |
| frame                           |  458 kHz |  541 kHz |  602 kHz |  421 kHz |
| frame.head                      |  249 kHz |  307 kHz |  356 kHz |  297 kHz |
| frame.middle                    |  692 kHz |  668 kHz |  696 kHz |  421 kHz |
| frame.random                    |  642 kHz |  936 kHz |  998 kHz |  532 kHz |
| frame.tail                      |  803 kHz |  745 kHz |  847 kHz |  586 kHz |
| insert                          |  424 kHz |  343 kHz |  372 kHz |  274 kHz |
| insert.head                     |  340 kHz |  301 kHz |  367 kHz |  256 kHz |
| insert.middle                   |  392 kHz |  336 kHz |  389 kHz |  272 kHz |
| insert.random                   |  451 kHz |  395 kHz |  477 kHz |  287 kHz |
| insert.tail                     |  405 kHz |  346 kHz |  382 kHz |  294 kHz |
| merge                           |   154 Hz |   148 Hz |   145 Hz |   130 Hz |
| remove                          | 29.6 kHz | 77.3 kHz |  192 kHz |  163 kHz |
| remove.head                     | 56.4 kHz |  102 kHz |  226 kHz |  146 kHz |
| remove.middle                   | 39.1 kHz | 85.9 kHz |  207 kHz |  167 kHz |
| remove.random                   | 31.7 kHz |  107 kHz |  207 kHz |  165 kHz |
| remove.tail                     | 28.9 kHz |  111 kHz |  254 kHz |  188 kHz |
| replace                         | 83.7 kHz |  128 kHz |  159 kHz | 90.2 kHz |
| replace.head                    |  152 kHz |  136 kHz |  141 kHz | 81.6 kHz |
| replace.middle                  |  166 kHz |  135 kHz |  147 kHz | 95.1 kHz |
| replace.random                  | 39.7 kHz |  165 kHz |  234 kHz |  137 kHz |
| replace.tail                    |  173 kHz |  143 kHz |  165 kHz | 86.2 kHz |
| sequence                        |   850 Hz |  1.1 kHz |   985 Hz |   832 Hz |

31 December 2026, 01:48 UTC · Local run · $`npm run bench:tuple:lifecycle`
<br>
<sub>Mean Hz across 5 runs. Checkpoints count causal entries after compaction. Application validation, optional attachments and batching disabled. Merge imports the compacted snapshot into an empty Projection.</sub>

[Full lifecycle results](benchmark/.results/tuple-lifecycle.md).

<!-- END GENERATED:benchmark:lifecycle:tuple -->

## Value mode

One application value without a single-element Footage wrapper. `undefined`
means empty, with length 0; any other value has length 1. Value uses the same
conflict and causality rules as Tuple.

<a id="value-usage"></a>

### Usage <a href="#table-of-contents"><img align="right" src="./assets/back-to-contents.svg" alt="↑ Back to contents"></a>

```ts
const value = new Projection<'value', number[]>({ mode: 'value' })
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
Sequence Cues are `Uint8Array`; preserve them with
a binary-aware serializer or structured clone.

<a id="value-benchmarks"></a>

### Benchmarks

<!-- BEGIN GENERATED:benchmark:lifecycle:value -->

#### Scale up (Hz) <a href="#table-of-contents"><img align="right" src="./assets/back-to-contents.svg" alt="↑ Back to contents"></a>

| Method                      |      10¹ |      10² |      10³ |      10⁴ |
| :-------------------------- | -------: | -------: | -------: | -------: |
| apply.average               |  164 kHz |  140 kHz |  206 kHz |  169 kHz |
| apply.concurrent            |  167 kHz |  138 kHz |  196 kHz |  163 kHz |
| apply.insert                |  198 kHz |  174 kHz |  246 kHz |  199 kHz |
| apply.insert.concurrent     |  174 kHz |  132 kHz |  176 kHz |  165 kHz |
| apply.remove                |  215 kHz |  194 kHz |  221 kHz |  233 kHz |
| apply.remove.concurrent     |  210 kHz |  196 kHz |  303 kHz |  248 kHz |
| apply.replace               |  134 kHz |  111 kHz |  191 kHz |  164 kHz |
| apply.replace.concurrent    |  140 kHz |  117 kHz |  161 kHz |  126 kHz |
| constructor                 | 20.3 kHz |  8.7 kHz | 3.81 kHz |   476 Hz |
| footage (after compaction)  |  657 kHz |  398 kHz |  605 kHz |  383 kHz |
| footage (before compaction) |  546 kHz |  313 kHz |  449 kHz |  485 kHz |
| frame                       |  691 kHz |  270 kHz |  535 kHz |  444 kHz |
| insert                      |  123 kHz |  108 kHz |  160 kHz |  145 kHz |
| merge                       |   43 kHz | 12.9 kHz | 2.95 kHz |   254 Hz |
| remove                      |  135 kHz |  100 kHz |  152 kHz |  126 kHz |
| replace                     |  116 kHz | 88.8 kHz |  131 kHz | 90.7 kHz |
| sequence                    | 84.2 kHz | 29.4 kHz | 14.6 kHz | 1.81 kHz |

31 December 2026, 01:48 UTC · Local run · $`npm run bench:value:lifecycle`
<br>
<sub>Mean Hz across 5 runs. Value checkpoints count history before compaction, starting from one entry each time. Complete cycles may cross the target. Compaction returns to one entry. No scale down. Application validation, optional attachments and batching disabled. Merge imports the compacted snapshot into an empty Projection.</sub>

[Full lifecycle results](benchmark/.results/value-lifecycle.md).

<!-- END GENERATED:benchmark:lifecycle:value -->

## Errors <a href="#table-of-contents"><img align="right" src="./assets/back-to-contents.svg" alt="↑ Back to contents"></a>

| Code                           | Meaning                                            |
| ------------------------------ | -------------------------------------------------- |
| `CALLER_ERROR`                 | A local argument or constructor option is invalid. |
| `UNKNOWN_ERROR`                | An unexpected error, retains the original error.   |
| `PROJECTION_DESTROYED`         | An operation requires a live Projection.           |
| `NATIVE_OPERATION_FAILED`      | The native runtime reported a failure.             |
| `FOOTAGE_VALIDATION_FAILED`    | A local application value was rejected.            |
| `ATTACHMENT_VALIDATION_FAILED` | A local attachment or map key was rejected.        |

## Tests <a href="#table-of-contents"><img align="right" src="./assets/back-to-contents.svg" alt="↑ Back to contents"></a>

<!-- BEGIN GENERATED:test -->

### Behaviour guaranteed by excessive tests

The latest verification passed 636 Vitest tests.
Coverage was not collected in the latest Vitest run.
See the [test suites](test/README.md) and
[automated test report](https://sovereignbase.dev/sequencer/tests/).

31 December 2026, 01:41 UTC · Local run · $`npm run test`

<!-- END GENERATED:test -->

### Tested realtime and offline text editing behaviour examples

- [Online and offline editors](test/invariants/convergence/delivery/offline_realtime_editing/README.md): six editors converge through delayed, reversed and shuffled delivery, including offline changes arriving during online editing.
- [Concurrent replacements](test/invariants/convergence/delivery/concurrent_replacement_delivery/README.md): independent replacement histories retain the same surviving content across delivery orders.
- [Restart and redelivery](test/invariants/convergence/persistence/restart_redelivery/README.md): stored Sequences preserve visible content through hydration, duplicate delivery and further edits.
- [Peer-to-peer fanout](test/integration/fanout_peer_to_peer/README.md): independently editing browser peers synchronize through BroadcastChannel.
- [WebSocket fanout](test/integration/fanout_websocket/README.md): three browser peers converge through a stateless binary Gossip relay.

## Alternatives <a href="#table-of-contents"><img align="right" src="./assets/back-to-contents.svg" alt="↑ Back to contents"></a>

Check out these alternative CRDT libraries:

<table align="center">
  <tr>
    <td align="center" width="220" height="160">
      <a href="https://github.com/automerge/automerge">
        <img src="./assets/automerge.svg" width="180" alt="Automerge logo"><br>
        <strong>Automerge</strong>
      </a>
    </td>
    <td align="center" width="220" height="160">
      <a href="https://github.com/yjs/yjs">
        <img src="./assets/yjs.svg" width="64" height="64" alt="Yjs logo"><br>
        <strong>Yjs</strong>
      </a>
    </td>
  </tr>
  <tr>
    <td align="center" width="220" height="160">
      <a href="https://github.com/josephg/diamond-types">
        <img src="./assets/diamond.svg" width="64" height="64" alt="Diamond symbol"><br>
        <strong>Diamond Types</strong>
      </a>
    </td>
    <td align="center" width="220" height="160">
      <a href="https://github.com/loro-dev/loro">
        <img src="./assets/loro.svg" width="64" height="64" alt="Loro logo"><br>
        <strong>Loro</strong>
      </a>
    </td>
  </tr>
</table>

## License <a href="#table-of-contents"><img align="right" src="./assets/back-to-contents.svg" alt="↑ Back to contents"></a>

Licensed under the Apache License, Version 2.0.

Copyright © 2026 Sovereignbase.
