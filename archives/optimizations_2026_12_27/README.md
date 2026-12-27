# Data optimization — 27 December 2026

Archive of all 19 targets formerly under `archives/optimizations`.
**No runtime optimization from this round was retained.** Source, dist and the
public README remain unchanged.

The final positive-unit snapshot experiment reduces an acknowledged 1,024-key
Map from 3,978 to 18 Cue bytes (9,398 -> 5,437 B including application data in
MessagePack). One of 20 existing native Words snapshots shrinks; 19 keep their
Cues unchanged. Gossip and acknowledgement bytes are unaffected.

The final five-pair post-reboot Tuple lifecycle comparison remains mixed:
139 of 384 timing rows improve by more than 5%, 136 worsen by more than 5%.
Four rows are slower in every pair, including two-slot snapshot load at 15,000
edits (+18.6%) and construction at 10,000 edits (+13.7%). The experiment is
rejected; no experimental wire format becomes a 2.x compatibility requirement.
Both consumer bundle formats stay below 250,000 B raw / 70,000 B min+gzip.

[details-01.zip](details-01.zip), [details-02.zip](details-02.zip), [details-03.zip](details-03.zip)

Extract all parts into the same empty directory. They preserve every original
target README and evidence file, including models, raw measurements, failed attempts, source variants and
the final decision. Earlier progress notes are historical; the final experiment
is documented under `fixed-positive-units`. Complete candidate full-suite,
sanitizer and compatibility acceptance was not established or claimed.

Paths in the ZIPs are relative to the former `archives/optimizations` folder.
The first ZIP contains the SHA-256 manifest for all 29 files. Every member was read
back and verified before moving the original folder into a temporary backup.
Temporary evaluation worktrees and the original files were retained.
