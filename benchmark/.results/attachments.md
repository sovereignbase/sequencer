# Attachment benchmarks

20 December 2026, 16:42 UTC · Local run
Text mode. Application validation: **disabled**. batchFor: **disabled**. Attachment settings are shown per case.

3 runs; median throughput in Hz. One attachment value per range, not per Frame.

| Frames | Mode | Operation | Hz |
| ---: | --- | --- | ---: |
| 100 | disabled | insert | 174 kHz |
| 100 | disabled | replace | 114 kHz |
| 100 | disabled | remove | 138 kHz |
| 100 | disabled | apply | 163 kHz |
| 100 | disabled | sequence | 398 kHz |
| 100 | disabled | create | 124 kHz |
| 100 | disabled | project.empty | 105 kHz |
| 100 | disabled | attachments | 3.03 MHz |
| 100 | disabled | frame.attached | 2.58 MHz |
| 100 | disabled | footage.attached | 2.85 MHz |
| 100 | enabled | insert | 161 kHz |
| 100 | enabled | replace | 115 kHz |
| 100 | enabled | remove | 136 kHz |
| 100 | enabled | apply | 142 kHz |
| 100 | enabled | sequence | 631 kHz |
| 100 | enabled | create | 99.6 kHz |
| 100 | enabled | project.empty | 86.2 kHz |
| 100 | enabled | attachments | 2.18 MHz |
| 100 | enabled | frame.attached | 1.26 MHz |
| 100 | enabled | footage.attached | 1.18 MHz |
| 100 | single.range | insert | 162 kHz |
| 100 | single.range | replace | 79.3 kHz |
| 100 | single.range | remove | 122 kHz |
| 100 | single.range | apply | 122 kHz |
| 100 | single.range | sequence | 398 kHz |
| 100 | single.range | create | 99.2 kHz |
| 100 | single.range | project.empty | 78.4 kHz |
| 100 | single.range | attachments | 2.29 MHz |
| 100 | single.range | frame.attached | 1.93 MHz |
| 100 | single.range | footage.attached | 1.52 MHz |
| 100 | ranges | insert | 154 kHz |
| 100 | ranges | replace | 102 kHz |
| 100 | ranges | remove | 110 kHz |
| 100 | ranges | apply | 154 kHz |
| 100 | ranges | sequence | 319 kHz |
| 100 | ranges | create | 79.6 kHz |
| 100 | ranges | project.empty | 69.4 kHz |
| 100 | ranges | attachments | 1.92 MHz |
| 100 | ranges | frame.attached | 1.76 MHz |
| 100 | ranges | footage.attached | 1.02 MHz |
| 6000 | disabled | insert | 166 kHz |
| 6000 | disabled | replace | 88.2 kHz |
| 6000 | disabled | remove | 150 kHz |
| 6000 | disabled | apply | 140 kHz |
| 6000 | disabled | sequence | 681 kHz |
| 6000 | disabled | create | 114 kHz |
| 6000 | disabled | project.empty | 84.5 kHz |
| 6000 | disabled | attachments | 2.38 MHz |
| 6000 | disabled | frame.attached | 1.65 MHz |
| 6000 | disabled | footage.attached | 1.64 MHz |
| 6000 | enabled | insert | 141 kHz |
| 6000 | enabled | replace | 97.1 kHz |
| 6000 | enabled | remove | 114 kHz |
| 6000 | enabled | apply | 123 kHz |
| 6000 | enabled | sequence | 544 kHz |
| 6000 | enabled | create | 93 kHz |
| 6000 | enabled | project.empty | 80.3 kHz |
| 6000 | enabled | attachments | 2.12 MHz |
| 6000 | enabled | frame.attached | 2.26 MHz |
| 6000 | enabled | footage.attached | 1.57 MHz |
| 6000 | single.range | insert | 157 kHz |
| 6000 | single.range | replace | 98.7 kHz |
| 6000 | single.range | remove | 134 kHz |
| 6000 | single.range | apply | 148 kHz |
| 6000 | single.range | sequence | 438 kHz |
| 6000 | single.range | create | 102 kHz |
| 6000 | single.range | project.empty | 80.6 kHz |
| 6000 | single.range | attachments | 2.48 MHz |
| 6000 | single.range | frame.attached | 2.12 MHz |
| 6000 | single.range | footage.attached | 2.13 MHz |
| 6000 | ranges | insert | 138 kHz |
| 6000 | ranges | replace | 95.2 kHz |
| 6000 | ranges | remove | 122 kHz |
| 6000 | ranges | apply | 133 kHz |
| 6000 | ranges | sequence | 38.7 kHz |
| 6000 | ranges | create | 34.8 kHz |
| 6000 | ranges | project.empty | 87.1 kHz |
| 6000 | ranges | attachments | 219 kHz |
| 6000 | ranges | frame.attached | 2.17 MHz |
| 6000 | ranges | footage.attached | 108 kHz |

| Frames | Mode | Estimated memory | Sequence | Sequence + gzip | Update |
| ---: | --- | ---: | ---: | ---: | ---: |
| 100 | disabled | 480 B | 140 B | 63 B | 36 B |
| 100 | enabled | 480 B | 145 B | 69 B | 36 B |
| 100 | single.range | 496 B | 147 B | 71 B | 36 B |
| 100 | ranges | 976 B | 159 B | 83 B | 37 B |
| 6000 | disabled | 480 B | 6.04 kB | 101 B | 37 B |
| 6000 | enabled | 480 B | 6.05 kB | 105 B | 37 B |
| 6000 | single.range | 496 B | 6.05 kB | 105 B | 37 B |
| 6000 | ranges | 25.3 kB | 6.25 kB | 121 B | 38 B |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. Payloads, transport encoding and explicit JS process garbage collection are outside API timings. Memory estimates cover one instance’s native allocation and JS array slots, including Footage arrays. Referenced Footage and attachment payload contents are excluded.
