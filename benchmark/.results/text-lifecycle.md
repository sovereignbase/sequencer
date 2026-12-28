# text lifecycle

28 December 2026, 16:32 UTC · Local run

Scale: causal entries retained after the sequence-project roundtrip, in both directions. The pre-compaction history is recorded separately.
Application validation, optional attachments and batchFor: disabled. Registered Actors exchange acknowledgements.
N/A: unsupported. —: no calls sampled. Times and rates are means of independent runs.

## Scale up

### Hot paths since the previous roundtrip

| Method / measurement | 1 | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| apply | — | 156 kHz | 142 kHz | 127 kHz | 147 kHz | 126 kHz |
| apply.insert | — | 182 kHz | 177 kHz | 169 kHz | 185 kHz | 156 kHz |
| apply.remove | — | 195 kHz | 189 kHz | 149 kHz | 170 kHz | 146 kHz |
| apply.replace | — | 119 kHz | 111 kHz | 91.4 kHz | 110 kHz | 96.1 kHz |
| insert | 112 kHz | 228 kHz | 215 kHz | 220 kHz | 261 kHz | 241 kHz |
| insert.head | 112 kHz | 176 kHz | 189 kHz | 209 kHz | 266 kHz | 246 kHz |
| insert.middle | — | 255 kHz | 234 kHz | 224 kHz | 269 kHz | 245 kHz |
| insert.random | — | 265 kHz | 243 kHz | 203 kHz | 216 kHz | 182 kHz |
| insert.sameIndex | — | 265 kHz | 230 kHz | 233 kHz | 280 kHz | 255 kHz |
| insert.tail | — | 290 kHz | 229 kHz | 269 kHz | 318 kHz | 315 kHz |
| remove | — | 167 kHz | 149 kHz | 132 kHz | 193 kHz | 199 kHz |
| remove.head | — | 167 kHz | 184 kHz | 129 kHz | 197 kHz | 219 kHz |
| remove.middle | — | — | 182 kHz | 147 kHz | 206 kHz | 211 kHz |
| remove.random | — | — | 197 kHz | 137 kHz | 167 kHz | 162 kHz |
| remove.sameIndex | — | — | 127 kHz | 138 kHz | 210 kHz | 219 kHz |
| remove.tail | — | — | 183 kHz | 123 kHz | 194 kHz | 201 kHz |
| replace | — | 111 kHz | 119 kHz | 115 kHz | 145 kHz | 140 kHz |
| replace.head | — | 77.2 kHz | 81.6 kHz | 98.5 kHz | 138 kHz | 117 kHz |
| replace.middle | — | 126 kHz | 128 kHz | 110 kHz | 137 kHz | 143 kHz |
| replace.random | — | 123 kHz | 135 kHz | 115 kHz | 123 kHz | 120 kHz |
| replace.sameIndex | — | 122 kHz | 145 kHz | 122 kHz | 178 kHz | 164 kHz |
| replace.tail | — | 149 kHz | 147 kHz | 139 kHz | 181 kHz | 177 kHz |
| frame | 1.55 MHz | 1.48 MHz | 1.16 MHz | 873 kHz | 1.09 MHz | 972 kHz |
| frame.head | 495 kHz | 633 kHz | 512 kHz | 435 kHz | 844 kHz | 901 kHz |
| frame.middle | 3.35 MHz | 1.62 MHz | 1.28 MHz | 1.02 MHz | 1.24 MHz | 1.15 MHz |
| frame.random | 3.65 MHz | 2.33 MHz | 1.73 MHz | 850 kHz | 605 kHz | 434 kHz |
| frame.sameIndex | 3.72 MHz | 2.88 MHz | 2.12 MHz | 1.4 MHz | 1.61 MHz | 1.59 MHz |
| frame.tail | 3.33 MHz | 3.33 MHz | 2.71 MHz | 2.2 MHz | 3.57 MHz | 4.75 MHz |

### Mean measured calls per run

| Method / measurement | 1 | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| apply | 0 | 3 | 29.4 | 300.6 | 3,013.2 | 30,137.4 |
| insert | 1 | 12 | 99.6 | 1,002.6 | 10,045.6 | 100,460.2 |
| remove | 0 | 1 | 9.8 | 100.2 | 1,004.4 | 10,045.8 |
| replace | 0 | 5 | 50 | 500 | 5,022 | 50,229.8 |
| frame | 5 | 10 | 54 | 506 | 5,027 | 50,234 |

### Cold paths before compaction

| Method / measurement | 1 | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| footage | 3.84 µs | 7.22 µs | 15 µs | 614 µs | 1.3 ms | 10.9 ms |
| attachments | 1.5 µs | 2.14 µs | 2.04 µs | 4.48 µs | 4.28 µs | 8.44 µs |
| sequence | 9.56 µs | 25.7 µs | 59.1 µs | 2.68 ms | 5.59 ms | 72.5 ms |

### Cold paths after compaction

| Method / measurement | 1 | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| project | 41 µs | 53.1 µs | 113 µs | 393 µs | 2.22 ms | 30.6 ms |
| footage | 2.44 µs | 3.14 µs | 12.2 µs | 71.1 µs | 504 µs | 6.91 ms |
| attachments | 960 ns | 880 ns | 1.64 µs | 2.42 µs | 3.06 µs | 11 µs |

### Retained state and snapshot

| Method / measurement | 1 | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| Causal entries before | 1 | 22.4 | 242.6 | 2452.6 | 24604.2 | 246078.6 |
| Causal entries after | 1 | 10 | 100 | 1000 | 10000 | 100000 |
| Frames before | 1 | 12 | 101.8 | 1004.2 | 10045.4 | 100459.8 |
| Frames after | 1 | 12 | 101.8 | 1004.2 | 10045.4 | 100459.8 |
| Library memory before | 15.8 kB | 18.9 kB | 49.2 kB | 306 kB | 3.15 MB | 30.2 MB |
| Library memory after | 15.9 kB | 18 kB | 36.6 kB | 200 kB | 2.08 MB | 21.4 MB |
| Sequence Cues | 13 B | 43.2 B | 339 B | 3.57 kB | 38.8 kB | 428 kB |
| Sequence MessagePack | 52 B | 93.2 B | 481 B | 4.62 kB | 48.9 kB | 529 kB |
| Sequence MessagePack + gzip | 72 B | 114 B | 459 B | 3.5 kB | 33.7 kB | 338 kB |

### Gossip since the previous roundtrip

| Method / measurement | 1 | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| Messages | 1 | 29 | 268.2 | 2704 | 27120.4 | 271240.4 |
| Mean Cues / message | 5 B | 10.6 B | 11.9 B | 12.9 B | 13.5 B | 14.7 B |
| Mean MessagePack / message | 45 B | 50.3 B | 51.5 B | 52.5 B | 53.2 B | 54.3 B |
| Mean MessagePack + gzip / message | 65.4 B | 70.2 B | 71.5 B | 72.6 B | 73.2 B | 74.6 B |

## Scale down

### Hot paths since the previous roundtrip

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| apply | 113 kHz | 154 kHz | 204 kHz | 202 kHz | 173 kHz |
| apply.insert | 141 kHz | 200 kHz | 277 kHz | 276 kHz | 239 kHz |
| apply.remove | 129 kHz | 175 kHz | 232 kHz | 224 kHz | 188 kHz |
| apply.replace | 85.9 kHz | 114 kHz | 147 kHz | 149 kHz | 130 kHz |
| insert | 139 kHz | 199 kHz | 273 kHz | 266 kHz | 235 kHz |
| insert.head | — | — | — | — | — |
| insert.middle | — | — | — | — | — |
| insert.random | 139 kHz | 199 kHz | 273 kHz | 266 kHz | 235 kHz |
| insert.sameIndex | — | — | — | — | — |
| insert.tail | — | — | — | — | — |
| remove | 159 kHz | 217 kHz | 280 kHz | 274 kHz | 226 kHz |
| remove.head | 160 kHz | 213 kHz | 258 kHz | 252 kHz | 203 kHz |
| remove.middle | — | — | — | — | — |
| remove.random | 144 kHz | 202 kHz | 281 kHz | 286 kHz | 262 kHz |
| remove.sameIndex | — | — | — | — | — |
| remove.tail | 177 kHz | 239 kHz | 305 kHz | 291 kHz | 225 kHz |
| replace | 102 kHz | 139 kHz | 185 kHz | 172 kHz | 155 kHz |
| replace.head | — | — | — | — | — |
| replace.middle | — | — | — | — | — |
| replace.random | 102 kHz | 139 kHz | 185 kHz | 172 kHz | 155 kHz |
| replace.sameIndex | — | — | — | — | — |
| replace.tail | — | — | — | — | — |
| frame | 629 kHz | 976 kHz | 1.62 MHz | 2.07 MHz | 2.54 MHz |
| frame.head | 790 kHz | 1.09 MHz | 1.38 MHz | 1.29 MHz | 1.33 MHz |
| frame.middle | 538 kHz | 899 kHz | 1.37 MHz | 1.75 MHz | 2.09 MHz |
| frame.random | 389 kHz | 630 kHz | 1.43 MHz | 2.6 MHz | 4.15 MHz |
| frame.sameIndex | 573 kHz | 921 kHz | 1.68 MHz | 2.61 MHz | 4.34 MHz |
| frame.tail | 2.03 MHz | 2.5 MHz | 3.19 MHz | 4 MHz | 5.39 MHz |

### Mean measured calls per run

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| apply | 135,686.4 | 13,500 | 1,350 | 135 | 12.6 |
| insert | 45,228.8 | 4,500 | 450 | 45 | 4.2 |
| remove | 135,688.6 | 13,500 | 1,350 | 135 | 13.2 |
| replace | 45,228.8 | 4,500 | 450 | 45 | 4.2 |
| frame | 226,149 | 22,505 | 2,255 | 230 | 26 |

### Cold paths before compaction

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| footage | 4.78 ms | 262 µs | 21.2 µs | 10.5 µs | 4.62 µs |
| attachments | 4.46 µs | 2.32 µs | 2.82 µs | 2.58 µs | 1.9 µs |
| sequence | 145 ms | 4.31 ms | 391 µs | 45.3 µs | 9.6 µs |

### Cold paths after compaction

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| project | 3.88 ms | 276 µs | 122 µs | 133 µs | 49.1 µs |
| footage | 627 µs | 41.8 µs | 16.4 µs | 5.46 µs | 2.24 µs |
| attachments | 4.52 µs | 1.56 µs | 1.32 µs | 1.42 µs | 1 µs |

### Retained state and snapshot

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Causal entries before | 552290.2 | 55000 | 5500 | 550 | 52.6 |
| Causal entries after | 10000 | 1000 | 100 | 10 | 1 |
| Frames before | 10000 | 1000 | 100 | 10 | 1 |
| Frames after | 10000 | 1000 | 100 | 10 | 1 |
| Library memory before | 73.7 MB | 9.46 MB | 2.69 MB | 2.08 MB | 2.01 MB |
| Library memory after | 3.78 MB | 2.19 MB | 2.02 MB | 2.01 MB | 2 MB |
| Sequence Cues | 55.2 kB | 5.18 kB | 447 B | 52.8 B | 14 B |
| Sequence MessagePack | 65.2 kB | 6.23 kB | 587 B | 101 B | 53 B |
| Sequence MessagePack + gzip | 48.3 kB | 4.81 kB | 545 B | 123 B | 73.2 B |

### Gossip since the previous roundtrip

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Messages | 633207.6 | 63000 | 6300 | 630 | 60 |
| Mean Cues / message | 15.1 B | 14.2 B | 13.4 B | 12.6 B | 11.7 B |
| Mean MessagePack / message | 53.7 B | 52.8 B | 52 B | 51.2 B | 50.2 B |
| Mean MessagePack + gzip / message | 74.5 B | 73.5 B | 72.5 B | 71.6 B | 70.6 B |

Measured on Node.js 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. The constructor is timed only while replacing the previous instance with its compacted Sequence. Transport, benchmark verification, encoding and explicit JS process garbage collection are outside API timings. Memory covers one owner and its runtime, including array slots; referenced application payload contents are excluded, except text code units.
