# Sequencer benchmarks

## Standard benchmarks

- `npm run bench:bundle` measures [bundle size](bundle/README.md).
- `npm run bench:lifecycle` runs the [lifecycle benchmarks](lifecycle/README.md).
- `npm run bench:summary` renders the two ACK-delivery comparison charts from saved lifecycle results.

`npm run bench:compaction` runs the focused
[acknowledgement-free compaction experiment](compaction/README.md).

| Mode  | Lifecycle                       |
| :---- | :------------------------------ |
| List  | `npm run bench:list:lifecycle`  |
| Map   | `npm run bench:map:lifecycle`   |
| Text  | `npm run bench:text:lifecycle`  |
| Tuple | `npm run bench:tuple:lifecycle` |
| Value | `npm run bench:value:lifecycle` |

## Additional regression benchmarks

Special cases live in `.additional/<mode>/<case>/`. Commands use
`bench:additional:<mode>:<case>`, for example:

```sh
npm run bench:additional:text:large-text
npm run bench:additional:list:throughput
npm run bench:additional:map:cues
```

[All additional cases and commands](.additional/README.md).

Standard results go under `.results/`. Additional results go under
`.results/additional/<mode>/<case>.*`. `npm run bench:all` runs the suite list
configured in `run.ts`.

Sizes and memory use bytes (B), time uses seconds (s), and throughput uses hertz
(Hz). Displayed values use SI prefixes and up to three significant figures.
JSON retains unrounded measurements.
