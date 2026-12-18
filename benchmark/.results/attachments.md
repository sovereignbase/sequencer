# Attachment benchmarks

2026-12-18T18:02:31.207Z · local run

3 runs; median throughput in ops/s. One attachment value per range, not per Frame.

| Frames | Mode | Operation | ops/s |
| ---: | --- | --- | ---: |
| 100 | disabled | insert | 215,485 |
| 100 | disabled | replace | 126,259 |
| 100 | disabled | remove | 139,950 |
| 100 | disabled | apply | 174,190 |
| 100 | disabled | sequence | 816,278 |
| 100 | disabled | create | 124,085 |
| 100 | disabled | create.empty | 105,444 |
| 100 | disabled | attachments | 3,121,475 |
| 100 | disabled | frame.attached | 3,199,125 |
| 100 | disabled | footage.attached | 2,984,118 |
| 100 | enabled | insert | 200,989 |
| 100 | enabled | replace | 106,725 |
| 100 | enabled | remove | 133,780 |
| 100 | enabled | apply | 136,296 |
| 100 | enabled | sequence | 704,046 |
| 100 | enabled | create | 91,055 |
| 100 | enabled | create.empty | 83,912 |
| 100 | enabled | attachments | 1,898,626 |
| 100 | enabled | frame.attached | 1,893,622 |
| 100 | enabled | footage.attached | 1,472,719 |
| 100 | single.range | insert | 178,998 |
| 100 | single.range | replace | 91,919 |
| 100 | single.range | remove | 133,751 |
| 100 | single.range | apply | 142,969 |
| 100 | single.range | sequence | 536,045 |
| 100 | single.range | create | 85,835 |
| 100 | single.range | create.empty | 77,907 |
| 100 | single.range | attachments | 1,842,306 |
| 100 | single.range | frame.attached | 1,590,371 |
| 100 | single.range | footage.attached | 1,795,625 |
| 100 | ranges | insert | 167,058 |
| 100 | ranges | replace | 125,437 |
| 100 | ranges | remove | 124,622 |
| 100 | ranges | apply | 128,988 |
| 100 | ranges | sequence | 336,337 |
| 100 | ranges | create | 81,928 |
| 100 | ranges | create.empty | 83,278 |
| 100 | ranges | attachments | 1,963,520 |
| 100 | ranges | frame.attached | 1,872,885 |
| 100 | ranges | footage.attached | 982,973 |
| 6000 | disabled | insert | 192,541 |
| 6000 | disabled | replace | 127,351 |
| 6000 | disabled | remove | 147,531 |
| 6000 | disabled | apply | 151,371 |
| 6000 | disabled | sequence | 824,128 |
| 6000 | disabled | create | 128,488 |
| 6000 | disabled | create.empty | 109,586 |
| 6000 | disabled | attachments | 2,994,699 |
| 6000 | disabled | frame.attached | 1,989,025 |
| 6000 | disabled | footage.attached | 2,778,079 |
| 6000 | enabled | insert | 188,015 |
| 6000 | enabled | replace | 117,679 |
| 6000 | enabled | remove | 139,652 |
| 6000 | enabled | apply | 145,365 |
| 6000 | enabled | sequence | 667,117 |
| 6000 | enabled | create | 93,308 |
| 6000 | enabled | create.empty | 88,646 |
| 6000 | enabled | attachments | 2,371,194 |
| 6000 | enabled | frame.attached | 2,170,354 |
| 6000 | enabled | footage.attached | 1,719,816 |
| 6000 | single.range | insert | 164,821 |
| 6000 | single.range | replace | 110,226 |
| 6000 | single.range | remove | 136,811 |
| 6000 | single.range | apply | 143,418 |
| 6000 | single.range | sequence | 511,646 |
| 6000 | single.range | create | 90,915 |
| 6000 | single.range | create.empty | 76,332 |
| 6000 | single.range | attachments | 1,703,614 |
| 6000 | single.range | frame.attached | 1,845,502 |
| 6000 | single.range | footage.attached | 1,922,193 |
| 6000 | ranges | insert | 120,997 |
| 6000 | ranges | replace | 84,765 |
| 6000 | ranges | remove | 122,354 |
| 6000 | ranges | apply | 134,301 |
| 6000 | ranges | sequence | 37,794 |
| 6000 | ranges | create | 34,348 |
| 6000 | ranges | create.empty | 80,013 |
| 6000 | ranges | attachments | 200,528 |
| 6000 | ranges | frame.attached | 1,856,502 |
| 6000 | ranges | footage.attached | 101,350 |

| Frames | Mode | Estimated KiB | Snapshot KiB | Snapshot gzip KiB | Update bytes |
| ---: | --- | ---: | ---: | ---: | ---: |
| 100 | disabled | 0.47 | 0.14 | 0.06 | 36 |
| 100 | enabled | 0.47 | 0.14 | 0.07 | 36 |
| 100 | single.range | 0.48 | 0.14 | 0.07 | 36 |
| 100 | ranges | 0.95 | 0.16 | 0.08 | 37 |
| 6000 | disabled | 0.47 | 5.90 | 0.10 | 37 |
| 6000 | enabled | 0.47 | 5.91 | 0.10 | 37 |
| 6000 | single.range | 0.48 | 5.91 | 0.11 | 37 |
| 6000 | ranges | 24.73 | 6.10 | 0.12 | 38 |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. Payloads, transport encoding and explicit JS process garbage collection are outside API timings. Memory estimates cover one instance’s native allocation and JS array slots, including Footage arrays. Referenced Footage and attachment payload contents are excluded.
