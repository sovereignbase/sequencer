# text lifecycle

29 December 2026, 00:36 UTC · Local run

Scale: causal entries retained after the sequence-project roundtrip, in both directions. The pre-compaction history is recorded separately.
Application validation, optional attachments and batchFor: disabled. Registered Actors exchange acknowledgements.
Times and rates are means of independent runs.

## Scale up

### Hot paths since the previous roundtrip

| Method / measurement | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| apply.average | 146 kHz | 92.8 kHz | 85.2 kHz | 86.9 kHz | 665 Hz |
| apply.concurrent | 161 kHz | 93.4 kHz | 76.3 kHz | 91.9 kHz | 334 Hz |
| apply.insert | 170 kHz | 163 kHz | 166 kHz | 164 kHz | 130 kHz |
| apply.insert.concurrent | 217 kHz | 110 kHz | 78.3 kHz | 134 kHz | 218 Hz |
| apply.remove | 190 kHz | 97.9 kHz | 137 kHz | 164 kHz | 120 kHz |
| apply.remove.concurrent | 180 kHz | 126 kHz | 157 kHz | 186 kHz | 120 kHz |
| apply.replace | 95 kHz | 75.5 kHz | 81.6 kHz | 102 kHz | 74 kHz |
| apply.replace.concurrent | 125 kHz | 72.6 kHz | 59.6 kHz | 63.2 kHz | 228 Hz |
| insert | 165 kHz | 136 kHz | 196 kHz | 227 kHz | 162 kHz |
| insert.head | 108 kHz | 137 kHz | 192 kHz | 231 kHz | 168 kHz |
| insert.middle | 188 kHz | 134 kHz | 178 kHz | 233 kHz | 152 kHz |
| insert.random | 227 kHz | 126 kHz | 176 kHz | 191 kHz | 133 kHz |
| insert.sameIndex | 218 kHz | 151 kHz | 217 kHz | 243 kHz | 166 kHz |
| insert.tail | 233 kHz | 155 kHz | 237 kHz | 290 kHz | 206 kHz |
| remove | 128 kHz | 97.6 kHz | 121 kHz | 180 kHz | 129 kHz |
| remove.head | 139 kHz | 115 kHz | 115 kHz | 177 kHz | 109 kHz |
| remove.middle | 129 kHz | 87.9 kHz | 167 kHz | 183 kHz | 162 kHz |
| remove.random | 143 kHz | 90.1 kHz | 143 kHz | 158 kHz | 123 kHz |
| remove.sameIndex | 163 kHz | 103 kHz | 132 kHz | 234 kHz | 161 kHz |
| remove.tail | 182 kHz | 141 kHz | 150 kHz | 180 kHz | 135 kHz |
| replace | 76.3 kHz | 73.1 kHz | 102 kHz | 129 kHz | 81.1 kHz |
| replace.head | 69 kHz | 73.2 kHz | 93.3 kHz | 122 kHz | 62.6 kHz |
| replace.middle | 93.3 kHz | 73 kHz | 104 kHz | 126 kHz | 90.8 kHz |
| replace.random | 87.4 kHz | 63.9 kHz | 107 kHz | 116 kHz | 80.9 kHz |
| replace.sameIndex | 116 kHz | 89.5 kHz | 119 kHz | 145 kHz | 100 kHz |
| replace.tail | 107 kHz | 94.4 kHz | 110 kHz | 161 kHz | 116 kHz |
| frame | 658 kHz | 455 kHz | 412 kHz | 685 kHz | 522 kHz |
| frame.head | 361 kHz | 422 kHz | 379 kHz | 712 kHz | 530 kHz |
| frame.middle | 718 kHz | 481 kHz | 444 kHz | 1.01 MHz | 763 kHz |
| frame.random | 794 kHz | 352 kHz | 309 kHz | 348 kHz | 246 kHz |
| frame.sameIndex | 982 kHz | 535 kHz | 480 kHz | 1.03 MHz | 762 kHz |
| frame.tail | 1.03 MHz | 576 kHz | 576 kHz | 1.03 MHz | 1.08 MHz |

### Mean measured calls per run

| Method / measurement | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| apply.average | 6 | 49.2 | 484.8 | 4,903.2 | 48,394.8 |
| insert | 16 | 131.2 | 1,293 | 13,075.2 | 129,052.8 |
| remove | 8 | 51.2 | 488 | 4,910.6 | 48,399.2 |
| replace | 6 | 49.2 | 484.8 | 4,903.2 | 48,394.8 |
| frame | 10 | 46 | 409 | 4,091 | 40,334 |

### Cold paths before compaction

| Method / measurement | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| footage | 6.98 µs | 25.3 µs | 323 µs | 1.16 ms | 20.7 ms |
| attachments | 1.86 µs | 2.58 µs | 6.92 µs | 4.84 µs | 9.16 µs |
| sequence | 20.3 µs | 84.6 µs | 1.98 ms | 7.22 ms | 92.5 ms |

### Cold paths after compaction

| Method / measurement | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| project | 74.7 µs | 142 µs | 499 µs | 3.39 ms | 30.7 ms |
| merge | 24.4 µs | 120 µs | 1.1 ms | 6.47 ms | 74.2 ms |
| footage | 3.72 µs | 13.8 µs | 131 µs | 737 µs | 10.1 ms |
| attachments | 1.2 µs | 1.68 µs | 3.14 µs | 5.44 µs | 8.36 µs |

### Retained state and snapshot

| Method / measurement | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Causal entries before | 41.6 | 331 | 3254.6 | 32877.8 | 324570.2 |
| Causal entries after | 10 | 100 | 1000 | 10000 | 100000 |
| Frames before | 11 | 107.4 | 1074 | 10873 | 107658.2 |
| Frames after | 11 | 107.4 | 1074 | 10873 | 107658.2 |
| Library memory before | 22.2 kB | 75.5 kB | 578 kB | 5.39 MB | 52.6 MB |
| Library memory after | 18.5 kB | 37 kB | 206 kB | 2.1 MB | 21.4 MB |
| Sequence Cues | 44.2 B | 348 B | 3.69 kB | 39.6 kB | 478 kB |
| Sequence MessagePack | 93.2 B | 496 B | 4.8 kB | 50.5 kB | 586 kB |
| Sequence MessagePack + gzip | 114 B | 467 B | 3.64 kB | 35.1 kB | 371 kB |

### Gossip since the previous roundtrip

| Method / measurement | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Messages | 54 | 414 | 4046.6 | 40874.8 | 403298.8 |
| Mean Cues / message | 10.8 B | 11.8 B | 12.7 B | 13.3 B | 14.5 B |
| Mean MessagePack / message | 49.9 B | 50.9 B | 51.9 B | 52.5 B | 53.7 B |
| Mean MessagePack + gzip / message | 69.9 B | 71.1 B | 72.1 B | 73.1 B | 74.2 B |

## Scale down

### Hot paths since the previous roundtrip

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| apply.average | 51.6 kHz | 55.7 kHz | 70.9 kHz | 236 kHz | 246 kHz |
| apply.concurrent | 51.7 kHz | 59.5 kHz | 49.3 kHz | 250 kHz | 270 kHz |
| apply.insert | 91.2 kHz | 145 kHz | 233 kHz | 271 kHz | 289 kHz |
| apply.insert.concurrent | 95.1 kHz | 88.2 kHz | 44.6 kHz | 330 kHz | 346 kHz |
| apply.remove | 86.5 kHz | 149 kHz | 214 kHz | 267 kHz | 283 kHz |
| apply.remove.concurrent | 82.5 kHz | 190 kHz | 276 kHz | 289 kHz | 333 kHz |
| apply.replace | 53.8 kHz | 90.8 kHz | 134 kHz | 168 kHz | 165 kHz |
| apply.replace.concurrent | 34 kHz | 40.6 kHz | 38 kHz | 183 kHz | 196 kHz |
| insert | 72.1 kHz | 169 kHz | 270 kHz | 294 kHz | 299 kHz |
| insert.head | 114 kHz | 190 kHz | 301 kHz | 284 kHz | 263 kHz |
| insert.middle | 83.7 kHz | 155 kHz | 249 kHz | 295 kHz | 277 kHz |
| insert.random | 80.3 kHz | 151 kHz | 242 kHz | 301 kHz | 388 kHz |
| insert.sameIndex | 128 kHz | 201 kHz | 278 kHz | 327 kHz | 421 kHz |
| insert.tail | 30.7 kHz | 168 kHz | 272 kHz | 304 kHz | 320 kHz |
| remove | 110 kHz | 189 kHz | 276 kHz | 312 kHz | 276 kHz |
| remove.head | 92.2 kHz | 185 kHz | 277 kHz | 297 kHz | 313 kHz |
| remove.middle | 115 kHz | 198 kHz | 286 kHz | 309 kHz | 345 kHz |
| remove.random | 93.2 kHz | 163 kHz | 238 kHz | 310 kHz | 348 kHz |
| remove.sameIndex | 157 kHz | 218 kHz | 304 kHz | 339 kHz | 355 kHz |
| remove.tail | 124 kHz | 205 kHz | 290 kHz | 322 kHz | 297 kHz |
| replace | 57.3 kHz | 116 kHz | 186 kHz | 200 kHz | 205 kHz |
| replace.head | 42.6 kHz | 105 kHz | 174 kHz | 181 kHz | 173 kHz |
| replace.middle | 82.5 kHz | 145 kHz | 210 kHz | 220 kHz | 236 kHz |
| replace.random | 59.5 kHz | 109 kHz | 166 kHz | 195 kHz | 208 kHz |
| replace.sameIndex | 77.4 kHz | 133 kHz | 210 kHz | 226 kHz | 248 kHz |
| replace.tail | 64.6 kHz | 112 kHz | 190 kHz | 219 kHz | 242 kHz |
| frame | 445 kHz | 757 kHz | 1.09 MHz | 1.32 MHz | 1.87 MHz |
| frame.head | 489 kHz | 847 kHz | 1.15 MHz | 1.21 MHz | 1.38 MHz |
| frame.middle | 694 kHz | 1.16 MHz | 1.56 MHz | 1.47 MHz | 2.1 MHz |
| frame.random | 189 kHz | 325 kHz | 554 kHz | 899 kHz | 2.03 MHz |
| frame.sameIndex | 773 kHz | 1.38 MHz | 1.64 MHz | 1.8 MHz | 2.35 MHz |
| frame.tail | 909 kHz | 1.39 MHz | 1.6 MHz | 1.73 MHz | 2.32 MHz |

### Mean measured calls per run

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| apply.average | 195,313.2 | 18,000 | 1,800 | 180 | 18 |
| insert | 195,313.2 | 18,000 | 1,800 | 180 | 18 |
| remove | 358,075.2 | 33,000.6 | 3,300 | 330 | 33 |
| replace | 195,313.2 | 18,000 | 1,800 | 180 | 18 |
| frame | 162,766 | 15,005 | 1,505 | 155 | 20 |

### Cold paths before compaction

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| footage | 27.5 ms | 1.03 ms | 60.4 µs | 10.7 µs | 6.44 µs |
| attachments | 11.6 µs | 5.9 µs | 3.04 µs | 2.54 µs | 2.3 µs |
| sequence | 336 ms | 14.7 ms | 653 µs | 64.1 µs | 9.36 µs |

### Cold paths after compaction

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| project | 10.1 ms | 545 µs | 103 µs | 75.8 µs | 64.2 µs |
| merge | 18.2 ms | 1.08 ms | 144 µs | 18.9 µs | 9.56 µs |
| footage | 663 µs | 95.4 µs | 8.5 µs | 3.62 µs | 2.66 µs |
| attachments | 5.68 µs | 5.76 µs | 1.36 µs | 1.24 µs | 1.2 µs |

### Retained state and snapshot

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Causal entries before | 1304432.4 | 121000.6 | 12100 | 1210 | 121 |
| Causal entries after | 10000 | 1000 | 100 | 10 | 1 |
| Frames before | 10000.6 | 1000 | 100 | 10 | 1 |
| Frames after | 10000.6 | 1000 | 100 | 10 | 1 |
| Library memory before | 144 MB | 16.9 MB | 3.41 MB | 2.2 MB | 2.07 MB |
| Library memory after | 3.83 MB | 2.24 MB | 2.07 MB | 2.06 MB | 2.05 MB |
| Sequence Cues | 57 kB | 5.43 kB | 457 B | 49.4 B | 14.4 B |
| Sequence MessagePack | 67 kB | 6.47 kB | 597 B | 97.4 B | 53.4 B |
| Sequence MessagePack + gzip | 48.3 kB | 4.65 kB | 542 B | 119 B | 73.6 B |

### Gossip since the previous roundtrip

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Messages | 1627612 | 150001.2 | 15000 | 1500 | 150 |
| Mean Cues / message | 15.4 B | 15 B | 13.8 B | 13.2 B | 11.8 B |
| Mean MessagePack / message | 54.1 B | 53.7 B | 52.5 B | 51.9 B | 50.5 B |
| Mean MessagePack + gzip / message | 74.6 B | 74.3 B | 72.7 B | 72.1 B | 70.7 B |

Measured on Node.js 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. The constructor is timed only while replacing the previous instance with its compacted Sequence. Transport, benchmark verification, encoding and explicit JS process garbage collection are outside API timings. Memory covers one owner and its runtime, including array slots; referenced application payload contents are excluded, except text code units.
