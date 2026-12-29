# list lifecycle

29 December 2026, 19:29 UTC · Local run

Scale: causal entries retained after the sequence-project roundtrip, in both directions. The pre-compaction history is recorded separately.
Application validation, optional attachments and batchFor: disabled. Registered Authors exchange acknowledgements.
Times and rates are means of independent runs.

## Scale up

### Hot paths since the previous roundtrip

| Method / measurement | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| apply.average | 120 kHz | 119 kHz | 99 kHz | 48.4 kHz | 33.9 kHz |
| apply.concurrent | 136 kHz | 125 kHz | 93.8 kHz | 39.6 kHz | 24.9 kHz |
| apply.insert | 120 kHz | 149 kHz | 148 kHz | 171 kHz | 137 kHz |
| apply.insert.concurrent | 178 kHz | 151 kHz | 113 kHz | 63.7 kHz | 35.8 kHz |
| apply.insert.head | 66.3 kHz | 124 kHz | 135 kHz | 161 kHz | 143 kHz |
| apply.insert.concurrent.head | 182 kHz | 135 kHz | 115 kHz | 67.6 kHz | 95.8 kHz |
| apply.insert.middle | 183 kHz | 161 kHz | 150 kHz | 192 kHz | 134 kHz |
| apply.insert.concurrent.middle | 184 kHz | 150 kHz | 121 kHz | 67.7 kHz | 36.2 kHz |
| apply.insert.tail | 158 kHz | 155 kHz | 162 kHz | 190 kHz | 149 kHz |
| apply.insert.concurrent.tail | 172 kHz | 167 kHz | 152 kHz | 191 kHz | 127 kHz |
| apply.insert.random | 177 kHz | 175 kHz | 159 kHz | 167 kHz | 124 kHz |
| apply.insert.concurrent.random | 190 kHz | 159 kHz | 107 kHz | 59.9 kHz | 30.4 kHz |
| apply.remove | 142 kHz | 136 kHz | 120 kHz | 161 kHz | 119 kHz |
| apply.remove.concurrent | 140 kHz | 151 kHz | 134 kHz | 153 kHz | 95.6 kHz |
| apply.remove.head | 140 kHz | 124 kHz | 106 kHz | 166 kHz | 114 kHz |
| apply.remove.concurrent.head | 125 kHz | 150 kHz | 134 kHz | 150 kHz | 81.6 kHz |
| apply.remove.middle | 132 kHz | 140 kHz | 134 kHz | 172 kHz | 129 kHz |
| apply.remove.concurrent.middle | 157 kHz | 154 kHz | 142 kHz | 172 kHz | 96.1 kHz |
| apply.remove.tail | 144 kHz | 138 kHz | 138 kHz | 172 kHz | 133 kHz |
| apply.remove.concurrent.tail | 165 kHz | 154 kHz | 135 kHz | 154 kHz | 108 kHz |
| apply.remove.random | 154 kHz | 149 kHz | 119 kHz | 139 kHz | 104 kHz |
| apply.remove.concurrent.random | 126 kHz | 148 kHz | 131 kHz | 141 kHz | 105 kHz |
| apply.replace | 79.8 kHz | 81.6 kHz | 82.1 kHz | 98.5 kHz | 66.4 kHz |
| apply.replace.concurrent | 109 kHz | 92.6 kHz | 71.4 kHz | 27.7 kHz | 33 kHz |
| apply.replace.head | 62.3 kHz | 74.2 kHz | 81.1 kHz | 93.8 kHz | 66.2 kHz |
| apply.replace.concurrent.head | 103 kHz | 86.5 kHz | 66.9 kHz | 36.2 kHz | 33.7 kHz |
| apply.replace.middle | 83.1 kHz | 86 kHz | 78.3 kHz | 109 kHz | 74.3 kHz |
| apply.replace.concurrent.middle | 117 kHz | 94.9 kHz | 74.4 kHz | 41.5 kHz | 43.8 kHz |
| apply.replace.tail | 101 kHz | 92.5 kHz | 87.8 kHz | 104 kHz | 66.6 kHz |
| apply.replace.concurrent.tail | 110 kHz | 96.1 kHz | 86.1 kHz | 28.4 kHz | 69.6 kHz |
| apply.replace.random | 85 kHz | 81.6 kHz | 82.6 kHz | 93.3 kHz | 63 kHz |
| apply.replace.concurrent.random | 109 kHz | 96 kHz | 83.8 kHz | 33.5 kHz | 31.6 kHz |
| insert | 189 kHz | 189 kHz | 152 kHz | 183 kHz | 133 kHz |
| insert.head | 186 kHz | 190 kHz | 154 kHz | 212 kHz | 140 kHz |
| insert.middle | 172 kHz | 178 kHz | 159 kHz | 200 kHz | 136 kHz |
| insert.tail | 213 kHz | 215 kHz | 179 kHz | 212 kHz | 146 kHz |
| insert.random | 207 kHz | 180 kHz | 131 kHz | 148 kHz | 117 kHz |
| remove | 138 kHz | 134 kHz | 118 kHz | 142 kHz | 88.1 kHz |
| remove.head | 143 kHz | 137 kHz | 119 kHz | 150 kHz | 78.3 kHz |
| remove.middle | 138 kHz | 138 kHz | 129 kHz | 148 kHz | 100 kHz |
| remove.tail | 136 kHz | 138 kHz | 118 kHz | 144 kHz | 92.4 kHz |
| remove.random | 163 kHz | 125 kHz | 108 kHz | 130 kHz | 85.2 kHz |
| replace | 101 kHz | 106 kHz | 89.1 kHz | 109 kHz | 63.1 kHz |
| replace.head | 95.7 kHz | 101 kHz | 96.1 kHz | 105 kHz | 52.2 kHz |
| replace.middle | 90.3 kHz | 109 kHz | 94.6 kHz | 116 kHz | 60.7 kHz |
| replace.tail | 118 kHz | 114 kHz | 90.1 kHz | 128 kHz | 87.3 kHz |
| replace.random | 123 kHz | 105 kHz | 78.9 kHz | 94.9 kHz | 61.3 kHz |
| frame | 574 kHz | 445 kHz | 349 kHz | 532 kHz | 433 kHz |
| frame.head | 411 kHz | 342 kHz | 291 kHz | 555 kHz | 458 kHz |
| frame.middle | 600 kHz | 531 kHz | 442 kHz | 790 kHz | 750 kHz |
| frame.tail | 802 kHz | 614 kHz | 481 kHz | 901 kHz | 875 kHz |
| frame.random | 639 kHz | 398 kHz | 276 kHz | 305 kHz | 225 kHz |

### Mean measured calls per run

| Method / measurement | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| apply.average | 24 | 148.8 | 1,444.8 | 14,097.6 | 143,390.4 |
| insert | 16 | 99.2 | 963.2 | 9,398.4 | 95,593.6 |
| remove | 14.2 | 53.6 | 490.4 | 4,702.8 | 47,799.8 |
| replace | 8 | 49.6 | 481.6 | 4,699.2 | 47,796.8 |
| frame | 8 | 28.8 | 244.8 | 2,353.6 | 23,902.4 |

### Cold paths before compaction

| Method / measurement | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| footage | 11.4 µs | 35 µs | 195 µs | 3.15 ms | 47.4 ms |
| attachments | 3.22 µs | 3.78 µs | 3.82 µs | 7.56 µs | 11 µs |
| sequence | 41.6 µs | 137 µs | 1.36 ms | 16.6 ms | 203 ms |

### Cold paths after compaction

| Method / measurement | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| project | 117 µs | 179 µs | 440 µs | 4.89 ms | 66.5 ms |
| merge | 33.3 µs | 161 µs | 1.34 ms | 10.9 ms | 244 ms |
| footage | 6.26 µs | 20.7 µs | 94.5 µs | 827 µs | 7.63 ms |
| attachments | 2 µs | 2.84 µs | 2.74 µs | 5.1 µs | 10.5 µs |

### Retained state and snapshot

| Method / measurement | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Causal entries before | 76.2 | 441 | 4262.4 | 41534.2 | 422250.4 |
| Causal entries after | 10 | 100 | 1000 | 10000 | 100000 |
| Frames before | 10.8 | 106 | 1060.4 | 10455.2 | 106045.8 |
| Frames after | 10.8 | 106 | 1060.4 | 10455.2 | 106045.8 |
| Library memory before | 29.3 kB | 83.8 kB | 587 kB | 5.45 MB | 59.6 MB |
| Library memory after | 20.1 kB | 39.2 kB | 215 kB | 2.19 MB | 22.1 MB |
| Sequence Cues | 45.2 B | 409 B | 4.28 kB | 45.9 kB | 511 kB |
| Sequence MessagePack | 94 B | 664 B | 7.46 kB | 77.3 kB | 1.01 MB |
| Sequence MessagePack + gzip | 115 B | 594 B | 5.34 kB | 54.3 kB | 622 kB |

### Gossip since the previous roundtrip

| Method / measurement | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Messages | 100.4 | 553.6 | 5315.2 | 51698.4 | 525770.8 |
| Mean Cues / message | 11.2 B | 12.5 B | 13.5 B | 14.1 B | 15.3 B |
| Mean MessagePack / message | 50.1 B | 52 B | 53.5 B | 54.1 B | 56.1 B |
| Mean MessagePack + gzip / message | 70.4 B | 72.3 B | 73.9 B | 74.6 B | 76.7 B |

## Scale down

### Hot paths since the previous roundtrip

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| apply.average | 16.1 kHz | 86.6 kHz | 167 kHz | 197 kHz | 217 kHz |
| apply.concurrent | 11.7 kHz | 89.1 kHz | 153 kHz | 198 kHz | 237 kHz |
| apply.insert | 43.5 kHz | 114 kHz | 250 kHz | 256 kHz | 268 kHz |
| apply.insert.concurrent | 6.1 kHz | 104 kHz | 230 kHz | 249 kHz | 300 kHz |
| apply.insert.head | 76.3 kHz | 159 kHz | 247 kHz | 216 kHz | 219 kHz |
| apply.insert.concurrent.head | 27.4 kHz | 128 kHz | 259 kHz | 250 kHz | 302 kHz |
| apply.insert.middle | 92.2 kHz | 168 kHz | 251 kHz | 277 kHz | 267 kHz |
| apply.insert.concurrent.middle | 2.31 kHz | 115 kHz | 267 kHz | 248 kHz | 295 kHz |
| apply.insert.tail | 18.2 kHz | 68.4 kHz | 269 kHz | 261 kHz | 308 kHz |
| apply.insert.concurrent.tail | 99.2 kHz | 157 kHz | 283 kHz | 263 kHz | 315 kHz |
| apply.insert.random | 82.5 kHz | 140 kHz | 243 kHz | 290 kHz | 342 kHz |
| apply.insert.concurrent.random | 18.2 kHz | 97.2 kHz | 225 kHz | 247 kHz | 294 kHz |
| apply.remove | 99.6 kHz | 146 kHz | 233 kHz | 233 kHz | 238 kHz |
| apply.remove.concurrent | 90.6 kHz | 180 kHz | 248 kHz | 261 kHz | 283 kHz |
| apply.remove.head | 99.5 kHz | 144 kHz | 236 kHz | 216 kHz | 204 kHz |
| apply.remove.concurrent.head | 97.5 kHz | 193 kHz | 275 kHz | 253 kHz | 286 kHz |
| apply.remove.middle | 115 kHz | 159 kHz | 249 kHz | 244 kHz | 243 kHz |
| apply.remove.concurrent.middle | 103 kHz | 193 kHz | 250 kHz | 271 kHz | 289 kHz |
| apply.remove.tail | 103 kHz | 177 kHz | 243 kHz | 249 kHz | 264 kHz |
| apply.remove.concurrent.tail | 77.2 kHz | 170 kHz | 262 kHz | 264 kHz | 299 kHz |
| apply.remove.random | 85.4 kHz | 137 kHz | 210 kHz | 233 kHz | 277 kHz |
| apply.remove.concurrent.random | 92.5 kHz | 168 kHz | 236 kHz | 257 kHz | 265 kHz |
| apply.replace | 55.1 kHz | 95.3 kHz | 141 kHz | 142 kHz | 148 kHz |
| apply.replace.concurrent | 17.5 kHz | 65.7 kHz | 105 kHz | 139 kHz | 173 kHz |
| apply.replace.head | 56.1 kHz | 101 kHz | 140 kHz | 132 kHz | 134 kHz |
| apply.replace.concurrent.head | 14.7 kHz | 82.9 kHz | 139 kHz | 138 kHz | 162 kHz |
| apply.replace.middle | 59.9 kHz | 108 kHz | 151 kHz | 152 kHz | 154 kHz |
| apply.replace.concurrent.middle | 28.5 kHz | 68.2 kHz | 109 kHz | 137 kHz | 174 kHz |
| apply.replace.tail | 54 kHz | 99.2 kHz | 141 kHz | 137 kHz | 148 kHz |
| apply.replace.concurrent.tail | 37.4 kHz | 69.3 kHz | 111 kHz | 135 kHz | 181 kHz |
| apply.replace.random | 52.6 kHz | 81.2 kHz | 132 kHz | 151 kHz | 167 kHz |
| apply.replace.concurrent.random | 18.5 kHz | 59 kHz | 110 kHz | 155 kHz | 181 kHz |
| insert | 70.4 kHz | 90.4 kHz | 180 kHz | 260 kHz | 296 kHz |
| insert.head | 113 kHz | 194 kHz | 311 kHz | 270 kHz | 254 kHz |
| insert.middle | 90.6 kHz | 161 kHz | 267 kHz | 250 kHz | 314 kHz |
| insert.tail | 81 kHz | 97.4 kHz | 130 kHz | 267 kHz | 363 kHz |
| insert.random | 79.1 kHz | 136 kHz | 208 kHz | 272 kHz | 330 kHz |
| remove | 91.3 kHz | 161 kHz | 247 kHz | 259 kHz | 297 kHz |
| remove.head | 86.4 kHz | 184 kHz | 238 kHz | 264 kHz | 300 kHz |
| remove.middle | 97 kHz | 176 kHz | 257 kHz | 257 kHz | 287 kHz |
| remove.tail | 99.7 kHz | 170 kHz | 272 kHz | 259 kHz | 306 kHz |
| remove.random | 84.2 kHz | 131 kHz | 227 kHz | 259 kHz | 303 kHz |
| replace | 52.8 kHz | 106 kHz | 174 kHz | 166 kHz | 200 kHz |
| replace.head | 45 kHz | 111 kHz | 176 kHz | 164 kHz | 186 kHz |
| replace.middle | 65.2 kHz | 115 kHz | 198 kHz | 172 kHz | 201 kHz |
| replace.tail | 52.5 kHz | 114 kHz | 182 kHz | 179 kHz | 216 kHz |
| replace.random | 52.5 kHz | 89.2 kHz | 149 kHz | 154 kHz | 201 kHz |
| frame | 398 kHz | 594 kHz | 920 kHz | 1.02 MHz | 1.23 MHz |
| frame.head | 502 kHz | 760 kHz | 1.06 MHz | 953 kHz | 716 kHz |
| frame.middle | 688 kHz | 1.02 MHz | 1.45 MHz | 1.31 MHz | 1.65 MHz |
| frame.tail | 840 kHz | 1.2 MHz | 1.62 MHz | 1.57 MHz | 2.2 MHz |
| frame.random | 186 kHz | 281 kHz | 487 kHz | 703 kHz | 1.57 MHz |

### Mean measured calls per run

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| apply.average | 576,283.2 | 54,000 | 5,400 | 552 | 72 |
| insert | 192,095.8 | 18,000 | 1,800 | 186 | 25 |
| remove | 480,236 | 45,000 | 4,500 | 460 | 58 |
| replace | 192,094.4 | 18,000 | 1,800 | 184 | 24 |
| frame | 96,051.2 | 9,004 | 904 | 96 | 16 |

### Cold paths before compaction

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| footage | 39.1 ms | 1.47 ms | 111 µs | 15.6 µs | 7.32 µs |
| attachments | 9.48 µs | 5.5 µs | 3.9 µs | 2.86 µs | 2.9 µs |
| sequence | 476 ms | 21.5 ms | 1.28 ms | 114 µs | 10.6 µs |

### Cold paths after compaction

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| project | 16.6 ms | 580 µs | 117 µs | 83.1 µs | 68.1 µs |
| merge | 32.4 ms | 1.12 ms | 190 µs | 22.8 µs | 10.9 µs |
| footage | 529 µs | 38.6 µs | 9.36 µs | 3.66 µs | 6.94 µs |
| attachments | 6.1 µs | 2.38 µs | 2.4 µs | 1.64 µs | 1.48 µs |

### Retained state and snapshot

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Causal entries before | 1924898.2 | 181000 | 18100 | 1850 | 237 |
| Causal entries after | 10000 | 1000 | 100 | 10 | 1 |
| Frames before | 10000 | 1000 | 100 | 10 | 1 |
| Frames after | 10000 | 1000 | 100 | 10 | 1 |
| Library memory before | 280 MB | 28 MB | 4.74 MB | 2.37 MB | 2.12 MB |
| Library memory after | 3.92 MB | 2.27 MB | 2.11 MB | 2.09 MB | 2.09 MB |
| Sequence Cues | 57 kB | 5.38 kB | 469 B | 52.6 B | 15 B |
| Sequence MessagePack | 107 kB | 10.4 kB | 1.01 kB | 141 B | 58 B |
| Sequence MessagePack + gzip | 69.2 kB | 6.51 kB | 715 B | 144 B | 78.8 B |

### Gossip since the previous roundtrip

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Messages | 2497228.6 | 234000 | 23400 | 2394 | 309 |
| Mean Cues / message | 15.4 B | 15.1 B | 13.6 B | 13.3 B | 12.1 B |
| Mean MessagePack / message | 55.3 B | 54.9 B | 53.5 B | 53.2 B | 52 B |
| Mean MessagePack + gzip / message | 76 B | 75.7 B | 73.8 B | 73.5 B | 72.2 B |

Measured on Node.js 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. The constructor is timed only while replacing the previous instance with its compacted Sequence. Transport, benchmark verification, encoding and explicit JS process garbage collection are outside API timings. Memory covers one owner and its runtime, including array slots; referenced application payload contents are excluded, except text code units.
