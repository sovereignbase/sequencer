# Attachment benchmarks

2026-12-12T15:51:24.918Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/48993212821)

3 runs; median throughput in ops/s. One attachment value per range, not per Frame.

| Frames | Mode | Operation | ops/s |
| ---: | --- | --- | ---: |
| 100 | disabled | insert | 1,881,237 |
| 100 | disabled | replace | 913,551 |
| 100 | disabled | remove | 1,549,030 |
| 100 | disabled | apply | 1,281,806 |
| 100 | disabled | sequence | 2,949,553 |
| 100 | disabled | create | 1,642,386 |
| 100 | disabled | create.empty | 3,114,922 |
| 100 | disabled | attachments | 7,494,413 |
| 100 | disabled | value.attached | 5,611,435 |
| 100 | disabled | values.attached | 2,123,412 |
| 100 | disabled | values.attached.text | 3,740,554 |
| 100 | enabled | insert | 1,624,872 |
| 100 | enabled | replace | 655,032 |
| 100 | enabled | remove | 1,027,439 |
| 100 | enabled | apply | 722,052 |
| 100 | enabled | sequence | 1,700,022 |
| 100 | enabled | create | 624,693 |
| 100 | enabled | create.empty | 1,060,048 |
| 100 | enabled | attachments | 4,945,346 |
| 100 | enabled | value.attached | 4,907,511 |
| 100 | enabled | values.attached | 2,197,586 |
| 100 | enabled | values.attached.text | 2,706,938 |
| 100 | single.range | insert | 1,244,438 |
| 100 | single.range | replace | 637,735 |
| 100 | single.range | remove | 985,602 |
| 100 | single.range | apply | 837,404 |
| 100 | single.range | sequence | 1,199,126 |
| 100 | single.range | create | 519,719 |
| 100 | single.range | create.empty | 865,773 |
| 100 | single.range | attachments | 3,334,299 |
| 100 | single.range | value.attached | 4,178,954 |
| 100 | single.range | values.attached | 2,003,120 |
| 100 | single.range | values.attached.text | 3,115,514 |
| 100 | ranges | insert | 1,711,142 |
| 100 | ranges | replace | 659,311 |
| 100 | ranges | remove | 1,055,176 |
| 100 | ranges | apply | 782,345 |
| 100 | ranges | sequence | 870,872 |
| 100 | ranges | create | 509,393 |
| 100 | ranges | create.empty | 1,006,986 |
| 100 | ranges | attachments | 2,809,574 |
| 100 | ranges | value.attached | 3,948,511 |
| 100 | ranges | values.attached | 1,371,280 |
| 100 | ranges | values.attached.text | 2,693,538 |
| 6000 | disabled | insert | 1,926,216 |
| 6000 | disabled | replace | 994,420 |
| 6000 | disabled | remove | 1,474,206 |
| 6000 | disabled | apply | 1,214,794 |
| 6000 | disabled | sequence | 2,462,588 |
| 6000 | disabled | create | 1,325,943 |
| 6000 | disabled | create.empty | 2,291,059 |
| 6000 | disabled | attachments | 7,446,217 |
| 6000 | disabled | value.attached | 3,845,702 |
| 6000 | disabled | values.attached | 138,889 |
| 6000 | disabled | values.attached.text | 3,124,441 |
| 6000 | enabled | insert | 1,564,745 |
| 6000 | enabled | replace | 708,158 |
| 6000 | enabled | remove | 894,243 |
| 6000 | enabled | apply | 762,057 |
| 6000 | enabled | sequence | 1,867,948 |
| 6000 | enabled | create | 604,415 |
| 6000 | enabled | create.empty | 810,988 |
| 6000 | enabled | attachments | 5,023,215 |
| 6000 | enabled | value.attached | 4,464,028 |
| 6000 | enabled | values.attached | 143,304 |
| 6000 | enabled | values.attached.text | 2,666,467 |
| 6000 | single.range | insert | 1,305,764 |
| 6000 | single.range | replace | 652,508 |
| 6000 | single.range | remove | 817,068 |
| 6000 | single.range | apply | 761,414 |
| 6000 | single.range | sequence | 1,113,454 |
| 6000 | single.range | create | 483,577 |
| 6000 | single.range | create.empty | 846,823 |
| 6000 | single.range | attachments | 3,262,656 |
| 6000 | single.range | value.attached | 4,526,422 |
| 6000 | single.range | values.attached | 147,392 |
| 6000 | single.range | values.attached.text | 2,780,626 |
| 6000 | ranges | insert | 648,814 |
| 6000 | ranges | replace | 443,490 |
| 6000 | ranges | remove | 702,311 |
| 6000 | ranges | apply | 503,380 |
| 6000 | ranges | sequence | 58,587 |
| 6000 | ranges | create | 81,748 |
| 6000 | ranges | create.empty | 820,753 |
| 6000 | ranges | attachments | 236,230 |
| 6000 | ranges | value.attached | 4,225,756 |
| 6000 | ranges | values.attached | 45,000 |
| 6000 | ranges | values.attached.text | 120,533 |

| Frames | Mode | Estimated MiB | Snapshot KiB | Snapshot gzip KiB | Update bytes |
| ---: | --- | ---: | ---: | ---: | ---: |
| 100 | disabled | 0.0006 | 0.11 | 0.04 | 13 |
| 100 | enabled | 0.0006 | 0.12 | 0.04 | 13 |
| 100 | single.range | 0.0007 | 0.12 | 0.04 | 13 |
| 100 | ranges | 0.0010 | 0.13 | 0.06 | 14 |
| 6000 | disabled | 0.0119 | 5.88 | 0.07 | 14 |
| 6000 | enabled | 0.0119 | 5.88 | 0.07 | 14 |
| 6000 | single.range | 0.0119 | 5.88 | 0.07 | 14 |
| 6000 | ranges | 0.0242 | 6.08 | 0.09 | 15 |

Measured on Node 24.22.3, V8 13.6.233.17-node.63, linux x64, Intel(R) Xeon(R) 6973P-C. Payloads, transport encoding and explicit JS process garbage collection are outside API timings. Memory estimates cover one instance’s native allocation and JS binding slots, excluding application-owned attachment payloads.
