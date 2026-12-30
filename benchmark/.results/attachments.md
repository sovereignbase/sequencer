# Attachment benchmarks

2026-12-30T02:02:17.079Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/52658166918)

3 runs; median throughput in ops/s. One attachment value per range, not per Frame.

| Frames | Mode | Operation | ops/s |
| ---: | --- | --- | ---: |
| 100 | disabled | insert | 1,257,611 |
| 100 | disabled | replace | 535,020 |
| 100 | disabled | remove | 1,006,759 |
| 100 | disabled | apply | 727,009 |
| 100 | disabled | sequence | 1,131,928 |
| 100 | disabled | create | 915,537 |
| 100 | disabled | create.empty | 2,215,080 |
| 100 | disabled | attachments | 4,753,483 |
| 100 | disabled | value.attached | 3,706,345 |
| 100 | disabled | values.attached | 1,710,000 |
| 100 | disabled | values.attached.text | 2,234,995 |
| 100 | enabled | insert | 946,755 |
| 100 | enabled | replace | 408,844 |
| 100 | enabled | remove | 590,756 |
| 100 | enabled | apply | 327,971 |
| 100 | enabled | sequence | 1,087,089 |
| 100 | enabled | create | 405,242 |
| 100 | enabled | create.empty | 676,560 |
| 100 | enabled | attachments | 2,667,675 |
| 100 | enabled | value.attached | 2,358,697 |
| 100 | enabled | values.attached | 1,300,251 |
| 100 | enabled | values.attached.text | 1,858,448 |
| 100 | single.range | insert | 952,172 |
| 100 | single.range | replace | 362,781 |
| 100 | single.range | remove | 628,558 |
| 100 | single.range | apply | 454,723 |
| 100 | single.range | sequence | 624,244 |
| 100 | single.range | create | 282,498 |
| 100 | single.range | create.empty | 711,132 |
| 100 | single.range | attachments | 1,571,539 |
| 100 | single.range | value.attached | 1,997,179 |
| 100 | single.range | values.attached | 1,280,838 |
| 100 | single.range | values.attached.text | 1,374,915 |
| 100 | ranges | insert | 1,015,499 |
| 100 | ranges | replace | 379,627 |
| 100 | ranges | remove | 747,188 |
| 100 | ranges | apply | 590,242 |
| 100 | ranges | sequence | 505,862 |
| 100 | ranges | create | 260,942 |
| 100 | ranges | create.empty | 713,707 |
| 100 | ranges | attachments | 1,722,256 |
| 100 | ranges | value.attached | 2,349,192 |
| 100 | ranges | values.attached | 792,347 |
| 100 | ranges | values.attached.text | 929,754 |
| 6000 | disabled | insert | 1,192,655 |
| 6000 | disabled | replace | 518,853 |
| 6000 | disabled | remove | 877,536 |
| 6000 | disabled | apply | 968,342 |
| 6000 | disabled | sequence | 1,215,635 |
| 6000 | disabled | create | 917,428 |
| 6000 | disabled | create.empty | 2,177,687 |
| 6000 | disabled | attachments | 3,944,802 |
| 6000 | disabled | value.attached | 3,188,969 |
| 6000 | disabled | values.attached | 148,583 |
| 6000 | disabled | values.attached.text | 1,617,012 |
| 6000 | enabled | insert | 955,756 |
| 6000 | enabled | replace | 371,655 |
| 6000 | enabled | remove | 620,760 |
| 6000 | enabled | apply | 320,959 |
| 6000 | enabled | sequence | 771,776 |
| 6000 | enabled | create | 387,060 |
| 6000 | enabled | create.empty | 712,098 |
| 6000 | enabled | attachments | 2,948,670 |
| 6000 | enabled | value.attached | 2,475,522 |
| 6000 | enabled | values.attached | 153,569 |
| 6000 | enabled | values.attached.text | 1,345,908 |
| 6000 | single.range | insert | 838,063 |
| 6000 | single.range | replace | 368,319 |
| 6000 | single.range | remove | 524,173 |
| 6000 | single.range | apply | 464,126 |
| 6000 | single.range | sequence | 636,807 |
| 6000 | single.range | create | 350,373 |
| 6000 | single.range | create.empty | 683,127 |
| 6000 | single.range | attachments | 1,516,148 |
| 6000 | single.range | value.attached | 2,044,710 |
| 6000 | single.range | values.attached | 156,174 |
| 6000 | single.range | values.attached.text | 1,482,991 |
| 6000 | ranges | insert | 477,891 |
| 6000 | ranges | replace | 268,236 |
| 6000 | ranges | remove | 462,363 |
| 6000 | ranges | apply | 352,843 |
| 6000 | ranges | sequence | 37,821 |
| 6000 | ranges | create | 55,820 |
| 6000 | ranges | create.empty | 664,049 |
| 6000 | ranges | attachments | 171,624 |
| 6000 | ranges | value.attached | 2,380,364 |
| 6000 | ranges | values.attached | 46,733 |
| 6000 | ranges | values.attached.text | 79,565 |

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

Measured on Node 24.24.0, V8 13.6.233.17-node.66, linux x64, AMD EPYC 7763 64-Core Processor. Payloads, transport encoding and explicit JS process garbage collection are outside API timings. Memory estimates cover one instance’s native allocation and JS binding slots, excluding application-owned attachment payloads.
