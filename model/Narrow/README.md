# Observed-Remove Register with Deterministic Resolution

### State

Each register maintains a set of active versions, uniquely identified by their `(session, start)` coordinates.

### Operations

- **Write** removes all observed active versions and introduces a new version.
- **Remove** removes all observed active versions.
- **Read** returns the active version with the lexicographically greatest `(session, start)` coordinates, or no value if the register is empty.

A version is observed if it is known to the replica at the time the operation is authored.

### Concurrency

Concurrent writes coexist as active versions. Conflict resolution determines which version is visible without discarding competing versions. A removal affects only the versions observed by its author.

### Data types

| Type  | Structure                                       |
| ----- | ----------------------------------------------- |
| Value | A single register.                              |
| Tuple | An indexed collection of independent registers. |
| Map   | A keyed collection of independent registers.    |

Map keys distinguish between numeric and string identities.
