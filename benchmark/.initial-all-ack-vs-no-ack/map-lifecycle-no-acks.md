# map lifecycle

31 December 2026, 00:37 UTC · Local run

Scale: causal entries after acknowledged compaction, in both directions. Actual retained history is recorded separately.
Application validation, optional attachments and batchFor: disabled. No ACKs delivered after Author registration. Each replica restores its own snapshot.
Times and rates are means of independent runs.

## Scale up

### Hot paths since the previous roundtrip

| Method / measurement     |      10 |     100 |    1000 |   10000 |
| :----------------------- | ------: | ------: | ------: | ------: |
| apply.average            | 189 kHz | 195 kHz | 204 kHz | 252 kHz |
| apply.concurrent         | 211 kHz | 207 kHz | 232 kHz | 281 kHz |
| apply.insert             | 219 kHz | 291 kHz | 316 kHz | 385 kHz |
| apply.insert.concurrent  | 265 kHz | 293 kHz | 304 kHz | 377 kHz |
| apply.remove             | 209 kHz | 192 kHz | 178 kHz | 229 kHz |
| apply.remove.concurrent  | 241 kHz | 246 kHz | 264 kHz | 311 kHz |
| apply.replace            | 125 kHz | 137 kHz | 134 kHz | 163 kHz |
| apply.replace.concurrent | 163 kHz | 151 kHz | 172 kHz | 210 kHz |
| insert                   | 227 kHz | 223 kHz | 238 kHz | 293 kHz |
| remove                   | 224 kHz | 221 kHz | 236 kHz | 269 kHz |
| replace                  | 187 kHz | 181 kHz | 176 kHz | 233 kHz |
| frame                    | 996 kHz | 687 kHz | 656 kHz | 711 kHz |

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
| footage              | 3.44 µs | 12.9 µs | 99.5 µs |  830 µs |
| attachments          | 2.58 µs | 10.4 µs |   67 µs |  682 µs |
| sequence             | 16.2 µs | 79.9 µs |  614 µs | 6.48 ms |

### Cold paths after compaction

| Method / measurement |      10 |     100 |    1000 |   10000 |
| :------------------- | ------: | ------: | ------: | ------: |
| project              | 60.1 µs |  249 µs | 2.36 ms | 23.5 ms |
| merge                | 50.7 µs |  397 µs | 3.57 ms | 33.9 ms |
| footage              | 2.74 µs | 8.78 µs | 71.4 µs |  712 µs |
| attachments          | 2.18 µs | 11.1 µs |   63 µs |  781 µs |

### Retained state and snapshot

| Method / measurement        |      10 |     100 |    1000 |   10000 |
| :-------------------------- | ------: | ------: | ------: | ------: |
| Causal entries before       |    61.8 |   780.6 |  7990.8 | 79896.6 |
| Causal entries after        |    61.8 |   780.6 |  7990.8 | 79896.6 |
| Frames before               |     7.8 |    79.6 |   800.8 |  7995.8 |
| Frames after                |     7.8 |    79.6 |   800.8 |  7995.8 |
| Library memory before       | 16.5 kB | 79.9 kB |  806 kB | 7.85 MB |
| Library memory after        | 16.9 kB | 72.9 kB |  708 kB | 7.21 MB |
| Sequence Cues               |   210 B | 2.94 kB | 34.6 kB |  401 kB |
| Sequence MessagePack        |   278 B | 3.54 kB | 43.3 kB |  490 kB |
| Sequence MessagePack + gzip |   290 B | 2.78 kB | 32.4 kB |  347 kB |

### Gossip since the previous roundtrip

| Method / measurement              |     10 |    100 |   1000 |   10000 |
| :-------------------------------- | -----: | -----: | -----: | ------: |
| Messages                          |   42.8 |  502.2 | 5044.4 | 50356.6 |
| Mean Cues / message               | 12.5 B | 14.4 B | 14.9 B |  16.4 B |
| Mean MessagePack / message        | 54.6 B | 57.7 B | 61.2 B |  62.8 B |
| Mean MessagePack + gzip / message | 74.1 B | 77.5 B | 80.9 B |  82.6 B |

## Scale down

### Hot paths since the previous roundtrip

| Method / measurement     |    1000 |      100 |       10 |        1 |
| :----------------------- | ------: | -------: | -------: | -------: |
| apply.average            | 259 kHz |  191 kHz |   87 kHz | 13.9 kHz |
| apply.concurrent         | 304 kHz |  291 kHz |  273 kHz |  278 kHz |
| apply.insert             | 387 kHz |  341 kHz |  252 kHz | 84.2 kHz |
| apply.insert.concurrent  | 425 kHz |  410 kHz |  391 kHz |  396 kHz |
| apply.remove             | 224 kHz |  227 kHz |  238 kHz |  228 kHz |
| apply.remove.concurrent  | 335 kHz |  315 kHz |  307 kHz |  259 kHz |
| apply.replace            | 161 kHz | 76.1 kHz | 20.3 kHz | 2.48 kHz |
| apply.replace.concurrent | 220 kHz |  213 kHz |  194 kHz |  232 kHz |
| insert                   | 291 kHz |  275 kHz |  268 kHz |  278 kHz |
| remove                   | 296 kHz |  299 kHz |  302 kHz |  300 kHz |
| replace                  | 232 kHz |  235 kHz |  228 kHz |  224 kHz |
| frame                    | 827 kHz |  887 kHz |  842 kHz | 1.17 MHz |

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
| footage              |  125 µs | 77.9 µs |  105 µs | 59.8 µs |
| attachments          |  121 µs | 68.8 µs |   57 µs | 55.7 µs |
| sequence             | 9.81 ms | 11.2 ms | 10.4 ms |   10 ms |

### Cold paths after compaction

| Method / measurement |    1000 |     100 |      10 |       1 |
| :------------------- | ------: | ------: | ------: | ------: |
| project              | 37.1 ms | 39.7 ms | 38.7 ms | 40.1 ms |
| merge                | 60.5 ms | 56.7 ms | 62.9 ms | 60.1 ms |
| footage              | 95.4 µs | 70.9 µs | 67.9 µs | 64.6 µs |
| attachments          |  106 µs | 59.5 µs | 56.5 µs | 58.6 µs |

### Retained state and snapshot

| Method / measurement        |     1000 |      100 |       10 |        1 |
| :-------------------------- | -------: | -------: | -------: | -------: |
| Causal entries before       | 133877.6 | 138988.8 | 139516.8 | 139571.4 |
| Causal entries after        | 133877.6 | 138988.8 | 139516.8 | 139571.4 |
| Frames before               |    748.8 |     76.2 |      7.4 |        1 |
| Frames after                |    748.8 |     76.2 |      7.4 |        1 |
| Library memory before       |  12.3 MB |  16.4 MB |  16.8 MB |  16.9 MB |
| Library memory after        |  11.1 MB |  11.3 MB |  11.3 MB |  11.3 MB |
| Sequence Cues               |   595 kB |   611 kB |   613 kB |   613 kB |
| Sequence MessagePack        |   681 kB |   695 kB |   696 kB |   697 kB |
| Sequence MessagePack + gzip |   498 kB |   510 kB |   511 kB |   511 kB |

### Gossip since the previous roundtrip

| Method / measurement              |    1000 |    100 |     10 |      1 |
| :-------------------------------- | ------: | -----: | -----: | -----: |
| Messages                          | 36244.6 |   3381 |  348.8 |     36 |
| Mean Cues / message               |  18.5 B | 17.6 B | 16.6 B | 15.1 B |
| Mean MessagePack / message        |  65.3 B | 65.4 B | 64.4 B |   63 B |
| Mean MessagePack + gzip / message |  84.4 B | 84.3 B | 83.2 B | 82.1 B |

Measured on Node.js 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. The constructor is timed only while replacing the previous instance with its compacted Sequence. Transport, benchmark verification, encoding and explicit JS process garbage collection are outside API timings. Memory covers one owner and its runtime, including array slots; referenced application payload contents are excluded, except text code units.
