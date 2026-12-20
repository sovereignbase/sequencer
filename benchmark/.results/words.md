# Words benchmarks

20 December 2026, 16:42 UTC · Local run
Application validation: **disabled**. Attachments: **disabled**. batchFor: **disabled**.

3 runs, 6,000 edits. Median results.

| Workload | Mode | Sequence | Sequence + gzip | Mean Gossip | Encode (Hz) | Load (Hz) | Receive batches (Hz) |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| append | map | 92.5 kB | 35.9 kB | 58.4 B | 4.84 kHz | 207 Hz | 23 Hz |
| append | list | 12.1 kB | 5.02 kB | 38 B | 2.83 kHz | 1.85 kHz | 42.7 Hz |
| append | text | 6.06 kB | 3.73 kB | 37 B | 27.4 kHz | 47.5 kHz | 48.6 Hz |
| append | tuple | 29.9 kB | 5.5 kB | 38.3 B | 2.69 kHz | 449 Hz | 48.3 Hz |
| append | value | 63.8 kB | 23.6 kB | 55.6 B | 6.49 kHz | 347 Hz | 29.9 Hz |
| prepend | map | 63.8 kB | 23.6 kB | 58.6 B | 4.72 kHz | 342 Hz | 31.1 Hz |
| prepend | list | 12.1 kB | 5.03 kB | 38 B | 2.99 kHz | 806 Hz | 79.6 Hz |
| prepend | text | 6.06 kB | 3.73 kB | 37 B | 27.5 kHz | 1.47 kHz | 75.7 Hz |
| prepend | tuple | 12.1 kB | 5.03 kB | 37.3 B | 3.06 kHz | 898 Hz | 68.3 Hz |
| prepend | value | 63.8 kB | 23.6 kB | 55.6 B | 5.67 kHz | 325 Hz | 30.7 Hz |
| random | map | 61 kB | 34.4 kB | 53 B | 5.82 kHz | 456 Hz | 32.1 Hz |
| random | list | 41.5 kB | 28.4 kB | 45.5 B | 4.9 kHz | 502 Hz | 33.9 Hz |
| random | text | 39.9 kB | 28.1 kB | 44.8 B | 17.5 kHz | 627 Hz | 37.8 Hz |
| random | tuple | 48 kB | 28.1 kB | 45.3 B | 6.62 kHz | 429 Hz | 41.6 Hz |
| random | value | 45.8 kB | 18.8 kB | 49.6 B | 6.6 kHz | 561 Hz | 37.4 Hz |
| concurrent | map | 65.3 kB | 34.4 kB | 57 B | 5.58 kHz | 381 Hz | 34.1 Hz |
| concurrent | list | 37.7 kB | 21.8 kB | 45 B | 4.34 kHz | 376 Hz | 31 Hz |
| concurrent | text | 34.7 kB | 21.6 kB | 44.1 B | 18.2 kHz | 518 Hz | 47.6 Hz |
| concurrent | tuple | 45.6 kB | 23.4 kB | 41 B | 4.25 kHz | 543 Hz | 49.4 Hz |
| concurrent | value | 62.7 kB | 24.6 kB | 52.2 B | 5.9 kHz | 352 Hz | 31.3 Hz |

## API and transport latency

| Workload | Mode | Operation | Median | IQR |
| --- | --- | --- | ---: | ---: |
| append | map | sequence | 1.23 ms | 545 µs |
| append | map | encode | 207 µs | 63.8 µs |
| append | map | decode | 95.8 µs | 25.6 µs |
| append | map | create | 4.5 ms | 1.45 ms |
| append | map | load | 4.84 ms | 1.13 ms |
| append | map | apply | 32.9 ms | 10.1 ms |
| append | map | receive | 43.5 ms | 11.5 ms |
| append | list | sequence | 1.38 µs | 247 ns |
| append | list | encode | 353 µs | 67.3 µs |
| append | list | decode | 429 µs | 196 µs |
| append | list | create | 12.3 µs | 5.26 µs |
| append | list | load | 541 µs | 423 µs |
| append | list | apply | 14 ms | 10.3 ms |
| append | list | receive | 23.4 ms | 12.3 ms |
| append | text | sequence | 1.39 µs | 283 ns |
| append | text | encode | 36.4 µs | 2.04 µs |
| append | text | decode | 3.74 µs | 835 ns |
| append | text | create | 8.56 µs | 1.56 µs |
| append | text | load | 21.1 µs | 6.5 µs |
| append | text | apply | 10.8 ms | 3.25 ms |
| append | text | receive | 20.6 ms | 4.1 ms |
| append | tuple | sequence | 950 µs | 450 µs |
| append | tuple | encode | 372 µs | 43.5 µs |
| append | tuple | decode | 412 µs | 224 µs |
| append | tuple | create | 934 µs | 520 µs |
| append | tuple | load | 2.23 ms | 790 µs |
| append | tuple | apply | 9.04 ms | 1.33 ms |
| append | tuple | receive | 20.7 ms | 3.72 ms |
| append | value | sequence | 1.11 ms | 265 µs |
| append | value | encode | 154 µs | 21.4 µs |
| append | value | decode | 77.3 µs | 8.93 µs |
| append | value | create | 2.54 ms | 402 µs |
| append | value | load | 2.88 ms | 192 µs |
| append | value | apply | 17 ms | 5.62 ms |
| append | value | receive | 33.5 ms | 5.75 ms |
| prepend | map | sequence | 1.06 ms | 234 µs |
| prepend | map | encode | 212 µs | 43.9 µs |
| prepend | map | decode | 67 µs | 4.8 µs |
| prepend | map | create | 2.91 ms | 1.02 ms |
| prepend | map | load | 2.92 ms | 545 µs |
| prepend | map | apply | 27.3 ms | 30.7 ms |
| prepend | map | receive | 32.2 ms | 6.96 ms |
| prepend | list | sequence | 667 µs | 97.2 µs |
| prepend | list | encode | 334 µs | 63.3 µs |
| prepend | list | decode | 419 µs | 64.9 µs |
| prepend | list | create | 611 µs | 16.5 µs |
| prepend | list | load | 1.24 ms | 281 µs |
| prepend | list | apply | 10.2 ms | 358 µs |
| prepend | list | receive | 12.6 ms | 1.09 ms |
| prepend | text | sequence | 399 µs | 17.3 µs |
| prepend | text | encode | 36.4 µs | 1.59 µs |
| prepend | text | decode | 3.09 µs | 659 ns |
| prepend | text | create | 651 µs | 54.5 µs |
| prepend | text | load | 679 µs | 56 µs |
| prepend | text | apply | 9.17 ms | 1.1 ms |
| prepend | text | receive | 13.2 ms | 744 µs |
| prepend | tuple | sequence | 542 µs | 56.1 µs |
| prepend | tuple | encode | 327 µs | 43.7 µs |
| prepend | tuple | decode | 506 µs | 63.7 µs |
| prepend | tuple | create | 652 µs | 89 µs |
| prepend | tuple | load | 1.11 ms | 85 µs |
| prepend | tuple | apply | 10.1 ms | 1.01 ms |
| prepend | tuple | receive | 14.6 ms | 1.21 ms |
| prepend | value | sequence | 1.35 ms | 133 µs |
| prepend | value | encode | 176 µs | 191 µs |
| prepend | value | decode | 75.3 µs | 17.1 µs |
| prepend | value | create | 3.24 ms | 301 µs |
| prepend | value | load | 3.08 ms | 204 µs |
| prepend | value | apply | 27.8 ms | 6.22 ms |
| prepend | value | receive | 32.6 ms | 6.86 ms |
| random | map | sequence | 1 ms | 128 µs |
| random | map | encode | 172 µs | 31.3 µs |
| random | map | decode | 72.7 µs | 7.1 µs |
| random | map | create | 2.13 ms | 108 µs |
| random | map | load | 2.19 ms | 140 µs |
| random | map | apply | 21.8 ms | 714 µs |
| random | map | receive | 31.2 ms | 2.37 ms |
| random | list | sequence | 955 µs | 129 µs |
| random | list | encode | 204 µs | 15.4 µs |
| random | list | decode | 159 µs | 31.6 µs |
| random | list | create | 1.78 ms | 36.4 µs |
| random | list | load | 1.99 ms | 332 µs |
| random | list | apply | 22.3 ms | 2.89 ms |
| random | list | receive | 29.5 ms | 2.97 ms |
| random | text | sequence | 824 µs | 28.1 µs |
| random | text | encode | 57.3 µs | 2.83 µs |
| random | text | decode | 2.75 µs | 696 ns |
| random | text | create | 1.57 ms | 29 µs |
| random | text | load | 1.59 ms | 10.9 µs |
| random | text | apply | 20.3 ms | 2.17 ms |
| random | text | receive | 26.5 ms | 1.68 ms |
| random | tuple | sequence | 683 µs | 71.8 µs |
| random | tuple | encode | 151 µs | 3.2 µs |
| random | tuple | decode | 80.1 µs | 17.6 µs |
| random | tuple | create | 1.8 ms | 93.8 µs |
| random | tuple | load | 2.33 ms | 85.9 µs |
| random | tuple | apply | 16 ms | 2.62 ms |
| random | tuple | receive | 24.1 ms | 1.23 ms |
| random | value | sequence | 845 µs | 25.8 µs |
| random | value | encode | 152 µs | 5.65 µs |
| random | value | decode | 54.9 µs | 736 ns |
| random | value | create | 1.85 ms | 161 µs |
| random | value | load | 1.78 ms | 43.8 µs |
| random | value | apply | 20.8 ms | 2.38 ms |
| random | value | receive | 26.8 ms | 5.11 ms |
| concurrent | map | sequence | 813 µs | 13.3 µs |
| concurrent | map | encode | 179 µs | 7.52 µs |
| concurrent | map | decode | 74.4 µs | 1.19 µs |
| concurrent | map | create | 2.13 ms | 64.4 µs |
| concurrent | map | load | 2.62 ms | 354 µs |
| concurrent | map | apply | 21.5 ms | 4.93 ms |
| concurrent | map | receive | 29.4 ms | 7.77 ms |
| concurrent | list | sequence | 1 ms | 148 µs |
| concurrent | list | encode | 230 µs | 33.8 µs |
| concurrent | list | decode | 282 µs | 50.2 µs |
| concurrent | list | create | 1.75 ms | 123 µs |
| concurrent | list | load | 2.66 ms | 430 µs |
| concurrent | list | apply | 22.6 ms | 3.6 ms |
| concurrent | list | receive | 32.3 ms | 2.81 ms |
| concurrent | text | sequence | 697 µs | 25 µs |
| concurrent | text | encode | 54.9 µs | 5.13 µs |
| concurrent | text | decode | 3.65 µs | 587 ns |
| concurrent | text | create | 1.64 ms | 54.2 µs |
| concurrent | text | load | 1.93 ms | 415 µs |
| concurrent | text | apply | 14.6 ms | 5.19 ms |
| concurrent | text | receive | 21 ms | 1.1 ms |
| concurrent | tuple | sequence | 882 µs | 37.4 µs |
| concurrent | tuple | encode | 236 µs | 29.1 µs |
| concurrent | tuple | decode | 203 µs | 25.3 µs |
| concurrent | tuple | create | 1.12 ms | 155 µs |
| concurrent | tuple | load | 1.84 ms | 298 µs |
| concurrent | tuple | apply | 12.2 ms | 5.38 ms |
| concurrent | tuple | receive | 20.3 ms | 4.35 ms |
| concurrent | value | sequence | 1.19 ms | 137 µs |
| concurrent | value | encode | 169 µs | 27.2 µs |
| concurrent | value | decode | 83.8 µs | 19.7 µs |
| concurrent | value | create | 2.59 ms | 673 µs |
| concurrent | value | load | 2.84 ms | 412 µs |
| concurrent | value | apply | 25.8 ms | 2.43 ms |
| concurrent | value | receive | 31.9 ms | 3.31 ms |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. Random and concurrent workloads mix insertion, removal and replacement. Concurrent authors edit independent views. Sizes use MessagePack; updates are encoded individually. Load includes decoding and construction. Receive includes decoding and applying one complete edit batch. Preparation, checks, destruction and explicit JS process garbage collection are outside timings.
