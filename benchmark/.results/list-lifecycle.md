# list lifecycle

28 December 2026, 15:33 UTC · Local run

Scale: causal entries retained after the sequence-project roundtrip, in both directions. The pre-compaction history is recorded separately.
Application validation, optional attachments and batchFor: disabled. Registered Actors exchange acknowledgements.
N/A: unsupported. —: no calls sampled. Times and rates are means of independent runs.

## Scale up

### Hot paths since the previous roundtrip

| Method / measurement | 1 | 10 | 100 | 1000 | 10000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| apply | — | 89.7 kHz | 147 kHz | 98.9 kHz | 116 kHz |
| apply.insert | — | 128 kHz | 193 kHz | 152 kHz | 153 kHz |
| apply.remove | — | 137 kHz | 178 kHz | 116 kHz | 121 kHz |
| apply.replace | — | 67.8 kHz | 105 kHz | 80.9 kHz | 93.6 kHz |
| insert | 81.1 kHz | 164 kHz | 190 kHz | 188 kHz | 221 kHz |
| insert.head | 81.1 kHz | 131 kHz | 170 kHz | 186 kHz | 233 kHz |
| insert.middle | — | 157 kHz | 200 kHz | 220 kHz | 253 kHz |
| insert.random | — | 176 kHz | 196 kHz | 200 kHz | 188 kHz |
| insert.sameIndex | — | 180 kHz | 230 kHz | 221 kHz | 218 kHz |
| insert.tail | — | 276 kHz | 188 kHz | 193 kHz | 250 kHz |
| remove | — | 129 kHz | 145 kHz | 117 kHz | 141 kHz |
| remove.head | — | 129 kHz | 151 kHz | 120 kHz | 154 kHz |
| remove.middle | — | — | 145 kHz | 120 kHz | 159 kHz |
| remove.random | — | — | 141 kHz | 115 kHz | 139 kHz |
| remove.sameIndex | — | — | 151 kHz | 134 kHz | 139 kHz |
| remove.tail | — | — | 143 kHz | 107 kHz | 148 kHz |
| replace | — | 83.9 kHz | 116 kHz | 104 kHz | 121 kHz |
| replace.head | — | 69.9 kHz | 103 kHz | 87.4 kHz | 115 kHz |
| replace.middle | — | 103 kHz | 119 kHz | 103 kHz | 111 kHz |
| replace.random | — | 91.6 kHz | 122 kHz | 103 kHz | 103 kHz |
| replace.sameIndex | — | 86.5 kHz | 136 kHz | 117 kHz | 140 kHz |
| replace.tail | — | 128 kHz | 111 kHz | 120 kHz | 149 kHz |
| frame | 1.63 MHz | 1.5 MHz | 853 kHz | 968 kHz | 917 kHz |
| frame.head | 571 kHz | 800 kHz | 575 kHz | 671 kHz | 764 kHz |
| frame.middle | 3.91 MHz | 1.36 MHz | 1.21 MHz | 971 kHz | 958 kHz |
| frame.random | 3.31 MHz | 2.37 MHz | 1.28 MHz | 789 kHz | 523 kHz |
| frame.sameIndex | 2.71 MHz | 2.06 MHz | 856 kHz | 1.3 MHz | 1.37 MHz |
| frame.tail | 3.05 MHz | 2.48 MHz | 2.84 MHz | 2.1 MHz | 2.52 MHz |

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
| footage | 27.8 µs | 6.98 µs | 16.3 µs | 141 µs | 1.53 ms |
| attachments | 2.82 µs | 1.96 µs | 2.14 µs | 3.42 µs | 5.2 µs |
| sequence | 13.5 µs | 26.8 µs | 82.1 µs | 634 µs | 7.79 ms |

### Cold paths after compaction

| Method / measurement | 1 | 10 | 100 | 1000 | 10000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| project | 57.8 µs | 73.7 µs | 101 µs | 395 µs | 3.12 ms |
| footage | 4.68 µs | 4.62 µs | 10.1 µs | 112 µs | 1.45 ms |
| attachments | 1.82 µs | 1.24 µs | 1.34 µs | 2.74 µs | 4.6 µs |

### Retained state and snapshot

| Method / measurement | 1 | 10 | 100 | 1000 | 10000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Causal entries before | 1 | 22.4 | 242.6 | 2452.6 | 24604.2 |
| Causal entries after | 1 | 10 | 100 | 1000 | 10000 |
| Frames before | 1 | 12 | 101.8 | 1004.2 | 10045.4 |
| Frames after | 1 | 12 | 101.8 | 1004.2 | 10045.4 |
| Library memory before | 15.9 kB | 19 kB | 50.2 kB | 316 kB | 3.25 MB |
| Library memory after | 15.9 kB | 18.1 kB | 37.2 kB | 206 kB | 2.14 MB |
| Sequence Cues | 13 B | 43.2 B | 339 B | 3.57 kB | 38.8 kB |
| Sequence MessagePack | 52 B | 93.2 B | 531 B | 6.55 kB | 69 kB |
| Sequence MessagePack + gzip | 72 B | 114 B | 510 B | 4.75 kB | 50.3 kB |

### Gossip since the previous roundtrip

| Method / measurement | 1 | 10 | 100 | 1000 | 10000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Messages | 1 | 29 | 268.2 | 2704 | 27120.4 |
| Mean Cues / message | 5 B | 10.6 B | 11.9 B | 12.9 B | 13.5 B |
| Mean MessagePack / message | 45 B | 50.3 B | 51.8 B | 53.8 B | 54.4 B |
| Mean MessagePack + gzip / message | 65.8 B | 70.3 B | 71.8 B | 73.9 B | 74.5 B |

## Scale down

### Hot paths since the previous roundtrip

| Method / measurement | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: |
| apply | 116 kHz | 159 kHz | 170 kHz | 131 kHz |
| apply.insert | 162 kHz | 208 kHz | 230 kHz | 170 kHz |
| apply.remove | 139 kHz | 186 kHz | 199 kHz | 147 kHz |
| apply.replace | 82.2 kHz | 115 kHz | 122 kHz | 99.3 kHz |
| insert | 155 kHz | 212 kHz | 233 kHz | 159 kHz |
| insert.head | — | — | — | — |
| insert.middle | — | — | — | — |
| insert.random | 155 kHz | 212 kHz | 233 kHz | 159 kHz |
| insert.sameIndex | — | — | — | — |
| insert.tail | — | — | — | — |
| remove | 158 kHz | 165 kHz | 226 kHz | 172 kHz |
| remove.head | 157 kHz | 187 kHz | 205 kHz | 159 kHz |
| remove.middle | — | — | — | — |
| remove.random | 153 kHz | 193 kHz | 233 kHz | 179 kHz |
| remove.sameIndex | — | — | — | — |
| remove.tail | 165 kHz | 152 kHz | 245 kHz | 188 kHz |
| replace | 104 kHz | 139 kHz | 150 kHz | 119 kHz |
| replace.head | — | — | — | — |
| replace.middle | — | — | — | — |
| replace.random | 104 kHz | 139 kHz | 150 kHz | 119 kHz |
| replace.sameIndex | — | — | — | — |
| replace.tail | — | — | — | — |
| frame | 676 kHz | 1.02 MHz | 1.41 MHz | 1.61 MHz |
| frame.head | 653 kHz | 822 kHz | 832 kHz | 737 kHz |
| frame.middle | 628 kHz | 907 kHz | 1.21 MHz | 1.57 MHz |
| frame.random | 502 kHz | 946 kHz | 1.77 MHz | 2.6 MHz |
| frame.sameIndex | 631 kHz | 1.06 MHz | 1.95 MHz | 2.79 MHz |
| frame.tail | 1.47 MHz | 1.76 MHz | 2.59 MHz | 2.92 MHz |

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
| footage | 426 µs | 28.6 µs | 9.14 µs | 6.76 µs |
| attachments | 4.28 µs | 2.84 µs | 2.42 µs | 2.3 µs |
| sequence | 7.74 ms | 439 µs | 51.4 µs | 46 µs |

### Cold paths after compaction

| Method / measurement | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: |
| project | 516 µs | 115 µs | 93.4 µs | 78.4 µs |
| footage | 47.8 µs | 6.96 µs | 4 µs | 3.64 µs |
| attachments | 2.9 µs | 1.44 µs | 1.42 µs | 1.52 µs |

### Retained state and snapshot

| Method / measurement | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: |
| Causal entries before | 55216.6 | 5500 | 550 | 55.8 |
| Causal entries after | 1000 | 100 | 10 | 1 |
| Frames before | 1000 | 100 | 10 | 1 |
| Frames after | 1000 | 100 | 10 | 1 |
| Library memory before | 7.82 MB | 925 kB | 311 kB | 246 kB |
| Library memory after | 426 kB | 258 kB | 239 kB | 238 kB |
| Sequence Cues | 5.19 kB | 449 B | 56.2 B | 14.2 B |
| Sequence MessagePack | 8.23 kB | 790 B | 124 B | 55.2 B |
| Sequence MessagePack + gzip | 6.37 kB | 695 B | 147 B | 76.2 B |

### Gossip since the previous roundtrip

| Method / measurement | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: |
| Messages | 63304.8 | 6300 | 630 | 64 |
| Mean Cues / message | 14.1 B | 13.5 B | 12.6 B | 11.7 B |
| Mean MessagePack / message | 53.3 B | 52.6 B | 51.7 B | 50.9 B |
| Mean MessagePack + gzip / message | 73.9 B | 73.2 B | 72.2 B | 71.5 B |

Measured on Node.js 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. The constructor is timed only while replacing the previous instance with its compacted Sequence. Transport, benchmark verification, encoding and explicit JS process garbage collection are outside API timings. Memory covers one owner and its runtime, including array slots; referenced application payload contents are excluded, except text code units.
