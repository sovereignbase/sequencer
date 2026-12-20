# Attachment benchmarks

2026-12-20T14:37:02.254Z · local run
Text mode. Application validation: **disabled**. batchFor: **disabled**. Attachment settings are shown per case.

3 runs; median throughput in ops/s. One attachment value per range, not per Frame.

| Frames | Mode | Operation | ops/s |
| ---: | --- | --- | ---: |
| 100 | disabled | insert | 94,197 |
| 100 | disabled | replace | 73,953 |
| 100 | disabled | remove | 101,667 |
| 100 | disabled | apply | 105,897 |
| 100 | disabled | sequence | 353,172 |
| 100 | disabled | create | 78,973 |
| 100 | disabled | create.empty | 57,980 |
| 100 | disabled | attachments | 1,961,122 |
| 100 | disabled | frame.attached | 1,812,029 |
| 100 | disabled | footage.attached | 1,321,717 |
| 100 | enabled | insert | 115,777 |
| 100 | enabled | replace | 61,068 |
| 100 | enabled | remove | 74,434 |
| 100 | enabled | apply | 101,561 |
| 100 | enabled | sequence | 321,293 |
| 100 | enabled | create | 65,362 |
| 100 | enabled | create.empty | 61,281 |
| 100 | enabled | attachments | 1,623,947 |
| 100 | enabled | frame.attached | 1,246,823 |
| 100 | enabled | footage.attached | 1,153,640 |
| 100 | single.range | insert | 127,654 |
| 100 | single.range | replace | 80,356 |
| 100 | single.range | remove | 87,788 |
| 100 | single.range | apply | 108,958 |
| 100 | single.range | sequence | 283,351 |
| 100 | single.range | create | 63,947 |
| 100 | single.range | create.empty | 52,140 |
| 100 | single.range | attachments | 1,204,405 |
| 100 | single.range | frame.attached | 1,239,428 |
| 100 | single.range | footage.attached | 1,287,261 |
| 100 | ranges | insert | 119,290 |
| 100 | ranges | replace | 75,925 |
| 100 | ranges | remove | 90,591 |
| 100 | ranges | apply | 98,763 |
| 100 | ranges | sequence | 169,227 |
| 100 | ranges | create | 65,535 |
| 100 | ranges | create.empty | 54,517 |
| 100 | ranges | attachments | 982,596 |
| 100 | ranges | frame.attached | 1,075,023 |
| 100 | ranges | footage.attached | 745,921 |
| 6000 | disabled | insert | 119,838 |
| 6000 | disabled | replace | 87,374 |
| 6000 | disabled | remove | 59,704 |
| 6000 | disabled | apply | 93,249 |
| 6000 | disabled | sequence | 389,126 |
| 6000 | disabled | create | 71,429 |
| 6000 | disabled | create.empty | 72,235 |
| 6000 | disabled | attachments | 2,218,491 |
| 6000 | disabled | frame.attached | 1,759,753 |
| 6000 | disabled | footage.attached | 1,180,880 |
| 6000 | enabled | insert | 133,412 |
| 6000 | enabled | replace | 84,623 |
| 6000 | enabled | remove | 97,613 |
| 6000 | enabled | apply | 101,104 |
| 6000 | enabled | sequence | 362,083 |
| 6000 | enabled | create | 66,139 |
| 6000 | enabled | create.empty | 49,916 |
| 6000 | enabled | attachments | 950,558 |
| 6000 | enabled | frame.attached | 1,541,733 |
| 6000 | enabled | footage.attached | 1,230,455 |
| 6000 | single.range | insert | 117,905 |
| 6000 | single.range | replace | 71,929 |
| 6000 | single.range | remove | 80,134 |
| 6000 | single.range | apply | 103,970 |
| 6000 | single.range | sequence | 258,933 |
| 6000 | single.range | create | 58,398 |
| 6000 | single.range | create.empty | 58,145 |
| 6000 | single.range | attachments | 1,548,875 |
| 6000 | single.range | frame.attached | 1,090,827 |
| 6000 | single.range | footage.attached | 700,992 |
| 6000 | ranges | insert | 89,059 |
| 6000 | ranges | replace | 56,332 |
| 6000 | ranges | remove | 73,691 |
| 6000 | ranges | apply | 77,469 |
| 6000 | ranges | sequence | 15,412 |
| 6000 | ranges | create | 23,972 |
| 6000 | ranges | create.empty | 52,463 |
| 6000 | ranges | attachments | 111,279 |
| 6000 | ranges | frame.attached | 1,252,983 |
| 6000 | ranges | footage.attached | 63,849 |

| Frames | Mode | Estimated KiB | Sequence KiB | Sequence + gzip KiB | Update bytes |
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
