# Attachment benchmarks

2026-12-10T13:03:18.598Z · local run

3 runs; median throughput in ops/s. One attachment value per range, not per Frame.

| Frames | Mode | Operation | ops/s |
| ---: | --- | --- | ---: |
| 100 | disabled | insert | 1,147,966 |
| 100 | disabled | replace | 496,374 |
| 100 | disabled | remove | 880,207 |
| 100 | disabled | apply | 810,969 |
| 100 | disabled | sequence | 1,472,904 |
| 100 | disabled | create | 842,400 |
| 100 | disabled | create.empty | 1,803,492 |
| 100 | disabled | attachments | 5,048,998 |
| 100 | disabled | value.attached | 3,161,958 |
| 100 | disabled | values.attached | 1,337,142 |
| 100 | disabled | values.attached.text | 1,779,593 |
| 100 | enabled | insert | 611,407 |
| 100 | enabled | replace | 283,396 |
| 100 | enabled | remove | 581,030 |
| 100 | enabled | apply | 467,851 |
| 100 | enabled | sequence | 1,021,090 |
| 100 | enabled | create | 259,352 |
| 100 | enabled | create.empty | 519,793 |
| 100 | enabled | attachments | 3,326,160 |
| 100 | enabled | value.attached | 2,186,924 |
| 100 | enabled | values.attached | 1,346,217 |
| 100 | enabled | values.attached.text | 2,098,898 |
| 100 | single.range | insert | 654,674 |
| 100 | single.range | replace | 333,116 |
| 100 | single.range | remove | 423,969 |
| 100 | single.range | apply | 340,122 |
| 100 | single.range | sequence | 696,563 |
| 100 | single.range | create | 205,205 |
| 100 | single.range | create.empty | 377,967 |
| 100 | single.range | attachments | 2,203,157 |
| 100 | single.range | value.attached | 2,341,977 |
| 100 | single.range | values.attached | 1,240,742 |
| 100 | single.range | values.attached.text | 2,257,496 |
| 100 | ranges | insert | 681,502 |
| 100 | ranges | replace | 317,043 |
| 100 | ranges | remove | 529,579 |
| 100 | ranges | apply | 342,550 |
| 100 | ranges | sequence | 530,758 |
| 100 | ranges | create | 230,856 |
| 100 | ranges | create.empty | 500,997 |
| 100 | ranges | attachments | 1,885,082 |
| 100 | ranges | value.attached | 2,575,696 |
| 100 | ranges | values.attached | 806,156 |
| 100 | ranges | values.attached.text | 956,183 |
| 6000 | disabled | insert | 1,168,466 |
| 6000 | disabled | replace | 471,867 |
| 6000 | disabled | remove | 927,169 |
| 6000 | disabled | apply | 663,089 |
| 6000 | disabled | sequence | 1,536,125 |
| 6000 | disabled | create | 817,891 |
| 6000 | disabled | create.empty | 1,635,750 |
| 6000 | disabled | attachments | 4,846,477 |
| 6000 | disabled | value.attached | 3,065,524 |
| 6000 | disabled | values.attached | 74,226 |
| 6000 | disabled | values.attached.text | 2,164,733 |
| 6000 | enabled | insert | 798,838 |
| 6000 | enabled | replace | 325,062 |
| 6000 | enabled | remove | 713,875 |
| 6000 | enabled | apply | 611,065 |
| 6000 | enabled | sequence | 835,790 |
| 6000 | enabled | create | 275,700 |
| 6000 | enabled | create.empty | 414,434 |
| 6000 | enabled | attachments | 2,598,243 |
| 6000 | enabled | value.attached | 2,514,735 |
| 6000 | enabled | values.attached | 75,595 |
| 6000 | enabled | values.attached.text | 1,825,271 |
| 6000 | single.range | insert | 697,221 |
| 6000 | single.range | replace | 323,510 |
| 6000 | single.range | remove | 384,772 |
| 6000 | single.range | apply | 447,634 |
| 6000 | single.range | sequence | 679,535 |
| 6000 | single.range | create | 244,772 |
| 6000 | single.range | create.empty | 478,432 |
| 6000 | single.range | attachments | 2,227,782 |
| 6000 | single.range | value.attached | 3,638,948 |
| 6000 | single.range | values.attached | 77,913 |
| 6000 | single.range | values.attached.text | 1,914,019 |
| 6000 | ranges | insert | 361,850 |
| 6000 | ranges | replace | 212,150 |
| 6000 | ranges | remove | 287,505 |
| 6000 | ranges | apply | 197,423 |
| 6000 | ranges | sequence | 30,848 |
| 6000 | ranges | create | 46,325 |
| 6000 | ranges | create.empty | 417,503 |
| 6000 | ranges | attachments | 151,131 |
| 6000 | ranges | value.attached | 3,818,046 |
| 6000 | ranges | values.attached | 27,487 |
| 6000 | ranges | values.attached.text | 71,996 |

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
