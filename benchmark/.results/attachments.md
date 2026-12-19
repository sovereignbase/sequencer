# Attachment benchmarks

2026-12-19T10:22:56.908Z · local run

3 runs; median throughput in ops/s. One attachment value per range, not per Frame.

| Frames | Mode | Operation | ops/s |
| ---: | --- | --- | ---: |
| 100 | disabled | insert | 197,714 |
| 100 | disabled | replace | 125,680 |
| 100 | disabled | remove | 151,099 |
| 100 | disabled | apply | 194,761 |
| 100 | disabled | sequence | 709,454 |
| 100 | disabled | create | 126,591 |
| 100 | disabled | create.empty | 105,890 |
| 100 | disabled | attachments | 3,054,209 |
| 100 | disabled | frame.attached | 2,602,453 |
| 100 | disabled | footage.attached | 3,501,753 |
| 100 | enabled | insert | 178,701 |
| 100 | enabled | replace | 116,457 |
| 100 | enabled | remove | 144,192 |
| 100 | enabled | apply | 137,277 |
| 100 | enabled | sequence | 638,001 |
| 100 | enabled | create | 87,763 |
| 100 | enabled | create.empty | 79,718 |
| 100 | enabled | attachments | 1,361,815 |
| 100 | enabled | frame.attached | 1,648,588 |
| 100 | enabled | footage.attached | 1,212,480 |
| 100 | single.range | insert | 159,726 |
| 100 | single.range | replace | 98,199 |
| 100 | single.range | remove | 127,575 |
| 100 | single.range | apply | 140,083 |
| 100 | single.range | sequence | 455,518 |
| 100 | single.range | create | 90,651 |
| 100 | single.range | create.empty | 74,883 |
| 100 | single.range | attachments | 1,886,384 |
| 100 | single.range | frame.attached | 1,692,667 |
| 100 | single.range | footage.attached | 1,546,244 |
| 100 | ranges | insert | 155,163 |
| 100 | ranges | replace | 104,398 |
| 100 | ranges | remove | 129,257 |
| 100 | ranges | apply | 140,993 |
| 100 | ranges | sequence | 332,049 |
| 100 | ranges | create | 85,932 |
| 100 | ranges | create.empty | 80,281 |
| 100 | ranges | attachments | 1,765,860 |
| 100 | ranges | frame.attached | 2,160,565 |
| 100 | ranges | footage.attached | 1,282,565 |
| 6000 | disabled | insert | 235,632 |
| 6000 | disabled | replace | 124,895 |
| 6000 | disabled | remove | 153,630 |
| 6000 | disabled | apply | 180,362 |
| 6000 | disabled | sequence | 677,081 |
| 6000 | disabled | create | 134,130 |
| 6000 | disabled | create.empty | 101,772 |
| 6000 | disabled | attachments | 3,008,668 |
| 6000 | disabled | frame.attached | 2,508,037 |
| 6000 | disabled | footage.attached | 2,090,596 |
| 6000 | enabled | insert | 181,800 |
| 6000 | enabled | replace | 118,312 |
| 6000 | enabled | remove | 156,238 |
| 6000 | enabled | apply | 139,993 |
| 6000 | enabled | sequence | 615,528 |
| 6000 | enabled | create | 100,134 |
| 6000 | enabled | create.empty | 84,776 |
| 6000 | enabled | attachments | 2,295,771 |
| 6000 | enabled | frame.attached | 1,995,907 |
| 6000 | enabled | footage.attached | 1,818,585 |
| 6000 | single.range | insert | 174,278 |
| 6000 | single.range | replace | 109,684 |
| 6000 | single.range | remove | 136,686 |
| 6000 | single.range | apply | 144,473 |
| 6000 | single.range | sequence | 437,594 |
| 6000 | single.range | create | 87,171 |
| 6000 | single.range | create.empty | 74,445 |
| 6000 | single.range | attachments | 1,246,861 |
| 6000 | single.range | frame.attached | 1,679,308 |
| 6000 | single.range | footage.attached | 1,558,926 |
| 6000 | ranges | insert | 137,359 |
| 6000 | ranges | replace | 93,835 |
| 6000 | ranges | remove | 118,617 |
| 6000 | ranges | apply | 129,519 |
| 6000 | ranges | sequence | 24,856 |
| 6000 | ranges | create | 24,925 |
| 6000 | ranges | create.empty | 59,666 |
| 6000 | ranges | attachments | 185,654 |
| 6000 | ranges | frame.attached | 2,222,825 |
| 6000 | ranges | footage.attached | 74,432 |

| Frames | Mode | Estimated KiB | Snapshot KiB | Snapshot gzip KiB | Update bytes |
| ---: | --- | ---: | ---: | ---: | ---: |
| 100 | disabled | 0.47 | 0.14 | 0.06 | 36 |
| 100 | enabled | 0.47 | 0.14 | 0.07 | 36 |
| 100 | single.range | 0.48 | 0.14 | 0.07 | 36 |
| 100 | ranges | 0.95 | 0.16 | 0.08 | 37 |
| 6000 | disabled | 0.47 | 5.90 | 0.10 | 37 |
| 6000 | enabled | 0.47 | 5.91 | 0.10 | 37 |
| 6000 | single.range | 0.48 | 5.91 | 0.10 | 37 |
| 6000 | ranges | 24.73 | 6.10 | 0.12 | 38 |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. Payloads, transport encoding and explicit JS process garbage collection are outside API timings. Memory estimates cover one instance’s native allocation and JS array slots, including Footage arrays. Referenced Footage and attachment payload contents are excluded.
