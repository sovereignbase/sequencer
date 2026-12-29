# WebSocket fanout

Three Chromium pages start from the same Sequence with all editing Authors
registered. A stateless WebSocket relay forwards MessagePack Gossip packets to
the other two peers. The relay has no document state or conflict resolution.

Each mode runs independently. Every peer authors four edits on its own timer;
ordered modes use inserts, replacements and half-open removals. Each peer must
send four packets, receive eight, report no violations and expose the same
final content. Binary Cues survive the transport without array coercion.

Run `npm run test:integration`. Playwright loads a bundle of the current source
and the test serializer into each page.
