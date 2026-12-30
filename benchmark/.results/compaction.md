# Acknowledgement-free compaction

| Mode | Workload | Visible frames | Footage slots | Cues | MessagePack | Projection memory | sequence() | project |
| :--- | :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| list | untouched | 10000 | 10000 | 15 B | 20.1 kB | 80.5 kB | 23.6 µs | 24.6 µs |
| list | whole | 0 | 0 | 23 B | 61 B | 712 B | 2.6 µs | 23.7 µs |
| list | partial-root | 5000 | 10000 | 29 B | 15.1 kB | 81 kB | 3.24 µs | 75 µs |
| list | separate-removals | 0 | 0 | 41 B | 79 B | 1.38 kB | 3.45 µs | 25.7 µs |
| list | many-roots | 0 | 0 | 121 B | 159 B | 6.62 kB | 10.4 µs | 42.2 µs |
| list | surviving-root | 5000 | 5000 | 31 B | 10.1 kB | 41.1 kB | 12.5 µs | 25.9 µs |
| text | untouched | 10000 | 10000 | 15 B | 10.1 kB | 20.5 kB | 1.96 µs | 21.1 µs |
| text | whole | 0 | 0 | 23 B | 61 B | 712 B | 2.68 µs | 24 µs |
| text | partial-root | 5000 | 10000 | 29 B | 10.1 kB | 21 kB | 4.33 µs | 25.7 µs |
| text | separate-removals | 0 | 0 | 41 B | 79 B | 1.38 kB | 4.12 µs | 29.7 µs |
| text | many-roots | 0 | 0 | 121 B | 159 B | 6.62 kB | 10.8 µs | 41.2 µs |
| text | surviving-root | 5000 | 5000 | 31 B | 5.07 kB | 11.1 kB | 3.8 µs | 26 µs |

Means of 9 runs with 10000 initial Frames. Both Authors are registered before disconnection. No peer acknowledgement is delivered.

Application validation, attachments and batchFor are disabled. Projection memory estimates include native allocation and array slots. Referenced list values are excluded, retained text code units are included. Timings exclude setup, codecs, assertions and destruction.

30 December 2026, 04:46 UTC · Local run
