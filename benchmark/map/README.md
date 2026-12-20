# Map benchmarks

`npm run bench:map:lifecycle` grows and shrinks the number of entries while
measuring local edits, remote application and reads. Checkpoints export compacted
state and recreate both peers. `npm run bench:map:throughput` measures independent
API bursts at configured key counts.

Both use the shared [benchmark model](../README.md). Application predicates,
attachments and batchFor are disabled. `--sizes` selects key counts; `--runs`
selects independent runs. `--no-output` preserves generated reports.
