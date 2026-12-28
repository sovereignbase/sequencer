2026-12-19T10:19:02.632Z · local run

3 runs; median results.

#### Lifecycle checkpoints

| Indices / keys | Edits | Create ops/s | Sequence ops/s | Footage ops/s | Estimated B | Snapshot KiB | gzip KiB | Mean update KiB |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | 0 | 11,050 | 161,290 | 69,930 | 584.00 | 0.04 | 0.06 | 0.00 |
| 1 | 100 | 14,306 | 67,114 | 909,091 | 424.00 | 0.03 | 0.05 | 0.04 |
| 1 | 1000 | 11,377 | 13,550 | 227,273 | 424.00 | 0.03 | 0.05 | 0.05 |
| 1 | 10000 | 7,348 | 1,318 | 625,000 | 424.00 | 0.03 | 0.05 | 0.05 |

#### Average throughput from 0 to checkpoint

| Indices / keys | Edits | Operation | ops/s |
| ---: | ---: | --- | ---: |
| 1 | 100 | remove.random | 282,862 |
| 1 | 100 | frame.random | 2,538,071 |
| 1 | 100 | insert.random | 353,430 |
| 1 | 100 | replace.random | 329,457 |
| 1 | 100 | apply.remove | 250,368 |
| 1 | 100 | apply.insert | 180,587 |
| 1 | 100 | apply.replace | 116,533 |
| 1 | 1000 | remove.random | 394,986 |
| 1 | 1000 | frame.random | 2,935,995 |
| 1 | 1000 | insert.random | 458,917 |
| 1 | 1000 | replace.random | 381,453 |
| 1 | 1000 | apply.remove | 339,915 |
| 1 | 1000 | apply.insert | 242,619 |
| 1 | 1000 | apply.replace | 178,841 |
| 1 | 10000 | remove.random | 484,720 |
| 1 | 10000 | frame.random | 3,706,999 |
| 1 | 10000 | insert.random | 483,146 |
| 1 | 10000 | replace.random | 428,921 |
| 1 | 10000 | apply.remove | 414,161 |
| 1 | 10000 | apply.insert | 330,411 |
| 1 | 10000 | apply.replace | 243,845 |

#### Independent throughput

| Indices / keys | Operation | ops/s |
| ---: | --- | ---: |
| 1 | project.empty | 125,596 |
| 1 | project.sequence | 173,749 |
| 1 | group | 280,752 |
| 1 | apply.remove | 183,989 |
| 1 | apply.replace | 194,232 |
| 1 | apply.duplicate | 487,584 |
| 1 | merge.duplicate | 933,356 |
| 1 | sequence | 816,815 |
| 1 | footage | 2,726,201 |
| 1 | length | 4,780,114 |
| 1 | frame.head | 10,206,726 |
| 1 | frame.middle | 10,129,287 |
| 1 | frame.random | 9,220,350 |
| 1 | frame.sameIndex | 8,728,146 |
| 1 | frame.tail | 10,159,234 |
| 1 | replace.head | 662,939 |
| 1 | replace.middle | 641,132 |
| 1 | replace.random | 299,687 |
| 1 | replace.sameIndex | 364,533 |
| 1 | replace.tail | 636,020 |
| 1 | insert.random | 604,460 |
| 1 | remove.index | 245,236 |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. Lifecycle checkpoints compact, destroy and recreate both peers. Memory estimates cover one instance's native allocation and JS containers; application payload contents and the separate peer runtime are excluded. Peer authoring, synchronization, encoding and explicit JS process garbage collection are outside API timings.
