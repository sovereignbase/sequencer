# Attachment benchmarks

2026-11-29T19:39:36.055Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/46301380551)

3 runs; median throughput in ops/s. One attachment value per range, not per Frame.

| Frames | Mode | Operation | ops/s |
| ---: | --- | --- | ---: |
| 100 | disabled | insert | 1,657,276 |
| 100 | disabled | replace | 752,464 |
| 100 | disabled | remove | 1,084,768 |
| 100 | disabled | apply | 763,522 |
| 100 | disabled | sequence | 1,933,322 |
| 100 | disabled | create | 1,099,779 |
| 100 | disabled | create.empty | 2,899,474 |
| 100 | disabled | attachments | 8,045,800 |
| 100 | disabled | value.attached | 6,563,224 |
| 100 | disabled | values.attached | 2,591,021 |
| 100 | disabled | values.attached.text | 5,085,381 |
| 100 | enabled | insert | 1,566,995 |
| 100 | enabled | replace | 737,142 |
| 100 | enabled | remove | 1,031,822 |
| 100 | enabled | apply | 888,741 |
| 100 | enabled | sequence | 974,682 |
| 100 | enabled | create | 605,420 |
| 100 | enabled | create.empty | 868,189 |
| 100 | enabled | attachments | 5,359,899 |
| 100 | enabled | value.attached | 5,447,493 |
| 100 | enabled | values.attached | 2,933,291 |
| 100 | enabled | values.attached.text | 2,977,335 |
| 100 | single.range | insert | 1,545,952 |
| 100 | single.range | replace | 669,650 |
| 100 | single.range | remove | 1,052,884 |
| 100 | single.range | apply | 953,744 |
| 100 | single.range | sequence | 1,345,483 |
| 100 | single.range | create | 585,953 |
| 100 | single.range | create.empty | 910,937 |
| 100 | single.range | attachments | 3,475,528 |
| 100 | single.range | value.attached | 3,448,362 |
| 100 | single.range | values.attached | 868,528 |
| 100 | single.range | values.attached.text | 5,556,999 |
| 100 | ranges | insert | 1,391,819 |
| 100 | ranges | replace | 674,021 |
| 100 | ranges | remove | 1,047,122 |
| 100 | ranges | apply | 775,361 |
| 100 | ranges | sequence | 905,182 |
| 100 | ranges | create | 493,910 |
| 100 | ranges | create.empty | 850,387 |
| 100 | ranges | attachments | 3,003,154 |
| 100 | ranges | value.attached | 4,437,715 |
| 100 | ranges | values.attached | 840,792 |
| 100 | ranges | values.attached.text | 3,152,390 |
| 6000 | disabled | insert | 1,515,553 |
| 6000 | disabled | replace | 638,664 |
| 6000 | disabled | remove | 1,041,968 |
| 6000 | disabled | apply | 1,193,710 |
| 6000 | disabled | sequence | 2,214,538 |
| 6000 | disabled | create | 1,033,171 |
| 6000 | disabled | create.empty | 2,615,809 |
| 6000 | disabled | attachments | 8,744,672 |
| 6000 | disabled | value.attached | 4,412,868 |
| 6000 | disabled | values.attached | 169,698 |
| 6000 | disabled | values.attached.text | 3,287,851 |
| 6000 | enabled | insert | 1,504,836 |
| 6000 | enabled | replace | 760,871 |
| 6000 | enabled | remove | 1,063,858 |
| 6000 | enabled | apply | 728,526 |
| 6000 | enabled | sequence | 1,368,981 |
| 6000 | enabled | create | 554,534 |
| 6000 | enabled | create.empty | 909,382 |
| 6000 | enabled | attachments | 5,806,260 |
| 6000 | enabled | value.attached | 3,643,856 |
| 6000 | enabled | values.attached | 169,394 |
| 6000 | enabled | values.attached.text | 2,769,994 |
| 6000 | single.range | insert | 1,420,639 |
| 6000 | single.range | replace | 686,732 |
| 6000 | single.range | remove | 1,009,047 |
| 6000 | single.range | apply | 773,789 |
| 6000 | single.range | sequence | 1,041,677 |
| 6000 | single.range | create | 493,723 |
| 6000 | single.range | create.empty | 819,439 |
| 6000 | single.range | attachments | 3,924,733 |
| 6000 | single.range | value.attached | 3,295,298 |
| 6000 | single.range | values.attached | 21,173 |
| 6000 | single.range | values.attached.text | 2,628,552 |
| 6000 | ranges | insert | 774,358 |
| 6000 | ranges | replace | 451,989 |
| 6000 | ranges | remove | 775,494 |
| 6000 | ranges | apply | 554,024 |
| 6000 | ranges | sequence | 94,115 |
| 6000 | ranges | create | 81,050 |
| 6000 | ranges | create.empty | 827,749 |
| 6000 | ranges | attachments | 276,795 |
| 6000 | ranges | value.attached | 3,890,201 |
| 6000 | ranges | values.attached | 24,565 |
| 6000 | ranges | values.attached.text | 155,647 |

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

Measured on Node 24.22.3, V8 13.6.233.17-node.63, linux x64, AMD EPYC 9V45 96-Core Processor. Payloads, transport encoding and explicit JS process garbage collection are outside API timings. Memory estimates cover one instance’s native allocation and JS binding slots, excluding application-owned attachment payloads.
