# tuple lifecycle

28 December 2026, 15:34 UTC · Local run

Scale: causal entries retained after the sequence-project roundtrip, in both directions. The pre-compaction history is recorded separately.
Application validation, optional attachments and batchFor: disabled. Registered Actors exchange acknowledgements.
N/A: unsupported. —: no calls sampled. Times and rates are means of independent runs.

## Scale up

### Hot paths since the previous roundtrip

| Method / measurement | 1 | 10 | 100 | 1000 | 10000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| apply | — | — | 79.1 kHz | 49.5 kHz | 49.6 kHz |
| apply.insert | — | — | 79.1 kHz | 93.5 kHz | 114 kHz |
| apply.remove | — | — | — | 29.8 kHz | 49 kHz |
| apply.replace | — | — | — | 37.6 kHz | 34.1 kHz |
| insert | 32.5 kHz | 74 kHz | 94.2 kHz | 97.8 kHz | 97.1 kHz |
| insert.head | 32.5 kHz | 45.5 kHz | 75.2 kHz | 85.5 kHz | 94.5 kHz |
| insert.middle | — | 77.6 kHz | 95.3 kHz | 107 kHz | 141 kHz |
| insert.random | — | 100 kHz | 96 kHz | 98 kHz | 97.1 kHz |
| insert.sameIndex | — | 108 kHz | 106 kHz | 108 kHz | 135 kHz |
| insert.tail | — | 75 kHz | 93.3 kHz | 112 kHz | 152 kHz |
| remove | — | — | 42.2 kHz | 43.8 kHz | 34 kHz |
| remove.head | — | — | 42.2 kHz | — | — |
| remove.middle | — | — | — | 43.8 kHz | — |
| remove.random | — | — | — | — | 34 kHz |
| remove.sameIndex | — | — | — | — | — |
| remove.tail | — | — | — | — | — |
| replace | — | — | 31 kHz | 22.5 kHz | 18.4 kHz |
| replace.head | — | — | 21.9 kHz | 17.3 kHz | 10.8 kHz |
| replace.middle | — | — | 36.9 kHz | 25.2 kHz | 20.4 kHz |
| replace.random | — | — | — | 15.6 kHz | 26.4 kHz |
| replace.sameIndex | — | — | 40.9 kHz | 26.8 kHz | 23.3 kHz |
| replace.tail | — | — | 35.3 kHz | 33 kHz | 30 kHz |
| frame | 334 kHz | 337 kHz | 297 kHz | 317 kHz | 309 kHz |
| frame.head | 129 kHz | 138 kHz | 147 kHz | 126 kHz | 109 kHz |
| frame.middle | 422 kHz | 407 kHz | 425 kHz | 418 kHz | 464 kHz |
| frame.random | 562 kHz | 544 kHz | 545 kHz | 523 kHz | 588 kHz |
| frame.sameIndex | 703 kHz | 662 kHz | 510 kHz | 610 kHz | 695 kHz |
| frame.tail | 713 kHz | 659 kHz | 462 kHz | 610 kHz | 742 kHz |

### Mean measured calls per run

| Method / measurement | 1 | 10 | 100 | 1000 | 10000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| apply | 0 | 0 | 1 | 2 | 3 |
| insert | 1 | 9 | 94 | 910.8 | 9,081.4 |
| remove | 0 | 0 | 1 | 1 | 1 |
| replace | 0 | 0 | 4 | 4.4 | 5 |
| frame | 5 | 5 | 10 | 10 | 10 |

### Cold paths before compaction

| Method / measurement | 1 | 10 | 100 | 1000 | 10000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| footage | 20.8 µs | 24.9 µs | 36.4 µs | 32.6 µs | 31.5 µs |
| attachments | N/A | N/A | N/A | N/A | N/A |
| sequence | 569 µs | 38 µs | 7.24 ms | 452 µs | 5.18 ms |

### Cold paths after compaction

| Method / measurement | 1 | 10 | 100 | 1000 | 10000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| project | 155 µs | 125 µs | 173 µs | 390 µs | 4.79 ms |
| footage | 13.7 µs | 12.1 µs | 25.1 µs | 14.6 µs | 34.3 µs |
| attachments | N/A | N/A | N/A | N/A | N/A |

### Retained state and snapshot

| Method / measurement | 1 | 10 | 100 | 1000 | 10000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Causal entries before | 1 | 10 | 118 | 1033.6 | 10176.8 |
| Causal entries after | 1 | 10 | 100 | 1000 | 10000 |
| Frames before | 100 | 100 | 100 | 100 | 100 |
| Frames after | 100 | 100 | 100 | 100 | 100 |
| Library memory before | 4.29 kB | 5.23 kB | 16.4 kB | 112 kB | 1.02 MB |
| Library memory after | 4.36 kB | 5.24 kB | 14.9 kB | 103 kB | 1.04 MB |
| Sequence Cues | 14 B | 44 B | 319 B | 3.01 kB | 29.8 kB |
| Sequence MessagePack | 53 B | 92 B | 460 B | 4.48 kB | 46 kB |
| Sequence MessagePack + gzip | 73.6 B | 106 B | 370 B | 2.69 kB | 24.2 kB |

### Gossip since the previous roundtrip

| Method / measurement | 1 | 10 | 100 | 1000 | 10000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Messages | 1 | 9 | 105 | 924.6 | 9098.4 |
| Mean Cues / message | 5 B | 6.78 B | 8.41 B | 8.08 B | 8.59 B |
| Mean MessagePack / message | 45 B | 46.8 B | 48.4 B | 48.5 B | 49.2 B |
| Mean MessagePack + gzip / message | 65.6 B | 67.6 B | 69.2 B | 69.5 B | 70.2 B |

## Scale down

### Hot paths since the previous roundtrip

| Method / measurement | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: |
| apply | 13.4 kHz | 58.4 kHz | 91.8 kHz | 95 kHz |
| apply.insert | 125 kHz | 119 kHz | 137 kHz | 132 kHz |
| apply.remove | 8.92 kHz | 42.7 kHz | 79.5 kHz | 77.6 kHz |
| apply.replace | 8.28 kHz | 43.3 kHz | 58.3 kHz | — |
| insert | 131 kHz | 110 kHz | 158 kHz | 133 kHz |
| insert.head | — | — | — | — |
| insert.middle | — | — | — | — |
| insert.random | 131 kHz | 110 kHz | 158 kHz | 133 kHz |
| insert.sameIndex | — | — | — | — |
| insert.tail | — | — | — | — |
| remove | 14.9 kHz | 47.4 kHz | 47.6 kHz | 62.8 kHz |
| remove.head | 14.5 kHz | 57.3 kHz | 51.9 kHz | 59.6 kHz |
| remove.middle | — | — | — | — |
| remove.random | 14.5 kHz | 35.8 kHz | 80.6 kHz | 64.3 kHz |
| remove.sameIndex | — | — | — | — |
| remove.tail | 16.5 kHz | 60.7 kHz | 46.4 kHz | 70.6 kHz |
| replace | 11.2 kHz | 37.2 kHz | 42.1 kHz | — |
| replace.head | — | — | — | — |
| replace.middle | — | — | — | — |
| replace.random | 11.2 kHz | 37.2 kHz | 42.1 kHz | — |
| replace.sameIndex | — | — | — | — |
| replace.tail | — | — | — | — |
| frame | 334 kHz | 451 kHz | 550 kHz | 586 kHz |
| frame.head | 121 kHz | 175 kHz | 228 kHz | 250 kHz |
| frame.middle | 425 kHz | 632 kHz | 671 kHz | 771 kHz |
| frame.random | 593 kHz | 876 kHz | 913 kHz | 985 kHz |
| frame.sameIndex | 824 kHz | 912 kHz | 1.01 MHz | 955 kHz |
| frame.tail | 821 kHz | 905 kHz | 1.04 MHz | 1.09 MHz |

### Mean measured calls per run

| Method / measurement | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: |
| apply | 62.2 | 48.2 | 21.8 | 6.2 |
| insert | 101.2 | 57.8 | 13.4 | 3.2 |
| remove | 75.6 | 62.2 | 28.2 | 9.8 |
| replace | 14.6 | 5.8 | 2.6 | 0 |
| frame | 129 | 108 | 52 | 21 |

### Cold paths before compaction

| Method / measurement | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: |
| footage | 34.5 µs | 23.6 µs | 15.8 µs | 16.8 µs |
| attachments | N/A | N/A | N/A | N/A |
| sequence | 2.85 ms | 344 µs | 61.9 µs | 34.1 µs |

### Cold paths after compaction

| Method / measurement | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: |
| project | 453 µs | 185 µs | 104 µs | 111 µs |
| footage | 23.1 µs | 16.3 µs | 9.02 µs | 7.16 µs |
| attachments | N/A | N/A | N/A | N/A |

### Retained state and snapshot

| Method / measurement | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: |
| Causal entries before | 19306.4 | 2082.4 | 246.8 | 31.4 |
| Causal entries after | 1000 | 100 | 10 | 1 |
| Frames before | 100 | 100 | 100 | 100 |
| Frames after | 100 | 100 | 100 | 100 |
| Library memory before | 1.65 MB | 256 kB | 72.8 kB | 47.2 kB |
| Library memory after | 145 kB | 56.4 kB | 48 kB | 44.6 kB |
| Sequence Cues | 3.93 kB | 439 B | 61.6 B | 17 B |
| Sequence MessagePack | 5.69 kB | 706 B | 130 B | 58 B |
| Sequence MessagePack + gzip | 2.82 kB | 439 B | 146 B | 79 B |

### Gossip since the previous roundtrip

| Method / measurement | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: |
| Messages | 381.6 | 269.4 | 109 | 32.2 |
| Mean Cues / message | 144 B | 31 B | 22.2 B | 9.97 B |
| Mean MessagePack / message | 183 B | 70 B | 61.2 B | 48.3 B |
| Mean MessagePack + gzip / message | 153 B | 83.5 B | 77.6 B | 69 B |

Measured on Node.js 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. The constructor is timed only while replacing the previous instance with its compacted Sequence. Transport, benchmark verification, encoding and explicit JS process garbage collection are outside API timings. Memory covers one owner and its runtime, including array slots; referenced application payload contents are excluded, except text code units.
