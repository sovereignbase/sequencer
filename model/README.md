## Causally Anchored Sequence with Deterministic Conflict Resolution

Sequencer provides three views of the same underlying CRDT model.

- **Whole view** — Resolves all active members of a sequence in causal order with deterministic conflict resolution.
- **Partial view** — Resolves a single causally latest active member of a sequence with deterministic conflict resolution.
- **Grouped view** — Combines multiple partial views, each associated with a stable identity.

| View    | Data structures |
| ------- | --------------- |
| Whole   | Text, List      |
| Partial | Value           |
| Grouped | Tuple, Map      |
