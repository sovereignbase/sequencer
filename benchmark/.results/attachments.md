# Attachment benchmarks

2026-12-30T01:34:14.486Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/52654515975)

3 runs; median throughput in ops/s. One attachment value per range, not per Frame.

| Frames | Mode | Operation | ops/s |
| ---: | --- | --- | ---: |
| 100 | disabled | insert | 2,150,857 |
| 100 | disabled | replace | 901,036 |
| 100 | disabled | remove | 1,489,268 |
| 100 | disabled | apply | 1,523,132 |
| 100 | disabled | sequence | 2,570,217 |
| 100 | disabled | create | 1,606,195 |
| 100 | disabled | create.empty | 2,932,917 |
| 100 | disabled | attachments | 7,539,259 |
| 100 | disabled | value.attached | 3,930,697 |
| 100 | disabled | values.attached | 2,547,205 |
| 100 | disabled | values.attached.text | 4,372,826 |
| 100 | enabled | insert | 1,519,349 |
| 100 | enabled | replace | 697,202 |
| 100 | enabled | remove | 981,510 |
| 100 | enabled | apply | 786,185 |
| 100 | enabled | sequence | 1,350,105 |
| 100 | enabled | create | 643,778 |
| 100 | enabled | create.empty | 1,106,564 |
| 100 | enabled | attachments | 4,177,838 |
| 100 | enabled | value.attached | 4,121,549 |
| 100 | enabled | values.attached | 1,832,819 |
| 100 | enabled | values.attached.text | 2,850,643 |
| 100 | single.range | insert | 1,607,875 |
| 100 | single.range | replace | 666,113 |
| 100 | single.range | remove | 1,123,341 |
| 100 | single.range | apply | 886,271 |
| 100 | single.range | sequence | 1,054,871 |
| 100 | single.range | create | 655,323 |
| 100 | single.range | create.empty | 1,180,127 |
| 100 | single.range | attachments | 3,135,064 |
| 100 | single.range | value.attached | 4,567,081 |
| 100 | single.range | values.attached | 2,530,819 |
| 100 | single.range | values.attached.text | 2,616,783 |
| 100 | ranges | insert | 1,467,675 |
| 100 | ranges | replace | 752,979 |
| 100 | ranges | remove | 999,959 |
| 100 | ranges | apply | 755,575 |
| 100 | ranges | sequence | 783,597 |
| 100 | ranges | create | 618,326 |
| 100 | ranges | create.empty | 1,139,475 |
| 100 | ranges | attachments | 2,572,201 |
| 100 | ranges | value.attached | 3,541,638 |
| 100 | ranges | values.attached | 1,247,360 |
| 100 | ranges | values.attached.text | 2,389,592 |
| 6000 | disabled | insert | 2,023,031 |
| 6000 | disabled | replace | 724,176 |
| 6000 | disabled | remove | 1,552,499 |
| 6000 | disabled | apply | 1,469,045 |
| 6000 | disabled | sequence | 2,431,175 |
| 6000 | disabled | create | 1,583,837 |
| 6000 | disabled | create.empty | 2,932,293 |
| 6000 | disabled | attachments | 6,820,983 |
| 6000 | disabled | value.attached | 5,040,666 |
| 6000 | disabled | values.attached | 188,263 |
| 6000 | disabled | values.attached.text | 3,174,212 |
| 6000 | enabled | insert | 1,855,183 |
| 6000 | enabled | replace | 744,033 |
| 6000 | enabled | remove | 1,017,027 |
| 6000 | enabled | apply | 881,894 |
| 6000 | enabled | sequence | 1,368,064 |
| 6000 | enabled | create | 586,756 |
| 6000 | enabled | create.empty | 1,050,728 |
| 6000 | enabled | attachments | 4,473,420 |
| 6000 | enabled | value.attached | 3,746,360 |
| 6000 | enabled | values.attached | 158,212 |
| 6000 | enabled | values.attached.text | 2,746,712 |
| 6000 | single.range | insert | 1,404,602 |
| 6000 | single.range | replace | 629,657 |
| 6000 | single.range | remove | 951,426 |
| 6000 | single.range | apply | 894,025 |
| 6000 | single.range | sequence | 1,500,672 |
| 6000 | single.range | create | 549,628 |
| 6000 | single.range | create.empty | 984,181 |
| 6000 | single.range | attachments | 3,019,891 |
| 6000 | single.range | value.attached | 3,371,606 |
| 6000 | single.range | values.attached | 202,593 |
| 6000 | single.range | values.attached.text | 2,155,089 |
| 6000 | ranges | insert | 757,828 |
| 6000 | ranges | replace | 459,568 |
| 6000 | ranges | remove | 686,538 |
| 6000 | ranges | apply | 488,252 |
| 6000 | ranges | sequence | 63,062 |
| 6000 | ranges | create | 83,448 |
| 6000 | ranges | create.empty | 994,911 |
| 6000 | ranges | attachments | 229,174 |
| 6000 | ranges | value.attached | 3,319,060 |
| 6000 | ranges | values.attached | 65,559 |
| 6000 | ranges | values.attached.text | 135,255 |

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

Measured on Node 24.24.0, V8 13.6.233.17-node.66, linux x64, Intel(R) Xeon(R) 6975P-C. Payloads, transport encoding and explicit JS process garbage collection are outside API timings. Memory estimates cover one instance’s native allocation and JS binding slots, excluding application-owned attachment payloads.
