# tuple lifecycle

28 December 2026, 16:32 UTC · Local run

Scale: causal entries retained after the sequence-project roundtrip, in both directions. The pre-compaction history is recorded separately.
Application validation, optional attachments and batchFor: disabled. Registered Actors exchange acknowledgements.
N/A: unsupported. —: no calls sampled. Times and rates are means of independent runs.

## Scale up

### Hot paths since the previous roundtrip

| Method / measurement | 1 | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| apply | — | — | 176 kHz | 143 kHz | 96.3 kHz | 26.7 kHz |
| apply.insert | — | — | 176 kHz | 229 kHz | 239 kHz | 291 kHz |
| apply.remove | — | — | — | 102 kHz | 101 kHz | 17 kHz |
| apply.replace | — | — | — | 109 kHz | 66.1 kHz | 20.4 kHz |
| insert | 84.2 kHz | 213 kHz | 227 kHz | 280 kHz | 331 kHz | 487 kHz |
| insert.head | 84.2 kHz | 121 kHz | 182 kHz | 248 kHz | 292 kHz | 354 kHz |
| insert.middle | — | 215 kHz | 305 kHz | 338 kHz | 381 kHz | 573 kHz |
| insert.random | — | 259 kHz | 224 kHz | 281 kHz | 331 kHz | 487 kHz |
| insert.sameIndex | — | 276 kHz | 337 kHz | 320 kHz | 399 kHz | 581 kHz |
| insert.tail | — | 244 kHz | 300 kHz | 371 kHz | 464 kHz | 598 kHz |
| remove | — | — | 104 kHz | 116 kHz | 60.8 kHz | 119 kHz |
| remove.head | — | — | 104 kHz | — | — | — |
| remove.middle | — | — | — | 116 kHz | — | — |
| remove.random | — | — | — | — | 60.8 kHz | — |
| remove.sameIndex | — | — | — | — | — | 119 kHz |
| remove.tail | — | — | — | — | — | — |
| replace | — | — | 78.4 kHz | 76.1 kHz | 46 kHz | 11.2 kHz |
| replace.head | — | — | 49.8 kHz | 52 kHz | 21.8 kHz | 4.6 kHz |
| replace.middle | — | — | 90.6 kHz | 84.5 kHz | 60.6 kHz | 18 kHz |
| replace.random | — | — | — | 112 kHz | 66.1 kHz | 16 kHz |
| replace.sameIndex | — | — | 107 kHz | 88.8 kHz | 70.9 kHz | 21.5 kHz |
| replace.tail | — | — | 107 kHz | 89.1 kHz | 71.2 kHz | 22.6 kHz |
| frame | 665 kHz | 852 kHz | 528 kHz | 676 kHz | 542 kHz | 467 kHz |
| frame.head | 259 kHz | 353 kHz | 308 kHz | 248 kHz | 174 kHz | 159 kHz |
| frame.middle | 808 kHz | 1.08 MHz | 863 kHz | 961 kHz | 927 kHz | 638 kHz |
| frame.random | 1.26 MHz | 1.3 MHz | 1.21 MHz | 1.19 MHz | 1.22 MHz | 1.27 MHz |
| frame.sameIndex | 1.41 MHz | 1.57 MHz | 949 kHz | 1.4 MHz | 1.5 MHz | 1.51 MHz |
| frame.tail | 1.39 MHz | 1.57 MHz | 960 kHz | 1.41 MHz | 1.5 MHz | 1.71 MHz |

### Mean measured calls per run

| Method / measurement | 1 | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| apply | 0 | 0 | 1 | 2 | 3 | 3 |
| insert | 1 | 9 | 94 | 910.8 | 9,081.4 | 90,672.2 |
| remove | 0 | 0 | 1 | 1 | 1 | 1 |
| replace | 0 | 0 | 4 | 4.4 | 5 | 5 |
| frame | 5 | 5 | 10 | 10 | 10 | 10 |

### Cold paths before compaction

| Method / measurement | 1 | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| footage | 8.02 µs | 6.84 µs | 17.4 µs | 15.6 µs | 17.6 µs | 14.3 µs |
| attachments | N/A | N/A | N/A | N/A | N/A | N/A |
| sequence | 13.1 µs | 13.5 µs | 57.2 µs | 241 µs | 2.16 ms | 16.4 ms |

### Cold paths after compaction

| Method / measurement | 1 | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| project | 47.4 µs | 51.8 µs | 116 µs | 256 µs | 1.89 ms | 20 ms |
| footage | 5.18 µs | 5.66 µs | 14.1 µs | 7 µs | 8.7 µs | 17.5 µs |
| attachments | N/A | N/A | N/A | N/A | N/A | N/A |

### Retained state and snapshot

| Method / measurement | 1 | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| Causal entries before | 1 | 10 | 118 | 1033.6 | 10176.8 | 101358.4 |
| Causal entries after | 1 | 10 | 100 | 1000 | 10000 | 100000 |
| Frames before | 100 | 100 | 100 | 100 | 100 | 100 |
| Frames after | 100 | 100 | 100 | 100 | 100 | 100 |
| Library memory before | 4.29 kB | 5.23 kB | 16.5 kB | 112 kB | 1.02 MB | 11.4 MB |
| Library memory after | 4.36 kB | 5.25 kB | 14.9 kB | 103 kB | 1.04 MB | 11 MB |
| Sequence Cues | 14 B | 44 B | 319 B | 3.01 kB | 29.8 kB | 298 kB |
| Sequence MessagePack | 53 B | 92 B | 460 B | 4.48 kB | 46 kB | 464 kB |
| Sequence MessagePack + gzip | 73.4 B | 106 B | 369 B | 2.69 kB | 24.2 kB | 217 kB |

### Gossip since the previous roundtrip

| Method / measurement | 1 | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| Messages | 1 | 9 | 105 | 924.6 | 9098.4 | 90689.2 |
| Mean Cues / message | 5 B | 6.78 B | 8.41 B | 8.08 B | 8.59 B | 8.99 B |
| Mean MessagePack / message | 45 B | 46.8 B | 48.4 B | 48.5 B | 49.2 B | 49.7 B |
| Mean MessagePack + gzip / message | 65.4 B | 67 B | 69.2 B | 69.4 B | 70.2 B | 70.6 B |

## Scale down

### Hot paths since the previous roundtrip

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| apply | 2.03 kHz | 17.5 kHz | 124 kHz | 266 kHz | 307 kHz |
| apply.insert | 199 kHz | 298 kHz | 328 kHz | 397 kHz | 404 kHz |
| apply.remove | 1.42 kHz | 11.3 kHz | 109 kHz | 219 kHz | 251 kHz |
| apply.replace | 1.03 kHz | 16 kHz | 89.8 kHz | 169 kHz | — |
| insert | 278 kHz | 466 kHz | 481 kHz | 446 kHz | 393 kHz |
| insert.head | — | — | — | — | — |
| insert.middle | — | — | — | — | — |
| insert.random | 278 kHz | 466 kHz | 481 kHz | 446 kHz | 393 kHz |
| insert.sameIndex | — | — | — | — | — |
| insert.tail | — | — | — | — | — |
| remove | 4.07 kHz | 54.5 kHz | 122 kHz | 176 kHz | 185 kHz |
| remove.head | 3.91 kHz | 85.5 kHz | 113 kHz | 163 kHz | 178 kHz |
| remove.middle | — | — | — | — | — |
| remove.random | 3.94 kHz | 32.8 kHz | 118 kHz | 168 kHz | 204 kHz |
| remove.sameIndex | — | — | — | — | — |
| remove.tail | 4.56 kHz | 89.7 kHz | 139 kHz | 204 kHz | 185 kHz |
| replace | 3.44 kHz | 49.2 kHz | 88.9 kHz | 112 kHz | 117 kHz |
| replace.head | — | — | — | — | — |
| replace.middle | — | — | — | — | — |
| replace.random | 3.44 kHz | 49.2 kHz | 88.9 kHz | 112 kHz | 117 kHz |
| replace.sameIndex | — | — | — | — | — |
| replace.tail | — | — | — | — | — |
| frame | 627 kHz | 944 kHz | 1.36 MHz | 1.39 MHz | 1.56 MHz |
| frame.head | 242 kHz | 393 kHz | 653 kHz | 617 kHz | 748 kHz |
| frame.middle | 696 kHz | 1.1 MHz | 1.43 MHz | 1.87 MHz | 1.8 MHz |
| frame.random | 1.08 MHz | 1.6 MHz | 1.9 MHz | 2.45 MHz | 2.31 MHz |
| frame.sameIndex | 1.47 MHz | 1.95 MHz | 2.23 MHz | 2.74 MHz | 2.32 MHz |
| frame.tail | 1.56 MHz | 1.79 MHz | 2.28 MHz | 2.8 MHz | 2.43 MHz |

### Mean measured calls per run

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| apply | 64 | 69.2 | 53.4 | 25.2 | 7.8 |
| insert | 725.2 | 801.6 | 41 | 15.6 | 4 |
| remove | 76.2 | 83 | 63 | 33.8 | 11.4 |
| replace | 13.6 | 13.8 | 11.6 | 3.8 | 0.4 |
| frame | 129 | 145 | 108 | 61 | 25 |

### Cold paths before compaction

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| footage | 13.4 µs | 14.3 µs | 9.42 µs | 7.24 µs | 10.7 µs |
| attachments | N/A | N/A | N/A | N/A | N/A |
| sequence | 17.3 ms | 1.32 ms | 129 µs | 28.3 µs | 42.5 µs |

### Cold paths after compaction

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| project | 1.73 ms | 200 µs | 71 µs | 56.7 µs | 55.3 µs |
| footage | 10.6 µs | 5.2 µs | 5.32 µs | 6.2 µs | 4.26 µs |
| attachments | N/A | N/A | N/A | N/A | N/A |

### Retained state and snapshot

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Causal entries before | 191556 | 20713.2 | 2070.8 | 256.8 | 35.4 |
| Causal entries after | 10000 | 1000 | 100 | 10 | 1 |
| Frames before | 100 | 100 | 100 | 100 | 100 |
| Frames after | 100 | 100 | 100 | 100 | 100 |
| Library memory before | 15.2 MB | 2.59 MB | 677 kB | 461 kB | 438 kB |
| Library memory after | 1.39 MB | 539 kB | 446 kB | 437 kB | 435 kB |
| Sequence Cues | 38.9 kB | 3.38 kB | 418 B | 58.2 B | 16.8 B |
| Sequence MessagePack | 58.2 kB | 7.64 kB | 959 B | 146 B | 59.8 B |
| Sequence MessagePack + gzip | 22.9 kB | 2.87 kB | 523 B | 143 B | 80.8 B |

### Gossip since the previous roundtrip

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Messages | 1008 | 1106.2 | 276 | 129.8 | 39.4 |
| Mean Cues / message | 626 B | 74.6 B | 37.4 B | 14 B | 9.73 B |
| Mean MessagePack / message | 668 B | 117 B | 77.8 B | 53.3 B | 48.6 B |
| Mean MessagePack + gzip / message | 339 B | 103 B | 89.3 B | 74 B | 69.2 B |

Measured on Node.js 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. The constructor is timed only while replacing the previous instance with its compacted Sequence. Transport, benchmark verification, encoding and explicit JS process garbage collection are outside API timings. Memory covers one owner and its runtime, including array slots; referenced application payload contents are excluded, except text code units.
