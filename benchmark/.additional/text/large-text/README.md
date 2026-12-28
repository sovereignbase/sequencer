# Large strings

`npm run bench:additional:text:large-text` compares List and Text at 1,024, 65,536 and 1,048,576 UTF-16
code units. Both hold the same text; List inputs are character arrays and Text
inputs are strings, prepared before API timing. Representation order alternates
between independent runs.

Cases cover insertion, sixteen-chunk append, replacement, whole and partial
removal, partial replacement, remote apply, four-peer concurrent replay, merge,
hydration, indexed and bounded reads, full Footage reads, and snapshot export.
Snapshots include ordinary edits and masks held for a registered offline Actor.
Each case checks visible content, length or the affected positions after timing.

Warmup accumulates 10 ms of API work; each sample accumulates 25 ms, with bounded
call counts. Reads reuse one fixture; mutations use fresh fixtures. Input
preparation, peer authoring, encoding, checks, destruction and explicit JS process
garbage collection remain outside API timings. There is no implicit string split,
join or post-apply read in a measured call.

Memory covers one populated instance. Library array slots are counted; referenced
List character contents are excluded. Text uses a conservative two-byte estimate
per UTF-16 code unit. MessagePack and gzip document/update sizes include Footage.
These estimates do not measure the JS engine's physical string representation.

Options: `--runs 3`, `--sizes 1024,65536,1048576`,
`--representations list,text`, `--output <path>`, `--no-output`.
Reports default to `.results/text.{json,md}` and update the README's large-string
block with local/CI provenance. Text lifecycle and throughput have separate
commands and result blocks; see [all benchmarks](../README.md).
