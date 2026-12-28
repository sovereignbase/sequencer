# Binary Cues

`bench:additional:<mode>:cues` supports List, Text, Tuple, Map and Value after 6,000
seeded edits. Append, prepend, mixed random edits and four concurrent authors
exercise Cues compression with actual public-API Gossip and Sequences. Tuple
and Map reuse 100 indices/keys. Value reuses its single position.

Snapshot and update sizes include MessagePack encoding. Footage is not
compressed separately. Timings distinguish Sequence export, encode, decode,
construction, decode plus construction, apply and decode plus apply. Inputs,
checks, destruction and explicit JS process garbage collection stay outside
API timings. Each case warms for 5 ms and measures at least 20 ms, up to 10,000
calls. The default is three runs.

`--runs`, `--edits`, `--modes`, `--output` and `--no-output` override defaults.
JSON and Markdown reports are saved separately from the standard lifecycle results. Cues are always
binary; there is no numeric-array compatibility path.
