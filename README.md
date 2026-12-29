<!-- BEGIN GENERATED:badges -->

[![npm](https://img.shields.io/npm/v/@sovereignbase/sequencer)](https://www.npmjs.com/package/@sovereignbase/sequencer)
[![JSR](https://jsr.io/badges/@sovereignbase/sequencer)](https://jsr.io/@sovereignbase/sequencer)
[![CI](https://github.com/sovereignbase/sequencer/actions/workflows/ci.yaml/badge.svg?branch=refactor%2Fsimplify-public-api)](https://github.com/sovereignbase/sequencer/actions/workflows/ci.yaml?query=branch%3Arefactor%2Fsimplify-public-api)
[![Coverage](https://codecov.io/gh/sovereignbase/sequencer/branch/refactor%2Fsimplify-public-api/graph/badge.svg)](https://app.codecov.io/gh/sovereignbase/sequencer/tree/refactor%2Fsimplify-public-api)
[![License](https://img.shields.io/static/v1?label=License&message=Apache-2.0&color=blue)](https://github.com/sovereignbase/sequencer/blob/refactor%2Fsimplify-public-api/LICENSE)

<!-- END GENERATED:badges -->

# Sequencer

Provides a total order guarantee for distributed editing. It enables independently operating agents to concurrently edit a shared data structure and eventually converge on the same state without relying on network arrival order or perfectly synchronized clocks.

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

20 December 2026, 20:24 UTC · Local run · $`npm run test:compatibility`
<br>
<sub>Each runtime is tested against the same suite covering all public Projection methods.</sub>

<!-- END GENERATED:test:compatibility -->

<!-- BEGIN GENERATED:benchmark:summary -->

### No ever-growing history 🍃

<pre><img src="benchmark/.results/summary.svg#gh-light-mode-only" alt="Lifecycle summary"><img src="benchmark/.results/summary.svg#gh-dark-mode-only" alt="Lifecycle summary"></pre>

29 December 2026, 18:08 UTC · Local run · $`npm run bench:summary`
<br>
<sub>Averages across list, map, text, tuple, value and all runs. Memory overhead estimates the extra memory needed to use Sequencer. Storage overhead is the extra data saved with your content. Gossip overhead is the extra data sent per message. Your content is excluded from these overheads. Edit time averages insert, replace and delete. Read time measures resolving a single frame. Apply time averages all sequential and concurrent cases, weighted by call count.</sub>

<!-- END GENERATED:benchmark:summary -->

## Table of Contents

- [Key features](#key-features)
- [Map mode](#map-mode) · [Usage](#map-usage) · [Benchmarks](#map-benchmarks)
- [List mode](#list-mode) · [Usage](#list-usage) · [Benchmarks](#list-benchmarks)
- [Text mode](#text-mode) · [Usage](#text-usage) · [Benchmarks](#text-benchmarks)
- [Tuple mode](#tuple-mode) · [Usage](#tuple-usage) · [Benchmarks](#tuple-benchmarks)
- [Value mode](#value-mode) · [Usage](#value-usage) · [Benchmarks](#value-benchmarks)
- [Errors](#errors) · [Tests](#tests) · [Alternatives](#alternatives) · [License](#license)

Size and memory usage are measured in bytes (B), and throughput in (Hz).
All values are scaled using SI prefixes and displayed with up to
three significant figures.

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
void replica.addEventListener('change', ({ detail }) => console.log(detail)) // [key, value]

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

Keys and values are returned in matching order as long as the projection
remains unchanged between reads. Request entries to retrieve key–value
pairs in a single read. Calling `remove()` without arguments clears all keys.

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
Authors must be registered before acknowledging removals; `sequence()` discards
fully acknowledged removals. Sequence Cues are `Uint8Array`; preserve them with
a binary-aware serializer or structured clone.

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

An ordered sequence of application defined values. Indices shift with insertions and removals, all ranges are half-open.

<a id="list-usage"></a>

### Usage <a href="#table-of-contents"><img align="right" src="./assets/back-to-contents.svg" alt="↑ Back to contents"></a>

```ts
const list = new Projection<'list', string>({ mode: 'list', authorID: 1 })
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
Authors must be registered before acknowledging removals; `sequence()` discards
fully acknowledged removals. Sequence Cues are `Uint8Array`; preserve them with
a binary-aware serializer or structured clone.

<a id="list-benchmarks"></a>

### Benchmarks

<!-- BEGIN GENERATED:benchmark:lifecycle:list -->

<table>
  <tr>
    <td width="100%"><h4>Scale up (Hz)</h4></td>
    <td nowrap><a href="#table-of-contents">↑ Back to contents</a></td>
  </tr>
</table>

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

<table>
  <tr>
    <td width="100%"><h4>Scale down (Hz)</h4></td>
    <td nowrap><a href="#table-of-contents">↑ Back to contents</a></td>
  </tr>
</table>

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
| apply.average                   |  105 kHz |  124 kHz | 73.8 kHz |   31 kHz | 11.7 kHz |
| apply.concurrent                | 95.5 kHz |  126 kHz | 68.3 kHz | 23.8 kHz | 7.85 kHz |
| apply.insert                    |  167 kHz |  181 kHz |  118 kHz |  148 kHz |  115 kHz |
| apply.insert.concurrent         |  135 kHz |  169 kHz | 91.6 kHz |   63 kHz | 47.5 kHz |
| apply.insert.concurrent.head    |  183 kHz |  155 kHz |  104 kHz | 71.5 kHz |   62 kHz |
| apply.insert.concurrent.middle  |  183 kHz |  165 kHz | 87.7 kHz | 60.5 kHz | 42.7 kHz |
| apply.insert.concurrent.random  |  195 kHz |  176 kHz | 93.8 kHz |   67 kHz | 48.8 kHz |
| apply.insert.concurrent.tail    | 95.6 kHz |  191 kHz |  105 kHz |  137 kHz |  112 kHz |
| apply.insert.head               |  137 kHz |  176 kHz |  112 kHz |  156 kHz |  122 kHz |
| apply.insert.middle             |  174 kHz |  185 kHz |  120 kHz |  161 kHz |  110 kHz |
| apply.insert.random             |  218 kHz |  219 kHz |  119 kHz |  126 kHz |  110 kHz |
| apply.insert.tail               |  194 kHz |  157 kHz |  124 kHz |  167 kHz |  117 kHz |
| apply.remove                    |  165 kHz |  143 kHz | 92.6 kHz |  129 kHz | 98.1 kHz |
| apply.remove.concurrent         |  135 kHz |  157 kHz | 90.6 kHz |  140 kHz |   86 kHz |
| apply.remove.concurrent.head    |  159 kHz |  133 kHz |  103 kHz |  132 kHz |   77 kHz |
| apply.remove.concurrent.middle  |  145 kHz |  172 kHz | 93.3 kHz |  146 kHz | 81.8 kHz |
| apply.remove.concurrent.random  |  132 kHz |  163 kHz | 83.2 kHz |  138 kHz | 89.7 kHz |
| apply.remove.concurrent.tail    |  184 kHz |  174 kHz |  107 kHz |  143 kHz |  101 kHz |
| apply.remove.head               |  159 kHz |  134 kHz | 94.1 kHz |  123 kHz | 98.9 kHz |
| apply.remove.middle             |  170 kHz |  142 kHz | 94.4 kHz |  145 kHz |  107 kHz |
| apply.remove.random             |  186 kHz |  159 kHz | 94.6 kHz |  120 kHz | 93.8 kHz |
| apply.remove.tail               |  165 kHz |  171 kHz | 89.9 kHz |  139 kHz | 95.4 kHz |
| apply.replace                   |   95 kHz |   92 kHz | 59.8 kHz | 75.9 kHz | 59.1 kHz |
| apply.replace.concurrent        | 67.2 kHz | 91.3 kHz | 51.8 kHz | 14.8 kHz | 9.61 kHz |
| apply.replace.concurrent.head   | 95.4 kHz | 86.7 kHz | 61.1 kHz | 31.8 kHz | 25.7 kHz |
| apply.replace.concurrent.middle | 91.2 kHz | 96.8 kHz | 48.1 kHz | 32.3 kHz |   42 kHz |
| apply.replace.concurrent.random |  119 kHz |  110 kHz | 60.5 kHz | 28.6 kHz | 8.66 kHz |
| apply.replace.concurrent.tail   | 45.3 kHz | 94.5 kHz | 49.1 kHz | 49.8 kHz | 28.2 kHz |
| apply.replace.head              | 81.5 kHz | 94.1 kHz | 60.9 kHz | 77.9 kHz | 54.8 kHz |
| apply.replace.middle            |  112 kHz | 92.3 kHz | 59.2 kHz | 77.6 kHz | 62.5 kHz |
| apply.replace.random            |  115 kHz | 97.8 kHz |   59 kHz | 73.5 kHz | 56.8 kHz |
| apply.replace.tail              |   88 kHz | 95.8 kHz | 60.4 kHz | 78.7 kHz | 63.8 kHz |
| attachments (after compaction)  |  783 kHz |  610 kHz |  344 kHz |  185 kHz | 90.4 kHz |
| attachments (before compaction) |  412 kHz |  326 kHz |  253 kHz |  133 kHz |  105 kHz |
| constructor                     | 12.7 kHz | 7.82 kHz | 2.26 kHz |   224 Hz |  16.9 Hz |
| footage (after compaction)      |  234 kHz | 71.5 kHz | 8.83 kHz |   970 Hz |  58.4 Hz |
| footage (before compaction)     |  111 kHz | 54.7 kHz | 6.35 kHz |   652 Hz |    42 Hz |
| frame                           |  663 kHz |  565 kHz |  241 kHz |  416 kHz |  385 kHz |
| frame.head                      |  415 kHz |  460 kHz |  204 kHz |  386 kHz |  378 kHz |
| frame.middle                    |  738 kHz |  648 kHz |  293 kHz |  605 kHz |  565 kHz |
| frame.random                    |  893 kHz |  511 kHz |  203 kHz |  257 kHz |  218 kHz |
| frame.tail                      |  986 kHz |  744 kHz |  306 kHz |  681 kHz |  729 kHz |
| insert                          |  188 kHz |  201 kHz |  104 kHz |  157 kHz |  115 kHz |
| insert.head                     |  138 kHz |  172 kHz |  106 kHz |  162 kHz |  118 kHz |
| insert.middle                   |  200 kHz |  207 kHz |  105 kHz |  153 kHz |  104 kHz |
| insert.random                   |  235 kHz |  191 kHz |  100 kHz |  134 kHz | 98.5 kHz |
| insert.tail                     |  221 kHz |  253 kHz |  109 kHz |  191 kHz |  152 kHz |
| merge                           | 41.1 kHz | 9.26 kHz |   625 Hz |  91.1 Hz |  7.01 Hz |
| remove                          |  131 kHz |  156 kHz | 76.2 kHz |  118 kHz |   77 kHz |
| remove.head                     |  117 kHz |  151 kHz | 77.9 kHz |  113 kHz |   71 kHz |
| remove.middle                   |  155 kHz |  176 kHz | 86.8 kHz |  129 kHz | 87.1 kHz |
| remove.random                   |  184 kHz |  140 kHz | 74.1 kHz |  109 kHz | 81.6 kHz |
| remove.tail                     |  187 kHz |  170 kHz | 87.1 kHz |  125 kHz | 71.9 kHz |
| replace                         |  109 kHz |  111 kHz | 64.6 kHz | 86.6 kHz | 55.8 kHz |
| replace.head                    | 91.2 kHz | 99.8 kHz | 68.4 kHz |   83 kHz | 45.6 kHz |
| replace.middle                  |  110 kHz |  114 kHz | 64.4 kHz | 86.5 kHz | 55.6 kHz |
| replace.random                  |  133 kHz |  111 kHz | 61.1 kHz | 80.6 kHz | 55.9 kHz |
| replace.tail                    |  116 kHz |  121 kHz | 65.1 kHz | 98.8 kHz | 72.7 kHz |
| sequence                        | 36.5 kHz | 12.9 kHz |  1.4 kHz |   111 Hz |  7.89 Hz |

#### Scale down (Hz) <a href="#table-of-contents"><img align="right" src="./assets/back-to-contents.svg" alt="↑ Back to contents"></a>

| Method                          |      10⁴ |      10³ |      10² |      10¹ |      10⁰ |
| :------------------------------ | -------: | -------: | -------: | -------: | -------: |
| apply.average                   | 11.8 kHz |   33 kHz |  106 kHz |  149 kHz |  168 kHz |
| apply.concurrent                | 10.3 kHz | 20.5 kHz | 92.9 kHz |  148 kHz |  174 kHz |
| apply.insert                    | 37.9 kHz | 89.1 kHz |  147 kHz |  193 kHz |  201 kHz |
| apply.insert.concurrent         | 10.6 kHz | 69.1 kHz |  147 kHz |  185 kHz |  234 kHz |
| apply.insert.concurrent.head    | 12.5 kHz | 82.1 kHz |  165 kHz |  187 kHz |  258 kHz |
| apply.insert.concurrent.middle  | 11.2 kHz | 71.8 kHz |  141 kHz |  168 kHz |  226 kHz |
| apply.insert.concurrent.random  | 9.12 kHz | 70.9 kHz |  150 kHz |  198 kHz |  237 kHz |
| apply.insert.concurrent.tail    | 86.4 kHz |  145 kHz |  178 kHz |  226 kHz |  234 kHz |
| apply.insert.head               | 77.5 kHz |  127 kHz |  163 kHz |  173 kHz |  150 kHz |
| apply.insert.middle             | 71.8 kHz |  132 kHz |  166 kHz |  203 kHz |  232 kHz |
| apply.insert.random             | 71.1 kHz |  122 kHz |  133 kHz |  191 kHz |  211 kHz |
| apply.insert.tail               | 15.8 kHz | 68.8 kHz |  141 kHz |  224 kHz |  246 kHz |
| apply.remove                    | 82.1 kHz |  130 kHz |  161 kHz |  181 kHz |  211 kHz |
| apply.remove.concurrent         | 74.4 kHz |  144 kHz |  173 kHz |  200 kHz |  212 kHz |
| apply.remove.concurrent.head    | 79.3 kHz |  152 kHz |  185 kHz |  204 kHz |  199 kHz |
| apply.remove.concurrent.middle  | 82.9 kHz |  154 kHz |  187 kHz |  228 kHz |  218 kHz |
| apply.remove.concurrent.random  | 74.8 kHz |  136 kHz |  153 kHz |  189 kHz |  231 kHz |
| apply.remove.concurrent.tail    | 63.8 kHz |  137 kHz |  183 kHz |  193 kHz |  225 kHz |
| apply.remove.head               | 82.8 kHz |  134 kHz |  157 kHz |  175 kHz |  175 kHz |
| apply.remove.middle             | 92.7 kHz |  150 kHz |  171 kHz |  198 kHz |  218 kHz |
| apply.remove.random             |   71 kHz |  118 kHz |  148 kHz |  180 kHz |  240 kHz |
| apply.remove.tail               | 85.2 kHz |  126 kHz |  171 kHz |  185 kHz |  228 kHz |
| apply.replace                   | 44.6 kHz | 69.1 kHz | 92.3 kHz |  110 kHz |  116 kHz |
| apply.replace.concurrent        | 8.31 kHz | 16.5 kHz | 61.3 kHz |  103 kHz |  121 kHz |
| apply.replace.concurrent.head   |  6.4 kHz | 50.6 kHz | 97.9 kHz |  115 kHz |  135 kHz |
| apply.replace.concurrent.middle | 30.4 kHz | 39.6 kHz | 61.7 kHz | 95.4 kHz |  121 kHz |
| apply.replace.concurrent.random | 9.59 kHz | 13.2 kHz | 61.4 kHz |  104 kHz |  104 kHz |
| apply.replace.concurrent.tail   | 39.3 kHz | 35.5 kHz | 59.1 kHz |  104 kHz |  137 kHz |
| apply.replace.head              | 44.9 kHz | 74.6 kHz | 92.2 kHz |  109 kHz | 97.4 kHz |
| apply.replace.middle            | 46.9 kHz | 80.4 kHz |  102 kHz |  113 kHz |  134 kHz |
| apply.replace.random            |   41 kHz | 57.1 kHz | 81.8 kHz |  105 kHz |  113 kHz |
| apply.replace.tail              | 46.7 kHz | 73.4 kHz |  101 kHz |  117 kHz |  136 kHz |
| attachments (after compaction)  |  155 kHz |  390 kHz |  657 kHz |  658 kHz |  645 kHz |
| attachments (before compaction) |  117 kHz |  189 kHz |  329 kHz |  349 kHz |  298 kHz |
| constructor                     |    91 Hz | 2.15 kHz |  9.4 kHz | 9.18 kHz | 10.5 kHz |
| footage (after compaction)      | 1.06 kHz | 14.6 kHz | 83.2 kHz |  208 kHz |  266 kHz |
| footage (before compaction)     |  32.3 Hz |   608 Hz | 10.3 kHz | 62.7 kHz |  127 kHz |
| frame                           |  330 kHz |  508 kHz |  648 kHz |  822 kHz | 1.05 MHz |
| frame.head                      |  412 kHz |  607 kHz |  704 kHz |  715 kHz |  632 kHz |
| frame.middle                    |  514 kHz |  821 kHz |  938 kHz |  984 kHz | 1.14 MHz |
| frame.random                    |  162 kHz |  254 kHz |  364 kHz |  635 kHz | 1.55 MHz |
| frame.tail                      |  662 kHz |  961 kHz |  1.1 MHz | 1.17 MHz | 1.53 MHz |
| insert                          | 59.9 kHz | 90.4 kHz |  132 kHz |  173 kHz |  177 kHz |
| insert.head                     | 81.4 kHz |  132 kHz |  187 kHz |  184 kHz |  140 kHz |
| insert.middle                   | 71.1 kHz |  126 kHz |  149 kHz |  205 kHz |  181 kHz |
| insert.random                   | 63.3 kHz | 96.7 kHz |  150 kHz |  149 kHz |  223 kHz |
| insert.tail                     | 53.7 kHz | 99.8 kHz |  116 kHz |  172 kHz |  199 kHz |
| merge                           |  47.9 Hz |   866 Hz | 5.64 kHz | 38.6 kHz | 75.9 kHz |
| remove                          | 78.5 kHz |  134 kHz |  173 kHz |  214 kHz |  200 kHz |
| remove.head                     | 72.7 kHz |  147 kHz |  181 kHz |  211 kHz |  189 kHz |
| remove.middle                   | 89.8 kHz |  152 kHz |  178 kHz |  215 kHz |  197 kHz |
| remove.random                   | 71.2 kHz |  113 kHz |  159 kHz |  208 kHz |  223 kHz |
| remove.tail                     | 83.4 kHz |  134 kHz |  182 kHz |  228 kHz |  240 kHz |
| replace                         | 43.1 kHz | 83.6 kHz |  101 kHz |  138 kHz |  123 kHz |
| replace.head                    | 36.8 kHz | 81.8 kHz |  120 kHz |  127 kHz |  104 kHz |
| replace.middle                  | 52.9 kHz | 94.2 kHz |  128 kHz |  158 kHz |  125 kHz |
| replace.random                  | 43.5 kHz | 75.8 kHz |  105 kHz |  130 kHz |  153 kHz |
| replace.tail                    | 42.1 kHz | 87.6 kHz | 99.1 kHz |  141 kHz |  132 kHz |
| sequence                        |  2.52 Hz |  39.1 Hz |   940 Hz |  9.4 kHz | 75.5 kHz |

29 December 2026, 18:07 UTC · Local run · $`npm run bench:text:lifecycle`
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
| apply.average                   |  103 kHz | 99.3 kHz | 97.9 kHz |  104 kHz | 51.7 kHz |
| apply.concurrent                |  119 kHz |  108 kHz | 92.8 kHz |  130 kHz | 56.6 kHz |
| apply.insert                    |  131 kHz |  122 kHz |  157 kHz |  172 kHz |  211 kHz |
| apply.insert.concurrent         |  187 kHz |  172 kHz |  192 kHz |  212 kHz |  221 kHz |
| apply.insert.concurrent.head    |  191 kHz |  168 kHz |  200 kHz |  209 kHz |  213 kHz |
| apply.insert.concurrent.middle  |  180 kHz |  163 kHz |  188 kHz |  201 kHz |  218 kHz |
| apply.insert.concurrent.random  |  187 kHz |  179 kHz |  207 kHz |  254 kHz |  230 kHz |
| apply.insert.concurrent.tail    |  203 kHz |  185 kHz |  182 kHz |  208 kHz |  240 kHz |
| apply.insert.head               | 90.4 kHz |  157 kHz |  143 kHz |  138 kHz |  166 kHz |
| apply.insert.middle             |  157 kHz |  133 kHz |  171 kHz |  176 kHz |  214 kHz |
| apply.insert.random             |  173 kHz |  153 kHz |  168 kHz |  233 kHz |  254 kHz |
| apply.insert.tail               |  192 kHz | 91.1 kHz |  164 kHz |  190 kHz |  239 kHz |
| apply.remove                    |  110 kHz |  108 kHz |  115 kHz | 88.2 kHz | 36.9 kHz |
| apply.remove.concurrent         |  116 kHz |  103 kHz |  110 kHz |  132 kHz |   42 kHz |
| apply.remove.concurrent.head    |  116 kHz |  108 kHz | 97.7 kHz |  126 kHz |  111 kHz |
| apply.remove.concurrent.middle  |  129 kHz |  108 kHz |  126 kHz |  156 kHz |  152 kHz |
| apply.remove.concurrent.random  |  132 kHz | 92.2 kHz |  107 kHz |  107 kHz | 15.1 kHz |
| apply.remove.concurrent.tail    |  103 kHz |  108 kHz |  130 kHz |  163 kHz |  134 kHz |
| apply.remove.head               | 85.4 kHz |  131 kHz |  123 kHz |  133 kHz |  130 kHz |
| apply.remove.middle             |  132 kHz |  113 kHz |  135 kHz |  126 kHz |  151 kHz |
| apply.remove.random             |  119 kHz | 98.7 kHz |  105 kHz | 51.6 kHz | 11.5 kHz |
| apply.remove.tail               |  132 kHz |  109 kHz |  114 kHz |  157 kHz |  177 kHz |
| apply.replace                   | 71.2 kHz | 68.1 kHz | 77.3 kHz | 63.9 kHz | 35.3 kHz |
| apply.replace.concurrent        | 90.5 kHz | 83.2 kHz | 61.8 kHz |   93 kHz | 42.9 kHz |
| apply.replace.concurrent.head   | 77.4 kHz |   74 kHz | 69.1 kHz | 95.3 kHz |  108 kHz |
| apply.replace.concurrent.middle | 75.5 kHz | 71.8 kHz | 90.1 kHz | 89.9 kHz |  108 kHz |
| apply.replace.concurrent.random |  141 kHz |  139 kHz |  102 kHz | 82.7 kHz | 15.8 kHz |
| apply.replace.concurrent.tail   | 93.7 kHz | 82.7 kHz | 66.8 kHz |  117 kHz |  108 kHz |
| apply.replace.head              | 62.7 kHz | 68.9 kHz |   65 kHz | 70.2 kHz | 80.4 kHz |
| apply.replace.middle            | 70.4 kHz | 72.1 kHz | 82.4 kHz | 81.9 kHz |  106 kHz |
| apply.replace.random            |  121 kHz |  107 kHz |  101 kHz | 47.8 kHz | 12.4 kHz |
| apply.replace.tail              | 69.9 kHz | 56.1 kHz | 78.9 kHz | 86.9 kHz |  119 kHz |
| constructor                     | 10.9 kHz | 7.28 kHz | 2.98 kHz |   370 Hz |  33.7 Hz |
| footage (after compaction)      |  115 kHz | 53.8 kHz |  106 kHz | 58.7 kHz | 56.2 kHz |
| footage (before compaction)     | 62.9 kHz | 44.3 kHz | 56.3 kHz | 52.9 kHz | 49.9 kHz |
| frame                           |  304 kHz |  287 kHz |  265 kHz |  263 kHz |  239 kHz |
| frame.head                      |  193 kHz |  156 kHz |  142 kHz |  143 kHz |  124 kHz |
| frame.middle                    |  346 kHz |  385 kHz |  369 kHz |  400 kHz |  295 kHz |
| frame.random                    |  471 kHz |  499 kHz |  383 kHz |  379 kHz |  402 kHz |
| frame.tail                      |  356 kHz |  366 kHz |  448 kHz |  414 kHz |  373 kHz |
| insert                          |  132 kHz |  190 kHz |  195 kHz |  213 kHz |  316 kHz |
| insert.head                     | 87.3 kHz |  100 kHz | 95.7 kHz | 58.5 kHz | 10.7 kHz |
| insert.middle                   |  139 kHz |  155 kHz |  173 kHz |  212 kHz |  194 kHz |
| insert.random                   |  180 kHz |  202 kHz |  197 kHz |  213 kHz |  317 kHz |
| insert.tail                     |  145 kHz |  193 kHz |  160 kHz |  154 kHz |  216 kHz |
| merge                           | 35.4 kHz | 11.4 kHz | 2.01 kHz |   238 Hz |  22.6 Hz |
| remove                          | 66.2 kHz | 78.4 kHz | 69.9 kHz | 71.8 kHz |   42 kHz |
| remove.head                     | 52.9 kHz | 72.6 kHz | 70.7 kHz | 72.5 kHz | 76.5 kHz |
| remove.middle                   | 70.4 kHz | 79.5 kHz | 86.1 kHz | 89.6 kHz | 85.8 kHz |
| remove.random                   | 86.8 kHz | 86.6 kHz | 57.8 kHz | 56.2 kHz | 17.6 kHz |
| remove.tail                     | 70.8 kHz | 77.6 kHz | 81.5 kHz | 87.8 kHz | 81.4 kHz |
| replace                         | 48.5 kHz | 54.2 kHz | 54.2 kHz | 46.1 kHz | 18.1 kHz |
| replace.head                    | 38.9 kHz | 45.7 kHz | 40.3 kHz | 41.8 kHz | 18.5 kHz |
| replace.middle                  | 44.3 kHz | 47.9 kHz |   60 kHz | 53.3 kHz |   21 kHz |
| replace.random                  | 70.1 kHz | 72.3 kHz | 71.1 kHz | 42.8 kHz | 14.3 kHz |
| replace.tail                    | 52.9 kHz | 61.9 kHz | 57.5 kHz |   52 kHz | 23.3 kHz |
| sequence                        | 24.1 kHz | 13.3 kHz | 2.72 kHz |   343 Hz |  38.9 Hz |

#### Scale down (Hz) <a href="#table-of-contents"><img align="right" src="./assets/back-to-contents.svg" alt="↑ Back to contents"></a>

| Method                          |      10⁴ |      10³ |      10² |      10¹ |      10⁰ |
| :------------------------------ | -------: | -------: | -------: | -------: | -------: |
| apply.average                   | 4.55 kHz | 50.4 kHz |  127 kHz |  140 kHz |  153 kHz |
| apply.concurrent                | 10.9 kHz | 90.2 kHz |  133 kHz |  136 kHz |  158 kHz |
| apply.insert                    |  164 kHz |  272 kHz |  224 kHz |  222 kHz |  220 kHz |
| apply.insert.concurrent         |  231 kHz |  219 kHz |  240 kHz |  249 kHz |  208 kHz |
| apply.insert.concurrent.head    |  170 kHz |  241 kHz |  252 kHz |  261 kHz |  277 kHz |
| apply.insert.concurrent.middle  |  272 kHz |  276 kHz |  227 kHz |  234 kHz |  299 kHz |
| apply.insert.concurrent.random  |  289 kHz |  222 kHz |  246 kHz |  251 kHz |  196 kHz |
| apply.insert.concurrent.tail    |  261 kHz |  221 kHz |  259 kHz |  264 kHz |  222 kHz |
| apply.insert.head               |  103 kHz |  210 kHz |  183 kHz |  158 kHz |  212 kHz |
| apply.insert.middle             |  207 kHz |  281 kHz |  266 kHz |  265 kHz |  248 kHz |
| apply.insert.random             |  275 kHz |  342 kHz |  264 kHz |  258 kHz |  195 kHz |
| apply.insert.tail               |  191 kHz |  301 kHz |  258 kHz |  275 kHz |  238 kHz |
| apply.remove                    | 1.48 kHz |  103 kHz |  121 kHz |  154 kHz |  159 kHz |
| apply.remove.concurrent         | 6.08 kHz |   97 kHz |  122 kHz |  132 kHz |  172 kHz |
| apply.remove.concurrent.head    |  165 kHz |  188 kHz |  157 kHz |  147 kHz |  181 kHz |
| apply.remove.concurrent.middle  | 86.5 kHz |  114 kHz |  139 kHz |  147 kHz |  186 kHz |
| apply.remove.concurrent.random  | 2.29 kHz | 83.5 kHz |  111 kHz |  177 kHz |  160 kHz |
| apply.remove.concurrent.tail    |  194 kHz |  136 kHz |  186 kHz |  133 kHz |  187 kHz |
| apply.remove.head               |  150 kHz |  193 kHz |  190 kHz |  179 kHz |  174 kHz |
| apply.remove.middle             | 61.2 kHz |  138 kHz |  114 kHz |  169 kHz |  169 kHz |
| apply.remove.random             |   830 Hz | 80.6 kHz | 85.7 kHz |  125 kHz |  166 kHz |
| apply.remove.tail               |  185 kHz |  231 kHz |  200 kHz |  204 kHz |  200 kHz |
| apply.replace                   | 30.2 kHz | 88.4 kHz | 93.8 kHz |  115 kHz |  129 kHz |
| apply.replace.concurrent        | 43.4 kHz | 61.4 kHz |  103 kHz |  110 kHz |  135 kHz |
| apply.replace.concurrent.head   |  118 kHz |  121 kHz | 98.9 kHz |  110 kHz |  121 kHz |
| apply.replace.concurrent.middle |  126 kHz | 98.9 kHz |  116 kHz |  110 kHz |  120 kHz |
| apply.replace.concurrent.random | 57.2 kHz | 55.9 kHz |  113 kHz |  145 kHz |  209 kHz |
| apply.replace.concurrent.tail   |  130 kHz | 77.1 kHz |  117 kHz |  137 kHz |  141 kHz |
| apply.replace.head              | 69.2 kHz | 93.4 kHz | 96.2 kHz | 85.9 kHz |  104 kHz |
| apply.replace.middle            |  104 kHz |  139 kHz |  118 kHz |  122 kHz |  126 kHz |
| apply.replace.random            |   24 kHz | 86.3 kHz | 93.6 kHz |  171 kHz |  182 kHz |
| apply.replace.tail              |  116 kHz |  151 kHz |  128 kHz |  119 kHz |  137 kHz |
| constructor                     |   569 Hz | 3.16 kHz |  9.3 kHz | 12.2 kHz | 12.2 kHz |
| footage (after compaction)      |  107 kHz |  104 kHz |  119 kHz |  151 kHz |  180 kHz |
| footage (before compaction)     |   54 kHz | 52.9 kHz | 51.6 kHz | 72.2 kHz | 74.6 kHz |
| frame                           |  199 kHz |  245 kHz |  242 kHz |  334 kHz |  329 kHz |
| frame.head                      |  133 kHz |  134 kHz |  138 kHz |  205 kHz |  185 kHz |
| frame.middle                    |  226 kHz |  339 kHz |  331 kHz |  385 kHz |  400 kHz |
| frame.random                    |  260 kHz |  466 kHz |  418 kHz |  460 kHz |  554 kHz |
| frame.tail                      |  252 kHz |  372 kHz |  402 kHz |  504 kHz |  464 kHz |
| insert                          |  172 kHz |  294 kHz |  221 kHz |  192 kHz |  216 kHz |
| insert.head                     | 2.04 kHz | 32.2 kHz |  102 kHz |  143 kHz |  171 kHz |
| insert.middle                   |  166 kHz |  225 kHz |  191 kHz |  192 kHz |  250 kHz |
| insert.random                   |  343 kHz |  340 kHz |  281 kHz |  235 kHz |  255 kHz |
| insert.tail                     |  161 kHz |  164 kHz |  214 kHz |  259 kHz |  240 kHz |
| merge                           |   343 Hz | 2.37 kHz | 17.6 kHz |   50 kHz | 77.7 kHz |
| remove                          | 2.27 kHz | 17.7 kHz | 64.3 kHz |  111 kHz |  109 kHz |
| remove.head                     | 4.02 kHz | 94.3 kHz |   68 kHz | 87.5 kHz |  108 kHz |
| remove.middle                   | 3.05 kHz | 86.1 kHz | 70.8 kHz |  110 kHz |  107 kHz |
| remove.random                   | 2.14 kHz |   15 kHz | 74.6 kHz |  129 kHz |  112 kHz |
| remove.tail                     |  3.6 kHz |  107 kHz | 81.6 kHz |  112 kHz |  125 kHz |
| replace                         | 2.28 kHz | 24.5 kHz |   47 kHz | 71.5 kHz | 80.9 kHz |
| replace.head                    | 1.13 kHz | 13.4 kHz | 35.7 kHz | 55.1 kHz | 63.7 kHz |
| replace.middle                  | 4.64 kHz | 73.3 kHz | 58.3 kHz | 73.8 kHz | 90.5 kHz |
| replace.random                  | 3.04 kHz |   31 kHz | 51.2 kHz | 88.4 kHz |  102 kHz |
| replace.tail                    | 4.98 kHz | 60.8 kHz | 66.4 kHz | 88.5 kHz |   85 kHz |
| sequence                        |  50.4 Hz |   448 Hz | 4.31 kHz | 18.7 kHz |   35 kHz |

29 December 2026, 18:08 UTC · Local run · $`npm run bench:tuple:lifecycle`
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
| apply.average               | 60.1 kHz | 88.1 kHz |  106 kHz |  110 kHz |  126 kHz |
| apply.concurrent            | 63.9 kHz | 78.7 kHz | 97.6 kHz |  103 kHz |  113 kHz |
| apply.insert                | 75.9 kHz |  113 kHz |  144 kHz |  152 kHz |  174 kHz |
| apply.insert.concurrent     | 61.9 kHz | 73.2 kHz | 97.1 kHz |  103 kHz |  112 kHz |
| apply.remove                | 63.8 kHz |  117 kHz |  115 kHz |  116 kHz |  154 kHz |
| apply.remove.concurrent     | 77.1 kHz | 98.1 kHz |  127 kHz |  131 kHz |  144 kHz |
| apply.replace               |   49 kHz | 81.5 kHz | 98.1 kHz |  108 kHz |  117 kHz |
| apply.replace.concurrent    | 57.7 kHz | 71.4 kHz | 79.8 kHz | 85.7 kHz | 94.2 kHz |
| constructor                 | 10.8 kHz | 10.9 kHz | 11.3 kHz |   12 kHz |  9.1 kHz |
| footage (after compaction)  |  359 kHz |  360 kHz |  399 kHz |  347 kHz |  274 kHz |
| footage (before compaction) |  282 kHz |  350 kHz |  360 kHz |  360 kHz |  246 kHz |
| frame                       |  274 kHz |  266 kHz |  257 kHz |  254 kHz |  298 kHz |
| insert                      | 49.5 kHz | 86.1 kHz |  105 kHz |  122 kHz |  139 kHz |
| merge                       | 50.1 kHz | 63.6 kHz | 66.6 kHz | 58.8 kHz | 11.7 kHz |
| remove                      | 69.1 kHz | 90.2 kHz |  111 kHz |  116 kHz |  135 kHz |
| replace                     | 51.8 kHz | 58.6 kHz | 91.2 kHz | 97.1 kHz |  110 kHz |
| sequence                    | 55.9 kHz | 40.2 kHz |  7.6 kHz | 1.01 kHz |  80.6 Hz |

29 December 2026, 18:08 UTC · Local run · $`npm run bench:value:lifecycle`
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

The latest verification passed 615 Vitest tests.
The configured 100% coverage threshold is met (100% statements, 100% branches, 100% functions, 100% lines).
See the [test suites](test/README.md) and
[automated test report](https://sovereignbase.dev/sequencer/tests/).

20 December 2026, 20:24 UTC · Local run · $`npm run test`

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
