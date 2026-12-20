# Bundle size

`npm run bench:bundle` measures the normal tsdown build, tsdown with `minify: true`,
and the minified output compressed with gzip. Both ESM and CommonJS measurements
include WASM and external dependencies. Published packages keep dependencies external.
Builds use the project configuration and default minification. Gzip uses Node.js
defaults (compression level 6), matching tsdown's size report.
Sizes are automatically scaled using SI prefixes with up to three significant
figures: 1 kB = 1,000 B. JSON retains byte counts.

Results are written to `benchmark/.results/bundle.{json,md}` and the README's
`benchmark:bundle` block. `bench:all` runs this suite once. Mode benchmarks do not
measure bundle size. `--no-output` leaves reports and README unchanged.
