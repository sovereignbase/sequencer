# tuple lifecycle

31 December 2026, 01:48 UTC · Local run

Scale: surviving positive Insertions in both directions. Actual retained history is recorded separately.
Application validation, optional attachments and batchFor: disabled.
Times and rates are means of independent runs.

## Scale up

### Hot paths since the previous roundtrip

| Method / measurement | 10 | 100 | 1000 | 10000 |
| :--- | ---: | ---: | ---: | ---: |
| apply.average | 219 kHz | 278 kHz | 216 kHz | 100 kHz |
| apply.concurrent | 250 kHz | 357 kHz | 237 kHz | 156 kHz |
| apply.insert | 214 kHz | 224 kHz | 223 kHz | 119 kHz |
| apply.insert.concurrent | 280 kHz | 448 kHz | 273 kHz | 259 kHz |
| apply.insert.head | 123 kHz | 125 kHz | 124 kHz | 55.2 kHz |
| apply.insert.concurrent.head | 276 kHz | 393 kHz | 261 kHz | 213 kHz |
| apply.insert.middle | 268 kHz | 270 kHz | 308 kHz | 212 kHz |
| apply.insert.concurrent.middle | 314 kHz | 445 kHz | 311 kHz | 281 kHz |
| apply.insert.tail | 297 kHz | 333 kHz | 299 kHz | 241 kHz |
| apply.insert.concurrent.tail | 342 kHz | 479 kHz | 303 kHz | 320 kHz |
| apply.insert.random | 304 kHz | 379 kHz | 342 kHz | 223 kHz |
| apply.insert.concurrent.random | 300 kHz | 495 kHz | 271 kHz | 261 kHz |
| apply.remove | 225 kHz | 292 kHz | 257 kHz | 154 kHz |
| apply.remove.concurrent | 308 kHz | 411 kHz | 315 kHz | 176 kHz |
| apply.remove.head | 199 kHz | 261 kHz | 264 kHz | 189 kHz |
| apply.remove.concurrent.head | 284 kHz | 363 kHz | 333 kHz | 238 kHz |
| apply.remove.middle | 271 kHz | 283 kHz | 314 kHz | 220 kHz |
| apply.remove.concurrent.middle | 322 kHz | 432 kHz | 339 kHz | 241 kHz |
| apply.remove.tail | 256 kHz | 368 kHz | 343 kHz | 208 kHz |
| apply.remove.concurrent.tail | 303 kHz | 424 kHz | 290 kHz | 222 kHz |
| apply.remove.random | 283 kHz | 315 kHz | 190 kHz | 106 kHz |
| apply.remove.concurrent.random | 396 kHz | 443 kHz | 360 kHz | 142 kHz |
| apply.replace | 181 kHz | 192 kHz | 165 kHz | 45.3 kHz |
| apply.replace.concurrent | 196 kHz | 269 kHz | 175 kHz | 121 kHz |
| apply.replace.head | 134 kHz | 126 kHz | 108 kHz | 30.1 kHz |
| apply.replace.concurrent.head | 150 kHz | 210 kHz | 165 kHz | 139 kHz |
| apply.replace.middle | 166 kHz | 195 kHz | 177 kHz | 67.8 kHz |
| apply.replace.concurrent.middle | 187 kHz | 238 kHz | 185 kHz | 151 kHz |
| apply.replace.tail | 203 kHz | 220 kHz | 178 kHz | 47.9 kHz |
| apply.replace.concurrent.tail | 205 kHz | 252 kHz | 184 kHz | 156 kHz |
| apply.replace.random | 291 kHz | 353 kHz | 313 kHz | 114 kHz |
| apply.replace.concurrent.random | 368 kHz | 552 kHz | 199 kHz | 80.5 kHz |
| insert | 352 kHz | 408 kHz | 261 kHz | 246 kHz |
| insert.head | 336 kHz | 332 kHz | 215 kHz | 203 kHz |
| insert.middle | 375 kHz | 432 kHz | 241 kHz | 231 kHz |
| insert.tail | 380 kHz | 376 kHz | 289 kHz | 263 kHz |
| insert.random | 356 kHz | 416 kHz | 263 kHz | 246 kHz |
| remove | 150 kHz | 168 kHz | 101 kHz | 97 kHz |
| remove.head | 137 kHz | 192 kHz | 102 kHz | 105 kHz |
| remove.middle | 176 kHz | 143 kHz | 121 kHz | 117 kHz |
| remove.tail | 136 kHz | 218 kHz | 114 kHz | 119 kHz |
| remove.random | 204 kHz | 215 kHz | 145 kHz | 74.6 kHz |
| replace | 122 kHz | 147 kHz | 85.9 kHz | 74.3 kHz |
| replace.head | 104 kHz | 123 kHz | 88 kHz | 70.9 kHz |
| replace.middle | 118 kHz | 139 kHz | 86.7 kHz | 94.3 kHz |
| replace.tail | 122 kHz | 151 kHz | 91.3 kHz | 107 kHz |
| replace.random | 171 kHz | 195 kHz | 93.1 kHz | 55.8 kHz |
| frame | 715 kHz | 651 kHz | 407 kHz | 376 kHz |
| frame.head | 460 kHz | 374 kHz | 236 kHz | 186 kHz |
| frame.middle | 839 kHz | 779 kHz | 539 kHz | 487 kHz |
| frame.tail | 934 kHz | 987 kHz | 561 kHz | 625 kHz |
| frame.random | 1.15 MHz | 938 kHz | 680 kHz | 720 kHz |

### Mean measured calls per run

| Method / measurement | 10 | 100 | 1000 | 10000 |
| :--- | ---: | ---: | ---: | ---: |
| apply.average | 24 | 24 | 24 | 24 |
| insert | 18.4 | 100.4 | 918.8 | 9,095.4 |
| remove | 8 | 8 | 8 | 8 |
| replace | 8 | 8 | 8 | 8 |
| frame | 8 | 8 | 8 | 8 |

### Cold paths before compaction

| Method / measurement | 10 | 100 | 1000 | 10000 |
| :--- | ---: | ---: | ---: | ---: |
| footage | 8.1 µs | 21 µs | 39.5 µs | 15.9 µs |
| sequence | 21.5 µs | 52.7 µs | 338 µs | 2.42 ms |

### Cold paths after compaction

| Method / measurement | 10 | 100 | 1000 | 10000 |
| :--- | ---: | ---: | ---: | ---: |
| project | 89.6 µs | 123 µs | 370 µs | 2.27 ms |
| merge | 54.1 µs | 214 µs | 587 µs | 3.58 ms |
| footage | 4.7 µs | 8.86 µs | 10.6 µs | 14.4 µs |

### Retained state and snapshot

| Method / measurement | 10 | 100 | 1000 | 10000 |
| :--- | ---: | ---: | ---: | ---: |
| Causal entries before | 90 | 262 | 1263.2 | 10536 |
| Causal entries after | 90 | 262 | 1263.2 | 10536 |
| Frames before | 100 | 100 | 100 | 100 |
| Frames after | 100 | 100 | 100 | 100 |
| Library memory before | 25.9 kB | 42 kB | 147 kB | 1.21 MB |
| Library memory after | 25 kB | 39.7 kB | 129 kB | 1.06 MB |
| Sequence Cues | 227 B | 692 B | 3.63 kB | 31.1 kB |
| Sequence MessagePack | 275 B | 863 B | 5.54 kB | 51.2 kB |
| Sequence MessagePack + gzip | 283 B | 706 B | 3.41 kB | 26.3 kB |

### Gossip since the previous roundtrip

| Method / measurement | 10 | 100 | 1000 | 10000 |
| :--- | ---: | ---: | ---: | ---: |
| Messages | 58.4 | 140.4 | 958.8 | 9135.4 |
| Mean Cues / message | 13.8 B | 10.5 B | 8.47 B | 8.65 B |
| Mean MessagePack / message | 53.9 B | 50.7 B | 49.4 B | 49.7 B |
| Mean MessagePack + gzip / message | 74.4 B | 71.3 B | 70.3 B | 70.6 B |

## Scale down

### Hot paths since the previous roundtrip

| Method / measurement | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: |
| apply.average | 48.2 kHz | 64.5 kHz | 93.4 kHz | 56.9 kHz |
| apply.concurrent | 134 kHz | 317 kHz | 280 kHz | 207 kHz |
| apply.insert | 92.7 kHz | 150 kHz | 195 kHz | 124 kHz |
| apply.insert.concurrent | 468 kHz | 443 kHz | 409 kHz | 264 kHz |
| apply.insert.head | 29.2 kHz | 58.5 kHz | 83 kHz | 56.3 kHz |
| apply.insert.concurrent.head | 381 kHz | 384 kHz | 351 kHz | 275 kHz |
| apply.insert.middle | 325 kHz | 337 kHz | 359 kHz | 239 kHz |
| apply.insert.concurrent.middle | 503 kHz | 477 kHz | 428 kHz | 312 kHz |
| apply.insert.tail | 369 kHz | 347 kHz | 370 kHz | 268 kHz |
| apply.insert.concurrent.tail | 502 kHz | 476 kHz | 445 kHz | 282 kHz |
| apply.insert.random | 440 kHz | 372 kHz | 357 kHz | 230 kHz |
| apply.insert.concurrent.random | 525 kHz | 456 kHz | 528 kHz | 266 kHz |
| apply.remove | 66.6 kHz | 164 kHz | 311 kHz | 188 kHz |
| apply.remove.concurrent | 88.4 kHz | 330 kHz | 303 kHz | 256 kHz |
| apply.remove.head | 250 kHz | 262 kHz | 293 kHz | 157 kHz |
| apply.remove.concurrent.head | 422 kHz | 384 kHz | 366 kHz | 274 kHz |
| apply.remove.middle | 323 kHz | 232 kHz | 384 kHz | 260 kHz |
| apply.remove.concurrent.middle | 203 kHz | 396 kHz | 288 kHz | 313 kHz |
| apply.remove.tail | 325 kHz | 360 kHz | 332 kHz | 294 kHz |
| apply.remove.concurrent.tail | 455 kHz | 412 kHz | 414 kHz | 308 kHz |
| apply.remove.random | 20.6 kHz | 243 kHz | 363 kHz | 184 kHz |
| apply.remove.concurrent.random | 33.4 kHz | 275 kHz | 490 kHz | 273 kHz |
| apply.replace | 13.4 kHz | 18 kHz | 23.1 kHz | 13.6 kHz |
| apply.replace.concurrent | 143 kHz | 249 kHz | 243 kHz | 154 kHz |
| apply.replace.head | 7.4 kHz | 5.49 kHz | 6.17 kHz | 3.63 kHz |
| apply.replace.concurrent.head | 228 kHz | 202 kHz | 186 kHz | 103 kHz |
| apply.replace.middle | 15.1 kHz | 220 kHz | 233 kHz | 149 kHz |
| apply.replace.concurrent.middle | 263 kHz | 219 kHz | 219 kHz | 154 kHz |
| apply.replace.tail | 15.8 kHz | 189 kHz | 261 kHz | 181 kHz |
| apply.replace.concurrent.tail | 271 kHz | 232 kHz | 238 kHz | 179 kHz |
| apply.replace.random | 103 kHz | 259 kHz | 385 kHz | 267 kHz |
| apply.replace.concurrent.random | 154 kHz | 477 kHz | 532 kHz | 292 kHz |
| insert | 424 kHz | 343 kHz | 372 kHz | 274 kHz |
| insert.head | 340 kHz | 301 kHz | 367 kHz | 256 kHz |
| insert.middle | 392 kHz | 336 kHz | 389 kHz | 272 kHz |
| insert.tail | 405 kHz | 346 kHz | 382 kHz | 294 kHz |
| insert.random | 451 kHz | 395 kHz | 477 kHz | 287 kHz |
| remove | 29.6 kHz | 77.3 kHz | 192 kHz | 163 kHz |
| remove.head | 56.4 kHz | 102 kHz | 226 kHz | 146 kHz |
| remove.middle | 39.1 kHz | 85.9 kHz | 207 kHz | 167 kHz |
| remove.tail | 28.9 kHz | 111 kHz | 254 kHz | 188 kHz |
| remove.random | 31.7 kHz | 107 kHz | 207 kHz | 165 kHz |
| replace | 83.7 kHz | 128 kHz | 159 kHz | 90.2 kHz |
| replace.head | 152 kHz | 136 kHz | 141 kHz | 81.6 kHz |
| replace.middle | 166 kHz | 135 kHz | 147 kHz | 95.1 kHz |
| replace.tail | 173 kHz | 143 kHz | 165 kHz | 86.2 kHz |
| replace.random | 39.7 kHz | 165 kHz | 234 kHz | 137 kHz |
| frame | 458 kHz | 541 kHz | 602 kHz | 421 kHz |
| frame.head | 249 kHz | 307 kHz | 356 kHz | 297 kHz |
| frame.middle | 692 kHz | 668 kHz | 696 kHz | 421 kHz |
| frame.tail | 803 kHz | 745 kHz | 847 kHz | 586 kHz |
| frame.random | 642 kHz | 936 kHz | 998 kHz | 532 kHz |

### Mean measured calls per run

| Method / measurement | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: |
| apply.average | 24 | 24 | 24 | 24 |
| insert | 31 | 13.8 | 17.6 | 9 |
| remove | 91.6 | 31.6 | 18 | 19 |
| replace | 8 | 8 | 8 | 8 |
| frame | 8 | 8 | 8 | 8 |

### Cold paths before compaction

| Method / measurement | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: |
| footage | 20.5 µs | 9.2 µs | 9.62 µs | 10 µs |
| sequence | 1.54 ms | 949 µs | 1.07 ms | 1.26 ms |

### Cold paths after compaction

| Method / measurement | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: |
| project | 5.7 ms | 4.17 ms | 4.26 ms | 4.91 ms |
| merge | 6.5 ms | 6.88 ms | 7.52 ms | 8.18 ms |
| footage | 11.7 µs | 10.8 µs | 10.7 µs | 8.56 µs |

### Retained state and snapshot

| Method / measurement | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: |
| Causal entries before | 19897.8 | 20905.2 | 21129 | 21217.2 |
| Causal entries after | 19897.8 | 20905.2 | 21129 | 21217.2 |
| Frames before | 100 | 100 | 100 | 100 |
| Frames after | 100 | 100 | 100 | 100 |
| Library memory before | 1.69 MB | 2.12 MB | 2.17 MB | 2.19 MB |
| Library memory after | 1.32 MB | 1.34 MB | 1.34 MB | 1.35 MB |
| Sequence Cues | 39.9 kB | 40.1 kB | 40.4 kB | 40.6 kB |
| Sequence MessagePack | 42 kB | 40.4 kB | 40.5 kB | 40.6 kB |
| Sequence MessagePack + gzip | 25.8 kB | 25.3 kB | 25.4 kB | 25.6 kB |

### Gossip since the previous roundtrip

| Method / measurement | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: |
| Messages | 154.6 | 77.4 | 67.6 | 60 |
| Mean Cues / message | 349 B | 80.7 B | 24.5 B | 14.5 B |
| Mean MessagePack / message | 389 B | 121 B | 65.5 B | 55.3 B |
| Mean MessagePack + gzip / message | 281 B | 117 B | 82.3 B | 75.9 B |

Measured on Node.js 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. The constructor is timed only while replacing the previous instance with its compacted Sequence. Transport, benchmark verification, encoding and explicit JS process garbage collection are outside API timings. Memory covers one owner and its runtime, including array slots; referenced application payload contents are excluded, except text code units.
