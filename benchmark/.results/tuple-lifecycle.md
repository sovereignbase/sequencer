# tuple lifecycle

29 December 2026, 18:08 UTC · Local run

Scale: causal entries retained after the sequence-project roundtrip, in both directions. The pre-compaction history is recorded separately.
Application validation, optional attachments and batchFor: disabled. Registered Authors exchange acknowledgements.
Times and rates are means of independent runs.

## Scale up

### Hot paths since the previous roundtrip

| Method / measurement | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| apply.average | 103 kHz | 99.3 kHz | 97.9 kHz | 104 kHz | 51.7 kHz |
| apply.concurrent | 119 kHz | 108 kHz | 92.8 kHz | 130 kHz | 56.6 kHz |
| apply.insert | 131 kHz | 122 kHz | 157 kHz | 172 kHz | 211 kHz |
| apply.insert.concurrent | 187 kHz | 172 kHz | 192 kHz | 212 kHz | 221 kHz |
| apply.insert.head | 90.4 kHz | 157 kHz | 143 kHz | 138 kHz | 166 kHz |
| apply.insert.concurrent.head | 191 kHz | 168 kHz | 200 kHz | 209 kHz | 213 kHz |
| apply.insert.middle | 157 kHz | 133 kHz | 171 kHz | 176 kHz | 214 kHz |
| apply.insert.concurrent.middle | 180 kHz | 163 kHz | 188 kHz | 201 kHz | 218 kHz |
| apply.insert.tail | 192 kHz | 91.1 kHz | 164 kHz | 190 kHz | 239 kHz |
| apply.insert.concurrent.tail | 203 kHz | 185 kHz | 182 kHz | 208 kHz | 240 kHz |
| apply.insert.random | 173 kHz | 153 kHz | 168 kHz | 233 kHz | 254 kHz |
| apply.insert.concurrent.random | 187 kHz | 179 kHz | 207 kHz | 254 kHz | 230 kHz |
| apply.remove | 110 kHz | 108 kHz | 115 kHz | 88.2 kHz | 36.9 kHz |
| apply.remove.concurrent | 116 kHz | 103 kHz | 110 kHz | 132 kHz | 42 kHz |
| apply.remove.head | 85.4 kHz | 131 kHz | 123 kHz | 133 kHz | 130 kHz |
| apply.remove.concurrent.head | 116 kHz | 108 kHz | 97.7 kHz | 126 kHz | 111 kHz |
| apply.remove.middle | 132 kHz | 113 kHz | 135 kHz | 126 kHz | 151 kHz |
| apply.remove.concurrent.middle | 129 kHz | 108 kHz | 126 kHz | 156 kHz | 152 kHz |
| apply.remove.tail | 132 kHz | 109 kHz | 114 kHz | 157 kHz | 177 kHz |
| apply.remove.concurrent.tail | 103 kHz | 108 kHz | 130 kHz | 163 kHz | 134 kHz |
| apply.remove.random | 119 kHz | 98.7 kHz | 105 kHz | 51.6 kHz | 11.5 kHz |
| apply.remove.concurrent.random | 132 kHz | 92.2 kHz | 107 kHz | 107 kHz | 15.1 kHz |
| apply.replace | 71.2 kHz | 68.1 kHz | 77.3 kHz | 63.9 kHz | 35.3 kHz |
| apply.replace.concurrent | 90.5 kHz | 83.2 kHz | 61.8 kHz | 93 kHz | 42.9 kHz |
| apply.replace.head | 62.7 kHz | 68.9 kHz | 65 kHz | 70.2 kHz | 80.4 kHz |
| apply.replace.concurrent.head | 77.4 kHz | 74 kHz | 69.1 kHz | 95.3 kHz | 108 kHz |
| apply.replace.middle | 70.4 kHz | 72.1 kHz | 82.4 kHz | 81.9 kHz | 106 kHz |
| apply.replace.concurrent.middle | 75.5 kHz | 71.8 kHz | 90.1 kHz | 89.9 kHz | 108 kHz |
| apply.replace.tail | 69.9 kHz | 56.1 kHz | 78.9 kHz | 86.9 kHz | 119 kHz |
| apply.replace.concurrent.tail | 93.7 kHz | 82.7 kHz | 66.8 kHz | 117 kHz | 108 kHz |
| apply.replace.random | 121 kHz | 107 kHz | 101 kHz | 47.8 kHz | 12.4 kHz |
| apply.replace.concurrent.random | 141 kHz | 139 kHz | 102 kHz | 82.7 kHz | 15.8 kHz |
| insert | 132 kHz | 190 kHz | 195 kHz | 213 kHz | 316 kHz |
| insert.head | 87.3 kHz | 100 kHz | 95.7 kHz | 58.5 kHz | 10.7 kHz |
| insert.middle | 139 kHz | 155 kHz | 173 kHz | 212 kHz | 194 kHz |
| insert.tail | 145 kHz | 193 kHz | 160 kHz | 154 kHz | 216 kHz |
| insert.random | 180 kHz | 202 kHz | 197 kHz | 213 kHz | 317 kHz |
| remove | 66.2 kHz | 78.4 kHz | 69.9 kHz | 71.8 kHz | 42 kHz |
| remove.head | 52.9 kHz | 72.6 kHz | 70.7 kHz | 72.5 kHz | 76.5 kHz |
| remove.middle | 70.4 kHz | 79.5 kHz | 86.1 kHz | 89.6 kHz | 85.8 kHz |
| remove.tail | 70.8 kHz | 77.6 kHz | 81.5 kHz | 87.8 kHz | 81.4 kHz |
| remove.random | 86.8 kHz | 86.6 kHz | 57.8 kHz | 56.2 kHz | 17.6 kHz |
| replace | 48.5 kHz | 54.2 kHz | 54.2 kHz | 46.1 kHz | 18.1 kHz |
| replace.head | 38.9 kHz | 45.7 kHz | 40.3 kHz | 41.8 kHz | 18.5 kHz |
| replace.middle | 44.3 kHz | 47.9 kHz | 60 kHz | 53.3 kHz | 21 kHz |
| replace.tail | 52.9 kHz | 61.9 kHz | 57.5 kHz | 52 kHz | 23.3 kHz |
| replace.random | 70.1 kHz | 72.3 kHz | 71.1 kHz | 42.8 kHz | 14.3 kHz |
| frame | 304 kHz | 287 kHz | 265 kHz | 263 kHz | 239 kHz |
| frame.head | 193 kHz | 156 kHz | 142 kHz | 143 kHz | 124 kHz |
| frame.middle | 346 kHz | 385 kHz | 369 kHz | 400 kHz | 295 kHz |
| frame.tail | 356 kHz | 366 kHz | 448 kHz | 414 kHz | 373 kHz |
| frame.random | 471 kHz | 499 kHz | 383 kHz | 379 kHz | 402 kHz |

### Mean measured calls per run

| Method / measurement | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| apply.average | 24 | 24 | 24 | 24 | 24 |
| insert | 18.6 | 100.8 | 916.6 | 9,097.2 | 90,877.6 |
| remove | 8 | 8 | 8 | 8 | 8 |
| replace | 8 | 8 | 8 | 8 | 8 |
| frame | 8 | 8 | 8 | 8 | 8 |

### Cold paths before compaction

| Method / measurement | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| footage | 18.3 µs | 24 µs | 25.5 µs | 21.1 µs | 20.5 µs |
| sequence | 42.5 µs | 76.8 µs | 426 µs | 3.34 ms | 26.2 ms |

### Cold paths after compaction

| Method / measurement | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| project | 93.3 µs | 145 µs | 368 µs | 3.09 ms | 30.2 ms |
| merge | 30.6 µs | 92.2 µs | 610 µs | 4.36 ms | 47.2 ms |
| footage | 8.84 µs | 39.3 µs | 12.9 µs | 20.3 µs | 18 µs |

### Retained state and snapshot

| Method / measurement | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Causal entries before | 90.6 | 182.8 | 1097 | 10276 | 102014 |
| Causal entries after | 10 | 100 | 1000 | 10000 | 100000 |
| Frames before | 100 | 100 | 100 | 100 | 100 |
| Frames after | 100 | 100 | 100 | 100 | 100 |
| Library memory before | 11.6 kB | 23.8 kB | 112 kB | 1.02 MB | 11.5 MB |
| Library memory after | 5.67 kB | 15.2 kB | 103 kB | 1.04 MB | 11 MB |
| Sequence Cues | 61.6 B | 348 B | 3.05 kB | 29.9 kB | 298 kB |
| Sequence MessagePack | 110 B | 519 B | 4.99 kB | 49.9 kB | 504 kB |
| Sequence MessagePack + gzip | 131 B | 449 B | 2.93 kB | 25.3 kB | 225 kB |

### Gossip since the previous roundtrip

| Method / measurement | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Messages | 86.6 | 169.4 | 986.8 | 9169.2 | 90949.6 |
| Mean Cues / message | 12.1 B | 10.1 B | 8.41 B | 8.64 B | 9.01 B |
| Mean MessagePack / message | 51.3 B | 49.8 B | 49.2 B | 49.6 B | 50.1 B |
| Mean MessagePack + gzip / message | 71.5 B | 70.4 B | 70.1 B | 70.6 B | 71.1 B |

## Scale down

### Hot paths since the previous roundtrip

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| apply.average | 4.55 kHz | 50.4 kHz | 127 kHz | 140 kHz | 153 kHz |
| apply.concurrent | 10.9 kHz | 90.2 kHz | 133 kHz | 136 kHz | 158 kHz |
| apply.insert | 164 kHz | 272 kHz | 224 kHz | 222 kHz | 220 kHz |
| apply.insert.concurrent | 231 kHz | 219 kHz | 240 kHz | 249 kHz | 208 kHz |
| apply.insert.head | 103 kHz | 210 kHz | 183 kHz | 158 kHz | 212 kHz |
| apply.insert.concurrent.head | 170 kHz | 241 kHz | 252 kHz | 261 kHz | 277 kHz |
| apply.insert.middle | 207 kHz | 281 kHz | 266 kHz | 265 kHz | 248 kHz |
| apply.insert.concurrent.middle | 272 kHz | 276 kHz | 227 kHz | 234 kHz | 299 kHz |
| apply.insert.tail | 191 kHz | 301 kHz | 258 kHz | 275 kHz | 238 kHz |
| apply.insert.concurrent.tail | 261 kHz | 221 kHz | 259 kHz | 264 kHz | 222 kHz |
| apply.insert.random | 275 kHz | 342 kHz | 264 kHz | 258 kHz | 195 kHz |
| apply.insert.concurrent.random | 289 kHz | 222 kHz | 246 kHz | 251 kHz | 196 kHz |
| apply.remove | 1.48 kHz | 103 kHz | 121 kHz | 154 kHz | 159 kHz |
| apply.remove.concurrent | 6.08 kHz | 97 kHz | 122 kHz | 132 kHz | 172 kHz |
| apply.remove.head | 150 kHz | 193 kHz | 190 kHz | 179 kHz | 174 kHz |
| apply.remove.concurrent.head | 165 kHz | 188 kHz | 157 kHz | 147 kHz | 181 kHz |
| apply.remove.middle | 61.2 kHz | 138 kHz | 114 kHz | 169 kHz | 169 kHz |
| apply.remove.concurrent.middle | 86.5 kHz | 114 kHz | 139 kHz | 147 kHz | 186 kHz |
| apply.remove.tail | 185 kHz | 231 kHz | 200 kHz | 204 kHz | 200 kHz |
| apply.remove.concurrent.tail | 194 kHz | 136 kHz | 186 kHz | 133 kHz | 187 kHz |
| apply.remove.random | 830 Hz | 80.6 kHz | 85.7 kHz | 125 kHz | 166 kHz |
| apply.remove.concurrent.random | 2.29 kHz | 83.5 kHz | 111 kHz | 177 kHz | 160 kHz |
| apply.replace | 30.2 kHz | 88.4 kHz | 93.8 kHz | 115 kHz | 129 kHz |
| apply.replace.concurrent | 43.4 kHz | 61.4 kHz | 103 kHz | 110 kHz | 135 kHz |
| apply.replace.head | 69.2 kHz | 93.4 kHz | 96.2 kHz | 85.9 kHz | 104 kHz |
| apply.replace.concurrent.head | 118 kHz | 121 kHz | 98.9 kHz | 110 kHz | 121 kHz |
| apply.replace.middle | 104 kHz | 139 kHz | 118 kHz | 122 kHz | 126 kHz |
| apply.replace.concurrent.middle | 126 kHz | 98.9 kHz | 116 kHz | 110 kHz | 120 kHz |
| apply.replace.tail | 116 kHz | 151 kHz | 128 kHz | 119 kHz | 137 kHz |
| apply.replace.concurrent.tail | 130 kHz | 77.1 kHz | 117 kHz | 137 kHz | 141 kHz |
| apply.replace.random | 24 kHz | 86.3 kHz | 93.6 kHz | 171 kHz | 182 kHz |
| apply.replace.concurrent.random | 57.2 kHz | 55.9 kHz | 113 kHz | 145 kHz | 209 kHz |
| insert | 172 kHz | 294 kHz | 221 kHz | 192 kHz | 216 kHz |
| insert.head | 2.04 kHz | 32.2 kHz | 102 kHz | 143 kHz | 171 kHz |
| insert.middle | 166 kHz | 225 kHz | 191 kHz | 192 kHz | 250 kHz |
| insert.tail | 161 kHz | 164 kHz | 214 kHz | 259 kHz | 240 kHz |
| insert.random | 343 kHz | 340 kHz | 281 kHz | 235 kHz | 255 kHz |
| remove | 2.27 kHz | 17.7 kHz | 64.3 kHz | 111 kHz | 109 kHz |
| remove.head | 4.02 kHz | 94.3 kHz | 68 kHz | 87.5 kHz | 108 kHz |
| remove.middle | 3.05 kHz | 86.1 kHz | 70.8 kHz | 110 kHz | 107 kHz |
| remove.tail | 3.6 kHz | 107 kHz | 81.6 kHz | 112 kHz | 125 kHz |
| remove.random | 2.14 kHz | 15 kHz | 74.6 kHz | 129 kHz | 112 kHz |
| replace | 2.28 kHz | 24.5 kHz | 47 kHz | 71.5 kHz | 80.9 kHz |
| replace.head | 1.13 kHz | 13.4 kHz | 35.7 kHz | 55.1 kHz | 63.7 kHz |
| replace.middle | 4.64 kHz | 73.3 kHz | 58.3 kHz | 73.8 kHz | 90.5 kHz |
| replace.tail | 4.98 kHz | 60.8 kHz | 66.4 kHz | 88.5 kHz | 85 kHz |
| replace.random | 3.04 kHz | 31 kHz | 51.2 kHz | 88.4 kHz | 102 kHz |
| frame | 199 kHz | 245 kHz | 242 kHz | 334 kHz | 329 kHz |
| frame.head | 133 kHz | 134 kHz | 138 kHz | 205 kHz | 185 kHz |
| frame.middle | 226 kHz | 339 kHz | 331 kHz | 385 kHz | 400 kHz |
| frame.tail | 252 kHz | 372 kHz | 402 kHz | 504 kHz | 464 kHz |
| frame.random | 260 kHz | 466 kHz | 418 kHz | 460 kHz | 554 kHz |

### Mean measured calls per run

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| apply.average | 24 | 24 | 24 | 24 | 24 |
| insert | 466.2 | 585.4 | 39.8 | 9.8 | 8.6 |
| remove | 92.4 | 77.4 | 62.6 | 37.8 | 17.2 |
| replace | 8 | 8 | 8 | 8 | 8 |
| frame | 8 | 8 | 8 | 8 | 8 |

### Cold paths before compaction

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| footage | 23.3 µs | 21.9 µs | 23.7 µs | 14.1 µs | 14.2 µs |
| sequence | 20.9 ms | 2.42 ms | 245 µs | 57 µs | 47.9 µs |

### Cold paths after compaction

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| project | 1.86 ms | 345 µs | 115 µs | 90.2 µs | 90.1 µs |
| merge | 2.93 ms | 476 µs | 60.8 µs | 20.9 µs | 15 µs |
| footage | 12 µs | 12.4 µs | 9.34 µs | 6.98 µs | 7.1 µs |

### Retained state and snapshot

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Causal entries before | 193426.2 | 20615.8 | 2056.8 | 274.4 | 97.8 |
| Causal entries after | 10000 | 1000 | 100 | 10 | 1 |
| Frames before | 100 | 100 | 100 | 100 | 100 |
| Frames after | 100 | 100 | 100 | 100 | 100 |
| Library memory before | 15.2 MB | 2.63 MB | 642 kB | 441 kB | 426 kB |
| Library memory after | 1.38 MB | 561 kB | 426 kB | 417 kB | 416 kB |
| Sequence Cues | 39.1 kB | 3.71 kB | 390 B | 64.6 B | 17 B |
| Sequence MessagePack | 60.1 kB | 7.41 kB | 931 B | 153 B | 60 B |
| Sequence MessagePack + gzip | 23 kB | 2.7 kB | 503 B | 144 B | 80.8 B |

### Gossip since the previous roundtrip

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Messages | 706.4 | 795.4 | 219.8 | 138.8 | 95.2 |
| Mean Cues / message | 1.07 kB | 162 B | 35.6 B | 15.3 B | 12.4 B |
| Mean MessagePack / message | 1.11 kB | 204 B | 75.4 B | 54.9 B | 52.5 B |
| Mean MessagePack + gzip / message | 531 B | 139 B | 88.1 B | 75.2 B | 72.9 B |

Measured on Node.js 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. The constructor is timed only while replacing the previous instance with its compacted Sequence. Transport, benchmark verification, encoding and explicit JS process garbage collection are outside API timings. Memory covers one owner and its runtime, including array slots; referenced application payload contents are excluded, except text code units.
