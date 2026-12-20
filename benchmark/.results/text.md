# Large string benchmarks

20 December 2026, 16:38 UTC · Local run
Application validation: **disabled**. Attachments: **disabled**. batchFor: **disabled**.

3 runs; times are median latency per call. IQR is Q3 minus Q1.

| UTF-16 code units | Operation | Representation | Median | IQR |
| ---: | --- | --- | ---: | ---: |
| 1024 | insert | list | 3.75 µs | 570 ns |
| 1024 | insert.append | list | 56.8 µs | 84 µs |
| 1024 | replace | list | 4.96 µs | 6.01 µs |
| 1024 | remove | list | 4.19 µs | 4.25 µs |
| 1024 | remove.middle | list | 6.86 µs | 3.22 µs |
| 1024 | replace.middle | list | 8.44 µs | 1.84 µs |
| 1024 | apply | list | 4.2 µs | 1.91 µs |
| 1024 | concurrent.apply | list | 10.3 µs | 3.39 µs |
| 1024 | merge | list | 4.69 µs | 1.01 µs |
| 1024 | create | list | 7.39 µs | 1.27 µs |
| 1024 | frame.random | list | 94.4 ns | 34.2 ns |
| 1024 | footage.range | list | 144 ns | 28.4 ns |
| 1024 | footage | list | 1.27 µs | 55.2 ns |
| 1024 | sequence | list | 2.03 µs | 73.6 ns |
| 1024 | sequence.edited | list | 4.04 µs | 240 ns |
| 1024 | sequence.masked | list | 4.06 µs | 338 ns |
| 1024 | insert | text | 3.47 µs | 961 ns |
| 1024 | insert.append | text | 27.5 µs | 3.18 µs |
| 1024 | replace | text | 5 µs | 1.01 µs |
| 1024 | remove | text | 3.73 µs | 558 ns |
| 1024 | remove.middle | text | 3.83 µs | 914 ns |
| 1024 | replace.middle | text | 5.39 µs | 399 ns |
| 1024 | apply | text | 3.47 µs | 515 ns |
| 1024 | concurrent.apply | text | 10.4 µs | 957 ns |
| 1024 | merge | text | 4.38 µs | 263 ns |
| 1024 | create | text | 7.6 µs | 912 ns |
| 1024 | frame.random | text | 99.6 ns | 31.7 ns |
| 1024 | footage.range | text | 89 ns | 12.6 ns |
| 1024 | footage | text | 116 ns | 12.4 ns |
| 1024 | sequence | text | 701 ns | 77.4 ns |
| 1024 | sequence.edited | text | 819 ns | 72.3 ns |
| 1024 | sequence.masked | text | 6.36 µs | 200 ns |
| 65536 | insert | list | 4.46 µs | 381 ns |
| 65536 | insert.append | list | 1.39 ms | 204 µs |
| 65536 | replace | list | 5.5 µs | 142 ns |
| 65536 | remove | list | 3.72 µs | 357 ns |
| 65536 | remove.middle | list | 138 µs | 6.42 µs |
| 65536 | replace.middle | list | 145 µs | 1.57 µs |
| 65536 | apply | list | 4.51 µs | 99.4 ns |
| 65536 | concurrent.apply | list | 10.5 µs | 1.51 µs |
| 65536 | merge | list | 6.06 µs | 1.2 µs |
| 65536 | create | list | 10.7 µs | 246 ns |
| 65536 | frame.random | list | 94.6 ns | 4.86 ns |
| 65536 | footage.range | list | 117 ns | 18.1 ns |
| 65536 | footage | list | 199 µs | 7.96 µs |
| 65536 | sequence | list | 227 µs | 8.59 µs |
| 65536 | sequence.edited | list | 482 µs | 22.7 µs |
| 65536 | sequence.masked | list | 4.04 µs | 238 ns |
| 65536 | insert | text | 3.33 µs | 524 ns |
| 65536 | insert.append | text | 23.2 µs | 3 µs |
| 65536 | replace | text | 4.84 µs | 959 ns |
| 65536 | remove | text | 3.28 µs | 230 ns |
| 65536 | remove.middle | text | 4.03 µs | 421 ns |
| 65536 | replace.middle | text | 5.21 µs | 441 ns |
| 65536 | apply | text | 4.04 µs | 995 ns |
| 65536 | concurrent.apply | text | 11.7 µs | 1.24 µs |
| 65536 | merge | text | 4.25 µs | 811 ns |
| 65536 | create | text | 7.71 µs | 497 ns |
| 65536 | frame.random | text | 97.6 ns | 28.4 ns |
| 65536 | footage.range | text | 94.2 ns | 2.37 ns |
| 65536 | footage | text | 107 ns | 4.37 ns |
| 65536 | sequence | text | 597 ns | 71.9 ns |
| 65536 | sequence.edited | text | 774 ns | 244 ns |
| 65536 | sequence.masked | text | 6.78 µs | 155 ns |
| 1048576 | insert | list | 19.6 µs | 2.17 µs |
| 1048576 | insert.append | list | 19.2 ms | 2.24 ms |
| 1048576 | replace | list | 18 µs | 2.47 µs |
| 1048576 | remove | list | 16.5 µs | 495 ns |
| 1048576 | remove.middle | list | 2.14 ms | 203 µs |
| 1048576 | replace.middle | list | 2.15 ms | 37.7 µs |
| 1048576 | apply | list | 26.6 µs | 2.47 µs |
| 1048576 | concurrent.apply | list | 42.5 µs | 4.43 µs |
| 1048576 | merge | list | 29.1 µs | 1.49 µs |
| 1048576 | create | list | 53.6 µs | 2.13 µs |
| 1048576 | frame.random | list | 47.6 ns | 3.05 ns |
| 1048576 | footage.range | list | 134 ns | 0.881 ns |
| 1048576 | footage | list | 2.31 ms | 99 µs |
| 1048576 | sequence | list | 2.13 ms | 22.8 µs |
| 1048576 | sequence.edited | list | 6.47 ms | 170 µs |
| 1048576 | sequence.masked | list | 4.94 µs | 44.1 ns |
| 1048576 | insert | text | 3.35 µs | 284 ns |
| 1048576 | insert.append | text | 19.3 µs | 9.73 µs |
| 1048576 | replace | text | 4.63 µs | 282 ns |
| 1048576 | remove | text | 3.52 µs | 222 ns |
| 1048576 | remove.middle | text | 4.14 µs | 643 ns |
| 1048576 | replace.middle | text | 4.63 µs | 316 ns |
| 1048576 | apply | text | 3.07 µs | 913 ns |
| 1048576 | concurrent.apply | text | 9.61 µs | 1.48 µs |
| 1048576 | merge | text | 3.96 µs | 273 ns |
| 1048576 | create | text | 8.54 µs | 1.1 µs |
| 1048576 | frame.random | text | 54.5 ns | 27.3 ns |
| 1048576 | footage.range | text | 97.6 ns | 16.6 ns |
| 1048576 | footage | text | 115 ns | 15.6 ns |
| 1048576 | sequence | text | 517 ns | 244 ns |
| 1048576 | sequence.edited | text | 791 ns | 133 ns |
| 1048576 | sequence.masked | text | 6.06 µs | 735 ns |

Each mode exports its native Footage representation.

## Estimated retained memory and snapshot size

| UTF-16 code units | Representation | Estimated memory | Snapshot MessagePack | Snapshot gzip | Gossip MessagePack | Gossip gzip |
| ---: | --- | ---: | ---: | ---: | ---: | ---: |
| 1024 | list | 8.62 kB | 2.09 kB | 78 B | 2.08 kB | 73 B |
| 1024 | text | 2.48 kB | 1.07 kB | 71 B | 1.06 kB | 66 B |
| 65536 | list | 525 kB | 131 kB | 225 B | 131 kB | 222 B |
| 65536 | text | 132 kB | 65.6 kB | 161 B | 65.6 kB | 159 B |
| 1048576 | list | 8.39 MB | 2.1 MB | 2.13 kB | 2.1 MB | 2.13 kB |
| 1048576 | text | 2.1 MB | 1.05 MB | 1.11 kB | 1.05 MB | 1.11 kB |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. Payload preparation, peer authoring, encoding and explicit JS process garbage collection are outside API timings. insert.append inserts 16 chunks; concurrent.apply applies four concurrent messages.
