# text lifecycle

28 December 2026, 15:34 UTC · Local run

Scale: causal entries retained after the sequence-project roundtrip, in both directions. The pre-compaction history is recorded separately.
Application validation, optional attachments and batchFor: disabled. Registered Actors exchange acknowledgements.
N/A: unsupported. —: no calls sampled. Times and rates are means of independent runs.

## Scale up

### Hot paths since the previous roundtrip

| Method / measurement | 1 | 10 | 100 | 1000 | 10000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| apply | — | 79.6 kHz | 92.9 kHz | 72.5 kHz | 87.2 kHz |
| apply.insert | — | 93.6 kHz | 117 kHz | 94.5 kHz | 113 kHz |
| apply.remove | — | 104 kHz | 103 kHz | 83.4 kHz | 94.6 kHz |
| apply.replace | — | 60.2 kHz | 73.5 kHz | 53.3 kHz | 68.1 kHz |
| insert | 55.6 kHz | 110 kHz | 132 kHz | 125 kHz | 161 kHz |
| insert.head | 55.6 kHz | 80.7 kHz | 113 kHz | 116 kHz | 149 kHz |
| insert.middle | — | 137 kHz | 157 kHz | 119 kHz | 170 kHz |
| insert.random | — | 126 kHz | 151 kHz | 125 kHz | 133 kHz |
| insert.sameIndex | — | 146 kHz | 163 kHz | 145 kHz | 177 kHz |
| insert.tail | — | 169 kHz | 115 kHz | 152 kHz | 192 kHz |
| remove | — | 82.5 kHz | 101 kHz | 76.2 kHz | 104 kHz |
| remove.head | — | 82.5 kHz | 113 kHz | 80.9 kHz | 110 kHz |
| remove.middle | — | — | 99.2 kHz | 83.7 kHz | 116 kHz |
| remove.random | — | — | 101 kHz | 79 kHz | 102 kHz |
| remove.sameIndex | — | — | 97.3 kHz | 78.5 kHz | 119 kHz |
| remove.tail | — | — | 106 kHz | 66 kHz | 97 kHz |
| replace | — | 55.4 kHz | 82.1 kHz | 65.5 kHz | 79.3 kHz |
| replace.head | — | 44.1 kHz | 67.9 kHz | 47.6 kHz | 68.7 kHz |
| replace.middle | — | 65.6 kHz | 84.4 kHz | 70.9 kHz | 80.6 kHz |
| replace.random | — | 50.5 kHz | 88.6 kHz | 70.4 kHz | 74.6 kHz |
| replace.sameIndex | — | 61.5 kHz | 98.1 kHz | 78.3 kHz | 90.7 kHz |
| replace.tail | — | 89.4 kHz | 80.8 kHz | 79.6 kHz | 101 kHz |
| frame | 1.25 MHz | 970 kHz | 912 kHz | 626 kHz | 648 kHz |
| frame.head | 409 kHz | 442 kHz | 465 kHz | 359 kHz | 471 kHz |
| frame.middle | 3.25 MHz | 931 kHz | 875 kHz | 647 kHz | 659 kHz |
| frame.random | 2.64 MHz | 1.54 MHz | 1.09 MHz | 611 kHz | 438 kHz |
| frame.sameIndex | 2.38 MHz | 1.53 MHz | 1.42 MHz | 939 kHz | 920 kHz |
| frame.tail | 2.8 MHz | 2.18 MHz | 2.04 MHz | 1.43 MHz | 1.87 MHz |

### Mean measured calls per run

| Method / measurement | 1 | 10 | 100 | 1000 | 10000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| apply | 0 | 3 | 29.4 | 300.6 | 3,013.2 |
| insert | 1 | 12 | 99.6 | 1,002.6 | 10,045.6 |
| remove | 0 | 1 | 9.8 | 100.2 | 1,004.4 |
| replace | 0 | 5 | 50 | 500 | 5,022 |
| frame | 5 | 10 | 54 | 506 | 5,027 |

### Cold paths before compaction

| Method / measurement | 1 | 10 | 100 | 1000 | 10000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| footage | 7.18 µs | 11.4 µs | 22.1 µs | 145 µs | 1.42 ms |
| attachments | 2.98 µs | 3.5 µs | 4.02 µs | 4.48 µs | 6.32 µs |
| sequence | 15.3 µs | 38.1 µs | 98.5 µs | 759 µs | 9.16 ms |

### Cold paths after compaction

| Method / measurement | 1 | 10 | 100 | 1000 | 10000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| project | 76.3 µs | 125 µs | 147 µs | 547 µs | 4.45 ms |
| footage | 4.02 µs | 7.06 µs | 17.2 µs | 131 µs | 2.49 ms |
| attachments | 1.78 µs | 1.94 µs | 1.98 µs | 3.76 µs | 6.74 µs |

### Retained state and snapshot

| Method / measurement | 1 | 10 | 100 | 1000 | 10000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Causal entries before | 1 | 22.4 | 242.6 | 2452.6 | 24604.2 |
| Causal entries after | 1 | 10 | 100 | 1000 | 10000 |
| Frames before | 1 | 12 | 101.8 | 1004.2 | 10045.4 |
| Frames after | 1 | 12 | 101.8 | 1004.2 | 10045.4 |
| Library memory before | 15.8 kB | 18.9 kB | 49.2 kB | 306 kB | 3.15 MB |
| Library memory after | 15.9 kB | 18 kB | 36.6 kB | 200 kB | 2.08 MB |
| Sequence Cues | 13 B | 43.2 B | 339 B | 3.57 kB | 38.8 kB |
| Sequence MessagePack | 52 B | 93.2 B | 481 B | 4.62 kB | 48.9 kB |
| Sequence MessagePack + gzip | 72 B | 114 B | 460 B | 3.51 kB | 33.7 kB |

### Gossip since the previous roundtrip

| Method / measurement | 1 | 10 | 100 | 1000 | 10000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Messages | 1 | 29 | 268.2 | 2704 | 27120.4 |
| Mean Cues / message | 5 B | 10.6 B | 11.9 B | 12.9 B | 13.5 B |
| Mean MessagePack / message | 45 B | 50.3 B | 51.5 B | 52.5 B | 53.2 B |
| Mean MessagePack + gzip / message | 65.6 B | 70.4 B | 71.4 B | 72.6 B | 73.3 B |

## Scale down

### Hot paths since the previous roundtrip

| Method / measurement | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: |
| apply | 83.5 kHz | 104 kHz | 126 kHz | 143 kHz |
| apply.insert | 111 kHz | 140 kHz | 163 kHz | 195 kHz |
| apply.remove | 95.7 kHz | 116 kHz | 144 kHz | 154 kHz |
| apply.replace | 61.3 kHz | 76.8 kHz | 93.1 kHz | 110 kHz |
| insert | 94.1 kHz | 131 kHz | 141 kHz | 175 kHz |
| insert.head | — | — | — | — |
| insert.middle | — | — | — | — |
| insert.random | 94.1 kHz | 131 kHz | 141 kHz | 175 kHz |
| insert.sameIndex | — | — | — | — |
| insert.tail | — | — | — | — |
| remove | 112 kHz | 118 kHz | 161 kHz | 181 kHz |
| remove.head | 101 kHz | 123 kHz | 140 kHz | 168 kHz |
| remove.middle | — | — | — | — |
| remove.random | 118 kHz | 142 kHz | 172 kHz | 187 kHz |
| remove.sameIndex | — | — | — | — |
| remove.tail | 120 kHz | 110 kHz | 187 kHz | 208 kHz |
| replace | 71.4 kHz | 93.3 kHz | 99.3 kHz | 122 kHz |
| replace.head | — | — | — | — |
| replace.middle | — | — | — | — |
| replace.random | 71.4 kHz | 93.3 kHz | 99.3 kHz | 122 kHz |
| replace.sameIndex | — | — | — | — |
| replace.tail | — | — | — | — |
| frame | 522 kHz | 758 kHz | 1.17 MHz | 1.74 MHz |
| frame.head | 455 kHz | 528 kHz | 711 kHz | 813 kHz |
| frame.middle | 453 kHz | 646 kHz | 1.03 MHz | 1.58 MHz |
| frame.random | 405 kHz | 757 kHz | 1.49 MHz | 2.84 MHz |
| frame.sameIndex | 511 kHz | 824 kHz | 1.34 MHz | 2.9 MHz |
| frame.tail | 1.4 MHz | 1.65 MHz | 2.2 MHz | 3.34 MHz |

### Mean measured calls per run

| Method / measurement | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: |
| apply | 13,564.2 | 1,350 | 135 | 13.8 |
| insert | 4,521.4 | 450 | 45 | 4.6 |
| remove | 13,566.8 | 1,350 | 135 | 13.6 |
| replace | 4,521.4 | 450 | 45 | 4.6 |
| frame | 22,612 | 2,255 | 230 | 28 |

### Cold paths before compaction

| Method / measurement | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: |
| footage | 475 µs | 29.6 µs | 11.7 µs | 25.3 µs |
| attachments | 5.42 µs | 3.58 µs | 3.12 µs | 2.78 µs |
| sequence | 10 ms | 488 µs | 56.6 µs | 12.4 µs |

### Cold paths after compaction

| Method / measurement | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: |
| project | 589 µs | 126 µs | 116 µs | 68.8 µs |
| footage | 106 µs | 12.2 µs | 5.6 µs | 3.46 µs |
| attachments | 3.34 µs | 1.88 µs | 1.82 µs | 1.44 µs |

### Retained state and snapshot

| Method / measurement | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: |
| Causal entries before | 55216.6 | 5500 | 550 | 55.8 |
| Causal entries after | 1000 | 100 | 10 | 1 |
| Frames before | 1000 | 100 | 10 | 1 |
| Frames after | 1000 | 100 | 10 | 1 |
| Library memory before | 7.75 MB | 920 kB | 311 kB | 246 kB |
| Library memory after | 420 kB | 257 kB | 239 kB | 238 kB |
| Sequence Cues | 5.19 kB | 449 B | 56.2 B | 14.2 B |
| Sequence MessagePack | 6.23 kB | 589 B | 104 B | 53.2 B |
| Sequence MessagePack + gzip | 4.81 kB | 547 B | 125 B | 73.4 B |

### Gossip since the previous roundtrip

| Method / measurement | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: |
| Messages | 63304.8 | 6300 | 630 | 64 |
| Mean Cues / message | 14.1 B | 13.5 B | 12.6 B | 11.7 B |
| Mean MessagePack / message | 52.7 B | 52 B | 51.2 B | 50.3 B |
| Mean MessagePack + gzip / message | 73.2 B | 72.5 B | 71.6 B | 70.6 B |

Measured on Node.js 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. The constructor is timed only while replacing the previous instance with its compacted Sequence. Transport, benchmark verification, encoding and explicit JS process garbage collection are outside API timings. Memory covers one owner and its runtime, including array slots; referenced application payload contents are excluded, except text code units.
