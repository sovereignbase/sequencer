# Lifecycle benchmarks

`index.ts` owns configuration and runs List, Map, Text, Tuple and Value serially.
Each mode's `index.ts` declares its public API calls and expected content.
`.shared` contains timing, transport, checkpoint and report utilities.

```sh
npm run bench:lifecycle
npm run bench:lifecycle -- --mode list --max-entries 10000 --runs 3
npm run bench:lifecycle -- --acks none
```

Defaults: five runs. Scale up measures `10, 100, 1000, 10000, 100000` and scale
down measures `10000, 1000, 100, 10, 1`. List, Map, Text and Tuple count **causal
entries remaining after compaction** in both phases. Value counts history before
compaction and has no scale down. Tables omit rows without measurements and leave
individual unmeasured cells empty.

Each workload runs twice, first with all ACKs delivered and then with none
delivered after Author registration. `--acks all` or `--acks none` selects one
case. Checkpoints use the same expected entry count after full ACK compaction.
Without ACK delivery, the actual history can remain larger throughout scale down.
Both cases save and restore at every checkpoint, allowing any safe compaction
that does not require ACKs.

Every mode also records an initial one-entry baseline for the summary's `10⁰`
point. It is not an editing interval and is omitted from the mode tables.

## Editing

List and Text grow through single-Frame insertions. Extensions can increase
content without creating another root. The expected content model tracks Frame
ownership so an extension is not counted as another compacted entry.

Map keys are unordered. Concurrent writes can retain multiple candidates for one
key, while only one value is visible.
Tuple has 100 stable indices. Repeated insertions retain candidates at those
indices; their input reuses the current value so the expected Footage does not
depend on which candidate wins. Replacement and removal clear observed
candidates. Thus its history can grow while its index range stays fixed.

Value writes replace the observed value. With ACK delivery, each interval starts
with one compacted entry and grows live history through local and remote insert, replace and remove
calls. It completes a full measurement cycle reaching the history target with a
value present. The actual count can exceed the target and is recorded separately.
Sequencing and projection return the history to one entry before the next
interval when ACKs are delivered. Without them, history carries over between
intervals. The summary includes Value's initial one-entry baseline, while its
larger uncompacted history checkpoints use a different scale and are excluded.

Each indexed cycle samples insert, replace, remove and frame at head, middle,
tail and random. Scale up uses three insertions and one removal per
placement. Scale down uses one insertion and four removals. Each also samples one
replacement and one read. Map uses existing keys for replacement and removal
and fresh keys for ordinary insertion. Tuple removals select occupied indices
for random positions and during scale down.

Every cycle includes sequential and concurrent apply for insert, replace and
remove at each supported position. In a concurrent case both Authors edit the
same position, tuple index or map key before either receives the other's Gossip. Equal payloads make
the expected result independent of the Session winner. Both replicas are checked
against the content model. `apply.average` pools all incoming edit calls,
`apply.concurrent` pools concurrent calls, and the method rows separate the two.
Indexed modes also report each position, for example `apply.insert.head` and
`apply.insert.concurrent.head`. Map and Value have no positional rows.
Sequential and concurrent remote cases run before the local cases so apply is
also sampled while the growing sequence retains between one and ten entries.

A checkpoint never interrupts a cycle. After the cycle that crosses the target,
real insertions or removals correct the compacted count to the exact target.
Tuple runs one complete cycle before correcting its candidate count. Correction
calls remain included in the timings and Gossip counts. Every supported hot-path
row must contain a measurement, otherwise the benchmark fails.

## Checkpoints

Both Authors are registered before editing. Gossip and acknowledgements are
exchanged after every sequential edit or concurrent pair in the all-ACK case.
The no-ACK case delivers edits but strips both standalone ACKs and ACKs packed
with removals. Combined removal coordinates retain their identities and are
sent as standalone Insertions in the same Gossip message. This transport
preparation is untimed. Each replica restores its own snapshot so recreation
does not exchange acknowledgement frontiers. Every checkpoint asserts that
the measured replica has received no other Author's removal claims.
At each checkpoint:

1. Measure live memory, `footage()`, `attachments()` and `sequence()`.
2. Destroy the old instance and its peer.
3. Time the constructor hydrating that Sequence as `project`.
4. Measure `footage()`, `attachments()` and memory on the recreated instance.
5. Verify content and assert that snapshot and hydrated causal counts agree.
   With ACK delivery they also equal the target, or one for Value. Recreate
   the peer outside the measured calls.

`merge()` imports the compacted Sequence into an empty matching Projection in
the peer runtime. Creating and destroying this receiver and verifying its content
are outside the merge timing and the measured owner's memory estimate.

The constructor is measured once, as part of this replacement. Before and after
causal counts are recorded separately. The larger pre-compaction count on scale
down is intentional: removals add masks until the roundtrip discards acknowledged
history.

## Measurement and reports

Untimed warmup runs 64 complete editing cycles. It also executes checkpoint
reads, sequencing and hydration, including those paths before the first measured
checkpoint. A new measured owner then starts in the same warmed runtime.

Each mode writes JSON and Markdown to `benchmark/.results/<mode>-lifecycle.*`.
The paired `.editing.csv` records call counts, summed edit/read/apply times and Gossip
Cues bytes by phase and causal-entry count after each call, pooled across runs.
Value records live history, while other modes record entries retained after
compaction.
Warmup is excluded; file I/O runs after measurement. Summary uses these exact
samples once all mode reports provide them; older results retain interval means.
`--output <path>` changes the destination; all-mode runs append the mode name.
`--no-output` leaves reports and the package README untouched. Saved runs also
update the mode's README throughput tables for the all-ACK case. Default no-ACK reports
use the `-no-acks` filename suffix and do not replace these tables.
`npm run bench:lifecycle:readme`
refreshes those tables from saved results without running measurements.
`--help` lists the controls.

JSON retains phases, raw call counts, nanoseconds and per-run observations for
graphs. Tables separate scale up and scale down and use the arithmetic mean of
per-run rates or times. Call counts are shown because early intervals can contain
only a few samples; their rates do not establish a size-dependent speedup.
Aggregate rows count the same measured calls as their positional rows, not
additional probes.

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

`npm run bench:summary` reads both sets of saved results and places their graphs
one below the other in the README. Both graphs share time, byte and checkpoint
axis scales. It does not execute measurements. A successful all-mode lifecycle
run with both ACK settings and the default output paths refreshes these graphs
automatically.
