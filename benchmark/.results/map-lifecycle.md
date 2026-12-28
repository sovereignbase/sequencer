# map lifecycle

28 December 2026, 14:50 UTC · Local run

Scale: causal entries retained in the live instance before the sequence-project roundtrip.
Application validation, optional attachments and batchFor: disabled. Registered Actors exchange acknowledgements.
N/A: unsupported. —: no calls sampled. Times and rates are means of independent runs.

## Hot paths since the previous roundtrip

| Method / measurement | 1 | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| apply | — | — | 137 kHz | 178 kHz | 171 kHz | 203 kHz |
| apply.insert | — | — | 122 kHz | 240 kHz | 229 kHz | 241 kHz |
| apply.remove | — | — | 190 kHz | 210 kHz | 212 kHz | 226 kHz |
| apply.replace | — | — | 131 kHz | 126 kHz | 121 kHz | 163 kHz |
| insert | 28.1 kHz | 78.6 kHz | 234 kHz | 234 kHz | 228 kHz | 307 kHz |
| insert.head | N/A | N/A | N/A | N/A | N/A | N/A |
| insert.middle | N/A | N/A | N/A | N/A | N/A | N/A |
| insert.random | N/A | N/A | N/A | N/A | N/A | N/A |
| insert.sameIndex | N/A | N/A | N/A | N/A | N/A | N/A |
| insert.tail | N/A | N/A | N/A | N/A | N/A | N/A |
| remove | — | — | 192 kHz | 192 kHz | 139 kHz | 249 kHz |
| remove.head | N/A | N/A | N/A | N/A | N/A | N/A |
| remove.middle | N/A | N/A | N/A | N/A | N/A | N/A |
| remove.random | N/A | N/A | N/A | N/A | N/A | N/A |
| remove.sameIndex | N/A | N/A | N/A | N/A | N/A | N/A |
| remove.tail | N/A | N/A | N/A | N/A | N/A | N/A |
| replace | — | — | 133 kHz | 143 kHz | 167 kHz | 220 kHz |
| replace.head | N/A | N/A | N/A | N/A | N/A | N/A |
| replace.middle | N/A | N/A | N/A | N/A | N/A | N/A |
| replace.random | N/A | N/A | N/A | N/A | N/A | N/A |
| replace.sameIndex | N/A | N/A | N/A | N/A | N/A | N/A |
| replace.tail | N/A | N/A | N/A | N/A | N/A | N/A |
| frame | 326 kHz | 366 kHz | 1.19 MHz | 895 kHz | 930 kHz | 1.03 MHz |
| frame.head | N/A | N/A | N/A | N/A | N/A | N/A |
| frame.middle | N/A | N/A | N/A | N/A | N/A | N/A |
| frame.random | N/A | N/A | N/A | N/A | N/A | N/A |
| frame.sameIndex | N/A | N/A | N/A | N/A | N/A | N/A |
| frame.tail | N/A | N/A | N/A | N/A | N/A | N/A |

## Cold paths before compaction

| Method / measurement | 1 | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| footage | 127 µs | 4.93 µs | 9.2 µs | 34.2 µs | 481 µs | 3.1 ms |
| attachments | 88.6 µs | 3.03 µs | 9.4 µs | 30.7 µs | 371 µs | 5.04 ms |
| sequence | 101 µs | 13.8 µs | 28.4 µs | 104 µs | 1.11 ms | 12.2 ms |

## Cold paths after compaction

| Method / measurement | 1 | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| project | 150 µs | 61.4 µs | 106 µs | 229 µs | 1.94 ms | 16 ms |
| footage | 27.3 µs | 4.67 µs | 19.8 µs | 25 µs | 178 µs | 1.33 ms |
| attachments | 7.53 µs | 2.4 µs | 5.03 µs | 33.5 µs | 168 µs | 1.44 ms |

## Retained state and snapshot

| Method / measurement | 1 | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| Causal entries before | 1 | 10 | 100 | 1000 | 10000 | 100000 |
| Causal entries after | 1 | 10 | 36 | 388 | 3844 | 38464 |
| Frames before | 1 | 10 | 36 | 388 | 3844 | 38464 |
| Frames after | 1 | 10 | 36 | 388 | 3844 | 38464 |
| Library memory before | 2.94 kB | 4.06 kB | 15.5 kB | 96.2 kB | 946 kB | 10.4 MB |
| Library memory after | 3.04 kB | 4.36 kB | 8.63 kB | 63.5 kB | 575 kB | 6.39 MB |
| Sequence Cues | 14 B | 45 B | 148 B | 1.7 kB | 18.1 kB | 208 kB |
| Sequence MessagePack | 55 B | 104 B | 263 B | 3.76 kB | 41 kB | 464 kB |
| Sequence MessagePack + gzip | 76 B | 118 B | 272 B | 2.66 kB | 28.4 kB | 283 kB |

## Gossip since the previous roundtrip

| Method / measurement | 1 | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| Messages | 1 | 9 | 98 | 1040 | 10382 | 103848 |
| Mean Cues / message | 6 B | 6.89 B | 12.2 B | 13.5 B | 14.2 B | 15.4 B |
| Mean MessagePack / message | 48 B | 48.9 B | 53.2 B | 56.5 B | 58.3 B | 59.8 B |
| Mean MessagePack + gzip / message | 68.3 B | 69.9 B | 73.6 B | 77.2 B | 79 B | 81 B |

Measured on Node.js 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. The constructor is timed only while replacing the previous instance with its compacted Sequence. Transport, benchmark verification, encoding and explicit JS process garbage collection are outside API timings. Memory covers one owner and its runtime, including array slots; referenced application payload contents are excluded, except text code units.
