# map lifecycle

28 December 2026, 22:35 UTC · Local run

Scale: causal entries retained after the sequence-project roundtrip, in both directions. The pre-compaction history is recorded separately.
Application validation, optional attachments and batchFor: disabled. Registered Actors exchange acknowledgements.
Times and rates are means of independent runs.

## Scale up

### Hot paths since the previous roundtrip

| Method / measurement | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| apply.average | 171 kHz | 149 kHz | 145 kHz | 186 kHz | 195 kHz |
| apply.concurrent | 178 kHz | 159 kHz | 166 kHz | 213 kHz | 225 kHz |
| apply.insert | 198 kHz | 174 kHz | 166 kHz | 227 kHz | 240 kHz |
| apply.insert.concurrent | 210 kHz | 184 kHz | 207 kHz | 265 kHz | 275 kHz |
| apply.remove | 207 kHz | 157 kHz | 152 kHz | 190 kHz | 185 kHz |
| apply.remove.concurrent | 210 kHz | 190 kHz | 177 kHz | 225 kHz | 247 kHz |
| apply.replace | 123 kHz | 110 kHz | 97.8 kHz | 122 kHz | 129 kHz |
| apply.replace.concurrent | 149 kHz | 125 kHz | 133 kHz | 175 kHz | 178 kHz |
| insert | 156 kHz | 162 kHz | 164 kHz | 228 kHz | 230 kHz |
| remove | 186 kHz | 150 kHz | 132 kHz | 181 kHz | 186 kHz |
| replace | 145 kHz | 135 kHz | 134 kHz | 171 kHz | 172 kHz |
| frame | 720 kHz | 604 kHz | 384 kHz | 472 kHz | 517 kHz |

### Mean measured calls per run

| Method / measurement | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| apply.average | 18 | 212.4 | 2,154 | 21,574.8 | 216,117.6 |
| insert | 12.6 | 142.6 | 1,436 | 14,383.6 | 144,078.8 |
| remove | 6.6 | 70.8 | 718.2 | 7,191.8 | 72,039.4 |
| replace | 6 | 70.8 | 718 | 7,191.6 | 72,039.2 |
| frame | 4 | 36.4 | 360 | 3,596.8 | 36,020.6 |

### Cold paths before compaction

| Method / measurement | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| footage | 3.16 µs | 11.5 µs | 78.8 µs | 705 µs | 6.95 ms |
| attachments | 1.86 µs | 7.44 µs | 47.6 µs | 510 µs | 6.5 ms |
| sequence | 17.8 µs | 80.4 µs | 622 µs | 8.95 ms | 96.5 ms |

### Cold paths after compaction

| Method / measurement | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| project | 62.2 µs | 102 µs | 473 µs | 4.32 ms | 50.6 ms |
| merge | 16 µs | 63.4 µs | 600 µs | 4.59 ms | 66.7 ms |
| footage | 1.82 µs | 6.08 µs | 32.8 µs | 358 µs | 3.42 ms |
| attachments | 1.36 µs | 6.2 µs | 25.9 µs | 303 µs | 3.86 ms |

### Retained state and snapshot

| Method / measurement | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Causal entries before | 60.6 | 718.2 | 7273.8 | 72871.6 | 730438.6 |
| Causal entries after | 10 | 100 | 1000 | 10000 | 100000 |
| Frames before | 7 | 78.8 | 796.6 | 7988.4 | 80027.8 |
| Frames after | 7 | 78.8 | 796.6 | 7988.4 | 80027.8 |
| Library memory before | 11.3 kB | 73.9 kB | 812 kB | 7.75 MB | 73.9 MB |
| Library memory after | 7.52 kB | 18.5 kB | 142 kB | 1.43 MB | 16.1 MB |
| Sequence Cues | 59.8 B | 528 B | 5.95 kB | 67.1 kB | 751 kB |
| Sequence MessagePack | 116 B | 985 B | 11.4 kB | 121 kB | 1.64 MB |
| Sequence MessagePack + gzip | 137 B | 766 B | 7.66 kB | 74.4 kB | 812 kB |

### Gossip since the previous roundtrip

| Method / measurement | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Messages | 67.8 | 779.8 | 7898.4 | 79108.4 | 792432 |
| Mean Cues / message | 11.9 B | 13.8 B | 14.4 B | 15.6 B | 16.3 B |
| Mean MessagePack / message | 52.2 B | 54.9 B | 57.2 B | 58.6 B | 61.1 B |
| Mean MessagePack + gzip / message | 72.7 B | 75.7 B | 78.4 B | 79.8 B | 82 B |

## Scale down

### Hot paths since the previous roundtrip

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| apply.average | 192 kHz | 202 kHz | 217 kHz | 255 kHz | 236 kHz |
| apply.concurrent | 225 kHz | 233 kHz | 249 kHz | 284 kHz | 251 kHz |
| apply.insert | 221 kHz | 237 kHz | 242 kHz | 270 kHz | 279 kHz |
| apply.insert.concurrent | 270 kHz | 281 kHz | 308 kHz | 335 kHz | 309 kHz |
| apply.remove | 180 kHz | 195 kHz | 222 kHz | 277 kHz | 271 kHz |
| apply.remove.concurrent | 250 kHz | 254 kHz | 258 kHz | 325 kHz | 277 kHz |
| apply.replace | 128 kHz | 134 kHz | 150 kHz | 178 kHz | 166 kHz |
| apply.replace.concurrent | 178 kHz | 186 kHz | 207 kHz | 224 kHz | 197 kHz |
| insert | 198 kHz | 202 kHz | 232 kHz | 266 kHz | 201 kHz |
| remove | 190 kHz | 202 kHz | 230 kHz | 271 kHz | 245 kHz |
| replace | 165 kHz | 177 kHz | 208 kHz | 254 kHz | 185 kHz |
| frame | 510 kHz | 594 kHz | 825 kHz | 1.15 MHz | 952 kHz |

### Mean measured calls per run

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| apply.average | 435,192 | 40,486.8 | 4,038 | 396 | 38.4 |
| insert | 145,064.4 | 13,496.4 | 1,346 | 132 | 13.6 |
| remove | 217,596.8 | 20,244.2 | 2,019.6 | 198.8 | 19.8 |
| replace | 145,064 | 13,495.6 | 1,346 | 132 | 12.8 |
| frame | 72,533 | 6,748.8 | 674 | 67 | 7.4 |

### Cold paths before compaction

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| footage | 2.19 ms | 122 µs | 16.7 µs | 4.68 µs | 3.94 µs |
| attachments | 1.91 ms | 85.3 µs | 10.6 µs | 2.6 µs | 2.12 µs |
| sequence | 223 ms | 11.7 ms | 1.18 ms | 143 µs | 74 µs |

### Cold paths after compaction

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| project | 5.73 ms | 346 µs | 109 µs | 53.9 µs | 68.7 µs |
| merge | 6.32 ms | 555 µs | 73.6 µs | 16.6 µs | 13.8 µs |
| footage | 334 µs | 20.3 µs | 5.48 µs | 2.62 µs | 2.16 µs |
| attachments | 354 µs | 18.7 µs | 4.12 µs | 1.58 µs | 1.48 µs |

### Retained state and snapshot

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Causal entries before | 1542104.2 | 144929.8 | 14470.4 | 1422 | 141.2 |
| Causal entries after | 10000 | 1000 | 100 | 10 | 1 |
| Frames before | 7495.4 | 747.6 | 74 | 7.2 | 1 |
| Frames after | 7495.4 | 747.6 | 74 | 7.2 | 1 |
| Library memory before | 111 MB | 14 MB | 4.05 MB | 2.96 MB | 2.86 MB |
| Library memory after | 3.96 MB | 2.97 MB | 2.86 MB | 2.85 MB | 2.85 MB |
| Sequence Cues | 71.3 kB | 6.98 kB | 553 B | 69.8 B | 17 B |
| Sequence MessagePack | 159 kB | 15.8 kB | 1.47 kB | 195 B | 66 B |
| Sequence MessagePack + gzip | 75.8 kB | 7.52 kB | 772 B | 170 B | 87.4 B |

### Gossip since the previous roundtrip

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Messages | 1595706 | 148454 | 14807.2 | 1453.6 | 142.8 |
| Mean Cues / message | 16.5 B | 16.3 B | 14.8 B | 14.5 B | 12.9 B |
| Mean MessagePack / message | 61.1 B | 60.9 B | 59.4 B | 59.1 B | 57.5 B |
| Mean MessagePack + gzip / message | 82.2 B | 81.5 B | 80 B | 79.8 B | 77.8 B |

Measured on Node.js 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. The constructor is timed only while replacing the previous instance with its compacted Sequence. Transport, benchmark verification, encoding and explicit JS process garbage collection are outside API timings. Memory covers one owner and its runtime, including array slots; referenced application payload contents are excluded, except text code units.
