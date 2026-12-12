# Attachment benchmarks

2026-12-12T17:50:11.834Z · local run

3 runs; median throughput in ops/s. One attachment value per range, not per Frame.

| Frames | Mode | Operation | ops/s |
| ---: | --- | --- | ---: |
| 100 | disabled | insert | 839,198 |
| 100 | disabled | replace | 208,778 |
| 100 | disabled | remove | 355,298 |
| 100 | disabled | apply | 439,034 |
| 100 | disabled | sequence | 777,783 |
| 100 | disabled | create | 362,989 |
| 100 | disabled | create.empty | 971,295 |
| 100 | disabled | attachments | 1,797,161 |
| 100 | disabled | value.attached | 1,408,649 |
| 100 | disabled | values.attached | 702,338 |
| 100 | disabled | values.attached.text | 1,332,791 |
| 100 | enabled | insert | 387,349 |
| 100 | enabled | replace | 143,439 |
| 100 | enabled | remove | 218,313 |
| 100 | enabled | apply | 331,849 |
| 100 | enabled | sequence | 472,108 |
| 100 | enabled | create | 54,664 |
| 100 | enabled | create.empty | 206,552 |
| 100 | enabled | attachments | 1,395,690 |
| 100 | enabled | value.attached | 867,365 |
| 100 | enabled | values.attached | 627,658 |
| 100 | enabled | values.attached.text | 1,021,281 |
| 100 | single.range | insert | 426,583 |
| 100 | single.range | replace | 137,565 |
| 100 | single.range | remove | 180,886 |
| 100 | single.range | apply | 124,431 |
| 100 | single.range | sequence | 356,533 |
| 100 | single.range | create | 153,437 |
| 100 | single.range | create.empty | 213,203 |
| 100 | single.range | attachments | 1,062,461 |
| 100 | single.range | value.attached | 1,507,850 |
| 100 | single.range | values.attached | 794,268 |
| 100 | single.range | values.attached.text | 1,426,606 |
| 100 | ranges | insert | 455,564 |
| 100 | ranges | replace | 167,101 |
| 100 | ranges | remove | 128,294 |
| 100 | ranges | apply | 110,121 |
| 100 | ranges | sequence | 136,187 |
| 100 | ranges | create | 148,574 |
| 100 | ranges | create.empty | 286,084 |
| 100 | ranges | attachments | 1,065,973 |
| 100 | ranges | value.attached | 1,478,193 |
| 100 | ranges | values.attached | 535,357 |
| 100 | ranges | values.attached.text | 630,571 |
| 6000 | disabled | insert | 603,236 |
| 6000 | disabled | replace | 158,460 |
| 6000 | disabled | remove | 180,796 |
| 6000 | disabled | apply | 304,030 |
| 6000 | disabled | sequence | 591,997 |
| 6000 | disabled | create | 354,507 |
| 6000 | disabled | create.empty | 1,203,980 |
| 6000 | disabled | attachments | 2,385,001 |
| 6000 | disabled | value.attached | 1,693,122 |
| 6000 | disabled | values.attached | 46,816 |
| 6000 | disabled | values.attached.text | 882,901 |
| 6000 | enabled | insert | 327,963 |
| 6000 | enabled | replace | 38,313 |
| 6000 | enabled | remove | 128,356 |
| 6000 | enabled | apply | 131,037 |
| 6000 | enabled | sequence | 447,379 |
| 6000 | enabled | create | 118,760 |
| 6000 | enabled | create.empty | 182,591 |
| 6000 | enabled | attachments | 1,428,621 |
| 6000 | enabled | value.attached | 1,230,473 |
| 6000 | enabled | values.attached | 38,100 |
| 6000 | enabled | values.attached.text | 880,406 |
| 6000 | single.range | insert | 380,321 |
| 6000 | single.range | replace | 186,191 |
| 6000 | single.range | remove | 185,803 |
| 6000 | single.range | apply | 142,560 |
| 6000 | single.range | sequence | 289,912 |
| 6000 | single.range | create | 122,432 |
| 6000 | single.range | create.empty | 250,953 |
| 6000 | single.range | attachments | 873,757 |
| 6000 | single.range | value.attached | 1,254,038 |
| 6000 | single.range | values.attached | 43,922 |
| 6000 | single.range | values.attached.text | 922,782 |
| 6000 | ranges | insert | 140,619 |
| 6000 | ranges | replace | 44,171 |
| 6000 | ranges | remove | 80,496 |
| 6000 | ranges | apply | 104,367 |
| 6000 | ranges | sequence | 13,916 |
| 6000 | ranges | create | 20,297 |
| 6000 | ranges | create.empty | 195,303 |
| 6000 | ranges | attachments | 102,321 |
| 6000 | ranges | value.attached | 1,382,756 |
| 6000 | ranges | values.attached | 18,128 |
| 6000 | ranges | values.attached.text | 21,101 |

| Frames | Mode | Estimated KiB | Snapshot KiB | Snapshot gzip KiB | Update bytes |
| ---: | --- | ---: | ---: | ---: | ---: |
| 100 | disabled | 0.47 | 0.11 | 0.04 | 13 |
| 100 | enabled | 0.47 | 0.12 | 0.04 | 13 |
| 100 | single.range | 0.48 | 0.12 | 0.04 | 13 |
| 100 | ranges | 0.95 | 0.13 | 0.06 | 14 |
| 6000 | disabled | 0.47 | 5.88 | 0.07 | 14 |
| 6000 | enabled | 0.47 | 5.88 | 0.07 | 14 |
| 6000 | single.range | 0.48 | 5.88 | 0.07 | 14 |
| 6000 | ranges | 24.73 | 6.08 | 0.09 | 15 |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. Payloads, transport encoding and explicit JS process garbage collection are outside API timings. Memory estimates cover one instance’s native allocation and JS array slots, including Footage arrays. Referenced Footage and attachment payload contents are excluded.
