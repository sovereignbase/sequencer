# Runtime memory

The estimate counts live native allocator bytes and known JS container slots.
It counts shared Footage arrays once and excludes referenced application values,
including objects, strings and nested arrays in List, Tuple, Dict and Value.
Text contents are counted only when requested, at two bytes per UTF-16 code unit.
Unused linear-memory capacity and JS object headers are outside the estimate.

Tests also verify that removals do not materialize missing Footage, scalar
application arrays do not become library containers, and later edits preserve
earlier snapshots.

Run `npx vitest run test/integration/runtime_memory --coverage.enabled=false`.
