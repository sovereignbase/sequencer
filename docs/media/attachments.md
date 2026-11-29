# Attachment benchmarks

2026-11-29T09:24:52.583Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/46246631278)

3 runs; median throughput in ops/s. One attachment value per range, not per Frame.

| Frames | Mode | Operation | ops/s |
| ---: | --- | --- | ---: |
| 100 | disabled | insert | 1,258,461 |
| 100 | disabled | replace | 536,016 |
| 100 | disabled | remove | 791,840 |
| 100 | disabled | apply | 811,985 |
| 100 | disabled | sequence | 1,738,485 |
| 100 | disabled | create | 683,097 |
| 100 | disabled | create.empty | 2,242,472 |
| 100 | disabled | attachments | 5,822,574 |
| 100 | disabled | value.attached | 4,251,821 |
| 100 | disabled | values.attached | 1,893,653 |
| 100 | disabled | values.attached.text | 3,731,491 |
| 100 | enabled | insert | 1,288,478 |
| 100 | enabled | replace | 519,392 |
| 100 | enabled | remove | 800,250 |
| 100 | enabled | apply | 698,241 |
| 100 | enabled | sequence | 1,273,216 |
| 100 | enabled | create | 531,035 |
| 100 | enabled | create.empty | 801,055 |
| 100 | enabled | attachments | 4,122,622 |
| 100 | enabled | value.attached | 3,483,815 |
| 100 | enabled | values.attached | 2,082,473 |
| 100 | enabled | values.attached.text | 2,154,114 |
| 100 | single.range | insert | 1,247,455 |
| 100 | single.range | replace | 498,510 |
| 100 | single.range | remove | 780,699 |
| 100 | single.range | apply | 556,080 |
| 100 | single.range | sequence | 650,355 |
| 100 | single.range | create | 313,322 |
| 100 | single.range | create.empty | 795,823 |
| 100 | single.range | attachments | 2,456,151 |
| 100 | single.range | value.attached | 3,520,983 |
| 100 | single.range | values.attached | 588,571 |
| 100 | single.range | values.attached.text | 2,548,118 |
| 100 | ranges | insert | 1,047,041 |
| 100 | ranges | replace | 639,482 |
| 100 | ranges | remove | 678,656 |
| 100 | ranges | apply | 659,415 |
| 100 | ranges | sequence | 580,007 |
| 100 | ranges | create | 322,312 |
| 100 | ranges | create.empty | 858,092 |
| 100 | ranges | attachments | 2,125,061 |
| 100 | ranges | value.attached | 3,387,921 |
| 100 | ranges | values.attached | 575,388 |
| 100 | ranges | values.attached.text | 1,534,307 |
| 6000 | disabled | insert | 1,274,761 |
| 6000 | disabled | replace | 528,328 |
| 6000 | disabled | remove | 798,116 |
| 6000 | disabled | apply | 752,486 |
| 6000 | disabled | sequence | 1,579,569 |
| 6000 | disabled | create | 700,643 |
| 6000 | disabled | create.empty | 2,410,897 |
| 6000 | disabled | attachments | 5,675,355 |
| 6000 | disabled | value.attached | 2,984,391 |
| 6000 | disabled | values.attached | 128,522 |
| 6000 | disabled | values.attached.text | 2,601,106 |
| 6000 | enabled | insert | 1,283,768 |
| 6000 | enabled | replace | 581,534 |
| 6000 | enabled | remove | 872,876 |
| 6000 | enabled | apply | 550,035 |
| 6000 | enabled | sequence | 1,206,957 |
| 6000 | enabled | create | 384,160 |
| 6000 | enabled | create.empty | 683,396 |
| 6000 | enabled | attachments | 3,952,733 |
| 6000 | enabled | value.attached | 3,609,571 |
| 6000 | enabled | values.attached | 133,121 |
| 6000 | enabled | values.attached.text | 2,099,985 |
| 6000 | single.range | insert | 1,148,329 |
| 6000 | single.range | replace | 572,666 |
| 6000 | single.range | remove | 860,897 |
| 6000 | single.range | apply | 664,802 |
| 6000 | single.range | sequence | 1,025,925 |
| 6000 | single.range | create | 435,990 |
| 6000 | single.range | create.empty | 726,313 |
| 6000 | single.range | attachments | 2,609,014 |
| 6000 | single.range | value.attached | 2,881,405 |
| 6000 | single.range | values.attached | 13,172 |
| 6000 | single.range | values.attached.text | 3,132,296 |
| 6000 | ranges | insert | 584,226 |
| 6000 | ranges | replace | 373,324 |
| 6000 | ranges | remove | 562,785 |
| 6000 | ranges | apply | 432,306 |
| 6000 | ranges | sequence | 31,031 |
| 6000 | ranges | create | 60,821 |
| 6000 | ranges | create.empty | 643,594 |
| 6000 | ranges | attachments | 171,819 |
| 6000 | ranges | value.attached | 3,549,563 |
| 6000 | ranges | values.attached | 13,655 |
| 6000 | ranges | values.attached.text | 107,213 |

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
