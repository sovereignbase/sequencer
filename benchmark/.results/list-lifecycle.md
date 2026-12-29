# list lifecycle

28 December 2026, 22:24 UTC · Local run

Scale: causal entries retained after the sequence-project roundtrip, in both directions. The pre-compaction history is recorded separately.
Application validation, optional attachments and batchFor: disabled. Registered Actors exchange acknowledgements.
Times and rates are means of independent runs.

## Scale up

### Hot paths since the previous roundtrip

| Method / measurement | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| apply.average | 131 kHz | 81.6 kHz | 81.3 kHz | 58.9 kHz | 26.6 kHz |
| apply.concurrent | 153 kHz | 85.5 kHz | 81.9 kHz | 62.3 kHz | 23.3 kHz |
| apply.insert | 123 kHz | 144 kHz | 144 kHz | 176 kHz | 124 kHz |
| apply.insert.concurrent | 226 kHz | 99.6 kHz | 93.2 kHz | 90.7 kHz | 36.1 kHz |
| apply.remove | 188 kHz | 87.1 kHz | 125 kHz | 152 kHz | 110 kHz |
| apply.remove.concurrent | 178 kHz | 103 kHz | 139 kHz | 193 kHz | 107 kHz |
| apply.replace | 87.2 kHz | 53.6 kHz | 72.2 kHz | 92.7 kHz | 70.1 kHz |
| apply.replace.concurrent | 111 kHz | 70.4 kHz | 62.8 kHz | 42.2 kHz | 16 kHz |
| insert | 195 kHz | 108 kHz | 165 kHz | 206 kHz | 160 kHz |
| insert.head | 140 kHz | 108 kHz | 162 kHz | 226 kHz | 161 kHz |
| insert.middle | 279 kHz | 107 kHz | 150 kHz | 235 kHz | 148 kHz |
| insert.random | 222 kHz | 122 kHz | 145 kHz | 147 kHz | 127 kHz |
| insert.sameIndex | 280 kHz | 118 kHz | 192 kHz | 224 kHz | 162 kHz |
| insert.tail | 267 kHz | 117 kHz | 194 kHz | 304 kHz | 235 kHz |
| remove | 131 kHz | 83.6 kHz | 118 kHz | 176 kHz | 118 kHz |
| remove.head | 130 kHz | 104 kHz | 99.9 kHz | 171 kHz | 99.6 kHz |
| remove.middle | 138 kHz | 67.8 kHz | 136 kHz | 198 kHz | 156 kHz |
| remove.random | 161 kHz | 93.4 kHz | 125 kHz | 160 kHz | 111 kHz |
| remove.sameIndex | 195 kHz | 91.2 kHz | 146 kHz | 210 kHz | 155 kHz |
| remove.tail | 166 kHz | 78.7 kHz | 134 kHz | 163 kHz | 115 kHz |
| replace | 95.5 kHz | 62.9 kHz | 88.6 kHz | 121 kHz | 76.3 kHz |
| replace.head | 87.3 kHz | 69.7 kHz | 82.7 kHz | 114 kHz | 58.7 kHz |
| replace.middle | 124 kHz | 57.2 kHz | 89.6 kHz | 146 kHz | 88.4 kHz |
| replace.random | 109 kHz | 65.9 kHz | 88.4 kHz | 98.6 kHz | 71.6 kHz |
| replace.sameIndex | 120 kHz | 71.2 kHz | 97.4 kHz | 139 kHz | 99.9 kHz |
| replace.tail | 125 kHz | 62.9 kHz | 96.4 kHz | 157 kHz | 111 kHz |
| frame | 906 kHz | 420 kHz | 350 kHz | 661 kHz | 524 kHz |
| frame.head | 636 kHz | 418 kHz | 292 kHz | 702 kHz | 566 kHz |
| frame.middle | 887 kHz | 472 kHz | 363 kHz | 939 kHz | 873 kHz |
| frame.random | 1.07 MHz | 386 kHz | 286 kHz | 333 kHz | 225 kHz |
| frame.sameIndex | 1.09 MHz | 425 kHz | 472 kHz | 989 kHz | 877 kHz |
| frame.tail | 1.31 MHz | 497 kHz | 448 kHz | 1.01 MHz | 1.13 MHz |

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
| footage | 17.8 µs | 20.5 µs | 154 µs | 1.71 ms | 26.9 ms |
| attachments | 2.62 µs | 2.52 µs | 4.34 µs | 6.1 µs | 12.4 µs |
| sequence | 37.5 µs | 96.7 µs | 713 µs | 7.3 ms | 125 ms |

### Cold paths after compaction

| Method / measurement | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| project | 85.8 µs | 158 µs | 325 µs | 2.54 ms | 34.7 ms |
| merge | 263 µs | 125 µs | 1.07 ms | 7.08 ms | 87.9 ms |
| footage | 27.4 µs | 11.6 µs | 73.1 µs | 360 µs | 4.17 ms |
| attachments | 3.84 µs | 1.78 µs | 2.38 µs | 3.7 µs | 10.1 µs |

### Retained state and snapshot

| Method / measurement | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Causal entries before | 41.6 | 331 | 3254.6 | 32877.8 | 324570.2 |
| Causal entries after | 10 | 100 | 1000 | 10000 | 100000 |
| Frames before | 11 | 107.4 | 1074 | 10873 | 107658.2 |
| Frames after | 11 | 107.4 | 1074 | 10873 | 107658.2 |
| Library memory before | 22.3 kB | 76.1 kB | 584 kB | 5.44 MB | 53.2 MB |
| Library memory after | 18.6 kB | 37.7 kB | 212 kB | 2.17 MB | 22.1 MB |
| Sequence Cues | 44.8 B | 356 B | 3.58 kB | 40.7 kB | 451 kB |
| Sequence MessagePack | 93.8 B | 590 B | 6.79 kB | 73.4 kB | 958 kB |
| Sequence MessagePack + gzip | 115 B | 549 B | 5.02 kB | 54.6 kB | 608 kB |

### Gossip since the previous roundtrip

| Method / measurement | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Messages | 54 | 414 | 4046.6 | 40874.8 | 403298.8 |
| Mean Cues / message | 10.8 B | 11.8 B | 12.6 B | 13.4 B | 14.4 B |
| Mean MessagePack / message | 49.9 B | 51.4 B | 52.9 B | 53.6 B | 55.5 B |
| Mean MessagePack + gzip / message | 70 B | 71.7 B | 73.3 B | 74.2 B | 76.2 B |

## Scale down

### Hot paths since the previous roundtrip

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| apply.average | 38.1 kHz | 46.1 kHz | 40.7 kHz | 155 kHz | 204 kHz |
| apply.concurrent | 37 kHz | 49.7 kHz | 24 kHz | 151 kHz | 233 kHz |
| apply.insert | 83.3 kHz | 114 kHz | 175 kHz | 211 kHz | 237 kHz |
| apply.insert.concurrent | 65.4 kHz | 73.5 kHz | 14.6 kHz | 158 kHz | 303 kHz |
| apply.remove | 79 kHz | 115 kHz | 154 kHz | 214 kHz | 233 kHz |
| apply.remove.concurrent | 78.6 kHz | 146 kHz | 213 kHz | 241 kHz | 271 kHz |
| apply.replace | 50.2 kHz | 73.3 kHz | 99 kHz | 122 kHz | 131 kHz |
| apply.replace.concurrent | 24.2 kHz | 33.3 kHz | 19.5 kHz | 113 kHz | 172 kHz |
| insert | 71.1 kHz | 120 kHz | 183 kHz | 186 kHz | 200 kHz |
| insert.head | 99.2 kHz | 136 kHz | 198 kHz | 222 kHz | 208 kHz |
| insert.middle | 76.5 kHz | 116 kHz | 171 kHz | 239 kHz | 191 kHz |
| insert.random | 75.6 kHz | 120 kHz | 174 kHz | 194 kHz | 308 kHz |
| insert.sameIndex | 118 kHz | 143 kHz | 191 kHz | 206 kHz | 305 kHz |
| insert.tail | 35.8 kHz | 112 kHz | 175 kHz | 209 kHz | 222 kHz |
| remove | 97.7 kHz | 138 kHz | 191 kHz | 208 kHz | 255 kHz |
| remove.head | 83.8 kHz | 132 kHz | 185 kHz | 192 kHz | 233 kHz |
| remove.middle | 103 kHz | 145 kHz | 202 kHz | 236 kHz | 285 kHz |
| remove.random | 83.1 kHz | 119 kHz | 168 kHz | 224 kHz | 284 kHz |
| remove.sameIndex | 135 kHz | 164 kHz | 213 kHz | 207 kHz | 299 kHz |
| remove.tail | 108 kHz | 149 kHz | 203 kHz | 237 kHz | 233 kHz |
| replace | 52.4 kHz | 83.6 kHz | 127 kHz | 153 kHz | 148 kHz |
| replace.head | 38.8 kHz | 71.5 kHz | 113 kHz | 134 kHz | 144 kHz |
| replace.middle | 76.5 kHz | 106 kHz | 157 kHz | 192 kHz | 172 kHz |
| replace.random | 54.2 kHz | 83.7 kHz | 114 kHz | 152 kHz | 156 kHz |
| replace.sameIndex | 70.1 kHz | 97.2 kHz | 147 kHz | 163 kHz | 167 kHz |
| replace.tail | 59.2 kHz | 85.5 kHz | 135 kHz | 165 kHz | 155 kHz |
| frame | 424 kHz | 610 kHz | 699 kHz | 953 kHz | 1.28 MHz |
| frame.head | 481 kHz | 624 kHz | 800 kHz | 889 kHz | 894 kHz |
| frame.middle | 724 kHz | 995 kHz | 1.03 MHz | 1.31 MHz | 1.71 MHz |
| frame.random | 171 kHz | 266 kHz | 349 kHz | 597 kHz | 1.62 MHz |
| frame.sameIndex | 753 kHz | 1.08 MHz | 1.16 MHz | 1.22 MHz | 1.88 MHz |
| frame.tail | 917 kHz | 1.12 MHz | 1.06 MHz | 1.27 MHz | 1.58 MHz |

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
| footage | 32.8 ms | 1.16 ms | 57.4 µs | 11.1 µs | 6.44 µs |
| attachments | 10.1 µs | 5.06 µs | 3.12 µs | 2.42 µs | 2.3 µs |
| sequence | 343 ms | 15.2 ms | 727 µs | 65.7 µs | 60.1 µs |

### Cold paths after compaction

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| project | 9.97 ms | 918 µs | 188 µs | 77.6 µs | 63.6 µs |
| merge | 20.6 ms | 1.13 ms | 78.4 µs | 22.1 µs | 10.4 µs |
| footage | 431 µs | 51.2 µs | 7.88 µs | 3.48 µs | 2.68 µs |
| attachments | 5.58 µs | 4.04 µs | 1.86 µs | 1.42 µs | 3.68 µs |

### Retained state and snapshot

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Causal entries before | 1304432.4 | 121000.6 | 12100 | 1210 | 121 |
| Causal entries after | 10000 | 1000 | 100 | 10 | 1 |
| Frames before | 10000.6 | 1000 | 100 | 10 | 1 |
| Frames after | 10000.6 | 1000 | 100 | 10 | 1 |
| Library memory before | 142 MB | 16.6 MB | 3.36 MB | 2.17 MB | 2.04 MB |
| Library memory after | 3.86 MB | 2.21 MB | 2.05 MB | 2.03 MB | 2.03 MB |
| Sequence Cues | 56.9 kB | 5.43 kB | 457 B | 48 B | 14.6 B |
| Sequence MessagePack | 107 kB | 10.5 kB | 998 B | 136 B | 57.6 B |
| Sequence MessagePack + gzip | 76.3 kB | 7.23 kB | 770 B | 139 B | 78.2 B |

### Gossip since the previous roundtrip

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Messages | 1627612 | 150001.2 | 15000 | 1500 | 150 |
| Mean Cues / message | 15.4 B | 15 B | 13.8 B | 13.3 B | 11.7 B |
| Mean MessagePack / message | 55.4 B | 55 B | 53.8 B | 53.2 B | 51.7 B |
| Mean MessagePack + gzip / message | 76 B | 75.6 B | 74.4 B | 73.7 B | 72 B |

Measured on Node.js 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. The constructor is timed only while replacing the previous instance with its compacted Sequence. Transport, benchmark verification, encoding and explicit JS process garbage collection are outside API timings. Memory covers one owner and its runtime, including array slots; referenced application payload contents are excluded, except text code units.
