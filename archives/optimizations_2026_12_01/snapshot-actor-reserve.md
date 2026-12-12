# Reserve decoded snapshot Actors once

Status: not retained. Parent: `in-place-snapshot`.

Correction to fixture descriptions: labels 1/5/16 include the local Actor and
0/4/15 explicitly admitted other Actors. Positive insertion does not admit its
author for ACK membership, so actual snapshot membership counts are 0/4/15.
All original paired inputs, hashes and timing differences remain unchanged.

The parent has completed all seven official default-three-run suites and their
automatic root README updates. Its twelve-triple full guard is retained under
`temp/encoding_2026_11_29/in-place-snapshot-full-*`.

A fresh public-API profile creates/destroys 50,000 one-root binary snapshots
for 1, 5 and 16 Actors. Sample ancestry separates constructor work from standalone
destroy and inspector setup. With five Actors, growing the temporary outer ACK
vector accounts for 8.15% of constructor samples; with sixteen, 4.11%. Parser
malloc self samples account for 6.76%/6.04%. These categories overlap and must not
be added. Profile duration is diagnostic, not acceptance timing evidence.

The binary header already supplies and bounds the Actor count, but its temporary
`vector<Acknowledgement>` currently grows geometrically while parsing each Actor.
Hypothesis: reserve exactly that count once after the existing header checks.
This removes intermediate allocations/moves and excess temporary capacity. It
does not reserve persistent Projection data or change the Footage representation,
wire format, admission model, validation rules or public API. A single-Actor
document may see no benefit; its extra reservation branch must still be measured.

First capture six fresh baseline processes for the same public binary constructor,
1/5/16 Actors and 50,000 calls, with 64 warmups and alternating Actor order. Setup,
destroy and checks are outside API timing; a single live owner supplies native
allocation checks. Then test the one-line reservation, inspect linked Wasm and
artifact sizes, and repeat identical controls. No SIMD/ILP/MLP speedup is assumed:
the intended gain is removal of allocator and move work. Original benchmark suites
and complete regression guards remain mandatory before any acceptance.

The one-line reservation passes 503 tests, typecheck, 22,029 exact public
differential assertions, 108,900 long-history assertions and 2,637 ACK edge
assertions. Linked Wasm changes the snapshot reader body only (4,796 → 4,888
WAT lines; 185 → 193 static loads, 264 → 267 stores; vector occurrences stay
56). The pre-loop allocation replaces repeated vector-growth work dynamically;
this is not a reduction in static instruction count. Two compiler-suffixed
exception-destructor aliases also appear in symbol comparison and are retained
for inspection, not described as additional runtime features.

Raw Wasm is 132,941 B (+134); minified ESM/CJS gzip 65,620/65,972 B (+49/+48),
Brotli 54,590/54,901 B (+2/+3). No fields or persistent vector capacities change.

Six fresh public-constructor triples use an identical-build null and verify
snapshot hashes. Five Actors: 1,423.3 → 1,290.1 ns (−9.36%, paired −7.90%,
IQR 6.89 points), faster in all six pairs; against null −6.97%, five faster.
One Actor changes +1.01% / +2.22% against accepted/null, mixed (four slower);
sixteen −0.69% / −1.72%, mixed. Malloc-reported single-owner allocation is
unchanged at five Actors (472 B). Median changes at one/sixteen are −4/+4 B;
raw observations depend on fixture order (one Actor 392/384 → 392/376 B;
sixteen 720/736 → 720/744 B). These observations are retained, not claimed as
new-field savings or silently rounded away. Full-suite memory checks are pending.

Six original words triples show binary append create −11.77% against accepted
and −9.19% against null, with mixed pair directions; large constructor/load
rows are mostly small or mixed. Numeric prepend MessagePack decode is +18.16%
against accepted, slower in every pair, and +27.32% against null, five slower,
with paired IQRs 70.94/114.01 points. This remains unresolved. Run six balanced
complete original seven-suite triples before any acceptance, retaining all timing
and space rows and investigating apparent non-local losses.

Six complete triples finish: 1,133 rows including 799 timings. Against the
accepted parent, 120 timing medians improve more than 5% and 131 regress more
than 5%; all 334 space rows are equal. The only over-5% all-six loss shared by
both controls is 15,000-Strip `values.head`: +8.37% (paired +8.06%, IQR 12.88
points) against parent and +13.93% (paired +14.21%, IQR 7.59) against null.
Eleven other rows are slower in at least five pairs against both controls;
all 193 over-5% slower rows against either control remain in the triage.

The identical-build null itself has thirteen all-six flags and lifecycle
snapshot changes −10.56% against parent. That calibrates the substantial
cohort variability but does not dismiss the shared read flag. No acceptance
is made. Preserve this six-run comparison and repeat a fixed balanced six
complete triples before deciding. Header/data/global/table declarations in
the linked Wasm remain byte-identical between parent and candidate.

Twelve complete triples retain 57 timing medians more than 5% faster and 104
more than 5% slower against parent; neither control comparison has an over-5%
all-twelve slower row. All 334 space rows stay equal. The original shared head
read flag does not repeat in the separate second-six cohort: −7.57% against
parent, two slower pairs, and −1.17% against null, three slower. Numeric prepend
MessagePack decode remains mixed (+7.24% against parent, −1.68% against null).

Ten/eight rows are slower in at least ten pairs against parent/null. These
include small array reads, replacement/apply and attachment rows; the shared
1,024-Frame array-read median is +6.21%/+5.95%, slower in ten pairs against each.
Standard binary append create changes −3.52% against parent, six slower pairs,
and −10.67% against null, three slower. These mixed results do not establish
representative improvement sufficient to retain the prototype without more
unresolved tradeoffs, despite the repeatable narrow five-Actor constructor win.
The order-dependent single-owner allocator observations above also remain
unresolved. No universal regression or speedup claim is made.

Restore the parent source and artifact. The accepted `in-place-snapshot`
checkpoint and its completed official README results remain intact. Raw source,
profiles, target comparisons, full twelve pairs and separate cohorts remain
available for a future materially different implementation. No benchmark or test
expectation is weakened; no new optimization was accepted here.
