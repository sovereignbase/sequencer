# Contributing to 1.x

Version 1.x is community maintained. Create a branch from `1.x` named
`1.x/{type}/detail`, for example `1.x/fix/tuple-validation`, and open its pull
request against `1.x`.

Existing public API calls and data formats must remain compatible throughout
1.x. New features may add APIs and artifacts. They must not replace existing
contracts or change the meaning of previously stored Gossip and Sequence data.

Run `npm ci`, `npm run configure:wasm`, `npm test` and `npm run format:check`.
The compatibility suite is included in `npm test`. Run it separately with
`npm run test:1.x`.

Artifacts in `artifacts/1.x` are frozen MessagePack payloads. Do not regenerate
or change existing artifacts, hashes or expected results to accommodate a change.
Add fixtures for a new feature under the release that introduces it with
`npm run artifacts`.

Use Conventional Commits. CI verifies `1.x` and pull requests targeting it.
Release Please opens release pull requests against `1.x`, starting with 1.5.0.
Merging a release pull request publishes that version to npm under `legacy`
and to JSR. The npm `latest` tag remains available for the current major.
Published README badges refer to that release and its verification run.
