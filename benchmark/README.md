# Sequencer benchmarks

Each mode reports its public API through lifecycle checkpoints and independent throughput tests.

Size and memory usage are measured in bytes (B), and time in seconds (s).
All values are automatically scaled using SI prefixes and displayed with up to
three significant figures. JSON retains unrounded measurements.
Throughput uses hertz (Hz): one measured operation per second is 1 Hz.

`npm run bench:bundle` measures [bundle size](bundle/README.md) separately.
`npm run bench:all` runs it once before the mode benchmarks.

| Mode  | Lifecycle                       | Throughput                       |
| ----- | ------------------------------- | -------------------------------- |
| Map   | `npm run bench:map:lifecycle`   | `npm run bench:map:throughput`   |
| List  | `npm run bench:lifecycle`       | `npm run bench:throughput`       |
| Text  | `npm run bench:text:lifecycle`  | `npm run bench:text:throughput`  |
| Tuple | `npm run bench:tuple:lifecycle` | `npm run bench:tuple`            |
| Value | `npm run bench:value:lifecycle` | `npm run bench:value:throughput` |

Every lifecycle uses the same JSON schema and Markdown tables: editing throughput,
checkpoint API throughput, Sequence encode/decode/load, Gossip and Sequence sizes,
and estimated library memory. Reports state whether application validation,
attachments, batching and acknowledged compaction are enabled. Default mode
measurements disable application predicates, attachments and batchFor. Intrinsic
API and protocol validation remains enabled.

All mode lifecycles distinguish fresh `apply.insert`, `apply.remove` and
`apply.replace`. List and Text also cover head, middle, random, repeated-index
and tail local reads and edits during both growth and shrinkage. Independent
throughput separates duplicate delivery from fresh updates.

List and Text grow and shrink visible workload Strips; one Strip may contain many
Frames. Map grows and shrinks its entry count. Tuple capacity and Value capacity
stay fixed while editing history grows between checkpoint recreations. Reports
keep the axis unit, Projection length, retained snapshot Insertions and edits since
recreation separate. Fixed Tuple length includes empty indices.

JSON contains raw per-run checkpoint counters under `checkpoints`: `phase`,
`scale`, `capacity`, `frameCount`, `retainedInsertions`, `editsSinceRestart`,
`editing`, `management`, `sequence`, `gossip` and `memory`. Timing counters retain
call counts and total nanoseconds for graphs and independent aggregation. Missing
measurements remain absent rather than becoming zero-time calls.

Each checkpoint exports acknowledged compacted state, destroys both peers and
recreates the Projections while preserving the Wasm singletons used for API timing.
Memory is sampled separately from one hydrated Projection in a fresh runtime and
covers one instance's live native
allocations and known JS container slots, including Footage array slots.
Referenced application objects and nested data are excluded. Text also counts
UTF-16 code units. Unused Wasm capacity and JS engine bookkeeping are excluded;
these are library estimates, not process RSS or full JS heap measurements.

Peer synchronization, codec probes, checks and explicit JS process garbage
collection are outside API timings. Load includes MessagePack decoding and
construction. Gossip sizes include actual messages and acknowledgements, each
encoded independently. Sequence and Gossip sizes include payload contents.

Reports default to three runs, write JSON and Markdown under `.results` and
refresh their README blocks. `--no-output` preserves existing reports. Reports
identify local runs or link to their CI run. Independent throughput uses warmed
fixtures; time-limited bursts retain their actual call counts and final sizes.

Map, Tuple and Value throughput warm each case for 25 ms of API time, then
measure at least 100 ms by default (`--min-ms`). Each burst prepares only the
inputs it uses. Those controls are retained in JSON and the generated tables.

Focused suites cover [large strings](text/README.md), [Cues](words/README.md),
[grouped text edits](batch/README.md) and [text attachments](attachments/README.md).
Their results appear under the relevant mode, with complete reports in `.results`.
