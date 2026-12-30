# Scripts

Node executes these TypeScript files directly. `npm run typecheck` checks them
alongside the tests and benchmarks.

| Command                    | Script                                 | Purpose                                                                                                                                               |
| -------------------------- | -------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run artifacts`        | [artifacts.ts](artifacts.ts)           | Builds 1.x and captures verified Gossip and Sequence fixtures in `artifacts/1.x`.                                                                     |
| `npm run build:c++`        | [build-wasm.ts](build-wasm.ts)         | Builds the `wasm-release` CMake preset, installs the module and declarations into `src/typescript/wasm/raw`, and restores synchronous initialization. |
| `npm run docs:c++`         | [build-cpp-docs.ts](build-cpp-docs.ts) | Extracts Doxygen XML and renders the C++ API in `docs/c++` with Breathe and Sphinx. Documentation warnings fail the build.                            |
| `npm run format:c++`       | [format-cpp.ts](format-cpp.ts)         | Formats C++ source files and headers in place using `.clang-format`.                                                                                  |
| `npm run format:check:c++` | [format-cpp.ts](format-cpp.ts)         | Checks C++ formatting without changing files; differences fail with clang-format's exit status.                                                       |

Configure the WASM build with `npm run configure:wasm` before its first build.
It requires an active Emscripten SDK, CMake, and Ninja. Documentation requires
Doxygen and the Python packages in `requirements.txt`; formatting requires
clang-format. Each script preserves the invoked tool's failure status.

The C++ documentation build uses the version in `package.json` for both Doxygen
and Sphinx.

`npm run format` applies Prettier and clang-format. `npm run format:check` checks
both without writing files. The Husky pre-commit hook formats the repository;
the commit-msg hook enforces Conventional Commits through commitlint.

`npm test` uses [run-tests.ts](run-tests.ts) to run Vitest and compatibility
verification before updating the README's test and runtime sections and
`docs/tests/index.html`. The HTML overview uses the same JSON results and links
to the Vitest report in `docs/tests/vitest` and coverage in `docs/tests/coverage`.
Compatibility
runs even when coverage thresholds fail. Individual test commands update their
own results; a run without coverage removes the previous coverage summary.
[compatibility-report.ts](compatibility-report.ts) records Node's structured
test counts and each runtime's passed, failed, or skipped state.

The overview template is [.shared/test-report.html](.shared/test-report.html).
Missing suites appear as unexecuted; runs without coverage do not display old
coverage values. Reports refresh even when verification fails.

CI runs `npm test`, `npm run bench`, `npm run bench:tuple` and `npm run bench:text`. Each run
uploads the generated README, test reports and benchmark reports as an artifact,
including failed verification results. Pushes to `1.x` open or update
`1.x-ci/results` with the README, test reports and `benchmark/.results`.
Formatting changes use `1.x-ci/format`. Both pull requests target `1.x`.
Pushes containing only README and generated result changes do not rerun CI.
Pull request verification still runs, without opening further update pull requests.
With the default `GITHUB_TOKEN`, GitHub asks a maintainer to approve those
bot-created workflow runs. `RELEASE_PLEASE_TOKEN`, when configured, is also used
for these pull requests.
Benchmark commands update their own README result blocks. Each test suite and
benchmark records local or CI origin; CI results link to their producing Actions run.

`npm run badges` updates only the README badge block for the current branch.
[prepare-release-readme.ts](prepare-release-readme.ts) uses the successful CI
artifact to pin the published README badges to the release, coverage and CI run.
The tagged source must match the verified source, apart from generated reports.

`npm run artifacts` writes MessagePack payloads and a SHA-256/expectation catalog
for the current 1.x version. Existing catalogs cannot be overwritten.
See [the artifact contract](../artifacts/1.x/README.md).
