# Footage attachments checkpoint

The selected implementation associates attachments with inserted or replaced
Footage. It removes independent assignments, attachment versions and native range
storage. Existing replication and acknowledged compaction govern their lifetime.
Optional value reads return content grouped with its attachment in the same walk.
Insertion at index zero inherits the first Frame when inheritance is enabled;
other positions inherit the preceding Frame.

## Selected build

`immutable4` is the conservative checkpoint. Later experiments are excluded.
The rebuilt ESM, CommonJS and inline Wasm match that frozen build byte for byte.
The final README reports its five complete runs from
`ownership-safe-clean-full-immutable4-*`: lifecycle, throughput, tuple, text,
words, batch and attachments. No benchmark workload or external adapter changed.
The additional snapshot-isolation tests change no runtime code.

Compared with the earlier attachment commit, source has 656
fewer lines, including documentation and excluding generated Wasm glue.

| Artifact                 | Earlier attachment build | Selected build |  Change |
| ------------------------ | -----------------------: | -------------: | ------: |
| Wasm                     |                173,394 B |      132,423 B | -23.63% |
| ESM minified             |                237,157 B |      185,514 B | -21.78% |
| ESM minified + gzip      |                 80,791 B |       64,358 B | -20.34% |
| CommonJS minified + gzip |                 80,970 B |       64,655 B | -20.15% |

Terser uses three compression passes; gzip uses level 9. The pre-feature ESM
minified + gzip baseline is 58,307 B, so the retained feature costs 6,051 B.
Sizes are from `artifact-sizes-original.json` and
`artifact-sizes-packed-fill.json`, using only their selected-build rows.

## Verification

- 463 Vitest tests pass with 100% TypeScript coverage.
- 91,324 exact public-API differential comparisons pass across four seeds.
- 152 compatibility checks pass across Node ESM/CommonJS, Bun, Deno, Edge,
  workerd, Chromium and WebKit. Local Firefox is excluded because its matching
  browser binary is unavailable; CI installs all three browsers.
- Type checking, generated documentation and formatting are checked before push.

The feature checkpoint is a measured compromise. Zero regressions and first or
second place in every external metric have not been established. No such claim
is inferred from a favorable diagnostic or a rejected candidate.

## Evidence

[Investigation summary](footage-attachments.md) records the decisions and the
snapshot-ownership counterexample. [Original evidence](details.zip) retains the
earlier checkpoint. [Footage evidence](footage-details-1.zip) adds frozen builds, raw results, complete
before/after diffs, profiles, disassembly, logs, scripts and the full investigation
notes. Their manifest identifies files already present in `details.zip`, changed
files and SHA-256 hashes. Extract the original archive and then the added parts
into `temp/optimization_2026_11_28` to reproduce the commands.

Environment: Emscripten 7.0.1, Node 24.16.0, V8 13.6.233.17-node.49, Windows x64,
Intel Core i5-10210U. Timed series run serially. Raw observations and IQRs remain
available; interrupted or overlapping series are explicitly excluded.
