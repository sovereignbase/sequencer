# Value benchmarks

`npm run bench:value` measures the single-value mode with three independent
runs. Lifecycle alternates local and remote writes and removals, checks an
independent value model, and exchanges acknowledgements outside timing.
Checkpoints at 0, 1,000, 5,000, 10,000, 15,000, 20,000 and 25,000 edits export compacted state, destroy both
peers and recreate them before measuring one instance's memory.

Throughput measures construction, insert, replace, remove, group, apply, merge,
frame, footage and sequence. Values are passed directly without single-element
Footage arrays. Undefined means an empty value. Application payload contents are
excluded from the library memory estimate; encoded sizes include them.

Options: `--runs`, `--edits`, `--calls`, `--min-ms`, `--suite lifecycle|throughput`,
`--output`, `--no-output`. Reports default to `.results/value.{json,md}` and update
the Value block in the root README. Shared measurement code is in
[stable.ts](../.shared/stable.ts).
