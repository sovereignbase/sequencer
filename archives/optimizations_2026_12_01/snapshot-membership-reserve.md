# Snapshot Actor membership

Fixture labels `1/5/16` count the local Actor plus `0/4/15` other Actors
explicitly admitted through Gossip. Positive insertion does not register the
local Actor for acknowledgement membership. The actual snapshot membership
counts are therefore **0/4/15**, not 1/5/16. All paired inputs and snapshot
hashes are unchanged; interpret the historical labels below with this mapping.
The focused helper descriptions originally omitted this distinction.

## Hypothesis

The accepted `in-place-snapshot` public constructor profiles attribute
25.61%/26.62% of five/sixteen-Actor constructor samples to
`FrontierTable::observe`, including 9.72%/13.92% under one-word identity-table
insertion. These inclusive percentages overlap; they must not be added.
The fixture uses the real public API with registered Actors, an eight-character
string, a binary snapshot and constructor-only profile ancestry.

`Projection::hydrate` receives the complete parsed frontier list, but admits
Actors one at a time into an initially empty membership hash table. The table
can therefore allocate and rehash earlier membership entries repeatedly.
Hypothesis: reserve membership once from the already available frontier count,
then run exactly the existing observation loop. Canonical snapshots contain
one frontier per active Actor. No report, admission order, lookup, retirement,
claim or compaction rule changes. Arbitrary repeated input still follows the
same observation rules; reservation does not constitute validation.

This differs from the rejected parser-frontier reservation: it avoids growth
of the persistent membership hash table, not the temporary parsed-frontier
vector. It also differs from the rejected contiguous/ordinal ACK rewrites:
retain the existing hash tables, claims, cache, fields and object layout.
Do not reserve the Actor vector or change its capacity policy in this attempt.

Baseline: accepted source, unchanged Node/compiler/flags and benchmark code.
Six fresh complete parent/control runs have just finished in the parser-boundary
comparison. Retain a fresh focused parent measurement before editing, then
matched focused pairs and the complete seven-suite guard if promising.
Check one/five/sixteen Actors, numeric/binary original words constructors,
single-owner native allocation, generated Wasm and bundle size. Preserve all
503 tests, typecheck, differential, long-history and ACK edge checks.

Expected effect is fewer allocations and reinsertion probes during hydration,
not a new SIMD kernel. Existing zero initialization and hash-table algorithms
remain; inspect actual linked code. Removing repeated allocation/hash work may
shorten dependency chains, but no new ILP, MLP or SIMD improvement is assumed.
No additional per-owner state or wire-format changes are proposed.

## First implementation

One native `reserve` method forwards to the existing membership table and one
hydration call uses the parsed frontier count. No other table policy changes.
All 503 tests (100% TypeScript coverage), typecheck, 22,029 differential,
108,900 long-history and 2,637 ACK edge assertions pass.

Linked Wasm outlines the existing one-word identity-table reservation because
it now has a second caller. Its insertion body shrinks 476 → 265 WAT lines,
static loads 16 → 12 and stores 6 → 3; the separately shared reservation has
240 lines, six loads and three stores. These static counts describe code moved
out of the growth path, not eliminated work on every operation. The dispatcher
has one additional static load and unchanged stores/vector counts. No new SIMD
kernel or independent memory streams are introduced.

Raw Wasm 132,807 → 132,837 B (+30); minified ESM 189,386 → 189,417 B and
CommonJS 192,370 → 192,401 B (+31 each). Gzip decreases 65,571 → 65,548 B
and 65,924 → 65,902 B (−23/−22). Brotli decreases 54,588 → 54,525 B and
54,898 → 54,815 B (−63/−83). Generated artifacts, symbol tables and disassembly
are retained under `temp/encoding_2026_11_29/reserved-snapshot-membership.*`.
Inspection uses production Release linking and `wasm-dis INPUT -o OUTPUT`;
`snapshot-membership-native` records per-function code and call changes.

Six balanced 50,000-call focused triples: one/five/sixteen-Actor constructor
medians change +5.94%/−2.37%/−7.82% against the parent and
−2.02%/−6.29%/−4.17% against its identical-code control. Sixteen-Actor paired
medians are −6.63%/−6.17%, paired IQR 11.50/8.83 percentage points, with
five of six pairs faster against each control. One Actor remains mixed, with
parent paired median +0.13% despite its +5.94% independent-median difference.
No universal constructor speedup is established.

The focused sequence visits Actor counts in alternating order within each
process. Its five-Actor native delta is 472 → 472/488 B depending on fixture
order; sixteen Actors 720/736 → 712/736 B. Do not treat this as new object
fields or a proven universal memory increase. A separate diagnostic isolates
exactly one live owner and one Actor fixture per fresh process/runtime:
one/five/sixteen Actors all have identical parent/candidate allocation deltas,
both without warmup (424/512/744 B) and after 64 warmups (376/480/712 B).
Destroyed-owner deltas also match. These are native allocator deltas including
legitimate first-call caches, not requested-field byte counts or RSS claims.
Raw `snapshot-membership-owner-*` reports retain before/live/after values.

The six-triple original words suite remains mixed: binary prepend creation is
+7.56%/+6.30%, five slower pairs against each control; other constructors vary.
Numeric prepend creation is +14.85%/+16.48%, four/six slower pairs. These flags
remain unresolved. Next run the complete original seven-suite six-pair guard
with fresh parent processes and alternating order; no acceptance from the
sixteen-Actor diagnostic alone. Use six complete pairs so each build runs first
exactly three times; the complete paired parent remains the acceptance baseline.

## Complete six-pair guard

All seven suites finish: 1,133 rows, including 799 timings and 334 space
measurements. Timing medians: 145 improve over 5%, 179 slow over 5%. No measured
space value increases. Lifecycle creation is −3.65%, apply −1.29%, removals
−3.01% to −6.67%, replacements −2.20% to −4.98%, and export +0.20%. These
mixed measurements are not an all-row speedup claim.

Four rows exceed 5% with every pair slower:

| Row                               | Median difference | Paired median | Paired IQR |
| --------------------------------- | ----------------: | ------------: | ---------: |
| 15,000 apply.duplicateReplace     |           +10.49% |       +11.95% |    1.76 pp |
| 5,000 merge.insert                |            +7.87% |        +9.66% |   14.42 pp |
| Projection size 2 create.sequence |            +5.68% |        +5.67% |    6.88 pp |
| Projection size 2 sequence        |            +7.48% |        +7.40% |    6.48 pp |

All raw rows and near-consistent flags remain in the full JSON comparison;
four is the count of all-six flags, not the count of slower medians. Investigate
the two throughput sizes using every original method and fresh identical-code
controls, the small Projection rows using the original default three-run tuple
CLI at sizes 2 and 4, and the near-consistent text flags at 65,536/million-Frame
sizes. Then independently repeat the focused constructor target. These checks
are sequential and keep the original benchmark code and public library paths.
No acceptance or independent causal-regression claim yet.

## Focused followups and bulk-only refinement

The six fresh 78-row throughput triples do not repeat either original flag:
5,000 merge.insert +1.24%/+0.10% against parent/control, paired +2.91%/+1.74%,
four/three slower pairs. 15,000 apply.duplicateReplace is −22.39%/−4.60%,
paired −17.34%/−4.84%, two slower pairs against each. One-control flags and all
raw distributions remain available, including a new values.tail flag.

The original default-three-run tuple check covers 44 cases. Projection size 2
sequence is −2.61%/−1.05%, mixed four/three slower pairs. Its constructor
remains +6.80%/+6.89%, paired +4.83%/+4.71%, four slower pairs against each
control. The size-4 Projection rows remain mixed. A new tuple/4/sequence flag
is +5.57% against the parent but not all-six against the identical-code control.
Thus absence of a shared all-six flag does not settle the constructor concern.

The six original two-size text triples cover 76 cases. The original 65,536
array-values and million-string replace/concurrent flags fail to repeat against
both controls. A new million-array edited-text export flag is +10.57% against
the parent, but not all-six against the control. Retain it and the mixed cases.

Independent repeated focused constructor triples confirm the target: actual
four-member snapshots −3.76%/−7.87%, all-six/five pairs faster; actual fifteen
members −8.47%/−14.06%, all six faster against both controls. Paired medians
−4.16%/−10.34% and −7.77%/−13.66%; paired IQRs 3.82/6.22 and 2.20/2.57 pp.
Zero-member fixtures remain mixed (+2.42%/−3.32%). Separately measure snapshots
with exactly 1/5/16 registered members, asserting the actual compact header
count before timing; do not pool these different fixtures with old labels.

Final Wasm inspection identifies a concrete avoidable call: hydrate invokes the
outlined reservation helper before checking whether the frontier vector is
empty. Its internal zero-capacity check occurs after entering the callee.
Next isolated refinement calls reservation only when more than one frontier is
present. Zero/one-member snapshots have no intermediate membership rehashes to
eliminate. The existing per-entry growth still handles them, while bulk
snapshots retain the original one-time reservation. No format, field, capacity
policy or observation rule changes. Inspect the final linked guard and compare
the three source variants before any acceptance.

## Bulk-only candidate

`bulk-snapshot-membership` changes only the hydration call condition relative to
the first version. Final Wasm has `i32.ge_u(count, 2)` before the reservation
call; no call is taken for zero/one member. Only `runtime_dispatch` changes in
the normalized comparison with the first version (9,511 → 9,534 WAT lines,
same 521 loads, 407 stores and 150 vector occurrences). The shared reservation
and insertion bodies are unchanged. This is branch/call removal on small
snapshots, not new SIMD or independent memory streams.
Existing table initialization remains one `memory.fill` in linked Wasm: it moves
from the old inlined insertion body to the shared reservation body. The absence
of explicit vector instructions does not imply a scalar clearing loop. The
single 64-bit store is retained for reinserted one-word identity slots.

All 503 tests, 100% TypeScript coverage, typecheck, 22,029 differential,
108,900 long-history and 2,637 ACK edge assertions pass. Raw Wasm 132,865 B
(+58 against the accepted parent); minified ESM/CJS 189,448/192,432 B (+62).
Gzip 65,560/65,913 B (−11 each); Brotli 54,583/54,841 B (−5/−57).

Six fresh triples compare accepted parent, first version and bulk-only version.
For actual 0/4/15 registered members, parent median differences are
+2.28%/−8.91%/−12.49%, paired −3.94%/−10.19%/−9.78%, with two/zero/zero
slower pairs. Against the first version: +0.13%/−7.95%/−5.11%, one/one/two
slower pairs. The zero-member independent and paired medians disagree, so it
remains mixed. For exactly 1/5/16 registered members, parent differences are
−5.88%/−3.83%/−7.33%, paired −1.45%/−8.16%/−12.03%, two/two/one slower
pairs. Against the first version: −0.09%/−8.37%/+4.59%, two/one/three slower
pairs. Actual membership is asserted from the compact snapshot header before
timing. Different membership fixtures are kept separate.

These are targeted results. The default-three-run tuple comparison and the
complete original suite are still required before acceptance.

The six fresh original-default-three-run tuple triples cover 44 rows. Against
the accepted parent, Projection size 2 constructor is now +0.96% (paired
+1.99%, IQR 6.47 pp, four slower pairs), versus +6.80% in the previous
independent check. Size 4 constructor is +1.84%, paired +2.83%, four slower.
Against the first version they are −1.39%/−1.61%, mixed three/two slower.
Projection export differences remain mixed (+3.86%/+1.88% against parent).
One new parent-only all-six flag is Projection/4/batch.insert +5.29%, paired
+4.25%, IQR 4.81 pp; no all-six flag appears against the first version. This
flag is not dismissed. Next collect six complete seven-suite matched triples
with the accepted parent and a fresh identical-code control.

## Decision: neither reservation variant retained

The bulk-only complete six-triple guard finishes with 1,133 rows and no space
increase. Of 799 timing medians, 97 improve over 5% and 153 slow against the
parent; 121 improve and 165 slow against its identical-code control. No row
exceeds 5% and is slower in all six pairs against both controls. This does not
settle the result: the full distributions contain unresolved directional
differences and the representative benefit remains insufficient.

Lifecycle construction is +0.89%/+0.33%, export +0.39%/−0.84%, removal-head
+6.84%/+4.52%, and value-head +5.01%/+4.99% against parent/control. The 5%
boundary does not turn the latter into a safe result. Its parent paired median
is +3.31% with IQR 1.52 percentage points. All-six parent flags also include
down-15,000 values +18.42%, 5,000 insert.middle +10.19%, 20,000
replace.random +11.57%, and Projection/2/create.sequence +6.36%. The complete
control-triage JSON retains all 20 near-consistent rows and all other mixed
observations; it is not reduced to shared all-six flags.

The targeted multi-member constructor gains are useful evidence, and skipping
unnecessary empty/single-member calls is verified. However, the complete
comparison does not establish a worthwhile representative improvement with a
resolved regression guard. Do not retain either version or advertise universal
speedups from these targeted tests. Restore both the original hydration loop
and original FrontierTable, including removal of the new reserve method.

All source variants, tests, generated code, complete reports, fresh controls,
scoped followups and membership-count corrections remain under
`temp/encoding_2026_11_29`. The official README continues to describe the
previous accepted `in-place-snapshot` checkpoint. No benchmark or correctness
expectation is changed to make either experiment pass.
