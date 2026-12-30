# Attachment benchmarks

2026-12-30T02:41:25.712Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/52663574474)

3 runs; median throughput in ops/s. One attachment value per range, not per Frame.

| Frames | Mode | Operation | ops/s |
| ---: | --- | --- | ---: |
| 100 | disabled | insert | 1,101,159 |
| 100 | disabled | replace | 543,490 |
| 100 | disabled | remove | 983,658 |
| 100 | disabled | apply | 877,814 |
| 100 | disabled | sequence | 1,398,847 |
| 100 | disabled | create | 971,603 |
| 100 | disabled | create.empty | 2,225,638 |
| 100 | disabled | attachments | 4,837,416 |
| 100 | disabled | value.attached | 3,248,193 |
| 100 | disabled | values.attached | 1,797,962 |
| 100 | disabled | values.attached.text | 2,157,432 |
| 100 | enabled | insert | 926,317 |
| 100 | enabled | replace | 352,556 |
| 100 | enabled | remove | 529,656 |
| 100 | enabled | apply | 304,131 |
| 100 | enabled | sequence | 967,455 |
| 100 | enabled | create | 403,968 |
| 100 | enabled | create.empty | 717,958 |
| 100 | enabled | attachments | 2,738,549 |
| 100 | enabled | value.attached | 2,040,834 |
| 100 | enabled | values.attached | 1,294,818 |
| 100 | enabled | values.attached.text | 1,767,518 |
| 100 | single.range | insert | 820,939 |
| 100 | single.range | replace | 416,505 |
| 100 | single.range | remove | 636,192 |
| 100 | single.range | apply | 575,957 |
| 100 | single.range | sequence | 901,218 |
| 100 | single.range | create | 374,039 |
| 100 | single.range | create.empty | 775,097 |
| 100 | single.range | attachments | 1,907,947 |
| 100 | single.range | value.attached | 2,266,986 |
| 100 | single.range | values.attached | 1,466,621 |
| 100 | single.range | values.attached.text | 1,538,867 |
| 100 | ranges | insert | 842,841 |
| 100 | ranges | replace | 367,687 |
| 100 | ranges | remove | 613,245 |
| 100 | ranges | apply | 329,246 |
| 100 | ranges | sequence | 484,772 |
| 100 | ranges | create | 287,848 |
| 100 | ranges | create.empty | 715,966 |
| 100 | ranges | attachments | 1,313,585 |
| 100 | ranges | value.attached | 1,950,150 |
| 100 | ranges | values.attached | 1,014,687 |
| 100 | ranges | values.attached.text | 1,295,262 |
| 6000 | disabled | insert | 1,182,137 |
| 6000 | disabled | replace | 426,129 |
| 6000 | disabled | remove | 793,236 |
| 6000 | disabled | apply | 686,100 |
| 6000 | disabled | sequence | 1,254,389 |
| 6000 | disabled | create | 884,088 |
| 6000 | disabled | create.empty | 2,113,703 |
| 6000 | disabled | attachments | 4,155,570 |
| 6000 | disabled | value.attached | 3,036,328 |
| 6000 | disabled | values.attached | 153,462 |
| 6000 | disabled | values.attached.text | 1,689,939 |
| 6000 | enabled | insert | 881,591 |
| 6000 | enabled | replace | 395,248 |
| 6000 | enabled | remove | 671,854 |
| 6000 | enabled | apply | 439,414 |
| 6000 | enabled | sequence | 848,413 |
| 6000 | enabled | create | 379,556 |
| 6000 | enabled | create.empty | 728,152 |
| 6000 | enabled | attachments | 2,474,690 |
| 6000 | enabled | value.attached | 1,826,339 |
| 6000 | enabled | values.attached | 150,063 |
| 6000 | enabled | values.attached.text | 1,359,471 |
| 6000 | single.range | insert | 822,164 |
| 6000 | single.range | replace | 344,723 |
| 6000 | single.range | remove | 718,930 |
| 6000 | single.range | apply | 576,013 |
| 6000 | single.range | sequence | 674,876 |
| 6000 | single.range | create | 294,896 |
| 6000 | single.range | create.empty | 632,732 |
| 6000 | single.range | attachments | 1,639,430 |
| 6000 | single.range | value.attached | 2,152,406 |
| 6000 | single.range | values.attached | 162,925 |
| 6000 | single.range | values.attached.text | 1,593,452 |
| 6000 | ranges | insert | 473,767 |
| 6000 | ranges | replace | 274,722 |
| 6000 | ranges | remove | 452,383 |
| 6000 | ranges | apply | 233,959 |
| 6000 | ranges | sequence | 48,968 |
| 6000 | ranges | create | 53,095 |
| 6000 | ranges | create.empty | 645,491 |
| 6000 | ranges | attachments | 205,321 |
| 6000 | ranges | value.attached | 2,364,665 |
| 6000 | ranges | values.attached | 38,522 |
| 6000 | ranges | values.attached.text | 92,477 |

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
