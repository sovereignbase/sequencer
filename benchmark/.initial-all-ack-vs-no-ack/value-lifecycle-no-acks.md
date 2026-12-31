# value lifecycle

31 December 2026, 00:40 UTC · Local run

Scale: Value history without ACK delivery. History carries over between checkpoints. Each interval completes a full measurement cycle reaching the history target. Actual counts are recorded below. There is no scale down.
Application validation, optional attachments and batchFor: disabled. No ACKs delivered after Author registration. Each replica restores its own snapshot.
Times and rates are means of independent runs.

## Scale up

### Hot paths since the previous roundtrip

| Method / measurement     |      10 |     100 |     1000 |   10000 |
| :----------------------- | ------: | ------: | -------: | ------: |
| apply.average            | 138 kHz | 144 kHz |  113 kHz | 150 kHz |
| apply.concurrent         | 130 kHz | 122 kHz |  111 kHz | 125 kHz |
| apply.insert             | 204 kHz | 233 kHz |  203 kHz | 253 kHz |
| apply.insert.concurrent  | 135 kHz | 135 kHz |  122 kHz | 138 kHz |
| apply.remove             | 181 kHz | 189 kHz |  128 kHz | 195 kHz |
| apply.remove.concurrent  | 140 kHz | 133 kHz |  133 kHz | 158 kHz |
| apply.replace            | 103 kHz | 134 kHz |  126 kHz | 148 kHz |
| apply.replace.concurrent | 119 kHz | 106 kHz | 91.5 kHz | 103 kHz |
| insert                   | 117 kHz | 127 kHz |  137 kHz | 149 kHz |
| remove                   | 133 kHz | 133 kHz |  135 kHz | 148 kHz |
| replace                  | 107 kHz | 128 kHz |  121 kHz | 129 kHz |
| frame                    | 811 kHz | 602 kHz |  466 kHz | 464 kHz |

### Mean measured calls per run

| Method / measurement |  10 | 100 | 1000 | 10000 |
| :------------------- | --: | --: | ---: | ----: |
| apply.average        |   6 |  18 |  216 | 2,160 |
| insert               |   4 |  12 |  144 | 1,440 |
| remove               |   2 |   6 |   72 |   720 |
| replace              |   2 |   6 |   72 |   720 |
| frame                |   2 |   4 |   37 |   361 |

### Cold paths before compaction

| Method / measurement |      10 |     100 |    1000 |   10000 |
| :------------------- | ------: | ------: | ------: | ------: |
| footage              | 1.78 µs | 2.22 µs | 2.72 µs | 2.26 µs |
| sequence             | 16.1 µs | 19.3 µs | 92.5 µs |  775 µs |

### Cold paths after compaction

| Method / measurement |      10 |     100 |    1000 |   10000 |
| :------------------- | ------: | ------: | ------: | ------: |
| project              | 54.8 µs | 90.4 µs |  308 µs | 6.14 ms |
| merge                | 29.7 µs | 76.3 µs |  468 µs | 4.72 ms |
| footage              | 1.44 µs | 3.28 µs | 2.24 µs | 8.42 µs |

### Retained state and snapshot

| Method / measurement        |      10 |     100 |    1000 |   10000 |
| :-------------------------- | ------: | ------: | ------: | ------: |
| Causal entries before       |      26 |     101 |    1001 |   10001 |
| Causal entries after        |      26 |     101 |    1001 |   10001 |
| Frames before               |       1 |       1 |       1 |       1 |
| Frames after                |       1 |       1 |       1 |       1 |
| Library memory before       | 7.47 kB | 13.1 kB | 97.8 kB |  862 kB |
| Library memory after        | 7.31 kB |   13 kB | 73.8 kB |  674 kB |
| Sequence Cues               |    80 B |   244 B | 2.46 kB | 25.1 kB |
| Sequence MessagePack        |   118 B |   282 B |  2.5 kB | 25.1 kB |
| Sequence MessagePack + gzip |   139 B |   290 B | 1.57 kB | 14.7 kB |

### Gossip since the previous roundtrip

| Method / measurement              |     10 |    100 |   1000 |  10000 |
| :-------------------------------- | -----: | -----: | -----: | -----: |
| Messages                          |     14 |     42 |    504 |   5040 |
| Mean Cues / message               | 16.6 B |   17 B | 19.3 B | 19.9 B |
| Mean MessagePack / message        | 57.7 B | 58.1 B | 61.3 B | 62.4 B |
| Mean MessagePack + gzip / message | 76.2 B | 76.4 B | 80.4 B | 81.3 B |

Measured on Node.js 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. The constructor is timed only while replacing the previous instance with its compacted Sequence. Transport, benchmark verification, encoding and explicit JS process garbage collection are outside API timings. Memory covers one owner and its runtime, including array slots; referenced application payload contents are excluded, except text code units.
