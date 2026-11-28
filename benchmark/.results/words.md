# Words benchmarks

2026-11-28T15:21:33.837Z · local run

5 runs, 6,000 edits. Median results; string Footage in both modes.

| Workload | Words | Snapshot KiB | Snapshot gzip KiB | Mean update B | Encode ops/s | Load ops/s | Receive batches/s |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| append | unpacked | 5.90 | 3.61 | 22.88 | 30,296 | 152,078 | 170 |
| append | packed | 5.90 | 3.61 | 13.98 | 24,479 | 201,062 | 283 |
| prepend | unpacked | 40.07 | 18.06 | 22.94 | 1,626 | 790 | 248 |
| prepend | packed | 5.90 | 3.62 | 13.99 | 30,728 | 1,618 | 250 |
| random | unpacked | 138.05 | 57.31 | 39.88 | 475 | 255 | 80 |
| random | packed | 49.58 | 35.38 | 23.45 | 14,206 | 515 | 124 |
| concurrent | unpacked | 92.24 | 42.76 | 32.34 | 610 | 209 | 95 |
| concurrent | packed | 38.94 | 28.15 | 20.71 | 16,614 | 432 | 137 |

## API and transport latency

| Workload | Words | Operation | Median ns | IQR ns |
| --- | --- | --- | ---: | ---: |
| append | numeric | sequence | 610.93 | 169.69 |
| append | numeric | encode | 33007.46 | 1055.38 |
| append | numeric | decode | 3024.31 | 178.21 |
| append | numeric | create | 1824.81 | 23.33 |
| append | numeric | load | 6575.55 | 1510.21 |
| append | numeric | apply | 4699600.00 | 1414312.73 |
| append | numeric | receive | 5877044.44 | 2157952.86 |
| append | binary | sequence | 546.05 | 124.61 |
| append | binary | encode | 40851.06 | 1581.49 |
| append | binary | decode | 2465.48 | 909.42 |
| append | binary | create | 2231.90 | 693.71 |
| append | binary | load | 4973.59 | 1338.14 |
| append | binary | apply | 1949092.31 | 195623.00 |
| append | binary | receive | 3529713.33 | 178929.05 |
| prepend | numeric | sequence | 527434.74 | 77521.52 |
| prepend | numeric | encode | 614865.85 | 28061.79 |
| prepend | numeric | decode | 173862.85 | 48074.12 |
| prepend | numeric | create | 622687.65 | 7839.67 |
| prepend | numeric | load | 1265442.50 | 43608.29 |
| prepend | numeric | apply | 2342318.18 | 25168.18 |
| prepend | numeric | receive | 4034415.38 | 660191.67 |
| prepend | binary | sequence | 372912.59 | 18783.27 |
| prepend | binary | encode | 32543.92 | 1887.19 |
| prepend | binary | decode | 1782.16 | 182.08 |
| prepend | binary | create | 612092.68 | 13300.64 |
| prepend | binary | load | 618079.01 | 37759.87 |
| prepend | binary | apply | 2500780.00 | 42841.19 |
| prepend | binary | receive | 3994584.62 | 299407.05 |
| random | numeric | sequence | 977326.92 | 13018.78 |
| random | numeric | encode | 2106529.17 | 90747.64 |
| random | numeric | decode | 1112782.22 | 69068.20 |
| random | numeric | create | 1871611.11 | 97604.23 |
| random | numeric | load | 3919900.00 | 179161.54 |
| random | numeric | apply | 8130957.14 | 465280.95 |
| random | numeric | receive | 12548700.00 | 786850.00 |
| random | binary | sequence | 900826.79 | 36850.68 |
| random | binary | encode | 70392.12 | 4780.61 |
| random | binary | decode | 1698.40 | 168.02 |
| random | binary | create | 1981730.77 | 155971.29 |
| random | binary | load | 1941600.00 | 51964.53 |
| random | binary | apply | 6445850.00 | 233462.50 |
| random | binary | receive | 8062657.14 | 592988.10 |
| concurrent | numeric | sequence | 807141.94 | 45258.21 |
| concurrent | numeric | encode | 1639903.23 | 124002.50 |
| concurrent | numeric | decode | 759209.09 | 56591.10 |
| concurrent | numeric | create | 2399428.57 | 16319.05 |
| concurrent | numeric | load | 4774681.82 | 254309.09 |
| concurrent | numeric | apply | 6453912.50 | 423501.39 |
| concurrent | numeric | receive | 10575160.00 | 278660.00 |
| concurrent | binary | sequence | 750846.27 | 16019.92 |
| concurrent | binary | encode | 60191.58 | 2293.63 |
| concurrent | binary | decode | 2807.99 | 116.06 |
| concurrent | binary | create | 2340904.55 | 51177.27 |
| concurrent | binary | load | 2317072.73 | 88131.39 |
| concurrent | binary | apply | 5662355.56 | 546984.44 |
| concurrent | binary | receive | 7302985.71 | 551641.07 |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. Random and concurrent workloads mix insertion, removal and replacement. Concurrent authors edit independent views. Sizes use MessagePack; updates are encoded individually. Load includes decoding and construction. Receive includes decoding and applying one complete edit batch. Preparation, checks, destruction and explicit JS process garbage collection are outside timings.
