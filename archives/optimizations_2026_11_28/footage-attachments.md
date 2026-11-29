# Investigation decisions

The checkpoint retains the simplified Footage attachment model (`immutable4`).
It does not retain later speculative tuning. The complete chronological notes
are `complete-investigation-notes.md` inside the added evidence archives.

| Experiment                                              | Result                                                                       | Decision                |
| ------------------------------------------------------- | ---------------------------------------------------------------------------- | ----------------------- |
| Separate snapshot native entry or JS reader             | Cold improvements, unresolved warm losses                                    | Reverted                |
| Conditional compaction bookkeeping                      | Other API and tuple losses                                                   | Reverted                |
| Native format outlining and linker thresholds           | Cold gains, checkpoint/steady-state losses                                   | Reverted                |
| Conditional attachment property on hydration            | About 40 B less retained heap per ordinary instance; timing flags remained   | Reverted                |
| Reuse the initial binding array                         | Small-instance retained heap increased                                       | Reverted                |
| Removal output reservation                              | Target gains with unresolved full-suite losses                               | Reverted                |
| Coalesce shared value spans                             | Large shared-read gains, other read losses                                   | Reverted                |
| Packed exact-size hydration arrays                      | About 40 B less per instance; repeated apply regressions                     | Reverted                |
| Exact-size Splice result arrays                         | About 128 B less per retained single-Splice result; unresolved timing losses | Reverted                |
| Extract optional attachment work from the common reader | Smaller V8 bytecode, inconsistent timing benefit                             | Reverted                |
| Skip ownership revocation for shorter canonical spans   | Incorrect with partially provided Footage                                    | Rejected                |
| Skip an already-revoked ownership walk                  | Small target gains; full guard remained mixed                                | Reverted for checkpoint |

## Snapshot isolation

Canonical Frame extent does not determine the length of the supplied Footage.
A valid four-Frame Insertion can have only three provided values. After removing
the missing suffix, a three-value snapshot can share its binding even while the
live canonical Insertion still has extent four. Skipping ownership revocation
from that extent comparison lets a later removal mutate the exported snapshot.
Numeric and binary public tests now cover this case and retained full/shortened
snapshots after further edits. The original ownership rule is preserved.

## Measurement limits

The final measured checkpoint covers five runs of all seven local suites.
Candidate diffs retain all 799 timing and 334 estimated size/memory rows rather
than just aggregate gains. Additional throughput space observations, focused
tests and CPU/Wasm/V8 diagnostics remain in the evidence archives.

The external four-workload investigation measured the pre-feature build and a
subsequently rejected candidate, with all four competitors and three runs each.
It is diagnostic context, not a ranking of the selected checkpoint. Each
Sequencer subprocess records its exact imported build; the external checkout,
factories and workloads are unchanged. Rounded millisecond values and unresolved
RSS observations cannot establish precise relative costs or memory ranks.

Interrupting one shell left its Node driver alive. Its subsequent overlapping
ownership timings are invalid and excluded. Clean rechecks have unique labels
and an exclusive timing-series lock. Some first-version ownership diagnostic
baseline filenames were reused; incomplete data is not used for acceptance.
All exclusions, remaining raw files and complete notes are retained.

SIMD, ILP and MLP analysis and production-Wasm inspection are recorded per native
experiment. No parallelism gain is claimed for an unchanged native body or a
JavaScript allocation change. Failed experiments remain documented so they are
not repeated as if untested.
