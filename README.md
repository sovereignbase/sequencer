<a id="top"></a>

# Sequencer

<!-- BEGIN GENERATED:badges -->

[![npm](https://img.shields.io/npm/v/@sovereignbase/sequencer?logo=npm&logoColor=white&color=CB3837)](https://www.npmjs.com/package/@sovereignbase/sequencer)
[![JSR](https://jsr.io/badges/@sovereignbase/sequencer)](https://jsr.io/@sovereignbase/sequencer)
[![GitHub](https://img.shields.io/static/v1?label=GitHub&message=refactor%2Fsimplify-public-api&color=181717&logo=github&logoColor=white)](https://github.com/sovereignbase/sequencer/tree/refactor%2Fsimplify-public-api)
[![CI status](https://github.com/sovereignbase/sequencer/actions/workflows/ci.yaml/badge.svg?branch=refactor%2Fsimplify-public-api)](https://github.com/sovereignbase/sequencer/actions/workflows/ci.yaml?query=branch%3Arefactor%2Fsimplify-public-api)
[![Vitest](https://img.shields.io/badge/Vitest-Test%20report-6E9F18?logo=vitest)](https://sovereignbase.dev/sequencer/tests/)
[![Coverage](https://codecov.io/gh/sovereignbase/sequencer/branch/refactor%2Fsimplify-public-api/graph/badge.svg)](https://app.codecov.io/gh/sovereignbase/sequencer/tree/refactor%2Fsimplify-public-api)
[![License](https://img.shields.io/static/v1?label=License&message=Apache-2.0&color=blue)](https://github.com/sovereignbase/sequencer/blob/refactor%2Fsimplify-public-api/LICENSE)

<!-- END GENERATED:badges -->

Provides a total order guarantee for distributed editing. It enables independently operating agents to concurrently edit a shared data structure and eventually converge on the same state without relying on network arrival order or perfectly synchronized clocks.

<a id="sequencer-features"></a>

## Key features <a href="#table-of-contents"><img align="right" src="./assets/jump-to-contents.svg" alt="↓ Jump to contents"></a>

<!-- BEGIN GENERATED:benchmark:bundle -->

### Moderate bundle size 📦

| Format   | Bundle | Minified | Minified + gzip |
| :------- | -----: | -------: | --------------: |
| ESM      | 233 kB |   180 kB |         62.3 kB |
| CommonJS | 233 kB |   180 kB |         62.4 kB |

20 December 2026, 20:19 UTC · Local run · $`npm run bench:bundle`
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

30 December 2026, 07:52 UTC · Local run · $`npm run test:compatibility`
<br>
<sub>Each runtime is tested against the same suite covering all public Projection methods.</sub>

<!-- END GENERATED:test:compatibility -->

<!-- BEGIN GENERATED:benchmark:summary -->

### No ever-growing history 🍃

<pre><img src="benchmark/.results/summary.svg#gh-light-mode-only" alt="Lifecycle summary"><img src="benchmark/.results/summary.svg#gh-dark-mode-only" alt="Lifecycle summary"></pre>

29 December 2026, 20:24 UTC · Local run · $`npm run bench:summary`
<br>
<sub>Averages across list, map, text, tuple, value and all runs. Memory overhead estimates the extra memory needed to use Sequencer. Storage overhead is the extra data saved with your content. Gossip overhead is the extra data sent per message. Your content is excluded from these overheads. Edit time averages insert, replace and delete. Read time measures resolving a single frame. Apply time averages all sequential and concurrent cases, weighted by call count.</sub>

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

const map = new Projection<'map', string>({ mode: 'map', authorID: 1 })

void map.replace({ value: 'Ada', start: 'name' })

// Export the sequence
const sequence = map.sequence() // [cues, footage?, attachments?]

// Create another replica
const replica = new Projection<'map', string>({
  mode: 'map',
  authorID: 2,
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

Authors must be registered before acknowledging removals. `sequence()` discards
fully acknowledged removals. Sequence Cues are `Uint8Array`. Use a binary-aware
serializer or structured clone to preserve them.

<a id="map-benchmarks"></a>

### Benchmarks

<!-- BEGIN GENERATED:benchmark:lifecycle:map -->

#### Scale up (Hz) <a href="#table-of-contents"><img align="right" src="./assets/back-to-contents.svg" alt="↑ Back to contents"></a>

| Method                          |      10¹ |      10² |      10³ |      10⁴ |     10⁵ |
| :------------------------------ | -------: | -------: | -------: | -------: | ------: |
| apply.average                   |  162 kHz |  197 kHz |  194 kHz |  219 kHz | 192 kHz |
| apply.concurrent                |  188 kHz |  215 kHz |  214 kHz |  248 kHz | 223 kHz |
| apply.insert                    |  161 kHz |  223 kHz |  246 kHz |  264 kHz | 231 kHz |
| apply.insert.concurrent         |  223 kHz |  260 kHz |  248 kHz |  305 kHz | 269 kHz |
| apply.remove                    |  176 kHz |  221 kHz |  201 kHz |  218 kHz | 181 kHz |
| apply.remove.concurrent         |  206 kHz |  233 kHz |  248 kHz |  283 kHz | 249 kHz |
| apply.replace                   |  119 kHz |  134 kHz |  130 kHz |  144 kHz | 126 kHz |
| apply.replace.concurrent        |  154 kHz |  174 kHz |  173 kHz |  190 kHz | 175 kHz |
| attachments (after compaction)  |  782 kHz |  250 kHz | 54.1 kHz | 5.79 kHz |  333 Hz |
| attachments (before compaction) |  532 kHz |  199 kHz | 35.8 kHz | 2.86 kHz |  179 Hz |
| constructor                     | 18.2 kHz | 10.8 kHz | 2.84 kHz |   294 Hz | 22.8 Hz |
| footage (after compaction)      |  559 kHz |  214 kHz | 45.4 kHz | 5.27 kHz |  313 Hz |
| footage (before compaction)     |  327 kHz |  120 kHz | 16.9 kHz | 1.57 kHz |  150 Hz |
| frame                           |  774 kHz |  644 kHz |  640 kHz |  593 kHz | 538 kHz |
| insert                          |  172 kHz |  226 kHz |  227 kHz |  247 kHz | 224 kHz |
| merge                           | 58.9 kHz | 18.6 kHz |  2.3 kHz |   274 Hz | 17.8 Hz |
| remove                          |  210 kHz |  198 kHz |  192 kHz |  211 kHz | 188 kHz |
| replace                         |  175 kHz |  189 kHz |  190 kHz |  204 kHz | 168 kHz |
| sequence                        | 67.7 kHz | 15.2 kHz | 1.83 kHz |   183 Hz | 12.2 Hz |

#### Scale down (Hz) <a href="#table-of-contents"><img align="right" src="./assets/back-to-contents.svg" alt="↑ Back to contents"></a>

| Method                          |      10⁴ |      10³ |      10² |      10¹ |      10⁰ |
| :------------------------------ | -------: | -------: | -------: | -------: | -------: |
| apply.average                   |  189 kHz |  245 kHz |  255 kHz |  285 kHz |  250 kHz |
| apply.concurrent                |  223 kHz |  279 kHz |  287 kHz |  322 kHz |  282 kHz |
| apply.insert                    |  213 kHz |  284 kHz |  293 kHz |  287 kHz |  248 kHz |
| apply.insert.concurrent         |  283 kHz |  342 kHz |  349 kHz |  398 kHz |  336 kHz |
| apply.remove                    |  179 kHz |  243 kHz |  257 kHz |  318 kHz |  285 kHz |
| apply.remove.concurrent         |  245 kHz |  323 kHz |  323 kHz |  350 kHz |  323 kHz |
| apply.replace                   |  127 kHz |  164 kHz |  173 kHz |  196 kHz |  176 kHz |
| apply.replace.concurrent        |  171 kHz |  211 kHz |  223 kHz |  256 kHz |  225 kHz |
| attachments (after compaction)  | 6.03 kHz | 67.2 kHz |  248 kHz |  589 kHz |  761 kHz |
| attachments (before compaction) | 1.39 kHz | 16.4 kHz |  132 kHz |  442 kHz |  579 kHz |
| constructor                     |   393 Hz |  3.8 kHz | 7.53 kHz | 18.8 kHz | 24.5 kHz |
| footage (after compaction)      |  5.6 kHz | 58.5 kHz |  185 kHz |  480 kHz |  615 kHz |
| footage (before compaction)     | 1.02 kHz | 10.9 kHz | 76.9 kHz |  251 kHz |  348 kHz |
| frame                           |  534 kHz |  837 kHz |  913 kHz | 1.87 MHz | 1.54 MHz |
| insert                          |  203 kHz |  278 kHz |  275 kHz |  339 kHz |  280 kHz |
| merge                           |   253 Hz | 2.66 kHz |   16 kHz | 69.1 kHz |  124 kHz |
| remove                          |  201 kHz |  280 kHz |  246 kHz |  373 kHz |  303 kHz |
| replace                         |  169 kHz |  238 kHz |  243 kHz |  303 kHz |  211 kHz |
| sequence                        |  17.6 Hz |   277 Hz | 2.39 kHz | 13.7 kHz | 25.1 kHz |

29 December 2026, 19:36 UTC · Local run · $`npm run bench:map:lifecycle`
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

const list = new Projection<'list', string>({ mode: 'list', authorID: 1 })

void list.insert({ value: ['Hello', 'World'], at: 0 })

// Export the sequence
const sequence = list.sequence() // [cues, footage?, attachments?]

// Create another replica
const replica = new Projection<'list', string>({
  mode: 'list',
  authorID: 2,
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

Authors must be registered before acknowledging removals. `sequence()` discards
fully acknowledged removals. Sequence Cues are `Uint8Array`, preserve them with
a binary-aware serializer or structured clone.

<a id="list-benchmarks"></a>

### Benchmarks

<!-- BEGIN GENERATED:benchmark:lifecycle:list -->

#### Scale up (Hz) <a href="#table-of-contents"><img align="right" src="./assets/back-to-contents.svg" alt="↑ Back to contents"></a>

| Method                          |      10¹ |      10² |      10³ |      10⁴ |      10⁵ |
| :------------------------------ | -------: | -------: | -------: | -------: | -------: |
| apply.average                   |  120 kHz |  119 kHz |   99 kHz | 48.4 kHz | 33.9 kHz |
| apply.concurrent                |  136 kHz |  125 kHz | 93.8 kHz | 39.6 kHz | 24.9 kHz |
| apply.insert                    |  120 kHz |  149 kHz |  148 kHz |  171 kHz |  137 kHz |
| apply.insert.concurrent         |  178 kHz |  151 kHz |  113 kHz | 63.7 kHz | 35.8 kHz |
| apply.insert.concurrent.head    |  182 kHz |  135 kHz |  115 kHz | 67.6 kHz | 95.8 kHz |
| apply.insert.concurrent.middle  |  184 kHz |  150 kHz |  121 kHz | 67.7 kHz | 36.2 kHz |
| apply.insert.concurrent.random  |  190 kHz |  159 kHz |  107 kHz | 59.9 kHz | 30.4 kHz |
| apply.insert.concurrent.tail    |  172 kHz |  167 kHz |  152 kHz |  191 kHz |  127 kHz |
| apply.insert.head               | 66.3 kHz |  124 kHz |  135 kHz |  161 kHz |  143 kHz |
| apply.insert.middle             |  183 kHz |  161 kHz |  150 kHz |  192 kHz |  134 kHz |
| apply.insert.random             |  177 kHz |  175 kHz |  159 kHz |  167 kHz |  124 kHz |
| apply.insert.tail               |  158 kHz |  155 kHz |  162 kHz |  190 kHz |  149 kHz |
| apply.remove                    |  142 kHz |  136 kHz |  120 kHz |  161 kHz |  119 kHz |
| apply.remove.concurrent         |  140 kHz |  151 kHz |  134 kHz |  153 kHz | 95.6 kHz |
| apply.remove.concurrent.head    |  125 kHz |  150 kHz |  134 kHz |  150 kHz | 81.6 kHz |
| apply.remove.concurrent.middle  |  157 kHz |  154 kHz |  142 kHz |  172 kHz | 96.1 kHz |
| apply.remove.concurrent.random  |  126 kHz |  148 kHz |  131 kHz |  141 kHz |  105 kHz |
| apply.remove.concurrent.tail    |  165 kHz |  154 kHz |  135 kHz |  154 kHz |  108 kHz |
| apply.remove.head               |  140 kHz |  124 kHz |  106 kHz |  166 kHz |  114 kHz |
| apply.remove.middle             |  132 kHz |  140 kHz |  134 kHz |  172 kHz |  129 kHz |
| apply.remove.random             |  154 kHz |  149 kHz |  119 kHz |  139 kHz |  104 kHz |
| apply.remove.tail               |  144 kHz |  138 kHz |  138 kHz |  172 kHz |  133 kHz |
| apply.replace                   | 79.8 kHz | 81.6 kHz | 82.1 kHz | 98.5 kHz | 66.4 kHz |
| apply.replace.concurrent        |  109 kHz | 92.6 kHz | 71.4 kHz | 27.7 kHz |   33 kHz |
| apply.replace.concurrent.head   |  103 kHz | 86.5 kHz | 66.9 kHz | 36.2 kHz | 33.7 kHz |
| apply.replace.concurrent.middle |  117 kHz | 94.9 kHz | 74.4 kHz | 41.5 kHz | 43.8 kHz |
| apply.replace.concurrent.random |  109 kHz |   96 kHz | 83.8 kHz | 33.5 kHz | 31.6 kHz |
| apply.replace.concurrent.tail   |  110 kHz | 96.1 kHz | 86.1 kHz | 28.4 kHz | 69.6 kHz |
| apply.replace.head              | 62.3 kHz | 74.2 kHz | 81.1 kHz | 93.8 kHz | 66.2 kHz |
| apply.replace.middle            | 83.1 kHz |   86 kHz | 78.3 kHz |  109 kHz | 74.3 kHz |
| apply.replace.random            |   85 kHz | 81.6 kHz | 82.6 kHz | 93.3 kHz |   63 kHz |
| apply.replace.tail              |  101 kHz | 92.5 kHz | 87.8 kHz |  104 kHz | 66.6 kHz |
| attachments (after compaction)  |  564 kHz |  499 kHz |  407 kHz |  311 kHz |  103 kHz |
| attachments (before compaction) |  397 kHz |  322 kHz |  300 kHz |  181 kHz | 97.2 kHz |
| constructor                     | 12.8 kHz | 7.41 kHz | 2.48 kHz |   300 Hz |  19.5 Hz |
| footage (after compaction)      |  217 kHz | 99.8 kHz | 15.8 kHz |  2.2 kHz |   162 Hz |
| footage (before compaction)     |  127 kHz | 47.7 kHz | 7.24 kHz |   601 Hz |    29 Hz |
| frame                           |  574 kHz |  445 kHz |  349 kHz |  532 kHz |  433 kHz |
| frame.head                      |  411 kHz |  342 kHz |  291 kHz |  555 kHz |  458 kHz |
| frame.middle                    |  600 kHz |  531 kHz |  442 kHz |  790 kHz |  750 kHz |
| frame.random                    |  639 kHz |  398 kHz |  276 kHz |  305 kHz |  225 kHz |
| frame.tail                      |  802 kHz |  614 kHz |  481 kHz |  901 kHz |  875 kHz |
| insert                          |  189 kHz |  189 kHz |  152 kHz |  183 kHz |  133 kHz |
| insert.head                     |  186 kHz |  190 kHz |  154 kHz |  212 kHz |  140 kHz |
| insert.middle                   |  172 kHz |  178 kHz |  159 kHz |  200 kHz |  136 kHz |
| insert.random                   |  207 kHz |  180 kHz |  131 kHz |  148 kHz |  117 kHz |
| insert.tail                     |  213 kHz |  215 kHz |  179 kHz |  212 kHz |  146 kHz |
| merge                           | 37.9 kHz | 8.35 kHz |   940 Hz |   117 Hz |  6.92 Hz |
| remove                          |  138 kHz |  134 kHz |  118 kHz |  142 kHz | 88.1 kHz |
| remove.head                     |  143 kHz |  137 kHz |  119 kHz |  150 kHz | 78.3 kHz |
| remove.middle                   |  138 kHz |  138 kHz |  129 kHz |  148 kHz |  100 kHz |
| remove.random                   |  163 kHz |  125 kHz |  108 kHz |  130 kHz | 85.2 kHz |
| remove.tail                     |  136 kHz |  138 kHz |  118 kHz |  144 kHz | 92.4 kHz |
| replace                         |  101 kHz |  106 kHz | 89.1 kHz |  109 kHz | 63.1 kHz |
| replace.head                    | 95.7 kHz |  101 kHz | 96.1 kHz |  105 kHz | 52.2 kHz |
| replace.middle                  | 90.3 kHz |  109 kHz | 94.6 kHz |  116 kHz | 60.7 kHz |
| replace.random                  |  123 kHz |  105 kHz | 78.9 kHz | 94.9 kHz | 61.3 kHz |
| replace.tail                    |  118 kHz |  114 kHz | 90.1 kHz |  128 kHz | 87.3 kHz |
| sequence                        | 30.9 kHz | 9.59 kHz |   914 Hz |   117 Hz |  5.67 Hz |

#### Scale down (Hz) <a href="#table-of-contents"><img align="right" src="./assets/back-to-contents.svg" alt="↑ Back to contents"></a>

| Method                          |      10⁴ |      10³ |      10² |      10¹ |      10⁰ |
| :------------------------------ | -------: | -------: | -------: | -------: | -------: |
| apply.average                   | 16.1 kHz | 86.6 kHz |  167 kHz |  197 kHz |  217 kHz |
| apply.concurrent                | 11.7 kHz | 89.1 kHz |  153 kHz |  198 kHz |  237 kHz |
| apply.insert                    | 43.5 kHz |  114 kHz |  250 kHz |  256 kHz |  268 kHz |
| apply.insert.concurrent         |  6.1 kHz |  104 kHz |  230 kHz |  249 kHz |  300 kHz |
| apply.insert.concurrent.head    | 27.4 kHz |  128 kHz |  259 kHz |  250 kHz |  302 kHz |
| apply.insert.concurrent.middle  | 2.31 kHz |  115 kHz |  267 kHz |  248 kHz |  295 kHz |
| apply.insert.concurrent.random  | 18.2 kHz | 97.2 kHz |  225 kHz |  247 kHz |  294 kHz |
| apply.insert.concurrent.tail    | 99.2 kHz |  157 kHz |  283 kHz |  263 kHz |  315 kHz |
| apply.insert.head               | 76.3 kHz |  159 kHz |  247 kHz |  216 kHz |  219 kHz |
| apply.insert.middle             | 92.2 kHz |  168 kHz |  251 kHz |  277 kHz |  267 kHz |
| apply.insert.random             | 82.5 kHz |  140 kHz |  243 kHz |  290 kHz |  342 kHz |
| apply.insert.tail               | 18.2 kHz | 68.4 kHz |  269 kHz |  261 kHz |  308 kHz |
| apply.remove                    | 99.6 kHz |  146 kHz |  233 kHz |  233 kHz |  238 kHz |
| apply.remove.concurrent         | 90.6 kHz |  180 kHz |  248 kHz |  261 kHz |  283 kHz |
| apply.remove.concurrent.head    | 97.5 kHz |  193 kHz |  275 kHz |  253 kHz |  286 kHz |
| apply.remove.concurrent.middle  |  103 kHz |  193 kHz |  250 kHz |  271 kHz |  289 kHz |
| apply.remove.concurrent.random  | 92.5 kHz |  168 kHz |  236 kHz |  257 kHz |  265 kHz |
| apply.remove.concurrent.tail    | 77.2 kHz |  170 kHz |  262 kHz |  264 kHz |  299 kHz |
| apply.remove.head               | 99.5 kHz |  144 kHz |  236 kHz |  216 kHz |  204 kHz |
| apply.remove.middle             |  115 kHz |  159 kHz |  249 kHz |  244 kHz |  243 kHz |
| apply.remove.random             | 85.4 kHz |  137 kHz |  210 kHz |  233 kHz |  277 kHz |
| apply.remove.tail               |  103 kHz |  177 kHz |  243 kHz |  249 kHz |  264 kHz |
| apply.replace                   | 55.1 kHz | 95.3 kHz |  141 kHz |  142 kHz |  148 kHz |
| apply.replace.concurrent        | 17.5 kHz | 65.7 kHz |  105 kHz |  139 kHz |  173 kHz |
| apply.replace.concurrent.head   | 14.7 kHz | 82.9 kHz |  139 kHz |  138 kHz |  162 kHz |
| apply.replace.concurrent.middle | 28.5 kHz | 68.2 kHz |  109 kHz |  137 kHz |  174 kHz |
| apply.replace.concurrent.random | 18.5 kHz |   59 kHz |  110 kHz |  155 kHz |  181 kHz |
| apply.replace.concurrent.tail   | 37.4 kHz | 69.3 kHz |  111 kHz |  135 kHz |  181 kHz |
| apply.replace.head              | 56.1 kHz |  101 kHz |  140 kHz |  132 kHz |  134 kHz |
| apply.replace.middle            | 59.9 kHz |  108 kHz |  151 kHz |  152 kHz |  154 kHz |
| apply.replace.random            | 52.6 kHz | 81.2 kHz |  132 kHz |  151 kHz |  167 kHz |
| apply.replace.tail              |   54 kHz | 99.2 kHz |  141 kHz |  137 kHz |  148 kHz |
| attachments (after compaction)  |  177 kHz |  494 kHz |  554 kHz |  675 kHz |  763 kHz |
| attachments (before compaction) |  127 kHz |  225 kHz |  289 kHz |  375 kHz |  369 kHz |
| constructor                     |    68 Hz | 2.43 kHz |  9.7 kHz | 12.9 kHz | 15.9 kHz |
| footage (after compaction)      | 2.14 kHz | 30.2 kHz |  150 kHz |  327 kHz |  382 kHz |
| footage (before compaction)     |  29.6 Hz |   755 Hz | 10.2 kHz | 68.7 kHz |  148 kHz |
| frame                           |  398 kHz |  594 kHz |  920 kHz | 1.02 MHz | 1.23 MHz |
| frame.head                      |  502 kHz |  760 kHz | 1.06 MHz |  953 kHz |  716 kHz |
| frame.middle                    |  688 kHz | 1.02 MHz | 1.45 MHz | 1.31 MHz | 1.65 MHz |
| frame.random                    |  186 kHz |  281 kHz |  487 kHz |  703 kHz | 1.57 MHz |
| frame.tail                      |  840 kHz |  1.2 MHz | 1.62 MHz | 1.57 MHz |  2.2 MHz |
| insert                          | 70.4 kHz | 90.4 kHz |  180 kHz |  260 kHz |  296 kHz |
| insert.head                     |  113 kHz |  194 kHz |  311 kHz |  270 kHz |  254 kHz |
| insert.middle                   | 90.6 kHz |  161 kHz |  267 kHz |  250 kHz |  314 kHz |
| insert.random                   | 79.1 kHz |  136 kHz |  208 kHz |  272 kHz |  330 kHz |
| insert.tail                     |   81 kHz | 97.4 kHz |  130 kHz |  267 kHz |  363 kHz |
| merge                           |  42.5 Hz | 1.25 kHz | 7.32 kHz | 49.8 kHz |  103 kHz |
| remove                          | 91.3 kHz |  161 kHz |  247 kHz |  259 kHz |  297 kHz |
| remove.head                     | 86.4 kHz |  184 kHz |  238 kHz |  264 kHz |  300 kHz |
| remove.middle                   |   97 kHz |  176 kHz |  257 kHz |  257 kHz |  287 kHz |
| remove.random                   | 84.2 kHz |  131 kHz |  227 kHz |  259 kHz |  303 kHz |
| remove.tail                     | 99.7 kHz |  170 kHz |  272 kHz |  259 kHz |  306 kHz |
| replace                         | 52.8 kHz |  106 kHz |  174 kHz |  166 kHz |  200 kHz |
| replace.head                    |   45 kHz |  111 kHz |  176 kHz |  164 kHz |  186 kHz |
| replace.middle                  | 65.2 kHz |  115 kHz |  198 kHz |  172 kHz |  201 kHz |
| replace.random                  | 52.5 kHz | 89.2 kHz |  149 kHz |  154 kHz |  201 kHz |
| replace.tail                    | 52.5 kHz |  114 kHz |  182 kHz |  179 kHz |  216 kHz |
| sequence                        |  2.33 Hz |  52.6 Hz |   899 Hz | 10.2 kHz |  103 kHz |

29 December 2026, 19:29 UTC · Local run · $`npm run bench:list:lifecycle`
<br>
<sub>Mean Hz across 5 runs. Checkpoints count causal entries after compaction. Application validation, optional attachments and batching disabled. Merge imports the compacted snapshot into an empty Projection.</sub>

[Full lifecycle results](benchmark/.results/list-lifecycle.md).

<!-- END GENERATED:benchmark:lifecycle:list -->

## Text mode

An ordered sequence of UTF-16 code units. Indices shift with insertions and removals, all ranges are half-open.
<a id="text-usage"></a>

### Usage <a href="#table-of-contents"><img align="right" src="./assets/back-to-contents.svg" alt="↑ Back to contents"></a>

```ts
const text = new Projection({ mode: 'text', authorID: 1 })
text.insert({ value: 'Hello', at: 0 })
text.replace({ value: 'h', start: 0, end: 1 })
console.log(text.frame()) // 'h'
console.log(text.footage({ inclusiveStart: 0, exclusiveEnd: 4 })) // 'hell'
const snapshot = text.sequence()
const restored = new Projection({
  mode: 'text',
  authorID: 2,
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
  authorID: 1,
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
Authors must be registered before acknowledging removals; `sequence()` discards
fully acknowledged removals. Sequence Cues are `Uint8Array`; preserve them with
a binary-aware serializer or structured clone.

<a id="text-benchmarks"></a>

### Benchmarks

<!-- BEGIN GENERATED:benchmark:lifecycle:text -->

#### Scale up (Hz) <a href="#table-of-contents"><img align="right" src="./assets/back-to-contents.svg" alt="↑ Back to contents"></a>

| Method                          |      10¹ |      10² |      10³ |      10⁴ |      10⁵ |
| :------------------------------ | -------: | -------: | -------: | -------: | -------: |
| apply.average                   |  117 kHz |  131 kHz | 98.8 kHz | 71.8 kHz | 3.35 kHz |
| apply.concurrent                |  116 kHz |  131 kHz |   85 kHz | 61.3 kHz | 1.71 kHz |
| apply.insert                    |  147 kHz |  173 kHz |  178 kHz |  211 kHz |  189 kHz |
| apply.insert.concurrent         |  150 kHz |  160 kHz |  109 kHz | 81.4 kHz | 80.7 kHz |
| apply.insert.concurrent.head    |  227 kHz |  151 kHz |  102 kHz |  118 kHz | 83.7 kHz |
| apply.insert.concurrent.middle  |  180 kHz |  171 kHz |  112 kHz | 66.5 kHz | 73.4 kHz |
| apply.insert.concurrent.random  |  147 kHz |  179 kHz |  131 kHz | 73.7 kHz |   85 kHz |
| apply.insert.concurrent.tail    |  157 kHz |  168 kHz |  170 kHz |  232 kHz |  187 kHz |
| apply.insert.head               | 89.4 kHz |  151 kHz |  168 kHz |  218 kHz |  205 kHz |
| apply.insert.middle             |  245 kHz |  199 kHz |  195 kHz |  217 kHz |  181 kHz |
| apply.insert.random             |  215 kHz |  187 kHz |  174 kHz |  192 kHz |  173 kHz |
| apply.insert.tail               |  164 kHz |  171 kHz |  178 kHz |  231 kHz |  205 kHz |
| apply.remove                    |  169 kHz |  158 kHz |  156 kHz |  202 kHz |  175 kHz |
| apply.remove.concurrent         |  124 kHz |  162 kHz |  161 kHz |  190 kHz |  147 kHz |
| apply.remove.concurrent.head    |  162 kHz |  169 kHz |  175 kHz |  207 kHz |  118 kHz |
| apply.remove.concurrent.middle  |  157 kHz |  172 kHz |  170 kHz |  225 kHz |  151 kHz |
| apply.remove.concurrent.random  | 90.8 kHz |  159 kHz |  143 kHz |  152 kHz |  152 kHz |
| apply.remove.concurrent.tail    |  147 kHz |  174 kHz |  172 kHz |  214 kHz |  187 kHz |
| apply.remove.head               |  180 kHz |  148 kHz |  151 kHz |  206 kHz |  162 kHz |
| apply.remove.middle             |  150 kHz |  185 kHz |  170 kHz |  223 kHz |  194 kHz |
| apply.remove.random             |  200 kHz |  160 kHz |  146 kHz |  170 kHz |  150 kHz |
| apply.remove.tail               |  171 kHz |  155 kHz |  164 kHz |  221 kHz |  208 kHz |
| apply.replace                   | 99.9 kHz | 94.9 kHz | 90.6 kHz |  116 kHz | 96.2 kHz |
| apply.replace.concurrent        | 93.8 kHz | 96.3 kHz | 57.6 kHz | 50.8 kHz |   681 Hz |
| apply.replace.concurrent.head   |  136 kHz |   92 kHz | 61.7 kHz | 58.1 kHz | 29.7 kHz |
| apply.replace.concurrent.middle |  113 kHz |  105 kHz | 61.9 kHz | 66.5 kHz | 21.9 kHz |
| apply.replace.concurrent.random | 75.6 kHz |  101 kHz |   75 kHz | 60.1 kHz |  1.1 kHz |
| apply.replace.concurrent.tail   | 97.2 kHz | 95.2 kHz | 49.9 kHz | 86.1 kHz |   462 Hz |
| apply.replace.head              | 82.6 kHz | 89.1 kHz | 94.7 kHz |  117 kHz |   93 kHz |
| apply.replace.middle            |  118 kHz |  106 kHz | 90.3 kHz |  125 kHz |  102 kHz |
| apply.replace.random            |  106 kHz | 90.7 kHz | 87.5 kHz |  104 kHz | 92.7 kHz |
| apply.replace.tail              |  111 kHz |  101 kHz | 95.6 kHz |  124 kHz |  101 kHz |
| attachments (after compaction)  |  653 kHz |  651 kHz |  597 kHz |  221 kHz |  196 kHz |
| attachments (before compaction) |  413 kHz |  404 kHz |  335 kHz |  266 kHz |  186 kHz |
| constructor                     | 12.8 kHz | 8.57 kHz | 3.34 kHz |   412 Hz |  45.5 Hz |
| footage (after compaction)      |  277 kHz | 76.1 kHz | 19.4 kHz | 1.59 kHz |   192 Hz |
| footage (before compaction)     |  125 kHz | 64.7 kHz | 10.1 kHz |    1 kHz |  66.4 Hz |
| frame                           |  522 kHz |  438 kHz |  364 kHz |  574 kHz |  568 kHz |
| frame.head                      |  325 kHz |  372 kHz |  269 kHz |  541 kHz |  537 kHz |
| frame.middle                    |  629 kHz |  502 kHz |  470 kHz |  893 kHz |  930 kHz |
| frame.random                    |  877 kHz |  435 kHz |  347 kHz |  344 kHz |  304 kHz |
| frame.tail                      |  616 kHz |  575 kHz |  482 kHz |  956 kHz | 1.27 MHz |
| insert                          |  153 kHz |  174 kHz |  164 kHz |  218 kHz |  180 kHz |
| insert.head                     |  154 kHz |  176 kHz |  170 kHz |  247 kHz |  184 kHz |
| insert.middle                   |  141 kHz |  161 kHz |  162 kHz |  221 kHz |  176 kHz |
| insert.random                   |  189 kHz |  185 kHz |  150 kHz |  165 kHz |  157 kHz |
| insert.tail                     |  158 kHz |  207 kHz |  185 kHz |  275 kHz |  215 kHz |
| merge                           | 42.8 kHz | 10.1 kHz | 1.24 kHz |   166 Hz |  15.5 Hz |
| remove                          |  157 kHz |  143 kHz |  138 kHz |  164 kHz |  129 kHz |
| remove.head                     |  188 kHz |  168 kHz |  147 kHz |  165 kHz |  109 kHz |
| remove.middle                   |  143 kHz |  151 kHz |  139 kHz |  183 kHz |  145 kHz |
| remove.random                   |  133 kHz |  130 kHz |  123 kHz |  150 kHz |  125 kHz |
| remove.tail                     |  141 kHz |  148 kHz |  148 kHz |  166 kHz |  143 kHz |
| replace                         | 83.8 kHz |  110 kHz |  102 kHz |  113 kHz | 85.5 kHz |
| replace.head                    | 86.9 kHz |  117 kHz |  105 kHz |  112 kHz | 67.9 kHz |
| replace.middle                  | 97.2 kHz |  127 kHz |  100 kHz |  110 kHz | 84.7 kHz |
| replace.random                  |  113 kHz |  114 kHz |   95 kHz |  106 kHz | 83.2 kHz |
| replace.tail                    | 82.2 kHz | 98.9 kHz |  110 kHz |  148 kHz |  122 kHz |
| sequence                        | 40.3 kHz | 14.7 kHz | 2.34 kHz |   207 Hz |  12.2 Hz |

#### Scale down (Hz) <a href="#table-of-contents"><img align="right" src="./assets/back-to-contents.svg" alt="↑ Back to contents"></a>

| Method                          |      10⁴ |      10³ |      10² |      10¹ |      10⁰ |
| :------------------------------ | -------: | -------: | -------: | -------: | -------: |
| apply.average                   | 21.4 kHz | 48.8 kHz |  163 kHz |  263 kHz |  260 kHz |
| apply.concurrent                | 14.4 kHz |   30 kHz |  136 kHz |  271 kHz |  298 kHz |
| apply.insert                    | 77.9 kHz |  137 kHz |  239 kHz |  320 kHz |  323 kHz |
| apply.insert.concurrent         | 27.8 kHz | 70.3 kHz |  193 kHz |  310 kHz |  385 kHz |
| apply.insert.concurrent.head    | 62.3 kHz |   94 kHz |  217 kHz |  272 kHz |  405 kHz |
| apply.insert.concurrent.middle  | 26.1 kHz | 77.7 kHz |  184 kHz |  312 kHz |  370 kHz |
| apply.insert.concurrent.random  | 43.8 kHz | 62.9 kHz |  185 kHz |  316 kHz |  396 kHz |
| apply.insert.concurrent.tail    |  153 kHz |  190 kHz |  292 kHz |  376 kHz |  384 kHz |
| apply.insert.head               |  128 kHz |  192 kHz |  263 kHz |  268 kHz |  214 kHz |
| apply.insert.middle             |  132 kHz |  197 kHz |  281 kHz |  348 kHz |  383 kHz |
| apply.insert.random             |  123 kHz |  167 kHz |  260 kHz |  357 kHz |  436 kHz |
| apply.insert.tail               | 61.1 kHz | 99.1 kHz |  196 kHz |  333 kHz |  424 kHz |
| apply.remove                    |  163 kHz |  203 kHz |  250 kHz |  314 kHz |  326 kHz |
| apply.remove.concurrent         |  142 kHz |  208 kHz |  292 kHz |  345 kHz |  348 kHz |
| apply.remove.concurrent.head    |  153 kHz |  239 kHz |  313 kHz |  349 kHz |  328 kHz |
| apply.remove.concurrent.middle  |  168 kHz |  241 kHz |  318 kHz |  355 kHz |  359 kHz |
| apply.remove.concurrent.random  |  142 kHz |  196 kHz |  262 kHz |  327 kHz |  373 kHz |
| apply.remove.concurrent.tail    |  121 kHz |  185 kHz |  289 kHz |  354 kHz |  342 kHz |
| apply.remove.head               |  167 kHz |  211 kHz |  272 kHz |  310 kHz |  314 kHz |
| apply.remove.middle             |  190 kHz |  223 kHz |  291 kHz |  330 kHz |  334 kHz |
| apply.remove.random             |  134 kHz |  165 kHz |  206 kHz |  303 kHz |  337 kHz |
| apply.remove.tail               |  173 kHz |  225 kHz |  277 kHz |  317 kHz |  350 kHz |
| apply.replace                   | 87.1 kHz |  108 kHz |  156 kHz |  185 kHz |  163 kHz |
| apply.replace.concurrent        | 19.6 kHz | 33.5 kHz |  103 kHz |  205 kHz |  218 kHz |
| apply.replace.concurrent.head   | 26.3 kHz | 72.6 kHz |  142 kHz |  192 kHz |  211 kHz |
| apply.replace.concurrent.middle | 21.1 kHz | 90.9 kHz |  119 kHz |  214 kHz |  210 kHz |
| apply.replace.concurrent.random | 21.7 kHz | 18.5 kHz | 93.6 kHz |  205 kHz |  227 kHz |
| apply.replace.concurrent.tail   | 40.4 kHz | 91.8 kHz |  129 kHz |  215 kHz |  232 kHz |
| apply.replace.head              |   88 kHz |  115 kHz |  155 kHz |  181 kHz |  168 kHz |
| apply.replace.middle            |   95 kHz |  119 kHz |  168 kHz |  182 kHz |  159 kHz |
| apply.replace.random            |   80 kHz | 98.8 kHz |  148 kHz |  190 kHz |  211 kHz |
| apply.replace.tail              | 87.5 kHz |  110 kHz |  154 kHz |  189 kHz |  193 kHz |
| attachments (after compaction)  |  224 kHz |  508 kHz |  630 kHz |  982 kHz |  737 kHz |
| attachments (before compaction) |  160 kHz |  283 kHz |  401 kHz |  446 kHz |  517 kHz |
| constructor                     |   116 Hz | 3.06 kHz | 8.62 kHz | 15.8 kHz | 17.7 kHz |
| footage (after compaction)      | 1.88 kHz | 22.4 kHz |  107 kHz |  341 kHz |  386 kHz |
| footage (before compaction)     |  37.3 Hz |   905 Hz | 11.8 kHz |   93 kHz |  189 kHz |
| frame                           |  578 kHz |  690 kHz |  982 kHz | 1.34 MHz | 1.72 MHz |
| frame.head                      |  731 kHz |  841 kHz | 1.09 MHz | 1.18 MHz | 1.37 MHz |
| frame.middle                    | 1.03 MHz | 1.17 MHz | 1.48 MHz | 1.65 MHz | 2.09 MHz |
| frame.random                    |  267 kHz |  334 kHz |  535 kHz | 1.01 MHz | 1.64 MHz |
| frame.tail                      | 1.32 MHz | 1.39 MHz | 1.71 MHz | 1.89 MHz | 2.43 MHz |
| insert                          | 96.5 kHz |  157 kHz |  225 kHz |  324 kHz |  362 kHz |
| insert.head                     |  170 kHz |  232 kHz |  318 kHz |  349 kHz |  352 kHz |
| insert.middle                   |  134 kHz |  188 kHz |  267 kHz |  303 kHz |  347 kHz |
| insert.random                   |  116 kHz |  157 kHz |  212 kHz |  312 kHz |  378 kHz |
| insert.tail                     |  111 kHz |  194 kHz |  223 kHz |  354 kHz |  396 kHz |
| merge                           |  75.2 Hz | 1.64 kHz | 8.03 kHz | 65.3 kHz |  119 kHz |
| remove                          |  145 kHz |  198 kHz |  284 kHz |  336 kHz |  360 kHz |
| remove.head                     |  135 kHz |  217 kHz |  276 kHz |  353 kHz |  383 kHz |
| remove.middle                   |  167 kHz |  215 kHz |  306 kHz |  323 kHz |  348 kHz |
| remove.random                   |  130 kHz |  166 kHz |  251 kHz |  347 kHz |  352 kHz |
| remove.tail                     |  154 kHz |  207 kHz |  311 kHz |  327 kHz |  363 kHz |
| replace                         | 78.6 kHz |  118 kHz |  189 kHz |  226 kHz |  239 kHz |
| replace.head                    | 66.4 kHz |  109 kHz |  192 kHz |  229 kHz |  238 kHz |
| replace.middle                  |  100 kHz |  135 kHz |  213 kHz |  226 kHz |  239 kHz |
| replace.random                  | 79.4 kHz |  107 kHz |  165 kHz |  216 kHz |  231 kHz |
| replace.tail                    | 75.9 kHz |  137 kHz |  195 kHz |  238 kHz |  256 kHz |
| sequence                        |  2.63 Hz |  58.6 Hz |   789 Hz | 13.9 kHz |  120 kHz |

29 December 2026, 20:24 UTC · Local run · $`npm run bench:text:lifecycle`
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
  authorID: 1,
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
Authors must be registered before acknowledging removals; `sequence()` discards
fully acknowledged removals. Sequence Cues are `Uint8Array`; preserve them with
a binary-aware serializer or structured clone.

<a id="tuple-benchmarks"></a>

### Benchmarks

<!-- BEGIN GENERATED:benchmark:lifecycle:tuple -->

#### Scale up (Hz) <a href="#table-of-contents"><img align="right" src="./assets/back-to-contents.svg" alt="↑ Back to contents"></a>

| Method                          |      10¹ |      10² |      10³ |      10⁴ |      10⁵ |
| :------------------------------ | -------: | -------: | -------: | -------: | -------: |
| apply.average                   |  215 kHz |  246 kHz |  231 kHz |  182 kHz |   41 kHz |
| apply.concurrent                |  249 kHz |  276 kHz |  284 kHz |  278 kHz |  164 kHz |
| apply.insert                    |  214 kHz |  287 kHz |  257 kHz |  247 kHz |   77 kHz |
| apply.insert.concurrent         |  369 kHz |  458 kHz |  445 kHz |  513 kHz |  530 kHz |
| apply.insert.concurrent.head    |  393 kHz |  450 kHz |  439 kHz |  483 kHz |  459 kHz |
| apply.insert.concurrent.middle  |  413 kHz |  452 kHz |  439 kHz |  501 kHz |  525 kHz |
| apply.insert.concurrent.random  |  402 kHz |  481 kHz |  463 kHz |  531 kHz |  614 kHz |
| apply.insert.concurrent.tail    |  325 kHz |  455 kHz |  449 kHz |  548 kHz |  558 kHz |
| apply.insert.head               |  106 kHz |  164 kHz |  139 kHz |  108 kHz | 22.5 kHz |
| apply.insert.middle             |  331 kHz |  358 kHz |  348 kHz |  429 kHz |  387 kHz |
| apply.insert.random             |  354 kHz |  403 kHz |  467 kHz |  521 kHz |  495 kHz |
| apply.insert.tail               |  376 kHz |  430 kHz |  421 kHz |  468 kHz |  411 kHz |
| apply.remove                    |  216 kHz |  269 kHz |  243 kHz |  231 kHz | 59.9 kHz |
| apply.remove.concurrent         |  236 kHz |  280 kHz |  284 kHz |  290 kHz |  119 kHz |
| apply.remove.concurrent.head    |  253 kHz |  294 kHz |  276 kHz |  301 kHz |  325 kHz |
| apply.remove.concurrent.middle  |  252 kHz |  222 kHz |  278 kHz |  329 kHz |  349 kHz |
| apply.remove.concurrent.random  |  239 kHz |  326 kHz |  297 kHz |  240 kHz | 40.2 kHz |
| apply.remove.concurrent.tail    |  283 kHz |  306 kHz |  293 kHz |  337 kHz |  369 kHz |
| apply.remove.head               |  213 kHz |  263 kHz |  211 kHz |  207 kHz |  204 kHz |
| apply.remove.middle             |  235 kHz |  311 kHz |  301 kHz |  317 kHz |  264 kHz |
| apply.remove.random             |  257 kHz |  238 kHz |  213 kHz |  192 kHz |   19 kHz |
| apply.remove.tail               |  208 kHz |  298 kHz |  315 kHz |  326 kHz |  308 kHz |
| apply.replace                   |  155 kHz |  171 kHz |  145 kHz | 74.3 kHz | 10.5 kHz |
| apply.replace.concurrent        |  201 kHz |  201 kHz |  209 kHz |  187 kHz |  139 kHz |
| apply.replace.concurrent.head   |  157 kHz |  189 kHz |  188 kHz |  204 kHz |  208 kHz |
| apply.replace.concurrent.middle |  191 kHz |  168 kHz |  211 kHz |  213 kHz |  238 kHz |
| apply.replace.concurrent.random |  333 kHz |  363 kHz |  241 kHz |  136 kHz |  127 kHz |
| apply.replace.concurrent.tail   |  193 kHz |  205 kHz |  213 kHz |  241 kHz |  260 kHz |
| apply.replace.head              |  104 kHz |  112 kHz | 93.6 kHz | 34.5 kHz | 4.85 kHz |
| apply.replace.middle            |  171 kHz |  202 kHz |  166 kHz |  107 kHz | 14.5 kHz |
| apply.replace.random            |  244 kHz |  272 kHz |  242 kHz |  175 kHz | 79.2 kHz |
| apply.replace.tail              |  187 kHz |  183 kHz |  179 kHz |  116 kHz | 15.6 kHz |
| constructor                     | 21.7 kHz | 17.2 kHz | 5.64 kHz |   731 Hz |    54 Hz |
| footage (after compaction)      |  223 kHz |  160 kHz |  203 kHz |  141 kHz | 50.7 kHz |
| footage (before compaction)     |  134 kHz | 84.4 kHz | 99.8 kHz | 98.1 kHz |   71 kHz |
| frame                           |  726 kHz |  820 kHz |  583 kHz |  557 kHz |  492 kHz |
| frame.head                      |  474 kHz |  522 kHz |  261 kHz |  249 kHz |  199 kHz |
| frame.middle                    |  762 kHz |  900 kHz |  884 kHz |  950 kHz |  873 kHz |
| frame.random                    | 1.17 MHz | 1.14 MHz | 1.15 MHz |  915 kHz |  984 kHz |
| frame.tail                      |  953 kHz | 1.19 MHz | 1.09 MHz | 1.13 MHz | 1.09 MHz |
| insert                          |  318 kHz |  535 kHz |  464 kHz |  440 kHz |  597 kHz |
| insert.head                     |  311 kHz |  440 kHz |  356 kHz |  413 kHz |  515 kHz |
| insert.middle                   |  311 kHz |  435 kHz |  430 kHz |  487 kHz |  628 kHz |
| insert.random                   |  461 kHz |  549 kHz |  466 kHz |  440 kHz |  597 kHz |
| insert.tail                     |  317 kHz |  502 kHz |  454 kHz |  429 kHz |  682 kHz |
| merge                           | 83.2 kHz | 24.5 kHz | 4.33 kHz |   481 Hz |  40.7 Hz |
| remove                          |  145 kHz |  217 kHz |  176 kHz |  188 kHz |  108 kHz |
| remove.head                     |  147 kHz |  211 kHz |  173 kHz |  211 kHz |  235 kHz |
| remove.middle                   |  146 kHz |  218 kHz |  184 kHz |  234 kHz |  245 kHz |
| remove.random                   |  164 kHz |  208 kHz |  190 kHz |  126 kHz | 39.9 kHz |
| remove.tail                     |  170 kHz |  237 kHz |  217 kHz |  237 kHz |  270 kHz |
| replace                         |  126 kHz |  163 kHz |  145 kHz |  132 kHz | 99.8 kHz |
| replace.head                    |  109 kHz |  153 kHz |  120 kHz |  149 kHz |  151 kHz |
| replace.middle                  |  117 kHz |  158 kHz |  156 kHz |  141 kHz |  187 kHz |
| replace.random                  |  167 kHz |  197 kHz |  165 kHz | 98.4 kHz | 45.8 kHz |
| replace.tail                    |  135 kHz |  154 kHz |  165 kHz |  172 kHz |  193 kHz |
| sequence                        | 54.3 kHz | 26.3 kHz | 5.18 kHz |   692 Hz |  66.2 Hz |

#### Scale down (Hz) <a href="#table-of-contents"><img align="right" src="./assets/back-to-contents.svg" alt="↑ Back to contents"></a>

| Method                          |      10⁴ |      10³ |      10² |      10¹ |      10⁰ |
| :------------------------------ | -------: | -------: | -------: | -------: | -------: |
| apply.average                   | 1.43 kHz | 71.5 kHz |  178 kHz |  298 kHz |  299 kHz |
| apply.concurrent                |   15 kHz |  263 kHz |  291 kHz |  327 kHz |  335 kHz |
| apply.insert                    | 6.56 kHz | 56.4 kHz |  208 kHz |  365 kHz |  348 kHz |
| apply.insert.concurrent         |  394 kHz |  516 kHz |  545 kHz |  598 kHz |  502 kHz |
| apply.insert.concurrent.head    |  329 kHz |  487 kHz |  517 kHz |  585 kHz |  489 kHz |
| apply.insert.concurrent.middle  |  478 kHz |  520 kHz |  537 kHz |  596 kHz |  477 kHz |
| apply.insert.concurrent.random  |  538 kHz |  567 kHz |  579 kHz |  635 kHz |  562 kHz |
| apply.insert.concurrent.tail    |  367 kHz |  564 kHz |  555 kHz |  584 kHz |  501 kHz |
| apply.insert.head               | 1.67 kHz | 15.9 kHz | 78.5 kHz |  207 kHz |  218 kHz |
| apply.insert.middle             |  358 kHz |  377 kHz |  463 kHz |  430 kHz |  442 kHz |
| apply.insert.random             |  342 kHz |  499 kHz |  564 kHz |  547 kHz |  429 kHz |
| apply.insert.tail               |  404 kHz |  423 kHz |  553 kHz |  518 kHz |  461 kHz |
| apply.remove                    |  7.7 kHz |  154 kHz |  252 kHz |  274 kHz |  313 kHz |
| apply.remove.concurrent         | 8.57 kHz |  238 kHz |  303 kHz |  286 kHz |  353 kHz |
| apply.remove.concurrent.head    |  305 kHz |  281 kHz |  339 kHz |  355 kHz |  335 kHz |
| apply.remove.concurrent.middle  | 76.9 kHz |  217 kHz |  349 kHz |  216 kHz |  305 kHz |
| apply.remove.concurrent.random  | 3.61 kHz |  225 kHz |  223 kHz |  290 kHz |  419 kHz |
| apply.remove.concurrent.tail    |  327 kHz |  317 kHz |  391 kHz |  373 kHz |  384 kHz |
| apply.remove.head               |  188 kHz |  218 kHz |  259 kHz |  276 kHz |  309 kHz |
| apply.remove.middle             |  237 kHz |  271 kHz |  345 kHz |  266 kHz |  344 kHz |
| apply.remove.random             | 2.01 kHz |  101 kHz |  161 kHz |  275 kHz |  276 kHz |
| apply.remove.tail               |  215 kHz |  276 kHz |  357 kHz |  422 kHz |  350 kHz |
| apply.replace                   |   289 Hz | 27.6 kHz |   73 kHz |  221 kHz |  203 kHz |
| apply.replace.concurrent        |   13 kHz |  196 kHz |  198 kHz |  255 kHz |  243 kHz |
| apply.replace.concurrent.head   |  188 kHz |  190 kHz |  191 kHz |  230 kHz |  215 kHz |
| apply.replace.concurrent.middle |  230 kHz |  206 kHz |  250 kHz |  230 kHz |  185 kHz |
| apply.replace.concurrent.random | 3.41 kHz |  212 kHz |  162 kHz |  392 kHz |  477 kHz |
| apply.replace.concurrent.tail   |  209 kHz |  232 kHz |  274 kHz |  249 kHz |  240 kHz |
| apply.replace.head              |   226 Hz | 11.1 kHz | 36.4 kHz |  140 kHz |  131 kHz |
| apply.replace.middle            |   303 Hz |  119 kHz |  114 kHz |  222 kHz |  210 kHz |
| apply.replace.random            | 1.46 kHz | 87.6 kHz |  121 kHz |  396 kHz |  343 kHz |
| apply.replace.tail              |   302 Hz |  130 kHz |  111 kHz |  260 kHz |  234 kHz |
| constructor                     |   795 Hz | 5.92 kHz | 17.1 kHz | 25.3 kHz |   28 kHz |
| footage (after compaction)      |  124 kHz |  234 kHz |  239 kHz |  262 kHz |  358 kHz |
| footage (before compaction)     | 95.6 kHz |  114 kHz |  117 kHz |  142 kHz |  187 kHz |
| frame                           |  467 kHz |  484 kHz |  764 kHz |  877 kHz |  896 kHz |
| frame.head                      |  264 kHz |  225 kHz |  433 kHz |  553 kHz |  618 kHz |
| frame.middle                    |  666 kHz |  721 kHz |  873 kHz | 1.05 MHz |  960 kHz |
| frame.random                    |  553 kHz |  835 kHz |  1.2 MHz | 1.09 MHz | 1.22 MHz |
| frame.tail                      |  698 kHz |  861 kHz | 1.21 MHz | 1.22 MHz | 1.05 MHz |
| insert                          |  623 kHz |  683 kHz |  589 kHz |  645 kHz |  528 kHz |
| insert.head                     |  256 kHz |  358 kHz |  431 kHz |  527 kHz |  498 kHz |
| insert.middle                   |  291 kHz |  422 kHz |  560 kHz |  539 kHz |  544 kHz |
| insert.random                   |  641 kHz |  687 kHz |  671 kHz |  714 kHz |  543 kHz |
| insert.tail                     |  269 kHz |  417 kHz |  580 kHz |  609 kHz |  543 kHz |
| merge                           |   491 Hz | 4.78 kHz | 30.7 kHz | 85.8 kHz |  157 kHz |
| remove                          | 4.04 kHz | 34.1 kHz |  188 kHz |  237 kHz |  290 kHz |
| remove.head                     | 6.66 kHz |  144 kHz |  208 kHz |  254 kHz |  311 kHz |
| remove.middle                   | 5.89 kHz | 94.8 kHz |  211 kHz |  243 kHz |  297 kHz |
| remove.random                   | 3.77 kHz | 31.5 kHz |  184 kHz |  224 kHz |  285 kHz |
| remove.tail                     | 7.38 kHz |  145 kHz |  222 kHz |  268 kHz |  290 kHz |
| replace                         | 15.1 kHz |  141 kHz |  183 kHz |  186 kHz |  196 kHz |
| replace.head                    |  114 kHz |  143 kHz |  173 kHz |  187 kHz |  192 kHz |
| replace.middle                  |  121 kHz |  157 kHz |  208 kHz |  191 kHz |  179 kHz |
| replace.random                  | 4.17 kHz |  124 kHz |  150 kHz |  207 kHz |  241 kHz |
| replace.tail                    |  130 kHz |  157 kHz |  226 kHz |  192 kHz |  193 kHz |
| sequence                        |  77.5 Hz |   850 Hz | 8.92 kHz |   39 kHz | 75.2 kHz |

29 December 2026, 20:24 UTC · Local run · $`npm run bench:tuple:lifecycle`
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
const value = new Projection<'value', number[]>({ mode: 'value', authorID: 1 })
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
Authors must be registered before acknowledging removals; `sequence()` discards
fully acknowledged removals. Sequence Cues are `Uint8Array`; preserve them with
a binary-aware serializer or structured clone.

<a id="value-benchmarks"></a>

### Benchmarks

<!-- BEGIN GENERATED:benchmark:lifecycle:value -->

#### Scale up (Hz) <a href="#table-of-contents"><img align="right" src="./assets/back-to-contents.svg" alt="↑ Back to contents"></a>

| Method                      |      10¹ |      10² |      10³ |      10⁴ |      10⁵ |
| :-------------------------- | -------: | -------: | -------: | -------: | -------: |
| apply.average               |  136 kHz |  136 kHz |  186 kHz |  199 kHz |  274 kHz |
| apply.concurrent            |  124 kHz |  121 kHz |  172 kHz |  198 kHz |  242 kHz |
| apply.insert                |  226 kHz |  234 kHz |  258 kHz |  312 kHz |  386 kHz |
| apply.insert.concurrent     |  151 kHz |  148 kHz |  170 kHz |  197 kHz |  240 kHz |
| apply.remove                |  203 kHz |  224 kHz |  206 kHz |  230 kHz |  348 kHz |
| apply.remove.concurrent     |  154 kHz |  191 kHz |  232 kHz |  257 kHz |  333 kHz |
| apply.replace               |  102 kHz |  151 kHz |  171 kHz |  207 kHz |  253 kHz |
| apply.replace.concurrent    |  104 kHz |  106 kHz |  138 kHz |  162 kHz |  195 kHz |
| constructor                 | 20.6 kHz |   18 kHz | 15.3 kHz | 17.2 kHz | 11.7 kHz |
| footage (after compaction)  |  647 kHz |  584 kHz |  614 kHz |  618 kHz |  441 kHz |
| footage (before compaction) |  464 kHz |  571 kHz |  500 kHz |  567 kHz |  483 kHz |
| frame                       |  613 kHz |  552 kHz |  496 kHz |  554 kHz |  691 kHz |
| insert                      |  129 kHz |  161 kHz |  211 kHz |  266 kHz |  310 kHz |
| merge                       | 93.3 kHz |  109 kHz |  107 kHz |  101 kHz | 19.8 kHz |
| remove                      |  157 kHz |  181 kHz |  207 kHz |  232 kHz |  308 kHz |
| replace                     |  119 kHz |  145 kHz |  140 kHz |  169 kHz |  250 kHz |
| sequence                    | 91.4 kHz | 69.9 kHz | 12.7 kHz | 1.79 kHz |   179 Hz |

29 December 2026, 20:24 UTC · Local run · $`npm run bench:value:lifecycle`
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

The latest verification passed 673 Vitest tests (1 failed).
The configured 100% coverage threshold remains unmet (99.5% statements, 99.91% branches, 97.18% functions, 99.42% lines).
See the [test suites](test/README.md) and
[automated test report](https://sovereignbase.dev/sequencer/tests/).

30 December 2026, 07:52 UTC · Local run · $`npm run test`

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
