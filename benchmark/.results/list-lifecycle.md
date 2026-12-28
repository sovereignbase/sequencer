# list lifecycle

28 December 2026, 14:50 UTC · Local run

Scale: causal entries retained in the live instance before the sequence-project roundtrip.
Application validation, optional attachments and batchFor: disabled. Registered Actors exchange acknowledgements.
N/A: unsupported. —: no calls sampled. Times and rates are means of independent runs.

## Hot paths since the previous roundtrip

| Method / measurement | 1 | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| apply | — | — | 146 kHz | 169 kHz | 171 kHz | 177 kHz |
| apply.insert | — | — | 207 kHz | 261 kHz | 250 kHz | 227 kHz |
| apply.remove | — | — | 194 kHz | 185 kHz | 213 kHz | 205 kHz |
| apply.replace | — | — | 97.7 kHz | 120 kHz | 119 kHz | 130 kHz |
| insert | 12.5 kHz | 79.6 kHz | 231 kHz | 260 kHz | 336 kHz | 363 kHz |
| insert.head | 12.5 kHz | 19.5 kHz | 178 kHz | 263 kHz | 316 kHz | 362 kHz |
| insert.middle | — | 122 kHz | 255 kHz | 227 kHz | 357 kHz | 377 kHz |
| insert.random | — | 179 kHz | 270 kHz | 295 kHz | 272 kHz | 247 kHz |
| insert.sameIndex | — | 177 kHz | 285 kHz | 294 kHz | 359 kHz | 435 kHz |
| insert.tail | — | 160 kHz | 272 kHz | 291 kHz | 418 kHz | 519 kHz |
| remove | — | 61.7 kHz | 75.7 kHz | 176 kHz | 160 kHz | 242 kHz |
| remove.head | — | 61.7 kHz | 64.2 kHz | 171 kHz | 162 kHz | 275 kHz |
| remove.middle | — | — | 151 kHz | 167 kHz | 160 kHz | 270 kHz |
| remove.random | — | — | 100 kHz | 175 kHz | 184 kHz | 206 kHz |
| remove.sameIndex | — | — | 199 kHz | 193 kHz | 202 kHz | 239 kHz |
| remove.tail | — | — | — | 180 kHz | 213 kHz | 253 kHz |
| replace | — | 81.6 kHz | 128 kHz | 128 kHz | 165 kHz | 192 kHz |
| replace.head | — | 61.9 kHz | 112 kHz | 118 kHz | 164 kHz | 185 kHz |
| replace.middle | — | 113 kHz | 151 kHz | 146 kHz | 133 kHz | 180 kHz |
| replace.random | — | 132 kHz | 160 kHz | 119 kHz | 166 kHz | 157 kHz |
| replace.sameIndex | — | — | 105 kHz | 154 kHz | 215 kHz | 229 kHz |
| replace.tail | — | — | 141 kHz | 165 kHz | 223 kHz | 237 kHz |
| frame | 855 kHz | 1.17 MHz | 1.4 MHz | 1.34 MHz | 1.41 MHz | 1.29 MHz |
| frame.head | 230 kHz | 434 kHz | 634 kHz | 724 kHz | 1.12 MHz | 1.53 MHz |
| frame.middle | 2.47 MHz | 1.53 MHz | 1.52 MHz | 1.49 MHz | 1.61 MHz | 1.64 MHz |
| frame.random | 4.47 MHz | 1.63 MHz | 2.17 MHz | 1.34 MHz | 847 kHz | 521 kHz |
| frame.sameIndex | 4.54 MHz | 2.98 MHz | 2.06 MHz | 2.09 MHz | 2.13 MHz | 2.05 MHz |
| frame.tail | 2.8 MHz | 3.17 MHz | 2.64 MHz | 2.77 MHz | 3.24 MHz | 5.33 MHz |

## Cold paths before compaction

| Method / measurement | 1 | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| footage | 139 µs | 7.53 µs | 17.5 µs | 56 µs | 1.51 ms | 5.15 ms |
| attachments | 78.5 µs | 1.53 µs | 1.83 µs | 2.3 µs | 116 µs | 88.5 µs |
| sequence | 83.1 µs | 97.9 µs | 47.3 µs | 161 µs | 2.16 ms | 23.2 ms |

## Cold paths after compaction

| Method / measurement | 1 | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| project | 148 µs | 310 µs | 86.6 µs | 213 µs | 1.12 ms | 7.75 ms |
| footage | 15.7 µs | 5.17 µs | 8.4 µs | 37.8 µs | 182 µs | 1.36 ms |
| attachments | 6.7 µs | 1.1 µs | 1.83 µs | 1.53 µs | 9.23 µs | 31.6 µs |

## Retained state and snapshot

| Method / measurement | 1 | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| Causal entries before | 1 | 10 | 100 | 1000 | 10000 | 100000 |
| Causal entries after | 1 | 5 | 43.333333333333336 | 407.6666666666667 | 4060.6666666666665 | 40648.333333333336 |
| Frames before | 1 | 9.333333333333334 | 45 | 413.6666666666667 | 4085.3333333333335 | 40827 |
| Frames after | 1 | 9.333333333333334 | 45 | 413.6666666666667 | 4085.3333333333335 | 40827 |
| Library memory before | 877 B | 2.42 kB | 20.1 kB | 136 kB | 1.21 MB | 13.1 MB |
| Library memory after | 939 B | 2.19 kB | 10.9 kB | 91.2 kB | 820 kB | 8.75 MB |
| Sequence Cues | 13 B | 26.3 B | 143 B | 1.44 kB | 14.8 kB | 169 kB |
| Sequence MessagePack | 52 B | 73.7 B | 228 B | 2.62 kB | 27.1 kB | 317 kB |
| Sequence MessagePack + gzip | 72.7 B | 94 B | 250 B | 1.97 kB | 19.8 kB | 218 kB |

## Gossip since the previous roundtrip

| Method / measurement | 1 | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| Messages | 1 | 15 | 109.33333333333333 | 1100.6666666666667 | 11021 | 110229 |
| Mean Cues / message | 5 B | 9.71 B | 11.3 B | 12.6 B | 13.1 B | 14.4 B |
| Mean MessagePack / message | 45 B | 49.5 B | 50.9 B | 53.4 B | 54 B | 55.6 B |
| Mean MessagePack + gzip / message | 66 B | 69.6 B | 71 B | 73.6 B | 74.1 B | 75.9 B |

Measured on Node.js 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. The constructor is timed only while replacing the previous instance with its compacted Sequence. Transport, benchmark verification, encoding and explicit JS process garbage collection are outside API timings. Memory covers one owner and its runtime, including array slots; referenced application payload contents are excluded, except text code units.
