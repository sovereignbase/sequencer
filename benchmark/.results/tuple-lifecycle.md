# tuple lifecycle

28 December 2026, 14:51 UTC · Local run

Scale: causal entries retained in the live instance before the sequence-project roundtrip.
Application validation, optional attachments and batchFor: disabled. Registered Actors exchange acknowledgements.
N/A: unsupported. —: no calls sampled. Times and rates are means of independent runs.

## Hot paths since the previous roundtrip

| Method / measurement | 1 | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| apply | — | — | 232 kHz | 223 kHz | 234 kHz | 267 kHz |
| apply.insert | — | — | 279 kHz | 347 kHz | 372 kHz | 417 kHz |
| apply.remove | — | — | 200 kHz | 262 kHz | 256 kHz | 315 kHz |
| apply.replace | — | — | 145 kHz | 152 kHz | 190 kHz | 207 kHz |
| insert | 31.2 kHz | 73.9 kHz | 210 kHz | 227 kHz | 304 kHz | 435 kHz |
| insert.head | 31.2 kHz | — | 195 kHz | 190 kHz | 291 kHz | 424 kHz |
| insert.middle | — | 58.1 kHz | 175 kHz | 227 kHz | 305 kHz | 361 kHz |
| insert.random | — | 121 kHz | 241 kHz | 232 kHz | 340 kHz | 459 kHz |
| insert.sameIndex | — | 103 kHz | 198 kHz | 236 kHz | 246 kHz | 461 kHz |
| insert.tail | — | 113 kHz | 298 kHz | 269 kHz | 347 kHz | 480 kHz |
| remove | — | — | 136 kHz | 183 kHz | 237 kHz | 261 kHz |
| remove.head | — | — | 112 kHz | 172 kHz | 235 kHz | 272 kHz |
| remove.middle | — | — | 164 kHz | 180 kHz | 233 kHz | 274 kHz |
| remove.random | — | — | — | 194 kHz | 245 kHz | 313 kHz |
| remove.sameIndex | — | — | 143 kHz | 188 kHz | 245 kHz | 252 kHz |
| remove.tail | — | — | 169 kHz | 192 kHz | 231 kHz | 268 kHz |
| replace | — | 55.2 kHz | 128 kHz | 156 kHz | 209 kHz | 261 kHz |
| replace.head | — | 49.3 kHz | 138 kHz | 156 kHz | 201 kHz | 265 kHz |
| replace.middle | — | 69.5 kHz | 148 kHz | 144 kHz | 213 kHz | 259 kHz |
| replace.random | — | — | 149 kHz | 149 kHz | 201 kHz | 259 kHz |
| replace.sameIndex | — | — | 98 kHz | 171 kHz | 225 kHz | 265 kHz |
| replace.tail | — | — | 141 kHz | 166 kHz | 216 kHz | 271 kHz |
| frame | 746 kHz | 880 kHz | 1.13 MHz | 1.27 MHz | 2.4 MHz | 3.03 MHz |
| frame.head | 272 kHz | 320 kHz | 517 kHz | 625 kHz | 1.6 MHz | 1.85 MHz |
| frame.middle | 1.04 MHz | 1.39 MHz | 1.62 MHz | 1.48 MHz | 3.44 MHz | 4 MHz |
| frame.random | 1.44 MHz | 1.62 MHz | 1.82 MHz | 1.39 MHz | 2.01 MHz | 2.04 MHz |
| frame.sameIndex | 2.22 MHz | 1.64 MHz | 2.26 MHz | 2.43 MHz | 3.05 MHz | 5.22 MHz |
| frame.tail | 1.64 MHz | 1.87 MHz | 2.28 MHz | 2.38 MHz | 4.22 MHz | 5.62 MHz |

## Cold paths before compaction

| Method / measurement | 1 | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| footage | 162 µs | 21 µs | 18.8 µs | 19.6 µs | 49.9 µs | 60.4 µs |
| attachments | N/A | N/A | N/A | N/A | N/A | N/A |
| sequence | 93.9 µs | 21.4 µs | 33 µs | 81.4 µs | 930 µs | 5.87 ms |

## Cold paths after compaction

| Method / measurement | 1 | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| project | 127 µs | 107 µs | 79.5 µs | 91.7 µs | 367 µs | 323 µs |
| footage | 15 µs | 6.43 µs | 19.2 µs | 12.1 µs | 31.1 µs | 28.3 µs |
| attachments | N/A | N/A | N/A | N/A | N/A | N/A |

## Retained state and snapshot

| Method / measurement | 1 | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| Causal entries before | 1 | 10 | 100 | 1000 | 10000 | 100000 |
| Causal entries after | 1 | 6 | 23.333333333333332 | 67.33333333333333 | 73.33333333333333 | 69.33333333333333 |
| Frames before | 100 | 100 | 100 | 100 | 100 | 100 |
| Frames after | 100 | 100 | 100 | 100 | 100 | 100 |
| Library memory before | 1.65 kB | 2.75 kB | 10.6 kB | 95.1 kB | 942 kB | 9.63 MB |
| Library memory after | 1.75 kB | 2.47 kB | 4.93 kB | 11 kB | 11.6 kB | 11.4 kB |
| Sequence Cues | 14 B | 30 B | 114 B | 340 B | 394 B | 394 B |
| Sequence MessagePack | 53 B | 74 B | 178 B | 566 B | 655 B | 782 B |
| Sequence MessagePack + gzip | 73.7 B | 94.7 B | 199 B | 508 B | 569 B | 540 B |

## Gossip since the previous roundtrip

| Method / measurement | 1 | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| Messages | 1 | 9 | 101.33333333333333 | 1082.6666666666667 | 11103.333333333334 | 111629.33333333333 |
| Mean Cues / message | 5 B | 9.33 B | 11.5 B | 13.2 B | 13.8 B | 15.2 B |
| Mean MessagePack / message | 45 B | 49.3 B | 51.1 B | 53.5 B | 54.1 B | 55.6 B |
| Mean MessagePack + gzip / message | 65.7 B | 69.8 B | 71.2 B | 73.7 B | 74.5 B | 76.2 B |

Measured on Node.js 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. The constructor is timed only while replacing the previous instance with its compacted Sequence. Transport, benchmark verification, encoding and explicit JS process garbage collection are outside API timings. Memory covers one owner and its runtime, including array slots; referenced application payload contents are excluded, except text code units.
