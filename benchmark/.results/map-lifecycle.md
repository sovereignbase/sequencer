# map lifecycle

28 December 2026, 15:33 UTC · Local run

Scale: causal entries retained after the sequence-project roundtrip, in both directions. The pre-compaction history is recorded separately.
Application validation, optional attachments and batchFor: disabled. Registered Actors exchange acknowledgements.
N/A: unsupported. —: no calls sampled. Times and rates are means of independent runs.

## Scale up

### Hot paths since the previous roundtrip

| Method / measurement | 1 | 10 | 100 | 1000 | 10000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| apply | — | — | 106 kHz | 104 kHz | 127 kHz |
| apply.insert | — | — | 124 kHz | 115 kHz | 154 kHz |
| apply.remove | — | — | 136 kHz | 136 kHz | 144 kHz |
| apply.replace | — | — | 82 kHz | 82 kHz | 101 kHz |
| insert | 40.3 kHz | 134 kHz | 136 kHz | 164 kHz | 179 kHz |
| insert.head | N/A | N/A | N/A | N/A | N/A |
| insert.middle | N/A | N/A | N/A | N/A | N/A |
| insert.random | N/A | N/A | N/A | N/A | N/A |
| insert.sameIndex | N/A | N/A | N/A | N/A | N/A |
| insert.tail | N/A | N/A | N/A | N/A | N/A |
| remove | — | — | 119 kHz | 126 kHz | 146 kHz |
| remove.head | N/A | N/A | N/A | N/A | N/A |
| remove.middle | N/A | N/A | N/A | N/A | N/A |
| remove.random | N/A | N/A | N/A | N/A | N/A |
| remove.sameIndex | N/A | N/A | N/A | N/A | N/A |
| remove.tail | N/A | N/A | N/A | N/A | N/A |
| replace | — | — | 115 kHz | 119 kHz | 153 kHz |
| replace.head | N/A | N/A | N/A | N/A | N/A |
| replace.middle | N/A | N/A | N/A | N/A | N/A |
| replace.random | N/A | N/A | N/A | N/A | N/A |
| replace.sameIndex | N/A | N/A | N/A | N/A | N/A |
| replace.tail | N/A | N/A | N/A | N/A | N/A |
| frame | 359 kHz | 396 kHz | 1.07 MHz | 925 kHz | 896 kHz |
| frame.head | N/A | N/A | N/A | N/A | N/A |
| frame.middle | N/A | N/A | N/A | N/A | N/A |
| frame.random | N/A | N/A | N/A | N/A | N/A |
| frame.sameIndex | N/A | N/A | N/A | N/A | N/A |
| frame.tail | N/A | N/A | N/A | N/A | N/A |

### Mean measured calls per run

| Method / measurement | 1 | 10 | 100 | 1000 | 10000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| apply | 0 | 0 | 30 | 300 | 3,000 |
| insert | 1 | 9 | 100 | 1,000 | 10,000 |
| remove | 0 | 0 | 10 | 100 | 1,000 |
| replace | 0 | 0 | 50 | 500 | 5,000 |
| frame | 1 | 1 | 51 | 501 | 5,001 |

### Cold paths before compaction

| Method / measurement | 1 | 10 | 100 | 1000 | 10000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| footage | 5.24 µs | 6.24 µs | 20.4 µs | 127 µs | 1.3 ms |
| attachments | 2.76 µs | 3.78 µs | 12.4 µs | 103 µs | 1.04 ms |
| sequence | 11.4 µs | 15.7 µs | 64.4 µs | 405 µs | 3.45 ms |

### Cold paths after compaction

| Method / measurement | 1 | 10 | 100 | 1000 | 10000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| project | 69.1 µs | 125 µs | 153 µs | 601 µs | 4.51 ms |
| footage | 3.36 µs | 4.88 µs | 14.9 µs | 108 µs | 460 µs |
| attachments | 5.68 µs | 6.4 µs | 11.7 µs | 92.4 µs | 763 µs |

### Retained state and snapshot

| Method / measurement | 1 | 10 | 100 | 1000 | 10000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Causal entries before | 1 | 10 | 260 | 2600 | 26000 |
| Causal entries after | 1 | 10 | 100 | 1000 | 10000 |
| Frames before | 1 | 10 | 100 | 1000 | 10000 |
| Frames after | 1 | 10 | 100 | 1000 | 10000 |
| Library memory before | 22.4 kB | 23.5 kB | 47.3 kB | 261 kB | 2.67 MB |
| Library memory after | 22.4 kB | 23.5 kB | 34.6 kB | 146 kB | 1.61 MB |
| Sequence Cues | 14 B | 45 B | 378 B | 4.59 kB | 47.6 kB |
| Sequence MessagePack | 55 B | 104 B | 678 B | 10.4 kB | 108 kB |
| Sequence MessagePack + gzip | 76 B | 118 B | 616 B | 7.2 kB | 75.3 kB |

### Gossip since the previous roundtrip

| Method / measurement | 1 | 10 | 100 | 1000 | 10000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Messages | 1 | 9 | 270 | 2700 | 27000 |
| Mean Cues / message | 6 B | 6.89 B | 12.7 B | 13.9 B | 14.6 B |
| Mean MessagePack / message | 48 B | 48.9 B | 54 B | 57.6 B | 58.7 B |
| Mean MessagePack + gzip / message | 68.8 B | 69.7 B | 74.5 B | 78.5 B | 79.8 B |

## Scale down

### Hot paths since the previous roundtrip

| Method / measurement | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: |
| apply | 155 kHz | 154 kHz | 185 kHz | 171 kHz |
| apply.insert | 183 kHz | 179 kHz | 198 kHz | 190 kHz |
| apply.remove | 180 kHz | 182 kHz | 217 kHz | 203 kHz |
| apply.replace | 120 kHz | 120 kHz | 152 kHz | 156 kHz |
| insert | 182 kHz | 188 kHz | 235 kHz | 200 kHz |
| insert.head | N/A | N/A | N/A | N/A |
| insert.middle | N/A | N/A | N/A | N/A |
| insert.random | N/A | N/A | N/A | N/A |
| insert.sameIndex | N/A | N/A | N/A | N/A |
| insert.tail | N/A | N/A | N/A | N/A |
| remove | 196 kHz | 165 kHz | 273 kHz | 259 kHz |
| remove.head | N/A | N/A | N/A | N/A |
| remove.middle | N/A | N/A | N/A | N/A |
| remove.random | N/A | N/A | N/A | N/A |
| remove.sameIndex | N/A | N/A | N/A | N/A |
| remove.tail | N/A | N/A | N/A | N/A |
| replace | 154 kHz | 174 kHz | 210 kHz | 189 kHz |
| replace.head | N/A | N/A | N/A | N/A |
| replace.middle | N/A | N/A | N/A | N/A |
| replace.random | N/A | N/A | N/A | N/A |
| replace.sameIndex | N/A | N/A | N/A | N/A |
| replace.tail | N/A | N/A | N/A | N/A |
| frame | 976 kHz | 1.33 MHz | 2.46 MHz | 2.88 MHz |
| frame.head | N/A | N/A | N/A | N/A |
| frame.middle | N/A | N/A | N/A | N/A |
| frame.random | N/A | N/A | N/A | N/A |
| frame.sameIndex | N/A | N/A | N/A | N/A |
| frame.tail | N/A | N/A | N/A | N/A |

### Mean measured calls per run

| Method / measurement | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: |
| apply | 13,497 | 1,350 | 135 | 12 |
| insert | 4,499 | 450 | 45 | 4 |
| remove | 13,499 | 1,350 | 135 | 13 |
| replace | 4,499 | 450 | 45 | 4 |
| frame | 22,496 | 2,251 | 226 | 21 |

### Cold paths before compaction

| Method / measurement | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: |
| footage | 214 µs | 19.8 µs | 5.48 µs | 3.66 µs |
| attachments | 262 µs | 17.9 µs | 4.3 µs | 2.96 µs |
| sequence | 6.66 ms | 562 µs | 63 µs | 20.9 µs |

### Cold paths after compaction

| Method / measurement | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: |
| project | 621 µs | 241 µs | 82.8 µs | 59.5 µs |
| footage | 46.3 µs | 9.76 µs | 3.76 µs | 2.52 µs |
| attachments | 79.3 µs | 11.3 µs | 3.54 µs | 2.22 µs |

### Retained state and snapshot

| Method / measurement | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: |
| Causal entries before | 54992 | 5500 | 550 | 51 |
| Causal entries after | 1000 | 100 | 10 | 1 |
| Frames before | 1000 | 100 | 10 | 1 |
| Frames after | 1000 | 100 | 10 | 1 |
| Library memory before | 6.27 MB | 833 kB | 366 kB | 320 kB |
| Library memory after | 434 kB | 325 kB | 314 kB | 314 kB |
| Sequence Cues | 6.37 kB | 512 B | 64.2 B | 17 B |
| Sequence MessagePack | 12.4 kB | 1.16 kB | 163 B | 62 B |
| Sequence MessagePack + gzip | 8.78 kB | 954 B | 186 B | 84.6 B |

### Gossip since the previous roundtrip

| Method / measurement | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: |
| Messages | 62990 | 6300 | 630 | 58 |
| Mean Cues / message | 13.6 B | 12.9 B | 12.2 B | 11.2 B |
| Mean MessagePack / message | 55.3 B | 54.6 B | 53.9 B | 52.8 B |
| Mean MessagePack + gzip / message | 76.6 B | 75.8 B | 74.8 B | 73.6 B |

Measured on Node.js 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. The constructor is timed only while replacing the previous instance with its compacted Sequence. Transport, benchmark verification, encoding and explicit JS process garbage collection are outside API timings. Memory covers one owner and its runtime, including array slots; referenced application payload contents are excluded, except text code units.
