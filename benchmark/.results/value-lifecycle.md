# value lifecycle

28 December 2026, 14:51 UTC · Local run

Scale: causal entries retained in the live instance before the sequence-project roundtrip.
Application validation, optional attachments and batchFor: disabled. Registered Actors exchange acknowledgements.
N/A: unsupported. —: no calls sampled. Times and rates are means of independent runs.

## Hot paths since the previous roundtrip

| Method / measurement | 1 | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| apply | — | — | 115 kHz | 208 kHz | 216 kHz | 274 kHz |
| apply.insert | — | — | 123 kHz | 261 kHz | 231 kHz | 278 kHz |
| apply.remove | — | — | 170 kHz | 243 kHz | 280 kHz | 341 kHz |
| apply.replace | — | — | 95.9 kHz | 155 kHz | 171 kHz | 226 kHz |
| insert | 20.4 kHz | — | 150 kHz | 170 kHz | 236 kHz | 302 kHz |
| insert.head | N/A | N/A | N/A | N/A | N/A | N/A |
| insert.middle | N/A | N/A | N/A | N/A | N/A | N/A |
| insert.random | N/A | N/A | N/A | N/A | N/A | N/A |
| insert.sameIndex | N/A | N/A | N/A | N/A | N/A | N/A |
| insert.tail | N/A | N/A | N/A | N/A | N/A | N/A |
| remove | — | 34.7 kHz | 103 kHz | 209 kHz | 196 kHz | 345 kHz |
| remove.head | N/A | N/A | N/A | N/A | N/A | N/A |
| remove.middle | N/A | N/A | N/A | N/A | N/A | N/A |
| remove.random | N/A | N/A | N/A | N/A | N/A | N/A |
| remove.sameIndex | N/A | N/A | N/A | N/A | N/A | N/A |
| remove.tail | N/A | N/A | N/A | N/A | N/A | N/A |
| replace | — | 93.1 kHz | 138 kHz | 158 kHz | 200 kHz | 332 kHz |
| replace.head | N/A | N/A | N/A | N/A | N/A | N/A |
| replace.middle | N/A | N/A | N/A | N/A | N/A | N/A |
| replace.random | N/A | N/A | N/A | N/A | N/A | N/A |
| replace.sameIndex | N/A | N/A | N/A | N/A | N/A | N/A |
| replace.tail | N/A | N/A | N/A | N/A | N/A | N/A |
| frame | 639 kHz | 613 kHz | 1.57 MHz | 2.13 MHz | 3.3 MHz | 5.68 MHz |
| frame.head | N/A | N/A | N/A | N/A | N/A | N/A |
| frame.middle | N/A | N/A | N/A | N/A | N/A | N/A |
| frame.random | N/A | N/A | N/A | N/A | N/A | N/A |
| frame.sameIndex | N/A | N/A | N/A | N/A | N/A | N/A |
| frame.tail | N/A | N/A | N/A | N/A | N/A | N/A |

## Cold paths before compaction

| Method / measurement | 1 | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| footage | 761 µs | 1.83 µs | 2.2 µs | 3.3 µs | 42.3 µs | 184 µs |
| attachments | N/A | N/A | N/A | N/A | N/A | N/A |
| sequence | 135 µs | 10 µs | 21.4 µs | 76.9 µs | 537 µs | 8.82 ms |

## Cold paths after compaction

| Method / measurement | 1 | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| project | 130 µs | 63.5 µs | 61.6 µs | 296 µs | 191 µs | 322 µs |
| footage | 14.7 µs | 1.57 µs | 2.5 µs | 3.47 µs | 8.63 µs | 21.5 µs |
| attachments | N/A | N/A | N/A | N/A | N/A | N/A |

## Retained state and snapshot

| Method / measurement | 1 | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| Causal entries before | 1 | 10 | 100 | 1000 | 10000 | 100000 |
| Causal entries after | 1 | 0 | 0 | 0 | 0 | 0 |
| Frames before | 1 | 0 | 0 | 0 | 0 | 0 |
| Frames after | 1 | 0 | 0 | 0 | 0 | 0 |
| Library memory before | 808 B | 1.77 kB | 9.52 kB | 69.2 kB | 878 kB | 8.64 MB |
| Library memory after | 912 B | 784 B | 912 B | 984 B | 976 B | 1 kB |
| Sequence Cues | 14 B | 8 B | 8 B | 8 B | 8 B | 8 B |
| Sequence MessagePack | 52 B | 46 B | 46 B | 46 B | 46 B | 46 B |
| Sequence MessagePack + gzip | 72 B | 66 B | 66 B | 66 B | 66 B | 66 B |

## Gossip since the previous roundtrip

| Method / measurement | 1 | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| Messages | 1 | 10 | 113 | 1125 | 11250 | 112500 |
| Mean Cues / message | 6 B | 12 B | 12.1 B | 13.7 B | 14.1 B | 15.5 B |
| Mean MessagePack / message | 47 B | 51.1 B | 51.3 B | 53.7 B | 54.2 B | 55.7 B |
| Mean MessagePack + gzip / message | 67.7 B | 71.1 B | 71.2 B | 73.6 B | 74.2 B | 76.2 B |

Measured on Node.js 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. The constructor is timed only while replacing the previous instance with its compacted Sequence. Transport, benchmark verification, encoding and explicit JS process garbage collection are outside API timings. Memory covers one owner and its runtime, including array slots; referenced application payload contents are excluded, except text code units.
