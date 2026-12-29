# Scripts

Node executes these TypeScript files directly. `npm run typecheck` checks them
alongside the tests and benchmarks.

| Command                    | Script                                                 | Purpose                                                                                                                                               |
| -------------------------- | ------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run badges`           | [updaters/readme-badges.ts](updaters/readme-badges.ts) | Updates the README badge block for the current branch.                                                                                                |
| `npm run build:c++`        | [build-wasm.ts](build-wasm.ts)                         | Builds the `wasm-release` CMake preset, installs the module and declarations into `src/typescript/wasm/raw`, and restores synchronous initialization. |
| `npm run docs:c++`         | [build-cpp-docs.ts](build-cpp-docs.ts)                 | Extracts Doxygen XML and renders the C++ API in `docs/c++` with Breathe and Sphinx. Documentation warnings fail the build.                            |
| `npm run format:c++`       | [format-cpp.ts](format-cpp.ts)                         | Formats C++ source files and headers in place using `.clang-format`.                                                                                  |
| `npm run format:check:c++` | [format-cpp.ts](format-cpp.ts)                         | Checks C++ formatting without changing files; differences fail with clang-format's exit status.                                                       |

Configure the WASM build with `npm run configure:wasm` before its first build.
It requires an active Emscripten SDK, CMake, and Ninja. Documentation requires
Doxygen and the Python packages in `requirements.txt`; formatting requires
clang-format. Each script preserves the invoked tool's failure status.

The C++ documentation build uses the version in `package.json` for both Doxygen
and Sphinx.

`npm run format` applies Prettier and clang-format. `npm run format:check` checks
both without writing files. The Husky pre-commit hook formats the repository;
the commit-msg hook enforces Conventional Commits through commitlint.

`npm test` uses [the two build runners](../test/.runWith/README.md) to verify
production and combined ASan/LSan/UBSan builds. Each uses
[test/index.ts](../test/index.ts) to run Vitest and compatibility
verification before updating the README's generated test and runtime blocks.
`docs/tests/index.html` redirects directly to the Vitest report in
`docs/tests/vitest`.
Compatibility
runs even when coverage thresholds fail. Individual test commands update their
own results; a run without coverage removes the previous coverage summary.
[compatibility-report.ts](compatibility-report.ts) records Node's structured
test counts and each runtime's passed, failed, or skipped state. The README's
`test:compatibility` block shows passed/total counts per runtime and the producing
local or CI run.

Runs without coverage do not display old coverage values. Reports refresh even
when verification fails.

CI runs `npm test` and `npm run bench:all`. Each run
uploads the generated README, test reports and benchmark reports as an artifact,
including failed verification results. Pushes to `master` commit the README,
tracked test reports and `benchmark/.results` so its full-result links use the
same measurements as the tables. Pull request runs expose the generated files
through the artifact.
Benchmark commands update their own README result blocks. Each test suite and
benchmark records local or CI origin; CI results link to their producing Actions run.

README badges follow the current development branch after a test run. Registry
badges show the latest published npm and JSR versions.

The publish job checks out the release tag. [prepare-release-readme.ts](prepare-release-readme.ts)
requires both builds to pass and uses that run's verification artifact to pin the package README's versions,
successful CI run, line coverage and License link. Coverage links to the verified
commit uploaded to Codecov. Committed sources must match the verified commit.
The development README keeps live branch badges; npm and JSR receive the same
pinned copy in the publishing checkout.
