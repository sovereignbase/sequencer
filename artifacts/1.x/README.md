# 1.x wire artifacts

Each `.msgpack` file contains an actual Gossip or Sequence payload produced by
the version named in its directory. Binary words remain MessagePack binary
values. Numeric words remain arrays. Application data uses MessagePack-compatible
values. Absent Footage is tested by omitting it from Insertions.

The 1.4.1 files were captured from commit
`b02a083393b9884827430ad753ad214962d21129`, the successful CI commit for that release.

[`test/1.x/data-model`](../../test/1.x/data-model) checks the expected SHA-256
sum of every file before decoding it and verifies its meaning through the public
API. It also checks that the 1.4.1 runtime can read current exports.

Existing files and their expected hashes are immutable throughout 1.x.
New features may add artifacts under their own version directory.
`npm run artifacts` captures the current version and refuses to replace an
existing test catalog. Tests and CI never regenerate these files.
