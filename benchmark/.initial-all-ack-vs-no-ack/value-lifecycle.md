# value lifecycle

31 December 2026, 00:34 UTC · Local run

Scale: Value history before compaction. Each interval starts with one compacted entry and completes a full measurement cycle reaching the history target. Actual counts are recorded below. There is no scale down.
Application validation, optional attachments and batchFor: disabled. All ACKs delivered.
Times and rates are means of independent runs.

## Scale up

### Hot paths since the previous roundtrip

| Method / measurement     |       10 |     100 |    1000 |   10000 |
| :----------------------- | -------: | ------: | ------: | ------: |
| apply.average            |  112 kHz | 143 kHz | 151 kHz | 182 kHz |
| apply.concurrent         |  102 kHz | 127 kHz | 138 kHz | 164 kHz |
| apply.insert             |  158 kHz | 194 kHz | 205 kHz | 261 kHz |
| apply.insert.concurrent  |  102 kHz | 121 kHz | 134 kHz | 168 kHz |
| apply.remove             |  154 kHz | 186 kHz | 176 kHz | 241 kHz |
| apply.remove.concurrent  |  125 kHz | 153 kHz | 182 kHz | 202 kHz |
| apply.replace            | 88.1 kHz | 130 kHz | 139 kHz | 165 kHz |
| apply.replace.concurrent | 87.9 kHz | 115 kHz | 115 kHz | 138 kHz |
| insert                   | 88.4 kHz | 134 kHz | 134 kHz | 181 kHz |
| remove                   | 92.2 kHz | 130 kHz | 136 kHz | 129 kHz |
| replace                  |   91 kHz | 120 kHz | 128 kHz | 151 kHz |
| frame                    |  635 kHz | 621 kHz | 374 kHz | 578 kHz |

### Mean measured calls per run

| Method / measurement |  10 | 100 | 1000 | 10000 |
| :------------------- | --: | --: | ---: | ----: |
| apply.average        |   6 |  24 |  240 | 2,400 |
| insert               |   4 |  16 |  160 | 1,600 |
| remove               |   2 |   8 |   80 |   800 |
| replace              |   2 |   8 |   80 |   800 |
| frame                |   2 |   5 |   41 |   401 |

### Cold paths before compaction

| Method / measurement |      10 |     100 |    1000 |   10000 |
| :------------------- | ------: | ------: | ------: | ------: |
| footage              | 2.44 µs |  1.9 µs | 1.64 µs | 1.76 µs |
| sequence             | 13.4 µs | 18.6 µs | 92.4 µs |  775 µs |

### Cold paths after compaction

| Method / measurement |      10 |     100 |    1000 |   10000 |
| :------------------- | ------: | ------: | ------: | ------: |
| project              | 57.2 µs | 51.2 µs | 58.8 µs |  161 µs |
| merge                |   13 µs | 12.3 µs | 9.88 µs | 22.5 µs |
| footage              | 1.76 µs | 3.28 µs | 1.46 µs | 2.44 µs |

### Retained state and snapshot

| Method / measurement        |      10 |     100 |    1000 |   10000 |
| :-------------------------- | ------: | ------: | ------: | ------: |
| Causal entries before       |      26 |     101 |    1001 |   10001 |
| Causal entries after        |       1 |       1 |       1 |       1 |
| Frames before               |       1 |       1 |       1 |       1 |
| Frames after                |       1 |       1 |       1 |       1 |
| Library memory before       | 4.02 kB | 10.3 kB | 69.1 kB |  870 kB |
| Library memory after        | 1.86 kB | 1.86 kB | 1.86 kB | 1.86 kB |
| Sequence Cues               |    15 B |    15 B |    16 B |    16 B |
| Sequence MessagePack        |    53 B |    53 B |    56 B |    56 B |
| Sequence MessagePack + gzip |  73.2 B |  73.4 B |    77 B |    77 B |

### Gossip since the previous roundtrip

| Method / measurement              |     10 |    100 |   1000 |  10000 |
| :-------------------------------- | -----: | -----: | -----: | -----: |
| Messages                          |     25 |    100 |   1000 |  10000 |
| Mean Cues / message               | 13.2 B | 13.5 B | 15.1 B | 15.5 B |
| Mean MessagePack / message        | 52.3 B | 52.5 B | 54.7 B | 55.3 B |
| Mean MessagePack + gzip / message | 72.6 B | 72.9 B | 75.6 B |   76 B |

Measured on Node.js 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. The constructor is timed only while replacing the previous instance with its compacted Sequence. Transport, benchmark verification, encoding and explicit JS process garbage collection are outside API timings. Memory covers one owner and its runtime, including array slots; referenced application payload contents are excluded, except text code units.
