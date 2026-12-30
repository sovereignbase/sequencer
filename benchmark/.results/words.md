# Words benchmarks

2026-12-30T00:50:51.207Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/52648070772)

3 runs, 6,000 edits. Median results; string Footage in both modes.

| Workload | Words | Snapshot KiB | Snapshot gzip KiB | Mean update B | Encode ops/s | Load ops/s | Receive batches/s |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| append | unpacked | 5.90 | 3.61 | 22.88 | 67,068 | 277,097 | 468 |
| append | packed | 5.90 | 3.61 | 13.98 | 62,404 | 391,649 | 515 |
| prepend | unpacked | 40.07 | 18.07 | 22.94 | 3,704 | 1,299 | 378 |
| prepend | packed | 5.90 | 3.62 | 13.99 | 68,291 | 2,578 | 395 |
| random | unpacked | 138.05 | 57.31 | 39.88 | 882 | 324 | 139 |
| random | packed | 49.58 | 35.37 | 23.45 | 38,932 | 760 | 192 |
| concurrent | unpacked | 92.22 | 42.73 | 32.34 | 1,224 | 378 | 186 |
| concurrent | packed | 38.94 | 28.16 | 20.71 | 40,104 | 835 | 224 |

## API and transport latency

| Workload | Words | Operation | Median ns | IQR ns |
| --- | --- | --- | ---: | ---: |
| append | numeric | sequence | 205.38 | 171.45 |
| append | numeric | encode | 14910.29 | 2045.52 |
| append | numeric | decode | 1992.63 | 118.81 |
| append | numeric | create | 1495.56 | 124.39 |
| append | numeric | load | 3608.85 | 326.11 |
| append | numeric | apply | 940184.87 | 53208.45 |
| append | numeric | receive | 2138314.71 | 40928.87 |
| append | binary | sequence | 312.12 | 38.48 |
| append | binary | encode | 16024.57 | 1273.15 |
| append | binary | decode | 1949.77 | 86.43 |
| append | binary | create | 1254.65 | 84.88 |
| append | binary | load | 2553.31 | 177.50 |
| append | binary | apply | 993005.65 | 10168.31 |
| append | binary | receive | 1940419.77 | 235643.72 |
| prepend | numeric | sequence | 278694.59 | 21169.42 |
| prepend | numeric | encode | 269975.10 | 33646.95 |
| prepend | numeric | decode | 107184.27 | 1778.35 |
| prepend | numeric | create | 614166.93 | 109206.34 |
| prepend | numeric | load | 769534.92 | 12904.43 |
| prepend | numeric | apply | 1525059.03 | 7596.05 |
| prepend | numeric | receive | 2646333.16 | 42355.04 |
| prepend | binary | sequence | 236759.96 | 5224.68 |
| prepend | binary | encode | 14643.11 | 175.69 |
| prepend | binary | decode | 1959.98 | 36.57 |
| prepend | binary | create | 365577.55 | 51236.92 |
| prepend | binary | load | 387916.08 | 5033.75 |
| prepend | binary | apply | 1551506.67 | 87872.91 |
| prepend | binary | receive | 2529267.00 | 160511.93 |
| random | numeric | sequence | 718567.79 | 21521.09 |
| random | numeric | encode | 1133690.24 | 35633.66 |
| random | numeric | decode | 724841.51 | 54536.14 |
| random | numeric | create | 1994213.00 | 409755.57 |
| random | numeric | load | 3082763.82 | 187903.94 |
| random | numeric | apply | 4669939.64 | 366321.51 |
| random | numeric | receive | 7182968.43 | 239942.01 |
| random | binary | sequence | 557516.06 | 9116.85 |
| random | binary | encode | 25685.77 | 1462.47 |
| random | binary | decode | 1948.22 | 440.92 |
| random | binary | create | 1331041.34 | 49198.92 |
| random | binary | load | 1315832.95 | 13470.34 |
| random | binary | apply | 3947096.08 | 70954.12 |
| random | binary | receive | 5205063.70 | 135553.20 |
| concurrent | numeric | sequence | 590712.71 | 14494.39 |
| concurrent | numeric | encode | 816855.94 | 30830.25 |
| concurrent | numeric | decode | 547776.00 | 80517.28 |
| concurrent | numeric | create | 1720217.87 | 289163.55 |
| concurrent | numeric | load | 2646116.89 | 27912.56 |
| concurrent | numeric | apply | 3630052.29 | 295867.43 |
| concurrent | numeric | receive | 5364713.50 | 180074.08 |
| concurrent | binary | sequence | 459621.18 | 2074.01 |
| concurrent | binary | encode | 24935.07 | 482.99 |
| concurrent | binary | decode | 1828.73 | 381.86 |
| concurrent | binary | create | 1164381.84 | 40180.08 |
| concurrent | binary | load | 1197865.83 | 32536.99 |
| concurrent | binary | apply | 3246283.38 | 18858.28 |
| concurrent | binary | receive | 4474255.67 | 229169.36 |

Measured on Node 24.24.0, V8 13.6.233.17-node.66, linux x64, AMD EPYC 9V74 80-Core Processor. Random and concurrent workloads mix insertion, removal and replacement. Concurrent authors edit independent views. Sizes use MessagePack; updates are encoded individually. Load includes decoding and construction. Receive includes decoding and applying one complete edit batch. Preparation, checks, destruction and explicit JS process garbage collection are outside timings.
