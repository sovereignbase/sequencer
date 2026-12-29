# value lifecycle

29 December 2026, 18:08 UTC · Local run

Scale: Value history before compaction. Each interval starts with one compacted entry and completes a full measurement cycle reaching the history target. Actual counts are recorded below. There is no scale down.
Application validation, optional attachments and batchFor: disabled. Registered Authors exchange acknowledgements.
Times and rates are means of independent runs.

## Scale up

### Hot paths since the previous roundtrip

| Method / measurement | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| apply.average | 60.1 kHz | 88.1 kHz | 106 kHz | 110 kHz | 126 kHz |
| apply.concurrent | 63.9 kHz | 78.7 kHz | 97.6 kHz | 103 kHz | 113 kHz |
| apply.insert | 75.9 kHz | 113 kHz | 144 kHz | 152 kHz | 174 kHz |
| apply.insert.concurrent | 61.9 kHz | 73.2 kHz | 97.1 kHz | 103 kHz | 112 kHz |
| apply.remove | 63.8 kHz | 117 kHz | 115 kHz | 116 kHz | 154 kHz |
| apply.remove.concurrent | 77.1 kHz | 98.1 kHz | 127 kHz | 131 kHz | 144 kHz |
| apply.replace | 49 kHz | 81.5 kHz | 98.1 kHz | 108 kHz | 117 kHz |
| apply.replace.concurrent | 57.7 kHz | 71.4 kHz | 79.8 kHz | 85.7 kHz | 94.2 kHz |
| insert | 49.5 kHz | 86.1 kHz | 105 kHz | 122 kHz | 139 kHz |
| remove | 69.1 kHz | 90.2 kHz | 111 kHz | 116 kHz | 135 kHz |
| replace | 51.8 kHz | 58.6 kHz | 91.2 kHz | 97.1 kHz | 110 kHz |
| frame | 274 kHz | 266 kHz | 257 kHz | 254 kHz | 298 kHz |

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
| footage | 4.06 µs | 3.24 µs | 2.92 µs | 3.08 µs | 5.44 µs |
| sequence | 20 µs | 26.9 µs | 137 µs | 1.12 ms | 12.7 ms |

### Cold paths after compaction

| Method / measurement | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| project | 95.3 µs | 93.1 µs | 90.4 µs | 90.2 µs | 116 µs |
| merge | 30.9 µs | 17 µs | 15.6 µs | 32.1 µs | 87 µs |
| footage | 3.04 µs | 5.44 µs | 2.66 µs | 3.42 µs | 3.72 µs |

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
| Sequence MessagePack + gzip | 73.4 B | 73.4 B | 77 B | 77 B | 78 B |

### Gossip since the previous roundtrip

| Method / measurement | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Messages | 25 | 100 | 1000 | 10000 | 100000 |
| Mean Cues / message | 13.2 B | 13.5 B | 15.1 B | 15.5 B | 17 B |
| Mean MessagePack / message | 52.3 B | 52.5 B | 54.7 B | 55.3 B | 56.9 B |
| Mean MessagePack + gzip / message | 72.6 B | 72.9 B | 75.2 B | 76 B | 77.7 B |

Measured on Node.js 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. The constructor is timed only while replacing the previous instance with its compacted Sequence. Transport, benchmark verification, encoding and explicit JS process garbage collection are outside API timings. Memory covers one owner and its runtime, including array slots; referenced application payload contents are excluded, except text code units.
