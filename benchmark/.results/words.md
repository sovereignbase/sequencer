# Words benchmarks

2026-11-29T09:24:25.960Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/46246631278)

3 runs, 6,000 edits. Median results; string Footage in both modes.

| Workload | Words | Snapshot KiB | Snapshot gzip KiB | Mean update B | Encode ops/s | Load ops/s | Receive batches/s |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| append | unpacked | 5.90 | 3.61 | 22.88 | 66,408 | 260,655 | 492 |
| append | packed | 5.90 | 3.61 | 13.98 | 68,228 | 295,787 | 553 |
| prepend | unpacked | 40.07 | 18.07 | 22.94 | 3,298 | 1,251 | 388 |
| prepend | packed | 5.90 | 3.62 | 13.99 | 64,224 | 2,354 | 411 |
| random | unpacked | 138.05 | 57.31 | 39.88 | 892 | 292 | 140 |
| random | packed | 49.58 | 35.37 | 23.45 | 41,633 | 708 | 192 |
| concurrent | unpacked | 92.22 | 42.76 | 32.34 | 1,226 | 366 | 175 |
| concurrent | packed | 38.94 | 28.21 | 20.71 | 40,635 | 774 | 218 |

## API and transport latency

| Workload | Words | Operation | Median ns | IQR ns |
| --- | --- | --- | ---: | ---: |
| append | numeric | sequence | 247.15 | 188.19 |
| append | numeric | encode | 15058.48 | 239.72 |
| append | numeric | decode | 1966.97 | 174.30 |
| append | numeric | create | 1627.26 | 287.61 |
| append | numeric | load | 3836.49 | 263.71 |
| append | numeric | apply | 937175.87 | 43875.33 |
| append | numeric | receive | 2031410.52 | 66677.83 |
| append | binary | sequence | 401.27 | 78.36 |
| append | binary | encode | 14656.83 | 996.39 |
| append | binary | decode | 1808.16 | 296.88 |
| append | binary | create | 1533.89 | 123.61 |
| append | binary | load | 3380.81 | 496.93 |
| append | binary | apply | 939699.31 | 27953.76 |
| append | binary | receive | 1809475.68 | 366914.25 |
| prepend | numeric | sequence | 283130.37 | 13843.84 |
| prepend | numeric | encode | 303174.16 | 2392.90 |
| prepend | numeric | decode | 104224.94 | 5076.96 |
| prepend | numeric | create | 627504.10 | 76347.19 |
| prepend | numeric | load | 799335.44 | 10147.17 |
| prepend | numeric | apply | 1507690.82 | 75792.08 |
| prepend | numeric | receive | 2578805.40 | 150081.67 |
| prepend | binary | sequence | 235516.16 | 1801.49 |
| prepend | binary | encode | 15570.47 | 567.98 |
| prepend | binary | decode | 1837.49 | 370.95 |
| prepend | binary | create | 405921.60 | 7281.08 |
| prepend | binary | load | 424849.75 | 3013.46 |
| prepend | binary | apply | 1606804.09 | 73461.51 |
| prepend | binary | receive | 2430526.10 | 76992.70 |
| random | numeric | sequence | 732058.87 | 11712.72 |
| random | numeric | encode | 1121286.60 | 12257.92 |
| random | numeric | decode | 769368.89 | 7970.64 |
| random | numeric | create | 2192954.22 | 468280.56 |
| random | numeric | load | 3427153.27 | 155421.03 |
| random | numeric | apply | 4734217.73 | 374378.78 |
| random | numeric | receive | 7166572.57 | 134605.50 |
| random | binary | sequence | 568838.47 | 4091.60 |
| random | binary | encode | 24019.15 | 2272.52 |
| random | binary | decode | 1925.29 | 696.56 |
| random | binary | create | 1394281.92 | 30442.50 |
| random | binary | load | 1412334.33 | 29572.14 |
| random | binary | apply | 3978607.46 | 225059.29 |
| random | binary | receive | 5195872.20 | 94083.95 |
| concurrent | numeric | sequence | 605079.17 | 10471.41 |
| concurrent | numeric | encode | 815438.21 | 70571.04 |
| concurrent | numeric | decode | 557064.47 | 201581.82 |
| concurrent | numeric | create | 1752287.31 | 564383.83 |
| concurrent | numeric | load | 2729185.53 | 354597.94 |
| concurrent | numeric | apply | 3874454.00 | 127560.82 |
| concurrent | numeric | receive | 5710459.89 | 234126.39 |
| concurrent | binary | sequence | 464193.33 | 9866.97 |
| concurrent | binary | encode | 24609.03 | 237.60 |
| concurrent | binary | decode | 1716.59 | 249.58 |
| concurrent | binary | create | 1257663.55 | 15436.04 |
| concurrent | binary | load | 1291813.51 | 62155.04 |
| concurrent | binary | apply | 3243019.81 | 46354.65 |
| concurrent | binary | receive | 4585571.73 | 14256.86 |

Measured on Node 24.22.3, V8 13.6.233.17-node.63, linux x64, AMD EPYC 9V74 80-Core Processor. Random and concurrent workloads mix insertion, removal and replacement. Concurrent authors edit independent views. Sizes use MessagePack; updates are encoded individually. Load includes decoding and construction. Receive includes decoding and applying one complete edit batch. Preparation, checks, destruction and explicit JS process garbage collection are outside timings.
