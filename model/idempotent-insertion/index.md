[← Return](../README.md)

# What is an idempotent insertion?

An insertion is idempotent if applying it multiple times has the same
effect on the sequence as applying it once.

Each insertion has a stable identity that allows replicas to recognize
previously applied insertions and prevent duplicate effects.

Reducing insertions target the stable identity of an increasing insertion
and a range within its logical timeline. Even distinct reducing insertions
targeting overlapping ranges can reduce each sequence member only once.

This property applies to both increasing and reducing insertions.
