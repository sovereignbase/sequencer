# Tuple benchmarks

`npm run bench:tuple` measures independent public-API throughput at 2, 4, 8 and
100 fixed indices. `npm run bench:tuple:lifecycle` measures local and remote
insertions, removals and replacements as history grows between checkpoint
recreations. Tuple capacity stays fixed, including empty indices.

Both use the shared [benchmark model](../README.md). Application predicates,
attachments and batchFor are disabled. The lifecycle exchanges acknowledgements,
checks an independent value model, and recreates both peers at checkpoints.

Throughput warms each case for at least 25 ms of API time and measures at least
100 ms by default. Every burst starts from the same fixture; removals consume
its occupied indices. Peer authoring, input preparation, checks and destruction
are outside timings. Inputs are allocated for the actual burst call count.

`--sizes`, `--runs`, `--calls`, `--min-ms`, `--output` and `--no-output` control
throughput. Lifecycle also accepts `--edits`. Reports are written to
`.results/tuple-throughput.{json,md}` and `.results/tuple-lifecycle.{json,md}`,
and update their separate README blocks. `--no-output` preserves existing reports.
