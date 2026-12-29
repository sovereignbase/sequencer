[← Return](../README.md)

# What is deterministic conflict resolution?

Deterministic conflict resolution is the mechanism by which insertions
sharing the same causal anchor are consistently ordered across replicas.

In Sequencer's CRDT model, insertions are compared by their effect on the sequence length
(increasing or reducing), session identifier (a pseudorandom positive
32-bit integer) and logical start time (an unsigned 32-bit integer),
in that order.

- Increasing insertions precede reducing insertions.
- A higher session identifier takes precedence.
- Within the same session, a higher logical start time takes precedence.

This establishes a consistent projected order regardless of the order in
which insertions are received or stored.
