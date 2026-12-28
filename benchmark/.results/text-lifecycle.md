# text lifecycle

28 December 2026, 14:50 UTC · Local run

Scale: causal entries retained in the live instance before the sequence-project roundtrip.
Application validation, optional attachments and batchFor: disabled. Registered Actors exchange acknowledgements.
N/A: unsupported. —: no calls sampled. Times and rates are means of independent runs.

## Hot paths since the previous roundtrip

| Method / measurement | 1 | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| apply | — | — | 153 kHz | 171 kHz | 180 kHz | 155 kHz |
| apply.insert | — | — | 214 kHz | 241 kHz | 229 kHz | 199 kHz |
| apply.remove | — | — | 190 kHz | 198 kHz | 204 kHz | 172 kHz |
| apply.replace | — | — | 103 kHz | 120 kHz | 136 kHz | 121 kHz |
| insert | 21.2 kHz | 87.9 kHz | 227 kHz | 213 kHz | 265 kHz | 298 kHz |
| insert.head | 21.2 kHz | 21.1 kHz | 205 kHz | 230 kHz | 320 kHz | 241 kHz |
| insert.middle | — | 111 kHz | 235 kHz | 272 kHz | 258 kHz | 351 kHz |
| insert.random | — | 163 kHz | 201 kHz | 261 kHz | 210 kHz | 230 kHz |
| insert.sameIndex | — | 191 kHz | 244 kHz | 241 kHz | 302 kHz | 337 kHz |
| insert.tail | — | 221 kHz | 266 kHz | 209 kHz | 392 kHz | 427 kHz |
| remove | — | 71.2 kHz | 131 kHz | 172 kHz | 195 kHz | 245 kHz |
| remove.head | — | 71.2 kHz | 102 kHz | 159 kHz | 209 kHz | 275 kHz |
| remove.middle | — | — | 138 kHz | 174 kHz | 193 kHz | 262 kHz |
| remove.random | — | — | 161 kHz | 182 kHz | 175 kHz | 194 kHz |
| remove.sameIndex | — | — | 161 kHz | 184 kHz | 208 kHz | 261 kHz |
| remove.tail | — | — | — | 167 kHz | 199 kHz | 253 kHz |
| replace | — | 77.4 kHz | 105 kHz | 143 kHz | 151 kHz | 177 kHz |
| replace.head | — | 57 kHz | 107 kHz | 134 kHz | 101 kHz | 164 kHz |
| replace.middle | — | 102 kHz | 130 kHz | 130 kHz | 172 kHz | 181 kHz |
| replace.random | — | 141 kHz | 126 kHz | 139 kHz | 158 kHz | 156 kHz |
| replace.sameIndex | — | — | 106 kHz | 153 kHz | 208 kHz | 188 kHz |
| replace.tail | — | — | 97.7 kHz | 164 kHz | 214 kHz | 218 kHz |
| frame | 777 kHz | 939 kHz | 1.14 MHz | 1.13 MHz | 1.33 MHz | 1.14 MHz |
| frame.head | 218 kHz | 315 kHz | 494 kHz | 517 kHz | 1.05 MHz | 1.17 MHz |
| frame.middle | 1.94 MHz | 1.47 MHz | 1.29 MHz | 1.38 MHz | 1.46 MHz | 1.27 MHz |
| frame.random | 2.59 MHz | 1.56 MHz | 1.64 MHz | 1.32 MHz | 840 kHz | 508 kHz |
| frame.sameIndex | 2.83 MHz | 2.61 MHz | 1.91 MHz | 1.77 MHz | 1.94 MHz | 1.94 MHz |
| frame.tail | 2.87 MHz | 3.33 MHz | 2.38 MHz | 2.83 MHz | 3.1 MHz | 5.22 MHz |

## Cold paths before compaction

| Method / measurement | 1 | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| footage | 126 µs | 9.13 µs | 15.8 µs | 37.4 µs | 726 µs | 3.35 ms |
| attachments | 76 µs | 1.63 µs | 1.77 µs | 1.93 µs | 95.5 µs | 98.1 µs |
| sequence | 73.3 µs | 240 µs | 49.1 µs | 131 µs | 4.43 ms | 17.4 ms |

## Cold paths after compaction

| Method / measurement | 1 | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| project | 342 µs | 78.9 µs | 85.5 µs | 169 µs | 999 µs | 7.49 ms |
| footage | 18.8 µs | 3.2 µs | 9.37 µs | 28.8 µs | 185 µs | 1.54 ms |
| attachments | 8.7 µs | 1.1 µs | 1.97 µs | 1.4 µs | 7.93 µs | 27.7 µs |

## Retained state and snapshot

| Method / measurement | 1 | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| Causal entries before | 1 | 10 | 100 | 1000 | 10000 | 100000 |
| Causal entries after | 1 | 5 | 43.333333333333336 | 407.6666666666667 | 4060.6666666666665 | 40648.333333333336 |
| Frames before | 1 | 9.333333333333334 | 45 | 413.6666666666667 | 4085.3333333333335 | 40827 |
| Frames after | 1 | 9.333333333333334 | 45 | 413.6666666666667 | 4085.3333333333335 | 40827 |
| Library memory before | 871 B | 2.36 kB | 19.7 kB | 133 kB | 1.17 MB | 12.7 MB |
| Library memory after | 933 B | 2.13 kB | 10.6 kB | 88.7 kB | 796 kB | 8.5 MB |
| Sequence Cues | 13 B | 26.3 B | 143 B | 1.44 kB | 14.8 kB | 169 kB |
| Sequence MessagePack | 52 B | 73.7 B | 227 B | 1.89 kB | 18.9 kB | 210 kB |
| Sequence MessagePack + gzip | 72 B | 94.3 B | 248 B | 1.53 kB | 13.7 kB | 135 kB |

## Gossip since the previous roundtrip

| Method / measurement | 1 | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| Messages | 1 | 15 | 109.33333333333333 | 1100.6666666666667 | 11021 | 110229 |
| Mean Cues / message | 5 B | 9.71 B | 11.3 B | 12.6 B | 13.1 B | 14.4 B |
| Mean MessagePack / message | 45 B | 49.5 B | 50.9 B | 52.3 B | 52.7 B | 54 B |
| Mean MessagePack + gzip / message | 66 B | 70 B | 70.8 B | 72.2 B | 72.8 B | 74.1 B |

Measured on Node.js 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. The constructor is timed only while replacing the previous instance with its compacted Sequence. Transport, benchmark verification, encoding and explicit JS process garbage collection are outside API timings. Memory covers one owner and its runtime, including array slots; referenced application payload contents are excluded, except text code units.
