# Runtime optimization - 2026-12-19

Five-mode runtime migration and the subsequent memory, data and bundle-size round.
Dict and Value use the existing Tuple storage and convergence rules.

The optimization round retained no measured execution-time, memory, document,
update-size or bundle improvement. Candidates were reverted when performance,
space or compressed-size guards failed or remained inconclusive. Two redundant
C++ expressions were simplified without changing production binaries; five
public MessagePack group regression tests remain.

Final verification of the restored runtime: 608 tests, 342 compatibility checks
across nine runtimes, and typecheck passed. Existing List restart/concurrent
counterexamples are retained separately and remain unfixed.

The measurement ZIPs contain the original migration record and
archive, detailed decisions, all favorable/adverse/incomplete measurements,
source snapshots, manifests, tests, heap graphs, profiles, artifacts and tools.
ZIP paths are relative to the repository root. Every stored source file is
listed with its SHA-256 digest in `archive-manifest.json`.

[details-01](details-01.zip), [details-02](details-02.zip), [details-03](details-03.zip). Extract all ZIPs into the same directory.

Archive verified: 29,632 source files; every member checked against its SHA-256 manifest.
