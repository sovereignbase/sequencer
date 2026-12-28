# Attachments

Run `npm run bench:additional:text:attachments` for three runs with 100 and 6,000 Frames.
`--runs`, `--sizes`, `--output` and `--no-output` follow the other focused suites.

The same text is measured with attachments disabled, enabled but empty, one
full-range assignment, or 32-Frame ranges every 64 Frames. Measurements include
insert, replace, remove, apply, sequence, snapshot hydration, empty
construction, range reads and opt-in value/attachment tuples.
The same 32-Frame insertion boundaries are used in every mode; alternating ranges
receive their attachment during insertion.

Preparation, destruction, encoding and explicit JS process garbage collection
are outside API timings. Memory covers one live instance, including native
storage and JS array slots, including Footage arrays, excluding referenced
Footage and attachment payload contents.
Snapshots are hydrated and checked before measurement.

JSON and Markdown reports are written to `benchmark/.results/additional/text/attachments.*`;
the README attachment block updates from the same results, locally and in CI.
