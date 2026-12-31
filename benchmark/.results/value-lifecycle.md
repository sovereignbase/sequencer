# value lifecycle

31 December 2026, 01:48 UTC · Local run

Scale: retained Value history. History carries over between checkpoints. There is no scale down.
Application validation, optional attachments and batchFor: disabled.
Times and rates are means of independent runs.

## Scale up

### Hot paths since the previous roundtrip

| Method / measurement | 10 | 100 | 1000 | 10000 |
| :--- | ---: | ---: | ---: | ---: |
| apply.average | 164 kHz | 140 kHz | 206 kHz | 169 kHz |
| apply.concurrent | 167 kHz | 138 kHz | 196 kHz | 163 kHz |
| apply.insert | 198 kHz | 174 kHz | 246 kHz | 199 kHz |
| apply.insert.concurrent | 174 kHz | 132 kHz | 176 kHz | 165 kHz |
| apply.remove | 215 kHz | 194 kHz | 221 kHz | 233 kHz |
| apply.remove.concurrent | 210 kHz | 196 kHz | 303 kHz | 248 kHz |
| apply.replace | 134 kHz | 111 kHz | 191 kHz | 164 kHz |
| apply.replace.concurrent | 140 kHz | 117 kHz | 161 kHz | 126 kHz |
| insert | 123 kHz | 108 kHz | 160 kHz | 145 kHz |
| remove | 135 kHz | 100 kHz | 152 kHz | 126 kHz |
| replace | 116 kHz | 88.8 kHz | 131 kHz | 90.7 kHz |
| frame | 691 kHz | 270 kHz | 535 kHz | 444 kHz |

### Mean measured calls per run

| Method / measurement | 10 | 100 | 1000 | 10000 |
| :--- | ---: | ---: | ---: | ---: |
| apply.average | 6 | 18 | 216 | 2,160 |
| insert | 4 | 12 | 144 | 1,440 |
| remove | 2 | 6 | 72 | 720 |
| replace | 2 | 6 | 72 | 720 |
| frame | 2 | 4 | 37 | 361 |

### Cold paths before compaction

| Method / measurement | 10 | 100 | 1000 | 10000 |
| :--- | ---: | ---: | ---: | ---: |
| footage | 2.5 µs | 4.12 µs | 2.46 µs | 2.14 µs |
| sequence | 13 µs | 40.7 µs | 71.4 µs | 585 µs |

### Cold paths after compaction

| Method / measurement | 10 | 100 | 1000 | 10000 |
| :--- | ---: | ---: | ---: | ---: |
| project | 62.2 µs | 124 µs | 273 µs | 2.15 ms |
| merge | 24.1 µs | 83.6 µs | 342 µs | 4.54 ms |
| footage | 1.64 µs | 6.1 µs | 1.78 µs | 3.58 µs |

### Retained state and snapshot

| Method / measurement | 10 | 100 | 1000 | 10000 |
| :--- | ---: | ---: | ---: | ---: |
| Causal entries before | 26 | 101 | 1001 | 10001 |
| Causal entries after | 26 | 101 | 1001 | 10001 |
| Frames before | 1 | 1 | 1 | 1 |
| Frames after | 1 | 1 | 1 | 1 |
| Library memory before | 7.09 kB | 12.6 kB | 97.2 kB | 861 kB |
| Library memory after | 6.94 kB | 12.5 kB | 73.2 kB | 673 kB |
| Sequence Cues | 71 B | 231 B | 2.44 kB | 25.1 kB |
| Sequence MessagePack | 109 B | 269 B | 2.48 kB | 25.1 kB |
| Sequence MessagePack + gzip | 128 B | 278 B | 1.57 kB | 14.6 kB |

### Gossip since the previous roundtrip

| Method / measurement | 10 | 100 | 1000 | 10000 |
| :--- | ---: | ---: | ---: | ---: |
| Messages | 14 | 42 | 504 | 5040 |
| Mean Cues / message | 16.4 B | 16.7 B | 18.9 B | 19.4 B |
| Mean MessagePack / message | 56.6 B | 56.9 B | 60 B | 61 B |
| Mean MessagePack + gzip / message | 77 B | 77.1 B | 80.9 B | 81.8 B |

Measured on Node.js 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. The constructor is timed only while replacing the previous instance with its compacted Sequence. Transport, benchmark verification, encoding and explicit JS process garbage collection are outside API timings. Memory covers one owner and its runtime, including array slots; referenced application payload contents are excluded, except text code units.
