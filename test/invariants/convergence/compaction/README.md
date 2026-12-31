# Compaction

[Convergence](../README.md) · [All suites](../../README.md)

Snapshots omit fully removed Footage and redundant coordinate representation.
Original identities, anchors and removals remain available for delayed edits.
Hydration preserves visible content and child ordering.

| Scenario                                                                                                         | Expectation                                                                 | Test                                                                 |
| :--------------------------------------------------------------------------------------------------------------- | :-------------------------------------------------------------------------- | :------------------------------------------------------------------- |
| [projection_equivalence_before_and_after_hydration](projection_equivalence_before_and_after_hydration/README.md) | Removals and overlapping masks preserve hydrated values and later edits.    | [test.ts](projection_equivalence_before_and_after_hydration/test.ts) |
| [snapshot_compaction](snapshot_compaction/README.md)                                                             | Tombstones omit deleted content while accepting offline edits in all modes. | [test.ts](snapshot_compaction/test.ts)                               |
