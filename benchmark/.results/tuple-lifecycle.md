# tuple lifecycle

29 December 2026, 00:37 UTC · Local run

Scale: causal entries retained after the sequence-project roundtrip, in both directions. The pre-compaction history is recorded separately.
Application validation, optional attachments and batchFor: disabled. Registered Actors exchange acknowledgements.
Times and rates are means of independent runs.

## Scale up

### Hot paths since the previous roundtrip

| Method / measurement | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| apply.average | 215 kHz | 198 kHz | 229 kHz | 169 kHz | 55.4 kHz |
| apply.concurrent | 219 kHz | 223 kHz | 258 kHz | 260 kHz | 246 kHz |
| apply.insert | 223 kHz | 223 kHz | 287 kHz | 306 kHz | 357 kHz |
| apply.insert.concurrent | 390 kHz | 356 kHz | 413 kHz | 401 kHz | 385 kHz |
| apply.remove | 197 kHz | 187 kHz | 216 kHz | 124 kHz | 21.9 kHz |
| apply.remove.concurrent | 257 kHz | 245 kHz | 270 kHz | 267 kHz | 249 kHz |
| apply.replace | 260 kHz | 193 kHz | 164 kHz | 82.2 kHz | 22.7 kHz |
| apply.replace.concurrent | 138 kHz | 166 kHz | 183 kHz | 190 kHz | 184 kHz |
| insert | 322 kHz | 435 kHz | 409 kHz | 452 kHz | 603 kHz |
| insert.head | 243 kHz | 246 kHz | 260 kHz | 90.3 kHz | 25.1 kHz |
| insert.middle | 417 kHz | 412 kHz | 498 kHz | 417 kHz | 632 kHz |
| insert.random | 453 kHz | 452 kHz | 410 kHz | 453 kHz | 603 kHz |
| insert.sameIndex | 298 kHz | 486 kHz | 483 kHz | 455 kHz | 584 kHz |
| insert.tail | 418 kHz | 527 kHz | 472 kHz | 453 kHz | 546 kHz |
| remove | 156 kHz | 104 kHz | 190 kHz | 158 kHz | 96.8 kHz |
| remove.head | 162 kHz | 126 kHz | 162 kHz | 141 kHz | 174 kHz |
| remove.middle | 168 kHz | 143 kHz | 195 kHz | 191 kHz | 208 kHz |
| remove.random | 157 kHz | 179 kHz | 210 kHz | 115 kHz | 29.6 kHz |
| remove.sameIndex | 163 kHz | 227 kHz | 213 kHz | 202 kHz | 211 kHz |
| remove.tail | 215 kHz | 121 kHz | 230 kHz | 212 kHz | 202 kHz |
| replace | 101 kHz | 112 kHz | 120 kHz | 71.9 kHz | 33.2 kHz |
| replace.head | 87.5 kHz | 86.4 kHz | 93.8 kHz | 62.5 kHz | 40.1 kHz |
| replace.middle | 97.7 kHz | 104 kHz | 127 kHz | 68.9 kHz | 29.4 kHz |
| replace.random | 147 kHz | 165 kHz | 151 kHz | 87.1 kHz | 66.4 kHz |
| replace.sameIndex | 129 kHz | 145 kHz | 153 kHz | 93.3 kHz | 31.8 kHz |
| replace.tail | 148 kHz | 147 kHz | 136 kHz | 98.8 kHz | 31.8 kHz |
| frame | 815 kHz | 737 kHz | 663 kHz | 561 kHz | 510 kHz |
| frame.head | 484 kHz | 352 kHz | 285 kHz | 223 kHz | 216 kHz |
| frame.middle | 912 kHz | 875 kHz | 840 kHz | 826 kHz | 761 kHz |
| frame.random | 994 kHz | 1.04 MHz | 1.05 MHz | 896 kHz | 797 kHz |
| frame.sameIndex | 1.05 MHz | 1.2 MHz | 1.09 MHz | 978 kHz | 854 kHz |
| frame.tail | 1.14 MHz | 1.1 MHz | 1.12 MHz | 1.01 MHz | 860 kHz |

### Mean measured calls per run

| Method / measurement | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| apply.average | 6 | 6 | 6 | 6 | 6 |
| insert | 21.2 | 103.4 | 918.4 | 9,089.6 | 90,756.6 |
| remove | 6 | 6 | 6 | 6 | 6 |
| replace | 6 | 6 | 6 | 6 | 6 |
| frame | 10 | 10 | 10 | 10 | 10 |

### Cold paths before compaction

| Method / measurement | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| footage | 7.32 µs | 13 µs | 12.9 µs | 14.3 µs | 14.6 µs |
| sequence | 15.8 µs | 34.9 µs | 170 µs | 1.73 ms | 13.7 ms |

### Cold paths after compaction

| Method / measurement | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| project | 46.4 µs | 63.6 µs | 188 µs | 1.54 ms | 14.1 ms |
| merge | 12 µs | 40.5 µs | 288 µs | 2.27 ms | 21.2 ms |
| footage | 3.9 µs | 7.02 µs | 5.42 µs | 10.1 µs | 13.6 µs |

### Retained state and snapshot

| Method / measurement | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Causal entries before | 58.4 | 150.8 | 1060.8 | 10203.2 | 101537.4 |
| Causal entries after | 10 | 100 | 1000 | 10000 | 100000 |
| Frames before | 100 | 100 | 100 | 100 | 100 |
| Frames after | 100 | 100 | 100 | 100 | 100 |
| Library memory before | 8.91 kB | 16.7 kB | 112 kB | 1.02 MB | 11.4 MB |
| Library memory after | 5.53 kB | 15.1 kB | 103 kB | 1.04 MB | 11 MB |
| Sequence Cues | 54.2 B | 334 B | 3.03 kB | 29.9 kB | 298 kB |
| Sequence MessagePack | 102 B | 488 B | 4.73 kB | 47.6 kB | 480 kB |
| Sequence MessagePack + gzip | 123 B | 417 B | 2.82 kB | 24.7 kB | 221 kB |

### Gossip since the previous roundtrip

| Method / measurement | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Messages | 53.2 | 136.2 | 952 | 9123.6 | 90790.4 |
| Mean Cues / message | 10.9 B | 9.15 B | 8.2 B | 8.6 B | 8.99 B |
| Mean MessagePack / message | 50.2 B | 49 B | 48.9 B | 49.4 B | 49.8 B |
| Mean MessagePack + gzip / message | 70.7 B | 69.3 B | 69.8 B | 70.4 B | 70.8 B |

## Scale down

### Hot paths since the previous roundtrip

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| apply.average | 8.73 kHz | 179 kHz | 236 kHz | 287 kHz | 311 kHz |
| apply.concurrent | 275 kHz | 270 kHz | 321 kHz | 321 kHz | 279 kHz |
| apply.insert | 272 kHz | 352 kHz | 428 kHz | 361 kHz | 454 kHz |
| apply.insert.concurrent | 371 kHz | 408 kHz | 509 kHz | 513 kHz | 474 kHz |
| apply.remove | 53.2 kHz | 141 kHz | 177 kHz | 244 kHz | 289 kHz |
| apply.remove.concurrent | 314 kHz | 314 kHz | 345 kHz | 358 kHz | 311 kHz |
| apply.replace | 2.34 kHz | 145 kHz | 127 kHz | 324 kHz | 362 kHz |
| apply.replace.concurrent | 201 kHz | 220 kHz | 226 kHz | 217 kHz | 186 kHz |
| insert | 354 kHz | 681 kHz | 383 kHz | 545 kHz | 528 kHz |
| insert.head | 2.5 kHz | 50.4 kHz | 188 kHz | 337 kHz | 389 kHz |
| insert.middle | 265 kHz | 436 kHz | 469 kHz | 524 kHz | 556 kHz |
| insert.random | 667 kHz | 703 kHz | 565 kHz | 716 kHz | 657 kHz |
| insert.sameIndex | 281 kHz | 583 kHz | 594 kHz | 673 kHz | 650 kHz |
| insert.tail | 433 kHz | 561 kHz | 645 kHz | 735 kHz | 761 kHz |
| remove | 4.25 kHz | 36.2 kHz | 169 kHz | 202 kHz | 280 kHz |
| remove.head | 12.8 kHz | 163 kHz | 188 kHz | 197 kHz | 233 kHz |
| remove.middle | 9 kHz | 180 kHz | 221 kHz | 211 kHz | 296 kHz |
| remove.random | 4 kHz | 33.4 kHz | 166 kHz | 192 kHz | 305 kHz |
| remove.sameIndex | 158 kHz | 275 kHz | 288 kHz | 293 kHz | 305 kHz |
| remove.tail | 8.3 kHz | 201 kHz | 227 kHz | 264 kHz | 336 kHz |
| replace | 2.83 kHz | 38.1 kHz | 89.5 kHz | 180 kHz | 193 kHz |
| replace.head | 1.51 kHz | 16.1 kHz | 71.7 kHz | 132 kHz | 149 kHz |
| replace.middle | 5.09 kHz | 121 kHz | 104 kHz | 197 kHz | 205 kHz |
| replace.random | 4.17 kHz | 136 kHz | 121 kHz | 237 kHz | 246 kHz |
| replace.sameIndex | 20.8 kHz | 141 kHz | 139 kHz | 224 kHz | 221 kHz |
| replace.tail | 5.13 kHz | 126 kHz | 127 kHz | 239 kHz | 257 kHz |
| frame | 406 kHz | 507 kHz | 809 kHz | 964 kHz | 1.04 MHz |
| frame.head | 191 kHz | 206 kHz | 365 kHz | 531 kHz | 617 kHz |
| frame.middle | 547 kHz | 755 kHz | 1.07 MHz | 986 kHz | 1.1 MHz |
| frame.random | 606 kHz | 890 kHz | 1.05 MHz | 1.21 MHz | 1.29 MHz |
| frame.sameIndex | 610 kHz | 1.13 MHz | 1.28 MHz | 1.32 MHz | 1.3 MHz |
| frame.tail | 604 kHz | 1.14 MHz | 1.44 MHz | 1.53 MHz | 1.41 MHz |

### Mean measured calls per run

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| apply.average | 6 | 6 | 6 | 6 | 6 |
| insert | 759 | 949.6 | 8.8 | 9.2 | 6 |
| remove | 90.4 | 87 | 90.2 | 17.6 | 12.2 |
| replace | 6 | 6 | 6 | 6 | 6 |
| frame | 10 | 10 | 10 | 10 | 10 |

### Cold paths before compaction

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| footage | 12.5 µs | 13.7 µs | 8.44 µs | 5.16 µs | 5.16 µs |
| sequence | 13.2 ms | 1.17 ms | 110 µs | 21.9 µs | 22.6 µs |

### Cold paths after compaction

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| project | 1.14 ms | 166 µs | 59.7 µs | 36.8 µs | 37.3 µs |
| merge | 1.74 ms | 202 µs | 30.9 µs | 10.3 µs | 7.38 µs |
| footage | 7.52 µs | 4.16 µs | 4.02 µs | 3.14 µs | 2.64 µs |

### Retained state and snapshot

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Causal entries before | 191542 | 20923.2 | 1941.6 | 232.6 | 55 |
| Causal entries after | 10000 | 1000 | 100 | 10 | 1 |
| Frames before | 100 | 100 | 100 | 100 | 100 |
| Frames after | 100 | 100 | 100 | 100 | 100 |
| Library memory before | 15.2 MB | 2.79 MB | 567 kB | 431 kB | 411 kB |
| Library memory after | 1.37 MB | 559 kB | 417 kB | 407 kB | 406 kB |
| Sequence Cues | 38.8 kB | 3.05 kB | 412 B | 60 B | 16.6 B |
| Sequence MessagePack | 59.3 kB | 8.1 kB | 953 B | 148 B | 59.6 B |
| Sequence MessagePack + gzip | 23 kB | 3.09 kB | 481 B | 136 B | 80.6 B |

### Gossip since the previous roundtrip

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Messages | 961.8 | 1145.4 | 211.2 | 64.6 | 50.4 |
| Mean Cues / message | 694 B | 59.5 B | 32.7 B | 18.2 B | 11.6 B |
| Mean MessagePack / message | 736 B | 102 B | 70.9 B | 57.9 B | 51.5 B |
| Mean MessagePack + gzip / message | 368 B | 95.9 B | 90.5 B | 78.1 B | 72 B |

Measured on Node.js 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. The constructor is timed only while replacing the previous instance with its compacted Sequence. Transport, benchmark verification, encoding and explicit JS process garbage collection are outside API timings. Memory covers one owner and its runtime, including array slots; referenced application payload contents are excluded, except text code units.
