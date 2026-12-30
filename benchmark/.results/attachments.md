# Attachment benchmarks

2026-12-30T02:53:52.964Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/52665409490)

3 runs; median throughput in ops/s. One attachment value per range, not per Frame.

| Frames | Mode | Operation | ops/s |
| ---: | --- | --- | ---: |
| 100 | disabled | insert | 1,391,475 |
| 100 | disabled | replace | 672,192 |
| 100 | disabled | remove | 1,153,931 |
| 100 | disabled | apply | 1,050,098 |
| 100 | disabled | sequence | 1,926,980 |
| 100 | disabled | create | 1,199,849 |
| 100 | disabled | create.empty | 2,799,343 |
| 100 | disabled | attachments | 6,061,754 |
| 100 | disabled | value.attached | 5,756,714 |
| 100 | disabled | values.attached | 1,898,406 |
| 100 | disabled | values.attached.text | 3,457,402 |
| 100 | enabled | insert | 1,333,014 |
| 100 | enabled | replace | 446,593 |
| 100 | enabled | remove | 843,583 |
| 100 | enabled | apply | 630,399 |
| 100 | enabled | sequence | 1,132,349 |
| 100 | enabled | create | 519,975 |
| 100 | enabled | create.empty | 866,495 |
| 100 | enabled | attachments | 3,439,810 |
| 100 | enabled | value.attached | 3,534,295 |
| 100 | enabled | values.attached | 2,024,605 |
| 100 | enabled | values.attached.text | 2,098,700 |
| 100 | single.range | insert | 1,333,604 |
| 100 | single.range | replace | 546,637 |
| 100 | single.range | remove | 740,577 |
| 100 | single.range | apply | 695,506 |
| 100 | single.range | sequence | 1,023,385 |
| 100 | single.range | create | 402,994 |
| 100 | single.range | create.empty | 881,961 |
| 100 | single.range | attachments | 2,661,963 |
| 100 | single.range | value.attached | 3,810,054 |
| 100 | single.range | values.attached | 1,358,206 |
| 100 | single.range | values.attached.text | 2,136,883 |
| 100 | ranges | insert | 1,229,642 |
| 100 | ranges | replace | 531,718 |
| 100 | ranges | remove | 809,937 |
| 100 | ranges | apply | 623,737 |
| 100 | ranges | sequence | 606,595 |
| 100 | ranges | create | 374,832 |
| 100 | ranges | create.empty | 841,443 |
| 100 | ranges | attachments | 2,104,930 |
| 100 | ranges | value.attached | 3,112,677 |
| 100 | ranges | values.attached | 1,195,710 |
| 100 | ranges | values.attached.text | 1,461,718 |
| 6000 | disabled | insert | 1,463,270 |
| 6000 | disabled | replace | 677,091 |
| 6000 | disabled | remove | 925,833 |
| 6000 | disabled | apply | 1,115,849 |
| 6000 | disabled | sequence | 1,652,759 |
| 6000 | disabled | create | 1,234,431 |
| 6000 | disabled | create.empty | 2,774,356 |
| 6000 | disabled | attachments | 6,334,115 |
| 6000 | disabled | value.attached | 4,017,835 |
| 6000 | disabled | values.attached | 181,064 |
| 6000 | disabled | values.attached.text | 2,956,876 |
| 6000 | enabled | insert | 1,393,195 |
| 6000 | enabled | replace | 516,495 |
| 6000 | enabled | remove | 827,670 |
| 6000 | enabled | apply | 683,757 |
| 6000 | enabled | sequence | 1,149,764 |
| 6000 | enabled | create | 559,219 |
| 6000 | enabled | create.empty | 758,092 |
| 6000 | enabled | attachments | 4,075,591 |
| 6000 | enabled | value.attached | 2,585,441 |
| 6000 | enabled | values.attached | 186,121 |
| 6000 | enabled | values.attached.text | 2,052,578 |
| 6000 | single.range | insert | 1,237,362 |
| 6000 | single.range | replace | 511,035 |
| 6000 | single.range | remove | 824,467 |
| 6000 | single.range | apply | 603,170 |
| 6000 | single.range | sequence | 1,137,873 |
| 6000 | single.range | create | 466,562 |
| 6000 | single.range | create.empty | 729,793 |
| 6000 | single.range | attachments | 2,243,079 |
| 6000 | single.range | value.attached | 2,993,586 |
| 6000 | single.range | values.attached | 144,616 |
| 6000 | single.range | values.attached.text | 2,309,348 |
| 6000 | ranges | insert | 587,520 |
| 6000 | ranges | replace | 385,304 |
| 6000 | ranges | remove | 579,948 |
| 6000 | ranges | apply | 310,594 |
| 6000 | ranges | sequence | 70,160 |
| 6000 | ranges | create | 70,108 |
| 6000 | ranges | create.empty | 665,756 |
| 6000 | ranges | attachments | 237,788 |
| 6000 | ranges | value.attached | 3,211,688 |
| 6000 | ranges | values.attached | 70,776 |
| 6000 | ranges | values.attached.text | 113,249 |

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

Measured on Node 24.24.0, V8 13.6.233.17-node.66, linux x64, AMD EPYC 9V74 80-Core Processor. Payloads, transport encoding and explicit JS process garbage collection are outside API timings. Memory estimates cover one instance’s native allocation and JS binding slots, excluding application-owned attachment payloads.
