# Attachment benchmarks

2026-11-28T15:22:07.205Z · local run

3 runs; median throughput in ops/s. One attachment value per range, not per Frame.

| Frames | Mode | Operation | ops/s |
| ---: | --- | --- | ---: |
| 100 | disabled | insert | 1,544,990 |
| 100 | disabled | replace | 578,257 |
| 100 | disabled | remove | 936,742 |
| 100 | disabled | apply | 1,122,730 |
| 100 | disabled | sequence | 1,488,913 |
| 100 | disabled | create | 1,013,774 |
| 100 | disabled | create.empty | 2,160,053 |
| 100 | disabled | attachments | 6,736,842 |
| 100 | enabled | insert | 1,144,278 |
| 100 | enabled | replace | 485,994 |
| 100 | enabled | remove | 763,346 |
| 100 | enabled | attach | 421,732 |
| 100 | enabled | apply | 549,463 |
| 100 | enabled | sequence | 735,163 |
| 100 | enabled | create | 281,071 |
| 100 | enabled | create.empty | 407,859 |
| 100 | enabled | attachments | 3,292,869 |
| 100 | single.range | insert | 290,192 |
| 100 | single.range | replace | 173,386 |
| 100 | single.range | remove | 414,853 |
| 100 | single.range | attach | 433,710 |
| 100 | single.range | apply | 592,545 |
| 100 | single.range | sequence | 594,713 |
| 100 | single.range | create | 283,892 |
| 100 | single.range | create.empty | 415,714 |
| 100 | single.range | attachments | 3,262,056 |
| 100 | ranges | insert | 354,681 |
| 100 | ranges | replace | 219,826 |
| 100 | ranges | remove | 589,705 |
| 100 | ranges | attach | 409,966 |
| 100 | ranges | apply | 615,903 |
| 100 | ranges | sequence | 511,089 |
| 100 | ranges | create | 272,313 |
| 100 | ranges | create.empty | 398,459 |
| 100 | ranges | attachments | 2,830,782 |
| 6000 | disabled | insert | 1,666,429 |
| 6000 | disabled | replace | 640,225 |
| 6000 | disabled | remove | 989,109 |
| 6000 | disabled | apply | 1,761,228 |
| 6000 | disabled | sequence | 2,519,763 |
| 6000 | disabled | create | 1,058,877 |
| 6000 | disabled | create.empty | 2,256,501 |
| 6000 | disabled | attachments | 6,467,709 |
| 6000 | enabled | insert | 1,069,312 |
| 6000 | enabled | replace | 501,650 |
| 6000 | enabled | remove | 711,964 |
| 6000 | enabled | attach | 478,149 |
| 6000 | enabled | apply | 860,577 |
| 6000 | enabled | sequence | 738,231 |
| 6000 | enabled | create | 309,715 |
| 6000 | enabled | create.empty | 438,757 |
| 6000 | enabled | attachments | 4,647,680 |
| 6000 | single.range | insert | 326,447 |
| 6000 | single.range | replace | 196,434 |
| 6000 | single.range | remove | 575,438 |
| 6000 | single.range | attach | 472,667 |
| 6000 | single.range | apply | 564,849 |
| 6000 | single.range | sequence | 576,074 |
| 6000 | single.range | create | 300,529 |
| 6000 | single.range | create.empty | 398,275 |
| 6000 | single.range | attachments | 2,777,232 |
| 6000 | ranges | insert | 319,876 |
| 6000 | ranges | replace | 153,328 |
| 6000 | ranges | remove | 314,150 |
| 6000 | ranges | attach | 119,147 |
| 6000 | ranges | apply | 113,456 |
| 6000 | ranges | sequence | 50,850 |
| 6000 | ranges | create | 58,392 |
| 6000 | ranges | create.empty | 552,066 |
| 6000 | ranges | attachments | 329,927 |

| Frames | Mode | Estimated MiB | Snapshot KiB | Snapshot gzip KiB | Update bytes |
| ---: | --- | ---: | ---: | ---: | ---: |
| 100 | disabled | 0.0006 | 0.11 | 0.04 | 13 |
| 100 | enabled | 0.0006 | 0.12 | 0.05 | 13 |
| 100 | single.range | 0.0010 | 0.14 | 0.06 | 28 |
| 100 | ranges | 0.0011 | 0.15 | 0.07 | 28 |
| 6000 | disabled | 0.0119 | 5.88 | 0.07 | 14 |
| 6000 | enabled | 0.0119 | 5.89 | 0.08 | 14 |
| 6000 | single.range | 0.0123 | 5.90 | 0.09 | 29 |
| 6000 | ranges | 0.0188 | 7.17 | 0.71 | 29 |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. Payloads, transport encoding and explicit JS process garbage collection are outside API timings. Memory estimates cover one instance’s native allocation and JS binding slots, excluding application-owned attachment payloads.
