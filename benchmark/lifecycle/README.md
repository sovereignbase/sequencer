# Sequencer lifecycle benchmark

This benchmark drives one measured Replica and one continuously synchronized
peer through a complete dynamic lifecycle:

```text
0 → 1,000 → 5,000 → 10,000 → 15,000 → 20,000 → 25,000 → 20,000 → 15,000 → 10,000 → 5,000 → 1,000 → 0
```

The maximum is configurable. Checkpoints use the scales configured in
`../index.ts`, together with zero and the exact maximum. Strip lengths default to 1–100
Frames, and all random choices are deterministic from the run seed.

## Continuous workload

Every scale-up step grows the visible Strip count by exactly one and every
scale-down step shrinks it by exactly one. The timed operations are:

```text
apply.insert
apply.remove
apply.replace
insert.head
insert.middle
insert.random
insert.sameIndex
insert.tail
remove.head
remove.middle
remove.random
remove.sameIndex
remove.tail
replace.head
replace.middle
replace.random
replace.sameIndex
replace.tail
frame.head
frame.middle
frame.random
frame.sameIndex
frame.tail
```

The benchmark calls `Projection.insert`, `Projection.remove`, and
`Projection.replace` directly. Their Gossip updates are immediately sent to the other
peer with `apply`. Gossip event acknowledgements are immediately sent back with another `apply` call.

Results use `method.case` names and alphabetical method/case order, matching
throughput. Console and Markdown tables separate `method` and `case` columns.

Each step reads and replaces at the head, middle, a random position, a repeated
index and the tail. Local remove/insert pairs rotate through the same five
placements in both phases. Middle follows the live midpoint; repeated indices
are fixed at checkpoint recreation and clamped while shrinking.
Frame reads retain a visible Frame index; whole-Strip edits retain a workload
Strip index, which is converted to the current visible boundary before timing.

Every step also applies fresh remote removal, insertion and replacement Gossip
at random workload-group boundaries. The removal/insertion pair preserves the
group count; replacement preserves the selected group's Frame count. Peer
authoring and acknowledgement delivery are outside the timed apply call.
The final scale-down step measures all three before removing the last group.

This workload supersedes the earlier replacement-only remote workload. Its
operation mix and resulting history differ, so optimization comparisons must use
a new baseline measured with this same benchmark version.

## Checkpoints

At each checkpoint the benchmark validates the public Frame count and measures:

```text
project(sequence)
sequence
footage
```

The measured Projection exports one compacted Sequence. Both peers are then
destroyed and recreated from that same Sequence, with the original Actor IDs.
The measured constructor creates the next active Projection. Both restored
views are checked against the pre-checkpoint values before editing continues.
Acknowledgements travel as part of the ordinary two-way gossip after every update.

The report includes visible Strip and Frame counts, retained Sequence insertion
count, serialized Sequence size, and one instance's estimated library memory.
The measured Projection and its peer have separate WASM runtimes. Memory is
sampled after checkpoint recreation, so discarded history does not contribute
to the active Projection's retained allocation.

Each complete run starts with fresh runtimes and its own warmup. The library
estimate uses live native allocator bytes plus eight bytes per JavaScript
array slot, including Footage arrays, counted once each. Referenced application
data is excluded. Exercised runtime
buffers are included; unused WASM capacity is excluded. The shared WASM instance
remains in use across checkpoints, as it does in the library.

JS array headers, hidden backing capacity, application value objects, compiled
code and JS engine bookkeeping are outside the estimate. Benchmark inputs and
exported snapshots are counted only when retained by the measured runtime.

The raw report also preserves a separate exported Sequence estimate:

```text
Sequence Cues byte length
+
8 bytes × JavaScript Footage array slots
```

Storage measurements include V8 serialization, JSON, MessagePack, and level-nine
gzip of JSON and MessagePack. MessagePack preserves binary Cues; JSON serializes the actual typed-array representation.
Encoding is kept outside timed API regions.
Checkpoint logging never resets cumulative operation metrics.

The final aggregate includes checkpoint `project`, `sequence`, and `footage`
calls; `project` also includes initial creation. Throughput uses total calls
divided by total measured time. Separate memory and disk aggregates combine
nonempty checkpoints across runs; bytes per unit use total bytes divided by
total Strips or Frames.

## Timing and warmup

Only the selected public API call is inside each timed region. Random
generation, target selection, peer synchronization, serialization, metric
calculation, and logging are excluded. Latency is calculated as total measured
nanoseconds divided by call count.

Warmup exercises only the continuous operation paths. It does not run hidden
checkpoints, Sequences, restarts, serialization, or forced JS process garbage collection.

## Running

```powershell
npm run bench:lifecycle
```

A short development run:

```powershell
npm run bench -- --runs 1 --max-strips 100 --warmup-cycles 8 --no-output
```

Useful options are documented by:

```powershell
npm run bench -- --help
```

Memory usage and disk usage are reported in separate tables. Library memory
describes the measured instance's isolated runtime; process RSS and heap in the
raw report include the entire benchmark.
Disk usage measures serialized Sequence bytes, excluding filesystem metadata.

The default run count is three and the default maximum is 25,000 visible
Strips. JSON and Markdown reports are written to
`benchmark/.results/lifecycle.{json,md}` unless `--no-output` is supplied.

Writing the lifecycle report updates the README's checkpoint throughput,
encoded Sequence sizes, and memory tables. Those tables
use growth and shrinkage checkpoints and arithmetic means of independent run observations.
Shrinkage rates exclude growth-phase calls and timings.
Checkpoint headers show Strip counts and the mean visible Frame count across runs.
Bundle size is measured separately by `npm run bench:bundle`.
Encoded sizes use KiB (1,024 bytes). Memory tables select B, KiB or MiB from their largest observation.
The memory tables show only the
isolated instance's library estimate. The full report retains individual runs
and distinguishes runtime memory from the exported Sequence representation.
`--no-output` leaves the README untouched.

The npm entry point exposes JS process garbage collection for checkpoint memory readings.
Memory observations and runtime initialization are outside API timings.
