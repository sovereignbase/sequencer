[← Return](../README.md)

# What is causal anchoring?

Causal anchoring is the mechanism by which an insertion establishes its
position within a sequence relative to previously observed insertions.

Each insertion has a stable identity and an anchor that identifies a logical
position within another insertion or at the root of the sequence.

By encoding the anchor directly into each insertion, the sequence preserves
causal relationships independently of the order in which insertions are
received.

Unlike an index in a projected view, an anchor remains stable as the sequence
evolves.

Multiple insertions may share the same anchor. Their order is determined
through deterministic conflict resolution.
