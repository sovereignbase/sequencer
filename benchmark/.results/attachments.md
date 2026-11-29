# Attachment benchmarks

2026-11-29T09:12:26.675Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/46245647538)

3 runs; median throughput in ops/s. One attachment value per range, not per Frame.

| Frames | Mode | Operation | ops/s |
| ---: | --- | --- | ---: |
| 100 | disabled | insert | 1,599,773 |
| 100 | disabled | replace | 652,200 |
| 100 | disabled | remove | 1,034,370 |
| 100 | disabled | apply | 800,315 |
| 100 | disabled | sequence | 2,158,070 |
| 100 | disabled | create | 818,917 |
| 100 | disabled | create.empty | 2,420,061 |
| 100 | disabled | attachments | 5,721,010 |
| 100 | disabled | value.attached | 5,725,512 |
| 100 | disabled | values.attached | 2,337,573 |
| 100 | disabled | values.attached.text | 3,449,636 |
| 100 | enabled | insert | 1,544,674 |
| 100 | enabled | replace | 702,185 |
| 100 | enabled | remove | 927,627 |
| 100 | enabled | apply | 700,610 |
| 100 | enabled | sequence | 1,945,023 |
| 100 | enabled | create | 535,507 |
| 100 | enabled | create.empty | 744,712 |
| 100 | enabled | attachments | 4,442,497 |
| 100 | enabled | value.attached | 4,999,921 |
| 100 | enabled | values.attached | 1,841,702 |
| 100 | enabled | values.attached.text | 3,111,365 |
| 100 | single.range | insert | 1,223,380 |
| 100 | single.range | replace | 629,097 |
| 100 | single.range | remove | 890,250 |
| 100 | single.range | apply | 618,216 |
| 100 | single.range | sequence | 929,577 |
| 100 | single.range | create | 426,208 |
| 100 | single.range | create.empty | 732,474 |
| 100 | single.range | attachments | 2,803,360 |
| 100 | single.range | value.attached | 5,283,539 |
| 100 | single.range | values.attached | 795,371 |
| 100 | single.range | values.attached.text | 3,836,895 |
| 100 | ranges | insert | 1,196,951 |
| 100 | ranges | replace | 657,776 |
| 100 | ranges | remove | 922,966 |
| 100 | ranges | apply | 694,269 |
| 100 | ranges | sequence | 945,122 |
| 100 | ranges | create | 297,089 |
| 100 | ranges | create.empty | 758,825 |
| 100 | ranges | attachments | 2,417,408 |
| 100 | ranges | value.attached | 4,673,705 |
| 100 | ranges | values.attached | 596,441 |
| 100 | ranges | values.attached.text | 1,127,893 |
| 6000 | disabled | insert | 1,279,904 |
| 6000 | disabled | replace | 614,056 |
| 6000 | disabled | remove | 996,593 |
| 6000 | disabled | apply | 546,408 |
| 6000 | disabled | sequence | 2,203,800 |
| 6000 | disabled | create | 762,738 |
| 6000 | disabled | create.empty | 1,415,111 |
| 6000 | disabled | attachments | 6,990,185 |
| 6000 | disabled | value.attached | 5,408,092 |
| 6000 | disabled | values.attached | 156,142 |
| 6000 | disabled | values.attached.text | 3,296,786 |
| 6000 | enabled | insert | 1,495,003 |
| 6000 | enabled | replace | 575,351 |
| 6000 | enabled | remove | 808,470 |
| 6000 | enabled | apply | 768,123 |
| 6000 | enabled | sequence | 1,873,309 |
| 6000 | enabled | create | 344,801 |
| 6000 | enabled | create.empty | 617,504 |
| 6000 | enabled | attachments | 4,805,729 |
| 6000 | enabled | value.attached | 4,574,310 |
| 6000 | enabled | values.attached | 157,437 |
| 6000 | enabled | values.attached.text | 2,826,440 |
| 6000 | single.range | insert | 1,290,578 |
| 6000 | single.range | replace | 589,944 |
| 6000 | single.range | remove | 733,735 |
| 6000 | single.range | apply | 606,020 |
| 6000 | single.range | sequence | 1,460,232 |
| 6000 | single.range | create | 334,731 |
| 6000 | single.range | create.empty | 609,200 |
| 6000 | single.range | attachments | 3,592,778 |
| 6000 | single.range | value.attached | 4,580,610 |
| 6000 | single.range | values.attached | 16,897 |
| 6000 | single.range | values.attached.text | 4,170,636 |
| 6000 | ranges | insert | 582,197 |
| 6000 | ranges | replace | 379,577 |
| 6000 | ranges | remove | 634,477 |
| 6000 | ranges | apply | 508,485 |
| 6000 | ranges | sequence | 45,863 |
| 6000 | ranges | create | 60,228 |
| 6000 | ranges | create.empty | 596,553 |
| 6000 | ranges | attachments | 179,526 |
| 6000 | ranges | value.attached | 4,504,626 |
| 6000 | ranges | values.attached | 16,242 |
| 6000 | ranges | values.attached.text | 137,659 |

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

Measured on Node 24.22.3, V8 13.6.233.17-node.63, linux x64, Intel(R) Xeon(R) 6975P-C. Payloads, transport encoding and explicit JS process garbage collection are outside API timings. Memory estimates cover one instance’s native allocation and JS binding slots, excluding application-owned attachment payloads.
