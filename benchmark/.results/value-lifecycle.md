# value lifecycle

29 December 2026, 20:24 UTC · Local run

Scale: Value history before compaction. Each interval starts with one compacted entry and completes a full measurement cycle reaching the history target. Actual counts are recorded below. There is no scale down.
Application validation, optional attachments and batchFor: disabled. Registered Authors exchange acknowledgements.
Times and rates are means of independent runs.

## Scale up

### Hot paths since the previous roundtrip

| Method / measurement | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| apply.average | 136 kHz | 136 kHz | 186 kHz | 199 kHz | 274 kHz |
| apply.concurrent | 124 kHz | 121 kHz | 172 kHz | 198 kHz | 242 kHz |
| apply.insert | 226 kHz | 234 kHz | 258 kHz | 312 kHz | 386 kHz |
| apply.insert.concurrent | 151 kHz | 148 kHz | 170 kHz | 197 kHz | 240 kHz |
| apply.remove | 203 kHz | 224 kHz | 206 kHz | 230 kHz | 348 kHz |
| apply.remove.concurrent | 154 kHz | 191 kHz | 232 kHz | 257 kHz | 333 kHz |
| apply.replace | 102 kHz | 151 kHz | 171 kHz | 207 kHz | 253 kHz |
| apply.replace.concurrent | 104 kHz | 106 kHz | 138 kHz | 162 kHz | 195 kHz |
| insert | 129 kHz | 161 kHz | 211 kHz | 266 kHz | 310 kHz |
| remove | 157 kHz | 181 kHz | 207 kHz | 232 kHz | 308 kHz |
| replace | 119 kHz | 145 kHz | 140 kHz | 169 kHz | 250 kHz |
| frame | 613 kHz | 552 kHz | 496 kHz | 554 kHz | 691 kHz |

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
| footage | 2.58 µs | 2.22 µs | 2.4 µs | 1.84 µs | 2.34 µs |
| sequence | 12.7 µs | 15.3 µs | 94.2 µs | 587 µs | 5.9 ms |

### Cold paths after compaction

| Method / measurement | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| project | 57.9 µs | 67.2 µs | 100 µs | 58.9 µs | 96.5 µs |
| merge | 11.9 µs | 9.94 µs | 11.5 µs | 17.5 µs | 56.6 µs |
| footage | 1.68 µs | 3.12 µs | 2.1 µs | 1.72 µs | 2.64 µs |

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
| Sequence MessagePack + gzip | 73.2 B | 73.2 B | 77 B | 77 B | 78 B |

### Gossip since the previous roundtrip

| Method / measurement | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Messages | 25 | 100 | 1000 | 10000 | 100000 |
| Mean Cues / message | 13.2 B | 13.5 B | 15.1 B | 15.5 B | 17 B |
| Mean MessagePack / message | 52.3 B | 52.5 B | 54.7 B | 55.3 B | 56.9 B |
| Mean MessagePack + gzip / message | 72.5 B | 72.7 B | 75.3 B | 75.8 B | 77.6 B |

Measured on Node.js 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. The constructor is timed only while replacing the previous instance with its compacted Sequence. Transport, benchmark verification, encoding and explicit JS process garbage collection are outside API timings. Memory covers one owner and its runtime, including array slots; referenced application payload contents are excluded, except text code units.
