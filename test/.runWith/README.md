# Production and sanitizer verification

`npm test` runs the complete test suite twice, in order:

| Build      | Command                   | Instrumentation                |
| ---------- | ------------------------- | ------------------------------ |
| production | `npm run test:production` | Normal Release build.          |
| sanitizers | `npm run test:sanitizers` | ASan, LSan and UBSan together. |

Both runs use the same frozen source and test files. Each builds C++, builds both
package formats, typechecks and runs every Vitest project and runtime compatibility
case. A failed production run does not suppress the sanitizer run. Any failure
returns a nonzero exit status to CI. Randomized workloads and coverage thresholds
are unchanged; sanitizer timeouts allow for instrumentation overhead.

The sanitizer preset applies `-fsanitize=address,undefined` at compilation and
linking, disables sanitizer recovery and enables leak detection. Test hooks check
LSan after owner cleanup, including Workers and independent browser pages.
ASan/UBSan diagnostics remain failures even if application code catches the trap.
Three disposable control processes verify real address, undefined-behavior and
leak diagnostics before the main sanitizer suite. Production checks that these
test exports and hooks are absent.

Production reports remain in `docs/tests`; sanitizer reports are in
`docs/tests/sanitizers`. `docs/tests/builds.json` records both run statuses, and the
HTML overview links to the sanitizer report. README statistics and Codecov use
production coverage. Publication requires both builds to pass.

Build copies remain under `temp/verification-*` for diagnosis. Sanitizer modules
are never installed into the working tree's production module or `dist`.
