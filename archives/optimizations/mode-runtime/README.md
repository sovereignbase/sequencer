# Five-mode runtime

The public API now selects Dict, List, Text, Tuple or Value through constructor
configuration. Dict and Value use the existing Tuple storage and the shared
competition, observed-removal, dependency and acknowledgement rules. There is
no separate conflict algorithm.

Final verification: 603 Vitest tests, 100% statements, branches, functions and
lines; all nine compatibility runtimes passed 342 checks. `npm run typecheck`
passed. Native formatting and the production Wasm build passed.

The first benchmark migration run was a development check, not an accepted
optimization comparison. The fresh baseline below is taken after the completed
API migration and attachment/missing-Text corrections. Historical README numbers
are not comparable across the API and benchmark migration.

## Measurement procedure

Node 24.16.0 / V8 13.6.233.17-node.49, Windows x64, Intel Core i5-10210U.
Production Wasm and TypeScript builds, unchanged compiler flags. Three complete
runs at every default scale in each suite, executed serially: List and Text
lifecycle/throughput; Tuple throughput/lifecycle; Dict; Value; large text; Cues;
grouping; attachments. Each report retains per-run observations and environment.
Library memory excludes referenced application payload contents; Text additionally
counts UTF-16 code units. Peers use an independent runtime.

The source manifest in [measurement details](details.zip) identifies all source,
benchmark, build configuration and distributed JavaScript files used by the
baseline. The archive retains the source snapshot, raw reports, logs, profiles,
comparison scripts and complete row-by-row diffs. No performance gain or
competitor ranking is claimed from the API migration alone.

## Canonical identifier guard — rejected

The Value constructor profile (`profile.mjs value create 100000`) attributes
12.5% self samples to `bytesToBase64UrlString`, 8.6% to `normalizeBytes`, 8.4% to
`base64UrlbytesToBase64String`, 7.3% to `base64Write` and 3.1% to `base64Slice`.
Profiling includes destruction and is bottleneck evidence, not an API benchmark.
The 1,000-root List constructor is predominantly native. The corresponding
Sequence profile spends 45.6% in `readValues`; that is a separate future target.

Hypothesis: canonical identifiers contain exactly 22 Base64URL characters; the
last character must be A, Q, g or w because sixteen bytes leave two payload bits
in the final sextet. Checking this representation directly removes the decode,
normalization, temporary byte buffers and re-encoding from every hydrated
constructor. The identifier format, entropy, native state and public API remain
unchanged. Fresh generated valid and near-valid inputs are checked against the
independent Base64URL codec in `test/validation`.

Only `isIdentifier` changed. The native Wasm remained byte-identical. Printing
the generated benchmark bundles with comments removed and the identifier
function replaced by the same body produced identical SHA-256 hashes. The
measured builds therefore contained the same remaining JavaScript, including
bundled dependencies. The baseline copy's source and distributed JS matched the
manifest; the candidate differed only in the identifier guard and rebuilt JS.

No native SIMD, ILP or MLP improvement is claimed. The attempted change removed
JavaScript codec work and temporary buffers; it did not alter a native loop,
dependency chain, memory layout or load stream. Native code inspection was not
used to infer a transformation: the 115,297-byte production Wasm had the same
SHA-256 before and after.

Five balanced targeted constructor pairs favored the candidate: median warm
Value creation was 43.3% faster, Tuple creation at eight indices 40.5% faster,
and the 1,000-root List case 3.4% faster. These results were insufficient to keep
the change.

The initial complete three-run sequential comparison was mixed. A second guard
ran five adjacent baseline/candidate pairs for all twelve suites at full default
scales, reversing version order on alternate pairs. Each process used `--runs 1`;
these five observations are kept separate from the earlier three-run cohort.
Footage fixture seeds and all arguments matched within each pair. Cryptographic
identifiers and native Session entropy remained enabled in both versions.

Across all 1,744 timing rows, 551 candidate medians improved by more than 5% and
522 worsened by more than 5%. Forty-seven rows had both a median slowdown above
5% and a slower candidate in every pair. Examples, in microseconds:

| Case                                  | Baseline median / IQR | Candidate median / IQR | Median change | Slower pairs |
| ------------------------------------- | --------------------: | ---------------------: | ------------: | -----------: |
| Value throughput, sequence            |         1.010 / 0.460 |          2.544 / 1.091 |       +151.8% |          5/5 |
| Tuple, four indices, duplicate apply  |         2.037 / 0.170 |          3.633 / 1.179 |        +78.4% |          5/5 |
| Value, initial checkpoint constructor |           161.4 / 9.7 |           271.0 / 81.6 |        +67.9% |          5/5 |

The full diff preserves every row, raw observation, median, IQR, absolute and
percentage difference, and paired direction. Large dispersion and different cold
and warm behavior prevent treating the targeted improvement as a general win.
The full-suite acceptance criterion failed, so the guard was reverted. No timing
improvement from this rejected candidate is included in the final claims.

The initial sequential lifecycle is preserved as per-row observations in the
comparison and its original stdout log; its standalone JSON was overwritten by
the final report refresh. The complete JSON reports for all five paired guards
are retained. The acceptance decision uses that complete five-pair cohort.

All 12,750 space rows were also compared. No comparable row grew by more than
5%. Time-limited mutation bursts can execute different call counts; their final
memory and document sizes are retained with those counts and are not treated as
equal-work memory comparisons. The change did not compact metadata or change
the retained model.

Artifact sizes below describe the rejected candidate, using Terser with three
compression passes, gzip level 9 and Brotli quality 11:

| Artifact                         | Baseline bytes | Candidate bytes | Difference |
| -------------------------------- | -------------: | --------------: | ---------: |
| ESM, raw                         |        224,889 |         224,604 |       −285 |
| ESM, minified                    |        172,111 |         172,031 |        −80 |
| ESM, minified + gzip             |         60,807 |          60,805 |         −2 |
| ESM, minified + Brotli           |         51,563 |          51,595 |        +32 |
| CommonJS, raw                    |        225,262 |         224,927 |       −335 |
| CommonJS, minified               |        176,130 |         176,006 |       −124 |
| CommonJS, minified + gzip        |         61,204 |          61,203 |         −1 |
| CommonJS, minified + Brotli      |         51,943 |          51,951 |         +8 |
| Wasm, raw                        |        115,297 |         115,297 |          0 |
| Wasm, gzip                       |         47,641 |          47,641 |          0 |
| Wasm, Brotli                     |         39,921 |          39,921 |          0 |
| Generated Emscripten module, raw |        128,223 |         128,223 |          0 |

ESM and CommonJS measurements retain the package's external dependency imports;
they do not claim a dependency-inclusive application bundle size. Dist totals
include source maps in both builds. Emscripten embeds an escaped binary string,
not Base64; the Wasm bytes were recovered from its `binaryDecode` literal using
the generated decoder's `(~c >> 8) & c` mapping and verified by the Wasm header.

## Final validation and reports

The final source keeps the codec-based identifier guard. A separate correctness
fix reads Cues' internal byte length once: detached views and Proxy wrappers
reject normally, application length getters are not invoked, and native call
failures retain their original causes. Cues are still copied and decoded once.

Throughput reporting now distinguishes initial append calls from actual Strips;
consecutive appends may coalesce. The raw report includes actual initial/final
Strip and Frame counts. Only reporting labels changed; inputs, timers, workloads
and run counts were preserved.

The final twelve-suite, three-run reports regenerate the README from the final
source. They are the current measurements, not claimed optimization gains over
the broken pre-migration interface. The full comparison does not establish any
new external-library ranking.
