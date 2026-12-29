# Sequencer CRDT Model

## Causally Anchored Sequence with Deterministic Conflict Resolution

Sequencer provides three views of the same underlying CRDT model.

- **Whole view** — Projects all active members of a sequence in causal order with deterministic conflict resolution.
- **Partial view** — Projects a subset of active members according to a deterministic selection rule.
- **Grouped view** — Groups multiple partial views, each associated with a stable unique identity, within a single concept.

| View    | Data structures |
| ------- | --------------- |
| Whole   | Text, List      |
| Partial | Value, Set      |
| Grouped | Tuple, Map      |
