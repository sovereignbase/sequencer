# Acknowledgement-free compaction

| Mode  | Workload          | Projection length | Footage slots |    Cues | MessagePack | Projection memory | sequence() | project |
| :---- | :---------------- | ----------------: | ------------: | ------: | ----------: | ----------------: | ---------: | ------: |
| list  | untouched         |             10000 |         10000 |    15 B |     20.1 kB |           80.5 kB |    18.6 µs | 11.5 µs |
| list  | whole             |                 0 |             0 |    23 B |        61 B |             712 B |    1.37 µs | 12.3 µs |
| list  | partial-root      |              5000 |         10000 |    29 B |     15.1 kB |             81 kB |    1.14 µs | 41.4 µs |
| list  | separate-removals |                 0 |             0 |    41 B |        79 B |           1.38 kB |     1.4 µs | 11.2 µs |
| list  | many-roots        |                 0 |             0 |    33 B |        71 B |           6.53 kB |     2.8 µs | 26.4 µs |
| list  | branching-roots   |                 0 |             0 | 10.9 kB |       11 kB |            447 kB |     681 µs | 1.04 ms |
| list  | surviving-root    |              5000 |          5000 |    31 B |     10.1 kB |           41.1 kB |    9.17 µs | 9.58 µs |
| text  | untouched         |             10000 |         10000 |    15 B |     10.1 kB |           20.5 kB |     809 ns | 10.5 µs |
| text  | whole             |                 0 |             0 |    23 B |        61 B |             712 B |    1.01 µs | 13.7 µs |
| text  | partial-root      |              5000 |         10000 |    29 B |     10.1 kB |             21 kB |    1.73 µs | 12.7 µs |
| text  | separate-removals |                 0 |             0 |    41 B |        79 B |           1.38 kB |     1.3 µs | 10.9 µs |
| text  | many-roots        |                 0 |             0 |    33 B |        71 B |           6.53 kB |    2.49 µs | 27.9 µs |
| text  | branching-roots   |                 0 |             0 | 10.9 kB |       11 kB |            447 kB |     640 µs | 1.13 ms |
| text  | surviving-root    |              5000 |          5000 |    31 B |     5.07 kB |           11.1 kB |    2.16 µs | 9.19 µs |
| tuple | untouched         |               100 |           100 |   310 B |       551 B |           11.6 kB |    8.54 µs | 28.2 µs |
| tuple | deleted-history   |               100 |             0 | 30.1 kB |     30.2 kB |           1.23 MB |     871 µs | 4.95 ms |
| tuple | surviving-history |               100 |           100 | 31.1 kB |     31.4 kB |           1.23 MB |     871 µs | 4.66 ms |
| map   | untouched         |               100 |           100 |   310 B |     1.24 kB |           13.2 kB |    14.2 µs | 42.2 µs |
| map   | deleted-history   |                 0 |             0 | 30.1 kB |     30.9 kB |           1.24 MB |     926 µs |  5.2 ms |
| map   | surviving-history |               100 |           100 | 31.1 kB |       32 kB |           1.23 MB |     876 µs | 5.32 ms |
| value | untouched         |                 1 |             1 |    14 B |        53 B |             584 B |     827 ns | 8.88 µs |
| value | deleted-history   |                 0 |             0 |    29 B |        67 B |           1.19 MB |     543 µs | 4.42 ms |
| value | surviving-history |                 1 |             1 |    34 B |        73 B |           1.19 MB |     604 µs | 5.11 ms |

Means of 5 runs. List and text start with 10000 Frames. Tuple and map use at most 100 slots, value uses one, with 10000 replacements in history cases. Both Authors are registered before disconnection. No peer acknowledgement is delivered.

Application validation, attachments and batchFor are disabled. Projection memory estimates include native allocation and array slots. Referenced list values are excluded, retained text code units are included. Timings exclude setup, codecs, assertions and destruction.

30 December 2026, 08:45 UTC · Local run
