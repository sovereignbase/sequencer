# Lifecycle benchmarks

`index.ts` owns configuration and runs List, Map, Text, Tuple and Value serially.
Each mode's `index.ts` declares its public API calls and independent expected
content. `.shared` contains timing, transport, checkpoint and report utilities.

```sh
npm run bench:lifecycle
npm run bench:lifecycle -- --mode list --max-entries 10000 --runs 3
```

Defaults: three runs, checkpoints `1, 10, 100, 1000, 10000, 100000`, and 64
untimed warmup cycles per run. `--help` lists the controls. Tuple capacity is 100;
Value holds at most one value. The same causal-history checkpoints apply to both.

## Checkpoints

The axis counts causal entries currently retained by the measured instance's
runtime, including removal masks. It does not count API calls, visible Frames,
fragments or compacted snapshot rows. Extensions can increase content without
creating another causal entry.

Both Actors are registered before editing. Gossip and acknowledgements are
exchanged after each edit. Acknowledgements allow snapshot compaction; they do
not remove the live instance's retained history.

At each exact checkpoint:

1. Measure the live instance's memory, `footage()`, `attachments()` and `sequence()`.
2. Destroy the old instance and its peer.
3. Time the constructor hydrating that Sequence as `project`.
4. Measure `footage()`, `attachments()` and memory on the recreated instance.
5. Verify the content and recreate the peer outside the measured calls.

The constructor is measured once, as part of this replacement. Before and after
causal counts are recorded separately. Editing then continues toward the next
checkpoint from the recreated instance's actual retained count.

## Operations

All modes report the same rows: `apply.insert`, `apply.remove`, `apply.replace`,
and local `insert`, `remove`, `replace`, `frame`. Indexed modes also report head,
middle, random, sameIndex and tail placements. Map and Value positional rows are
`N/A`; Tuple and Value `attachments()` are `N/A`. A supported operation with no
sample in a short interval is shown as `—`.

List and Text grow through single-Frame insertions. Tuple inserts target empty
slots and replacements target occupied slots. Map inserts use fresh keys;
replacements and removals select existing keys. Value inserts when empty and
replaces or removes the current value. The workload and lookup choices are
repeatable from `--seed`.

Each cycle performs two insertions per placement, one replacement and one read
per placement, one local removal with a rotating placement, and remote insertion,
replacement and removal at random positions. Inapplicable edits are skipped.
A one-entry edit reaches an exact checkpoint when a replacement would cross it.
Aggregate rows count those same measured calls, not additional probes.

## Reports

Each mode writes JSON and Markdown to `benchmark/.results/<mode>-lifecycle.*`.
`--output <path>` changes the destination; all-mode runs append the mode name.
`--no-output` leaves reports untouched. These lifecycle runs do not edit the
package README.

JSON retains raw call counts, nanoseconds and per-run observations for graphs.
Tables use the arithmetic mean of per-run rates or times, with the same rows and
checkpoint columns for every mode. Sizes, memory and time use decimal SI prefixes
and up to three significant figures; rates use Hz.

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
