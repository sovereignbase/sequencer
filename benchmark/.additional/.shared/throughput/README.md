# Sequencer throughput benchmark

Throughput repeatedly calls one public API on an independent Projection at each
starting size. The defaults are three runs at checkpoints from 100 to 25,000
initial append calls, each adding 1–100 Frames. Consecutive appends can coalesce
into fewer Strips. Raw bursts report the actual initial and final Strip counts.
Lifecycle follows one document through growth and shrinkage; throughput isolates
each call pattern in its own burst.

```powershell
npm run bench:additional:list:throughput
npm run bench:additional:list:throughput -- --runs 1 --max-strips 100 --burst-ms 10 --max-calls 1000 --no-output
```

The shared `--start-strips` option controls the first append count, `--max-strips` the last. Checkpoints
include the configured scales within that range and both exact endpoints. `--runs`,
`--seed`, Strip length options, `--warmup-cycles`, `--output` and `--no-output`
are shared with lifecycle. Reports default to `benchmark/.results/additional/<mode>/throughput.{json,md}`.

Each burst ends after approximately `--burst-ms` (default 100 ms), at
`--max-calls` (default 10,000), or when a removal empties the document.
`remove.sameIndex` stops when its fixed index is no longer valid.
The clock is checked every 64 calls, so a slow final batch can exceed the
requested duration. Warmup uses a separate fixture for each case.

Results are grouped alphabetically by method and then case in console, JSON and
Markdown reports. Case names use `method.case`, for example `insert.head`,
`insert.random`, `insert.tail`, `frame.head`, `frame.random` and `frame.tail`.
Tables separate the method and case into their own columns.

`insert`, `remove`, `replace`, `frame` and bounded `footage` each cover the same
five positions: `head`, `tail`, `sameIndex`, `middle` and `random`.
`middle` tracks the current midpoint; `sameIndex` keeps the initial midpoint fixed.
Bounded `footage` reads the same number of Frames in every position:
the smaller of the maximum configured Strip length and initial document length.
Full-document `footage`, `length`, `sequence`, hydrated and empty construction,
and retirement of distinct active Authors are measured separately.

`apply.insert`, `apply.remove` and `apply.replace` replay fresh causally ordered
tail operations authored by another Projection outside timing. Removals delete
one Frame; replacements replace one Frame with one Frame.
`apply.duplicate`, `apply.duplicateRemove` and `apply.duplicateReplace` repeatedly
replay an already materialized insertion, removal or replacement, respectively.
`merge.insert` receives fresh one-operation root Sequences created outside timing.
`merge.duplicate` repeatedly receives an already merged Sequence. Duplicate cases measure validation and deduplication.

The entire API-call loop is timed, including dispatch, target selection and result
assignment. Preparation, payload generation, snapshots, serialization, fixture
destruction and logging are excluded. Mutations continue on the same fixture during a burst; the report
shows both its initial and final sizes. Replacements preserve Frame count;
removals consume one Frame per call. Full-document calls process the complete
starting document. Constructor results are discarded; reported retained-state
sizes describe their source fixture.

Throughput in Hz is calls divided by measured burst seconds. Average latency is burst
time divided by calls. Aggregates sum times and counts across all runs before
division; they do not average rates or checkpoint averages. Individual-call
minimum and maximum latencies are not measured.

Memory usage and disk usage have separate tables. Each case starts with a fresh
isolated runtime for the measured instance, then warms it before the burst.
Initial-data generation, remote authoring and temporary constructors use a
separate runtime. Their allocations do not increase the measured footprint.

Library memory is live native allocator bytes plus eight bytes per JavaScript
array slot, including Footage arrays, counted once each. Referenced application
data is excluded. Unused WASM capacity,
JS array headers, hidden backing capacity, application value objects,
compiled code and JS engine bookkeeping are excluded. Raw observations also
retain the exported representation estimate and shared process totals. Memory tables
select B, KiB or MiB from their largest observation.
To collect garbage between bursts, build first and run with `--expose-gc`:

```powershell
node --expose-gc benchmark/index.ts --suite throughput
```

Disk usage is the byte length of `node:v8.serialize(sequence)`, not filesystem
allocation or write throughput. After a burst, visible Strip counts refer to
positive runtime fragments; retained insertion and structural counts are reported
separately.
