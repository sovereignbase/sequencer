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

29 December 2026, 13:15 UTC · Local run · $`npm run bench:summary`
<br>
<sub>Averages across list, map, text, tuple, value and all runs. Memory overhead estimates the extra memory needed to use Sequencer. Storage overhead is the extra data saved with your content. Gossip overhead is the extra data sent per message. Your content is excluded from these overheads. Edit time averages insert, replace and delete. Read time measures one value. Apply time averages all sequential and concurrent cases, weighted by call count.</sub>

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
<br/><a href="#table-of-contents">↑ Back to contents</a>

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

<a id="map-benchmarks"></a><p align="right">
<a href="#table-of-contents">↑ Back to contents</a>
</p>

### Benchmarks

<!-- BEGIN GENERATED:benchmark:lifecycle:map -->

#### Scale up (Hz)

| Method                          |      10¹ |      10² |      10³ |      10⁴ |     10⁵ |
| :------------------------------ | -------: | -------: | -------: | -------: | ------: |
| apply.average                   |  171 kHz |  149 kHz |  145 kHz |  186 kHz | 195 kHz |
| apply.concurrent                |  178 kHz |  159 kHz |  166 kHz |  213 kHz | 225 kHz |
| apply.insert                    |  198 kHz |  174 kHz |  166 kHz |  227 kHz | 240 kHz |
| apply.insert.concurrent         |  210 kHz |  184 kHz |  207 kHz |  265 kHz | 275 kHz |
| apply.remove                    |  207 kHz |  157 kHz |  152 kHz |  190 kHz | 185 kHz |
| apply.remove.concurrent         |  210 kHz |  190 kHz |  177 kHz |  225 kHz | 247 kHz |
| apply.replace                   |  123 kHz |  110 kHz | 97.8 kHz |  122 kHz | 129 kHz |
| apply.replace.concurrent        |  149 kHz |  125 kHz |  133 kHz |  175 kHz | 178 kHz |
| attachments (after compaction)  |  779 kHz |  218 kHz | 44.6 kHz | 3.92 kHz |  266 Hz |
| attachments (before compaction) |  588 kHz |  166 kHz | 31.8 kHz | 2.35 kHz |  156 Hz |
| constructor                     | 17.1 kHz | 10.1 kHz | 2.31 kHz |   246 Hz | 20.6 Hz |
| footage (after compaction)      |  566 kHz |  176 kHz | 38.8 kHz | 3.78 kHz |  299 Hz |
| footage (before compaction)     |  349 kHz |  102 kHz | 16.7 kHz | 1.51 kHz |  148 Hz |
| frame                           |  720 kHz |  604 kHz |  384 kHz |  472 kHz | 517 kHz |
| insert                          |  156 kHz |  162 kHz |  164 kHz |  228 kHz | 230 kHz |
| merge                           | 64.9 kHz | 16.7 kHz | 1.78 kHz |   228 Hz | 15.1 Hz |
| remove                          |  186 kHz |  150 kHz |  132 kHz |  181 kHz | 186 kHz |
| replace                         |  145 kHz |  135 kHz |  134 kHz |  171 kHz | 172 kHz |
| sequence                        | 63.5 kHz | 13.2 kHz | 1.65 kHz |   129 Hz | 10.9 Hz |

#### Scale down (Hz)

| Method                          |      10⁴ |      10³ |      10² |      10¹ |      10⁰ |
| :------------------------------ | -------: | -------: | -------: | -------: | -------: |
| apply.average                   |  192 kHz |  202 kHz |  217 kHz |  255 kHz |  236 kHz |
| apply.concurrent                |  225 kHz |  233 kHz |  249 kHz |  284 kHz |  251 kHz |
| apply.insert                    |  221 kHz |  237 kHz |  242 kHz |  270 kHz |  279 kHz |
| apply.insert.concurrent         |  270 kHz |  281 kHz |  308 kHz |  335 kHz |  309 kHz |
| apply.remove                    |  180 kHz |  195 kHz |  222 kHz |  277 kHz |  271 kHz |
| apply.remove.concurrent         |  250 kHz |  254 kHz |  258 kHz |  325 kHz |  277 kHz |
| apply.replace                   |  128 kHz |  134 kHz |  150 kHz |  178 kHz |  166 kHz |
| apply.replace.concurrent        |  178 kHz |  186 kHz |  207 kHz |  224 kHz |  197 kHz |
| attachments (after compaction)  | 3.61 kHz | 54.5 kHz |  256 kHz |  638 kHz |  694 kHz |
| attachments (before compaction) |   705 Hz | 11.8 kHz | 96.4 kHz |  398 kHz |  506 kHz |
| constructor                     |   205 Hz | 3.11 kHz | 9.32 kHz |   19 kHz | 15.5 kHz |
| footage (after compaction)      | 3.34 kHz | 51.7 kHz |  192 kHz |  415 kHz |  498 kHz |
| footage (before compaction)     |   568 Hz | 8.41 kHz | 62.3 kHz |  220 kHz |  273 kHz |
| frame                           |  510 kHz |  594 kHz |  825 kHz | 1.15 MHz |  952 kHz |
| insert                          |  198 kHz |  202 kHz |  232 kHz |  266 kHz |  201 kHz |
| merge                           |   177 Hz | 1.96 kHz | 13.8 kHz | 61.5 kHz | 90.1 kHz |
| remove                          |  190 kHz |  202 kHz |  230 kHz |  271 kHz |  245 kHz |
| replace                         |  165 kHz |  177 kHz |  208 kHz |  254 kHz |  185 kHz |
| sequence                        |  4.62 Hz |  91.4 Hz |   882 Hz | 7.07 kHz |   14 kHz |

28 December 2026, 22:35 UTC · Local run · $`npm run bench:map:lifecycle`
<br>
<sub>Mean Hz across 5 runs. Checkpoints count causal entries after compaction. Application validation, optional attachments and batching disabled. Merge imports the compacted snapshot into an empty Projection.</sub>

[Full lifecycle results](benchmark/.results/map-lifecycle.md).

<!-- END GENERATED:benchmark:lifecycle:map -->

## List mode

An ordered list of application values. Indices shift with insertions and removals,
all ranges are half-open. <br/><a href="#table-of-contents">↑ Back to contents</a>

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

<a id="list-benchmarks"></a><p align="right">
<a href="#table-of-contents">↑ Back to contents</a>
</p>

### Benchmarks

<!-- BEGIN GENERATED:benchmark:lifecycle:list -->

#### Scale up (Hz)

| Method                          |      10¹ |      10² |      10³ |      10⁴ |      10⁵ |
| :------------------------------ | -------: | -------: | -------: | -------: | -------: |
| apply.average                   |  131 kHz | 81.6 kHz | 81.3 kHz | 58.9 kHz | 26.6 kHz |
| apply.concurrent                |  153 kHz | 85.5 kHz | 81.9 kHz | 62.3 kHz | 23.3 kHz |
| apply.insert                    |  123 kHz |  144 kHz |  144 kHz |  176 kHz |  124 kHz |
| apply.insert.concurrent         |  226 kHz | 99.6 kHz | 93.2 kHz | 90.7 kHz | 36.1 kHz |
| apply.remove                    |  188 kHz | 87.1 kHz |  125 kHz |  152 kHz |  110 kHz |
| apply.remove.concurrent         |  178 kHz |  103 kHz |  139 kHz |  193 kHz |  107 kHz |
| apply.replace                   | 87.2 kHz | 53.6 kHz | 72.2 kHz | 92.7 kHz | 70.1 kHz |
| apply.replace.concurrent        |  111 kHz | 70.4 kHz | 62.8 kHz | 42.2 kHz |   16 kHz |
| attachments (after compaction)  |  935 kHz |  679 kHz |  515 kHz |  284 kHz |  135 kHz |
| attachments (before compaction) |  535 kHz |  461 kHz |  284 kHz |  184 kHz | 96.6 kHz |
| constructor                     | 18.9 kHz |  8.4 kHz | 3.27 kHz |   418 Hz |  30.6 Hz |
| footage (after compaction)      |  300 kHz | 96.3 kHz | 15.7 kHz |  2.8 kHz |   253 Hz |
| footage (before compaction)     |  173 kHz | 57.9 kHz | 6.71 kHz |   651 Hz |  41.4 Hz |
| frame                           |  906 kHz |  420 kHz |  350 kHz |  661 kHz |  524 kHz |
| frame.head                      |  636 kHz |  418 kHz |  292 kHz |  702 kHz |  566 kHz |
| frame.middle                    |  887 kHz |  472 kHz |  363 kHz |  939 kHz |  873 kHz |
| frame.random                    | 1.07 MHz |  386 kHz |  286 kHz |  333 kHz |  225 kHz |
| frame.sameIndex                 | 1.09 MHz |  425 kHz |  472 kHz |  989 kHz |  877 kHz |
| frame.tail                      | 1.31 MHz |  497 kHz |  448 kHz | 1.01 MHz | 1.13 MHz |
| insert                          |  195 kHz |  108 kHz |  165 kHz |  206 kHz |  160 kHz |
| insert.head                     |  140 kHz |  108 kHz |  162 kHz |  226 kHz |  161 kHz |
| insert.middle                   |  279 kHz |  107 kHz |  150 kHz |  235 kHz |  148 kHz |
| insert.random                   |  222 kHz |  122 kHz |  145 kHz |  147 kHz |  127 kHz |
| insert.sameIndex                |  280 kHz |  118 kHz |  192 kHz |  224 kHz |  162 kHz |
| insert.tail                     |  267 kHz |  117 kHz |  194 kHz |  304 kHz |  235 kHz |
| merge                           | 44.2 kHz | 8.28 kHz | 1.08 kHz |   151 Hz |    12 Hz |
| remove                          |  131 kHz | 83.6 kHz |  118 kHz |  176 kHz |  118 kHz |
| remove.head                     |  130 kHz |  104 kHz | 99.9 kHz |  171 kHz | 99.6 kHz |
| remove.middle                   |  138 kHz | 67.8 kHz |  136 kHz |  198 kHz |  156 kHz |
| remove.random                   |  161 kHz | 93.4 kHz |  125 kHz |  160 kHz |  111 kHz |
| remove.sameIndex                |  195 kHz | 91.2 kHz |  146 kHz |  210 kHz |  155 kHz |
| remove.tail                     |  166 kHz | 78.7 kHz |  134 kHz |  163 kHz |  115 kHz |
| replace                         | 95.5 kHz | 62.9 kHz | 88.6 kHz |  121 kHz | 76.3 kHz |
| replace.head                    | 87.3 kHz | 69.7 kHz | 82.7 kHz |  114 kHz | 58.7 kHz |
| replace.middle                  |  124 kHz | 57.2 kHz | 89.6 kHz |  146 kHz | 88.4 kHz |
| replace.random                  |  109 kHz | 65.9 kHz | 88.4 kHz | 98.6 kHz | 71.6 kHz |
| replace.sameIndex               |  120 kHz | 71.2 kHz | 97.4 kHz |  139 kHz | 99.9 kHz |
| replace.tail                    |  125 kHz | 62.9 kHz | 96.4 kHz |  157 kHz |  111 kHz |
| sequence                        | 45.6 kHz | 11.6 kHz | 1.45 kHz |   149 Hz |  8.36 Hz |

#### Scale down (Hz)

| Method                          |      10⁴ |      10³ |      10² |      10¹ |      10⁰ |
| :------------------------------ | -------: | -------: | -------: | -------: | -------: |
| apply.average                   | 38.1 kHz | 46.1 kHz | 40.7 kHz |  155 kHz |  204 kHz |
| apply.concurrent                |   37 kHz | 49.7 kHz |   24 kHz |  151 kHz |  233 kHz |
| apply.insert                    | 83.3 kHz |  114 kHz |  175 kHz |  211 kHz |  237 kHz |
| apply.insert.concurrent         | 65.4 kHz | 73.5 kHz | 14.6 kHz |  158 kHz |  303 kHz |
| apply.remove                    |   79 kHz |  115 kHz |  154 kHz |  214 kHz |  233 kHz |
| apply.remove.concurrent         | 78.6 kHz |  146 kHz |  213 kHz |  241 kHz |  271 kHz |
| apply.replace                   | 50.2 kHz | 73.3 kHz |   99 kHz |  122 kHz |  131 kHz |
| apply.replace.concurrent        | 24.2 kHz | 33.3 kHz | 19.5 kHz |  113 kHz |  172 kHz |
| attachments (after compaction)  |  193 kHz |  263 kHz |  554 kHz |  760 kHz |  666 kHz |
| attachments (before compaction) |  114 kHz |  237 kHz |  348 kHz |  420 kHz |  451 kHz |
| constructor                     |   104 Hz | 1.21 kHz | 7.29 kHz | 13.7 kHz | 17.6 kHz |
| footage (after compaction)      | 2.42 kHz | 20.2 kHz |  137 kHz |  308 kHz |  417 kHz |
| footage (before compaction)     |  31.1 Hz |   988 Hz | 19.3 kHz | 92.5 kHz |  175 kHz |
| frame                           |  424 kHz |  610 kHz |  699 kHz |  953 kHz | 1.28 MHz |
| frame.head                      |  481 kHz |  624 kHz |  800 kHz |  889 kHz |  894 kHz |
| frame.middle                    |  724 kHz |  995 kHz | 1.03 MHz | 1.31 MHz | 1.71 MHz |
| frame.random                    |  171 kHz |  266 kHz |  349 kHz |  597 kHz | 1.62 MHz |
| frame.sameIndex                 |  753 kHz | 1.08 MHz | 1.16 MHz | 1.22 MHz | 1.88 MHz |
| frame.tail                      |  917 kHz | 1.12 MHz | 1.06 MHz | 1.27 MHz | 1.58 MHz |
| insert                          | 71.1 kHz |  120 kHz |  183 kHz |  186 kHz |  200 kHz |
| insert.head                     | 99.2 kHz |  136 kHz |  198 kHz |  222 kHz |  208 kHz |
| insert.middle                   | 76.5 kHz |  116 kHz |  171 kHz |  239 kHz |  191 kHz |
| insert.random                   | 75.6 kHz |  120 kHz |  174 kHz |  194 kHz |  308 kHz |
| insert.sameIndex                |  118 kHz |  143 kHz |  191 kHz |  206 kHz |  305 kHz |
| insert.tail                     | 35.8 kHz |  112 kHz |  175 kHz |  209 kHz |  222 kHz |
| merge                           |    53 Hz |   894 Hz |   13 kHz | 47.8 kHz |  111 kHz |
| remove                          | 97.7 kHz |  138 kHz |  191 kHz |  208 kHz |  255 kHz |
| remove.head                     | 83.8 kHz |  132 kHz |  185 kHz |  192 kHz |  233 kHz |
| remove.middle                   |  103 kHz |  145 kHz |  202 kHz |  236 kHz |  285 kHz |
| remove.random                   | 83.1 kHz |  119 kHz |  168 kHz |  224 kHz |  284 kHz |
| remove.sameIndex                |  135 kHz |  164 kHz |  213 kHz |  207 kHz |  299 kHz |
| remove.tail                     |  108 kHz |  149 kHz |  203 kHz |  237 kHz |  233 kHz |
| replace                         | 52.4 kHz | 83.6 kHz |  127 kHz |  153 kHz |  148 kHz |
| replace.head                    | 38.8 kHz | 71.5 kHz |  113 kHz |  134 kHz |  144 kHz |
| replace.middle                  | 76.5 kHz |  106 kHz |  157 kHz |  192 kHz |  172 kHz |
| replace.random                  | 54.2 kHz | 83.7 kHz |  114 kHz |  152 kHz |  156 kHz |
| replace.sameIndex               | 70.1 kHz | 97.2 kHz |  147 kHz |  163 kHz |  167 kHz |
| replace.tail                    | 59.2 kHz | 85.5 kHz |  135 kHz |  165 kHz |  155 kHz |
| sequence                        |  2.94 Hz |  71.2 Hz | 1.48 kHz | 15.9 kHz | 89.4 kHz |

28 December 2026, 22:24 UTC · Local run · $`npm run bench:list:lifecycle`
<br>
<sub>Mean Hz across 5 runs. Checkpoints count causal entries after compaction. Application validation, optional attachments and batching disabled. Merge imports the compacted snapshot into an empty Projection.</sub>

[Full lifecycle results](benchmark/.results/list-lifecycle.md).

<!-- END GENERATED:benchmark:lifecycle:list -->

## Text mode

Text stays in strings. Indices and lengths count UTF-16 code units.
<br/><a href="#table-of-contents">↑ Back to contents</a>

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

<a id="text-benchmarks"></a> <p align="right">
<a href="#table-of-contents">↑ Back to contents</a>
</p>

### Benchmarks

<!-- BEGIN GENERATED:benchmark:lifecycle:text -->

#### Scale up (Hz)

| Method                          |      10¹ |      10² |      10³ |      10⁴ |      10⁵ |
| :------------------------------ | -------: | -------: | -------: | -------: | -------: |
| apply.average                   |  146 kHz | 92.8 kHz | 85.2 kHz | 86.9 kHz |   665 Hz |
| apply.concurrent                |  161 kHz | 93.4 kHz | 76.3 kHz | 91.9 kHz |   334 Hz |
| apply.insert                    |  170 kHz |  163 kHz |  166 kHz |  164 kHz |  130 kHz |
| apply.insert.concurrent         |  217 kHz |  110 kHz | 78.3 kHz |  134 kHz |   218 Hz |
| apply.remove                    |  190 kHz | 97.9 kHz |  137 kHz |  164 kHz |  120 kHz |
| apply.remove.concurrent         |  180 kHz |  126 kHz |  157 kHz |  186 kHz |  120 kHz |
| apply.replace                   |   95 kHz | 75.5 kHz | 81.6 kHz |  102 kHz |   74 kHz |
| apply.replace.concurrent        |  125 kHz | 72.6 kHz | 59.6 kHz | 63.2 kHz |   228 Hz |
| attachments (after compaction)  |  891 kHz |  713 kHz |  401 kHz |  234 kHz |  145 kHz |
| attachments (before compaction) |  561 kHz |  447 kHz |  203 kHz |  248 kHz |  111 kHz |
| constructor                     | 14.2 kHz | 8.52 kHz | 2.43 kHz |   368 Hz |    35 Hz |
| footage (after compaction)      |  296 kHz | 87.9 kHz | 11.2 kHz | 1.74 kHz |   129 Hz |
| footage (before compaction)     |  149 kHz | 54.3 kHz | 5.33 kHz | 1.06 kHz |  55.6 Hz |
| frame                           |  658 kHz |  455 kHz |  412 kHz |  685 kHz |  522 kHz |
| frame.head                      |  361 kHz |  422 kHz |  379 kHz |  712 kHz |  530 kHz |
| frame.middle                    |  718 kHz |  481 kHz |  444 kHz | 1.01 MHz |  763 kHz |
| frame.random                    |  794 kHz |  352 kHz |  309 kHz |  348 kHz |  246 kHz |
| frame.sameIndex                 |  982 kHz |  535 kHz |  480 kHz | 1.03 MHz |  762 kHz |
| frame.tail                      | 1.03 MHz |  576 kHz |  576 kHz | 1.03 MHz | 1.08 MHz |
| insert                          |  165 kHz |  136 kHz |  196 kHz |  227 kHz |  162 kHz |
| insert.head                     |  108 kHz |  137 kHz |  192 kHz |  231 kHz |  168 kHz |
| insert.middle                   |  188 kHz |  134 kHz |  178 kHz |  233 kHz |  152 kHz |
| insert.random                   |  227 kHz |  126 kHz |  176 kHz |  191 kHz |  133 kHz |
| insert.sameIndex                |  218 kHz |  151 kHz |  217 kHz |  243 kHz |  166 kHz |
| insert.tail                     |  233 kHz |  155 kHz |  237 kHz |  290 kHz |  206 kHz |
| merge                           | 45.3 kHz | 9.62 kHz | 1.24 kHz |   172 Hz |  13.8 Hz |
| remove                          |  128 kHz | 97.6 kHz |  121 kHz |  180 kHz |  129 kHz |
| remove.head                     |  139 kHz |  115 kHz |  115 kHz |  177 kHz |  109 kHz |
| remove.middle                   |  129 kHz | 87.9 kHz |  167 kHz |  183 kHz |  162 kHz |
| remove.random                   |  143 kHz | 90.1 kHz |  143 kHz |  158 kHz |  123 kHz |
| remove.sameIndex                |  163 kHz |  103 kHz |  132 kHz |  234 kHz |  161 kHz |
| remove.tail                     |  182 kHz |  141 kHz |  150 kHz |  180 kHz |  135 kHz |
| replace                         | 76.3 kHz | 73.1 kHz |  102 kHz |  129 kHz | 81.1 kHz |
| replace.head                    |   69 kHz | 73.2 kHz | 93.3 kHz |  122 kHz | 62.6 kHz |
| replace.middle                  | 93.3 kHz |   73 kHz |  104 kHz |  126 kHz | 90.8 kHz |
| replace.random                  | 87.4 kHz | 63.9 kHz |  107 kHz |  116 kHz | 80.9 kHz |
| replace.sameIndex               |  116 kHz | 89.5 kHz |  119 kHz |  145 kHz |  100 kHz |
| replace.tail                    |  107 kHz | 94.4 kHz |  110 kHz |  161 kHz |  116 kHz |
| sequence                        | 52.4 kHz | 14.3 kHz | 1.38 kHz |   208 Hz |  11.8 Hz |

#### Scale down (Hz)

| Method                          |      10⁴ |      10³ |      10² |      10¹ |      10⁰ |
| :------------------------------ | -------: | -------: | -------: | -------: | -------: |
| apply.average                   | 51.6 kHz | 55.7 kHz | 70.9 kHz |  236 kHz |  246 kHz |
| apply.concurrent                | 51.7 kHz | 59.5 kHz | 49.3 kHz |  250 kHz |  270 kHz |
| apply.insert                    | 91.2 kHz |  145 kHz |  233 kHz |  271 kHz |  289 kHz |
| apply.insert.concurrent         | 95.1 kHz | 88.2 kHz | 44.6 kHz |  330 kHz |  346 kHz |
| apply.remove                    | 86.5 kHz |  149 kHz |  214 kHz |  267 kHz |  283 kHz |
| apply.remove.concurrent         | 82.5 kHz |  190 kHz |  276 kHz |  289 kHz |  333 kHz |
| apply.replace                   | 53.8 kHz | 90.8 kHz |  134 kHz |  168 kHz |  165 kHz |
| apply.replace.concurrent        |   34 kHz | 40.6 kHz |   38 kHz |  183 kHz |  196 kHz |
| attachments (after compaction)  |  201 kHz |  389 kHz |  941 kHz |  947 kHz | 1.03 MHz |
| attachments (before compaction) |  106 kHz |  177 kHz |  392 kHz |  425 kHz |  485 kHz |
| constructor                     |   113 Hz | 2.33 kHz | 11.5 kHz | 14.2 kHz | 16.9 kHz |
| footage (after compaction)      | 1.88 kHz | 17.7 kHz |  147 kHz |  310 kHz |  440 kHz |
| footage (before compaction)     |  41.7 Hz |    1 kHz | 19.7 kHz |  101 kHz |  169 kHz |
| frame                           |  445 kHz |  757 kHz | 1.09 MHz | 1.32 MHz | 1.87 MHz |
| frame.head                      |  489 kHz |  847 kHz | 1.15 MHz | 1.21 MHz | 1.38 MHz |
| frame.middle                    |  694 kHz | 1.16 MHz | 1.56 MHz | 1.47 MHz |  2.1 MHz |
| frame.random                    |  189 kHz |  325 kHz |  554 kHz |  899 kHz | 2.03 MHz |
| frame.sameIndex                 |  773 kHz | 1.38 MHz | 1.64 MHz |  1.8 MHz | 2.35 MHz |
| frame.tail                      |  909 kHz | 1.39 MHz |  1.6 MHz | 1.73 MHz | 2.32 MHz |
| insert                          | 72.1 kHz |  169 kHz |  270 kHz |  294 kHz |  299 kHz |
| insert.head                     |  114 kHz |  190 kHz |  301 kHz |  284 kHz |  263 kHz |
| insert.middle                   | 83.7 kHz |  155 kHz |  249 kHz |  295 kHz |  277 kHz |
| insert.random                   | 80.3 kHz |  151 kHz |  242 kHz |  301 kHz |  388 kHz |
| insert.sameIndex                |  128 kHz |  201 kHz |  278 kHz |  327 kHz |  421 kHz |
| insert.tail                     | 30.7 kHz |  168 kHz |  272 kHz |  304 kHz |  320 kHz |
| merge                           |  67.4 Hz | 1.05 kHz | 12.1 kHz | 62.4 kHz |  125 kHz |
| remove                          |  110 kHz |  189 kHz |  276 kHz |  312 kHz |  276 kHz |
| remove.head                     | 92.2 kHz |  185 kHz |  277 kHz |  297 kHz |  313 kHz |
| remove.middle                   |  115 kHz |  198 kHz |  286 kHz |  309 kHz |  345 kHz |
| remove.random                   | 93.2 kHz |  163 kHz |  238 kHz |  310 kHz |  348 kHz |
| remove.sameIndex                |  157 kHz |  218 kHz |  304 kHz |  339 kHz |  355 kHz |
| remove.tail                     |  124 kHz |  205 kHz |  290 kHz |  322 kHz |  297 kHz |
| replace                         | 57.3 kHz |  116 kHz |  186 kHz |  200 kHz |  205 kHz |
| replace.head                    | 42.6 kHz |  105 kHz |  174 kHz |  181 kHz |  173 kHz |
| replace.middle                  | 82.5 kHz |  145 kHz |  210 kHz |  220 kHz |  236 kHz |
| replace.random                  | 59.5 kHz |  109 kHz |  166 kHz |  195 kHz |  208 kHz |
| replace.sameIndex               | 77.4 kHz |  133 kHz |  210 kHz |  226 kHz |  248 kHz |
| replace.tail                    | 64.6 kHz |  112 kHz |  190 kHz |  219 kHz |  242 kHz |
| sequence                        |  3.59 Hz |  73.4 Hz | 1.91 kHz | 17.5 kHz |  120 kHz |

29 December 2026, 00:36 UTC · Local run · $`npm run bench:text:lifecycle`
<br>
<sub>Mean Hz across 5 runs. Checkpoints count causal entries after compaction. Application validation, optional attachments and batching disabled. Merge imports the compacted snapshot into an empty Projection.</sub>

[Full lifecycle results](benchmark/.results/text-lifecycle.md).

<!-- END GENERATED:benchmark:lifecycle:text -->

## Tuple mode

Each index retains its position after removals. Empty slots read as `undefined`.
Omit `maxLength` to allow the index extent to grow.
<br/><a href="#table-of-contents">↑ Back to contents</a>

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

<a id="tuple-benchmarks"></a><p align="right">
<a href="#table-of-contents">↑ Back to contents</a>
</p>

### Benchmarks

<!-- BEGIN GENERATED:benchmark:lifecycle:tuple -->

#### Scale up (Hz)

| Method                      |      10¹ |      10² |      10³ |      10⁴ |      10⁵ |
| :-------------------------- | -------: | -------: | -------: | -------: | -------: |
| apply.average               |  215 kHz |  198 kHz |  229 kHz |  169 kHz | 55.4 kHz |
| apply.concurrent            |  219 kHz |  223 kHz |  258 kHz |  260 kHz |  246 kHz |
| apply.insert                |  223 kHz |  223 kHz |  287 kHz |  306 kHz |  357 kHz |
| apply.insert.concurrent     |  390 kHz |  356 kHz |  413 kHz |  401 kHz |  385 kHz |
| apply.remove                |  197 kHz |  187 kHz |  216 kHz |  124 kHz | 21.9 kHz |
| apply.remove.concurrent     |  257 kHz |  245 kHz |  270 kHz |  267 kHz |  249 kHz |
| apply.replace               |  260 kHz |  193 kHz |  164 kHz | 82.2 kHz | 22.7 kHz |
| apply.replace.concurrent    |  138 kHz |  166 kHz |  183 kHz |  190 kHz |  184 kHz |
| constructor                 | 22.2 kHz |   16 kHz | 5.43 kHz |   684 Hz |    73 Hz |
| footage (after compaction)  |  271 kHz |  165 kHz |  211 kHz |  111 kHz |   74 kHz |
| footage (before compaction) |  142 kHz | 81.7 kHz | 99.7 kHz | 80.2 kHz |   69 kHz |
| frame                       |  815 kHz |  737 kHz |  663 kHz |  561 kHz |  510 kHz |
| frame.head                  |  484 kHz |  352 kHz |  285 kHz |  223 kHz |  216 kHz |
| frame.middle                |  912 kHz |  875 kHz |  840 kHz |  826 kHz |  761 kHz |
| frame.random                |  994 kHz | 1.04 MHz | 1.05 MHz |  896 kHz |  797 kHz |
| frame.sameIndex             | 1.05 MHz |  1.2 MHz | 1.09 MHz |  978 kHz |  854 kHz |
| frame.tail                  | 1.14 MHz |  1.1 MHz | 1.12 MHz | 1.01 MHz |  860 kHz |
| insert                      |  322 kHz |  435 kHz |  409 kHz |  452 kHz |  603 kHz |
| insert.head                 |  243 kHz |  246 kHz |  260 kHz | 90.3 kHz | 25.1 kHz |
| insert.middle               |  417 kHz |  412 kHz |  498 kHz |  417 kHz |  632 kHz |
| insert.random               |  453 kHz |  452 kHz |  410 kHz |  453 kHz |  603 kHz |
| insert.sameIndex            |  298 kHz |  486 kHz |  483 kHz |  455 kHz |  584 kHz |
| insert.tail                 |  418 kHz |  527 kHz |  472 kHz |  453 kHz |  546 kHz |
| merge                       | 86.6 kHz | 26.4 kHz | 3.74 kHz |   450 Hz |  48.2 Hz |
| remove                      |  156 kHz |  104 kHz |  190 kHz |  158 kHz | 96.8 kHz |
| remove.head                 |  162 kHz |  126 kHz |  162 kHz |  141 kHz |  174 kHz |
| remove.middle               |  168 kHz |  143 kHz |  195 kHz |  191 kHz |  208 kHz |
| remove.random               |  157 kHz |  179 kHz |  210 kHz |  115 kHz | 29.6 kHz |
| remove.sameIndex            |  163 kHz |  227 kHz |  213 kHz |  202 kHz |  211 kHz |
| remove.tail                 |  215 kHz |  121 kHz |  230 kHz |  212 kHz |  202 kHz |
| replace                     |  101 kHz |  112 kHz |  120 kHz | 71.9 kHz | 33.2 kHz |
| replace.head                | 87.5 kHz | 86.4 kHz | 93.8 kHz | 62.5 kHz | 40.1 kHz |
| replace.middle              | 97.7 kHz |  104 kHz |  127 kHz | 68.9 kHz | 29.4 kHz |
| replace.random              |  147 kHz |  165 kHz |  151 kHz | 87.1 kHz | 66.4 kHz |
| replace.sameIndex           |  129 kHz |  145 kHz |  153 kHz | 93.3 kHz | 31.8 kHz |
| replace.tail                |  148 kHz |  147 kHz |  136 kHz | 98.8 kHz | 31.8 kHz |
| sequence                    |   65 kHz | 29.3 kHz | 6.13 kHz |   626 Hz |  73.6 Hz |

#### Scale down (Hz)

| Method                      |      10⁴ |      10³ |      10² |      10¹ |      10⁰ |
| :-------------------------- | -------: | -------: | -------: | -------: | -------: |
| apply.average               | 8.73 kHz |  179 kHz |  236 kHz |  287 kHz |  311 kHz |
| apply.concurrent            |  275 kHz |  270 kHz |  321 kHz |  321 kHz |  279 kHz |
| apply.insert                |  272 kHz |  352 kHz |  428 kHz |  361 kHz |  454 kHz |
| apply.insert.concurrent     |  371 kHz |  408 kHz |  509 kHz |  513 kHz |  474 kHz |
| apply.remove                | 53.2 kHz |  141 kHz |  177 kHz |  244 kHz |  289 kHz |
| apply.remove.concurrent     |  314 kHz |  314 kHz |  345 kHz |  358 kHz |  311 kHz |
| apply.replace               | 2.34 kHz |  145 kHz |  127 kHz |  324 kHz |  362 kHz |
| apply.replace.concurrent    |  201 kHz |  220 kHz |  226 kHz |  217 kHz |  186 kHz |
| constructor                 |   874 Hz | 6.08 kHz | 16.8 kHz | 27.8 kHz | 29.9 kHz |
| footage (after compaction)  |  142 kHz |  243 kHz |  249 kHz |  321 kHz |  383 kHz |
| footage (before compaction) | 86.9 kHz | 95.2 kHz |  119 kHz |  197 kHz |  224 kHz |
| frame                       |  406 kHz |  507 kHz |  809 kHz |  964 kHz | 1.04 MHz |
| frame.head                  |  191 kHz |  206 kHz |  365 kHz |  531 kHz |  617 kHz |
| frame.middle                |  547 kHz |  755 kHz | 1.07 MHz |  986 kHz |  1.1 MHz |
| frame.random                |  606 kHz |  890 kHz | 1.05 MHz | 1.21 MHz | 1.29 MHz |
| frame.sameIndex             |  610 kHz | 1.13 MHz | 1.28 MHz | 1.32 MHz |  1.3 MHz |
| frame.tail                  |  604 kHz | 1.14 MHz | 1.44 MHz | 1.53 MHz | 1.41 MHz |
| insert                      |  354 kHz |  681 kHz |  383 kHz |  545 kHz |  528 kHz |
| insert.head                 |  2.5 kHz | 50.4 kHz |  188 kHz |  337 kHz |  389 kHz |
| insert.middle               |  265 kHz |  436 kHz |  469 kHz |  524 kHz |  556 kHz |
| insert.random               |  667 kHz |  703 kHz |  565 kHz |  716 kHz |  657 kHz |
| insert.sameIndex            |  281 kHz |  583 kHz |  594 kHz |  673 kHz |  650 kHz |
| insert.tail                 |  433 kHz |  561 kHz |  645 kHz |  735 kHz |  761 kHz |
| merge                       |   583 Hz | 4.98 kHz | 32.5 kHz | 96.9 kHz |  143 kHz |
| remove                      | 4.25 kHz | 36.2 kHz |  169 kHz |  202 kHz |  280 kHz |
| remove.head                 | 12.8 kHz |  163 kHz |  188 kHz |  197 kHz |  233 kHz |
| remove.middle               |    9 kHz |  180 kHz |  221 kHz |  211 kHz |  296 kHz |
| remove.random               |    4 kHz | 33.4 kHz |  166 kHz |  192 kHz |  305 kHz |
| remove.sameIndex            |  158 kHz |  275 kHz |  288 kHz |  293 kHz |  305 kHz |
| remove.tail                 |  8.3 kHz |  201 kHz |  227 kHz |  264 kHz |  336 kHz |
| replace                     | 2.83 kHz | 38.1 kHz | 89.5 kHz |  180 kHz |  193 kHz |
| replace.head                | 1.51 kHz | 16.1 kHz | 71.7 kHz |  132 kHz |  149 kHz |
| replace.middle              | 5.09 kHz |  121 kHz |  104 kHz |  197 kHz |  205 kHz |
| replace.random              | 4.17 kHz |  136 kHz |  121 kHz |  237 kHz |  246 kHz |
| replace.sameIndex           | 20.8 kHz |  141 kHz |  139 kHz |  224 kHz |  221 kHz |
| replace.tail                | 5.13 kHz |  126 kHz |  127 kHz |  239 kHz |  257 kHz |
| sequence                    |  76.2 Hz |   859 Hz | 9.16 kHz |   46 kHz | 91.7 kHz |

29 December 2026, 00:37 UTC · Local run · $`npm run bench:tuple:lifecycle`
<br>
<sub>Mean Hz across 5 runs. Checkpoints count causal entries after compaction. Application validation, optional attachments and batching disabled. Merge imports the compacted snapshot into an empty Projection.</sub>

[Full lifecycle results](benchmark/.results/tuple-lifecycle.md).

<!-- END GENERATED:benchmark:lifecycle:tuple -->

## Value mode

One application value without a single-element Footage wrapper. `undefined`
means empty, with length 0; any other value has length 1. Value uses the same
conflict and causality rules as Tuple.
<br/><a href="#table-of-contents">↑ Back to contents</a>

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

<a id="value-benchmarks"></a><p align="right">
<a href="#table-of-contents">↑ Back to contents</a>
</p>

### Benchmarks

<!-- BEGIN GENERATED:benchmark:lifecycle:value -->

#### Scale up (Hz)

| Method                      |      10¹ |      10² |      10³ |      10⁴ |      10⁵ |
| :-------------------------- | -------: | -------: | -------: | -------: | -------: |
| apply.average               |  216 kHz |  235 kHz |  244 kHz |  240 kHz |  312 kHz |
| apply.concurrent            |  205 kHz |  232 kHz |  221 kHz |  203 kHz |  283 kHz |
| apply.insert                |  309 kHz |  285 kHz |  345 kHz |  385 kHz |  431 kHz |
| apply.insert.concurrent     |  211 kHz |  224 kHz |  206 kHz |  241 kHz |  274 kHz |
| apply.remove                |  297 kHz |  312 kHz |  275 kHz |  345 kHz |  375 kHz |
| apply.remove.concurrent     |  232 kHz |  269 kHz |  304 kHz |  297 kHz |  363 kHz |
| apply.replace               |  154 kHz |  197 kHz |  228 kHz |  242 kHz |  277 kHz |
| apply.replace.concurrent    |  179 kHz |  211 kHz |  186 kHz |  160 kHz |  237 kHz |
| constructor                 | 36.1 kHz | 27.8 kHz | 19.2 kHz | 16.9 kHz | 15.2 kHz |
| footage (after compaction)  |  960 kHz |  885 kHz |  863 kHz |  656 kHz |  569 kHz |
| footage (before compaction) |  842 kHz |  758 kHz |  637 kHz |  615 kHz |  540 kHz |
| frame                       |  999 kHz |  759 kHz |  772 kHz |  629 kHz |  882 kHz |
| insert                      |  190 kHz |  246 kHz |  260 kHz |  222 kHz |  326 kHz |
| merge                       |  170 kHz |  147 kHz |  149 kHz |  105 kHz | 23.1 kHz |
| remove                      |  219 kHz |  243 kHz |  263 kHz |  268 kHz |  314 kHz |
| replace                     |  187 kHz |  208 kHz |  219 kHz |  216 kHz |  269 kHz |
| sequence                    |  158 kHz | 86.5 kHz | 16.7 kHz | 1.93 kHz |   182 Hz |

29 December 2026, 00:37 UTC · Local run · $`npm run bench:value:lifecycle`
<br>
<sub>Mean Hz across 5 runs. Value checkpoints count history before compaction, starting from one entry each time. Complete cycles may cross the target. Compaction returns to one entry. No scale down. Application validation, optional attachments and batching disabled. Merge imports the compacted snapshot into an empty Projection.</sub>

[Full lifecycle results](benchmark/.results/value-lifecycle.md).

<!-- END GENERATED:benchmark:lifecycle:value -->

## Errors

| Code                           | Meaning                                            |
| ------------------------------ | -------------------------------------------------- |
| `CALLER_ERROR`                 | A local argument or constructor option is invalid. |
| `UNKNOWN_ERROR`                | An unexpected error, retains the original error.   |
| `PROJECTION_DESTROYED`         | An operation requires a live Projection.           |
| `NATIVE_OPERATION_FAILED`      | The native runtime reported a failure.             |
| `FOOTAGE_VALIDATION_FAILED`    | A local application value was rejected.            |
| `ATTACHMENT_VALIDATION_FAILED` | A local attachment or map key was rejected.        |

## Tests

<!-- BEGIN GENERATED:test -->

### Behaviour guaranteed by excessive tests

The latest verification passed 615 Vitest tests and 380 compatibility checks (1 failed).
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

## Alternatives

Check out these alternative CRDT libraries:

- [Automerge](https://github.com/automerge/automerge)
- [Yjs](https://github.com/yjs/yjs)
- [Diamond Types](https://github.com/josephg/diamond-types)
- [Loro](https://github.com/loro-dev/loro)

## License

Licensed under the Apache License, Version 2.0.

Copyright © 2026 Sovereignbase.

<a href="#table-of-contents">↑ Back to contents</a>
