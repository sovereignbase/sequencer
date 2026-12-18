2026-12-18T17:58:23.493Z · local run

3 runs; median results.

#### Lifecycle checkpoints

| Indices / keys | Edits | Create ops/s | Sequence ops/s | Footage ops/s | Estimated B | Snapshot KiB | gzip KiB | Mean update KiB |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | 0 | 6,993 | 103,093 | 54,945 | 584.00 | 0.04 | 0.06 | 0.00 |
| 1 | 100 | 14,164 | 71,942 | 1,000,000 | 424.00 | 0.03 | 0.05 | 0.04 |
| 1 | 1000 | 10,163 | 11,377 | 232,558 | 424.00 | 0.03 | 0.05 | 0.05 |
| 1 | 10000 | 9,643 | 1,412 | 714,286 | 424.00 | 0.03 | 0.05 | 0.05 |

#### Average throughput from 0 to checkpoint

| Indices / keys | Edits | Operation | ops/s |
| ---: | ---: | --- | ---: |
| 1 | 100 | remove.random | 283,333 |
| 1 | 100 | frame.random | 3,058,104 |
| 1 | 100 | insert.random | 425,000 |
| 1 | 100 | replace.random | 357,143 |
| 1 | 100 | apply.remove | 286,195 |
| 1 | 100 | apply.insert | 244,275 |
| 1 | 100 | apply.replace | 142,602 |
| 1 | 1000 | remove.random | 465,311 |
| 1 | 1000 | frame.random | 3,137,747 |
| 1 | 1000 | insert.random | 502,709 |
| 1 | 1000 | replace.random | 364,788 |
| 1 | 1000 | apply.remove | 345,899 |
| 1 | 1000 | apply.insert | 276,436 |
| 1 | 1000 | apply.replace | 200,507 |
| 1 | 10000 | remove.random | 533,252 |
| 1 | 10000 | frame.random | 3,240,861 |
| 1 | 10000 | insert.random | 524,296 |
| 1 | 10000 | replace.random | 422,796 |
| 1 | 10000 | apply.remove | 404,612 |
| 1 | 10000 | apply.insert | 336,199 |
| 1 | 10000 | apply.replace | 236,245 |

#### Independent throughput

| Indices / keys | Operation | ops/s |
| ---: | --- | ---: |
| 1 | create.empty | 172,054 |
| 1 | create.sequence | 207,526 |
| 1 | group | 295,141 |
| 1 | apply.remove | 229,106 |
| 1 | apply.replace | 267,007 |
| 1 | apply.duplicate | 502,013 |
| 1 | merge.duplicate | 798,814 |
| 1 | sequence | 664,353 |
| 1 | footage | 1,253,078 |
| 1 | length | 8,759,453 |
| 1 | frame.head | 6,748,441 |
| 1 | frame.middle | 8,432,197 |
| 1 | frame.random | 9,343,344 |
| 1 | frame.sameIndex | 9,129,390 |
| 1 | frame.tail | 10,058,346 |
| 1 | replace.head | 521,222 |
| 1 | replace.middle | 598,297 |
| 1 | replace.random | 390,235 |
| 1 | replace.sameIndex | 591,501 |
| 1 | replace.tail | 355,087 |
| 1 | insert.random | 522,909 |
| 1 | remove.index | 228,847 |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. Lifecycle checkpoints compact, destroy and recreate both peers. Memory estimates cover one instance's native allocation and JS containers; application payload contents and the separate peer runtime are excluded. Peer authoring, synchronization, encoding and explicit JS process garbage collection are outside API timings.
