# Attachment benchmarks

2026-12-12T15:39:20.508Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/48991815778)

3 runs; median throughput in ops/s. One attachment value per range, not per Frame.

| Frames | Mode | Operation | ops/s |
| ---: | --- | --- | ---: |
| 100 | disabled | insert | 1,186,511 |
| 100 | disabled | replace | 550,384 |
| 100 | disabled | remove | 926,693 |
| 100 | disabled | apply | 1,018,976 |
| 100 | disabled | sequence | 1,416,309 |
| 100 | disabled | create | 962,924 |
| 100 | disabled | create.empty | 2,279,910 |
| 100 | disabled | attachments | 4,934,164 |
| 100 | disabled | value.attached | 3,711,520 |
| 100 | disabled | values.attached | 1,702,748 |
| 100 | disabled | values.attached.text | 1,878,089 |
| 100 | enabled | insert | 973,499 |
| 100 | enabled | replace | 376,172 |
| 100 | enabled | remove | 622,368 |
| 100 | enabled | apply | 327,326 |
| 100 | enabled | sequence | 656,267 |
| 100 | enabled | create | 430,600 |
| 100 | enabled | create.empty | 778,662 |
| 100 | enabled | attachments | 2,384,377 |
| 100 | enabled | value.attached | 2,187,707 |
| 100 | enabled | values.attached | 1,349,863 |
| 100 | enabled | values.attached.text | 1,399,472 |
| 100 | single.range | insert | 885,567 |
| 100 | single.range | replace | 416,061 |
| 100 | single.range | remove | 662,833 |
| 100 | single.range | apply | 521,519 |
| 100 | single.range | sequence | 627,045 |
| 100 | single.range | create | 249,127 |
| 100 | single.range | create.empty | 701,748 |
| 100 | single.range | attachments | 1,659,983 |
| 100 | single.range | value.attached | 1,934,470 |
| 100 | single.range | values.attached | 1,353,273 |
| 100 | single.range | values.attached.text | 1,782,188 |
| 100 | ranges | insert | 900,871 |
| 100 | ranges | replace | 416,382 |
| 100 | ranges | remove | 480,177 |
| 100 | ranges | apply | 332,371 |
| 100 | ranges | sequence | 512,457 |
| 100 | ranges | create | 352,108 |
| 100 | ranges | create.empty | 774,276 |
| 100 | ranges | attachments | 1,565,397 |
| 100 | ranges | value.attached | 2,125,158 |
| 100 | ranges | values.attached | 794,089 |
| 100 | ranges | values.attached.text | 962,560 |
| 6000 | disabled | insert | 1,056,868 |
| 6000 | disabled | replace | 596,835 |
| 6000 | disabled | remove | 961,345 |
| 6000 | disabled | apply | 647,616 |
| 6000 | disabled | sequence | 1,254,693 |
| 6000 | disabled | create | 918,429 |
| 6000 | disabled | create.empty | 2,154,515 |
| 6000 | disabled | attachments | 3,970,737 |
| 6000 | disabled | value.attached | 3,087,747 |
| 6000 | disabled | values.attached | 168,147 |
| 6000 | disabled | values.attached.text | 1,806,268 |
| 6000 | enabled | insert | 946,020 |
| 6000 | enabled | replace | 367,330 |
| 6000 | enabled | remove | 684,823 |
| 6000 | enabled | apply | 413,359 |
| 6000 | enabled | sequence | 805,943 |
| 6000 | enabled | create | 342,447 |
| 6000 | enabled | create.empty | 629,152 |
| 6000 | enabled | attachments | 2,460,587 |
| 6000 | enabled | value.attached | 3,100,424 |
| 6000 | enabled | values.attached | 160,166 |
| 6000 | enabled | values.attached.text | 1,673,959 |
| 6000 | single.range | insert | 796,262 |
| 6000 | single.range | replace | 358,787 |
| 6000 | single.range | remove | 588,104 |
| 6000 | single.range | apply | 464,929 |
| 6000 | single.range | sequence | 725,609 |
| 6000 | single.range | create | 302,168 |
| 6000 | single.range | create.empty | 688,656 |
| 6000 | single.range | attachments | 1,467,631 |
| 6000 | single.range | value.attached | 2,128,647 |
| 6000 | single.range | values.attached | 163,326 |
| 6000 | single.range | values.attached.text | 2,121,933 |
| 6000 | ranges | insert | 465,352 |
| 6000 | ranges | replace | 257,596 |
| 6000 | ranges | remove | 382,859 |
| 6000 | ranges | apply | 240,460 |
| 6000 | ranges | sequence | 34,729 |
| 6000 | ranges | create | 52,863 |
| 6000 | ranges | create.empty | 679,949 |
| 6000 | ranges | attachments | 181,264 |
| 6000 | ranges | value.attached | 2,471,370 |
| 6000 | ranges | values.attached | 53,118 |
| 6000 | ranges | values.attached.text | 78,037 |

| Frames | Mode | Estimated MiB | Snapshot KiB | Snapshot gzip KiB | Update bytes |
| ---: | --- | ---: | ---: | ---: | ---: |
| 100 | disabled | 0.0006 | 0.11 | 0.04 | 13 |
| 100 | enabled | 0.0006 | 0.12 | 0.04 | 13 |
| 100 | single.range | 0.0007 | 0.12 | 0.04 | 13 |
| 100 | ranges | 0.0010 | 0.13 | 0.06 | 14 |
| 6000 | disabled | 0.0119 | 5.88 | 0.07 | 14 |
| 6000 | enabled | 0.0119 | 5.88 | 0.07 | 14 |
| 6000 | single.range | 0.0119 | 5.88 | 0.07 | 14 |
| 6000 | ranges | 0.0242 | 6.08 | 0.08 | 15 |

Measured on Node 24.22.3, V8 13.6.233.17-node.63, linux x64, AMD EPYC 7763 64-Core Processor. Payloads, transport encoding and explicit JS process garbage collection are outside API timings. Memory estimates cover one instance’s native allocation and JS binding slots, excluding application-owned attachment payloads.
