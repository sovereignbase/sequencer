# Outlining block splits

Status: rejected before timing; restored to `bounded-text-cold`.

Fresh original batch-apply profiles attribute up to 31% of sampled API CPU to
`Traversal::insert`. Its final linked body has 1,855 WAT lines, 19 local
registers and a 16-byte stack frame, including the infrequent block split.
`Traversal::split` is absent as a separate linked symbol.

Hypothesis: preserve `split` as a separate noinline function so ordinary directory
insertions do not share its register and stack requirements. The single attribute
changes neither algorithm nor state. The compiler may then inline the smaller
ordinary insertion path into callers; final Wasm inspection must establish what
actually happens before any performance claim. Additional call overhead during
splits is the main risk, especially for random insertion and replicated editing.

This removes unnecessary hot-path work rather than adding SIMD, ILP or MLP.
Existing prefix SIMD and pointer dependencies should be unchanged; no new
parallelism claim is intended. No allocation, format, ordering, ACK, attachment
or public API change is intended. Earlier sequence outlining and bidirectional
lookup experiments are separate and do not establish this hypothesis.

The preceding complete five-pair suite retains the fresh unchanged baseline as
`block-position-full-bounded-text-cold-*`; the candidate from that experiment is
rejected. Targeted baseline lifecycle/batch runs are also retained separately as
`position-target-baseline-*`. Collect matched fresh candidate/control pairs,
retain every row, and require the complete guard before acceptance. Production
benchmark methods, warmups, workloads and flags remain unchanged.

## Generated-code decision

All 503 tests, typecheck and 22,029 differential assertions pass, but final
linked Wasm does not preserve the intended function boundary. `split` remains
inlined into `insert` after the complete toolchain. The latter grows from
1,855 to 1,884 WAT lines and from 79 to 86 static loads; stores and existing
SIMD counts are unchanged. Raw Wasm grows 36 B, from 132,748 to 132,784 B.

The intended transformation is absent, so no timing win is claimed and no new
full-suite series is justified. The attribute and generated artifacts are
restored to the accepted build. No compiler flags, exports or dummy call sites
are introduced to force the boundary. Evidence: `outline-block-split-codegen.*`,
`outline-block-split.wat`, `outline-block-split-tests.log`,
`outline-block-split-differential.log`.
