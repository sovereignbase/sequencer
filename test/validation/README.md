# Validation

| Cases                 | Contract                                                                                                                                    |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| Insertions            | Accept binary Cues and mode-specific Footage; reject malformed shapes, truncated fields and trailing bytes.                                 |
| Byte views            | Reject detached views and Proxy wrappers. Read the actual byte length without application property access.                                  |
| Application values    | Check each supplied Frame and attachment once. Skip missing `undefined` values; validate present `false`, `0`, `""` and `null` attachments. |
| Tuples                | Pass the stable index decoded from Cues to the Footage predicate.                                                                           |
| Text                  | Require string Footage, then call the optional predicate once with the complete string.                                                     |
| Acknowledgements      | Accept complete author and Session frontiers; reject incomplete or overflowing integers.                                                    |
| Gossip                | Require the matching identifier. Reject an invalid entry independently of other entries.                                                    |
| Identifiers           | Accept canonical, unpadded Base64URL encodings of 24 bytes (32 characters). Reject other lengths, padding and non-URL characters.           |
| Batches and Sequences | Reject the whole payload when one field or application value fails, without changing history or acknowledgements.                           |
| Preparation           | Copy and decode Cues once. Continue from decoded records even if a callback overwrites the original bytes or ABI input buffer.              |
| Reentrancy            | Reject a replaced preparation and never apply to a destroyed or reused handle.                                                              |
| Local edits           | Throw on application predicate rejection. Incoming model guards are not used for local edits; constructor state remains trusted.            |

Standalone guards do not apply data. The runtime drops rejected preparations and continues accepted preparations synchronously.

The randomized tests generate valid Insertions, malformed variants, arbitrary application values, arbitrary acknowledgement bytes, and insert/remove/replace batches. A separate acknowledgement grammar classifies random bytes. Editing batches are compared with an ordinary array, replayed remotely, exported and restored.

Each invocation uses a fresh cryptographic seed. Failed properties report their seed, shrinking path and smallest failing input. Replay a reported seed with `SEQUENCER_FUZZ_SEED`.

```powershell
npx vitest run test/validation --coverage.enabled=false
$env:SEQUENCER_FUZZ_SEED = '12345'
npx vitest run test/validation --coverage.enabled=false
```
