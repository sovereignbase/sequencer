# Retain repeat state only for repeatable records

Status: hypothesis; not accepted. Parent: `attached-string-slice`.

The compact-field experiment loses useful copies and is rejected. This separate
attempt retains the parent's exact decoder layout and inline repetition path.
It guards only the three existing cached-state assignments by `repeatable`.
The flag is still updated for every new record. An invalid repetition after a
non-repeatable record is rejected before that state is read; the next repeatable
record writes all cached fields before any valid repetition can use them.

The constructor profile's dictionary decoder is 9.17% of all samples (24.25%
inspector setup is excluded from API cost). Records admitting a Session cannot
repeat, but currently copy their coordinate/deltas into the cache anyway.
The hypothesis removes those writes, without adding state, changing bytes,
validation, dictionary membership, coordinate arithmetic or public signatures.
Existing six-word vector copies remain available on the repeatable path.

The fresh accepted ten-suite-pair baseline and the five accepted words/phase
controls collected for the preceding attempt precede this source change.
Check final Wasm for actual guarded stores, not assumed SIMD/MLP gains. The
extra branch may outweigh saved writes. Use the same original words/phase
workloads and complete seven-suite guard before any acceptance; retain all
mixed or slower rows and revert if no clear target benefit is demonstrated.

503 tests, typecheck, 22,029 exact public comparisons, 108,900 long-history
assertions and 2,637 ACK edge assertions pass. The final linked Wasm changes
only `WordsReader<true>::read_coordinates`: 919 → 926 WAT lines, with the same
44 static loads, 41 stores and 11 vector occurrences. The actual conditional
now encloses a v128 coordinate load/store, its i64 tail load/store and the two
delta stores. These operations are skipped together when `repeatable` is false;
the existing previous-session/start/size updates remain unconditional.
This verifies removed dynamic work, not fewer static instructions or new MLP.

Raw Wasm is 132,755 B (+7); minified ESM/CJS 189,258/192,242 B (+5 each),
gzip 65,513/65,866 B (−4 each), Brotli 54,562/54,907 B (+33/+20).
Exact parent/candidate artifacts and extracted function bodies are retained.

**Rejected and restored.** Five original words pairs do not establish a target
benefit: binary concurrent create +0.31% (paired +3.97%, IQR 20.22 points),
load +0.75%, mixed. Binary prepend create +6.11% (paired +7.31%, IQR 4.74,
four slower pairs), random create +14.37%, mixed. Two original numeric rows
are slower in all five pairs (append apply +42.46%, prepend MessagePack decode
+18.64%). Constructor phase changes +1.48% (paired +0.92%, IQR 13.76), mixed;
snapshot phases are also mixed. No full acceptance guard is claimed because
the intended decoder benefit is not demonstrated. All raw words/phase pairs,
sizes, native comparison and extracted function bodies remain retained.
