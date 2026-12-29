[← Return](../README.md)

# What is coordinated compaction?

Coordinated compaction is the mechanism by which recorded removals and
the sequence members they reduce can be discarded while preserving
the projected state.

Each author acknowledges the logical time it has observed for
each reducing session.

A reducing session becomes eligible for compaction when all authors
have acknowledged the same logical time within that session.

Compaction eligibility is determined independently for each reducing
session. Retired authors are excluded from this requirement.
