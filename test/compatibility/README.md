# Runtime compatibility

`npm run test:compatibility` builds the package and runs one public-API suite in
Node.js, Bun and Deno (each with ESM and CommonJS), Edge Runtime, workerd,
Chromium, Firefox and WebKit. Launchers only load and execute
[.shared/suite.ts](.shared/suite.ts). CommonJS cases load the packaged `.cjs`
export through `require()` in the target runtime.

Every runtime checks all five modes: edits, reverse and duplicate Gossip,
snapshot hydration, grouping, rejection, length, frame and Footage reads.
The suite also checks Author retirement, event dispatch and listener removal.
Additional cases cover inherited attachments, application array identity in
Value mode, large lists and UTF-16 text, library errors, original causes and
calls after destruction. Replication uses binary Cues; active Authors are
registered before removals.

Bun uses PATH or its npm package's executable metadata; Deno uses its installed
npm launcher; its CommonJS loader receives read permission for the repository.
workerd runs locally through Wrangler's Miniflare dependency.
Browsers use matching Playwright binaries. Missing runtimes fail visibly rather
than silently skipping checks. Results feed the generated HTML test report and
README runtime table. Per-runtime counts include the containing runtime test and
its public-API subtests, matching Node's overall totals.
The README combines ESM and CommonJS when both pass the same suite; differing
results retain the format-specific counts. JSON and HTML keep both runs separate.
