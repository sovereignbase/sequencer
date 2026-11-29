# Runtime compatibility

Run `npm run test:compatibility` to build the package and execute the same public-API suite in Node (ESM and CommonJS), Bun, Deno, Edge Runtime, workerd, Chromium, Firefox, and WebKit.

The suite covers local editing, Footage identity, value types, ordered/shuffled/reverse delivery, duplicate apply/merge, concurrent insertion ordering, compaction, large snapshot export, repeated JSON snapshot/hydration, and indexed traversal after hydration. Runtime adapters only load and execute this shared suite; expectations live in `.shared/suite.ts`.

Every runtime also verifies the exported `SequencerError`, its code, message and
`cause`, and the error raised after destruction. Node verifies class identity
against the exports of each package format separately.

Text checks include UTF-16 string Gossip, text Splices and retained string snapshot hydration.
Binary checks cover byte Gossip, batched edits, ACK exchange and byte snapshot hydration.
Attachment checks cover inherited inserts, replacement attachments, acknowledged
deletion, snapshot hydration and batch edits with numeric and binary words.

JSON transport omits absent optional Footage fields, keeping masks as six-field tuples. Active receivers are registered before removals so compaction follows the acknowledgement model.

Bun uses the executable on PATH, including the one installed by CI. If Bun is absent from PATH, the adapter resolves the npm package's executable from its `bin` metadata. Deno uses its installed npm launcher. workerd runs locally through Wrangler's Miniflare dependency. Browsers use Playwright's matching binaries; install them with `npx playwright install` if missing. A missing runtime or browser fails the suite instead of silently skipping its tests.
