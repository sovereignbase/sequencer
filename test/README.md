# Test suites

Choose a suite by the behavior being changed. Convergence cases are grouped by their primary contract; each group links to scenarios that also exercise that contract elsewhere.

| Suite                                           | Scope                                                                                         | Run from the repository root                              |
| ----------------------------------------------- | --------------------------------------------------------------------------------------------- | --------------------------------------------------------- |
| [Projection](Projection/README.md)              | Mode-specific public methods, events, validation, and Footage identity.                       | `npm run test:projection`                                 |
| [Convergence](invariants/convergence/README.md) | Editing semantics, canonical anchors, causality, ordering, masks, traversal, and persistence. | `npm run test:convergence`                                |
| [Integration](integration/README.md)            | Browser execution, peer-to-peer fanout, and WebSocket delivery.                               | `npm run test:integration`                                |
| [Stress](stress/README.md)                      | Replayable generated concurrent editing histories.                                            | `npm run test:stress` after a package build               |
| [Compatibility](compatibility/README.md)        | One shared public-API suite across runtimes and browsers.                                     | `npm run test:compatibility`                              |
| [Validation](validation/README.md)              | Incoming Cues, application predicates, atomic rejection and randomized payloads.              | `npx vitest run test/validation --coverage.enabled=false` |

## Full verification

`index.ts` is the test entry point and owns the generated README test text.
`compatibility/index.ts` owns the runtime table's text and display names.

`npm test` runs every suite in both production and combined ASan/LSan/UBSan builds.
Each build compiles the package, typechecks, applies the same 100% coverage
thresholds and runs all runtime compatibility checks even if Vitest fails.
See [the two build runners](.runWith/README.md) for individual commands, fatal
sanitizer checks and separate reports. README statistics and Codecov use production
coverage. The [Vitest report](../docs/tests/) opens the generated test results.

## Convergence contracts

| Contract                                                    | Fundamental expectation                                                                        |
| ----------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| [Anchoring](invariants/convergence/anchoring/README.md)     | Canonical anchors retain their original coordinate space; local boundaries reproduce remotely. |
| [Causality](invariants/convergence/causality/README.md)     | Dependants remain invisible until their canonical parent can be resolved.                      |
| [Compaction](invariants/convergence/compaction/README.md)   | Eligible masks and deleted Footage disappear; hydration preserves visible order.               |
| [Delivery](invariants/convergence/delivery/README.md)       | The same valid operation set resolves to the same visible content across delivery orders.      |
| [Editing](invariants/convergence/editing/README.md)         | Local insert/remove/replace results match intended edits and remotely applied Gossip.          |
| [Masking](invariants/convergence/masking/README.md)         | Removals affect their original targets once and preserve concurrent insertions.                |
| [Ordering](invariants/convergence/ordering/README.md)       | Same-anchor competitors have deterministic order and keep complete causal subtrees.            |
| [Persistence](invariants/convergence/persistence/README.md) | Sequence export, hydration, restart, and retained-identity redelivery preserve visible order.  |
| [Projection](invariants/convergence/projection/README.md)   | Head, tail, gates, and jumps resolve the correct visible Frames.                               |

## Test conventions

Local positions stay within the documented valid ranges. Constructor Sequences are trusted input; runtime validation expectations belong to `apply` and `merge`.

Register every active Author before removals, including Authors whose history is delayed. Compaction ACKs must report the same complete removal Session frontier for all active Authors. Missing or unequal claims retain masks; unanimous complete claims remove eligible masks, deleted Footage and compacted Session claims. Preserve Author membership. Do not fabricate an older local ACK to compact a prefix, require unregistered offline anchors to survive compaction, or change mask-absence assertions into mask-retention assertions. See [the model contract](../INTERNALS.md#authors-and-acknowledgements).

Projection tests exercise public methods and wire types with fresh fast-check inputs. Convergence regressions also use fixed canonical coordinates to reproduce boundary cases. Different delivery orders reuse the same authored operations.

Shared fixtures and transport setup live in [.helpers](.helpers/README.md). Scenario descriptions stay beside their tests as `README.md` and `test.ts`. Add a regression under its primary contract and link related contracts from the group index.
