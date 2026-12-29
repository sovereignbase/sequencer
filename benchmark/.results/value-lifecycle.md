# value lifecycle

29 December 2026, 00:37 UTC · Local run

Scale: Value history before compaction. Each interval starts with one compacted entry and completes a full measurement cycle reaching the history target. Actual counts are recorded below. There is no scale down.
Application validation, optional attachments and batchFor: disabled. Registered Actors exchange acknowledgements.
Times and rates are means of independent runs.

## Scale up

### Hot paths since the previous roundtrip

| Method / measurement | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| apply.average | 216 kHz | 235 kHz | 244 kHz | 240 kHz | 312 kHz |
| apply.concurrent | 205 kHz | 232 kHz | 221 kHz | 203 kHz | 283 kHz |
| apply.insert | 309 kHz | 285 kHz | 345 kHz | 385 kHz | 431 kHz |
| apply.insert.concurrent | 211 kHz | 224 kHz | 206 kHz | 241 kHz | 274 kHz |
| apply.remove | 297 kHz | 312 kHz | 275 kHz | 345 kHz | 375 kHz |
| apply.remove.concurrent | 232 kHz | 269 kHz | 304 kHz | 297 kHz | 363 kHz |
| apply.replace | 154 kHz | 197 kHz | 228 kHz | 242 kHz | 277 kHz |
| apply.replace.concurrent | 179 kHz | 211 kHz | 186 kHz | 160 kHz | 237 kHz |
| insert | 190 kHz | 246 kHz | 260 kHz | 222 kHz | 326 kHz |
| remove | 219 kHz | 243 kHz | 263 kHz | 268 kHz | 314 kHz |
| replace | 187 kHz | 208 kHz | 219 kHz | 216 kHz | 269 kHz |
| frame | 999 kHz | 759 kHz | 772 kHz | 629 kHz | 882 kHz |

### Mean measured calls per run

| Method / measurement | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| apply.average | 6 | 24 | 240 | 2,400 | 24,000 |
| insert | 4 | 16 | 160 | 1,600 | 16,000 |
| remove | 2 | 8 | 80 | 800 | 8,000 |
| replace | 2 | 8 | 80 | 800 | 8,000 |
| frame | 2 | 5 | 41 | 401 | 4,001 |

### Cold paths before compaction

| Method / measurement | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| footage | 1.38 µs | 1.7 µs | 1.58 µs | 1.64 µs | 1.88 µs |
| sequence | 6.92 µs | 11.8 µs | 62.8 µs | 527 µs | 5.52 ms |

### Cold paths after compaction

| Method / measurement | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| project | 31.1 µs | 42.9 µs | 55.9 µs | 59.5 µs | 71.1 µs |
| merge | 6.24 µs | 7.14 µs | 6.82 µs | 16.2 µs | 45.6 µs |
| footage | 1.12 µs | 2.46 µs | 1.2 µs | 1.58 µs | 2.12 µs |

### Retained state and snapshot

| Method / measurement | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Causal entries before | 26 | 101 | 1001 | 10001 | 100001 |
| Causal entries after | 1 | 1 | 1 | 1 | 1 |
| Frames before | 1 | 1 | 1 | 1 | 1 |
| Frames after | 1 | 1 | 1 | 1 | 1 |
| Library memory before | 4.02 kB | 10.3 kB | 69.1 kB | 870 kB | 8.55 MB |
| Library memory after | 1.86 kB | 1.86 kB | 1.86 kB | 1.86 kB | 1.88 kB |
| Sequence Cues | 15 B | 15 B | 16 B | 16 B | 17 B |
| Sequence MessagePack | 53 B | 53 B | 56 B | 56 B | 57 B |
| Sequence MessagePack + gzip | 73.2 B | 73.6 B | 77 B | 76.6 B | 78 B |

### Gossip since the previous roundtrip

| Method / measurement | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Messages | 25 | 100 | 1000 | 10000 | 100000 |
| Mean Cues / message | 13.2 B | 13.5 B | 15.1 B | 15.5 B | 17 B |
| Mean MessagePack / message | 52.3 B | 52.5 B | 54.7 B | 55.3 B | 56.9 B |
| Mean MessagePack + gzip / message | 72.8 B | 72.7 B | 75.2 B | 76 B | 77.8 B |

Measured on Node.js 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. The constructor is timed only while replacing the previous instance with its compacted Sequence. Transport, benchmark verification, encoding and explicit JS process garbage collection are outside API timings. Memory covers one owner and its runtime, including array slots; referenced application payload contents are excluded, except text code units.
