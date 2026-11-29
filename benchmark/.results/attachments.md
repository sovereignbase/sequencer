# Attachment benchmarks

2026-11-29T08:36:27.017Z · local run

5 runs; median throughput in ops/s. One attachment value per range, not per Frame.

| Frames | Mode | Operation | ops/s |
| ---: | --- | --- | ---: |
| 100 | disabled | insert | 913,246 |
| 100 | disabled | replace | 328,376 |
| 100 | disabled | remove | 707,030 |
| 100 | disabled | apply | 609,207 |
| 100 | disabled | sequence | 1,074,037 |
| 100 | disabled | create | 596,350 |
| 100 | disabled | create.empty | 1,740,276 |
| 100 | disabled | attachments | 4,184,716 |
| 100 | disabled | value.attached | 2,999,744 |
| 100 | disabled | values.attached | 1,588,059 |
| 100 | disabled | values.attached.text | 2,569,072 |
| 100 | enabled | insert | 684,698 |
| 100 | enabled | replace | 313,941 |
| 100 | enabled | remove | 504,993 |
| 100 | enabled | apply | 373,647 |
| 100 | enabled | sequence | 916,229 |
| 100 | enabled | create | 385,246 |
| 100 | enabled | create.empty | 566,603 |
| 100 | enabled | attachments | 2,341,709 |
| 100 | enabled | value.attached | 2,704,344 |
| 100 | enabled | values.attached | 1,433,973 |
| 100 | enabled | values.attached.text | 2,056,277 |
| 100 | single.range | insert | 631,290 |
| 100 | single.range | replace | 265,721 |
| 100 | single.range | remove | 503,380 |
| 100 | single.range | apply | 396,715 |
| 100 | single.range | sequence | 764,101 |
| 100 | single.range | create | 255,523 |
| 100 | single.range | create.empty | 422,188 |
| 100 | single.range | attachments | 1,719,780 |
| 100 | single.range | value.attached | 1,879,287 |
| 100 | single.range | values.attached | 557,059 |
| 100 | single.range | values.attached.text | 1,887,340 |
| 100 | ranges | insert | 700,830 |
| 100 | ranges | replace | 290,969 |
| 100 | ranges | remove | 412,842 |
| 100 | ranges | apply | 269,323 |
| 100 | ranges | sequence | 458,021 |
| 100 | ranges | create | 273,025 |
| 100 | ranges | create.empty | 456,957 |
| 100 | ranges | attachments | 1,108,675 |
| 100 | ranges | value.attached | 2,083,842 |
| 100 | ranges | values.attached | 372,459 |
| 100 | ranges | values.attached.text | 993,403 |
| 6000 | disabled | insert | 1,108,825 |
| 6000 | disabled | replace | 403,863 |
| 6000 | disabled | remove | 526,109 |
| 6000 | disabled | apply | 324,927 |
| 6000 | disabled | sequence | 811,378 |
| 6000 | disabled | create | 692,934 |
| 6000 | disabled | create.empty | 1,862,072 |
| 6000 | disabled | attachments | 2,921,020 |
| 6000 | disabled | value.attached | 3,096,696 |
| 6000 | disabled | values.attached | 52,753 |
| 6000 | disabled | values.attached.text | 1,699,726 |
| 6000 | enabled | insert | 783,384 |
| 6000 | enabled | replace | 356,971 |
| 6000 | enabled | remove | 432,904 |
| 6000 | enabled | apply | 270,007 |
| 6000 | enabled | sequence | 996,230 |
| 6000 | enabled | create | 259,698 |
| 6000 | enabled | create.empty | 433,116 |
| 6000 | enabled | attachments | 2,413,458 |
| 6000 | enabled | value.attached | 2,782,798 |
| 6000 | enabled | values.attached | 68,597 |
| 6000 | enabled | values.attached.text | 1,938,889 |
| 6000 | single.range | insert | 744,220 |
| 6000 | single.range | replace | 315,314 |
| 6000 | single.range | remove | 404,853 |
| 6000 | single.range | apply | 252,908 |
| 6000 | single.range | sequence | 574,724 |
| 6000 | single.range | create | 211,602 |
| 6000 | single.range | create.empty | 466,391 |
| 6000 | single.range | attachments | 1,237,051 |
| 6000 | single.range | value.attached | 3,137,856 |
| 6000 | single.range | values.attached | 7,356 |
| 6000 | single.range | values.attached.text | 1,283,711 |
| 6000 | ranges | insert | 332,298 |
| 6000 | ranges | replace | 193,470 |
| 6000 | ranges | remove | 304,170 |
| 6000 | ranges | apply | 294,108 |
| 6000 | ranges | sequence | 32,784 |
| 6000 | ranges | create | 46,053 |
| 6000 | ranges | create.empty | 400,261 |
| 6000 | ranges | attachments | 121,840 |
| 6000 | ranges | value.attached | 2,317,529 |
| 6000 | ranges | values.attached | 10,441 |
| 6000 | ranges | values.attached.text | 41,845 |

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

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. Payloads, transport encoding and explicit JS process garbage collection are outside API timings. Memory estimates cover one instance’s native allocation and JS binding slots, excluding application-owned attachment payloads.
