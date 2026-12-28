# Lifecycle benchmarks

`index.ts` owns configuration and runs List, Map, Text, Tuple and Value serially.
Each mode's `index.ts` declares its public API calls and expected content.
`.shared` contains timing, transport, checkpoint and report utilities.

```sh
npm run bench:lifecycle
npm run bench:lifecycle -- --mode list --max-entries 10000 --runs 3
```

Defaults: three runs, checkpoints `1, 10, 100, 1000, 10000, 100000` and back
through `10000, 1000, 100, 10, 1`. The axis counts **causal entries remaining after
compaction** in both phases. It does not count API calls, visible Frames or live
uncompacted history. All five modes have the same columns; unreachable
checkpoints and unsupported operations are `N/A`.

## Editing

List and Text grow through single-Frame insertions. Extensions can increase
content without creating another root. The expected content model tracks Frame
ownership so an extension is not counted as another compacted entry.

Map inserts use fresh keys; replacements and removals select existing keys.
Tuple has 100 stable indices. Repeated insertions retain candidates at those
indices; their input reuses the current value so the expected Footage does not
depend on which candidate wins. Replacement and removal clear observed
candidates. Thus its history can grow while its index range stays fixed.

Value writes replace the observed value. In this causally synchronized workload,
compaction leaves at most one entry. Larger compacted checkpoints are `N/A`.

Scale up uses two insertions per placement, one replacement and one read per
placement, a local removal with a rotating placement, and remote insertion,
replacement and removal. Indexed placements are head, middle, random, sameIndex
and tail; unordered modes use their ordinary key or scalar operations.

Scale down uses head, random and tail removals, random insertion and replacement,
indexed reads, and remote removal, insertion and replacement. For Tuple removals,
head and tail select the first and last occupied indices. The removal bias shrinks
the surviving content while uncompacted history can grow substantially.

Fixed-index writes can retain or clear many candidates at once. Each scale-up
interval samples one ordinary cycle, then uses real insertions to reach its
retained-entry target. If a scale-down removal crosses below the target, real
insertions fill the gap. These calls are included in the operation counts and
timings; no snapshots or timings are fabricated.

## Checkpoints

Both Actors are registered before editing. Gossip and acknowledgements are
exchanged after every edit. At each exact retained-entry target:

1. Measure live memory, `footage()`, `attachments()` and `sequence()`.
2. Destroy the old instance and its peer.
3. Time the constructor hydrating that Sequence as `project`.
4. Measure `footage()`, `attachments()` and memory on the recreated instance.
5. Verify content and assert that snapshot and hydrated causal counts both equal
   the target. Recreate the peer outside the measured calls.

The constructor is measured once, as part of this replacement. Before and after
causal counts are recorded separately. The larger pre-compaction count on scale
down is intentional: removals add masks until the roundtrip discards acknowledged
history.

## Measurement and reports

Untimed warmup runs 64 complete editing cycles. It also executes checkpoint
reads, sequencing and hydration, including those paths before the first measured
checkpoint. A new measured owner then starts in the same warmed runtime.

Each mode writes JSON and Markdown to `benchmark/.results/<mode>-lifecycle.*`.
The paired `.editing.csv` records call counts, summed edit/read times and Gossip
Cues bytes by phase and retained-entry count after each call, pooled across runs.
Warmup is excluded; file I/O runs after measurement. Summary uses these exact
samples once all mode reports provide them; older results retain interval means.
`--output <path>` changes the destination; all-mode runs append the mode name.
`--no-output` leaves reports and the package README untouched. Saved runs also
update the mode's README throughput tables. `npm run bench:lifecycle:readme`
refreshes those tables from saved results without running measurements.
`--help` lists the controls.

JSON retains phases, raw call counts, nanoseconds and per-run observations for
graphs. Tables separate scale up and scale down and use the arithmetic mean of
per-run rates or times. Call counts are shown because early intervals can contain
only a few samples; their rates do not establish a size-dependent speedup.
Supported operations with no samples are `�`. Aggregate rows count the same
measured calls as their positional rows, not additional probes.

Application validators, optional attachments and `batchFor` are disabled. Map
keys remain part of its ordinary data model. Memory includes one owner, its WASM
runtime and JS array slots. Referenced application payload contents are excluded;
Text also includes its string code units. The peer has a separate runtime and is
excluded.

Sequence and transmitted Gossip sizes include Cues, MessagePack, and MessagePack
compressed with default gzip settings. Gossip includes edit messages and
acknowledgements, excluding initial setup and peer recreation traffic. Selection,
expected-state updates, peer authoring, synchronization, encoding, verification,
and explicit JS process garbage collection stay outside API timing regions.
Sizes, memory and time use decimal SI prefixes with up to three significant
figures; rates use Hz.
