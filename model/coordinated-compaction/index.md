[← Return](../README.md)

# What is coordinated compaction?

Coordinated compaction is the mechanism by which recorded removals and
the sequence members they reduce can be discarded while preserving
the projected state.

Each recorded author acknowledges the logical time it has observed
for each reducing session.

A reducing session becomes eligible for compaction when all recorded
authors have acknowledged the same logical time within that session.

Compaction eligibility is determined independently for each reducing
session.

Retiring an author excludes it from coordination for the lifetime of
the projection. The author is omitted from the exported author list
and may be recorded again in subsequent projections if encountered
in incoming traffic.
