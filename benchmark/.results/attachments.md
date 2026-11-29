# Attachment benchmarks

2026-11-29T19:24:26.452Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/46299978117)

3 runs; median throughput in ops/s. One attachment value per range, not per Frame.

| Frames | Mode | Operation | ops/s |
| ---: | --- | --- | ---: |
| 100 | disabled | insert | 1,328,834 |
| 100 | disabled | replace | 629,181 |
| 100 | disabled | remove | 811,872 |
| 100 | disabled | apply | 673,970 |
| 100 | disabled | sequence | 1,314,507 |
| 100 | disabled | create | 863,677 |
| 100 | disabled | create.empty | 2,480,314 |
| 100 | disabled | attachments | 6,021,652 |
| 100 | disabled | value.attached | 4,188,602 |
| 100 | disabled | values.attached | 1,896,870 |
| 100 | disabled | values.attached.text | 3,461,158 |
| 100 | enabled | insert | 1,057,471 |
| 100 | enabled | replace | 602,376 |
| 100 | enabled | remove | 814,524 |
| 100 | enabled | apply | 621,392 |
| 100 | enabled | sequence | 1,514,282 |
| 100 | enabled | create | 422,051 |
| 100 | enabled | create.empty | 711,845 |
| 100 | enabled | attachments | 4,116,012 |
| 100 | enabled | value.attached | 3,922,881 |
| 100 | enabled | values.attached | 2,128,393 |
| 100 | enabled | values.attached.text | 1,909,622 |
| 100 | single.range | insert | 1,135,141 |
| 100 | single.range | replace | 522,503 |
| 100 | single.range | remove | 750,373 |
| 100 | single.range | apply | 730,785 |
| 100 | single.range | sequence | 898,673 |
| 100 | single.range | create | 377,173 |
| 100 | single.range | create.empty | 768,795 |
| 100 | single.range | attachments | 2,137,693 |
| 100 | single.range | value.attached | 3,761,199 |
| 100 | single.range | values.attached | 596,664 |
| 100 | single.range | values.attached.text | 1,983,863 |
| 100 | ranges | insert | 1,208,998 |
| 100 | ranges | replace | 578,986 |
| 100 | ranges | remove | 715,507 |
| 100 | ranges | apply | 659,480 |
| 100 | ranges | sequence | 661,619 |
| 100 | ranges | create | 270,662 |
| 100 | ranges | create.empty | 756,426 |
| 100 | ranges | attachments | 2,142,683 |
| 100 | ranges | value.attached | 3,512,923 |
| 100 | ranges | values.attached | 758,238 |
| 100 | ranges | values.attached.text | 1,503,241 |
| 6000 | disabled | insert | 1,371,602 |
| 6000 | disabled | replace | 606,630 |
| 6000 | disabled | remove | 803,704 |
| 6000 | disabled | apply | 760,677 |
| 6000 | disabled | sequence | 1,592,300 |
| 6000 | disabled | create | 606,953 |
| 6000 | disabled | create.empty | 2,042,310 |
| 6000 | disabled | attachments | 5,138,960 |
| 6000 | disabled | value.attached | 5,577,031 |
| 6000 | disabled | values.attached | 110,848 |
| 6000 | disabled | values.attached.text | 2,317,938 |
| 6000 | enabled | insert | 1,101,593 |
| 6000 | enabled | replace | 469,180 |
| 6000 | enabled | remove | 850,011 |
| 6000 | enabled | apply | 599,196 |
| 6000 | enabled | sequence | 1,414,609 |
| 6000 | enabled | create | 398,188 |
| 6000 | enabled | create.empty | 680,134 |
| 6000 | enabled | attachments | 4,041,841 |
| 6000 | enabled | value.attached | 3,473,443 |
| 6000 | enabled | values.attached | 110,133 |
| 6000 | enabled | values.attached.text | 2,057,354 |
| 6000 | single.range | insert | 1,237,566 |
| 6000 | single.range | replace | 579,536 |
| 6000 | single.range | remove | 683,484 |
| 6000 | single.range | apply | 594,977 |
| 6000 | single.range | sequence | 802,716 |
| 6000 | single.range | create | 347,917 |
| 6000 | single.range | create.empty | 690,951 |
| 6000 | single.range | attachments | 2,539,616 |
| 6000 | single.range | value.attached | 3,619,925 |
| 6000 | single.range | values.attached | 13,443 |
| 6000 | single.range | values.attached.text | 2,000,129 |
| 6000 | ranges | insert | 460,263 |
| 6000 | ranges | replace | 336,788 |
| 6000 | ranges | remove | 574,439 |
| 6000 | ranges | apply | 385,781 |
| 6000 | ranges | sequence | 36,332 |
| 6000 | ranges | create | 52,579 |
| 6000 | ranges | create.empty | 645,961 |
| 6000 | ranges | attachments | 199,717 |
| 6000 | ranges | value.attached | 3,669,010 |
| 6000 | ranges | values.attached | 15,713 |
| 6000 | ranges | values.attached.text | 110,830 |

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

Measured on Node 24.22.3, V8 13.6.233.17-node.63, linux x64, AMD EPYC 9V74 80-Core Processor. Payloads, transport encoding and explicit JS process garbage collection are outside API timings. Memory estimates cover one instance’s native allocation and JS binding slots, excluding application-owned attachment payloads.
