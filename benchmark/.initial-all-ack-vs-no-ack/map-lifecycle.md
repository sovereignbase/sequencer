# map lifecycle

31 December 2026, 00:32 UTC · Local run

Scale: causal entries after acknowledged compaction, in both directions. Actual retained history is recorded separately.
Application validation, optional attachments and batchFor: disabled. All ACKs delivered.
Times and rates are means of independent runs.

## Scale up

### Hot paths since the previous roundtrip

| Method / measurement     |      10 |     100 |    1000 |   10000 |
| :----------------------- | ------: | ------: | ------: | ------: |
| apply.average            | 191 kHz | 171 kHz | 191 kHz | 232 kHz |
| apply.concurrent         | 217 kHz | 185 kHz | 212 kHz | 271 kHz |
| apply.insert             | 173 kHz | 201 kHz | 227 kHz | 295 kHz |
| apply.insert.concurrent  | 255 kHz | 235 kHz | 255 kHz | 318 kHz |
| apply.remove             | 234 kHz | 201 kHz | 204 kHz | 216 kHz |
| apply.remove.concurrent  | 241 kHz | 205 kHz | 235 kHz | 319 kHz |
| apply.replace            | 133 kHz | 130 kHz | 127 kHz | 156 kHz |
| apply.replace.concurrent | 175 kHz | 145 kHz | 168 kHz | 211 kHz |
| insert                   | 233 kHz | 206 kHz | 208 kHz | 279 kHz |
| remove                   | 207 kHz | 183 kHz | 192 kHz | 243 kHz |
| replace                  | 183 kHz | 169 kHz | 163 kHz | 209 kHz |
| frame                    | 813 kHz | 536 kHz | 530 kHz | 639 kHz |

### Mean measured calls per run

| Method / measurement |   10 |   100 |    1000 |    10000 |
| :------------------- | ---: | ----: | ------: | -------: |
| apply.average        |   18 | 214.8 | 2,161.2 | 21,580.8 |
| insert               | 12.8 | 143.8 |   1,442 | 14,388.6 |
| remove               |    6 |    72 |   720.8 |  7,193.6 |
| replace              |    6 |  71.6 |   720.4 |  7,193.6 |
| frame                |    4 |  36.8 |   361.2 |  3,597.8 |

### Cold paths before compaction

| Method / measurement |      10 |     100 |    1000 |   10000 |
| :------------------- | ------: | ------: | ------: | ------: |
| footage              |  3.9 µs | 14.3 µs |  110 µs |  952 µs |
| attachments          | 2.44 µs | 10.8 µs | 73.7 µs |  711 µs |
| sequence             | 16.3 µs | 95.1 µs |  867 µs | 7.93 ms |

### Cold paths after compaction

| Method / measurement |      10 |     100 |    1000 |   10000 |
| :------------------- | ------: | ------: | ------: | ------: |
| project              | 49.1 µs |  119 µs |  398 µs | 3.28 ms |
| merge                | 18.9 µs | 55.3 µs |  453 µs | 4.32 ms |
| footage              |  2.2 µs | 8.02 µs | 51.4 µs |  382 µs |
| attachments          | 1.84 µs |  8.1 µs | 56.7 µs |  534 µs |

### Retained state and snapshot

| Method / measurement        |      10 |     100 |    1000 |   10000 |
| :-------------------------- | ------: | ------: | ------: | ------: |
| Causal entries before       |    61.8 |   728.8 |  7310.2 | 72905.8 |
| Causal entries after        |      10 |     100 |    1000 |   10000 |
| Frames before               |     7.8 |    79.6 |   800.8 |  7995.8 |
| Frames after                |     7.8 |    79.6 |   800.8 |  7995.8 |
| Library memory before       | 11.3 kB | 82.8 kB |  812 kB | 7.75 MB |
| Library memory after        | 7.54 kB | 18.5 kB |  142 kB | 1.43 MB |
| Sequence Cues               |  56.4 B |   528 B | 5.89 kB |   67 kB |
| Sequence MessagePack        |   113 B |   989 B | 11.3 kB |  121 kB |
| Sequence MessagePack + gzip |   134 B |   770 B | 7.66 kB | 74.4 kB |

### Gossip since the previous roundtrip

| Method / measurement              |     10 |    100 |   1000 |  10000 |
| :-------------------------------- | -----: | -----: | -----: | -----: |
| Messages                          |   66.8 |    789 | 7926.4 |  79131 |
| Mean Cues / message               | 12.3 B | 13.9 B | 14.4 B | 15.6 B |
| Mean MessagePack / message        | 52.7 B |   55 B | 57.2 B | 58.6 B |
| Mean MessagePack + gzip / message | 73.2 B | 75.7 B | 78.1 B |   80 B |

## Scale down

### Hot paths since the previous roundtrip

| Method / measurement     |    1000 |      100 |      10 |       1 |
| :----------------------- | ------: | -------: | ------: | ------: |
| apply.average            | 246 kHz |  289 kHz | 213 kHz | 116 kHz |
| apply.concurrent         | 274 kHz |  327 kHz | 241 kHz | 162 kHz |
| apply.insert             | 281 kHz |  323 kHz | 212 kHz |  76 kHz |
| apply.insert.concurrent  | 337 kHz |  407 kHz | 296 kHz | 186 kHz |
| apply.remove             | 254 kHz |  302 kHz | 251 kHz | 140 kHz |
| apply.remove.concurrent  | 326 kHz |  359 kHz | 256 kHz | 200 kHz |
| apply.replace            | 169 kHz |  192 kHz | 150 kHz |  85 kHz |
| apply.replace.concurrent | 206 kHz |  256 kHz | 196 kHz | 128 kHz |
| insert                   | 274 kHz |  321 kHz | 247 kHz | 146 kHz |
| remove                   | 264 kHz |  327 kHz | 263 kHz | 190 kHz |
| replace                  | 224 kHz |  270 kHz | 225 kHz | 141 kHz |
| frame                    | 742 kHz | 1.05 MHz | 835 kHz | 718 kHz |

### Mean measured calls per run

| Method / measurement |     1000 |     100 |    10 |    1 |
| :------------------- | -------: | ------: | ----: | ---: |
| apply.average        | 14,497.2 | 1,351.2 | 139.2 | 14.4 |
| insert               |    4,834 |   453.4 |  47.2 |  5.2 |
| remove               |   12,081 |   1,126 |   116 | 11.6 |
| replace              |  4,832.4 |   450.4 |  46.4 |  4.8 |
| frame                |  2,417.2 |   226.2 |  24.2 |  3.4 |

### Cold paths before compaction

| Method / measurement |    1000 |     100 |      10 |       1 |
| :------------------- | ------: | ------: | ------: | ------: |
| footage              |  100 µs | 11.6 µs | 6.76 µs | 2.94 µs |
| attachments          |   85 µs | 9.44 µs | 3.84 µs | 3.46 µs |
| sequence             | 6.45 ms |  543 µs |  101 µs | 20.1 µs |

### Cold paths after compaction

| Method / measurement |    1000 |     100 |      10 |       1 |
| :------------------- | ------: | ------: | ------: | ------: |
| project              |  358 µs |  189 µs |  123 µs | 72.6 µs |
| merge                |  471 µs | 49.6 µs | 25.7 µs | 15.6 µs |
| footage              | 20.7 µs | 7.56 µs | 2.84 µs | 1.38 µs |
| attachments          | 37.2 µs | 8.04 µs | 2.16 µs | 2.68 µs |

### Retained state and snapshot

| Method / measurement        |    1000 |     100 |     10 |      1 |
| :-------------------------- | ------: | ------: | -----: | -----: |
| Causal entries before       |   63981 |  6111.2 |    628 |   64.6 |
| Causal entries after        |    1000 |     100 |     10 |      1 |
| Frames before               |   748.8 |    76.2 |    7.4 |      1 |
| Frames after                |   748.8 |    76.2 |    7.4 |      1 |
| Library memory before       |    6 MB |  750 kB | 254 kB | 208 kB |
| Library memory after        |  317 kB |  213 kB | 203 kB | 202 kB |
| Sequence Cues               | 6.96 kB |   546 B | 66.4 B |   15 B |
| Sequence MessagePack        | 14.1 kB | 1.32 kB |  178 B |   62 B |
| Sequence MessagePack + gzip | 8.01 kB |   846 B |  169 B |   83 B |

### Gossip since the previous roundtrip

| Method / measurement              |    1000 |    100 |     10 |      1 |
| :-------------------------------- | ------: | -----: | -----: | -----: |
| Messages                          | 62822.8 | 5858.2 |    604 |     62 |
| Mean Cues / message               |  15.5 B | 14.6 B | 13.9 B | 12.6 B |
| Mean MessagePack / message        |  57.5 B | 57.1 B | 56.4 B | 55.2 B |
| Mean MessagePack + gzip / message |  78.9 B | 78.5 B | 77.6 B | 76.1 B |

Measured on Node.js 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. The constructor is timed only while replacing the previous instance with its compacted Sequence. Transport, benchmark verification, encoding and explicit JS process garbage collection are outside API timings. Memory covers one owner and its runtime, including array slots; referenced application payload contents are excluded, except text code units.
