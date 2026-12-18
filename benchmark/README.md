# Sequencer benchmarks

Each mode has lifecycle and throughput measurements through the public API:

| Mode  | Lifecycle                                  | Throughput                                  |
| ----- | ------------------------------------------ | ------------------------------------------- |
| List  | `npm run bench:lifecycle`                  | `npm run bench:throughput`                  |
| Text  | `npm run bench:text:lifecycle`             | `npm run bench:text:throughput`             |
| Tuple | `npm run bench:tuple:lifecycle`            | `npm run bench:tuple`                       |
| Dict  | `npm run bench:dict -- --suite lifecycle`  | `npm run bench:dict -- --suite throughput`  |
| Value | `npm run bench:value -- --suite lifecycle` | `npm run bench:value -- --suite throughput` |

`bench`, `bench:dict` and `bench:value` run both suites by default. Tuple throughput
also compares the same values in List mode. Tuple sizes default to 2, 4, 8 and
100; Value always holds at most one value.

Focused suites measure [large strings](text/README.md), [binary Cues](words/README.md),
[grouped edits](batch/README.md) and [attachments](attachments/README.md).
Use `npm run bench:text`, `bench:words`, `bench:batch` or `bench:attachments`.

Reports default to three independent runs and write JSON and Markdown under
`.results`. Each lifecycle or focused report updates its own README block.
Reports identify a local run or link to its producing CI run. `--no-output`
preserves reports and README. Options are described beside each workload;
`npm run bench -- --help` lists the List/Text controls.

Memory estimates cover one instance: live native allocations and known JS
container slots, including the Footage array itself. Referenced application
objects, strings and nested arrays are excluded in List, Tuple, Dict and Value.
Text measurements also count UTF-16 code units. Unused Wasm capacity, JS object
headers, compiled code and engine bookkeeping are excluded; these are library
estimates, not process RSS or full JS heap measurements. Tables choose B, KiB
or MiB from their largest result.

Peers run in a separate Wasm instance. Lifecycle checkpoints export compacted
state, destroy both peers and recreate them from the same Sequence before
measuring one instance's memory. Peer calls, encoding, checks and explicit JS
process garbage collection stay outside API timings. Codec timings are separate
where reported. MessagePack receives actual binary Cues; payload contents are
included in encoded document and update sizes.

Shared measurement helpers live in `.shared`. Fresh in-memory factories avoid
accumulating runtime instances in Node's module cache. They expose the same
public API as the package plus private memory diagnostics.
