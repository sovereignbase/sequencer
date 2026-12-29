# tuple lifecycle

29 December 2026, 20:24 UTC · Local run

Scale: causal entries retained after the sequence-project roundtrip, in both directions. The pre-compaction history is recorded separately.
Application validation, optional attachments and batchFor: disabled. Registered Authors exchange acknowledgements.
Times and rates are means of independent runs.

## Scale up

### Hot paths since the previous roundtrip

| Method / measurement | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| apply.average | 215 kHz | 246 kHz | 231 kHz | 182 kHz | 41 kHz |
| apply.concurrent | 249 kHz | 276 kHz | 284 kHz | 278 kHz | 164 kHz |
| apply.insert | 214 kHz | 287 kHz | 257 kHz | 247 kHz | 77 kHz |
| apply.insert.concurrent | 369 kHz | 458 kHz | 445 kHz | 513 kHz | 530 kHz |
| apply.insert.head | 106 kHz | 164 kHz | 139 kHz | 108 kHz | 22.5 kHz |
| apply.insert.concurrent.head | 393 kHz | 450 kHz | 439 kHz | 483 kHz | 459 kHz |
| apply.insert.middle | 331 kHz | 358 kHz | 348 kHz | 429 kHz | 387 kHz |
| apply.insert.concurrent.middle | 413 kHz | 452 kHz | 439 kHz | 501 kHz | 525 kHz |
| apply.insert.tail | 376 kHz | 430 kHz | 421 kHz | 468 kHz | 411 kHz |
| apply.insert.concurrent.tail | 325 kHz | 455 kHz | 449 kHz | 548 kHz | 558 kHz |
| apply.insert.random | 354 kHz | 403 kHz | 467 kHz | 521 kHz | 495 kHz |
| apply.insert.concurrent.random | 402 kHz | 481 kHz | 463 kHz | 531 kHz | 614 kHz |
| apply.remove | 216 kHz | 269 kHz | 243 kHz | 231 kHz | 59.9 kHz |
| apply.remove.concurrent | 236 kHz | 280 kHz | 284 kHz | 290 kHz | 119 kHz |
| apply.remove.head | 213 kHz | 263 kHz | 211 kHz | 207 kHz | 204 kHz |
| apply.remove.concurrent.head | 253 kHz | 294 kHz | 276 kHz | 301 kHz | 325 kHz |
| apply.remove.middle | 235 kHz | 311 kHz | 301 kHz | 317 kHz | 264 kHz |
| apply.remove.concurrent.middle | 252 kHz | 222 kHz | 278 kHz | 329 kHz | 349 kHz |
| apply.remove.tail | 208 kHz | 298 kHz | 315 kHz | 326 kHz | 308 kHz |
| apply.remove.concurrent.tail | 283 kHz | 306 kHz | 293 kHz | 337 kHz | 369 kHz |
| apply.remove.random | 257 kHz | 238 kHz | 213 kHz | 192 kHz | 19 kHz |
| apply.remove.concurrent.random | 239 kHz | 326 kHz | 297 kHz | 240 kHz | 40.2 kHz |
| apply.replace | 155 kHz | 171 kHz | 145 kHz | 74.3 kHz | 10.5 kHz |
| apply.replace.concurrent | 201 kHz | 201 kHz | 209 kHz | 187 kHz | 139 kHz |
| apply.replace.head | 104 kHz | 112 kHz | 93.6 kHz | 34.5 kHz | 4.85 kHz |
| apply.replace.concurrent.head | 157 kHz | 189 kHz | 188 kHz | 204 kHz | 208 kHz |
| apply.replace.middle | 171 kHz | 202 kHz | 166 kHz | 107 kHz | 14.5 kHz |
| apply.replace.concurrent.middle | 191 kHz | 168 kHz | 211 kHz | 213 kHz | 238 kHz |
| apply.replace.tail | 187 kHz | 183 kHz | 179 kHz | 116 kHz | 15.6 kHz |
| apply.replace.concurrent.tail | 193 kHz | 205 kHz | 213 kHz | 241 kHz | 260 kHz |
| apply.replace.random | 244 kHz | 272 kHz | 242 kHz | 175 kHz | 79.2 kHz |
| apply.replace.concurrent.random | 333 kHz | 363 kHz | 241 kHz | 136 kHz | 127 kHz |
| insert | 318 kHz | 535 kHz | 464 kHz | 440 kHz | 597 kHz |
| insert.head | 311 kHz | 440 kHz | 356 kHz | 413 kHz | 515 kHz |
| insert.middle | 311 kHz | 435 kHz | 430 kHz | 487 kHz | 628 kHz |
| insert.tail | 317 kHz | 502 kHz | 454 kHz | 429 kHz | 682 kHz |
| insert.random | 461 kHz | 549 kHz | 466 kHz | 440 kHz | 597 kHz |
| remove | 145 kHz | 217 kHz | 176 kHz | 188 kHz | 108 kHz |
| remove.head | 147 kHz | 211 kHz | 173 kHz | 211 kHz | 235 kHz |
| remove.middle | 146 kHz | 218 kHz | 184 kHz | 234 kHz | 245 kHz |
| remove.tail | 170 kHz | 237 kHz | 217 kHz | 237 kHz | 270 kHz |
| remove.random | 164 kHz | 208 kHz | 190 kHz | 126 kHz | 39.9 kHz |
| replace | 126 kHz | 163 kHz | 145 kHz | 132 kHz | 99.8 kHz |
| replace.head | 109 kHz | 153 kHz | 120 kHz | 149 kHz | 151 kHz |
| replace.middle | 117 kHz | 158 kHz | 156 kHz | 141 kHz | 187 kHz |
| replace.tail | 135 kHz | 154 kHz | 165 kHz | 172 kHz | 193 kHz |
| replace.random | 167 kHz | 197 kHz | 165 kHz | 98.4 kHz | 45.8 kHz |
| frame | 726 kHz | 820 kHz | 583 kHz | 557 kHz | 492 kHz |
| frame.head | 474 kHz | 522 kHz | 261 kHz | 249 kHz | 199 kHz |
| frame.middle | 762 kHz | 900 kHz | 884 kHz | 950 kHz | 873 kHz |
| frame.tail | 953 kHz | 1.19 MHz | 1.09 MHz | 1.13 MHz | 1.09 MHz |
| frame.random | 1.17 MHz | 1.14 MHz | 1.15 MHz | 915 kHz | 984 kHz |

### Mean measured calls per run

| Method / measurement | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| apply.average | 24 | 24 | 24 | 24 | 24 |
| insert | 18.4 | 100.4 | 918.8 | 9,095.4 | 90,839.4 |
| remove | 8 | 8 | 8 | 8 | 8 |
| replace | 8 | 8 | 8 | 8 | 8 |
| frame | 8 | 8 | 8 | 8 | 8 |

### Cold paths before compaction

| Method / measurement | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| footage | 8.7 µs | 19 µs | 12.3 µs | 11 µs | 14.1 µs |
| sequence | 20.6 µs | 45.4 µs | 198 µs | 1.52 ms | 15.2 ms |

### Cold paths after compaction

| Method / measurement | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| project | 53.2 µs | 65.1 µs | 179 µs | 1.38 ms | 20.2 ms |
| merge | 12.7 µs | 49.9 µs | 232 µs | 2.08 ms | 24.7 ms |
| footage | 6.68 µs | 7.28 µs | 5.54 µs | 10.2 µs | 22.3 µs |

### Retained state and snapshot

| Method / measurement | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Causal entries before | 90 | 182 | 1101.2 | 10272.8 | 101922.8 |
| Causal entries after | 10 | 100 | 1000 | 10000 | 100000 |
| Frames before | 100 | 100 | 100 | 100 | 100 |
| Frames after | 100 | 100 | 100 | 100 | 100 |
| Library memory before | 11.6 kB | 23.8 kB | 112 kB | 1.02 MB | 11.5 MB |
| Library memory after | 5.6 kB | 15.2 kB | 103 kB | 1.04 MB | 11 MB |
| Sequence Cues | 58.2 B | 343 B | 3.04 kB | 29.9 kB | 298 kB |
| Sequence MessagePack | 106 B | 513 B | 4.96 kB | 50 kB | 504 kB |
| Sequence MessagePack + gzip | 127 B | 440 B | 2.92 kB | 25.3 kB | 225 kB |

### Gossip since the previous roundtrip

| Method / measurement | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Messages | 86.4 | 168.4 | 989.2 | 9167.2 | 90910.8 |
| Mean Cues / message | 12 B | 10.1 B | 8.44 B | 8.64 B | 9.01 B |
| Mean MessagePack / message | 51.2 B | 49.8 B | 49.3 B | 49.6 B | 50.1 B |
| Mean MessagePack + gzip / message | 71.6 B | 70.3 B | 70.1 B | 70.6 B | 71.1 B |

## Scale down

### Hot paths since the previous roundtrip

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| apply.average | 1.43 kHz | 71.5 kHz | 178 kHz | 298 kHz | 299 kHz |
| apply.concurrent | 15 kHz | 263 kHz | 291 kHz | 327 kHz | 335 kHz |
| apply.insert | 6.56 kHz | 56.4 kHz | 208 kHz | 365 kHz | 348 kHz |
| apply.insert.concurrent | 394 kHz | 516 kHz | 545 kHz | 598 kHz | 502 kHz |
| apply.insert.head | 1.67 kHz | 15.9 kHz | 78.5 kHz | 207 kHz | 218 kHz |
| apply.insert.concurrent.head | 329 kHz | 487 kHz | 517 kHz | 585 kHz | 489 kHz |
| apply.insert.middle | 358 kHz | 377 kHz | 463 kHz | 430 kHz | 442 kHz |
| apply.insert.concurrent.middle | 478 kHz | 520 kHz | 537 kHz | 596 kHz | 477 kHz |
| apply.insert.tail | 404 kHz | 423 kHz | 553 kHz | 518 kHz | 461 kHz |
| apply.insert.concurrent.tail | 367 kHz | 564 kHz | 555 kHz | 584 kHz | 501 kHz |
| apply.insert.random | 342 kHz | 499 kHz | 564 kHz | 547 kHz | 429 kHz |
| apply.insert.concurrent.random | 538 kHz | 567 kHz | 579 kHz | 635 kHz | 562 kHz |
| apply.remove | 7.7 kHz | 154 kHz | 252 kHz | 274 kHz | 313 kHz |
| apply.remove.concurrent | 8.57 kHz | 238 kHz | 303 kHz | 286 kHz | 353 kHz |
| apply.remove.head | 188 kHz | 218 kHz | 259 kHz | 276 kHz | 309 kHz |
| apply.remove.concurrent.head | 305 kHz | 281 kHz | 339 kHz | 355 kHz | 335 kHz |
| apply.remove.middle | 237 kHz | 271 kHz | 345 kHz | 266 kHz | 344 kHz |
| apply.remove.concurrent.middle | 76.9 kHz | 217 kHz | 349 kHz | 216 kHz | 305 kHz |
| apply.remove.tail | 215 kHz | 276 kHz | 357 kHz | 422 kHz | 350 kHz |
| apply.remove.concurrent.tail | 327 kHz | 317 kHz | 391 kHz | 373 kHz | 384 kHz |
| apply.remove.random | 2.01 kHz | 101 kHz | 161 kHz | 275 kHz | 276 kHz |
| apply.remove.concurrent.random | 3.61 kHz | 225 kHz | 223 kHz | 290 kHz | 419 kHz |
| apply.replace | 289 Hz | 27.6 kHz | 73 kHz | 221 kHz | 203 kHz |
| apply.replace.concurrent | 13 kHz | 196 kHz | 198 kHz | 255 kHz | 243 kHz |
| apply.replace.head | 226 Hz | 11.1 kHz | 36.4 kHz | 140 kHz | 131 kHz |
| apply.replace.concurrent.head | 188 kHz | 190 kHz | 191 kHz | 230 kHz | 215 kHz |
| apply.replace.middle | 303 Hz | 119 kHz | 114 kHz | 222 kHz | 210 kHz |
| apply.replace.concurrent.middle | 230 kHz | 206 kHz | 250 kHz | 230 kHz | 185 kHz |
| apply.replace.tail | 302 Hz | 130 kHz | 111 kHz | 260 kHz | 234 kHz |
| apply.replace.concurrent.tail | 209 kHz | 232 kHz | 274 kHz | 249 kHz | 240 kHz |
| apply.replace.random | 1.46 kHz | 87.6 kHz | 121 kHz | 396 kHz | 343 kHz |
| apply.replace.concurrent.random | 3.41 kHz | 212 kHz | 162 kHz | 392 kHz | 477 kHz |
| insert | 623 kHz | 683 kHz | 589 kHz | 645 kHz | 528 kHz |
| insert.head | 256 kHz | 358 kHz | 431 kHz | 527 kHz | 498 kHz |
| insert.middle | 291 kHz | 422 kHz | 560 kHz | 539 kHz | 544 kHz |
| insert.tail | 269 kHz | 417 kHz | 580 kHz | 609 kHz | 543 kHz |
| insert.random | 641 kHz | 687 kHz | 671 kHz | 714 kHz | 543 kHz |
| remove | 4.04 kHz | 34.1 kHz | 188 kHz | 237 kHz | 290 kHz |
| remove.head | 6.66 kHz | 144 kHz | 208 kHz | 254 kHz | 311 kHz |
| remove.middle | 5.89 kHz | 94.8 kHz | 211 kHz | 243 kHz | 297 kHz |
| remove.tail | 7.38 kHz | 145 kHz | 222 kHz | 268 kHz | 290 kHz |
| remove.random | 3.77 kHz | 31.5 kHz | 184 kHz | 224 kHz | 285 kHz |
| replace | 15.1 kHz | 141 kHz | 183 kHz | 186 kHz | 196 kHz |
| replace.head | 114 kHz | 143 kHz | 173 kHz | 187 kHz | 192 kHz |
| replace.middle | 121 kHz | 157 kHz | 208 kHz | 191 kHz | 179 kHz |
| replace.tail | 130 kHz | 157 kHz | 226 kHz | 192 kHz | 193 kHz |
| replace.random | 4.17 kHz | 124 kHz | 150 kHz | 207 kHz | 241 kHz |
| frame | 467 kHz | 484 kHz | 764 kHz | 877 kHz | 896 kHz |
| frame.head | 264 kHz | 225 kHz | 433 kHz | 553 kHz | 618 kHz |
| frame.middle | 666 kHz | 721 kHz | 873 kHz | 1.05 MHz | 960 kHz |
| frame.tail | 698 kHz | 861 kHz | 1.21 MHz | 1.22 MHz | 1.05 MHz |
| frame.random | 553 kHz | 835 kHz | 1.2 MHz | 1.09 MHz | 1.22 MHz |

### Mean measured calls per run

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| apply.average | 24 | 24 | 24 | 24 | 24 |
| insert | 760.2 | 968.2 | 14.4 | 16.2 | 9 |
| remove | 91.8 | 85.4 | 92.8 | 21.2 | 18.6 |
| replace | 8 | 8 | 8 | 8 | 8 |
| frame | 8 | 8 | 8 | 8 | 8 |

### Cold paths before compaction

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| footage | 10.9 µs | 8.82 µs | 8.6 µs | 8.28 µs | 7.18 µs |
| sequence | 13.2 ms | 1.18 ms | 113 µs | 27.1 µs | 14 µs |

### Cold paths after compaction

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| project | 1.31 ms | 170 µs | 59.5 µs | 49.5 µs | 46.8 µs |
| merge | 2.31 ms | 210 µs | 32.7 µs | 13.1 µs | 7.02 µs |
| footage | 10.9 µs | 4.32 µs | 4.22 µs | 4.12 µs | 3 µs |

### Retained state and snapshot

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Causal entries before | 194424.2 | 21012.6 | 2010.4 | 299.8 | 98 |
| Causal entries after | 10000 | 1000 | 100 | 10 | 1 |
| Frames before | 100 | 100 | 100 | 100 | 100 |
| Frames after | 100 | 100 | 100 | 100 | 100 |
| Library memory before | 15.2 MB | 2.8 MB | 660 kB | 461 kB | 446 kB |
| Library memory after | 1.42 MB | 596 kB | 446 kB | 437 kB | 436 kB |
| Sequence Cues | 38.9 kB | 3.04 kB | 412 B | 49.8 B | 17 B |
| Sequence MessagePack | 61.1 kB | 8.08 kB | 953 B | 138 B | 60 B |
| Sequence MessagePack + gzip | 23.2 kB | 3.04 kB | 487 B | 137 B | 81 B |

### Gossip since the previous roundtrip

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Messages | 999.8 | 1194.4 | 255.8 | 112 | 98.2 |
| Mean Cues / message | 784 B | 57.7 B | 29.7 B | 16.9 B | 12 B |
| Mean MessagePack / message | 826 B | 101 B | 68.4 B | 57.1 B | 52.1 B |
| Mean MessagePack + gzip / message | 407 B | 95.2 B | 88.2 B | 77.3 B | 72.5 B |

Measured on Node.js 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. The constructor is timed only while replacing the previous instance with its compacted Sequence. Transport, benchmark verification, encoding and explicit JS process garbage collection are outside API timings. Memory covers one owner and its runtime, including array slots; referenced application payload contents are excluded, except text code units.
