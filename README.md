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
| ESM      | 261 kB |   206 kB |         71.6 kB |
| CommonJS | 261 kB |   206 kB |         71.5 kB |

30 December 2026, 08:51 UTC · Local run · $`npm run bench:bundle`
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

30 December 2026, 08:34 UTC · Local run · $`npm run test:compatibility`
<br>
<sub>Each runtime is tested against the same suite covering all public Projection methods.</sub>

<!-- END GENERATED:test:compatibility -->

<!-- BEGIN GENERATED:benchmark:summary -->

### No ever-growing history 🍃

#### All ACKs delivered

<pre><img src="benchmark/.results/summary.svg#gh-light-mode-only" alt="All ACKs delivered"><img src="benchmark/.results/summary.svg#gh-dark-mode-only" alt="All ACKs delivered"></pre>

#### No ACKs delivered

<pre><img src="benchmark/.results/summary-no-acks.svg#gh-light-mode-only" alt="No ACKs delivered"><img src="benchmark/.results/summary-no-acks.svg#gh-dark-mode-only" alt="No ACKs delivered"></pre>

31 December 2026, 00:40 UTC · Local run · $`npm run bench:summary`
<br>
<sub>Averages across list, map, text, tuple, value and all runs, with identical axis scales. Checkpoints show the entry count after full ACK compaction. Without ACK delivery, removal history remains. Memory overhead is the extra memory needed to use Sequencer. Storage and Gossip overhead are the extra bytes saved and sent with your content. Your content is excluded from these overheads. Edit time averages insert, replace and delete. Read time measures resolving a single frame. Apply time averages all sequential and concurrent cases, weighted by call count.</sub>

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

| Method                          |      10¹ |      10² |      10³ |      10⁴ |
| :------------------------------ | -------: | -------: | -------: | -------: |
| apply.average                   |  191 kHz |  171 kHz |  191 kHz |  232 kHz |
| apply.concurrent                |  217 kHz |  185 kHz |  212 kHz |  271 kHz |
| apply.insert                    |  173 kHz |  201 kHz |  227 kHz |  295 kHz |
| apply.insert.concurrent         |  255 kHz |  235 kHz |  255 kHz |  318 kHz |
| apply.remove                    |  234 kHz |  201 kHz |  204 kHz |  216 kHz |
| apply.remove.concurrent         |  241 kHz |  205 kHz |  235 kHz |  319 kHz |
| apply.replace                   |  133 kHz |  130 kHz |  127 kHz |  156 kHz |
| apply.replace.concurrent        |  175 kHz |  145 kHz |  168 kHz |  211 kHz |
| attachments (after compaction)  |  551 kHz |  128 kHz | 21.4 kHz | 2.46 kHz |
| attachments (before compaction) |  419 kHz | 97.1 kHz |   14 kHz | 1.52 kHz |
| constructor                     | 20.6 kHz |  9.6 kHz | 2.56 kHz |   311 Hz |
| footage (after compaction)      |  456 kHz |  135 kHz | 21.9 kHz | 3.52 kHz |
| footage (before compaction)     |  261 kHz | 80.9 kHz | 9.87 kHz |  1.1 kHz |
| frame                           |  813 kHz |  536 kHz |  530 kHz |  639 kHz |
| insert                          |  233 kHz |  206 kHz |  208 kHz |  279 kHz |
| merge                           | 63.7 kHz | 18.3 kHz | 2.25 kHz |   243 Hz |
| remove                          |  207 kHz |  183 kHz |  192 kHz |  243 kHz |
| replace                         |  183 kHz |  169 kHz |  163 kHz |  209 kHz |
| sequence                        | 63.3 kHz | 10.8 kHz | 1.17 kHz |   127 Hz |

#### Scale down (Hz) <a href="#table-of-contents"><img align="right" src="./assets/back-to-contents.svg" alt="↑ Back to contents"></a>

| Method                          |      10³ |      10² |      10¹ |      10⁰ |
| :------------------------------ | -------: | -------: | -------: | -------: |
| apply.average                   |  246 kHz |  289 kHz |  213 kHz |  116 kHz |
| apply.concurrent                |  274 kHz |  327 kHz |  241 kHz |  162 kHz |
| apply.insert                    |  281 kHz |  323 kHz |  212 kHz |   76 kHz |
| apply.insert.concurrent         |  337 kHz |  407 kHz |  296 kHz |  186 kHz |
| apply.remove                    |  254 kHz |  302 kHz |  251 kHz |  140 kHz |
| apply.remove.concurrent         |  326 kHz |  359 kHz |  256 kHz |  200 kHz |
| apply.replace                   |  169 kHz |  192 kHz |  150 kHz |   85 kHz |
| apply.replace.concurrent        |  206 kHz |  256 kHz |  196 kHz |  128 kHz |
| attachments (after compaction)  | 32.2 kHz |  160 kHz |  591 kHz |  676 kHz |
| attachments (before compaction) | 12.2 kHz |  111 kHz |  302 kHz |  401 kHz |
| constructor                     | 2.82 kHz | 5.71 kHz | 10.6 kHz | 14.8 kHz |
| footage (after compaction)      | 49.9 kHz |  147 kHz |  417 kHz |  745 kHz |
| footage (before compaction)     | 11.1 kHz | 86.2 kHz |  181 kHz |  360 kHz |
| frame                           |  742 kHz | 1.05 MHz |  835 kHz |  718 kHz |
| insert                          |  274 kHz |  321 kHz |  247 kHz |  146 kHz |
| merge                           | 2.25 kHz | 20.2 kHz | 42.7 kHz | 79.5 kHz |
| remove                          |  264 kHz |  327 kHz |  263 kHz |  190 kHz |
| replace                         |  224 kHz |  270 kHz |  225 kHz |  141 kHz |
| sequence                        |   161 Hz | 1.84 kHz | 11.6 kHz | 51.7 kHz |

31 December 2026, 00:32 UTC · Local run · $`npm run bench:map:lifecycle`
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

| Method                          |      10¹ |      10² |      10³ |      10⁴ |
| :------------------------------ | -------: | -------: | -------: | -------: |
| apply.average                   |  185 kHz |  174 kHz |  169 kHz | 80.4 kHz |
| apply.concurrent                |  203 kHz |  184 kHz |  171 kHz | 63.4 kHz |
| apply.insert                    |  211 kHz |  215 kHz |  245 kHz |  274 kHz |
| apply.insert.concurrent         |  267 kHz |  225 kHz |  235 kHz |  113 kHz |
| apply.insert.concurrent.head    |  265 kHz |  219 kHz |  239 kHz |  148 kHz |
| apply.insert.concurrent.middle  |  316 kHz |  220 kHz |  243 kHz | 98.6 kHz |
| apply.insert.concurrent.random  |  276 kHz |  223 kHz |  236 kHz |  104 kHz |
| apply.insert.concurrent.tail    |  259 kHz |  250 kHz |  253 kHz |  302 kHz |
| apply.insert.head               |  115 kHz |  153 kHz |  225 kHz |  279 kHz |
| apply.insert.middle             |  297 kHz |  231 kHz |  251 kHz |  288 kHz |
| apply.insert.random             |  316 kHz |  287 kHz |  238 kHz |  250 kHz |
| apply.insert.tail               |  270 kHz |  251 kHz |  278 kHz |  305 kHz |
| apply.remove                    |  236 kHz |  198 kHz |  189 kHz |  246 kHz |
| apply.remove.concurrent         |  218 kHz |  231 kHz |  227 kHz |  260 kHz |
| apply.remove.concurrent.head    |  228 kHz |  219 kHz |  226 kHz |  269 kHz |
| apply.remove.concurrent.middle  |  251 kHz |  229 kHz |  241 kHz |  290 kHz |
| apply.remove.concurrent.random  |  180 kHz |  253 kHz |  217 kHz |  220 kHz |
| apply.remove.concurrent.tail    |  252 kHz |  236 kHz |  234 kHz |  271 kHz |
| apply.remove.head               |  223 kHz |  164 kHz |  179 kHz |  246 kHz |
| apply.remove.middle             |  229 kHz |  212 kHz |  230 kHz |  280 kHz |
| apply.remove.random             |  254 kHz |  226 kHz |  188 kHz |  203 kHz |
| apply.remove.tail               |  244 kHz |  216 kHz |  225 kHz |  271 kHz |
| apply.replace                   |  122 kHz |  119 kHz |  130 kHz |  151 kHz |
| apply.replace.concurrent        |  158 kHz |  134 kHz |  122 kHz | 48.6 kHz |
| apply.replace.concurrent.head   |  164 kHz |  141 kHz |  123 kHz | 74.2 kHz |
| apply.replace.concurrent.middle |  159 kHz |  129 kHz |  121 kHz |  123 kHz |
| apply.replace.concurrent.random |  163 kHz |  137 kHz |  139 kHz | 62.8 kHz |
| apply.replace.concurrent.tail   |  172 kHz |  139 kHz |  131 kHz |  111 kHz |
| apply.replace.head              | 98.9 kHz | 95.9 kHz |  127 kHz |  150 kHz |
| apply.replace.middle            |  139 kHz |  124 kHz |  128 kHz |  166 kHz |
| apply.replace.random            |  124 kHz |  129 kHz |  132 kHz |  132 kHz |
| apply.replace.tail              |  164 kHz |  143 kHz |  135 kHz |  164 kHz |
| attachments (after compaction)  | 1.06 MHz |  615 kHz |  626 kHz |  362 kHz |
| attachments (before compaction) |  612 kHz |  369 kHz |  420 kHz |  294 kHz |
| constructor                     | 17.3 kHz | 9.49 kHz | 3.49 kHz |   467 Hz |
| footage (after compaction)      |  357 kHz |  135 kHz | 27.8 kHz | 3.32 kHz |
| footage (before compaction)     |  173 kHz |   45 kHz |   10 kHz |   903 Hz |
| frame                           |  884 kHz |  503 kHz |  559 kHz |  737 kHz |
| frame.head                      |  556 kHz |  440 kHz |  440 kHz |  734 kHz |
| frame.middle                    | 1.04 MHz |  622 kHz |  745 kHz | 1.29 MHz |
| frame.random                    |    1 MHz |  422 kHz |  463 kHz |  396 kHz |
| frame.tail                      | 1.42 MHz |  717 kHz |  758 kHz | 1.38 MHz |
| insert                          |  309 kHz |  256 kHz |  251 kHz |  289 kHz |
| insert.head                     |  324 kHz |  292 kHz |  259 kHz |  342 kHz |
| insert.middle                   |  284 kHz |  246 kHz |  251 kHz |  295 kHz |
| insert.random                   |  318 kHz |  222 kHz |  223 kHz |  216 kHz |
| insert.tail                     |  329 kHz |  282 kHz |  279 kHz |  354 kHz |
| merge                           | 51.2 kHz | 11.5 kHz | 1.66 kHz |   206 Hz |
| remove                          |  248 kHz |  195 kHz |  197 kHz |  215 kHz |
| remove.head                     |  262 kHz |  214 kHz |  205 kHz |  221 kHz |
| remove.middle                   |  227 kHz |  201 kHz |  217 kHz |  243 kHz |
| remove.random                   |  240 kHz |  182 kHz |  177 kHz |  185 kHz |
| remove.tail                     |  230 kHz |  204 kHz |  199 kHz |  221 kHz |
| replace                         |  168 kHz |  152 kHz |  149 kHz |  164 kHz |
| replace.head                    |  170 kHz |  156 kHz |  153 kHz |  164 kHz |
| replace.middle                  |  150 kHz |  152 kHz |  156 kHz |  171 kHz |
| replace.random                  |  184 kHz |  145 kHz |  136 kHz |  140 kHz |
| replace.tail                    |  181 kHz |  161 kHz |  155 kHz |  195 kHz |
| sequence                        | 41.7 kHz | 10.2 kHz |  2.2 kHz |   206 Hz |

#### Scale down (Hz) <a href="#table-of-contents"><img align="right" src="./assets/back-to-contents.svg" alt="↑ Back to contents"></a>

| Method                          |      10³ |      10² |      10¹ |      10⁰ |
| :------------------------------ | -------: | -------: | -------: | -------: |
| apply.average                   |  120 kHz |  221 kHz |  233 kHz |  199 kHz |
| apply.concurrent                |  101 kHz |  225 kHz |  243 kHz |  213 kHz |
| apply.insert                    |  216 kHz |  276 kHz |  281 kHz |  268 kHz |
| apply.insert.concurrent         |  147 kHz |  251 kHz |  274 kHz |  242 kHz |
| apply.insert.concurrent.head    |  149 kHz |  286 kHz |  277 kHz |  283 kHz |
| apply.insert.concurrent.middle  |  147 kHz |  243 kHz |  263 kHz |  341 kHz |
| apply.insert.concurrent.random  |  150 kHz |  245 kHz |  254 kHz |  213 kHz |
| apply.insert.concurrent.tail    |  325 kHz |  313 kHz |  349 kHz |  293 kHz |
| apply.insert.head               |  256 kHz |  280 kHz |  225 kHz |  178 kHz |
| apply.insert.middle             |  266 kHz |  301 kHz |  320 kHz |  336 kHz |
| apply.insert.random             |  212 kHz |  287 kHz |  310 kHz |  330 kHz |
| apply.insert.tail               |  173 kHz |  265 kHz |  308 kHz |  322 kHz |
| apply.remove                    |  259 kHz |  270 kHz |  276 kHz |  212 kHz |
| apply.remove.concurrent         |  297 kHz |  307 kHz |  303 kHz |  290 kHz |
| apply.remove.concurrent.head    |  315 kHz |  318 kHz |  294 kHz |  298 kHz |
| apply.remove.concurrent.middle  |  330 kHz |  337 kHz |  324 kHz |  292 kHz |
| apply.remove.concurrent.random  |  275 kHz |  287 kHz |  305 kHz |  289 kHz |
| apply.remove.concurrent.tail    |  277 kHz |  291 kHz |  304 kHz |  325 kHz |
| apply.remove.head               |  273 kHz |  266 kHz |  241 kHz |  234 kHz |
| apply.remove.middle             |  304 kHz |  301 kHz |  304 kHz |  252 kHz |
| apply.remove.random             |  201 kHz |  240 kHz |  276 kHz |  274 kHz |
| apply.remove.tail               |  284 kHz |  282 kHz |  306 kHz |  192 kHz |
| apply.replace                   |  154 kHz |  163 kHz |  168 kHz |  144 kHz |
| apply.replace.concurrent        | 75.7 kHz |  181 kHz |  190 kHz |  169 kHz |
| apply.replace.concurrent.head   | 88.1 kHz |  164 kHz |  171 kHz |  162 kHz |
| apply.replace.concurrent.middle |   99 kHz |  203 kHz |  204 kHz |  193 kHz |
| apply.replace.concurrent.random | 92.8 kHz |  168 kHz |  188 kHz |  162 kHz |
| apply.replace.concurrent.tail   |  132 kHz |  204 kHz |  206 kHz |  184 kHz |
| apply.replace.head              |  152 kHz |  158 kHz |  151 kHz |  126 kHz |
| apply.replace.middle            |  170 kHz |  174 kHz |  182 kHz |  172 kHz |
| apply.replace.random            |  135 kHz |  151 kHz |  173 kHz |  164 kHz |
| apply.replace.tail              |  164 kHz |  174 kHz |  174 kHz |  139 kHz |
| attachments (after compaction)  |  641 kHz |  858 kHz |  978 kHz |  862 kHz |
| attachments (before compaction) |  286 kHz |  322 kHz |  466 kHz |  398 kHz |
| constructor                     | 3.68 kHz | 9.94 kHz | 14.7 kHz | 12.8 kHz |
| footage (after compaction)      | 41.3 kHz |  188 kHz |  391 kHz |  396 kHz |
| footage (before compaction)     |   833 Hz | 11.4 kHz | 78.3 kHz |  117 kHz |
| frame                           |  796 kHz | 1.03 MHz | 1.01 MHz | 1.24 MHz |
| frame.head                      |  992 kHz |  1.1 MHz |  980 kHz |  893 kHz |
| frame.middle                    | 1.54 MHz | 1.58 MHz | 1.42 MHz | 1.66 MHz |
| frame.random                    |  363 kHz |  567 kHz |  660 kHz | 1.24 MHz |
| frame.tail                      |  1.7 MHz | 1.78 MHz | 1.54 MHz | 1.73 MHz |
| insert                          |  217 kHz |  206 kHz |  297 kHz |  250 kHz |
| insert.head                     |  338 kHz |  305 kHz |  318 kHz |  203 kHz |
| insert.middle                   |  276 kHz |  296 kHz |  300 kHz |  290 kHz |
| insert.random                   |  205 kHz |  231 kHz |  285 kHz |  244 kHz |
| insert.tail                     |  241 kHz |  188 kHz |  308 kHz |  360 kHz |
| merge                           | 1.76 kHz | 8.86 kHz |   48 kHz |  110 kHz |
| remove                          |  256 kHz |  284 kHz |  286 kHz |  271 kHz |
| remove.head                     |  275 kHz |  288 kHz |  301 kHz |  304 kHz |
| remove.middle                   |  295 kHz |  303 kHz |  289 kHz |  295 kHz |
| remove.random                   |  199 kHz |  248 kHz |  275 kHz |  234 kHz |
| remove.tail                     |  281 kHz |  305 kHz |  286 kHz |  269 kHz |
| replace                         |  179 kHz |  193 kHz |  197 kHz |  170 kHz |
| replace.head                    |  183 kHz |  190 kHz |  182 kHz |  160 kHz |
| replace.middle                  |  213 kHz |  217 kHz |  213 kHz |  218 kHz |
| replace.random                  |  142 kHz |  169 kHz |  187 kHz |  139 kHz |
| replace.tail                    |  194 kHz |  205 kHz |  212 kHz |  208 kHz |
| sequence                        |  58.6 Hz | 1.07 kHz | 12.1 kHz |   73 kHz |

31 December 2026, 00:32 UTC · Local run · $`npm run bench:list:lifecycle`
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

| Method                          |      10¹ |      10² |      10³ |      10⁴ |
| :------------------------------ | -------: | -------: | -------: | -------: |
| apply.average                   |  206 kHz |  176 kHz |  136 kHz |  147 kHz |
| apply.concurrent                |  234 kHz |  169 kHz |  130 kHz |  140 kHz |
| apply.insert                    |  218 kHz |  243 kHz |  249 kHz |  289 kHz |
| apply.insert.concurrent         |  323 kHz |  165 kHz |  180 kHz |  131 kHz |
| apply.insert.concurrent.head    |  314 kHz |  180 kHz |  191 kHz |  225 kHz |
| apply.insert.concurrent.middle  |  312 kHz |  272 kHz |  201 kHz |  111 kHz |
| apply.insert.concurrent.random  |  336 kHz |  150 kHz |  177 kHz |  109 kHz |
| apply.insert.concurrent.tail    |  341 kHz |  228 kHz |  249 kHz |  336 kHz |
| apply.insert.head               |  121 kHz |  201 kHz |  224 kHz |  309 kHz |
| apply.insert.middle             |  308 kHz |  286 kHz |  270 kHz |  305 kHz |
| apply.insert.random             |  332 kHz |  264 kHz |  252 kHz |  251 kHz |
| apply.insert.tail               |  277 kHz |  265 kHz |  264 kHz |  348 kHz |
| apply.remove                    |  238 kHz |  214 kHz |  194 kHz |  266 kHz |
| apply.remove.concurrent         |  248 kHz |  236 kHz |  225 kHz |  266 kHz |
| apply.remove.concurrent.head    |  225 kHz |  242 kHz |  220 kHz |  290 kHz |
| apply.remove.concurrent.middle  |  290 kHz |  252 kHz |  243 kHz |  278 kHz |
| apply.remove.concurrent.random  |  215 kHz |  229 kHz |  204 kHz |  239 kHz |
| apply.remove.concurrent.tail    |  289 kHz |  230 kHz |  247 kHz |  294 kHz |
| apply.remove.head               |  219 kHz |  213 kHz |  220 kHz |  255 kHz |
| apply.remove.middle             |  241 kHz |  218 kHz |  199 kHz |  303 kHz |
| apply.remove.random             |  276 kHz |  234 kHz |  221 kHz |  236 kHz |
| apply.remove.tail               |  228 kHz |  217 kHz |  241 kHz |  301 kHz |
| apply.replace                   |  135 kHz |  135 kHz |  120 kHz |  151 kHz |
| apply.replace.concurrent        |  177 kHz |  137 kHz | 88.9 kHz |  123 kHz |
| apply.replace.concurrent.head   |  169 kHz |  150 kHz |  117 kHz |  117 kHz |
| apply.replace.concurrent.middle |  181 kHz |  141 kHz | 86.7 kHz |  124 kHz |
| apply.replace.concurrent.random |  196 kHz |  137 kHz |  106 kHz |  131 kHz |
| apply.replace.concurrent.tail   |  169 kHz |  130 kHz | 79.9 kHz |  126 kHz |
| apply.replace.head              |  106 kHz |  121 kHz |  136 kHz |  166 kHz |
| apply.replace.middle            |  141 kHz |  142 kHz |  129 kHz |  167 kHz |
| apply.replace.random            |  144 kHz |  140 kHz |  136 kHz |  151 kHz |
| apply.replace.tail              |  171 kHz |  142 kHz |  121 kHz |  148 kHz |
| attachments (after compaction)  | 1.23 MHz |  889 kHz |  765 kHz |  375 kHz |
| attachments (before compaction) |  698 kHz |  495 kHz |  374 kHz |  339 kHz |
| constructor                     | 22.7 kHz | 9.13 kHz | 3.88 kHz |   470 Hz |
| footage (after compaction)      |  385 kHz | 80.1 kHz | 23.2 kHz | 2.15 kHz |
| footage (before compaction)     |  230 kHz | 69.5 kHz | 12.8 kHz | 1.21 kHz |
| frame                           |  971 kHz |  507 kHz |  458 kHz |  801 kHz |
| frame.head                      |  641 kHz |  325 kHz |  428 kHz |  786 kHz |
| frame.middle                    | 1.05 MHz |  641 kHz |  599 kHz | 1.28 MHz |
| frame.random                    | 1.17 MHz |  564 kHz |  377 kHz |  453 kHz |
| frame.tail                      | 1.34 MHz |  793 kHz |  686 kHz | 1.41 MHz |
| insert                          |  382 kHz |  284 kHz |  248 kHz |  312 kHz |
| insert.head                     |  371 kHz |  308 kHz |  288 kHz |  386 kHz |
| insert.middle                   |  330 kHz |  277 kHz |  272 kHz |  315 kHz |
| insert.random                   |  399 kHz |  252 kHz |  201 kHz |  227 kHz |
| insert.tail                     |  453 kHz |  324 kHz |  304 kHz |  408 kHz |
| merge                           | 58.5 kHz | 11.9 kHz | 1.79 kHz |   227 Hz |
| remove                          |  309 kHz |  223 kHz |  195 kHz |  252 kHz |
| remove.head                     |  320 kHz |  235 kHz |  189 kHz |  260 kHz |
| remove.middle                   |  307 kHz |  219 kHz |  228 kHz |  266 kHz |
| remove.random                   |  298 kHz |  231 kHz |  193 kHz |  222 kHz |
| remove.tail                     |  288 kHz |  216 kHz |  217 kHz |  270 kHz |
| replace                         |  199 kHz |  158 kHz |  151 kHz |  189 kHz |
| replace.head                    |  182 kHz |  144 kHz |  153 kHz |  189 kHz |
| replace.middle                  |  187 kHz |  167 kHz |  155 kHz |  197 kHz |
| replace.random                  |  215 kHz |  159 kHz |  142 kHz |  161 kHz |
| replace.tail                    |  223 kHz |  176 kHz |  159 kHz |  221 kHz |
| sequence                        | 63.5 kHz | 15.9 kHz | 2.74 kHz |   259 Hz |

#### Scale down (Hz) <a href="#table-of-contents"><img align="right" src="./assets/back-to-contents.svg" alt="↑ Back to contents"></a>

| Method                          |      10³ |      10² |      10¹ |      10⁰ |
| :------------------------------ | -------: | -------: | -------: | -------: |
| apply.average                   |  125 kHz |  208 kHz |  236 kHz |  303 kHz |
| apply.concurrent                | 92.4 kHz |  193 kHz |  228 kHz |  316 kHz |
| apply.insert                    |  228 kHz |  303 kHz |  302 kHz |  383 kHz |
| apply.insert.concurrent         |  216 kHz |  301 kHz |  266 kHz |  413 kHz |
| apply.insert.concurrent.head    |  223 kHz |  310 kHz |  286 kHz |  398 kHz |
| apply.insert.concurrent.middle  |  227 kHz |  320 kHz |  234 kHz |  402 kHz |
| apply.insert.concurrent.random  |  224 kHz |  318 kHz |  238 kHz |  420 kHz |
| apply.insert.concurrent.tail    |  321 kHz |  316 kHz |  350 kHz |  441 kHz |
| apply.insert.head               |  271 kHz |  296 kHz |  258 kHz |  265 kHz |
| apply.insert.middle             |  293 kHz |  327 kHz |  335 kHz |  434 kHz |
| apply.insert.random             |  223 kHz |  315 kHz |  337 kHz |  467 kHz |
| apply.insert.tail               |  169 kHz |  298 kHz |  305 kHz |  453 kHz |
| apply.remove                    |  273 kHz |  297 kHz |  304 kHz |  365 kHz |
| apply.remove.concurrent         |  303 kHz |  331 kHz |  316 kHz |  379 kHz |
| apply.remove.concurrent.head    |  323 kHz |  341 kHz |  309 kHz |  368 kHz |
| apply.remove.concurrent.middle  |  336 kHz |  347 kHz |  317 kHz |  386 kHz |
| apply.remove.concurrent.random  |  282 kHz |  307 kHz |  308 kHz |  394 kHz |
| apply.remove.concurrent.tail    |  281 kHz |  333 kHz |  335 kHz |  376 kHz |
| apply.remove.head               |  290 kHz |  298 kHz |  294 kHz |  347 kHz |
| apply.remove.middle             |  316 kHz |  323 kHz |  324 kHz |  373 kHz |
| apply.remove.random             |  215 kHz |  267 kHz |  291 kHz |  372 kHz |
| apply.remove.tail               |  296 kHz |  307 kHz |  314 kHz |  371 kHz |
| apply.replace                   |  156 kHz |  164 kHz |  178 kHz |  204 kHz |
| apply.replace.concurrent        | 58.3 kHz |  117 kHz |  164 kHz |  228 kHz |
| apply.replace.concurrent.head   |  124 kHz |  182 kHz |  171 kHz |  228 kHz |
| apply.replace.concurrent.middle |  169 kHz |  109 kHz |  164 kHz |  221 kHz |
| apply.replace.concurrent.random | 60.5 kHz |  129 kHz |  167 kHz |  224 kHz |
| apply.replace.concurrent.tail   |  100 kHz | 95.3 kHz |  165 kHz |  242 kHz |
| apply.replace.head              |  148 kHz |  174 kHz |  166 kHz |  185 kHz |
| apply.replace.middle            |  176 kHz |  188 kHz |  187 kHz |  209 kHz |
| apply.replace.random            |  143 kHz |  165 kHz |  177 kHz |  227 kHz |
| apply.replace.tail              |  165 kHz |  154 kHz |  185 kHz |  200 kHz |
| attachments (after compaction)  |  671 kHz |  623 kHz | 1.09 MHz | 1.02 MHz |
| attachments (before compaction) |  301 kHz |  397 kHz |  480 kHz |  484 kHz |
| constructor                     | 4.18 kHz | 9.34 kHz | 14.1 kHz | 16.1 kHz |
| footage (after compaction)      | 25.3 kHz |  132 kHz |  316 kHz |  433 kHz |
| footage (before compaction)     |   904 Hz | 12.3 kHz | 92.2 kHz |  189 kHz |
| frame                           |  822 kHz | 1.07 MHz | 1.01 MHz | 1.74 MHz |
| frame.head                      |  944 kHz | 1.06 MHz |  853 kHz | 1.24 MHz |
| frame.middle                    | 1.41 MHz | 1.54 MHz | 1.25 MHz | 2.07 MHz |
| frame.random                    |  410 kHz |  651 kHz |  826 kHz | 1.83 MHz |
| frame.tail                      | 1.55 MHz | 1.64 MHz | 1.36 MHz | 2.31 MHz |
| insert                          |  203 kHz |  251 kHz |  304 kHz |  392 kHz |
| insert.head                     |  368 kHz |  381 kHz |  314 kHz |  331 kHz |
| insert.middle                   |  291 kHz |  334 kHz |  315 kHz |  396 kHz |
| insert.random                   |  223 kHz |  259 kHz |  267 kHz |  425 kHz |
| insert.tail                     |  181 kHz |  194 kHz |  340 kHz |  497 kHz |
| merge                           | 1.97 kHz | 9.13 kHz | 57.2 kHz |  118 kHz |
| remove                          |  285 kHz |  315 kHz |  315 kHz |  411 kHz |
| remove.head                     |  302 kHz |  330 kHz |  330 kHz |  419 kHz |
| remove.middle                   |  325 kHz |  309 kHz |  302 kHz |  403 kHz |
| remove.random                   |  229 kHz |  294 kHz |  318 kHz |  408 kHz |
| remove.tail                     |  309 kHz |  347 kHz |  314 kHz |  416 kHz |
| replace                         |  181 kHz |  221 kHz |  206 kHz |  265 kHz |
| replace.head                    |  195 kHz |  219 kHz |  199 kHz |  255 kHz |
| replace.middle                  |  195 kHz |  246 kHz |  213 kHz |  286 kHz |
| replace.random                  |  153 kHz |  197 kHz |  199 kHz |  240 kHz |
| replace.tail                    |  204 kHz |  227 kHz |  216 kHz |  283 kHz |
| sequence                        |  66.8 Hz | 1.13 kHz | 13.4 kHz |  111 kHz |

31 December 2026, 00:34 UTC · Local run · $`npm run bench:text:lifecycle`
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

| Method                          |      10¹ |      10² |      10³ |      10⁴ |
| :------------------------------ | -------: | -------: | -------: | -------: |
| apply.average                   |  182 kHz |  185 kHz |  153 kHz | 97.3 kHz |
| apply.concurrent                |  207 kHz |  218 kHz |  187 kHz |  145 kHz |
| apply.insert                    |  207 kHz |  203 kHz |  177 kHz |  110 kHz |
| apply.insert.concurrent         |  314 kHz |  335 kHz |  293 kHz |  261 kHz |
| apply.insert.concurrent.head    |  310 kHz |  331 kHz |  293 kHz |  253 kHz |
| apply.insert.concurrent.middle  |  300 kHz |  329 kHz |  293 kHz |  277 kHz |
| apply.insert.concurrent.random  |  326 kHz |  346 kHz |  325 kHz |  276 kHz |
| apply.insert.concurrent.tail    |  323 kHz |  338 kHz |  284 kHz |  319 kHz |
| apply.insert.head               |  117 kHz |  109 kHz | 93.8 kHz | 49.6 kHz |
| apply.insert.middle             |  256 kHz |  272 kHz |  246 kHz |  245 kHz |
| apply.insert.random             |  302 kHz |  301 kHz |  301 kHz |  252 kHz |
| apply.insert.tail               |  290 kHz |  315 kHz |  246 kHz |  249 kHz |
| apply.remove                    |  182 kHz |  190 kHz |  159 kHz |  140 kHz |
| apply.remove.concurrent         |  212 kHz |  208 kHz |  196 kHz |  161 kHz |
| apply.remove.concurrent.head    |  203 kHz |  219 kHz |  193 kHz |  173 kHz |
| apply.remove.concurrent.middle  |  208 kHz |  168 kHz |  190 kHz |  202 kHz |
| apply.remove.concurrent.random  |  230 kHz |  238 kHz |  205 kHz |  150 kHz |
| apply.remove.concurrent.tail    |  208 kHz |  224 kHz |  210 kHz |  182 kHz |
| apply.remove.head               |  173 kHz |  177 kHz |  152 kHz |  151 kHz |
| apply.remove.middle             |  188 kHz |  223 kHz |  185 kHz |  201 kHz |
| apply.remove.random             |  194 kHz |  171 kHz |  159 kHz | 94.2 kHz |
| apply.remove.tail               |  178 kHz |  215 kHz |  167 kHz |  169 kHz |
| apply.replace                   |  124 kHz |  122 kHz | 97.1 kHz | 46.5 kHz |
| apply.replace.concurrent        |  154 kHz |  167 kHz |  137 kHz | 96.7 kHz |
| apply.replace.concurrent.head   |  120 kHz |  139 kHz |  129 kHz |  128 kHz |
| apply.replace.concurrent.middle |  141 kHz |  144 kHz |  137 kHz |  146 kHz |
| apply.replace.concurrent.random |  259 kHz |  276 kHz |  174 kHz | 72.4 kHz |
| apply.replace.concurrent.tail   |  150 kHz |  164 kHz |  131 kHz |  153 kHz |
| apply.replace.head              | 85.8 kHz | 74.6 kHz |   68 kHz | 26.2 kHz |
| apply.replace.middle            |  120 kHz |  139 kHz |  102 kHz | 66.5 kHz |
| apply.replace.random            |  207 kHz |  199 kHz |  192 kHz | 96.5 kHz |
| apply.replace.tail              |  134 kHz |  144 kHz | 99.6 kHz |   67 kHz |
| constructor                     | 22.2 kHz | 15.4 kHz | 4.37 kHz |   547 Hz |
| footage (after compaction)      |  209 kHz |  121 kHz |  154 kHz |  115 kHz |
| footage (before compaction)     |  138 kHz | 79.2 kHz | 80.5 kHz | 64.9 kHz |
| frame                           |  779 kHz |  783 kHz |  449 kHz |  447 kHz |
| frame.head                      |  521 kHz |  516 kHz |  274 kHz |  222 kHz |
| frame.middle                    |  903 kHz |  866 kHz |  482 kHz |  636 kHz |
| frame.random                    | 1.03 MHz | 1.03 MHz |  749 kHz |  787 kHz |
| frame.tail                      |  978 kHz |  970 kHz |  718 kHz |  752 kHz |
| insert                          |  337 kHz |  404 kHz |  317 kHz |  306 kHz |
| insert.head                     |  294 kHz |  325 kHz |  264 kHz |  230 kHz |
| insert.middle                   |  350 kHz |  354 kHz |  262 kHz |  273 kHz |
| insert.random                   |  361 kHz |  413 kHz |  319 kHz |  306 kHz |
| insert.tail                     |  345 kHz |  364 kHz |  285 kHz |  293 kHz |
| merge                           | 67.6 kHz | 20.5 kHz | 3.12 kHz |   403 Hz |
| remove                          |  148 kHz |  141 kHz |  103 kHz | 78.8 kHz |
| remove.head                     |  138 kHz |  126 kHz |  102 kHz |  118 kHz |
| remove.middle                   |  153 kHz |  161 kHz |  114 kHz | 91.5 kHz |
| remove.random                   |  163 kHz |  156 kHz |  114 kHz | 83.1 kHz |
| remove.tail                     |  142 kHz |  164 kHz |  140 kHz |  109 kHz |
| replace                         |  119 kHz |  124 kHz | 92.7 kHz |   81 kHz |
| replace.head                    |  102 kHz |  107 kHz | 92.2 kHz | 82.7 kHz |
| replace.middle                  |  114 kHz |  122 kHz | 95.4 kHz |  107 kHz |
| replace.random                  |  149 kHz |  155 kHz |  114 kHz | 66.3 kHz |
| replace.tail                    |  120 kHz |  123 kHz | 88.8 kHz | 97.5 kHz |
| sequence                        | 44.6 kHz | 21.1 kHz | 4.11 kHz |   477 Hz |

#### Scale down (Hz) <a href="#table-of-contents"><img align="right" src="./assets/back-to-contents.svg" alt="↑ Back to contents"></a>

| Method                          |      10³ |      10² |      10¹ |      10⁰ |
| :------------------------------ | -------: | -------: | -------: | -------: |
| apply.average                   | 35.2 kHz |  125 kHz |  127 kHz |  142 kHz |
| apply.concurrent                |  100 kHz |  203 kHz |  137 kHz |  196 kHz |
| apply.insert                    |   76 kHz |  136 kHz |  162 kHz |  120 kHz |
| apply.insert.concurrent         |  338 kHz |  356 kHz |  314 kHz |  277 kHz |
| apply.insert.concurrent.head    |  297 kHz |  350 kHz |  385 kHz |  251 kHz |
| apply.insert.concurrent.middle  |  366 kHz |  364 kHz |  314 kHz |  322 kHz |
| apply.insert.concurrent.random  |  361 kHz |  385 kHz |  319 kHz |  372 kHz |
| apply.insert.concurrent.tail    |  368 kHz |  369 kHz |  299 kHz |  277 kHz |
| apply.insert.head               | 23.4 kHz | 55.4 kHz | 93.4 kHz | 63.4 kHz |
| apply.insert.middle             |  265 kHz |  244 kHz |  236 kHz |  191 kHz |
| apply.insert.random             |  366 kHz |  326 kHz |  290 kHz |  230 kHz |
| apply.insert.tail               |  342 kHz |  323 kHz |  210 kHz |  298 kHz |
| apply.remove                    | 64.6 kHz |  109 kHz |  173 kHz |  156 kHz |
| apply.remove.concurrent         | 65.6 kHz |  191 kHz |  146 kHz |  211 kHz |
| apply.remove.concurrent.head    |  221 kHz |  194 kHz |  195 kHz |  196 kHz |
| apply.remove.concurrent.middle  |  121 kHz |  218 kHz |  126 kHz |  225 kHz |
| apply.remove.concurrent.random  | 28.5 kHz |  214 kHz |  226 kHz |  244 kHz |
| apply.remove.concurrent.tail    |  246 kHz |  208 kHz |  205 kHz |  234 kHz |
| apply.remove.head               |  166 kHz |  163 kHz |  166 kHz |  128 kHz |
| apply.remove.middle             |  200 kHz |  138 kHz |  186 kHz |  209 kHz |
| apply.remove.random             | 22.2 kHz |  171 kHz |  210 kHz |  134 kHz |
| apply.remove.tail               |  200 kHz |  239 kHz |  215 kHz |  233 kHz |
| apply.replace                   | 9.21 kHz | 83.2 kHz |  108 kHz |  105 kHz |
| apply.replace.concurrent        | 98.3 kHz |  163 kHz |  105 kHz |  147 kHz |
| apply.replace.concurrent.head   |  149 kHz |  128 kHz |  122 kHz | 97.1 kHz |
| apply.replace.concurrent.middle |  168 kHz |  145 kHz |  134 kHz |  134 kHz |
| apply.replace.concurrent.random | 82.5 kHz |  301 kHz |  220 kHz |  338 kHz |
| apply.replace.concurrent.tail   |  172 kHz |  177 kHz | 86.8 kHz |  182 kHz |
| apply.replace.head              | 4.31 kHz | 41.5 kHz | 70.1 kHz |   66 kHz |
| apply.replace.middle            | 12.9 kHz |  148 kHz |  125 kHz |  118 kHz |
| apply.replace.random            | 65.9 kHz |  189 kHz |  220 kHz |  155 kHz |
| apply.replace.tail              | 13.1 kHz |  145 kHz |  138 kHz |  142 kHz |
| constructor                     | 5.09 kHz | 12.4 kHz | 13.2 kHz | 15.1 kHz |
| footage (after compaction)      |  148 kHz |  212 kHz |  182 kHz |  223 kHz |
| footage (before compaction)     | 70.7 kHz |   86 kHz | 77.4 kHz | 89.3 kHz |
| frame                           |  535 kHz |  544 kHz |  494 kHz |  589 kHz |
| frame.head                      |  287 kHz |  272 kHz |  297 kHz |  415 kHz |
| frame.middle                    |  743 kHz |  735 kHz |  649 kHz |  729 kHz |
| frame.random                    |  792 kHz |  942 kHz |  687 kHz |  804 kHz |
| frame.tail                      |  858 kHz |  894 kHz |  778 kHz |  692 kHz |
| insert                          |  421 kHz |  293 kHz |  280 kHz |  226 kHz |
| insert.head                     |  294 kHz |  246 kHz |  266 kHz |  230 kHz |
| insert.middle                   |  317 kHz |  357 kHz |  252 kHz |  231 kHz |
| insert.random                   |  468 kHz |  332 kHz |  327 kHz |  261 kHz |
| insert.tail                     |  345 kHz |  300 kHz |  254 kHz |  235 kHz |
| merge                           | 4.25 kHz | 24.6 kHz |   59 kHz | 89.3 kHz |
| remove                          |   28 kHz | 85.6 kHz |  135 kHz |  132 kHz |
| remove.head                     | 48.8 kHz | 94.8 kHz |  150 kHz |  144 kHz |
| remove.middle                   | 37.2 kHz |   94 kHz |  127 kHz |  132 kHz |
| remove.random                   | 26.2 kHz |  101 kHz |  160 kHz |  156 kHz |
| remove.tail                     | 49.3 kHz |  106 kHz |  152 kHz |  184 kHz |
| replace                         | 85.5 kHz |  106 kHz | 85.5 kHz |  104 kHz |
| replace.head                    |  118 kHz | 99.9 kHz | 94.6 kHz | 86.7 kHz |
| replace.middle                  |  134 kHz |  116 kHz |  101 kHz |  103 kHz |
| replace.random                  | 43.9 kHz |  116 kHz |  119 kHz |  136 kHz |
| replace.tail                    |  139 kHz |  131 kHz | 98.4 kHz |  116 kHz |
| sequence                        |   661 Hz | 5.56 kHz | 20.2 kHz | 42.8 kHz |

31 December 2026, 00:34 UTC · Local run · $`npm run bench:tuple:lifecycle`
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

| Method                      |      10¹ |      10² |      10³ |      10⁴ |
| :-------------------------- | -------: | -------: | -------: | -------: |
| apply.average               |  112 kHz |  143 kHz |  151 kHz |  182 kHz |
| apply.concurrent            |  102 kHz |  127 kHz |  138 kHz |  164 kHz |
| apply.insert                |  158 kHz |  194 kHz |  205 kHz |  261 kHz |
| apply.insert.concurrent     |  102 kHz |  121 kHz |  134 kHz |  168 kHz |
| apply.remove                |  154 kHz |  186 kHz |  176 kHz |  241 kHz |
| apply.remove.concurrent     |  125 kHz |  153 kHz |  182 kHz |  202 kHz |
| apply.replace               | 88.1 kHz |  130 kHz |  139 kHz |  165 kHz |
| apply.replace.concurrent    | 87.9 kHz |  115 kHz |  115 kHz |  138 kHz |
| constructor                 | 21.9 kHz | 20.8 kHz | 17.9 kHz | 14.2 kHz |
| footage (after compaction)  |  628 kHz |  610 kHz |  695 kHz |  482 kHz |
| footage (before compaction) |  523 kHz |  579 kHz |  617 kHz |  580 kHz |
| frame                       |  635 kHz |  621 kHz |  374 kHz |  578 kHz |
| insert                      | 88.4 kHz |  134 kHz |  134 kHz |  181 kHz |
| merge                       | 94.6 kHz | 93.8 kHz |  104 kHz |   73 kHz |
| remove                      | 92.2 kHz |  130 kHz |  136 kHz |  129 kHz |
| replace                     |   91 kHz |  120 kHz |  128 kHz |  151 kHz |
| sequence                    | 86.8 kHz | 55.6 kHz | 10.9 kHz |  1.3 kHz |

31 December 2026, 00:34 UTC · Local run · $`npm run bench:value:lifecycle`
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

The latest verification passed 679 Vitest tests.
The configured 100% coverage threshold remains unmet (99.5% statements, 100% branches, 97.18% functions, 99.42% lines).
See the [test suites](test/README.md) and
[automated test report](https://sovereignbase.dev/sequencer/tests/).

30 December 2026, 08:34 UTC · Local run · $`npm run test`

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
