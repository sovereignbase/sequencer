# Reusing canonical anchor coordinates

Status: rejected; `flat-frontiers-raw` restored.

Constructor CPU profiles attribute 42.62% of concurrent constructor self samples
to `anchor_strip`. The function captures the initial canonical Coordinates, then
reloads them inside its fragment loop. Additional mask fragments keep those same
coordinates. The prototype reuses one value copy across the loop, preserving
validity across arena relocation without adding owner state.

All 211,938 checks pass: 22,029 public differential, 78,372 positive-head-chain
future-edit, 108,900 directory stress and 2,637 acknowledgement edge assertions.
Only `anchor_strip` changes in the final linked Wasm. Its body shrinks
2,432→2,350 WAT lines, loads 178→171, stores 38→35. The native linear-stack
frame remains 112 B, while i32 locals increase by three. Vector occurrences
increase 6→8, all copy loads/stores; no SIMD arithmetic or independent SIMD
speedup is established. No independent memory streams are introduced.

Six balanced original words/batch triples compare the parent, an identical-parent
control and the prototype. Concurrent binary create changes −0.43% / −0.18%,
with mixed signs; numeric create −0.46% / +2.13%. Binary concurrent apply changes
+6.51% / +6.74%, with five / four slower pairs. Batch concurrent mixed apply
changes +6.10% / +8.02%, with all six / five pairs slower and paired IQRs
9.13 / 17.03 percentage points. Other apply rows remain mixed. Generated-code
simplification does not establish a meaningful representative runtime benefit.

Wasm shrinks 131,485→131,379 B. Minified ESM shrinks 187,632→187,529 B,
gzip 64,848→64,798 B and Brotli 54,077→54,064 B. Minified CJS shrinks
190,616→190,513 B, gzip 65,201→65,148 B and Brotli 54,378→54,372 B.
Raw Wasm Brotli grows 17 B; final ESM/CJS compressed bundles shrink.
No persistent layout or encoded-data change is introduced.

Rejected before a full-suite acceptance guard: the small artifact reduction does
not justify the unresolved apply observations and absent constructor gain.
Source, glue and distribution were restored. Root official results remain those
of the preceding accepted checkpoint.

Raw files under `temp/encoding_2026_11_29/`: `anchor-coordinate-hoist-target-*`,
`anchor-coordinate-hoist-native.json`, `.wat`, `.symbols`,
`anchor-coordinate-hoist-sizes.json`, and the differential/future/directory/ACK
logs. Commands use the same production build, disassembly, seeded fixtures,
original benchmarks and environment as the [head-chain attempt](head-chain-materialization.md).
No external benchmark or competitive ranking was rerun.
