# list lifecycle

28 December 2026, 16:20 UTC · Local run

Scale: causal entries retained after the sequence-project roundtrip, in both directions. The pre-compaction history is recorded separately.
Application validation, optional attachments and batchFor: disabled. Registered Actors exchange acknowledgements.
N/A: unsupported. —: no calls sampled. Times and rates are means of independent runs.

## Scale up

### Hot paths since the previous roundtrip

| Method / measurement | 1 | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| apply | — | 150 kHz | 201 kHz | 189 kHz | 193 kHz | 150 kHz |
| apply.insert | — | 189 kHz | 262 kHz | 249 kHz | 243 kHz | 184 kHz |
| apply.remove | — | 209 kHz | 250 kHz | 223 kHz | 223 kHz | 172 kHz |
| apply.replace | — | 114 kHz | 141 kHz | 136 kHz | 145 kHz | 115 kHz |
| insert | 111 kHz | 246 kHz | 275 kHz | 331 kHz | 360 kHz | 308 kHz |
| insert.head | 111 kHz | 182 kHz | 250 kHz | 301 kHz | 356 kHz | 312 kHz |
| insert.middle | — | 243 kHz | 341 kHz | 359 kHz | 373 kHz | 328 kHz |
| insert.random | — | 271 kHz | 294 kHz | 308 kHz | 279 kHz | 220 kHz |
| insert.sameIndex | — | 282 kHz | 305 kHz | 355 kHz | 407 kHz | 320 kHz |
| insert.tail | — | 384 kHz | 264 kHz | 383 kHz | 451 kHz | 437 kHz |
| remove | — | 185 kHz | 207 kHz | 189 kHz | 248 kHz | 228 kHz |
| remove.head | — | 185 kHz | 222 kHz | 204 kHz | 253 kHz | 258 kHz |
| remove.middle | — | — | 222 kHz | 207 kHz | 268 kHz | 246 kHz |
| remove.random | — | — | 225 kHz | 194 kHz | 217 kHz | 176 kHz |
| remove.sameIndex | — | — | 190 kHz | 193 kHz | 274 kHz | 256 kHz |
| remove.tail | — | — | 223 kHz | 161 kHz | 239 kHz | 231 kHz |
| replace | — | 132 kHz | 150 kHz | 159 kHz | 200 kHz | 171 kHz |
| replace.head | — | 96.8 kHz | 144 kHz | 127 kHz | 191 kHz | 154 kHz |
| replace.middle | — | 133 kHz | 167 kHz | 157 kHz | 198 kHz | 167 kHz |
| replace.random | — | 151 kHz | 152 kHz | 159 kHz | 173 kHz | 142 kHz |
| replace.sameIndex | — | 144 kHz | 158 kHz | 184 kHz | 226 kHz | 204 kHz |
| replace.tail | — | 177 kHz | 180 kHz | 195 kHz | 235 kHz | 209 kHz |
| frame | 1.82 MHz | 1.4 MHz | 1.55 MHz | 1.22 MHz | 1.39 MHz | 1.09 MHz |
| frame.head | 587 kHz | 591 kHz | 770 kHz | 744 kHz | 1.28 MHz | 1.3 MHz |
| frame.middle | 4.08 MHz | 1.53 MHz | 1.62 MHz | 1.38 MHz | 1.58 MHz | 1.29 MHz |
| frame.random | 4.11 MHz | 2.49 MHz | 1.84 MHz | 1.01 MHz | 687 kHz | 441 kHz |
| frame.sameIndex | 4.47 MHz | 2.66 MHz | 2.33 MHz | 1.77 MHz | 2.16 MHz | 1.76 MHz |
| frame.tail | 4.53 MHz | 2.9 MHz | 3.24 MHz | 2.8 MHz | 4.2 MHz | 5.09 MHz |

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
| footage | 19.1 µs | 4.8 µs | 11.9 µs | 124 µs | 1.28 ms | 14 ms |
| attachments | 1.98 µs | 1.36 µs | 1.52 µs | 2.74 µs | 3.8 µs | 6.34 µs |
| sequence | 14.5 µs | 17.3 µs | 52.6 µs | 401 µs | 5.31 ms | 88.7 ms |

### Cold paths after compaction

| Method / measurement | 1 | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| project | 46.2 µs | 50.8 µs | 81.1 µs | 284 µs | 1.88 ms | 23.9 ms |
| footage | 3.68 µs | 2.84 µs | 6.92 µs | 46.9 µs | 297 µs | 3.34 ms |
| attachments | 1.3 µs | 820 ns | 960 ns | 1.26 µs | 3.06 µs | 4.9 µs |

### Retained state and snapshot

| Method / measurement | 1 | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| Causal entries before | 1 | 22.4 | 242.6 | 2452.6 | 24604.2 | 246078.6 |
| Causal entries after | 1 | 10 | 100 | 1000 | 10000 | 100000 |
| Frames before | 1 | 12 | 101.8 | 1004.2 | 10045.4 | 100459.8 |
| Frames after | 1 | 12 | 101.8 | 1004.2 | 10045.4 | 100459.8 |
| Library memory before | 15.9 kB | 19 kB | 50.2 kB | 316 kB | 3.25 MB | 31.2 MB |
| Library memory after | 15.9 kB | 18.1 kB | 37.2 kB | 206 kB | 2.14 MB | 22 MB |
| Sequence Cues | 13 B | 43.2 B | 339 B | 3.57 kB | 38.8 kB | 428 kB |
| Sequence MessagePack | 52 B | 93.2 B | 531 B | 6.55 kB | 69 kB | 890 kB |
| Sequence MessagePack + gzip | 72 B | 114 B | 509 B | 4.75 kB | 50.3 kB | 565 kB |

### Gossip since the previous roundtrip

| Method / measurement | 1 | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| Messages | 1 | 29 | 268.2 | 2704 | 27120.4 | 271240.4 |
| Mean Cues / message | 5 B | 10.6 B | 11.9 B | 12.9 B | 13.5 B | 14.7 B |
| Mean MessagePack / message | 45 B | 50.3 B | 51.8 B | 53.8 B | 54.4 B | 56.5 B |
| Mean MessagePack + gzip / message | 65.4 B | 70.5 B | 71.8 B | 73.9 B | 74.5 B | 76.7 B |

## Scale down

### Hot paths since the previous roundtrip

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| apply | 140 kHz | 196 kHz | 255 kHz | 286 kHz | 298 kHz |
| apply.insert | 174 kHz | 250 kHz | 338 kHz | 399 kHz | 415 kHz |
| apply.remove | 160 kHz | 224 kHz | 294 kHz | 330 kHz | 329 kHz |
| apply.replace | 107 kHz | 146 kHz | 185 kHz | 204 kHz | 217 kHz |
| insert | 175 kHz | 262 kHz | 359 kHz | 438 kHz | 415 kHz |
| insert.head | — | — | — | — | — |
| insert.middle | — | — | — | — | — |
| insert.random | 175 kHz | 262 kHz | 359 kHz | 438 kHz | 415 kHz |
| insert.sameIndex | — | — | — | — | — |
| insert.tail | — | — | — | — | — |
| remove | 196 kHz | 271 kHz | 345 kHz | 426 kHz | 333 kHz |
| remove.head | 203 kHz | 273 kHz | 317 kHz | 406 kHz | 366 kHz |
| remove.middle | — | — | — | — | — |
| remove.random | 174 kHz | 252 kHz | 349 kHz | 447 kHz | 445 kHz |
| remove.sameIndex | — | — | — | — | — |
| remove.tail | 215 kHz | 290 kHz | 376 kHz | 427 kHz | 330 kHz |
| replace | 126 kHz | 176 kHz | 242 kHz | 276 kHz | 280 kHz |
| replace.head | — | — | — | — | — |
| replace.middle | — | — | — | — | — |
| replace.random | 126 kHz | 176 kHz | 242 kHz | 276 kHz | 280 kHz |
| replace.sameIndex | — | — | — | — | — |
| replace.tail | — | — | — | — | — |
| frame | 716 kHz | 1.13 MHz | 1.78 MHz | 3.07 MHz | 4.42 MHz |
| frame.head | 1.01 MHz | 1.43 MHz | 1.75 MHz | 2.36 MHz | 2.57 MHz |
| frame.middle | 674 kHz | 1.07 MHz | 1.59 MHz | 2.54 MHz | 3.82 MHz |
| frame.random | 427 kHz | 738 kHz | 1.55 MHz | 3.16 MHz | 5.83 MHz |
| frame.sameIndex | 643 kHz | 1.02 MHz | 1.72 MHz | 3.53 MHz | 6.27 MHz |
| frame.tail | 1.71 MHz | 2.27 MHz | 2.73 MHz | 4.89 MHz | 7.18 MHz |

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
| footage | 4.69 ms | 261 µs | 18.7 µs | 10.6 µs | 2.84 µs |
| attachments | 4.84 µs | 2.5 µs | 2.16 µs | 2.06 µs | 1.14 µs |
| sequence | 128 ms | 4.76 ms | 263 µs | 32.9 µs | 8.82 µs |

### Cold paths after compaction

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| project | 3.29 ms | 249 µs | 82 µs | 65.6 µs | 30 µs |
| footage | 395 µs | 22.2 µs | 4.12 µs | 2.5 µs | 1.72 µs |
| attachments | 3.44 µs | 1.3 µs | 800 ns | 860 ns | 760 ns |

### Retained state and snapshot

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Causal entries before | 552290.2 | 55000 | 5500 | 550 | 52.6 |
| Causal entries after | 10000 | 1000 | 100 | 10 | 1 |
| Frames before | 10000 | 1000 | 100 | 10 | 1 |
| Frames after | 10000 | 1000 | 100 | 10 | 1 |
| Library memory before | 74.4 MB | 9.52 MB | 2.69 MB | 2.08 MB | 2.01 MB |
| Library memory after | 3.84 MB | 2.19 MB | 2.02 MB | 2.01 MB | 2 MB |
| Sequence Cues | 55.2 kB | 5.18 kB | 447 B | 52.8 B | 14 B |
| Sequence MessagePack | 105 kB | 10.2 kB | 988 B | 141 B | 57 B |
| Sequence MessagePack + gzip | 69.5 kB | 6.63 kB | 701 B | 143 B | 78 B |

### Gossip since the previous roundtrip

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Messages | 633207.6 | 63000 | 6300 | 630 | 60 |
| Mean Cues / message | 15.1 B | 14.2 B | 13.4 B | 12.6 B | 11.7 B |
| Mean MessagePack / message | 54.8 B | 54 B | 53.2 B | 52.3 B | 51.4 B |
| Mean MessagePack + gzip / message | 75.6 B | 74.5 B | 73.7 B | 72.8 B | 71.8 B |

Measured on Node.js 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. The constructor is timed only while replacing the previous instance with its compacted Sequence. Transport, benchmark verification, encoding and explicit JS process garbage collection are outside API timings. Memory covers one owner and its runtime, including array slots; referenced application payload contents are excluded, except text code units.
