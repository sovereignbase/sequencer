# map lifecycle

28 December 2026, 16:24 UTC · Local run

Scale: causal entries retained after the sequence-project roundtrip, in both directions. The pre-compaction history is recorded separately.
Application validation, optional attachments and batchFor: disabled. Registered Actors exchange acknowledgements.
N/A: unsupported. —: no calls sampled. Times and rates are means of independent runs.

## Scale up

### Hot paths since the previous roundtrip

| Method / measurement | 1 | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| apply | — | — | 153 kHz | 155 kHz | 179 kHz | 197 kHz |
| apply.insert | — | — | 170 kHz | 170 kHz | 220 kHz | 230 kHz |
| apply.remove | — | — | 186 kHz | 192 kHz | 201 kHz | 231 kHz |
| apply.replace | — | — | 121 kHz | 121 kHz | 139 kHz | 153 kHz |
| insert | 54 kHz | 161 kHz | 194 kHz | 239 kHz | 246 kHz | 321 kHz |
| insert.head | N/A | N/A | N/A | N/A | N/A | N/A |
| insert.middle | N/A | N/A | N/A | N/A | N/A | N/A |
| insert.random | N/A | N/A | N/A | N/A | N/A | N/A |
| insert.sameIndex | N/A | N/A | N/A | N/A | N/A | N/A |
| insert.tail | N/A | N/A | N/A | N/A | N/A | N/A |
| remove | — | — | 184 kHz | 177 kHz | 209 kHz | 245 kHz |
| remove.head | N/A | N/A | N/A | N/A | N/A | N/A |
| remove.middle | N/A | N/A | N/A | N/A | N/A | N/A |
| remove.random | N/A | N/A | N/A | N/A | N/A | N/A |
| remove.sameIndex | N/A | N/A | N/A | N/A | N/A | N/A |
| remove.tail | N/A | N/A | N/A | N/A | N/A | N/A |
| replace | — | — | 149 kHz | 171 kHz | 201 kHz | 231 kHz |
| replace.head | N/A | N/A | N/A | N/A | N/A | N/A |
| replace.middle | N/A | N/A | N/A | N/A | N/A | N/A |
| replace.random | N/A | N/A | N/A | N/A | N/A | N/A |
| replace.sameIndex | N/A | N/A | N/A | N/A | N/A | N/A |
| replace.tail | N/A | N/A | N/A | N/A | N/A | N/A |
| frame | 427 kHz | 644 kHz | 1.5 MHz | 1.13 MHz | 1.09 MHz | 1.01 MHz |
| frame.head | N/A | N/A | N/A | N/A | N/A | N/A |
| frame.middle | N/A | N/A | N/A | N/A | N/A | N/A |
| frame.random | N/A | N/A | N/A | N/A | N/A | N/A |
| frame.sameIndex | N/A | N/A | N/A | N/A | N/A | N/A |
| frame.tail | N/A | N/A | N/A | N/A | N/A | N/A |

### Mean measured calls per run

| Method / measurement | 1 | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| apply | 0 | 0 | 30 | 300 | 3,000 | 30,000 |
| insert | 1 | 9 | 100 | 1,000 | 10,000 | 100,000 |
| remove | 0 | 0 | 10 | 100 | 1,000 | 10,000 |
| replace | 0 | 0 | 50 | 500 | 5,000 | 50,000 |
| frame | 1 | 1 | 51 | 501 | 5,001 | 50,001 |

### Cold paths before compaction

| Method / measurement | 1 | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| footage | 4.54 µs | 4.28 µs | 12 µs | 796 µs | 743 µs | 5.98 ms |
| attachments | 2.08 µs | 2.28 µs | 6.7 µs | 38.9 µs | 663 µs | 5.33 ms |
| sequence | 12.1 µs | 12.2 µs | 46.7 µs | 318 µs | 2.85 ms | 35.3 ms |

### Cold paths after compaction

| Method / measurement | 1 | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| project | 73.3 µs | 65.1 µs | 149 µs | 339 µs | 3.9 ms | 51.3 ms |
| footage | 2.22 µs | 2.28 µs | 9.02 µs | 26.3 µs | 259 µs | 3.74 ms |
| attachments | 1.42 µs | 1.68 µs | 5.74 µs | 23.1 µs | 243 µs | 3.16 ms |

### Retained state and snapshot

| Method / measurement | 1 | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| Causal entries before | 1 | 10 | 260 | 2600 | 26000 | 260000 |
| Causal entries after | 1 | 10 | 100 | 1000 | 10000 | 100000 |
| Frames before | 1 | 10 | 100 | 1000 | 10000 | 100000 |
| Frames after | 1 | 10 | 100 | 1000 | 10000 | 100000 |
| Library memory before | 22.4 kB | 23.5 kB | 47.3 kB | 261 kB | 2.67 MB | 25 MB |
| Library memory after | 22.4 kB | 23.5 kB | 34.6 kB | 146 kB | 1.61 MB | 16.4 MB |
| Sequence Cues | 14 B | 45 B | 378 B | 4.59 kB | 47.6 kB | 569 kB |
| Sequence MessagePack | 55 B | 104 B | 678 B | 10.4 kB | 108 kB | 1.45 MB |
| Sequence MessagePack + gzip | 75.8 B | 118 B | 616 B | 7.2 kB | 75.3 kB | 754 kB |

### Gossip since the previous roundtrip

| Method / measurement | 1 | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| Messages | 1 | 9 | 270 | 2700 | 27000 | 270000 |
| Mean Cues / message | 6 B | 6.89 B | 12.7 B | 13.9 B | 14.6 B | 15.8 B |
| Mean MessagePack / message | 48 B | 48.9 B | 54 B | 57.6 B | 58.7 B | 61.5 B |
| Mean MessagePack + gzip / message | 68.6 B | 69.7 B | 74.5 B | 78.7 B | 79.5 B | 82.6 B |

## Scale down

### Hot paths since the previous roundtrip

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| apply | 189 kHz | 206 kHz | 221 kHz | 258 kHz | 206 kHz |
| apply.insert | 220 kHz | 236 kHz | 243 kHz | 283 kHz | 229 kHz |
| apply.remove | 215 kHz | 241 kHz | 262 kHz | 302 kHz | 227 kHz |
| apply.replace | 150 kHz | 163 kHz | 177 kHz | 210 kHz | 173 kHz |
| insert | 246 kHz | 265 kHz | 291 kHz | 325 kHz | 208 kHz |
| insert.head | N/A | N/A | N/A | N/A | N/A |
| insert.middle | N/A | N/A | N/A | N/A | N/A |
| insert.random | N/A | N/A | N/A | N/A | N/A |
| insert.sameIndex | N/A | N/A | N/A | N/A | N/A |
| insert.tail | N/A | N/A | N/A | N/A | N/A |
| remove | 251 kHz | 286 kHz | 313 kHz | 381 kHz | 284 kHz |
| remove.head | N/A | N/A | N/A | N/A | N/A |
| remove.middle | N/A | N/A | N/A | N/A | N/A |
| remove.random | N/A | N/A | N/A | N/A | N/A |
| remove.sameIndex | N/A | N/A | N/A | N/A | N/A |
| remove.tail | N/A | N/A | N/A | N/A | N/A |
| replace | 208 kHz | 236 kHz | 264 kHz | 325 kHz | 233 kHz |
| replace.head | N/A | N/A | N/A | N/A | N/A |
| replace.middle | N/A | N/A | N/A | N/A | N/A |
| replace.random | N/A | N/A | N/A | N/A | N/A |
| replace.sameIndex | N/A | N/A | N/A | N/A | N/A |
| replace.tail | N/A | N/A | N/A | N/A | N/A |
| frame | 947 kHz | 1.24 MHz | 1.89 MHz | 3.64 MHz | 3.29 MHz |
| frame.head | N/A | N/A | N/A | N/A | N/A |
| frame.middle | N/A | N/A | N/A | N/A | N/A |
| frame.random | N/A | N/A | N/A | N/A | N/A |
| frame.sameIndex | N/A | N/A | N/A | N/A | N/A |
| frame.tail | N/A | N/A | N/A | N/A | N/A |

### Mean measured calls per run

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| apply | 134,997 | 13,500 | 1,350 | 135 | 12 |
| insert | 44,999 | 4,500 | 450 | 45 | 4 |
| remove | 134,999 | 13,500 | 1,350 | 135 | 13 |
| replace | 44,999 | 4,500 | 450 | 45 | 4 |
| frame | 224,996 | 22,501 | 2,251 | 226 | 21 |

### Cold paths before compaction

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| footage | 1.35 ms | 118 µs | 15.4 µs | 4.24 µs | 2.62 µs |
| attachments | 1.02 ms | 88.4 µs | 10.3 µs | 2.72 µs | 1.98 µs |
| sequence | 50.8 ms | 3.57 ms | 390 µs | 75.3 µs | 38 µs |

### Cold paths after compaction

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| project | 4.71 ms | 335 µs | 159 µs | 60.7 µs | 42.3 µs |
| footage | 341 µs | 24 µs | 26.3 µs | 2.52 µs | 1.76 µs |
| attachments | 310 µs | 22.5 µs | 5.48 µs | 1.96 µs | 1.4 µs |

### Retained state and snapshot

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Causal entries before | 549992 | 55000 | 5500 | 550 | 51 |
| Causal entries after | 10000 | 1000 | 100 | 10 | 1 |
| Frames before | 10000 | 1000 | 100 | 10 | 1 |
| Frames after | 10000 | 1000 | 100 | 10 | 1 |
| Library memory before | 58.5 MB | 8.57 MB | 3.19 MB | 2.72 MB | 2.68 MB |
| Library memory after | 3.9 MB | 2.79 MB | 2.68 MB | 2.67 MB | 2.67 MB |
| Sequence Cues | 64.5 kB | 6.35 kB | 506 B | 68.2 B | 17 B |
| Sequence MessagePack | 164 kB | 16.4 kB | 1.55 kB | 207 B | 66 B |
| Sequence MessagePack + gzip | 92.7 kB | 9.38 kB | 937 B | 187 B | 87 B |

### Gossip since the previous roundtrip

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Messages | 629990 | 63000 | 6300 | 630 | 58 |
| Mean Cues / message | 14.5 B | 13.7 B | 12.9 B | 12.2 B | 11.2 B |
| Mean MessagePack / message | 57.9 B | 57.4 B | 56.6 B | 55.9 B | 54.8 B |
| Mean MessagePack + gzip / message | 79 B | 78.3 B | 77.2 B | 76.3 B | 75 B |

Measured on Node.js 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. The constructor is timed only while replacing the previous instance with its compacted Sequence. Transport, benchmark verification, encoding and explicit JS process garbage collection are outside API timings. Memory covers one owner and its runtime, including array slots; referenced application payload contents are excluded, except text code units.
