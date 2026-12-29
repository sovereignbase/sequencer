# Tuple convergence

[Convergence](../README.md) · [test.ts](test.ts)

Each stable index displays the greatest active `(session, start)` identity.
Losing versions remain available until explicitly removed. Local removal targets
every observed version; unseen concurrent versions survive.

The same competition and observed-removal cases run for Tuple, Dict and Value.

Cases cover reordered and duplicate delivery, removal before insertion,
replacement, packed snapshots, restart, merge and acknowledged compaction.
Compaction removes eligible masks and deleted versions while preserving indices
and Author membership.
Snapshot records follow version admission order; stable indices and retained
version identities determine their meaning across delivery orders.

Removing a winner promotes the greatest surviving candidate; removing all observed
candidates also clears hidden versions in fixed and dynamic tuples.
