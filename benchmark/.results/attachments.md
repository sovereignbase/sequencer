# Attachment benchmarks

2026-12-30T00:51:17.787Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/52648070772)

3 runs; median throughput in ops/s. One attachment value per range, not per Frame.

| Frames | Mode | Operation | ops/s |
| ---: | --- | --- | ---: |
| 100 | disabled | insert | 1,525,151 |
| 100 | disabled | replace | 643,596 |
| 100 | disabled | remove | 1,127,537 |
| 100 | disabled | apply | 1,434,954 |
| 100 | disabled | sequence | 1,929,742 |
| 100 | disabled | create | 1,226,038 |
| 100 | disabled | create.empty | 2,800,916 |
| 100 | disabled | attachments | 5,750,221 |
| 100 | disabled | value.attached | 4,052,705 |
| 100 | disabled | values.attached | 2,138,835 |
| 100 | disabled | values.attached.text | 2,543,601 |
| 100 | enabled | insert | 1,168,571 |
| 100 | enabled | replace | 499,691 |
| 100 | enabled | remove | 828,441 |
| 100 | enabled | apply | 675,746 |
| 100 | enabled | sequence | 1,215,888 |
| 100 | enabled | create | 496,279 |
| 100 | enabled | create.empty | 940,154 |
| 100 | enabled | attachments | 3,543,763 |
| 100 | enabled | value.attached | 2,572,269 |
| 100 | enabled | values.attached | 2,336,893 |
| 100 | enabled | values.attached.text | 1,933,905 |
| 100 | single.range | insert | 1,303,827 |
| 100 | single.range | replace | 564,023 |
| 100 | single.range | remove | 884,026 |
| 100 | single.range | apply | 564,401 |
| 100 | single.range | sequence | 1,039,239 |
| 100 | single.range | create | 413,530 |
| 100 | single.range | create.empty | 781,416 |
| 100 | single.range | attachments | 2,219,691 |
| 100 | single.range | value.attached | 2,335,163 |
| 100 | single.range | values.attached | 1,793,289 |
| 100 | single.range | values.attached.text | 2,982,194 |
| 100 | ranges | insert | 1,179,193 |
| 100 | ranges | replace | 629,352 |
| 100 | ranges | remove | 806,249 |
| 100 | ranges | apply | 483,797 |
| 100 | ranges | sequence | 650,753 |
| 100 | ranges | create | 394,722 |
| 100 | ranges | create.empty | 739,110 |
| 100 | ranges | attachments | 1,880,889 |
| 100 | ranges | value.attached | 2,846,379 |
| 100 | ranges | values.attached | 1,247,263 |
| 100 | ranges | values.attached.text | 2,400,818 |
| 6000 | disabled | insert | 1,382,453 |
| 6000 | disabled | replace | 700,062 |
| 6000 | disabled | remove | 1,141,665 |
| 6000 | disabled | apply | 992,243 |
| 6000 | disabled | sequence | 1,610,831 |
| 6000 | disabled | create | 1,078,437 |
| 6000 | disabled | create.empty | 2,170,953 |
| 6000 | disabled | attachments | 6,144,605 |
| 6000 | disabled | value.attached | 3,667,303 |
| 6000 | disabled | values.attached | 181,949 |
| 6000 | disabled | values.attached.text | 2,754,817 |
| 6000 | enabled | insert | 1,280,034 |
| 6000 | enabled | replace | 526,088 |
| 6000 | enabled | remove | 786,004 |
| 6000 | enabled | apply | 792,814 |
| 6000 | enabled | sequence | 1,113,808 |
| 6000 | enabled | create | 468,222 |
| 6000 | enabled | create.empty | 714,274 |
| 6000 | enabled | attachments | 3,625,034 |
| 6000 | enabled | value.attached | 2,665,184 |
| 6000 | enabled | values.attached | 188,834 |
| 6000 | enabled | values.attached.text | 1,314,386 |
| 6000 | single.range | insert | 1,222,689 |
| 6000 | single.range | replace | 562,137 |
| 6000 | single.range | remove | 829,404 |
| 6000 | single.range | apply | 712,394 |
| 6000 | single.range | sequence | 875,051 |
| 6000 | single.range | create | 405,550 |
| 6000 | single.range | create.empty | 811,531 |
| 6000 | single.range | attachments | 2,666,703 |
| 6000 | single.range | value.attached | 2,953,505 |
| 6000 | single.range | values.attached | 166,567 |
| 6000 | single.range | values.attached.text | 2,245,550 |
| 6000 | ranges | insert | 490,129 |
| 6000 | ranges | replace | 385,509 |
| 6000 | ranges | remove | 576,118 |
| 6000 | ranges | apply | 371,165 |
| 6000 | ranges | sequence | 62,130 |
| 6000 | ranges | create | 73,614 |
| 6000 | ranges | create.empty | 544,742 |
| 6000 | ranges | attachments | 236,172 |
| 6000 | ranges | value.attached | 3,065,845 |
| 6000 | ranges | values.attached | 60,660 |
| 6000 | ranges | values.attached.text | 116,508 |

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

Measured on Node 24.24.0, V8 13.6.233.17-node.66, linux x64, AMD EPYC 9V74 80-Core Processor. Payloads, transport encoding and explicit JS process garbage collection are outside API timings. Memory estimates cover one instance’s native allocation and JS binding slots, excluding application-owned attachment payloads.
