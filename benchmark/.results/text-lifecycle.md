# text lifecycle

31 December 2026, 01:48 UTC · Local run

Scale: surviving positive Insertions in both directions. Actual retained history is recorded separately.
Application validation, optional attachments and batchFor: disabled.
Times and rates are means of independent runs.

## Scale up

### Hot paths since the previous roundtrip

| Method / measurement | 10 | 100 | 1000 | 10000 |
| :--- | ---: | ---: | ---: | ---: |
| apply.average | 243 kHz | 277 kHz | 165 kHz | 43.7 kHz |
| apply.concurrent | 321 kHz | 308 kHz | 147 kHz | 25.5 kHz |
| apply.insert | 203 kHz | 278 kHz | 235 kHz | 242 kHz |
| apply.insert.concurrent | 395 kHz | 352 kHz | 173 kHz | 111 kHz |
| apply.insert.head | 118 kHz | 234 kHz | 246 kHz | 256 kHz |
| apply.insert.concurrent.head | 362 kHz | 324 kHz | 135 kHz | 99.9 kHz |
| apply.insert.middle | 296 kHz | 307 kHz | 240 kHz | 234 kHz |
| apply.insert.concurrent.middle | 422 kHz | 388 kHz | 183 kHz | 125 kHz |
| apply.insert.tail | 242 kHz | 318 kHz | 234 kHz | 276 kHz |
| apply.insert.concurrent.tail | 382 kHz | 335 kHz | 284 kHz | 269 kHz |
| apply.insert.random | 313 kHz | 301 kHz | 230 kHz | 228 kHz |
| apply.insert.concurrent.random | 435 kHz | 392 kHz | 189 kHz | 124 kHz |
| apply.remove | 267 kHz | 318 kHz | 251 kHz | 271 kHz |
| apply.remove.concurrent | 377 kHz | 426 kHz | 349 kHz | 332 kHz |
| apply.remove.head | 260 kHz | 311 kHz | 244 kHz | 272 kHz |
| apply.remove.concurrent.head | 340 kHz | 440 kHz | 383 kHz | 332 kHz |
| apply.remove.middle | 250 kHz | 317 kHz | 275 kHz | 301 kHz |
| apply.remove.concurrent.middle | 391 kHz | 440 kHz | 377 kHz | 314 kHz |
| apply.remove.tail | 286 kHz | 315 kHz | 261 kHz | 296 kHz |
| apply.remove.concurrent.tail | 513 kHz | 450 kHz | 321 kHz | 361 kHz |
| apply.remove.random | 346 kHz | 338 kHz | 229 kHz | 228 kHz |
| apply.remove.concurrent.random | 334 kHz | 404 kHz | 333 kHz | 345 kHz |
| apply.replace | 160 kHz | 201 kHz | 155 kHz | 166 kHz |
| apply.replace.concurrent | 243 kHz | 221 kHz | 96.5 kHz | 12.8 kHz |
| apply.replace.head | 132 kHz | 176 kHz | 152 kHz | 163 kHz |
| apply.replace.concurrent.head | 259 kHz | 193 kHz | 109 kHz | 66.6 kHz |
| apply.replace.middle | 157 kHz | 205 kHz | 165 kHz | 171 kHz |
| apply.replace.concurrent.middle | 251 kHz | 252 kHz | 105 kHz | 115 kHz |
| apply.replace.tail | 196 kHz | 217 kHz | 153 kHz | 182 kHz |
| apply.replace.concurrent.tail | 273 kHz | 222 kHz | 127 kHz | 48.2 kHz |
| apply.replace.random | 178 kHz | 214 kHz | 151 kHz | 152 kHz |
| apply.replace.concurrent.random | 234 kHz | 239 kHz | 127 kHz | 21.7 kHz |
| insert | 322 kHz | 323 kHz | 240 kHz | 269 kHz |
| insert.head | 362 kHz | 349 kHz | 241 kHz | 276 kHz |
| insert.middle | 279 kHz | 306 kHz | 245 kHz | 273 kHz |
| insert.tail | 336 kHz | 314 kHz | 274 kHz | 341 kHz |
| insert.random | 335 kHz | 332 kHz | 211 kHz | 220 kHz |
| remove | 263 kHz | 254 kHz | 211 kHz | 211 kHz |
| remove.head | 267 kHz | 247 kHz | 216 kHz | 210 kHz |
| remove.middle | 239 kHz | 269 kHz | 224 kHz | 239 kHz |
| remove.tail | 280 kHz | 274 kHz | 217 kHz | 214 kHz |
| remove.random | 273 kHz | 244 kHz | 190 kHz | 191 kHz |
| replace | 183 kHz | 185 kHz | 153 kHz | 142 kHz |
| replace.head | 199 kHz | 172 kHz | 152 kHz | 146 kHz |
| replace.middle | 168 kHz | 187 kHz | 161 kHz | 133 kHz |
| replace.tail | 189 kHz | 194 kHz | 154 kHz | 156 kHz |
| replace.random | 189 kHz | 201 kHz | 146 kHz | 141 kHz |
| frame | 644 kHz | 695 kHz | 488 kHz | 574 kHz |
| frame.head | 422 kHz | 519 kHz | 409 kHz | 496 kHz |
| frame.middle | 844 kHz | 776 kHz | 611 kHz | 837 kHz |
| frame.tail | 1.07 MHz | 957 kHz | 602 kHz | 954 kHz |
| frame.random | 982 kHz | 691 kHz | 417 kHz | 376 kHz |

### Mean measured calls per run

| Method / measurement | 10 | 100 | 1000 | 10000 |
| :--- | ---: | ---: | ---: | ---: |
| apply.average | 24 | 148.8 | 1,444.8 | 14,097.6 |
| insert | 16 | 99.2 | 963.2 | 9,398.4 |
| remove | 14.2 | 53.6 | 490.4 | 4,702.8 |
| replace | 8 | 49.6 | 481.6 | 4,699.2 |
| frame | 8 | 28.8 | 244.8 | 2,353.6 |

### Cold paths before compaction

| Method / measurement | 10 | 100 | 1000 | 10000 |
| :--- | ---: | ---: | ---: | ---: |
| footage | 5.96 µs | 16.4 µs | 128 µs | 966 µs |
| attachments | 1.66 µs | 2.38 µs | 2.76 µs | 3.6 µs |
| sequence | 42.5 µs | 223 µs | 2.25 ms | 16.9 ms |

### Cold paths after compaction

| Method / measurement | 10 | 100 | 1000 | 10000 |
| :--- | ---: | ---: | ---: | ---: |
| project | 92 µs | 309 µs | 4.93 ms | 508 ms |
| merge | 72.8 µs | 422 µs | 6.83 ms | 537 ms |
| footage | 4.22 µs | 12.3 µs | 613 µs | 1.6 ms |
| attachments | 1.1 µs | 1.4 µs | 3.66 µs | 5.42 µs |

### Retained state and snapshot

| Method / measurement | 10 | 100 | 1000 | 10000 |
| :--- | ---: | ---: | ---: | ---: |
| Causal entries before | 76.2 | 507.2 | 4669.6 | 45203.8 |
| Causal entries after | 76.2 | 507.2 | 4669.6 | 45203.8 |
| Frames before | 10.8 | 106 | 1060.4 | 10455.2 |
| Frames after | 10.8 | 106 | 1060.4 | 10455.2 |
| Library memory before | 44.5 kB | 101 kB | 715 kB | 6.24 MB |
| Library memory after | 47.1 kB | 122 kB | 848 kB | 7.96 MB |
| Sequence Cues | 233 B | 1.9 kB | 19.5 kB | 217 kB |
| Sequence MessagePack | 283 B | 2.06 kB | 20.7 kB | 229 kB |
| Sequence MessagePack + gzip | 306 B | 1.7 kB | 15.6 kB | 150 kB |

### Gossip since the previous roundtrip

| Method / measurement | 10 | 100 | 1000 | 10000 |
| :--- | ---: | ---: | ---: | ---: |
| Messages | 62.2 | 351.2 | 3380 | 32898 |
| Mean Cues / message | 13.2 B | 14.9 B | 16 B | 17 B |
| Mean MessagePack / message | 53.3 B | 55.2 B | 56.3 B | 57.3 B |
| Mean MessagePack + gzip / message | 73.4 B | 75.4 B | 76.6 B | 77.6 B |

## Scale down

### Hot paths since the previous roundtrip

| Method / measurement | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: |
| apply.average | 113 kHz | 155 kHz | 242 kHz | 148 kHz |
| apply.concurrent | 108 kHz | 145 kHz | 235 kHz | 143 kHz |
| apply.insert | 143 kHz | 219 kHz | 257 kHz | 142 kHz |
| apply.insert.concurrent | 82.3 kHz | 138 kHz | 265 kHz | 222 kHz |
| apply.insert.head | 209 kHz | 218 kHz | 217 kHz | 74 kHz |
| apply.insert.concurrent.head | 162 kHz | 119 kHz | 244 kHz | 214 kHz |
| apply.insert.middle | 202 kHz | 235 kHz | 305 kHz | 188 kHz |
| apply.insert.concurrent.middle | 61.6 kHz | 150 kHz | 271 kHz | 290 kHz |
| apply.insert.tail | 129 kHz | 209 kHz | 252 kHz | 234 kHz |
| apply.insert.concurrent.tail | 225 kHz | 292 kHz | 373 kHz | 326 kHz |
| apply.insert.random | 201 kHz | 226 kHz | 290 kHz | 259 kHz |
| apply.insert.concurrent.random | 135 kHz | 151 kHz | 263 kHz | 203 kHz |
| apply.remove | 256 kHz | 276 kHz | 350 kHz | 273 kHz |
| apply.remove.concurrent | 316 kHz | 364 kHz | 484 kHz | 380 kHz |
| apply.remove.head | 272 kHz | 268 kHz | 360 kHz | 270 kHz |
| apply.remove.concurrent.head | 311 kHz | 401 kHz | 457 kHz | 357 kHz |
| apply.remove.middle | 305 kHz | 311 kHz | 353 kHz | 312 kHz |
| apply.remove.concurrent.middle | 361 kHz | 397 kHz | 524 kHz | 508 kHz |
| apply.remove.tail | 295 kHz | 298 kHz | 383 kHz | 274 kHz |
| apply.remove.concurrent.tail | 300 kHz | 346 kHz | 492 kHz | 464 kHz |
| apply.remove.random | 192 kHz | 239 kHz | 317 kHz | 258 kHz |
| apply.remove.concurrent.random | 301 kHz | 332 kHz | 482 kHz | 320 kHz |
| apply.replace | 149 kHz | 166 kHz | 209 kHz | 136 kHz |
| apply.replace.concurrent | 108 kHz | 113 kHz | 180 kHz | 88.5 kHz |
| apply.replace.head | 153 kHz | 165 kHz | 198 kHz | 132 kHz |
| apply.replace.concurrent.head | 100 kHz | 104 kHz | 191 kHz | 160 kHz |
| apply.replace.middle | 176 kHz | 185 kHz | 232 kHz | 173 kHz |
| apply.replace.concurrent.middle | 104 kHz | 138 kHz | 208 kHz | 76.6 kHz |
| apply.replace.tail | 151 kHz | 174 kHz | 211 kHz | 147 kHz |
| apply.replace.concurrent.tail | 118 kHz | 148 kHz | 218 kHz | 96.3 kHz |
| apply.replace.random | 128 kHz | 145 kHz | 200 kHz | 163 kHz |
| apply.replace.concurrent.random | 117 kHz | 130 kHz | 186 kHz | 109 kHz |
| insert | 122 kHz | 198 kHz | 306 kHz | 129 kHz |
| insert.head | 271 kHz | 286 kHz | 367 kHz | 102 kHz |
| insert.middle | 219 kHz | 239 kHz | 321 kHz | 253 kHz |
| insert.tail | 126 kHz | 230 kHz | 300 kHz | 252 kHz |
| insert.random | 178 kHz | 178 kHz | 295 kHz | 286 kHz |
| remove | 235 kHz | 256 kHz | 355 kHz | 283 kHz |
| remove.head | 231 kHz | 246 kHz | 357 kHz | 280 kHz |
| remove.middle | 280 kHz | 295 kHz | 384 kHz | 272 kHz |
| remove.tail | 259 kHz | 298 kHz | 380 kHz | 326 kHz |
| remove.random | 192 kHz | 215 kHz | 314 kHz | 276 kHz |
| replace | 144 kHz | 161 kHz | 226 kHz | 161 kHz |
| replace.head | 136 kHz | 166 kHz | 205 kHz | 142 kHz |
| replace.middle | 158 kHz | 195 kHz | 261 kHz | 189 kHz |
| replace.tail | 156 kHz | 172 kHz | 237 kHz | 159 kHz |
| replace.random | 131 kHz | 132 kHz | 211 kHz | 172 kHz |
| frame | 645 kHz | 719 kHz | 1.07 MHz | 1.04 MHz |
| frame.head | 642 kHz | 807 kHz | 919 kHz | 620 kHz |
| frame.middle | 1.03 MHz | 1.17 MHz | 1.55 MHz | 1.42 MHz |
| frame.tail | 1.18 MHz | 1.39 MHz | 1.77 MHz | 1.61 MHz |
| frame.random | 358 kHz | 424 kHz | 909 kHz | 1.34 MHz |

### Mean measured calls per run

| Method / measurement | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: |
| apply.average | 56,740.8 | 5,400 | 552 | 72 |
| insert | 18,915.2 | 1,800 | 186 | 25 |
| remove | 47,284 | 4,500 | 460 | 58 |
| replace | 18,913.6 | 1,800 | 184 | 24 |
| frame | 9,460.8 | 904 | 96 | 16 |

### Cold paths before compaction

| Method / measurement | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: |
| footage | 1.22 ms | 381 µs | 228 µs | 9.92 µs |
| attachments | 4.14 µs | 2.8 µs | 2.42 µs | 4.18 µs |
| sequence | 151 ms | 127 ms | 106 ms | 114 ms |

### Cold paths after compaction

| Method / measurement | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: |
| project | 1.81 s | 1.73 s | 1.65 s | 1.96 s |
| merge | 1.74 s | 1.78 s | 1.66 s | 1.95 s |
| footage | 535 µs | 249 µs | 188 µs | 14.2 µs |
| attachments | 6.18 µs | 2.68 µs | 2.56 µs | 3.76 µs |

### Retained state and snapshot

| Method / measurement | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: |
| Causal entries before | 224884.6 | 241984.6 | 243734.6 | 243961.6 |
| Causal entries after | 224884.6 | 241984.6 | 243734.6 | 243961.6 |
| Frames before | 1000 | 100 | 10 | 1 |
| Frames after | 1000 | 100 | 10 | 1 |
| Library memory before | 32.8 MB | 40.1 MB | 43.1 MB | 43.3 MB |
| Library memory after | 40 MB | 43.1 MB | 43.3 MB | 43.3 MB |
| Sequence Cues | 1.06 MB | 1.13 MB | 1.14 MB | 1.14 MB |
| Sequence MessagePack | 1.06 MB | 1.13 MB | 1.14 MB | 1.14 MB |
| Sequence MessagePack + gzip | 713 kB | 764 kB | 768 kB | 769 kB |

### Gossip since the previous roundtrip

| Method / measurement | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: |
| Messages | 141853.6 | 13500 | 1382 | 179 |
| Mean Cues / message | 18.8 B | 17.1 B | 16.6 B | 14.9 B |
| Mean MessagePack / message | 58.7 B | 57 B | 56.4 B | 54.8 B |
| Mean MessagePack + gzip / message | 79.3 B | 77.3 B | 76.8 B | 74.8 B |

Measured on Node.js 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. The constructor is timed only while replacing the previous instance with its compacted Sequence. Transport, benchmark verification, encoding and explicit JS process garbage collection are outside API timings. Memory covers one owner and its runtime, including array slots; referenced application payload contents are excluded, except text code units.
