# Sequencer CRDT Model

## A Sequence with Idempotent Insertions, Causal Anchoring, Recorded Removals, Deterministic Conflict Resolution, and Coordinated Compaction

Sequencer provides three views of the same underlying CRDT model.

- **Whole view** — Projects all active members of a sequence in causal order with deterministic conflict resolution.
- **Partial view** — Projects a subset of active sequence members according to a deterministic selection rule.
- **Grouped view** — Projects multiple sequences, each with a stable, unique identity, as part of a single data structure.

| View    | Data structures |
| ------- | --------------- |
| Whole   | Text, List      |
| Partial | Value, Set      |
| Grouped | Tuple, Map      |

## Learn more

### Mechanisms

#### [What is an idempotent insertion?](./idempotent-insertion/index.md)

#### [What is causal anchoring?](./causal-anchoring/index.md)

#### [What is a recorded removal?](./recorded-removal/index.md)

#### [What is deterministic conflict resolution?](./deterministic-conflict-resolution/index.md)

#### [What is coordinated compaction?](./coordinated-compaction/index.md)
