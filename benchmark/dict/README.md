# Dict benchmarks

`npm run bench:dict` measures 8, 1,000 and 6,000 keys with three independent runs.
Use `--suite lifecycle` or `--suite throughput` to select one suite.

Lifecycle alternates local and remote insert, remove and replace operations,
with reads and two-way acknowledgements after each edit. Checkpoints at 0, 100,
1,000 and 10,000 edits measure constructor, sequence, footage, encoded size and
one recreated instance's library memory. An independent Map checks every
checkpoint. Throughput uses fresh fixtures for each operation and covers five
key selections for indexed reads and replacements, plus insertion, removal,
clear, group, apply, merge, keys, footage, sequence and construction.

Inputs, peer authoring, checks, encoding and explicit JS process garbage
collection are outside API timings. Keys and container slots are included in
the memory estimate; application value contents are excluded. Dict results are
unordered; checks compare key/value associations.

Options: `--runs`, `--sizes`, `--edits`, `--calls`, `--min-ms`, `--suite`,
`--output`, `--no-output`. Reports default to `.results/dict.{json,md}` and update
the Dict block in the root README. Shared measurement code is in
[stable.ts](../.shared/stable.ts).
