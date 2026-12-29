# map lifecycle

29 December 2026, 16:46 UTC · Local run

Scale: causal entries retained after the sequence-project roundtrip, in both directions. The pre-compaction history is recorded separately.
Application validation, optional attachments and batchFor: disabled. Registered Authors exchange acknowledgements.
Times and rates are means of independent runs.

## Scale up

### Hot paths since the previous roundtrip

| Method / measurement | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| apply.average | 85.8 kHz | 113 kHz | 97.8 kHz | 112 kHz | 125 kHz |
| apply.concurrent | 89.9 kHz | 115 kHz | 106 kHz | 122 kHz | 141 kHz |
| apply.insert | 105 kHz | 139 kHz | 114 kHz | 136 kHz | 151 kHz |
| apply.insert.concurrent | 99.6 kHz | 138 kHz | 121 kHz | 145 kHz | 173 kHz |
| apply.remove | 113 kHz | 126 kHz | 105 kHz | 117 kHz | 121 kHz |
| apply.remove.concurrent | 128 kHz | 128 kHz | 124 kHz | 142 kHz | 153 kHz |
| apply.replace | 68.1 kHz | 82.6 kHz | 69.7 kHz | 76.2 kHz | 84.3 kHz |
| apply.replace.concurrent | 78.4 kHz | 92.1 kHz | 88.7 kHz | 94.9 kHz | 111 kHz |
| insert | 97.9 kHz | 112 kHz | 114 kHz | 132 kHz | 152 kHz |
| remove | 105 kHz | 114 kHz | 103 kHz | 111 kHz | 128 kHz |
| replace | 82 kHz | 105 kHz | 90.4 kHz | 101 kHz | 117 kHz |
| frame | 372 kHz | 486 kHz | 327 kHz | 320 kHz | 402 kHz |

### Mean measured calls per run

| Method / measurement | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| apply.average | 18 | 212.4 | 2,154 | 21,574.8 | 216,117.6 |
| insert | 12.6 | 142.6 | 1,436 | 14,383.6 | 144,078.8 |
| remove | 6.6 | 70.8 | 718.2 | 7,191.8 | 72,039.4 |
| replace | 6 | 70.8 | 718 | 7,191.6 | 72,039.2 |
| frame | 4 | 36.4 | 360 | 3,596.8 | 36,020.6 |

### Cold paths before compaction

| Method / measurement | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| footage | 4.92 µs | 17.3 µs | 174 µs | 1.07 ms | 9.63 ms |
| attachments | 3.32 µs | 12.3 µs | 97.9 µs | 820 µs | 7.77 ms |
| sequence | 27.4 µs | 131 µs | 1.3 ms | 12.1 ms | 113 ms |

### Cold paths after compaction

| Method / measurement | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| project | 98.5 µs | 168 µs | 852 µs | 6.51 ms | 82.2 ms |
| merge | 40.5 µs | 114 µs | 1.01 ms | 6.73 ms | 96.6 ms |
| footage | 3.24 µs | 9.84 µs | 51.8 µs | 328 µs | 5.1 ms |
| attachments | 2.64 µs | 13 µs | 51.8 µs | 293 µs | 4.99 ms |

### Retained state and snapshot

| Method / measurement | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Causal entries before | 60.6 | 718.2 | 7273.8 | 72871.6 | 730438.6 |
| Causal entries after | 10 | 100 | 1000 | 10000 | 100000 |
| Frames before | 7 | 78.8 | 796.6 | 7988.4 | 80027.8 |
| Frames after | 7 | 78.8 | 796.6 | 7988.4 | 80027.8 |
| Library memory before | 11.3 kB | 73.9 kB | 812 kB | 7.75 MB | 73.9 MB |
| Library memory after | 7.52 kB | 18.5 kB | 142 kB | 1.43 MB | 16.1 MB |
| Sequence Cues | 59.8 B | 528 B | 5.95 kB | 67.1 kB | 751 kB |
| Sequence MessagePack | 116 B | 985 B | 11.4 kB | 121 kB | 1.64 MB |
| Sequence MessagePack + gzip | 137 B | 766 B | 7.66 kB | 74.4 kB | 812 kB |

### Gossip since the previous roundtrip

| Method / measurement | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Messages | 67.8 | 779.8 | 7898.4 | 79108.4 | 792432 |
| Mean Cues / message | 11.9 B | 13.8 B | 14.4 B | 15.6 B | 16.3 B |
| Mean MessagePack / message | 52.2 B | 54.9 B | 57.2 B | 58.6 B | 61.1 B |
| Mean MessagePack + gzip / message | 72.7 B | 75.8 B | 78.3 B | 80 B | 82.4 B |

## Scale down

### Hot paths since the previous roundtrip

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| apply.average | 117 kHz | 108 kHz | 127 kHz | 106 kHz | 121 kHz |
| apply.concurrent | 134 kHz | 120 kHz | 144 kHz | 114 kHz | 138 kHz |
| apply.insert | 129 kHz | 120 kHz | 139 kHz | 123 kHz | 129 kHz |
| apply.insert.concurrent | 155 kHz | 139 kHz | 172 kHz | 133 kHz | 152 kHz |
| apply.remove | 118 kHz | 110 kHz | 136 kHz | 123 kHz | 142 kHz |
| apply.remove.concurrent | 151 kHz | 134 kHz | 158 kHz | 131 kHz | 171 kHz |
| apply.replace | 80.7 kHz | 75.5 kHz | 84.5 kHz | 73.2 kHz | 81.1 kHz |
| apply.replace.concurrent | 107 kHz | 97.5 kHz | 116 kHz | 91.1 kHz | 109 kHz |
| insert | 130 kHz | 119 kHz | 134 kHz | 109 kHz | 102 kHz |
| remove | 131 kHz | 123 kHz | 144 kHz | 130 kHz | 137 kHz |
| replace | 111 kHz | 105 kHz | 121 kHz | 99.7 kHz | 103 kHz |
| frame | 387 kHz | 414 kHz | 539 kHz | 615 kHz | 715 kHz |

### Mean measured calls per run

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| apply.average | 145,042.8 | 13,522.8 | 1,340.4 | 136.8 | 13.2 |
| insert | 48,348.6 | 4,508 | 447.2 | 46.2 | 4.6 |
| remove | 120,869.2 | 11,269.6 | 1,117.6 | 114.2 | 10.8 |
| replace | 48,347.6 | 4,507.6 | 446.8 | 45.6 | 4.4 |
| frame | 24,174.8 | 2,254.8 | 224.4 | 23.8 | 3.2 |

### Cold paths before compaction

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| footage | 2.27 ms | 151 µs | 25.4 µs | 7.64 µs | 5.38 µs |
| attachments | 1.94 ms | 121 µs | 16.8 µs | 4.66 µs | 3.36 µs |
| sequence | 119 ms | 7.58 ms | 907 µs | 183 µs | 81.8 µs |

### Cold paths after compaction

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| project | 6.21 ms | 517 µs | 271 µs | 92.2 µs | 81.2 µs |
| merge | 8.02 ms | 3.43 ms | 128 µs | 35.1 µs | 17.3 µs |
| footage | 369 µs | 32.6 µs | 57.9 µs | 4.72 µs | 3.48 µs |
| attachments | 362 µs | 29.7 µs | 11.9 µs | 10.5 µs | 2.78 µs |

### Retained state and snapshot

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Causal entries before | 639773.8 | 61062 | 6078.4 | 617.6 | 62 |
| Causal entries after | 10000 | 1000 | 100 | 10 | 1 |
| Frames before | 7507.2 | 745.6 | 75.2 | 7.2 | 1 |
| Frames after | 7507.2 | 745.6 | 75.2 | 7.2 | 1 |
| Library memory before | 57.9 MB | 8.51 MB | 3.36 MB | 2.9 MB | 2.86 MB |
| Library memory after | 3.96 MB | 2.97 MB | 2.86 MB | 2.85 MB | 2.85 MB |
| Sequence Cues | 71.2 kB | 6.98 kB | 563 B | 68.2 B | 17 B |
| Sequence MessagePack | 159 kB | 15.8 kB | 1.48 kB | 193 B | 66 B |
| Sequence MessagePack + gzip | 78.4 kB | 7.8 kB | 804 B | 169 B | 87.4 B |

### Gossip since the previous roundtrip

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Messages | 628520.2 | 58600.4 | 5810 | 593.8 | 57 |
| Mean Cues / message | 16.2 B | 15.6 B | 14.7 B | 13.9 B | 13 B |
| Mean MessagePack / message | 60.1 B | 59.5 B | 58.6 B | 57.8 B | 57 B |
| Mean MessagePack + gzip / message | 81.3 B | 80.4 B | 79.4 B | 78.3 B | 77.2 B |

Measured on Node.js 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. The constructor is timed only while replacing the previous instance with its compacted Sequence. Transport, benchmark verification, encoding and explicit JS process garbage collection are outside API timings. Memory covers one owner and its runtime, including array slots; referenced application payload contents are excluded, except text code units.
