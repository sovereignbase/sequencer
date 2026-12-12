# Words benchmarks

2026-12-12T15:50:59.750Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/48993212821)

3 runs, 6,000 edits. Median results; string Footage in both modes.

| Workload | Words | Snapshot KiB | Snapshot gzip KiB | Mean update B | Encode ops/s | Load ops/s | Receive batches/s |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| append | unpacked | 5.90 | 3.61 | 22.88 | 68,242 | 325,041 | 546 |
| append | packed | 5.90 | 3.61 | 13.98 | 67,407 | 400,584 | 570 |
| prepend | unpacked | 40.07 | 18.07 | 22.94 | 4,317 | 1,590 | 432 |
| prepend | packed | 5.90 | 3.62 | 13.99 | 70,455 | 3,040 | 485 |
| random | unpacked | 138.05 | 57.31 | 39.88 | 988 | 413 | 158 |
| random | packed | 49.58 | 35.38 | 23.45 | 33,810 | 973 | 211 |
| concurrent | unpacked | 92.23 | 42.78 | 32.34 | 1,405 | 480 | 193 |
| concurrent | packed | 38.94 | 28.17 | 20.71 | 40,629 | 1,012 | 246 |

## API and transport latency

| Workload | Words | Operation | Median ns | IQR ns |
| --- | --- | --- | ---: | ---: |
| append | numeric | sequence | 202.50 | 47.54 |
| append | numeric | encode | 14653.69 | 1087.04 |
| append | numeric | decode | 1538.47 | 244.02 |
| append | numeric | create | 1200.56 | 177.93 |
| append | numeric | load | 3076.54 | 130.20 |
| append | numeric | apply | 898549.71 | 112710.83 |
| append | numeric | receive | 1831997.32 | 129983.39 |
| append | binary | sequence | 253.41 | 33.75 |
| append | binary | encode | 14835.19 | 1348.87 |
| append | binary | decode | 1784.58 | 129.31 |
| append | binary | create | 913.96 | 94.83 |
| append | binary | load | 2496.35 | 123.36 |
| append | binary | apply | 919392.18 | 70009.83 |
| append | binary | receive | 1754823.66 | 143995.89 |
| prepend | numeric | sequence | 237954.92 | 8246.85 |
| prepend | numeric | encode | 231625.59 | 10340.75 |
| prepend | numeric | decode | 87117.52 | 6022.31 |
| prepend | numeric | create | 485518.74 | 77830.50 |
| prepend | numeric | load | 628750.35 | 29612.75 |
| prepend | numeric | apply | 1301814.77 | 50456.31 |
| prepend | numeric | receive | 2317135.00 | 31657.75 |
| prepend | binary | sequence | 190821.09 | 2995.23 |
| prepend | binary | encode | 14193.43 | 162.89 |
| prepend | binary | decode | 1758.12 | 109.71 |
| prepend | binary | create | 315337.81 | 2155.02 |
| prepend | binary | load | 328949.78 | 5948.96 |
| prepend | binary | apply | 1286238.97 | 33343.30 |
| prepend | binary | receive | 2060318.04 | 55801.11 |
| random | numeric | sequence | 594355.04 | 4699.03 |
| random | numeric | encode | 1012554.52 | 20682.48 |
| random | numeric | decode | 626972.83 | 70384.15 |
| random | numeric | create | 1551460.12 | 333049.40 |
| random | numeric | load | 2419635.00 | 101155.18 |
| random | numeric | apply | 4435241.42 | 90773.83 |
| random | numeric | receive | 6309696.00 | 327098.44 |
| random | binary | sequence | 449302.39 | 4593.19 |
| random | binary | encode | 29577.28 | 1858.74 |
| random | binary | decode | 1572.20 | 614.19 |
| random | binary | create | 1050591.33 | 97379.87 |
| random | binary | load | 1027462.31 | 93517.78 |
| random | binary | apply | 3551854.13 | 55297.71 |
| random | binary | receive | 4750301.82 | 16325.82 |
| concurrent | numeric | sequence | 470257.80 | 5576.90 |
| concurrent | numeric | encode | 711905.92 | 2576.19 |
| concurrent | numeric | decode | 459703.67 | 1721.83 |
| concurrent | numeric | create | 1270057.20 | 188884.75 |
| concurrent | numeric | load | 2083421.79 | 53052.93 |
| concurrent | numeric | apply | 3267879.62 | 116346.78 |
| concurrent | numeric | receive | 5178762.60 | 321417.65 |
| concurrent | binary | sequence | 397761.59 | 30383.83 |
| concurrent | binary | encode | 24613.14 | 1967.14 |
| concurrent | binary | decode | 1848.52 | 246.96 |
| concurrent | binary | create | 942249.11 | 42162.86 |
| concurrent | binary | load | 987981.37 | 39997.73 |
| concurrent | binary | apply | 2895263.89 | 81043.09 |
| concurrent | binary | receive | 4057838.15 | 466049.51 |

Measured on Node 24.22.3, V8 13.6.233.17-node.63, linux x64, Intel(R) Xeon(R) 6973P-C. Random and concurrent workloads mix insertion, removal and replacement. Concurrent authors edit independent views. Sizes use MessagePack; updates are encoded individually. Load includes decoding and construction. Receive includes decoding and applying one complete edit batch. Preparation, checks, destruction and explicit JS process garbage collection are outside timings.
