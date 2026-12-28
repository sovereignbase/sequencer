# value lifecycle

28 December 2026, 16:32 UTC · Local run

Scale: causal entries retained after the sequence-project roundtrip, in both directions. The pre-compaction history is recorded separately.
Application validation, optional attachments and batchFor: disabled. Registered Actors exchange acknowledgements.
N/A: unsupported. —: no calls sampled. Times and rates are means of independent runs.

## Scale up

### Hot paths since the previous roundtrip

| Method / measurement | 1 | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| apply | — | N/A | N/A | N/A | N/A | N/A |
| apply.insert | — | N/A | N/A | N/A | N/A | N/A |
| apply.remove | — | N/A | N/A | N/A | N/A | N/A |
| apply.replace | — | N/A | N/A | N/A | N/A | N/A |
| insert | 42.1 kHz | N/A | N/A | N/A | N/A | N/A |
| insert.head | N/A | N/A | N/A | N/A | N/A | N/A |
| insert.middle | N/A | N/A | N/A | N/A | N/A | N/A |
| insert.random | N/A | N/A | N/A | N/A | N/A | N/A |
| insert.sameIndex | N/A | N/A | N/A | N/A | N/A | N/A |
| insert.tail | N/A | N/A | N/A | N/A | N/A | N/A |
| remove | — | N/A | N/A | N/A | N/A | N/A |
| remove.head | N/A | N/A | N/A | N/A | N/A | N/A |
| remove.middle | N/A | N/A | N/A | N/A | N/A | N/A |
| remove.random | N/A | N/A | N/A | N/A | N/A | N/A |
| remove.sameIndex | N/A | N/A | N/A | N/A | N/A | N/A |
| remove.tail | N/A | N/A | N/A | N/A | N/A | N/A |
| replace | — | N/A | N/A | N/A | N/A | N/A |
| replace.head | N/A | N/A | N/A | N/A | N/A | N/A |
| replace.middle | N/A | N/A | N/A | N/A | N/A | N/A |
| replace.random | N/A | N/A | N/A | N/A | N/A | N/A |
| replace.sameIndex | N/A | N/A | N/A | N/A | N/A | N/A |
| replace.tail | N/A | N/A | N/A | N/A | N/A | N/A |
| frame | 291 kHz | N/A | N/A | N/A | N/A | N/A |
| frame.head | N/A | N/A | N/A | N/A | N/A | N/A |
| frame.middle | N/A | N/A | N/A | N/A | N/A | N/A |
| frame.random | N/A | N/A | N/A | N/A | N/A | N/A |
| frame.sameIndex | N/A | N/A | N/A | N/A | N/A | N/A |
| frame.tail | N/A | N/A | N/A | N/A | N/A | N/A |

### Mean measured calls per run

| Method / measurement | 1 | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| apply | 0 | N/A | N/A | N/A | N/A | N/A |
| insert | 1 | N/A | N/A | N/A | N/A | N/A |
| remove | 0 | N/A | N/A | N/A | N/A | N/A |
| replace | 0 | N/A | N/A | N/A | N/A | N/A |
| frame | 1 | N/A | N/A | N/A | N/A | N/A |

### Cold paths before compaction

| Method / measurement | 1 | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| footage | 3.56 µs | N/A | N/A | N/A | N/A | N/A |
| attachments | N/A | N/A | N/A | N/A | N/A | N/A |
| sequence | 78.7 µs | N/A | N/A | N/A | N/A | N/A |

### Cold paths after compaction

| Method / measurement | 1 | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| project | 96.4 µs | N/A | N/A | N/A | N/A | N/A |
| footage | 4.62 µs | N/A | N/A | N/A | N/A | N/A |
| attachments | N/A | N/A | N/A | N/A | N/A | N/A |

### Retained state and snapshot

| Method / measurement | 1 | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| Causal entries before | 1 | N/A | N/A | N/A | N/A | N/A |
| Causal entries after | 1 | N/A | N/A | N/A | N/A | N/A |
| Frames before | 1 | N/A | N/A | N/A | N/A | N/A |
| Frames after | 1 | N/A | N/A | N/A | N/A | N/A |
| Library memory before | 1.45 kB | N/A | N/A | N/A | N/A | N/A |
| Library memory after | 1.5 kB | N/A | N/A | N/A | N/A | N/A |
| Sequence Cues | 14 B | N/A | N/A | N/A | N/A | N/A |
| Sequence MessagePack | 52 B | N/A | N/A | N/A | N/A | N/A |
| Sequence MessagePack + gzip | 72.2 B | N/A | N/A | N/A | N/A | N/A |

### Gossip since the previous roundtrip

| Method / measurement | 1 | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| Messages | 1 | N/A | N/A | N/A | N/A | N/A |
| Mean Cues / message | 6 B | N/A | N/A | N/A | N/A | N/A |
| Mean MessagePack / message | 47 B | N/A | N/A | N/A | N/A | N/A |
| Mean MessagePack + gzip / message | 67.4 B | N/A | N/A | N/A | N/A | N/A |

## Scale down

### Hot paths since the previous roundtrip

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| apply | N/A | N/A | N/A | N/A | — |
| apply.insert | N/A | N/A | N/A | N/A | — |
| apply.remove | N/A | N/A | N/A | N/A | — |
| apply.replace | N/A | N/A | N/A | N/A | — |
| insert | N/A | N/A | N/A | N/A | — |
| insert.head | N/A | N/A | N/A | N/A | N/A |
| insert.middle | N/A | N/A | N/A | N/A | N/A |
| insert.random | N/A | N/A | N/A | N/A | N/A |
| insert.sameIndex | N/A | N/A | N/A | N/A | N/A |
| insert.tail | N/A | N/A | N/A | N/A | N/A |
| remove | N/A | N/A | N/A | N/A | — |
| remove.head | N/A | N/A | N/A | N/A | N/A |
| remove.middle | N/A | N/A | N/A | N/A | N/A |
| remove.random | N/A | N/A | N/A | N/A | N/A |
| remove.sameIndex | N/A | N/A | N/A | N/A | N/A |
| remove.tail | N/A | N/A | N/A | N/A | N/A |
| replace | N/A | N/A | N/A | N/A | — |
| replace.head | N/A | N/A | N/A | N/A | N/A |
| replace.middle | N/A | N/A | N/A | N/A | N/A |
| replace.random | N/A | N/A | N/A | N/A | N/A |
| replace.sameIndex | N/A | N/A | N/A | N/A | N/A |
| replace.tail | N/A | N/A | N/A | N/A | N/A |
| frame | N/A | N/A | N/A | N/A | 447 kHz |
| frame.head | N/A | N/A | N/A | N/A | N/A |
| frame.middle | N/A | N/A | N/A | N/A | N/A |
| frame.random | N/A | N/A | N/A | N/A | N/A |
| frame.sameIndex | N/A | N/A | N/A | N/A | N/A |
| frame.tail | N/A | N/A | N/A | N/A | N/A |

### Mean measured calls per run

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| apply | N/A | N/A | N/A | N/A | 0 |
| insert | N/A | N/A | N/A | N/A | 0 |
| remove | N/A | N/A | N/A | N/A | 0 |
| replace | N/A | N/A | N/A | N/A | 0 |
| frame | N/A | N/A | N/A | N/A | 1 |

### Cold paths before compaction

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| footage | N/A | N/A | N/A | N/A | 2.02 µs |
| attachments | N/A | N/A | N/A | N/A | N/A |
| sequence | N/A | N/A | N/A | N/A | 16.5 µs |

### Cold paths after compaction

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| project | N/A | N/A | N/A | N/A | 61.5 µs |
| footage | N/A | N/A | N/A | N/A | 3.12 µs |
| attachments | N/A | N/A | N/A | N/A | N/A |

### Retained state and snapshot

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Causal entries before | N/A | N/A | N/A | N/A | 1 |
| Causal entries after | N/A | N/A | N/A | N/A | 1 |
| Frames before | N/A | N/A | N/A | N/A | 1 |
| Frames after | N/A | N/A | N/A | N/A | 1 |
| Library memory before | N/A | N/A | N/A | N/A | 1.5 kB |
| Library memory after | N/A | N/A | N/A | N/A | 1.5 kB |
| Sequence Cues | N/A | N/A | N/A | N/A | 14 B |
| Sequence MessagePack | N/A | N/A | N/A | N/A | 52 B |
| Sequence MessagePack + gzip | N/A | N/A | N/A | N/A | 72.2 B |

### Gossip since the previous roundtrip

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Messages | N/A | N/A | N/A | N/A | 0 |
| Mean Cues / message | N/A | N/A | N/A | N/A | — |
| Mean MessagePack / message | N/A | N/A | N/A | N/A | — |
| Mean MessagePack + gzip / message | N/A | N/A | N/A | N/A | — |

With causally synchronized Value writes, compaction retains at most one entry; larger compacted checkpoints are N/A.

Measured on Node.js 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. The constructor is timed only while replacing the previous instance with its compacted Sequence. Transport, benchmark verification, encoding and explicit JS process garbage collection are outside API timings. Memory covers one owner and its runtime, including array slots; referenced application payload contents are excluded, except text code units.
