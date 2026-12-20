# Batch benchmarks

20 December 2026, 16:42 UTC · Local run
Text mode. Application validation: **disabled**. Attachments: **disabled**. batchFor: **disabled**. Grouping follows the delivery column.

3 runs, 6,000 edits per author. Concurrent authors edit independent views; causal authors exchange history before the second author edits. Median results.

| Workload | Delivery | Author edits (Hz) | Apply edits (Hz) | Receive edits (Hz) | Gossip/author | Sequence | Memory |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| append | individual | 442 kHz | 554 kHz | 453 kHz | 77.9 kB | 6.16 kB | 656 B |
| append | group | 651 kHz | 164 MHz | 208 MHz | 6.05 kB | 6.16 kB | 656 B |
| prepend | individual | 656 kHz | 622 kHz | 667 kHz | 78 kB | 6.16 kB | 927 kB |
| prepend | group | 622 kHz | 1.87 MHz | 1.95 MHz | 6.05 kB | 6.16 kB | 927 kB |
| random.characters | individual | 417 kHz | 513 kHz | 577 kHz | 84.1 kB | 29 kB | 949 kB |
| random.characters | group | 548 kHz | 1.35 MHz | 1.36 MHz | 23.5 kB | 29 kB | 949 kB |
| random.words | individual | 507 kHz | 536 kHz | 509 kHz | 129 kB | 75.7 kB | 966 kB |
| random.words | group | 573 kHz | 1.06 MHz | 998 kHz | 61.2 kB | 75.7 kB | 966 kB |
| concurrent.characters | individual | 470 kHz | 582 kHz | 445 kHz | 84 kB | 57.8 kB | 1.9 MB |
| concurrent.characters | group | 623 kHz | 1.05 MHz | 1.18 MHz | 23.5 kB | 57.8 kB | 1.9 MB |
| concurrent.words | individual | 438 kHz | 607 kHz | 555 kHz | 129 kB | 151 kB | 1.93 MB |
| concurrent.words | group | 642 kHz | 1.21 MHz | 1.13 MHz | 61.2 kB | 151 kB | 1.93 MB |
| concurrent.mixed | individual | 322 kHz | 443 kHz | 393 kHz | 159 kB | 100 kB | 1.49 MB |
| concurrent.mixed | group | 543 kHz | 1.05 MHz | 1.11 MHz | 58.2 kB | 100 kB | 1.49 MB |
| causal.characters | individual | 364 kHz | 557 kHz | 560 kHz | 91.1 kB | 65.4 kB | 1.91 MB |
| causal.characters | group | 417 kHz | 1.16 MHz | 1.14 MHz | 23.8 kB | 65.4 kB | 1.91 MB |
| causal.words | individual | 339 kHz | 560 kHz | 497 kHz | 138 kB | 160 kB | 1.94 MB |
| causal.words | group | 572 kHz | 1.19 MHz | 1.19 MHz | 62.2 kB | 160 kB | 1.94 MB |
| causal.mixed | individual | 336 kHz | 421 kHz | 306 kHz | 165 kB | 106 kB | 1.49 MB |
| causal.mixed | group | 452 kHz | 1.03 MHz | 1.09 MHz | 58.7 kB | 106 kB | 1.49 MB |

## Timing dispersion

| Workload | Mode | Operation | Median | IQR |
| --- | --- | --- | ---: | ---: |
| append | individual | author | 13.6 ms | 7.24 ms |
| append | individual | apply | 10.8 ms | 7.85 ms |
| append | individual | receive | 13.2 ms | 6.85 ms |
| append | individual | encode | 6.8 ms | 3.77 ms |
| append | individual | decode | 9.55 ms | 3.68 ms |
| append | group | author | 9.22 ms | 4.04 ms |
| append | group | apply | 36.5 µs | 15.3 µs |
| append | group | receive | 28.8 µs | 63.1 µs |
| append | group | encode | 339 µs | 143 µs |
| append | group | decode | 106 µs | 58 µs |
| prepend | individual | author | 9.15 ms | 9.26 ms |
| prepend | individual | apply | 9.65 ms | 7.48 ms |
| prepend | individual | receive | 9 ms | 5.01 ms |
| prepend | individual | encode | 6.05 ms | 5.23 ms |
| prepend | individual | decode | 6.99 ms | 5.41 ms |
| prepend | group | author | 9.64 ms | 1.89 ms |
| prepend | group | apply | 3.2 ms | 738 µs |
| prepend | group | receive | 3.08 ms | 606 µs |
| prepend | group | encode | 505 µs | 92.7 µs |
| prepend | group | decode | 113 µs | 17.9 µs |
| random.characters | individual | author | 14.4 ms | 6.33 ms |
| random.characters | individual | apply | 11.7 ms | 6.86 ms |
| random.characters | individual | receive | 10.4 ms | 7.74 ms |
| random.characters | individual | encode | 6.06 ms | 2.92 ms |
| random.characters | individual | decode | 7.79 ms | 3.87 ms |
| random.characters | group | author | 10.9 ms | 2.61 ms |
| random.characters | group | apply | 4.45 ms | 508 µs |
| random.characters | group | receive | 4.4 ms | 634 µs |
| random.characters | group | encode | 460 µs | 66.6 µs |
| random.characters | group | decode | 119 µs | 12.4 µs |
| random.words | individual | author | 11.8 ms | 1.41 ms |
| random.words | individual | apply | 11.2 ms | 1.52 ms |
| random.words | individual | receive | 11.8 ms | 1 ms |
| random.words | individual | encode | 6.71 ms | 624 µs |
| random.words | individual | decode | 8.92 ms | 2.81 ms |
| random.words | group | author | 10.5 ms | 5.24 ms |
| random.words | group | apply | 5.65 ms | 2.03 ms |
| random.words | group | receive | 6.01 ms | 2.7 ms |
| random.words | group | encode | 660 µs | 125 µs |
| random.words | group | decode | 117 µs | 16.9 µs |
| concurrent.characters | individual | author | 25.6 ms | 4.75 ms |
| concurrent.characters | individual | apply | 20.6 ms | 1.12 ms |
| concurrent.characters | individual | receive | 27 ms | 3.14 ms |
| concurrent.characters | individual | encode | 10.3 ms | 1.8 ms |
| concurrent.characters | individual | decode | 12.6 ms | 3.02 ms |
| concurrent.characters | group | author | 19.3 ms | 1.42 ms |
| concurrent.characters | group | apply | 11.4 ms | 353 µs |
| concurrent.characters | group | receive | 10.2 ms | 374 µs |
| concurrent.characters | group | encode | 791 µs | 105 µs |
| concurrent.characters | group | decode | 241 µs | 161 µs |
| concurrent.words | individual | author | 27.4 ms | 5.11 ms |
| concurrent.words | individual | apply | 19.8 ms | 4.41 ms |
| concurrent.words | individual | receive | 21.6 ms | 2.86 ms |
| concurrent.words | individual | encode | 9.36 ms | 1.15 ms |
| concurrent.words | individual | decode | 13.5 ms | 3.93 ms |
| concurrent.words | group | author | 18.7 ms | 1.37 ms |
| concurrent.words | group | apply | 9.96 ms | 350 µs |
| concurrent.words | group | receive | 10.6 ms | 725 µs |
| concurrent.words | group | encode | 1.19 ms | 74.2 µs |
| concurrent.words | group | decode | 176 µs | 11 µs |
| concurrent.mixed | individual | author | 37.2 ms | 6.27 ms |
| concurrent.mixed | individual | apply | 27.1 ms | 2.04 ms |
| concurrent.mixed | individual | receive | 30.5 ms | 2.25 ms |
| concurrent.mixed | individual | encode | 9.27 ms | 1.03 ms |
| concurrent.mixed | individual | decode | 10.6 ms | 1.99 ms |
| concurrent.mixed | group | author | 22.1 ms | 887 µs |
| concurrent.mixed | group | apply | 11.5 ms | 726 µs |
| concurrent.mixed | group | receive | 10.8 ms | 1.44 ms |
| concurrent.mixed | group | encode | 1.08 ms | 138 µs |
| concurrent.mixed | group | decode | 167 µs | 10.4 µs |
| causal.characters | individual | author | 33 ms | 8.56 ms |
| causal.characters | individual | apply | 21.5 ms | 2.48 ms |
| causal.characters | individual | receive | 21.4 ms | 5.07 ms |
| causal.characters | individual | encode | 8.93 ms | 3.34 ms |
| causal.characters | individual | decode | 11.8 ms | 2.68 ms |
| causal.characters | group | author | 28.8 ms | 11.3 ms |
| causal.characters | group | apply | 10.3 ms | 7.72 ms |
| causal.characters | group | receive | 10.5 ms | 5.13 ms |
| causal.characters | group | encode | 660 µs | 127 µs |
| causal.characters | group | decode | 299 µs | 106 µs |
| causal.words | individual | author | 35.4 ms | 5.13 ms |
| causal.words | individual | apply | 21.4 ms | 1.86 ms |
| causal.words | individual | receive | 24.1 ms | 2.07 ms |
| causal.words | individual | encode | 10.2 ms | 2.05 ms |
| causal.words | individual | decode | 13.6 ms | 1.85 ms |
| causal.words | group | author | 21 ms | 4.26 ms |
| causal.words | group | apply | 10.1 ms | 1.42 ms |
| causal.words | group | receive | 10.1 ms | 2.34 ms |
| causal.words | group | encode | 937 µs | 207 µs |
| causal.words | group | decode | 281 µs | 65.6 µs |
| causal.mixed | individual | author | 35.8 ms | 644 µs |
| causal.mixed | individual | apply | 28.5 ms | 2.96 ms |
| causal.mixed | individual | receive | 39.2 ms | 2.81 ms |
| causal.mixed | individual | encode | 9.98 ms | 1.37 ms |
| causal.mixed | individual | decode | 10.3 ms | 2.42 ms |
| causal.mixed | group | author | 26.5 ms | 5.94 ms |
| causal.mixed | group | apply | 11.6 ms | 4.83 ms |
| causal.mixed | group | receive | 11 ms | 3.74 ms |
| causal.mixed | group | encode | 818 µs | 7.25 ms |
| causal.mixed | group | decode | 180 µs | 123 µs |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. Both modes group each author's binary Gossip into one MessagePack message. Batch Footage is uncompressed. Receive includes MessagePack decoding; apply excludes it. Document size follows complete acknowledgement exchange. Memory estimates include native allocations and JS array slots, including Footage arrays, for one receiver recreated from that compact checkpoint in a fresh runtime. The author runtime and referenced payload contents are excluded. Preparation, verification, destruction and explicit JS process garbage collection are outside timings.
