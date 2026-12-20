# Runtime optimization — 2026-12-20

Two convergence fixes remain: delayed suffixes preserve masked descendants, and
interior insertion boundaries work independently of Session ordering. The mode
benchmark/report changes requested for this round remain.

No performance optimization was retained. The canonical-index walk improved
scale-down tail replacement by about 47%, but growth tail replacement slowed
5–8% in controlled runs. Shared rejection cleanup did not establish an apply
benefit and regressed other measurements. All positive and negative results,
stopped runs, source snapshots, profiles and decisions are preserved.

The final restored runtime passed 614 tests and 342 compatibility checks.
All 14 benchmark suites ran with their default three runs and regenerated the
root README. No 100k hot-path or 1k checkpoint target-completion claim is made.

[details-01](details-01.zip), [details-02](details-02.zip). Extract all parts into the same empty directory. Paths are relative to
the repository root; the embedded manifest contains SHA-256 for all 10,434
members. Every member was verified. Rebuildable compiler caches are omitted.
