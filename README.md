<!-- BEGIN GENERATED:badges -->

[![npm](https://img.shields.io/npm/v/@sovereignbase/sequencer)](https://www.npmjs.com/package/@sovereignbase/sequencer)
[![JSR](https://jsr.io/badges/@sovereignbase/sequencer)](https://jsr.io/@sovereignbase/sequencer)
[![CI](https://github.com/sovereignbase/sequencer/actions/workflows/ci.yaml/badge.svg?branch=refactor%2Fsimplify-public-api)](https://github.com/sovereignbase/sequencer/actions/workflows/ci.yaml?query=branch%3Arefactor%2Fsimplify-public-api)
[![Coverage](https://codecov.io/gh/sovereignbase/sequencer/branch/refactor%2Fsimplify-public-api/graph/badge.svg)](https://app.codecov.io/gh/sovereignbase/sequencer/tree/refactor%2Fsimplify-public-api)
[![License](https://img.shields.io/static/v1?label=License&message=Apache-2.0&color=blue)](https://github.com/sovereignbase/sequencer/blob/refactor%2Fsimplify-public-api/LICENSE)

<!-- END GENERATED:badges -->

# Sequencer

Provides a total order guarantee for distributed editing. It enables independently operating agents to concurrently edit a shared data structure and eventually converge on the same state without relying on network arrival order or perfectly synchronized clocks.

## Key features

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

### No ever-growing history 🍃

![Lifecycle summary](benchmark/.results/summary.svg)

28 December 2026, 16:59 UTC · Local run · $`npm run bench:summary`
<br>
<sub>Averages across all modes and runs. Memory overhead estimates the extra memory needed to use Sequencer. Storage overhead is the extra data saved with your content. Gossip overhead is the extra data sent per message. Your content is excluded from these overheads. Edit time averages insert, replace and delete. Read time is how long one read takes.</sub>

<!-- END GENERATED:benchmark:summary -->

## Table of Contents

- [Map mode](#map-mode) · [Usage](#map-usage) · [Benchmarks](#map-benchmarks)
- [List mode](#list-mode) · [Usage](#list-usage) · [Benchmarks](#list-benchmarks)
- [Text mode](#text-mode) · [Usage](#text-usage) · [Benchmarks](#text-benchmarks)
- [Tuple mode](#tuple-mode) · [Usage](#tuple-usage) · [Benchmarks](#tuple-benchmarks)
- [Value mode](#value-mode) · [Usage](#value-usage) · [Benchmarks](#value-benchmarks)
- [Errors](#errors) · [Tests](#tests) · [Alternatives](#alternatives) · [License](#license)

Size and memory usage are measured in bytes (B), and throughput in (Hz).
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

<!-- BEGIN GENERATED:benchmark:lifecycle:map -->

#### Scale up (Hz)

| Method                          |      10⁰ |      10¹ |      10² |      10³ |      10⁴ |      10⁵ |
| :------------------------------ | -------: | -------: | -------: | -------: | -------: | -------: |
| addEventListener                |        — |        — |        — |        — |        — |        — |
| apply                           |        — |        — |  153 kHz |  155 kHz |  179 kHz |  197 kHz |
| apply.insert                    |        — |        — |  170 kHz |  170 kHz |  220 kHz |  230 kHz |
| apply.remove                    |        — |        — |  186 kHz |  192 kHz |  201 kHz |  231 kHz |
| apply.replace                   |        — |        — |  121 kHz |  121 kHz |  139 kHz |  153 kHz |
| attachments (after compaction)  |  892 kHz |  671 kHz |  189 kHz | 44.5 kHz | 4.25 kHz |   322 Hz |
| attachments (before compaction) |  630 kHz |  547 kHz |  160 kHz | 29.6 kHz | 2.02 kHz |   190 Hz |
| constructor                     | 22.9 kHz | 20.3 kHz | 7.72 kHz | 2.95 kHz |   268 Hz |  20.4 Hz |
| destroy                         |        — |        — |        — |        — |        — |        — |
| dispatchEvent                   |        — |        — |        — |        — |        — |        — |
| footage (after compaction)      |  662 kHz |  480 kHz |  131 kHz | 39.5 kHz | 4.03 kHz |   271 Hz |
| footage (before compaction)     |  365 kHz |  308 kHz | 96.6 kHz | 14.7 kHz | 1.47 kHz |   169 Hz |
| frame                           |  427 kHz |  644 kHz |  1.5 MHz | 1.13 MHz | 1.09 MHz | 1.01 MHz |
| frame.head                      |      N/A |      N/A |      N/A |      N/A |      N/A |      N/A |
| frame.middle                    |      N/A |      N/A |      N/A |      N/A |      N/A |      N/A |
| frame.random                    |      N/A |      N/A |      N/A |      N/A |      N/A |      N/A |
| frame.sameIndex                 |      N/A |      N/A |      N/A |      N/A |      N/A |      N/A |
| frame.tail                      |      N/A |      N/A |      N/A |      N/A |      N/A |      N/A |
| group                           |        — |        — |        — |        — |        — |        — |
| insert                          |   54 kHz |  161 kHz |  194 kHz |  239 kHz |  246 kHz |  321 kHz |
| insert.head                     |      N/A |      N/A |      N/A |      N/A |      N/A |      N/A |
| insert.middle                   |      N/A |      N/A |      N/A |      N/A |      N/A |      N/A |
| insert.random                   |      N/A |      N/A |      N/A |      N/A |      N/A |      N/A |
| insert.sameIndex                |      N/A |      N/A |      N/A |      N/A |      N/A |      N/A |
| insert.tail                     |      N/A |      N/A |      N/A |      N/A |      N/A |      N/A |
| length                          |        — |        — |        — |        — |        — |        — |
| merge                           |        — |        — |        — |        — |        — |        — |
| remove                          |        — |        — |  184 kHz |  177 kHz |  209 kHz |  245 kHz |
| remove.head                     |      N/A |      N/A |      N/A |      N/A |      N/A |      N/A |
| remove.middle                   |      N/A |      N/A |      N/A |      N/A |      N/A |      N/A |
| remove.random                   |      N/A |      N/A |      N/A |      N/A |      N/A |      N/A |
| remove.sameIndex                |      N/A |      N/A |      N/A |      N/A |      N/A |      N/A |
| remove.tail                     |      N/A |      N/A |      N/A |      N/A |      N/A |      N/A |
| removeEventListener             |        — |        — |        — |        — |        — |        — |
| replace                         |        — |        — |  149 kHz |  171 kHz |  201 kHz |  231 kHz |
| replace.head                    |      N/A |      N/A |      N/A |      N/A |      N/A |      N/A |
| replace.middle                  |      N/A |      N/A |      N/A |      N/A |      N/A |      N/A |
| replace.random                  |      N/A |      N/A |      N/A |      N/A |      N/A |      N/A |
| replace.sameIndex               |      N/A |      N/A |      N/A |      N/A |      N/A |      N/A |
| replace.tail                    |      N/A |      N/A |      N/A |      N/A |      N/A |      N/A |
| retire                          |        — |        — |        — |        — |        — |        — |
| sequence                        |  138 kHz |  111 kHz |   23 kHz |  3.4 kHz |   356 Hz |  29.3 Hz |

#### Scale down (Hz)

| Method                          |      10⁴ |      10³ |      10² |      10¹ |      10⁰ |
| :------------------------------ | -------: | -------: | -------: | -------: | -------: |
| addEventListener                |        — |        — |        — |        — |        — |
| apply                           |  189 kHz |  206 kHz |  221 kHz |  258 kHz |  206 kHz |
| apply.insert                    |  220 kHz |  236 kHz |  243 kHz |  283 kHz |  229 kHz |
| apply.remove                    |  215 kHz |  241 kHz |  262 kHz |  302 kHz |  227 kHz |
| apply.replace                   |  150 kHz |  163 kHz |  177 kHz |  210 kHz |  173 kHz |
| attachments (after compaction)  | 3.35 kHz | 44.6 kHz |  185 kHz |  530 kHz |  733 kHz |
| attachments (before compaction) |   989 Hz | 11.4 kHz |  100 kHz |  383 kHz |  538 kHz |
| constructor                     |   235 Hz |  3.1 kHz | 6.48 kHz | 16.8 kHz | 25.2 kHz |
| destroy                         |        — |        — |        — |        — |        — |
| dispatchEvent                   |        — |        — |        — |        — |        — |
| footage (after compaction)      | 3.08 kHz | 41.7 kHz |  122 kHz |  402 kHz |  578 kHz |
| footage (before compaction)     |   751 Hz | 8.57 kHz | 66.4 kHz |  241 kHz |  406 kHz |
| frame                           |  947 kHz | 1.24 MHz | 1.89 MHz | 3.64 MHz | 3.29 MHz |
| frame.head                      |      N/A |      N/A |      N/A |      N/A |      N/A |
| frame.middle                    |      N/A |      N/A |      N/A |      N/A |      N/A |
| frame.random                    |      N/A |      N/A |      N/A |      N/A |      N/A |
| frame.sameIndex                 |      N/A |      N/A |      N/A |      N/A |      N/A |
| frame.tail                      |      N/A |      N/A |      N/A |      N/A |      N/A |
| group                           |        — |        — |        — |        — |        — |
| insert                          |  246 kHz |  265 kHz |  291 kHz |  325 kHz |  208 kHz |
| insert.head                     |      N/A |      N/A |      N/A |      N/A |      N/A |
| insert.middle                   |      N/A |      N/A |      N/A |      N/A |      N/A |
| insert.random                   |      N/A |      N/A |      N/A |      N/A |      N/A |
| insert.sameIndex                |      N/A |      N/A |      N/A |      N/A |      N/A |
| insert.tail                     |      N/A |      N/A |      N/A |      N/A |      N/A |
| length                          |        — |        — |        — |        — |        — |
| merge                           |        — |        — |        — |        — |        — |
| remove                          |  251 kHz |  286 kHz |  313 kHz |  381 kHz |  284 kHz |
| remove.head                     |      N/A |      N/A |      N/A |      N/A |      N/A |
| remove.middle                   |      N/A |      N/A |      N/A |      N/A |      N/A |
| remove.random                   |      N/A |      N/A |      N/A |      N/A |      N/A |
| remove.sameIndex                |      N/A |      N/A |      N/A |      N/A |      N/A |
| remove.tail                     |      N/A |      N/A |      N/A |      N/A |      N/A |
| removeEventListener             |        — |        — |        — |        — |        — |
| replace                         |  208 kHz |  236 kHz |  264 kHz |  325 kHz |  233 kHz |
| replace.head                    |      N/A |      N/A |      N/A |      N/A |      N/A |
| replace.middle                  |      N/A |      N/A |      N/A |      N/A |      N/A |
| replace.random                  |      N/A |      N/A |      N/A |      N/A |      N/A |
| replace.sameIndex               |      N/A |      N/A |      N/A |      N/A |      N/A |
| replace.tail                    |      N/A |      N/A |      N/A |      N/A |      N/A |
| retire                          |        — |        — |        — |        — |        — |
| sequence                        |    20 Hz |   281 Hz |  2.6 kHz | 13.4 kHz | 27.1 kHz |

28 December 2026, 16:24 UTC · Local run · $`npm run bench:map:lifecycle`
<br>
<sub>Mean Hz across 5 runs. Checkpoints count causal entries after compaction. Application validation, optional attachments and batching disabled. N/A: unsupported operation or checkpoint. —: not measured.</sub>

[Full lifecycle results](benchmark/.results/map-lifecycle.md).

<!-- END GENERATED:benchmark:lifecycle:map -->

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

<!-- BEGIN GENERATED:benchmark:lifecycle:list -->

#### Scale up (Hz)

| Method                          |      10⁰ |      10¹ |      10² |      10³ |      10⁴ |      10⁵ |
| :------------------------------ | -------: | -------: | -------: | -------: | -------: | -------: |
| addEventListener                |        — |        — |        — |        — |        — |        — |
| apply                           |        — |  150 kHz |  201 kHz |  189 kHz |  193 kHz |  150 kHz |
| apply.insert                    |        — |  189 kHz |  262 kHz |  249 kHz |  243 kHz |  184 kHz |
| apply.remove                    |        — |  209 kHz |  250 kHz |  223 kHz |  223 kHz |  172 kHz |
| apply.replace                   |        — |  114 kHz |  141 kHz |  136 kHz |  145 kHz |  115 kHz |
| attachments (after compaction)  | 1.15 MHz | 1.27 MHz | 1.08 MHz |  862 kHz |  365 kHz |  214 kHz |
| attachments (before compaction) |  826 kHz |  856 kHz |  681 kHz |  432 kHz |  319 kHz |  160 kHz |
| constructor                     | 32.6 kHz | 22.3 kHz | 12.6 kHz | 3.91 kHz |   536 Hz |  44.2 Hz |
| destroy                         |        — |        — |        — |        — |        — |        — |
| dispatchEvent                   |        — |        — |        — |        — |        — |        — |
| footage (after compaction)      |  527 kHz |  380 kHz |  170 kHz | 33.1 kHz |  3.5 kHz |   313 Hz |
| footage (before compaction)     |  276 kHz |  243 kHz | 90.8 kHz |   11 kHz | 1.02 kHz |  72.7 Hz |
| frame                           | 1.82 MHz |  1.4 MHz | 1.55 MHz | 1.22 MHz | 1.39 MHz | 1.09 MHz |
| frame.head                      |  587 kHz |  591 kHz |  770 kHz |  744 kHz | 1.28 MHz |  1.3 MHz |
| frame.middle                    | 4.08 MHz | 1.53 MHz | 1.62 MHz | 1.38 MHz | 1.58 MHz | 1.29 MHz |
| frame.random                    | 4.11 MHz | 2.49 MHz | 1.84 MHz | 1.01 MHz |  687 kHz |  441 kHz |
| frame.sameIndex                 | 4.47 MHz | 2.66 MHz | 2.33 MHz | 1.77 MHz | 2.16 MHz | 1.76 MHz |
| frame.tail                      | 4.53 MHz |  2.9 MHz | 3.24 MHz |  2.8 MHz |  4.2 MHz | 5.09 MHz |
| group                           |        — |        — |        — |        — |        — |        — |
| insert                          |  111 kHz |  246 kHz |  275 kHz |  331 kHz |  360 kHz |  308 kHz |
| insert.head                     |  111 kHz |  182 kHz |  250 kHz |  301 kHz |  356 kHz |  312 kHz |
| insert.middle                   |        — |  243 kHz |  341 kHz |  359 kHz |  373 kHz |  328 kHz |
| insert.random                   |        — |  271 kHz |  294 kHz |  308 kHz |  279 kHz |  220 kHz |
| insert.sameIndex                |        — |  282 kHz |  305 kHz |  355 kHz |  407 kHz |  320 kHz |
| insert.tail                     |        — |  384 kHz |  264 kHz |  383 kHz |  451 kHz |  437 kHz |
| length                          |        — |        — |        — |        — |        — |        — |
| merge                           |        — |        — |        — |        — |        — |        — |
| remove                          |        — |  185 kHz |  207 kHz |  189 kHz |  248 kHz |  228 kHz |
| remove.head                     |        — |  185 kHz |  222 kHz |  204 kHz |  253 kHz |  258 kHz |
| remove.middle                   |        — |        — |  222 kHz |  207 kHz |  268 kHz |  246 kHz |
| remove.random                   |        — |        — |  225 kHz |  194 kHz |  217 kHz |  176 kHz |
| remove.sameIndex                |        — |        — |  190 kHz |  193 kHz |  274 kHz |  256 kHz |
| remove.tail                     |        — |        — |  223 kHz |  161 kHz |  239 kHz |  231 kHz |
| removeEventListener             |        — |        — |        — |        — |        — |        — |
| replace                         |        — |  132 kHz |  150 kHz |  159 kHz |  200 kHz |  171 kHz |
| replace.head                    |        — | 96.8 kHz |  144 kHz |  127 kHz |  191 kHz |  154 kHz |
| replace.middle                  |        — |  133 kHz |  167 kHz |  157 kHz |  198 kHz |  167 kHz |
| replace.random                  |        — |  151 kHz |  152 kHz |  159 kHz |  173 kHz |  142 kHz |
| replace.sameIndex               |        — |  144 kHz |  158 kHz |  184 kHz |  226 kHz |  204 kHz |
| replace.tail                    |        — |  177 kHz |  180 kHz |  195 kHz |  235 kHz |  209 kHz |
| retire                          |        — |        — |        — |        — |        — |        — |
| sequence                        |  203 kHz | 65.4 kHz |   20 kHz | 2.75 kHz |   231 Hz |    12 Hz |

#### Scale down (Hz)

| Method                          |      10⁴ |      10³ |      10² |      10¹ |      10⁰ |
| :------------------------------ | -------: | -------: | -------: | -------: | -------: |
| addEventListener                |        — |        — |        — |        — |        — |
| apply                           |  140 kHz |  196 kHz |  255 kHz |  286 kHz |  298 kHz |
| apply.insert                    |  174 kHz |  250 kHz |  338 kHz |  399 kHz |  415 kHz |
| apply.remove                    |  160 kHz |  224 kHz |  294 kHz |  330 kHz |  329 kHz |
| apply.replace                   |  107 kHz |  146 kHz |  185 kHz |  204 kHz |  217 kHz |
| attachments (after compaction)  |  299 kHz |  783 kHz | 1.27 MHz |  1.2 MHz | 1.37 MHz |
| attachments (before compaction) |  208 kHz |  408 kHz |  465 kHz |  491 kHz |  919 kHz |
| constructor                     |   306 Hz | 4.11 kHz | 12.2 kHz | 15.3 kHz | 34.8 kHz |
| destroy                         |        — |        — |        — |        — |        — |
| dispatchEvent                   |        — |        — |        — |        — |        — |
| footage (after compaction)      |  2.8 kHz | 45.3 kHz |  245 kHz |  408 kHz |  596 kHz |
| footage (before compaction)     |   214 Hz | 3.95 kHz | 53.8 kHz |  116 kHz |  382 kHz |
| frame                           |  716 kHz | 1.13 MHz | 1.78 MHz | 3.07 MHz | 4.42 MHz |
| frame.head                      | 1.01 MHz | 1.43 MHz | 1.75 MHz | 2.36 MHz | 2.57 MHz |
| frame.middle                    |  674 kHz | 1.07 MHz | 1.59 MHz | 2.54 MHz | 3.82 MHz |
| frame.random                    |  427 kHz |  738 kHz | 1.55 MHz | 3.16 MHz | 5.83 MHz |
| frame.sameIndex                 |  643 kHz | 1.02 MHz | 1.72 MHz | 3.53 MHz | 6.27 MHz |
| frame.tail                      | 1.71 MHz | 2.27 MHz | 2.73 MHz | 4.89 MHz | 7.18 MHz |
| group                           |        — |        — |        — |        — |        — |
| insert                          |  175 kHz |  262 kHz |  359 kHz |  438 kHz |  415 kHz |
| insert.head                     |        — |        — |        — |        — |        — |
| insert.middle                   |        — |        — |        — |        — |        — |
| insert.random                   |  175 kHz |  262 kHz |  359 kHz |  438 kHz |  415 kHz |
| insert.sameIndex                |        — |        — |        — |        — |        — |
| insert.tail                     |        — |        — |        — |        — |        — |
| length                          |        — |        — |        — |        — |        — |
| merge                           |        — |        — |        — |        — |        — |
| remove                          |  196 kHz |  271 kHz |  345 kHz |  426 kHz |  333 kHz |
| remove.head                     |  203 kHz |  273 kHz |  317 kHz |  406 kHz |  366 kHz |
| remove.middle                   |        — |        — |        — |        — |        — |
| remove.random                   |  174 kHz |  252 kHz |  349 kHz |  447 kHz |  445 kHz |
| remove.sameIndex                |        — |        — |        — |        — |        — |
| remove.tail                     |  215 kHz |  290 kHz |  376 kHz |  427 kHz |  330 kHz |
| removeEventListener             |        — |        — |        — |        — |        — |
| replace                         |  126 kHz |  176 kHz |  242 kHz |  276 kHz |  280 kHz |
| replace.head                    |        — |        — |        — |        — |        — |
| replace.middle                  |        — |        — |        — |        — |        — |
| replace.random                  |  126 kHz |  176 kHz |  242 kHz |  276 kHz |  280 kHz |
| replace.sameIndex               |        — |        — |        — |        — |        — |
| replace.tail                    |        — |        — |        — |        — |        — |
| retire                          |        — |        — |        — |        — |        — |
| sequence                        |  7.97 Hz |   221 Hz | 3.85 kHz | 31.1 kHz |  158 kHz |

28 December 2026, 16:20 UTC · Local run · $`npm run bench:list:lifecycle`
<br>
<sub>Mean Hz across 5 runs. Checkpoints count causal entries after compaction. Application validation, optional attachments and batching disabled. N/A: unsupported operation or checkpoint. —: not measured.</sub>

[Full lifecycle results](benchmark/.results/list-lifecycle.md).

<!-- END GENERATED:benchmark:lifecycle:list -->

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

<!-- BEGIN GENERATED:benchmark:lifecycle:text -->

#### Scale up (Hz)

| Method                          |      10⁰ |      10¹ |      10² |      10³ |      10⁴ |      10⁵ |
| :------------------------------ | -------: | -------: | -------: | -------: | -------: | -------: |
| addEventListener                |        — |        — |        — |        — |        — |        — |
| apply                           |        — |  156 kHz |  142 kHz |  127 kHz |  147 kHz |  126 kHz |
| apply.insert                    |        — |  182 kHz |  177 kHz |  169 kHz |  185 kHz |  156 kHz |
| apply.remove                    |        — |  195 kHz |  189 kHz |  149 kHz |  170 kHz |  146 kHz |
| apply.replace                   |        — |  119 kHz |  111 kHz | 91.4 kHz |  110 kHz | 96.1 kHz |
| attachments (after compaction)  | 1.29 MHz | 1.17 MHz |  695 kHz |  481 kHz |  377 kHz |  136 kHz |
| attachments (before compaction) |  820 kHz |  691 kHz |  533 kHz |  355 kHz |  251 kHz |  153 kHz |
| constructor                     | 30.9 kHz | 21.4 kHz | 9.31 kHz | 2.74 kHz |   465 Hz |  34.4 Hz |
| destroy                         |        — |        — |        — |        — |        — |        — |
| dispatchEvent                   |        — |        — |        — |        — |        — |        — |
| footage (after compaction)      |  559 kHz |  356 kHz | 88.4 kHz | 15.5 kHz | 2.24 kHz |   159 Hz |
| footage (before compaction)     |  346 kHz |  207 kHz | 77.5 kHz | 9.06 kHz |   871 Hz |    93 Hz |
| frame                           | 1.55 MHz | 1.48 MHz | 1.16 MHz |  873 kHz | 1.09 MHz |  972 kHz |
| frame.head                      |  495 kHz |  633 kHz |  512 kHz |  435 kHz |  844 kHz |  901 kHz |
| frame.middle                    | 3.35 MHz | 1.62 MHz | 1.28 MHz | 1.02 MHz | 1.24 MHz | 1.15 MHz |
| frame.random                    | 3.65 MHz | 2.33 MHz | 1.73 MHz |  850 kHz |  605 kHz |  434 kHz |
| frame.sameIndex                 | 3.72 MHz | 2.88 MHz | 2.12 MHz |  1.4 MHz | 1.61 MHz | 1.59 MHz |
| frame.tail                      | 3.33 MHz | 3.33 MHz | 2.71 MHz |  2.2 MHz | 3.57 MHz | 4.75 MHz |
| group                           |        — |        — |        — |        — |        — |        — |
| insert                          |  112 kHz |  228 kHz |  215 kHz |  220 kHz |  261 kHz |  241 kHz |
| insert.head                     |  112 kHz |  176 kHz |  189 kHz |  209 kHz |  266 kHz |  246 kHz |
| insert.middle                   |        — |  255 kHz |  234 kHz |  224 kHz |  269 kHz |  245 kHz |
| insert.random                   |        — |  265 kHz |  243 kHz |  203 kHz |  216 kHz |  182 kHz |
| insert.sameIndex                |        — |  265 kHz |  230 kHz |  233 kHz |  280 kHz |  255 kHz |
| insert.tail                     |        — |  290 kHz |  229 kHz |  269 kHz |  318 kHz |  315 kHz |
| length                          |        — |        — |        — |        — |        — |        — |
| merge                           |        — |        — |        — |        — |        — |        — |
| remove                          |        — |  167 kHz |  149 kHz |  132 kHz |  193 kHz |  199 kHz |
| remove.head                     |        — |  167 kHz |  184 kHz |  129 kHz |  197 kHz |  219 kHz |
| remove.middle                   |        — |        — |  182 kHz |  147 kHz |  206 kHz |  211 kHz |
| remove.random                   |        — |        — |  197 kHz |  137 kHz |  167 kHz |  162 kHz |
| remove.sameIndex                |        — |        — |  127 kHz |  138 kHz |  210 kHz |  219 kHz |
| remove.tail                     |        — |        — |  183 kHz |  123 kHz |  194 kHz |  201 kHz |
| removeEventListener             |        — |        — |        — |        — |        — |        — |
| replace                         |        — |  111 kHz |  119 kHz |  115 kHz |  145 kHz |  140 kHz |
| replace.head                    |        — | 77.2 kHz | 81.6 kHz | 98.5 kHz |  138 kHz |  117 kHz |
| replace.middle                  |        — |  126 kHz |  128 kHz |  110 kHz |  137 kHz |  143 kHz |
| replace.random                  |        — |  123 kHz |  135 kHz |  115 kHz |  123 kHz |  120 kHz |
| replace.sameIndex               |        — |  122 kHz |  145 kHz |  122 kHz |  178 kHz |  164 kHz |
| replace.tail                    |        — |  149 kHz |  147 kHz |  139 kHz |  181 kHz |  177 kHz |
| retire                          |        — |        — |        — |        — |        — |        — |
| sequence                        |  189 kHz | 55.1 kHz | 19.1 kHz | 2.16 kHz |   218 Hz |  14.1 Hz |

#### Scale down (Hz)

| Method                          |      10⁴ |      10³ |      10² |      10¹ |      10⁰ |
| :------------------------------ | -------: | -------: | -------: | -------: | -------: |
| addEventListener                |        — |        — |        — |        — |        — |
| apply                           |  113 kHz |  154 kHz |  204 kHz |  202 kHz |  173 kHz |
| apply.insert                    |  141 kHz |  200 kHz |  277 kHz |  276 kHz |  239 kHz |
| apply.remove                    |  129 kHz |  175 kHz |  232 kHz |  224 kHz |  188 kHz |
| apply.replace                   | 85.9 kHz |  114 kHz |  147 kHz |  149 kHz |  130 kHz |
| attachments (after compaction)  |  244 kHz |  650 kHz |  872 kHz |  872 kHz | 1.13 MHz |
| attachments (before compaction) |  224 kHz |  434 kHz |  463 kHz |  432 kHz |  614 kHz |
| constructor                     |   266 Hz | 3.68 kHz | 9.93 kHz | 11.1 kHz | 22.7 kHz |
| destroy                         |        — |        — |        — |        — |        — |
| dispatchEvent                   |        — |        — |        — |        — |        — |
| footage (after compaction)      | 1.67 kHz | 24.2 kHz |  112 kHz |  286 kHz |  489 kHz |
| footage (before compaction)     |   218 Hz | 3.86 kHz |   49 kHz |  108 kHz |  273 kHz |
| frame                           |  629 kHz |  976 kHz | 1.62 MHz | 2.07 MHz | 2.54 MHz |
| frame.head                      |  790 kHz | 1.09 MHz | 1.38 MHz | 1.29 MHz | 1.33 MHz |
| frame.middle                    |  538 kHz |  899 kHz | 1.37 MHz | 1.75 MHz | 2.09 MHz |
| frame.random                    |  389 kHz |  630 kHz | 1.43 MHz |  2.6 MHz | 4.15 MHz |
| frame.sameIndex                 |  573 kHz |  921 kHz | 1.68 MHz | 2.61 MHz | 4.34 MHz |
| frame.tail                      | 2.03 MHz |  2.5 MHz | 3.19 MHz |    4 MHz | 5.39 MHz |
| group                           |        — |        — |        — |        — |        — |
| insert                          |  139 kHz |  199 kHz |  273 kHz |  266 kHz |  235 kHz |
| insert.head                     |        — |        — |        — |        — |        — |
| insert.middle                   |        — |        — |        — |        — |        — |
| insert.random                   |  139 kHz |  199 kHz |  273 kHz |  266 kHz |  235 kHz |
| insert.sameIndex                |        — |        — |        — |        — |        — |
| insert.tail                     |        — |        — |        — |        — |        — |
| length                          |        — |        — |        — |        — |        — |
| merge                           |        — |        — |        — |        — |        — |
| remove                          |  159 kHz |  217 kHz |  280 kHz |  274 kHz |  226 kHz |
| remove.head                     |  160 kHz |  213 kHz |  258 kHz |  252 kHz |  203 kHz |
| remove.middle                   |        — |        — |        — |        — |        — |
| remove.random                   |  144 kHz |  202 kHz |  281 kHz |  286 kHz |  262 kHz |
| remove.sameIndex                |        — |        — |        — |        — |        — |
| remove.tail                     |  177 kHz |  239 kHz |  305 kHz |  291 kHz |  225 kHz |
| removeEventListener             |        — |        — |        — |        — |        — |
| replace                         |  102 kHz |  139 kHz |  185 kHz |  172 kHz |  155 kHz |
| replace.head                    |        — |        — |        — |        — |        — |
| replace.middle                  |        — |        — |        — |        — |        — |
| replace.random                  |  102 kHz |  139 kHz |  185 kHz |  172 kHz |  155 kHz |
| replace.sameIndex               |        — |        — |        — |        — |        — |
| replace.tail                    |        — |        — |        — |        — |        — |
| retire                          |        — |        — |        — |        — |        — |
| sequence                        |   6.9 Hz |   237 Hz | 2.76 kHz | 24.5 kHz |  140 kHz |

28 December 2026, 16:32 UTC · Local run · $`npm run bench:text:lifecycle`
<br>
<sub>Mean Hz across 5 runs. Checkpoints count causal entries after compaction. Application validation, optional attachments and batching disabled. N/A: unsupported operation or checkpoint. —: not measured.</sub>

[Full lifecycle results](benchmark/.results/text-lifecycle.md).

<!-- END GENERATED:benchmark:lifecycle:text -->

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

<!-- BEGIN GENERATED:benchmark:lifecycle:tuple -->

#### Scale up (Hz)

| Method                          |      10⁰ |      10¹ |      10² |      10³ |      10⁴ |      10⁵ |
| :------------------------------ | -------: | -------: | -------: | -------: | -------: | -------: |
| addEventListener                |        — |        — |        — |        — |        — |        — |
| apply                           |        — |        — |  176 kHz |  143 kHz | 96.3 kHz | 26.7 kHz |
| apply.insert                    |        — |        — |  176 kHz |  229 kHz |  239 kHz |  291 kHz |
| apply.remove                    |        — |        — |        — |  102 kHz |  101 kHz |   17 kHz |
| apply.replace                   |        — |        — |        — |  109 kHz | 66.1 kHz | 20.4 kHz |
| attachments (after compaction)  |      N/A |      N/A |      N/A |      N/A |      N/A |      N/A |
| attachments (before compaction) |      N/A |      N/A |      N/A |      N/A |      N/A |      N/A |
| constructor                     | 23.8 kHz | 19.6 kHz |   11 kHz | 3.99 kHz |   575 Hz |  51.4 Hz |
| destroy                         |        — |        — |        — |        — |        — |        — |
| dispatchEvent                   |        — |        — |        — |        — |        — |        — |
| footage (after compaction)      |  240 kHz |  191 kHz | 96.1 kHz |  162 kHz |  127 kHz | 60.7 kHz |
| footage (before compaction)     |  146 kHz |  154 kHz | 68.2 kHz | 74.7 kHz | 68.6 kHz |   70 kHz |
| frame                           |  665 kHz |  852 kHz |  528 kHz |  676 kHz |  542 kHz |  467 kHz |
| frame.head                      |  259 kHz |  353 kHz |  308 kHz |  248 kHz |  174 kHz |  159 kHz |
| frame.middle                    |  808 kHz | 1.08 MHz |  863 kHz |  961 kHz |  927 kHz |  638 kHz |
| frame.random                    | 1.26 MHz |  1.3 MHz | 1.21 MHz | 1.19 MHz | 1.22 MHz | 1.27 MHz |
| frame.sameIndex                 | 1.41 MHz | 1.57 MHz |  949 kHz |  1.4 MHz |  1.5 MHz | 1.51 MHz |
| frame.tail                      | 1.39 MHz | 1.57 MHz |  960 kHz | 1.41 MHz |  1.5 MHz | 1.71 MHz |
| group                           |        — |        — |        — |        — |        — |        — |
| insert                          | 84.2 kHz |  213 kHz |  227 kHz |  280 kHz |  331 kHz |  487 kHz |
| insert.head                     | 84.2 kHz |  121 kHz |  182 kHz |  248 kHz |  292 kHz |  354 kHz |
| insert.middle                   |        — |  215 kHz |  305 kHz |  338 kHz |  381 kHz |  573 kHz |
| insert.random                   |        — |  259 kHz |  224 kHz |  281 kHz |  331 kHz |  487 kHz |
| insert.sameIndex                |        — |  276 kHz |  337 kHz |  320 kHz |  399 kHz |  581 kHz |
| insert.tail                     |        — |  244 kHz |  300 kHz |  371 kHz |  464 kHz |  598 kHz |
| length                          |        — |        — |        — |        — |        — |        — |
| merge                           |        — |        — |        — |        — |        — |        — |
| remove                          |        — |        — |  104 kHz |  116 kHz | 60.8 kHz |  119 kHz |
| remove.head                     |        — |        — |  104 kHz |        — |        — |        — |
| remove.middle                   |        — |        — |        — |  116 kHz |        — |        — |
| remove.random                   |        — |        — |        — |        — | 60.8 kHz |        — |
| remove.sameIndex                |        — |        — |        — |        — |        — |  119 kHz |
| remove.tail                     |        — |        — |        — |        — |        — |        — |
| removeEventListener             |        — |        — |        — |        — |        — |        — |
| replace                         |        — |        — | 78.4 kHz | 76.1 kHz |   46 kHz | 11.2 kHz |
| replace.head                    |        — |        — | 49.8 kHz |   52 kHz | 21.8 kHz |  4.6 kHz |
| replace.middle                  |        — |        — | 90.6 kHz | 84.5 kHz | 60.6 kHz |   18 kHz |
| replace.random                  |        — |        — |        — |  112 kHz | 66.1 kHz |   16 kHz |
| replace.sameIndex               |        — |        — |  107 kHz | 88.8 kHz | 70.9 kHz | 21.5 kHz |
| replace.tail                    |        — |        — |  107 kHz | 89.1 kHz | 71.2 kHz | 22.6 kHz |
| retire                          |        — |        — |        — |        — |        — |        — |
| sequence                        |  125 kHz | 78.1 kHz | 20.8 kHz | 4.39 kHz |   534 Hz |  61.2 Hz |

#### Scale down (Hz)

| Method                          |      10⁴ |      10³ |      10² |      10¹ |      10⁰ |
| :------------------------------ | -------: | -------: | -------: | -------: | -------: |
| addEventListener                |        — |        — |        — |        — |        — |
| apply                           | 2.03 kHz | 17.5 kHz |  124 kHz |  266 kHz |  307 kHz |
| apply.insert                    |  199 kHz |  298 kHz |  328 kHz |  397 kHz |  404 kHz |
| apply.remove                    | 1.42 kHz | 11.3 kHz |  109 kHz |  219 kHz |  251 kHz |
| apply.replace                   | 1.03 kHz |   16 kHz | 89.8 kHz |  169 kHz |        — |
| attachments (after compaction)  |      N/A |      N/A |      N/A |      N/A |      N/A |
| attachments (before compaction) |      N/A |      N/A |      N/A |      N/A |      N/A |
| constructor                     |   616 Hz | 5.01 kHz | 14.9 kHz | 18.5 kHz | 21.2 kHz |
| destroy                         |        — |        — |        — |        — |        — |
| dispatchEvent                   |        — |        — |        — |        — |        — |
| footage (after compaction)      |  113 kHz |  194 kHz |  189 kHz |  229 kHz |  260 kHz |
| footage (before compaction)     | 80.6 kHz | 84.8 kHz |  109 kHz |  141 kHz |  182 kHz |
| frame                           |  627 kHz |  944 kHz | 1.36 MHz | 1.39 MHz | 1.56 MHz |
| frame.head                      |  242 kHz |  393 kHz |  653 kHz |  617 kHz |  748 kHz |
| frame.middle                    |  696 kHz |  1.1 MHz | 1.43 MHz | 1.87 MHz |  1.8 MHz |
| frame.random                    | 1.08 MHz |  1.6 MHz |  1.9 MHz | 2.45 MHz | 2.31 MHz |
| frame.sameIndex                 | 1.47 MHz | 1.95 MHz | 2.23 MHz | 2.74 MHz | 2.32 MHz |
| frame.tail                      | 1.56 MHz | 1.79 MHz | 2.28 MHz |  2.8 MHz | 2.43 MHz |
| group                           |        — |        — |        — |        — |        — |
| insert                          |  278 kHz |  466 kHz |  481 kHz |  446 kHz |  393 kHz |
| insert.head                     |        — |        — |        — |        — |        — |
| insert.middle                   |        — |        — |        — |        — |        — |
| insert.random                   |  278 kHz |  466 kHz |  481 kHz |  446 kHz |  393 kHz |
| insert.sameIndex                |        — |        — |        — |        — |        — |
| insert.tail                     |        — |        — |        — |        — |        — |
| length                          |        — |        — |        — |        — |        — |
| merge                           |        — |        — |        — |        — |        — |
| remove                          | 4.07 kHz | 54.5 kHz |  122 kHz |  176 kHz |  185 kHz |
| remove.head                     | 3.91 kHz | 85.5 kHz |  113 kHz |  163 kHz |  178 kHz |
| remove.middle                   |        — |        — |        — |        — |        — |
| remove.random                   | 3.94 kHz | 32.8 kHz |  118 kHz |  168 kHz |  204 kHz |
| remove.sameIndex                |        — |        — |        — |        — |        — |
| remove.tail                     | 4.56 kHz | 89.7 kHz |  139 kHz |  204 kHz |  185 kHz |
| removeEventListener             |        — |        — |        — |        — |        — |
| replace                         | 3.44 kHz | 49.2 kHz | 88.9 kHz |  112 kHz |  117 kHz |
| replace.head                    |        — |        — |        — |        — |        — |
| replace.middle                  |        — |        — |        — |        — |        — |
| replace.random                  | 3.44 kHz | 49.2 kHz | 88.9 kHz |  112 kHz |  117 kHz |
| replace.sameIndex               |        — |        — |        — |        — |        — |
| replace.tail                    |        — |        — |        — |        — |        — |
| retire                          |        — |        — |        — |        — |        — |
| sequence                        |  60.1 Hz |   761 Hz | 7.79 kHz | 35.6 kHz |   98 kHz |

28 December 2026, 16:32 UTC · Local run · $`npm run bench:tuple:lifecycle`
<br>
<sub>Mean Hz across 5 runs. Checkpoints count causal entries after compaction. Application validation, optional attachments and batching disabled. N/A: unsupported operation or checkpoint. —: not measured.</sub>

[Full lifecycle results](benchmark/.results/tuple-lifecycle.md).

<!-- END GENERATED:benchmark:lifecycle:tuple -->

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

<!-- BEGIN GENERATED:benchmark:lifecycle:value -->

#### Scale up (Hz)

| Method                          |      10⁰ | 10¹ | 10² | 10³ | 10⁴ | 10⁵ |
| :------------------------------ | -------: | --: | --: | --: | --: | --: |
| addEventListener                |        — | N/A | N/A | N/A | N/A | N/A |
| apply                           |        — | N/A | N/A | N/A | N/A | N/A |
| apply.insert                    |        — | N/A | N/A | N/A | N/A | N/A |
| apply.remove                    |        — | N/A | N/A | N/A | N/A | N/A |
| apply.replace                   |        — | N/A | N/A | N/A | N/A | N/A |
| attachments (after compaction)  |      N/A | N/A | N/A | N/A | N/A | N/A |
| attachments (before compaction) |      N/A | N/A | N/A | N/A | N/A | N/A |
| constructor                     | 22.4 kHz | N/A | N/A | N/A | N/A | N/A |
| destroy                         |        — | N/A | N/A | N/A | N/A | N/A |
| dispatchEvent                   |        — | N/A | N/A | N/A | N/A | N/A |
| footage (after compaction)      |  548 kHz | N/A | N/A | N/A | N/A | N/A |
| footage (before compaction)     |  488 kHz | N/A | N/A | N/A | N/A | N/A |
| frame                           |  291 kHz | N/A | N/A | N/A | N/A | N/A |
| frame.head                      |      N/A | N/A | N/A | N/A | N/A | N/A |
| frame.middle                    |      N/A | N/A | N/A | N/A | N/A | N/A |
| frame.random                    |      N/A | N/A | N/A | N/A | N/A | N/A |
| frame.sameIndex                 |      N/A | N/A | N/A | N/A | N/A | N/A |
| frame.tail                      |      N/A | N/A | N/A | N/A | N/A | N/A |
| group                           |        — | N/A | N/A | N/A | N/A | N/A |
| insert                          | 42.1 kHz | N/A | N/A | N/A | N/A | N/A |
| insert.head                     |      N/A | N/A | N/A | N/A | N/A | N/A |
| insert.middle                   |      N/A | N/A | N/A | N/A | N/A | N/A |
| insert.random                   |      N/A | N/A | N/A | N/A | N/A | N/A |
| insert.sameIndex                |      N/A | N/A | N/A | N/A | N/A | N/A |
| insert.tail                     |      N/A | N/A | N/A | N/A | N/A | N/A |
| length                          |        — | N/A | N/A | N/A | N/A | N/A |
| merge                           |        — | N/A | N/A | N/A | N/A | N/A |
| remove                          |        — | N/A | N/A | N/A | N/A | N/A |
| remove.head                     |      N/A | N/A | N/A | N/A | N/A | N/A |
| remove.middle                   |      N/A | N/A | N/A | N/A | N/A | N/A |
| remove.random                   |      N/A | N/A | N/A | N/A | N/A | N/A |
| remove.sameIndex                |      N/A | N/A | N/A | N/A | N/A | N/A |
| remove.tail                     |      N/A | N/A | N/A | N/A | N/A | N/A |
| removeEventListener             |        — | N/A | N/A | N/A | N/A | N/A |
| replace                         |        — | N/A | N/A | N/A | N/A | N/A |
| replace.head                    |      N/A | N/A | N/A | N/A | N/A | N/A |
| replace.middle                  |      N/A | N/A | N/A | N/A | N/A | N/A |
| replace.random                  |      N/A | N/A | N/A | N/A | N/A | N/A |
| replace.sameIndex               |      N/A | N/A | N/A | N/A | N/A | N/A |
| replace.tail                    |      N/A | N/A | N/A | N/A | N/A | N/A |
| retire                          |        — | N/A | N/A | N/A | N/A | N/A |
| sequence                        | 69.4 kHz | N/A | N/A | N/A | N/A | N/A |

#### Scale down (Hz)

| Method                          | 10⁴ | 10³ | 10² | 10¹ |      10⁰ |
| :------------------------------ | --: | --: | --: | --: | -------: |
| addEventListener                | N/A | N/A | N/A | N/A |        — |
| apply                           | N/A | N/A | N/A | N/A |        — |
| apply.insert                    | N/A | N/A | N/A | N/A |        — |
| apply.remove                    | N/A | N/A | N/A | N/A |        — |
| apply.replace                   | N/A | N/A | N/A | N/A |        — |
| attachments (after compaction)  | N/A | N/A | N/A | N/A |      N/A |
| attachments (before compaction) | N/A | N/A | N/A | N/A |      N/A |
| constructor                     | N/A | N/A | N/A | N/A | 30.3 kHz |
| destroy                         | N/A | N/A | N/A | N/A |        — |
| dispatchEvent                   | N/A | N/A | N/A | N/A |        — |
| footage (after compaction)      | N/A | N/A | N/A | N/A |  628 kHz |
| footage (before compaction)     | N/A | N/A | N/A | N/A |  659 kHz |
| frame                           | N/A | N/A | N/A | N/A |  447 kHz |
| frame.head                      | N/A | N/A | N/A | N/A |      N/A |
| frame.middle                    | N/A | N/A | N/A | N/A |      N/A |
| frame.random                    | N/A | N/A | N/A | N/A |      N/A |
| frame.sameIndex                 | N/A | N/A | N/A | N/A |      N/A |
| frame.tail                      | N/A | N/A | N/A | N/A |      N/A |
| group                           | N/A | N/A | N/A | N/A |        — |
| insert                          | N/A | N/A | N/A | N/A |        — |
| insert.head                     | N/A | N/A | N/A | N/A |      N/A |
| insert.middle                   | N/A | N/A | N/A | N/A |      N/A |
| insert.random                   | N/A | N/A | N/A | N/A |      N/A |
| insert.sameIndex                | N/A | N/A | N/A | N/A |      N/A |
| insert.tail                     | N/A | N/A | N/A | N/A |      N/A |
| length                          | N/A | N/A | N/A | N/A |        — |
| merge                           | N/A | N/A | N/A | N/A |        — |
| remove                          | N/A | N/A | N/A | N/A |        — |
| remove.head                     | N/A | N/A | N/A | N/A |      N/A |
| remove.middle                   | N/A | N/A | N/A | N/A |      N/A |
| remove.random                   | N/A | N/A | N/A | N/A |      N/A |
| remove.sameIndex                | N/A | N/A | N/A | N/A |      N/A |
| remove.tail                     | N/A | N/A | N/A | N/A |      N/A |
| removeEventListener             | N/A | N/A | N/A | N/A |        — |
| replace                         | N/A | N/A | N/A | N/A |        — |
| replace.head                    | N/A | N/A | N/A | N/A |      N/A |
| replace.middle                  | N/A | N/A | N/A | N/A |      N/A |
| replace.random                  | N/A | N/A | N/A | N/A |      N/A |
| replace.sameIndex               | N/A | N/A | N/A | N/A |      N/A |
| replace.tail                    | N/A | N/A | N/A | N/A |      N/A |
| retire                          | N/A | N/A | N/A | N/A |        — |
| sequence                        | N/A | N/A | N/A | N/A |  112 kHz |

28 December 2026, 16:32 UTC · Local run · $`npm run bench:value:lifecycle`
<br>
<sub>Mean Hz across 5 runs. Checkpoints count causal entries after compaction. Application validation, optional attachments and batching disabled. N/A: unsupported operation or checkpoint. —: not measured.</sub>

[Full lifecycle results](benchmark/.results/value-lifecycle.md).

<!-- END GENERATED:benchmark:lifecycle:value -->

## Errors

| Code                           | Meaning                                            |
| ------------------------------ | -------------------------------------------------- |
| `CALLER_ERROR`                 | A local argument or constructor option is invalid. |
| `UNKNOWN_ERROR`                | An unexpected error, retains the original error.    |
| `PROJECTION_DESTROYED`         | An operation requires a live Projection.           |
| `NATIVE_OPERATION_FAILED`      | The native runtime reported a failure.             |
| `FOOTAGE_VALIDATION_FAILED`    | A local application value was rejected.            |
| `ATTACHMENT_VALIDATION_FAILED` | A local attachment or map key was rejected.        |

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

## Alternatives

Check out these alternative CRDT libraries:

- [Automerge](https://github.com/automerge/automerge)
- [Yjs](https://github.com/yjs/yjs)
- [Diamond Types](https://github.com/josephg/diamond-types)
- [Loro](https://github.com/loro-dev/loro)

## License

Licensed under the Apache License, Version 2.0.

Copyright © 2026 Sovereignbase.
