# Runtime compatibility

`npm run test:compatibility` builds the package and runs one public-API suite in
Node (ESM and CommonJS), Bun, Deno, Edge Runtime, workerd, Chromium, Firefox and
WebKit. Launchers only load and execute [.shared/suite.ts](.shared/suite.ts).

Every runtime checks all five modes: edits, reverse and duplicate Gossip,
snapshot hydration, grouping, rejection, length, frame and Footage reads.
Additional cases cover inherited attachments, application array identity in
Value mode, large lists and UTF-16 text, library errors, original causes and
calls after destruction. Replication uses binary Cues; active Actors are
registered before removals.

Bun uses PATH or its npm package's executable metadata; Deno uses its installed
npm launcher. workerd runs locally through Wrangler's Miniflare dependency.
Browsers use matching Playwright binaries. Missing runtimes fail visibly rather
than silently skipping checks. Results feed the generated HTML test report and
README runtime list.
