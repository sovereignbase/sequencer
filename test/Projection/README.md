# Projection

[All suites](../README.md)

Each method has its own test file. Expectations come first; fixtures and generators follow them.

| Methods                                      | Contract                                                                                                                                    |
| -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `constructor`, `length`, `destroy`, `retire` | Mode configuration, lifetime, capacity and Author membership.                                                                                |
| `frame`, `footage`, `attachments`            | Values, keys and optional attachments in each mode.                                                                                         |
| `insert`, `remove`, `replace`                | Local edits match independent list, text, tuple, dictionary and scalar models. Invalid inputs throw before changing content.                |
| `apply`, `merge`, `sequence`                 | Replication, atomic rejection, original violation payloads, snapshots and acknowledged compaction.                                          |
| `group`, events                              | Immediate changes, packed Gossip, MessagePack round trips, the first-edit `batchFor` deadline and flushing before destruction.              |
| Convergence                                  | Concurrent edits, partial delivery, restart, duplicate and reordered packets converge in every mode. Change events reproduce the same view. |

Fast-check uses fresh inputs and seeds on every run. Failed properties print the seed, shrinking path and smallest failing input.

```powershell
npm run test:projection
```
