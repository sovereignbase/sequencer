# map lifecycle

29 December 2026, 19:36 UTC · Local run

Scale: causal entries retained after the sequence-project roundtrip, in both directions. The pre-compaction history is recorded separately.
Application validation, optional attachments and batchFor: disabled. Registered Authors exchange acknowledgements.
Times and rates are means of independent runs.

## Scale up

### Hot paths since the previous roundtrip

| Method / measurement | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| apply.average | 162 kHz | 197 kHz | 194 kHz | 219 kHz | 192 kHz |
| apply.concurrent | 188 kHz | 215 kHz | 214 kHz | 248 kHz | 223 kHz |
| apply.insert | 161 kHz | 223 kHz | 246 kHz | 264 kHz | 231 kHz |
| apply.insert.concurrent | 223 kHz | 260 kHz | 248 kHz | 305 kHz | 269 kHz |
| apply.remove | 176 kHz | 221 kHz | 201 kHz | 218 kHz | 181 kHz |
| apply.remove.concurrent | 206 kHz | 233 kHz | 248 kHz | 283 kHz | 249 kHz |
| apply.replace | 119 kHz | 134 kHz | 130 kHz | 144 kHz | 126 kHz |
| apply.replace.concurrent | 154 kHz | 174 kHz | 173 kHz | 190 kHz | 175 kHz |
| insert | 172 kHz | 226 kHz | 227 kHz | 247 kHz | 224 kHz |
| remove | 210 kHz | 198 kHz | 192 kHz | 211 kHz | 188 kHz |
| replace | 175 kHz | 189 kHz | 190 kHz | 204 kHz | 168 kHz |
| frame | 774 kHz | 644 kHz | 640 kHz | 593 kHz | 538 kHz |

### Mean measured calls per run

| Method / measurement | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| apply.average | 18 | 214.8 | 2,161.2 | 21,580.8 | 216,027.6 |
| insert | 12.8 | 143.8 | 1,442 | 14,388.6 | 144,019.6 |
| remove | 6 | 72 | 720.8 | 7,193.6 | 72,009.4 |
| replace | 6 | 71.6 | 720.4 | 7,193.6 | 72,009.2 |
| frame | 4 | 36.8 | 361.2 | 3,597.8 | 36,005.6 |

### Cold paths before compaction

| Method / measurement | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| footage | 3.7 µs | 8.92 µs | 77.1 µs | 944 µs | 7.46 ms |
| attachments | 3.06 µs | 6.12 µs | 39.6 µs | 408 µs | 5.84 ms |
| sequence | 17.2 µs | 68.1 µs | 578 µs | 5.51 ms | 89.1 ms |

### Cold paths after compaction

| Method / measurement | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| project | 65.4 µs | 103 µs | 401 µs | 3.93 ms | 46.6 ms |
| merge | 21.4 µs | 56.8 µs | 536 µs | 3.78 ms | 59.3 ms |
| footage | 2.06 µs | 5.1 µs | 26.3 µs | 208 µs | 3.32 ms |
| attachments | 1.8 µs | 5.02 µs | 21.7 µs | 185 µs | 3.29 ms |

### Retained state and snapshot

| Method / measurement | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Causal entries before | 61.8 | 728.8 | 7310.2 | 72905.8 | 730146.6 |
| Causal entries after | 10 | 100 | 1000 | 10000 | 100000 |
| Frames before | 7.8 | 79.6 | 800.8 | 7995.8 | 80006 |
| Frames after | 7.8 | 79.6 | 800.8 | 7995.8 | 80006 |
| Library memory before | 11.3 kB | 82.8 kB | 812 kB | 7.75 MB | 73.9 MB |
| Library memory after | 7.55 kB | 18.5 kB | 142 kB | 1.43 MB | 16.1 MB |
| Sequence Cues | 56.4 B | 529 B | 5.89 kB | 67 kB | 751 kB |
| Sequence MessagePack | 113 B | 990 B | 11.3 kB | 121 kB | 1.64 MB |
| Sequence MessagePack + gzip | 134 B | 765 B | 7.66 kB | 74.4 kB | 812 kB |

### Gossip since the previous roundtrip

| Method / measurement | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Messages | 66.8 | 789 | 7926.4 | 79131 | 792102.8 |
| Mean Cues / message | 12.3 B | 13.9 B | 14.4 B | 15.6 B | 16.3 B |
| Mean MessagePack / message | 52.7 B | 55 B | 57.2 B | 58.6 B | 61.1 B |
| Mean MessagePack + gzip / message | 73.1 B | 75.7 B | 78.2 B | 79.8 B | 82.3 B |

## Scale down

### Hot paths since the previous roundtrip

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| apply.average | 189 kHz | 245 kHz | 255 kHz | 285 kHz | 250 kHz |
| apply.concurrent | 223 kHz | 279 kHz | 287 kHz | 322 kHz | 282 kHz |
| apply.insert | 213 kHz | 284 kHz | 293 kHz | 287 kHz | 248 kHz |
| apply.insert.concurrent | 283 kHz | 342 kHz | 349 kHz | 398 kHz | 336 kHz |
| apply.remove | 179 kHz | 243 kHz | 257 kHz | 318 kHz | 285 kHz |
| apply.remove.concurrent | 245 kHz | 323 kHz | 323 kHz | 350 kHz | 323 kHz |
| apply.replace | 127 kHz | 164 kHz | 173 kHz | 196 kHz | 176 kHz |
| apply.replace.concurrent | 171 kHz | 211 kHz | 223 kHz | 256 kHz | 225 kHz |
| insert | 203 kHz | 278 kHz | 275 kHz | 339 kHz | 280 kHz |
| remove | 201 kHz | 280 kHz | 246 kHz | 373 kHz | 303 kHz |
| replace | 169 kHz | 238 kHz | 243 kHz | 303 kHz | 211 kHz |
| frame | 534 kHz | 837 kHz | 913 kHz | 1.87 MHz | 1.54 MHz |

### Mean measured calls per run

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| apply.average | 145,041.6 | 13,466.4 | 1,364.4 | 134.4 | 18 |
| insert | 48,348.6 | 4,490.2 | 455.8 | 46.8 | 7 |
| remove | 120,868 | 11,222 | 1,137 | 112 | 14.4 |
| replace | 48,347.2 | 4,488.8 | 454.8 | 44.8 | 6 |
| frame | 24,174.6 | 2,245.4 | 228.4 | 23.4 | 4 |

### Cold paths before compaction

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| footage | 996 µs | 93.1 µs | 14.2 µs | 4.02 µs | 3.06 µs |
| attachments | 722 µs | 62.5 µs | 7.94 µs | 2.4 µs | 1.84 µs |
| sequence | 57.4 ms | 3.62 ms | 431 µs | 74.1 µs | 40.9 µs |

### Cold paths after compaction

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| project | 2.55 ms | 266 µs | 153 µs | 54.3 µs | 43 µs |
| merge | 4.16 ms | 378 µs | 65.8 µs | 14.7 µs | 8.44 µs |
| footage | 181 µs | 17.3 µs | 5.56 µs | 2.1 µs | 1.72 µs |
| attachments | 167 µs | 15 µs | 4.18 µs | 1.72 µs | 1.36 µs |

### Retained state and snapshot

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Causal entries before | 639751.2 | 60910.8 | 6143.2 | 613 | 77 |
| Causal entries after | 10000 | 1000 | 100 | 10 | 1 |
| Frames before | 7486.6 | 754.8 | 73.6 | 8.4 | 1 |
| Frames after | 7486.6 | 754.8 | 73.6 | 8.4 | 1 |
| Library memory before | 57.9 MB | 8.51 MB | 3.42 MB | 2.9 MB | 2.86 MB |
| Library memory after | 3.96 MB | 2.97 MB | 2.86 MB | 2.85 MB | 2.85 MB |
| Sequence Cues | 71.2 kB | 6.97 kB | 559 B | 64.8 B | 17 B |
| Sequence MessagePack | 159 kB | 15.8 kB | 1.47 kB | 196 B | 66 B |
| Sequence MessagePack + gzip | 81.6 kB | 8.17 kB | 841 B | 176 B | 87.4 B |

### Gossip since the previous roundtrip

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Messages | 628515 | 58355.8 | 5913.4 | 584.4 | 77.8 |
| Mean Cues / message | 16.2 B | 15.6 B | 14.6 B | 13.9 B | 12.4 B |
| Mean MessagePack / message | 60.1 B | 59.6 B | 58.6 B | 57.9 B | 56.5 B |
| Mean MessagePack + gzip / message | 81.1 B | 80 B | 79.2 B | 78.5 B | 76.8 B |

Measured on Node.js 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. The constructor is timed only while replacing the previous instance with its compacted Sequence. Transport, benchmark verification, encoding and explicit JS process garbage collection are outside API timings. Memory covers one owner and its runtime, including array slots; referenced application payload contents are excluded, except text code units.
