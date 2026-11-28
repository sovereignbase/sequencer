# Attachments

Run `npm run bench:attachments` for three runs with 100 and 6,000 Frames.
`--runs`, `--sizes`, `--output` and `--no-output` follow the other focused suites.

The same text is measured with attachments disabled, enabled but empty, one
full-range assignment, or 32-Frame ranges every 64 Frames. Measurements include
insert, replace, remove, attach, apply, sequence, snapshot hydration, empty
construction and range reads.
Disabled mode omits the unsupported `attach` operation.

Preparation, destruction, encoding and explicit JS process garbage collection
are outside API timings. Memory covers one live instance, including native range
storage and retained JS binding slots, excluding application-owned payloads.
Snapshots are hydrated and checked before measurement.

JSON and Markdown reports are written to `benchmark/.results/attachments.*`;
the README attachment block updates from the same results, locally and in CI.
