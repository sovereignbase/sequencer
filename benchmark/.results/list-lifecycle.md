# list lifecycle

31 December 2026, 01:44 UTC · Local run

Scale: surviving positive Insertions in both directions. Actual retained history is recorded separately.
Application validation, optional attachments and batchFor: disabled.
Times and rates are means of independent runs.

## Scale up

### Hot paths since the previous roundtrip

| Method / measurement | 10 | 100 | 1000 | 10000 |
| :--- | ---: | ---: | ---: | ---: |
| apply.average | 224 kHz | 223 kHz | 182 kHz | 97.7 kHz |
| apply.concurrent | 287 kHz | 226 kHz | 177 kHz | 84 kHz |
| apply.insert | 188 kHz | 248 kHz | 243 kHz | 218 kHz |
| apply.insert.concurrent | 314 kHz | 231 kHz | 239 kHz | 181 kHz |
| apply.insert.head | 110 kHz | 216 kHz | 216 kHz | 212 kHz |
| apply.insert.concurrent.head | 260 kHz | 228 kHz | 211 kHz | 188 kHz |
| apply.insert.middle | 269 kHz | 250 kHz | 266 kHz | 227 kHz |
| apply.insert.concurrent.middle | 331 kHz | 265 kHz | 244 kHz | 177 kHz |
| apply.insert.tail | 229 kHz | 266 kHz | 255 kHz | 259 kHz |
| apply.insert.concurrent.tail | 377 kHz | 222 kHz | 299 kHz | 252 kHz |
| apply.insert.random | 264 kHz | 274 kHz | 250 kHz | 199 kHz |
| apply.insert.concurrent.random | 356 kHz | 253 kHz | 252 kHz | 179 kHz |
| apply.remove | 265 kHz | 285 kHz | 231 kHz | 241 kHz |
| apply.remove.concurrent | 369 kHz | 338 kHz | 333 kHz | 276 kHz |
| apply.remove.head | 254 kHz | 269 kHz | 257 kHz | 248 kHz |
| apply.remove.concurrent.head | 327 kHz | 402 kHz | 348 kHz | 249 kHz |
| apply.remove.middle | 249 kHz | 297 kHz | 234 kHz | 261 kHz |
| apply.remove.concurrent.middle | 447 kHz | 372 kHz | 334 kHz | 279 kHz |
| apply.remove.tail | 258 kHz | 295 kHz | 260 kHz | 270 kHz |
| apply.remove.concurrent.tail | 452 kHz | 322 kHz | 375 kHz | 293 kHz |
| apply.remove.random | 312 kHz | 284 kHz | 240 kHz | 200 kHz |
| apply.remove.concurrent.random | 303 kHz | 318 kHz | 338 kHz | 298 kHz |
| apply.replace | 144 kHz | 167 kHz | 158 kHz | 150 kHz |
| apply.replace.concurrent | 224 kHz | 169 kHz | 119 kHz | 64.3 kHz |
| apply.replace.head | 117 kHz | 155 kHz | 149 kHz | 150 kHz |
| apply.replace.concurrent.head | 220 kHz | 140 kHz | 149 kHz | 112 kHz |
| apply.replace.middle | 150 kHz | 174 kHz | 170 kHz | 157 kHz |
| apply.replace.concurrent.middle | 222 kHz | 196 kHz | 107 kHz | 129 kHz |
| apply.replace.tail | 174 kHz | 175 kHz | 164 kHz | 162 kHz |
| apply.replace.concurrent.tail | 230 kHz | 191 kHz | 112 kHz | 70 kHz |
| apply.replace.random | 147 kHz | 174 kHz | 149 kHz | 135 kHz |
| apply.replace.concurrent.random | 229 kHz | 177 kHz | 145 kHz | 68.4 kHz |
| insert | 340 kHz | 272 kHz | 235 kHz | 241 kHz |
| insert.head | 318 kHz | 288 kHz | 237 kHz | 261 kHz |
| insert.middle | 315 kHz | 253 kHz | 250 kHz | 230 kHz |
| insert.tail | 428 kHz | 291 kHz | 293 kHz | 310 kHz |
| insert.random | 346 kHz | 285 kHz | 223 kHz | 195 kHz |
| remove | 294 kHz | 197 kHz | 209 kHz | 178 kHz |
| remove.head | 310 kHz | 216 kHz | 220 kHz | 164 kHz |
| remove.middle | 270 kHz | 190 kHz | 218 kHz | 212 kHz |
| remove.tail | 277 kHz | 201 kHz | 213 kHz | 182 kHz |
| remove.random | 283 kHz | 207 kHz | 190 kHz | 163 kHz |
| replace | 170 kHz | 143 kHz | 157 kHz | 127 kHz |
| replace.head | 184 kHz | 145 kHz | 154 kHz | 124 kHz |
| replace.middle | 143 kHz | 157 kHz | 166 kHz | 127 kHz |
| replace.tail | 197 kHz | 160 kHz | 164 kHz | 150 kHz |
| replace.random | 205 kHz | 157 kHz | 147 kHz | 118 kHz |
| frame | 1.05 MHz | 642 kHz | 542 kHz | 599 kHz |
| frame.head | 689 kHz | 468 kHz | 518 kHz | 557 kHz |
| frame.middle | 1.13 MHz | 752 kHz | 716 kHz | 953 kHz |
| frame.tail | 1.56 MHz | 947 kHz | 688 kHz | 1.11 MHz |
| frame.random | 1.25 MHz | 605 kHz | 403 kHz | 347 kHz |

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
| footage | 4.36 µs | 14.7 µs | 149 µs | 1.3 ms |
| attachments | 1.18 µs | 1.94 µs | 2.8 µs | 3.92 µs |
| sequence | 38.9 µs | 195 µs | 2.11 ms | 26.5 ms |

### Cold paths after compaction

| Method / measurement | 10 | 100 | 1000 | 10000 |
| :--- | ---: | ---: | ---: | ---: |
| project | 71.4 µs | 301 µs | 4.51 ms | 751 ms |
| merge | 66.4 µs | 570 µs | 6.19 ms | 563 ms |
| footage | 2.64 µs | 8.86 µs | 58.9 µs | 1.09 ms |
| attachments | 800 ns | 1.3 µs | 2.78 µs | 5.3 µs |

### Retained state and snapshot

| Method / measurement | 10 | 100 | 1000 | 10000 |
| :--- | ---: | ---: | ---: | ---: |
| Causal entries before | 76.2 | 507.2 | 4669.6 | 45203.8 |
| Causal entries after | 76.2 | 507.2 | 4669.6 | 45203.8 |
| Frames before | 10.8 | 106 | 1060.4 | 10455.2 |
| Frames after | 10.8 | 106 | 1060.4 | 10455.2 |
| Library memory before | 46.5 kB | 104 kB | 721 kB | 6.28 MB |
| Library memory after | 49.3 kB | 125 kB | 847 kB | 8.08 MB |
| Sequence Cues | 233 B | 1.9 kB | 19.5 kB | 217 kB |
| Sequence MessagePack | 284 B | 2.17 kB | 22.8 kB | 249 kB |
| Sequence MessagePack + gzip | 307 B | 1.8 kB | 16.9 kB | 166 kB |

### Gossip since the previous roundtrip

| Method / measurement | 10 | 100 | 1000 | 10000 |
| :--- | ---: | ---: | ---: | ---: |
| Messages | 62.2 | 351.2 | 3380 | 32898 |
| Mean Cues / message | 13.2 B | 15 B | 16 B | 17 B |
| Mean MessagePack / message | 53.3 B | 55.9 B | 57.7 B | 58.7 B |
| Mean MessagePack + gzip / message | 73.5 B | 76.3 B | 78.1 B | 79.2 B |

## Scale down

### Hot paths since the previous roundtrip

| Method / measurement | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: |
| apply.average | 146 kHz | 130 kHz | 174 kHz | 191 kHz |
| apply.concurrent | 148 kHz | 92.1 kHz | 154 kHz | 209 kHz |
| apply.insert | 163 kHz | 247 kHz | 208 kHz | 165 kHz |
| apply.insert.concurrent | 166 kHz | 56.4 kHz | 169 kHz | 249 kHz |
| apply.insert.head | 208 kHz | 250 kHz | 161 kHz | 87.4 kHz |
| apply.insert.concurrent.head | 258 kHz | 40.9 kHz | 152 kHz | 213 kHz |
| apply.insert.middle | 200 kHz | 270 kHz | 243 kHz | 233 kHz |
| apply.insert.concurrent.middle | 171 kHz | 42.7 kHz | 175 kHz | 261 kHz |
| apply.insert.tail | 164 kHz | 231 kHz | 207 kHz | 235 kHz |
| apply.insert.concurrent.tail | 189 kHz | 326 kHz | 302 kHz | 273 kHz |
| apply.insert.random | 190 kHz | 244 kHz | 259 kHz | 293 kHz |
| apply.insert.concurrent.random | 203 kHz | 70.9 kHz | 176 kHz | 271 kHz |
| apply.remove | 239 kHz | 268 kHz | 273 kHz | 286 kHz |
| apply.remove.concurrent | 290 kHz | 399 kHz | 394 kHz | 351 kHz |
| apply.remove.head | 259 kHz | 303 kHz | 279 kHz | 239 kHz |
| apply.remove.concurrent.head | 280 kHz | 446 kHz | 374 kHz | 366 kHz |
| apply.remove.middle | 267 kHz | 291 kHz | 276 kHz | 356 kHz |
| apply.remove.concurrent.middle | 318 kHz | 421 kHz | 422 kHz | 370 kHz |
| apply.remove.tail | 269 kHz | 325 kHz | 290 kHz | 359 kHz |
| apply.remove.concurrent.tail | 286 kHz | 377 kHz | 392 kHz | 336 kHz |
| apply.remove.random | 190 kHz | 232 kHz | 261 kHz | 291 kHz |
| apply.remove.concurrent.random | 281 kHz | 364 kHz | 395 kHz | 409 kHz |
| apply.replace | 144 kHz | 182 kHz | 164 kHz | 179 kHz |
| apply.replace.concurrent | 135 kHz | 93.4 kHz | 118 kHz | 149 kHz |
| apply.replace.head | 147 kHz | 184 kHz | 151 kHz | 149 kHz |
| apply.replace.concurrent.head | 144 kHz | 55.9 kHz | 135 kHz | 190 kHz |
| apply.replace.middle | 146 kHz | 197 kHz | 175 kHz | 203 kHz |
| apply.replace.concurrent.middle | 135 kHz | 169 kHz | 134 kHz | 138 kHz |
| apply.replace.tail | 153 kHz | 189 kHz | 177 kHz | 185 kHz |
| apply.replace.concurrent.tail | 147 kHz | 166 kHz | 170 kHz | 175 kHz |
| apply.replace.random | 135 kHz | 163 kHz | 161 kHz | 196 kHz |
| apply.replace.concurrent.random | 149 kHz | 125 kHz | 131 kHz | 190 kHz |
| insert | 46.9 kHz | 281 kHz | 248 kHz | 147 kHz |
| insert.head | 247 kHz | 324 kHz | 305 kHz | 107 kHz |
| insert.middle | 211 kHz | 284 kHz | 232 kHz | 260 kHz |
| insert.tail | 14.2 kHz | 371 kHz | 267 kHz | 281 kHz |
| insert.random | 179 kHz | 216 kHz | 238 kHz | 260 kHz |
| remove | 222 kHz | 289 kHz | 279 kHz | 266 kHz |
| remove.head | 220 kHz | 305 kHz | 282 kHz | 292 kHz |
| remove.middle | 245 kHz | 314 kHz | 283 kHz | 284 kHz |
| remove.tail | 255 kHz | 318 kHz | 308 kHz | 300 kHz |
| remove.random | 185 kHz | 237 kHz | 251 kHz | 230 kHz |
| replace | 139 kHz | 171 kHz | 183 kHz | 159 kHz |
| replace.head | 131 kHz | 160 kHz | 178 kHz | 156 kHz |
| replace.middle | 156 kHz | 191 kHz | 202 kHz | 174 kHz |
| replace.tail | 144 kHz | 202 kHz | 184 kHz | 154 kHz |
| replace.random | 129 kHz | 168 kHz | 173 kHz | 179 kHz |
| frame | 689 kHz | 1.01 MHz | 1.07 MHz | 1.13 MHz |
| frame.head | 719 kHz | 1.15 MHz | 1.08 MHz | 748 kHz |
| frame.middle | 1.13 MHz | 1.54 MHz | 1.34 MHz | 1.6 MHz |
| frame.tail | 1.32 MHz | 1.69 MHz | 1.43 MHz | 1.72 MHz |
| frame.random | 363 kHz | 548 kHz | 744 kHz | 1.28 MHz |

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
| footage | 1.08 ms | 311 µs | 243 µs | 7.96 µs |
| attachments | 2.8 µs | 2.16 µs | 3 µs | 2.14 µs |
| sequence | 134 ms | 103 ms | 115 ms | 116 ms |

### Cold paths after compaction

| Method / measurement | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: |
| project | 1.59 s | 1.83 s | 1.82 s | 1.77 s |
| merge | 1.73 s | 1.77 s | 1.89 s | 1.82 s |
| footage | 503 µs | 309 µs | 241 µs | 12.1 µs |
| attachments | 4.06 µs | 3.44 µs | 4.48 µs | 2.54 µs |

### Retained state and snapshot

| Method / measurement | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: |
| Causal entries before | 224884.6 | 241984.6 | 243734.6 | 243961.6 |
| Causal entries after | 224884.6 | 241984.6 | 243734.6 | 243961.6 |
| Frames before | 1000 | 100 | 10 | 1 |
| Frames after | 1000 | 100 | 10 | 1 |
| Library memory before | 32.7 MB | 39.9 MB | 43.1 MB | 43.3 MB |
| Library memory after | 39.9 MB | 43.1 MB | 43.3 MB | 43.4 MB |
| Sequence Cues | 1.05 MB | 1.13 MB | 1.13 MB | 1.13 MB |
| Sequence MessagePack | 1.06 MB | 1.13 MB | 1.13 MB | 1.13 MB |
| Sequence MessagePack + gzip | 711 kB | 760 kB | 765 kB | 765 kB |

### Gossip since the previous roundtrip

| Method / measurement | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: |
| Messages | 141853.6 | 13500 | 1382 | 179 |
| Mean Cues / message | 18.8 B | 17.2 B | 16.5 B | 14.9 B |
| Mean MessagePack / message | 60.4 B | 59.2 B | 58.5 B | 56.9 B |
| Mean MessagePack + gzip / message | 81.1 B | 79.6 B | 78.9 B | 77.2 B |

Measured on Node.js 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. The constructor is timed only while replacing the previous instance with its compacted Sequence. Transport, benchmark verification, encoding and explicit JS process garbage collection are outside API timings. Memory covers one owner and its runtime, including array slots; referenced application payload contents are excluded, except text code units.
