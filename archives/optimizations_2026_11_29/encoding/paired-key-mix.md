# Paired-key mixing

Fresh profiles of the accepted `attached-string-slice` checkpoint place 11.07%
of all constructor samples in `IdentityTable<true>::set`; inspector setup accounts
for 24.25% and is not API work. Snapshot export remains predominantly native.
The paired table computes three dependent multiplies for each placement, with
two avalanche rounds after combining Session and start. Exact key comparisons
already resolve collisions.

Hypothesis: retain one avalanche round for paired Session/start identities,
shortening address generation without changing keys, probing, growth, storage,
canonical coordinates or iteration order. Preserve the existing one-word mixer.
No hash-security or collision-free guarantee is introduced or assumed.

A structural probe screen uses the same keys and missing-key queries for both
mixers: 6,000 entries in 8,192 slots, five seed Sessions and eight distributions.
This is not a timing benchmark or proof of a runtime improvement. Average
insertion probes change 2.391 → 1.972 for unit starts, 2.388 → 2.165 for
two-step starts, 2.339 → 2.322 for 33-step starts and 2.270 → 1.752 for wide
starts. Random paired starts worsen 2.365 → 2.414 and missing-key probes
7.441 → 7.902; representative random workloads therefore require measurement.
Sequential one-word identifiers worsen 2.230 → 2.409, so their mixer is retained.
The initial diagnostic generated different missing queries for the two mixers;
this was corrected and rerun before recording these results. Raw final rows are
`hash-probes.json` and `hash-probes.log`.

History identifies the current mixer introduction at `ec3d9c1d`; no equivalent
failed mixer is found in the accessible archive summaries. Previous packed-key,
inline-table and one-slot experiments retained this hash and are separate,
rejected changes. Fresh complete baseline: all seven official default-three-run
suites for `attached-string-slice`, completed 2026-12-01 02:56 UTC. Five additional
unchanged original words-suite controls are `paired-hash-before-*`.

This is a scalar address-generation change. SIMD cannot combine independent
keys within a single lookup, and linear probing remains a dependent load chain.
The intended improvement is deleting a multiply and XOR/shift dependency, not
new SIMD, ILP streams or MLP. Final production Wasm must confirm the deletion;
correctness, public differential checks, artifact sizes, targeted matched runs
and the complete seven-suite guard determine retention.

## First generated result

`paired-one-round` passes 503 tests at 100% TS coverage, typecheck, 22,029 exact
public-API comparisons and 108,900 long-history assertions. A temporary direct
table check covers full uint32 keys/values, replacement, reserve, moves and
release; live native allocation returns from zero to zero. It omits the prior
diagnostic's unsupported mutation of a moved-from table before reassignment;
no production test or supported expectation is changed. Both table objects
remain 12 B.

Final linked Wasm shortens 17 common functions without adding a function or
call. Paired setter WAT lines decrease 311 → 289 with the same 18 loads and
four stores. Apply decreases 4,587 → 4,521 lines, sequence 13,469 → 13,359,
scalar value 312 → 301 and range values 865 → 854. Their call boundaries are
preserved. One-word table function bodies do not change. No vector or parallel
memory improvement is claimed.

Wasm shrinks 132,748 → 132,133 B (−615 B). Minified ESM shrinks
189,253 → 188,427 B (−826 B), gzip 65,517 → 65,463 B (−54 B), while Brotli
grows 54,529 → 54,544 B (+15 B). Minified CommonJS shrinks 192,237 → 191,411 B
(−826 B), gzip 65,870 → 65,820 B (−50 B), Brotli 54,887 → 54,848 B (−39 B).
The same compiler and compression settings are used. Targeted paired API
measurements are running; these size and code-generation results are not an
acceptance decision.

## Decision: revert

Five fresh original words-suite pairs do not establish the targeted constructor
gain. Binary random create changes −0.50% by medians but +3.56% paired (IQR
3.35 points), slower in four pairs. Numeric random create is +6.79% by medians
and −0.02% paired (IQR 17.72 points). Binary prepend create improves −2.91%
(paired −7.09%, IQR 10.25 points), every pair faster, while numeric prepend
create is +9.00%, slower in four pairs. Numeric concurrent create is −1.49%
(paired −7.25%, IQR 1.95 points); binary concurrent create −1.22%, mixed.

Numeric append load is +20.02% (paired +36.40%, IQR 27.80 points), slower in
all five pairs; binary append load is +20.02% (paired +14.83%, IQR 5.48 points),
slower in four pairs. These include MessagePack decoding and do not establish
that the hash computation itself causes that loss. All raw samples and 48
original words timing rows remain available.

The probe and generated-instruction improvements are insufficient for a clear
representative runtime benefit. Restore the original mixer and generated Wasm;
do not spend a complete seven-suite acceptance guard on this unresolved small
target result. No full-suite acceptance or memory improvement is claimed. The
frozen candidate, native checks, disassembly, sizes and targeted controls are
retained for future investigation.
