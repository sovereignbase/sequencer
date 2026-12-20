# Traversal lookup with a proven visible position

Three fresh original List lifecycle CPU profiles attribute 17–24% of insert/remove
sampled API time and about 40% of Frame reads to `Traversal::find`. Replace also
spends about 10–11% there. Sampling is diagnostic, not before/after timing.

The private method already requires a valid visible Frame position. All callers
preserve that precondition: frame reads reject positions at/after length; values
reject empty intervals; insertion at length uses the tail directly; apply repairs
the gate with min(position, length - 1); endpoint repairs run only when nonempty.
Directory sums equal visible Frames, so the rotated position is below the selected
top/super/block weight and must resolve inside its block.

Keep terminal guards and failed-lookup results, but check directory bounds only
when a cursor advances. The selected initial group is already known to exist.
This removes repeated bounds tests on successful stopping steps without making
an internal invariant failure an unbounded walk. No public/input validation changes.
No new algorithm, state,
container, wire format, JS path or compiler flag. No SIMD/ILP/MLP speedup claim:
dependent link loads remain; only redundant branch/load work is removed. Inspect
the final Wasm and test directory mutation, endpoint repair and convergence before
the complete original benchmark guard. A source/archive search found no equivalent
previous removal; prior packed-directory and hash-policy changes are different.

Pending. A fully unchecked private prototype was built but ruled out during the
precondition review before testing or timing; its source/module are separate.
The tested candidate rotates guards to cursor advancement and keeps the linked
walk's existing terminal checks.

Final artifact inspection: exactly one of 136 native function bodies changes,
Traversal.find (function 61), 459 -> 403 B. Every other body and every non-code
Wasm section is byte-identical. No SIMD/ILP/MLP transformation is claimed.
Published raw ESM/CJS -87 B, minified -73 B, min+gzip -18/-15 B; their Brotli
outputs shrink or match. Unminified consumer bundles grow 41 B (+23/+29 B gzip),
while consumer minified/gzip/Brotli outputs all shrink; retain these countermetrics.
All 45 complete packet/snapshot/Footage digests and three matched live-capacity
memory probes are exact. Full public verification passes 615 tests and 342
compatibility checks with no skips. The root/frozen candidate modules match.

## Decision: rejected

Five matched List lifecycle pairs contain 228 timing rows: 52 pooled medians
improve more than 5%, 60 worsen more than 5%. Two rows are adverse in all five
pairs: down20k Frame.head (+45.08% paired median, 23.25 pp IQR) and up15k create
(+6.79%, 16.22 pp IQR). Larger Frame.random lookups do not establish the proposed
general speedup. These are observed mixed results, not a causal explanation for
every unrelated timing change. All 108 fixed List space rows match exactly.

Reject rather than retain an unresolved execution-time tradeoff for this small
code-size reduction. Four complete 14-suite pairs, the fifth complete List
lifecycle pair and every completed/partial remaining observation are retained.
The remaining controller was deliberately stopped after this rejection; no
five-complete-full-pair claim is made. Frozen source hashes were reverified
(240 files), and only the installed traversal prototype was guard-restored.
The rebuilt root runtime matches the verified baseline source/module exactly.
All 14 final benchmark suites completed with their default three runs on the
restored runtime at 2026-12-20T14:37:22Z. Fresh JSON/Markdown reports and the root
README were verified to match this final run. No optimization remains accepted.
