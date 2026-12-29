# list lifecycle

29 December 2026, 16:35 UTC · Local run

Scale: causal entries retained after the sequence-project roundtrip, in both directions. The pre-compaction history is recorded separately.
Application validation, optional attachments and batchFor: disabled. Registered Authors exchange acknowledgements.
Times and rates are means of independent runs.

## Scale up

### Hot paths since the previous roundtrip

| Method / measurement | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| apply.average | 219 kHz | 195 kHz | 131 kHz | 47.2 kHz | 35.2 kHz |
| apply.concurrent | 227 kHz | 194 kHz | 114 kHz | 36.2 kHz | 28.1 kHz |
| apply.insert | 274 kHz | 259 kHz | 226 kHz | 256 kHz | 177 kHz |
| apply.insert.concurrent | 301 kHz | 230 kHz | 197 kHz | 98.2 kHz | 25.8 kHz |
| apply.insert.head | 208 kHz | 249 kHz | 216 kHz | 262 kHz | 187 kHz |
| apply.insert.concurrent.head | 327 kHz | 209 kHz | 199 kHz | 97.8 kHz | 60.3 kHz |
| apply.insert.middle | 250 kHz | 311 kHz | 233 kHz | 270 kHz | 177 kHz |
| apply.insert.concurrent.middle | 282 kHz | 244 kHz | 190 kHz | 96.8 kHz | 35.5 kHz |
| apply.insert.tail | 334 kHz | 217 kHz | 259 kHz | 287 kHz | 187 kHz |
| apply.insert.concurrent.tail | 286 kHz | 249 kHz | 226 kHz | 230 kHz | 171 kHz |
| apply.insert.random | 357 kHz | 296 kHz | 206 kHz | 219 kHz | 162 kHz |
| apply.insert.concurrent.random | 340 kHz | 241 kHz | 215 kHz | 103 kHz | 13.2 kHz |
| apply.remove | 250 kHz | 234 kHz | 177 kHz | 212 kHz | 151 kHz |
| apply.remove.concurrent | 268 kHz | 232 kHz | 191 kHz | 218 kHz | 135 kHz |
| apply.remove.head | 225 kHz | 225 kHz | 170 kHz | 228 kHz | 154 kHz |
| apply.remove.concurrent.head | 263 kHz | 184 kHz | 184 kHz | 235 kHz | 123 kHz |
| apply.remove.middle | 258 kHz | 246 kHz | 193 kHz | 216 kHz | 155 kHz |
| apply.remove.concurrent.middle | 269 kHz | 271 kHz | 212 kHz | 201 kHz | 141 kHz |
| apply.remove.tail | 256 kHz | 224 kHz | 183 kHz | 241 kHz | 162 kHz |
| apply.remove.concurrent.tail | 276 kHz | 262 kHz | 205 kHz | 246 kHz | 142 kHz |
| apply.remove.random | 279 kHz | 256 kHz | 167 kHz | 187 kHz | 140 kHz |
| apply.remove.concurrent.random | 282 kHz | 249 kHz | 180 kHz | 241 kHz | 142 kHz |
| apply.replace | 156 kHz | 140 kHz | 111 kHz | 133 kHz | 95.6 kHz |
| apply.replace.concurrent | 166 kHz | 149 kHz | 68.6 kHz | 23.8 kHz | 27.5 kHz |
| apply.replace.head | 121 kHz | 141 kHz | 107 kHz | 142 kHz | 91.3 kHz |
| apply.replace.concurrent.head | 190 kHz | 140 kHz | 111 kHz | 46.8 kHz | 21.4 kHz |
| apply.replace.middle | 169 kHz | 129 kHz | 119 kHz | 153 kHz | 101 kHz |
| apply.replace.concurrent.middle | 178 kHz | 175 kHz | 75.2 kHz | 75.4 kHz | 26.3 kHz |
| apply.replace.tail | 173 kHz | 149 kHz | 124 kHz | 144 kHz | 107 kHz |
| apply.replace.concurrent.tail | 155 kHz | 145 kHz | 65.4 kHz | 96.8 kHz | 67.8 kHz |
| apply.replace.random | 177 kHz | 159 kHz | 100 kHz | 115 kHz | 86.9 kHz |
| apply.replace.concurrent.random | 188 kHz | 158 kHz | 100 kHz | 37.4 kHz | 28.1 kHz |
| insert | 259 kHz | 286 kHz | 175 kHz | 254 kHz | 170 kHz |
| insert.head | 167 kHz | 266 kHz | 205 kHz | 280 kHz | 174 kHz |
| insert.middle | 315 kHz | 279 kHz | 159 kHz | 252 kHz | 154 kHz |
| insert.tail | 299 kHz | 347 kHz | 237 kHz | 310 kHz | 245 kHz |
| insert.random | 375 kHz | 280 kHz | 181 kHz | 204 kHz | 141 kHz |
| remove | 262 kHz | 236 kHz | 161 kHz | 182 kHz | 112 kHz |
| remove.head | 267 kHz | 229 kHz | 151 kHz | 194 kHz | 100 kHz |
| remove.middle | 222 kHz | 267 kHz | 170 kHz | 194 kHz | 134 kHz |
| remove.tail | 277 kHz | 239 kHz | 171 kHz | 190 kHz | 108 kHz |
| remove.random | 281 kHz | 219 kHz | 160 kHz | 162 kHz | 112 kHz |
| replace | 153 kHz | 176 kHz | 110 kHz | 137 kHz | 78.8 kHz |
| replace.head | 99.2 kHz | 160 kHz | 105 kHz | 133 kHz | 63.8 kHz |
| replace.middle | 166 kHz | 192 kHz | 121 kHz | 142 kHz | 76.6 kHz |
| replace.tail | 208 kHz | 178 kHz | 129 kHz | 161 kHz | 112 kHz |
| replace.random | 214 kHz | 183 kHz | 120 kHz | 120 kHz | 77.5 kHz |
| frame | 889 kHz | 629 kHz | 395 kHz | 607 kHz | 544 kHz |
| frame.head | 515 kHz | 423 kHz | 307 kHz | 550 kHz | 545 kHz |
| frame.middle | 973 kHz | 829 kHz | 533 kHz | 1.09 MHz | 931 kHz |
| frame.tail | 1.37 MHz | 944 kHz | 535 kHz | 1.15 MHz | 1.28 MHz |
| frame.random | 1.3 MHz | 598 kHz | 341 kHz | 354 kHz | 274 kHz |

### Mean measured calls per run

| Method / measurement | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| apply.average | 24 | 148.8 | 1,440 | 14,342.4 | 142,051.2 |
| insert | 16 | 99.4 | 960 | 9,561.6 | 94,700.8 |
| remove | 14.6 | 53.8 | 483.6 | 4,789 | 47,357.4 |
| replace | 8 | 49.6 | 480 | 4,780.8 | 47,350.4 |
| frame | 8 | 28.8 | 244 | 2,394.4 | 23,679.2 |

### Cold paths before compaction

| Method / measurement | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| footage | 6.28 µs | 13.4 µs | 200 µs | 2.7 ms | 25.3 ms |
| attachments | 1.98 µs | 2.04 µs | 4.18 µs | 5.48 µs | 7.64 µs |
| sequence | 25.5 µs | 80.6 µs | 770 µs | 7.45 ms | 159 ms |

### Cold paths after compaction

| Method / measurement | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| project | 62.5 µs | 97.9 µs | 370 µs | 2.68 ms | 37 ms |
| merge | 19.5 µs | 85.5 µs | 1.18 ms | 6.04 ms | 116 ms |
| footage | 3 µs | 9.46 µs | 106 µs | 365 µs | 4.68 ms |
| attachments | 1.1 µs | 1.16 µs | 2.74 µs | 2.96 µs | 7.12 µs |

### Retained state and snapshot

| Method / measurement | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Causal entries before | 76 | 442.2 | 4243.6 | 42242.6 | 418404.2 |
| Causal entries after | 10 | 100 | 1000 | 10000 | 100000 |
| Frames before | 10.4 | 105.6 | 1062 | 10615.4 | 105309.2 |
| Frames after | 10.4 | 105.6 | 1062 | 10615.4 | 105309.2 |
| Library memory before | 29.4 kB | 83.8 kB | 587 kB | 5.46 MB | 59.6 MB |
| Library memory after | 20.1 kB | 39.3 kB | 215 kB | 2.19 MB | 22.1 MB |
| Sequence Cues | 49.2 B | 405 B | 4.19 kB | 47.1 kB | 508 kB |
| Sequence MessagePack | 97.6 B | 665 B | 7.37 kB | 79 kB | 1.01 MB |
| Sequence MessagePack + gzip | 119 B | 590 B | 5.29 kB | 55.5 kB | 618 kB |

### Gossip since the previous roundtrip

| Method / measurement | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Messages | 101.2 | 554.2 | 5287.2 | 52605.2 | 520868.4 |
| Mean Cues / message | 11.3 B | 12.6 B | 13.4 B | 14.2 B | 15.3 B |
| Mean MessagePack / message | 50.2 B | 52.1 B | 53.4 B | 54.2 B | 56.1 B |
| Mean MessagePack + gzip / message | 70.4 B | 72.3 B | 73.7 B | 74.5 B | 76.9 B |

## Scale down

### Hot paths since the previous roundtrip

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| apply.average | 16.5 kHz | 97.2 kHz | 164 kHz | 194 kHz | 212 kHz |
| apply.concurrent | 10.6 kHz | 106 kHz | 156 kHz | 188 kHz | 217 kHz |
| apply.insert | 96.5 kHz | 126 kHz | 212 kHz | 269 kHz | 265 kHz |
| apply.insert.concurrent | 69.7 kHz | 186 kHz | 161 kHz | 230 kHz | 303 kHz |
| apply.insert.head | 118 kHz | 186 kHz | 249 kHz | 265 kHz | 204 kHz |
| apply.insert.concurrent.head | 88.8 kHz | 233 kHz | 179 kHz | 239 kHz | 346 kHz |
| apply.insert.middle | 116 kHz | 206 kHz | 266 kHz | 284 kHz | 284 kHz |
| apply.insert.concurrent.middle | 80.6 kHz | 207 kHz | 145 kHz | 204 kHz | 331 kHz |
| apply.insert.tail | 107 kHz | 81.2 kHz | 171 kHz | 248 kHz | 385 kHz |
| apply.insert.concurrent.tail | 113 kHz | 180 kHz | 270 kHz | 284 kHz | 312 kHz |
| apply.insert.random | 107 kHz | 177 kHz | 195 kHz | 290 kHz | 256 kHz |
| apply.insert.concurrent.random | 86.9 kHz | 187 kHz | 150 kHz | 229 kHz | 295 kHz |
| apply.remove | 132 kHz | 175 kHz | 233 kHz | 238 kHz | 272 kHz |
| apply.remove.concurrent | 114 kHz | 217 kHz | 274 kHz | 234 kHz | 252 kHz |
| apply.remove.head | 136 kHz | 202 kHz | 220 kHz | 221 kHz | 232 kHz |
| apply.remove.concurrent.head | 122 kHz | 233 kHz | 296 kHz | 251 kHz | 250 kHz |
| apply.remove.middle | 154 kHz | 191 kHz | 272 kHz | 253 kHz | 312 kHz |
| apply.remove.concurrent.middle | 138 kHz | 235 kHz | 277 kHz | 254 kHz | 288 kHz |
| apply.remove.tail | 140 kHz | 179 kHz | 242 kHz | 239 kHz | 285 kHz |
| apply.remove.concurrent.tail | 88.6 kHz | 206 kHz | 268 kHz | 214 kHz | 264 kHz |
| apply.remove.random | 108 kHz | 161 kHz | 212 kHz | 247 kHz | 313 kHz |
| apply.remove.concurrent.random | 124 kHz | 199 kHz | 259 kHz | 294 kHz | 262 kHz |
| apply.replace | 74.2 kHz | 111 kHz | 146 kHz | 144 kHz | 145 kHz |
| apply.replace.concurrent | 10.8 kHz | 80.1 kHz | 123 kHz | 140 kHz | 162 kHz |
| apply.replace.head | 74.2 kHz | 116 kHz | 149 kHz | 138 kHz | 94.9 kHz |
| apply.replace.concurrent.head | 36.2 kHz | 128 kHz | 127 kHz | 130 kHz | 189 kHz |
| apply.replace.middle | 80 kHz | 129 kHz | 153 kHz | 148 kHz | 174 kHz |
| apply.replace.concurrent.middle | 39.3 kHz | 90 kHz | 139 kHz | 131 kHz | 193 kHz |
| apply.replace.tail | 77.2 kHz | 111 kHz | 150 kHz | 140 kHz | 182 kHz |
| apply.replace.concurrent.tail | 21.7 kHz | 83.9 kHz | 130 kHz | 156 kHz | 198 kHz |
| apply.replace.random | 67.2 kHz | 94.3 kHz | 136 kHz | 155 kHz | 185 kHz |
| apply.replace.concurrent.random | 13.1 kHz | 79.7 kHz | 121 kHz | 171 kHz | 116 kHz |
| insert | 46.9 kHz | 49.3 kHz | 219 kHz | 244 kHz | 212 kHz |
| insert.head | 132 kHz | 210 kHz | 294 kHz | 247 kHz | 166 kHz |
| insert.middle | 108 kHz | 189 kHz | 233 kHz | 237 kHz | 210 kHz |
| insert.tail | 40.8 kHz | 32.8 kHz | 227 kHz | 269 kHz | 264 kHz |
| insert.random | 95.1 kHz | 141 kHz | 219 kHz | 234 kHz | 288 kHz |
| remove | 121 kHz | 197 kHz | 259 kHz | 270 kHz | 248 kHz |
| remove.head | 112 kHz | 216 kHz | 270 kHz | 247 kHz | 245 kHz |
| remove.middle | 142 kHz | 220 kHz | 262 kHz | 279 kHz | 279 kHz |
| remove.tail | 133 kHz | 206 kHz | 284 kHz | 287 kHz | 301 kHz |
| remove.random | 106 kHz | 164 kHz | 229 kHz | 282 kHz | 206 kHz |
| replace | 64.4 kHz | 125 kHz | 176 kHz | 179 kHz | 144 kHz |
| replace.head | 55.5 kHz | 128 kHz | 177 kHz | 157 kHz | 122 kHz |
| replace.middle | 81.7 kHz | 146 kHz | 201 kHz | 195 kHz | 183 kHz |
| replace.tail | 61.1 kHz | 127 kHz | 182 kHz | 191 kHz | 149 kHz |
| replace.random | 64.8 kHz | 105 kHz | 152 kHz | 182 kHz | 163 kHz |
| frame | 515 kHz | 716 kHz | 976 kHz | 1.15 MHz | 1.37 MHz |
| frame.head | 657 kHz | 912 kHz | 1.1 MHz | 1.03 MHz | 685 kHz |
| frame.middle | 997 kHz | 1.38 MHz | 1.62 MHz | 1.56 MHz | 2.1 MHz |
| frame.tail | 1.25 MHz | 1.57 MHz | 1.89 MHz | 1.77 MHz | 2.78 MHz |
| frame.random | 226 kHz | 323 kHz | 496 kHz | 788 kHz | 2.16 MHz |

### Mean measured calls per run

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| apply.average | 571,819.2 | 53,952 | 5,352 | 504 | 24 |
| insert | 190,606.4 | 17,984 | 1,784 | 168 | 8 |
| remove | 476,522 | 44,968 | 4,468 | 426 | 25 |
| replace | 190,606.4 | 17,984 | 1,784 | 168 | 8 |
| frame | 95,307.2 | 8,996 | 896 | 88 | 8 |

### Cold paths before compaction

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| footage | 26.1 ms | 1.38 ms | 185 µs | 19.3 µs | 10.1 µs |
| attachments | 6.68 µs | 4.4 µs | 5.64 µs | 2.86 µs | 7.1 µs |
| sequence | 366 ms | 17 ms | 1.64 ms | 100 µs | 194 µs |

### Cold paths after compaction

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| project | 8.88 ms | 352 µs | 124 µs | 103 µs | 112 µs |
| merge | 16.7 ms | 817 µs | 195 µs | 24.2 µs | 14.6 µs |
| footage | 370 µs | 32.4 µs | 9.4 µs | 3.7 µs | 4.24 µs |
| attachments | 4.62 µs | 1.72 µs | 1.94 µs | 1.54 µs | 1.8 µs |

### Retained state and snapshot

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Causal entries before | 1910766.8 | 180856 | 17956 | 1702 | 91 |
| Causal entries after | 10000 | 1000 | 100 | 10 | 1 |
| Frames before | 10000 | 1000 | 100 | 10 | 1 |
| Frames after | 10000 | 1000 | 100 | 10 | 1 |
| Library memory before | 280 MB | 28 MB | 4.73 MB | 2.36 MB | 2.1 MB |
| Library memory after | 3.92 MB | 2.27 MB | 2.1 MB | 2.08 MB | 2.08 MB |
| Sequence Cues | 57 kB | 5.42 kB | 468 B | 53.2 B | 14 B |
| Sequence MessagePack | 107 kB | 10.5 kB | 1.01 kB | 141 B | 57 B |
| Sequence MessagePack + gzip | 69.2 kB | 6.56 kB | 714 B | 141 B | 78 B |

### Gossip since the previous roundtrip

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Messages | 2477895.2 | 233808 | 23208 | 2196 | 114 |
| Mean Cues / message | 15.4 B | 15 B | 13.7 B | 13.3 B | 11.2 B |
| Mean MessagePack / message | 55.2 B | 54.9 B | 53.6 B | 53.1 B | 50.9 B |
| Mean MessagePack + gzip / message | 76.1 B | 75.7 B | 73.9 B | 73.5 B | 71.2 B |

Measured on Node.js 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. The constructor is timed only while replacing the previous instance with its compacted Sequence. Transport, benchmark verification, encoding and explicit JS process garbage collection are outside API timings. Memory covers one owner and its runtime, including array slots; referenced application payload contents are excluded, except text code units.
