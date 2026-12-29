# 1.x compatibility

- [Data model](data-model/README.md): frozen MessagePack Gossip and Sequence files,
  checked by SHA-256 and read through the public API.
- [Public API](public-api/README.md): released signatures and behavior, including
  current updates sent to a 1.4.1 peer.

`npm test` runs both. `npm run test:1.x` builds and runs just these checks.
The exact baseline package version and integrity are pinned in `package-lock.json`.
