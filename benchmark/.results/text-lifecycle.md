# text lifecycle

29 December 2026, 20:24 UTC · Local run

Scale: causal entries retained after the sequence-project roundtrip, in both directions. The pre-compaction history is recorded separately.
Application validation, optional attachments and batchFor: disabled. Registered Authors exchange acknowledgements.
Times and rates are means of independent runs.

## Scale up

### Hot paths since the previous roundtrip

| Method / measurement | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| apply.average | 117 kHz | 131 kHz | 98.8 kHz | 71.8 kHz | 3.35 kHz |
| apply.concurrent | 116 kHz | 131 kHz | 85 kHz | 61.3 kHz | 1.71 kHz |
| apply.insert | 147 kHz | 173 kHz | 178 kHz | 211 kHz | 189 kHz |
| apply.insert.concurrent | 150 kHz | 160 kHz | 109 kHz | 81.4 kHz | 80.7 kHz |
| apply.insert.head | 89.4 kHz | 151 kHz | 168 kHz | 218 kHz | 205 kHz |
| apply.insert.concurrent.head | 227 kHz | 151 kHz | 102 kHz | 118 kHz | 83.7 kHz |
| apply.insert.middle | 245 kHz | 199 kHz | 195 kHz | 217 kHz | 181 kHz |
| apply.insert.concurrent.middle | 180 kHz | 171 kHz | 112 kHz | 66.5 kHz | 73.4 kHz |
| apply.insert.tail | 164 kHz | 171 kHz | 178 kHz | 231 kHz | 205 kHz |
| apply.insert.concurrent.tail | 157 kHz | 168 kHz | 170 kHz | 232 kHz | 187 kHz |
| apply.insert.random | 215 kHz | 187 kHz | 174 kHz | 192 kHz | 173 kHz |
| apply.insert.concurrent.random | 147 kHz | 179 kHz | 131 kHz | 73.7 kHz | 85 kHz |
| apply.remove | 169 kHz | 158 kHz | 156 kHz | 202 kHz | 175 kHz |
| apply.remove.concurrent | 124 kHz | 162 kHz | 161 kHz | 190 kHz | 147 kHz |
| apply.remove.head | 180 kHz | 148 kHz | 151 kHz | 206 kHz | 162 kHz |
| apply.remove.concurrent.head | 162 kHz | 169 kHz | 175 kHz | 207 kHz | 118 kHz |
| apply.remove.middle | 150 kHz | 185 kHz | 170 kHz | 223 kHz | 194 kHz |
| apply.remove.concurrent.middle | 157 kHz | 172 kHz | 170 kHz | 225 kHz | 151 kHz |
| apply.remove.tail | 171 kHz | 155 kHz | 164 kHz | 221 kHz | 208 kHz |
| apply.remove.concurrent.tail | 147 kHz | 174 kHz | 172 kHz | 214 kHz | 187 kHz |
| apply.remove.random | 200 kHz | 160 kHz | 146 kHz | 170 kHz | 150 kHz |
| apply.remove.concurrent.random | 90.8 kHz | 159 kHz | 143 kHz | 152 kHz | 152 kHz |
| apply.replace | 99.9 kHz | 94.9 kHz | 90.6 kHz | 116 kHz | 96.2 kHz |
| apply.replace.concurrent | 93.8 kHz | 96.3 kHz | 57.6 kHz | 50.8 kHz | 681 Hz |
| apply.replace.head | 82.6 kHz | 89.1 kHz | 94.7 kHz | 117 kHz | 93 kHz |
| apply.replace.concurrent.head | 136 kHz | 92 kHz | 61.7 kHz | 58.1 kHz | 29.7 kHz |
| apply.replace.middle | 118 kHz | 106 kHz | 90.3 kHz | 125 kHz | 102 kHz |
| apply.replace.concurrent.middle | 113 kHz | 105 kHz | 61.9 kHz | 66.5 kHz | 21.9 kHz |
| apply.replace.tail | 111 kHz | 101 kHz | 95.6 kHz | 124 kHz | 101 kHz |
| apply.replace.concurrent.tail | 97.2 kHz | 95.2 kHz | 49.9 kHz | 86.1 kHz | 462 Hz |
| apply.replace.random | 106 kHz | 90.7 kHz | 87.5 kHz | 104 kHz | 92.7 kHz |
| apply.replace.concurrent.random | 75.6 kHz | 101 kHz | 75 kHz | 60.1 kHz | 1.1 kHz |
| insert | 153 kHz | 174 kHz | 164 kHz | 218 kHz | 180 kHz |
| insert.head | 154 kHz | 176 kHz | 170 kHz | 247 kHz | 184 kHz |
| insert.middle | 141 kHz | 161 kHz | 162 kHz | 221 kHz | 176 kHz |
| insert.tail | 158 kHz | 207 kHz | 185 kHz | 275 kHz | 215 kHz |
| insert.random | 189 kHz | 185 kHz | 150 kHz | 165 kHz | 157 kHz |
| remove | 157 kHz | 143 kHz | 138 kHz | 164 kHz | 129 kHz |
| remove.head | 188 kHz | 168 kHz | 147 kHz | 165 kHz | 109 kHz |
| remove.middle | 143 kHz | 151 kHz | 139 kHz | 183 kHz | 145 kHz |
| remove.tail | 141 kHz | 148 kHz | 148 kHz | 166 kHz | 143 kHz |
| remove.random | 133 kHz | 130 kHz | 123 kHz | 150 kHz | 125 kHz |
| replace | 83.8 kHz | 110 kHz | 102 kHz | 113 kHz | 85.5 kHz |
| replace.head | 86.9 kHz | 117 kHz | 105 kHz | 112 kHz | 67.9 kHz |
| replace.middle | 97.2 kHz | 127 kHz | 100 kHz | 110 kHz | 84.7 kHz |
| replace.tail | 82.2 kHz | 98.9 kHz | 110 kHz | 148 kHz | 122 kHz |
| replace.random | 113 kHz | 114 kHz | 95 kHz | 106 kHz | 83.2 kHz |
| frame | 522 kHz | 438 kHz | 364 kHz | 574 kHz | 568 kHz |
| frame.head | 325 kHz | 372 kHz | 269 kHz | 541 kHz | 537 kHz |
| frame.middle | 629 kHz | 502 kHz | 470 kHz | 893 kHz | 930 kHz |
| frame.tail | 616 kHz | 575 kHz | 482 kHz | 956 kHz | 1.27 MHz |
| frame.random | 877 kHz | 435 kHz | 347 kHz | 344 kHz | 304 kHz |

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
| footage | 8.3 µs | 18.6 µs | 105 µs | 1.15 ms | 17.8 ms |
| attachments | 2.5 µs | 2.98 µs | 4.72 µs | 5.18 µs | 5.68 µs |
| sequence | 27.3 µs | 81.6 µs | 459 µs | 5.78 ms | 90.8 ms |

### Cold paths after compaction

| Method / measurement | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| project | 80.3 µs | 142 µs | 309 µs | 2.65 ms | 23.1 ms |
| merge | 36 µs | 139 µs | 919 µs | 6.82 ms | 67.3 ms |
| footage | 4.02 µs | 16.6 µs | 54 µs | 2.2 ms | 5.97 ms |
| attachments | 4.08 µs | 2.12 µs | 1.72 µs | 6.46 µs | 5.4 µs |

### Retained state and snapshot

| Method / measurement | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Causal entries before | 76.2 | 441 | 4262.4 | 41534.2 | 422250.4 |
| Causal entries after | 10 | 100 | 1000 | 10000 | 100000 |
| Frames before | 10.8 | 106 | 1060.4 | 10455.2 | 106045.8 |
| Frames after | 10.8 | 106 | 1060.4 | 10455.2 | 106045.8 |
| Library memory before | 29.4 kB | 83.5 kB | 583 kB | 5.41 MB | 59.2 MB |
| Library memory after | 20 kB | 38.6 kB | 209 kB | 2.13 MB | 21.5 MB |
| Sequence Cues | 48 B | 417 B | 4.19 kB | 47 kB | 503 kB |
| Sequence MessagePack | 96.8 B | 563 B | 5.29 kB | 57.5 kB | 609 kB |
| Sequence MessagePack + gzip | 118 B | 515 B | 3.9 kB | 38.1 kB | 384 kB |

### Gossip since the previous roundtrip

| Method / measurement | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Messages | 100.4 | 553.6 | 5315.2 | 51698.4 | 525770.8 |
| Mean Cues / message | 11.3 B | 12.6 B | 13.5 B | 14.2 B | 15.3 B |
| Mean MessagePack / message | 50.1 B | 51.6 B | 52.5 B | 53.3 B | 54.4 B |
| Mean MessagePack + gzip / message | 70.4 B | 71.8 B | 72.8 B | 73.5 B | 75 B |

## Scale down

### Hot paths since the previous roundtrip

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| apply.average | 21.4 kHz | 48.8 kHz | 163 kHz | 263 kHz | 260 kHz |
| apply.concurrent | 14.4 kHz | 30 kHz | 136 kHz | 271 kHz | 298 kHz |
| apply.insert | 77.9 kHz | 137 kHz | 239 kHz | 320 kHz | 323 kHz |
| apply.insert.concurrent | 27.8 kHz | 70.3 kHz | 193 kHz | 310 kHz | 385 kHz |
| apply.insert.head | 128 kHz | 192 kHz | 263 kHz | 268 kHz | 214 kHz |
| apply.insert.concurrent.head | 62.3 kHz | 94 kHz | 217 kHz | 272 kHz | 405 kHz |
| apply.insert.middle | 132 kHz | 197 kHz | 281 kHz | 348 kHz | 383 kHz |
| apply.insert.concurrent.middle | 26.1 kHz | 77.7 kHz | 184 kHz | 312 kHz | 370 kHz |
| apply.insert.tail | 61.1 kHz | 99.1 kHz | 196 kHz | 333 kHz | 424 kHz |
| apply.insert.concurrent.tail | 153 kHz | 190 kHz | 292 kHz | 376 kHz | 384 kHz |
| apply.insert.random | 123 kHz | 167 kHz | 260 kHz | 357 kHz | 436 kHz |
| apply.insert.concurrent.random | 43.8 kHz | 62.9 kHz | 185 kHz | 316 kHz | 396 kHz |
| apply.remove | 163 kHz | 203 kHz | 250 kHz | 314 kHz | 326 kHz |
| apply.remove.concurrent | 142 kHz | 208 kHz | 292 kHz | 345 kHz | 348 kHz |
| apply.remove.head | 167 kHz | 211 kHz | 272 kHz | 310 kHz | 314 kHz |
| apply.remove.concurrent.head | 153 kHz | 239 kHz | 313 kHz | 349 kHz | 328 kHz |
| apply.remove.middle | 190 kHz | 223 kHz | 291 kHz | 330 kHz | 334 kHz |
| apply.remove.concurrent.middle | 168 kHz | 241 kHz | 318 kHz | 355 kHz | 359 kHz |
| apply.remove.tail | 173 kHz | 225 kHz | 277 kHz | 317 kHz | 350 kHz |
| apply.remove.concurrent.tail | 121 kHz | 185 kHz | 289 kHz | 354 kHz | 342 kHz |
| apply.remove.random | 134 kHz | 165 kHz | 206 kHz | 303 kHz | 337 kHz |
| apply.remove.concurrent.random | 142 kHz | 196 kHz | 262 kHz | 327 kHz | 373 kHz |
| apply.replace | 87.1 kHz | 108 kHz | 156 kHz | 185 kHz | 163 kHz |
| apply.replace.concurrent | 19.6 kHz | 33.5 kHz | 103 kHz | 205 kHz | 218 kHz |
| apply.replace.head | 88 kHz | 115 kHz | 155 kHz | 181 kHz | 168 kHz |
| apply.replace.concurrent.head | 26.3 kHz | 72.6 kHz | 142 kHz | 192 kHz | 211 kHz |
| apply.replace.middle | 95 kHz | 119 kHz | 168 kHz | 182 kHz | 159 kHz |
| apply.replace.concurrent.middle | 21.1 kHz | 90.9 kHz | 119 kHz | 214 kHz | 210 kHz |
| apply.replace.tail | 87.5 kHz | 110 kHz | 154 kHz | 189 kHz | 193 kHz |
| apply.replace.concurrent.tail | 40.4 kHz | 91.8 kHz | 129 kHz | 215 kHz | 232 kHz |
| apply.replace.random | 80 kHz | 98.8 kHz | 148 kHz | 190 kHz | 211 kHz |
| apply.replace.concurrent.random | 21.7 kHz | 18.5 kHz | 93.6 kHz | 205 kHz | 227 kHz |
| insert | 96.5 kHz | 157 kHz | 225 kHz | 324 kHz | 362 kHz |
| insert.head | 170 kHz | 232 kHz | 318 kHz | 349 kHz | 352 kHz |
| insert.middle | 134 kHz | 188 kHz | 267 kHz | 303 kHz | 347 kHz |
| insert.tail | 111 kHz | 194 kHz | 223 kHz | 354 kHz | 396 kHz |
| insert.random | 116 kHz | 157 kHz | 212 kHz | 312 kHz | 378 kHz |
| remove | 145 kHz | 198 kHz | 284 kHz | 336 kHz | 360 kHz |
| remove.head | 135 kHz | 217 kHz | 276 kHz | 353 kHz | 383 kHz |
| remove.middle | 167 kHz | 215 kHz | 306 kHz | 323 kHz | 348 kHz |
| remove.tail | 154 kHz | 207 kHz | 311 kHz | 327 kHz | 363 kHz |
| remove.random | 130 kHz | 166 kHz | 251 kHz | 347 kHz | 352 kHz |
| replace | 78.6 kHz | 118 kHz | 189 kHz | 226 kHz | 239 kHz |
| replace.head | 66.4 kHz | 109 kHz | 192 kHz | 229 kHz | 238 kHz |
| replace.middle | 100 kHz | 135 kHz | 213 kHz | 226 kHz | 239 kHz |
| replace.tail | 75.9 kHz | 137 kHz | 195 kHz | 238 kHz | 256 kHz |
| replace.random | 79.4 kHz | 107 kHz | 165 kHz | 216 kHz | 231 kHz |
| frame | 578 kHz | 690 kHz | 982 kHz | 1.34 MHz | 1.72 MHz |
| frame.head | 731 kHz | 841 kHz | 1.09 MHz | 1.18 MHz | 1.37 MHz |
| frame.middle | 1.03 MHz | 1.17 MHz | 1.48 MHz | 1.65 MHz | 2.09 MHz |
| frame.tail | 1.32 MHz | 1.39 MHz | 1.71 MHz | 1.89 MHz | 2.43 MHz |
| frame.random | 267 kHz | 334 kHz | 535 kHz | 1.01 MHz | 1.64 MHz |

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
| footage | 27.8 ms | 1.17 ms | 91.5 µs | 11 µs | 5.98 µs |
| attachments | 6.42 µs | 3.96 µs | 2.58 µs | 2.3 µs | 2.16 µs |
| sequence | 386 ms | 18.5 ms | 1.51 ms | 74 µs | 9.28 µs |

### Cold paths after compaction

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| project | 9.42 ms | 353 µs | 121 µs | 64 µs | 62 µs |
| merge | 17.1 ms | 676 µs | 136 µs | 15.9 µs | 9.9 µs |
| footage | 541 µs | 50.7 µs | 9.92 µs | 3.06 µs | 3.04 µs |
| attachments | 4.84 µs | 2.12 µs | 1.86 µs | 1.06 µs | 1.82 µs |

### Retained state and snapshot

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Causal entries before | 1924898.2 | 181000 | 18100 | 1850 | 237 |
| Causal entries after | 10000 | 1000 | 100 | 10 | 1 |
| Frames before | 10000 | 1000 | 100 | 10 | 1 |
| Frames after | 10000 | 1000 | 100 | 10 | 1 |
| Library memory before | 282 MB | 28.2 MB | 4.75 MB | 2.36 MB | 2.11 MB |
| Library memory after | 3.86 MB | 2.26 MB | 2.1 MB | 2.08 MB | 2.08 MB |
| Sequence Cues | 56.9 kB | 5.39 kB | 464 B | 54.2 B | 15 B |
| Sequence MessagePack | 67 kB | 6.43 kB | 604 B | 102 B | 54 B |
| Sequence MessagePack + gzip | 47.9 kB | 4.77 kB | 534 B | 123 B | 74.2 B |

### Gossip since the previous roundtrip

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Messages | 2497228.6 | 234000 | 23400 | 2394 | 309 |
| Mean Cues / message | 15.4 B | 15.1 B | 13.7 B | 13.3 B | 12.1 B |
| Mean MessagePack / message | 54 B | 53.8 B | 52.3 B | 52 B | 50.8 B |
| Mean MessagePack + gzip / message | 74.9 B | 74.2 B | 72.8 B | 72.3 B | 70.9 B |

Measured on Node.js 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. The constructor is timed only while replacing the previous instance with its compacted Sequence. Transport, benchmark verification, encoding and explicit JS process garbage collection are outside API timings. Memory covers one owner and its runtime, including array slots; referenced application payload contents are excluded, except text code units.
