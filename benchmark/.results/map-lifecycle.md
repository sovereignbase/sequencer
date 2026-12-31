# map lifecycle

31 December 2026, 01:44 UTC · Local run

Scale: surviving positive Insertions in both directions. Actual retained history is recorded separately.
Application validation, optional attachments and batchFor: disabled.
Times and rates are means of independent runs.

## Scale up

### Hot paths since the previous roundtrip

| Method / measurement | 10 | 100 | 1000 | 10000 |
| :--- | ---: | ---: | ---: | ---: |
| apply.average | 235 kHz | 255 kHz | 238 kHz | 229 kHz |
| apply.concurrent | 287 kHz | 290 kHz | 266 kHz | 280 kHz |
| apply.insert | 231 kHz | 301 kHz | 304 kHz | 246 kHz |
| apply.insert.concurrent | 289 kHz | 306 kHz | 269 kHz | 299 kHz |
| apply.remove | 244 kHz | 251 kHz | 235 kHz | 209 kHz |
| apply.remove.concurrent | 391 kHz | 388 kHz | 354 kHz | 375 kHz |
| apply.replace | 162 kHz | 171 kHz | 156 kHz | 156 kHz |
| apply.replace.concurrent | 230 kHz | 223 kHz | 213 kHz | 213 kHz |
| insert | 235 kHz | 232 kHz | 206 kHz | 249 kHz |
| remove | 226 kHz | 221 kHz | 211 kHz | 223 kHz |
| replace | 186 kHz | 170 kHz | 173 kHz | 180 kHz |
| frame | 781 kHz | 733 kHz | 530 kHz | 447 kHz |

### Mean measured calls per run

| Method / measurement | 10 | 100 | 1000 | 10000 |
| :--- | ---: | ---: | ---: | ---: |
| apply.average | 18 | 214.8 | 2,161.2 | 21,580.8 |
| insert | 12.8 | 143.8 | 1,442 | 14,388.6 |
| remove | 6 | 72 | 720.8 | 7,193.6 |
| replace | 6 | 71.6 | 720.4 | 7,193.6 |
| frame | 4 | 36.8 | 361.2 | 3,597.8 |

### Cold paths before compaction

| Method / measurement | 10 | 100 | 1000 | 10000 |
| :--- | ---: | ---: | ---: | ---: |
| footage | 4.12 µs | 12.2 µs | 244 µs | 957 µs |
| attachments | 3.4 µs | 12.6 µs | 127 µs | 736 µs |
| sequence | 19.9 µs | 81.4 µs | 1.03 ms | 8.39 ms |

### Cold paths after compaction

| Method / measurement | 10 | 100 | 1000 | 10000 |
| :--- | ---: | ---: | ---: | ---: |
| project | 83.1 µs | 237 µs | 2.73 ms | 31.1 ms |
| merge | 47.6 µs | 331 µs | 3.36 ms | 45.4 ms |
| footage | 3.16 µs | 9.8 µs | 75.9 µs | 883 µs |
| attachments | 2.72 µs | 9.64 µs | 69.8 µs | 877 µs |

### Retained state and snapshot

| Method / measurement | 10 | 100 | 1000 | 10000 |
| :--- | ---: | ---: | ---: | ---: |
| Causal entries before | 61.8 | 780.6 | 7990.8 | 79896.6 |
| Causal entries after | 61.8 | 780.6 | 7990.8 | 79896.6 |
| Frames before | 7.8 | 79.6 | 800.8 | 7995.8 |
| Frames after | 7.8 | 79.6 | 800.8 | 7995.8 |
| Library memory before | 16.2 kB | 79.5 kB | 805 kB | 7.85 MB |
| Library memory after | 16.5 kB | 72.5 kB | 707 kB | 7.21 MB |
| Sequence Cues | 201 B | 2.93 kB | 34.6 kB | 401 kB |
| Sequence MessagePack | 269 B | 3.52 kB | 43.3 kB | 490 kB |
| Sequence MessagePack + gzip | 285 B | 2.79 kB | 32.4 kB | 347 kB |

### Gossip since the previous roundtrip

| Method / measurement | 10 | 100 | 1000 | 10000 |
| :--- | ---: | ---: | ---: | ---: |
| Messages | 42.8 | 502.2 | 5044.4 | 50356.6 |
| Mean Cues / message | 12.4 B | 14.2 B | 14.7 B | 16.1 B |
| Mean MessagePack / message | 53.8 B | 56.8 B | 60 B | 61.5 B |
| Mean MessagePack + gzip / message | 74.2 B | 77.6 B | 81.2 B | 82.9 B |

## Scale down

### Hot paths since the previous roundtrip

| Method / measurement | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: |
| apply.average | 247 kHz | 204 kHz | 86.2 kHz | 15 kHz |
| apply.concurrent | 299 kHz | 313 kHz | 332 kHz | 349 kHz |
| apply.insert | 289 kHz | 311 kHz | 281 kHz | 106 kHz |
| apply.insert.concurrent | 329 kHz | 353 kHz | 386 kHz | 365 kHz |
| apply.remove | 232 kHz | 259 kHz | 292 kHz | 274 kHz |
| apply.remove.concurrent | 381 kHz | 409 kHz | 427 kHz | 466 kHz |
| apply.replace | 154 kHz | 80.3 kHz | 18.8 kHz | 2.66 kHz |
| apply.replace.concurrent | 230 kHz | 233 kHz | 246 kHz | 281 kHz |
| insert | 235 kHz | 246 kHz | 306 kHz | 274 kHz |
| remove | 242 kHz | 257 kHz | 337 kHz | 325 kHz |
| replace | 186 kHz | 219 kHz | 244 kHz | 184 kHz |
| frame | 556 kHz | 737 kHz | 984 kHz | 907 kHz |

### Mean measured calls per run

| Method / measurement | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: |
| apply.average | 14,497.2 | 1,351.2 | 139.2 | 14.4 |
| insert | 4,834 | 453.4 | 47.2 | 5.2 |
| remove | 12,081 | 1,126 | 116 | 11.6 |
| replace | 4,832.4 | 450.4 | 46.4 | 4.8 |
| frame | 2,417.2 | 226.2 | 24.2 | 3.4 |

### Cold paths before compaction

| Method / measurement | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: |
| footage | 133 µs | 70.1 µs | 73 µs | 74.8 µs |
| attachments | 119 µs | 66.6 µs | 61.1 µs | 87.3 µs |
| sequence | 11 ms | 10.7 ms | 12 ms | 12.1 ms |

### Cold paths after compaction

| Method / measurement | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: |
| project | 51.9 ms | 52.4 ms | 45.4 ms | 41 ms |
| merge | 75.7 ms | 71.2 ms | 78.4 ms | 69.1 ms |
| footage | 122 µs | 76.1 µs | 74.2 µs | 64.5 µs |
| attachments | 123 µs | 77.4 µs | 66.9 µs | 60.3 µs |

### Retained state and snapshot

| Method / measurement | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: |
| Causal entries before | 133877.6 | 138988.8 | 139516.8 | 139571.4 |
| Causal entries after | 133877.6 | 138988.8 | 139516.8 | 139571.4 |
| Frames before | 748.8 | 76.2 | 7.4 | 1 |
| Frames after | 748.8 | 76.2 | 7.4 | 1 |
| Library memory before | 12.3 MB | 16.4 MB | 16.8 MB | 16.9 MB |
| Library memory after | 11.1 MB | 11.3 MB | 11.3 MB | 11.3 MB |
| Sequence Cues | 597 kB | 614 kB | 615 kB | 615 kB |
| Sequence MessagePack | 683 kB | 697 kB | 699 kB | 699 kB |
| Sequence MessagePack + gzip | 497 kB | 509 kB | 510 kB | 510 kB |

### Gossip since the previous roundtrip

| Method / measurement | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: |
| Messages | 36244.6 | 3381 | 348.8 | 36 |
| Mean Cues / message | 18.1 B | 17.2 B | 16.3 B | 14.9 B |
| Mean MessagePack / message | 63.3 B | 63.2 B | 62.3 B | 60.9 B |
| Mean MessagePack + gzip / message | 85 B | 84.7 B | 83.8 B | 82.2 B |

Measured on Node.js 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. The constructor is timed only while replacing the previous instance with its compacted Sequence. Transport, benchmark verification, encoding and explicit JS process garbage collection are outside API timings. Memory covers one owner and its runtime, including array slots; referenced application payload contents are excluded, except text code units.
