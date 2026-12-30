# Words benchmarks

2026-12-30T02:53:26.119Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/52665409490)

3 runs, 6,000 edits. Median results; string Footage in both modes.

| Workload | Words | Snapshot KiB | Snapshot gzip KiB | Mean update B | Encode ops/s | Load ops/s | Receive batches/s |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| append | unpacked | 5.90 | 3.61 | 22.88 | 62,347 | 273,972 | 437 |
| append | packed | 5.90 | 3.61 | 13.98 | 68,217 | 380,209 | 488 |
| prepend | unpacked | 40.07 | 18.07 | 22.94 | 3,250 | 1,251 | 353 |
| prepend | packed | 5.90 | 3.62 | 13.99 | 67,858 | 2,643 | 389 |
| random | unpacked | 138.05 | 57.31 | 39.88 | 877 | 309 | 135 |
| random | packed | 49.58 | 35.38 | 23.45 | 35,249 | 755 | 183 |
| concurrent | unpacked | 92.23 | 42.78 | 32.34 | 1,159 | 386 | 171 |
| concurrent | packed | 38.94 | 28.17 | 20.71 | 39,951 | 828 | 210 |

## API and transport latency

| Workload | Words | Operation | Median ns | IQR ns |
| --- | --- | --- | ---: | ---: |
| append | numeric | sequence | 211.69 | 61.43 |
| append | numeric | encode | 16039.25 | 2560.78 |
| append | numeric | decode | 2014.17 | 224.57 |
| append | numeric | create | 1677.47 | 222.51 |
| append | numeric | load | 3650.00 | 263.81 |
| append | numeric | apply | 1195286.55 | 106856.59 |
| append | numeric | receive | 2290186.00 | 80853.68 |
| append | binary | sequence | 356.20 | 34.21 |
| append | binary | encode | 14659.05 | 752.83 |
| append | binary | decode | 1962.78 | 91.81 |
| append | binary | create | 1273.25 | 214.15 |
| append | binary | load | 2630.13 | 313.27 |
| append | binary | apply | 1104573.26 | 67985.50 |
| append | binary | receive | 2049600.08 | 106614.70 |
| prepend | numeric | sequence | 277399.17 | 5474.18 |
| prepend | numeric | encode | 307676.15 | 8218.98 |
| prepend | numeric | decode | 106949.58 | 13850.53 |
| prepend | numeric | create | 605475.80 | 109028.86 |
| prepend | numeric | load | 799289.54 | 41518.04 |
| prepend | numeric | apply | 1695886.03 | 123565.85 |
| prepend | numeric | receive | 2830101.78 | 98514.56 |
| prepend | binary | sequence | 235036.92 | 3087.25 |
| prepend | binary | encode | 14736.73 | 652.68 |
| prepend | binary | decode | 1874.31 | 90.36 |
| prepend | binary | create | 363300.37 | 14046.67 |
| prepend | binary | load | 378297.39 | 1701.26 |
| prepend | binary | apply | 1688054.97 | 95268.31 |
| prepend | binary | receive | 2570746.75 | 124585.17 |
| random | numeric | sequence | 723330.83 | 20551.45 |
| random | numeric | encode | 1139978.34 | 4654.24 |
| random | numeric | decode | 771266.23 | 11978.23 |
| random | numeric | create | 2015694.40 | 438429.63 |
| random | numeric | load | 3239596.87 | 534110.72 |
| random | numeric | apply | 4770771.82 | 79155.27 |
| random | numeric | receive | 7427745.14 | 437831.87 |
| random | binary | sequence | 554549.86 | 18286.49 |
| random | binary | encode | 28369.38 | 1572.20 |
| random | binary | decode | 1859.75 | 404.67 |
| random | binary | create | 1312998.08 | 52181.04 |
| random | binary | load | 1324248.05 | 11984.28 |
| random | binary | apply | 4087574.92 | 76549.88 |
| random | binary | receive | 5449596.10 | 207949.34 |
| concurrent | numeric | sequence | 599439.74 | 7289.47 |
| concurrent | numeric | encode | 863000.14 | 24892.85 |
| concurrent | numeric | decode | 568860.77 | 77912.38 |
| concurrent | numeric | create | 1674045.30 | 282682.39 |
| concurrent | numeric | load | 2591424.05 | 46448.96 |
| concurrent | numeric | apply | 3812997.07 | 69249.54 |
| concurrent | numeric | receive | 5858157.22 | 323546.70 |
| concurrent | binary | sequence | 468135.74 | 6285.14 |
| concurrent | binary | encode | 25030.90 | 1205.98 |
| concurrent | binary | decode | 2028.73 | 145.19 |
| concurrent | binary | create | 1159170.16 | 26029.73 |
| concurrent | binary | load | 1207805.00 | 23295.01 |
| concurrent | binary | apply | 3441516.67 | 5286.87 |
| concurrent | binary | receive | 4752675.36 | 90268.32 |

Measured on Node 24.24.0, V8 13.6.233.17-node.66, linux x64, AMD EPYC 9V74 80-Core Processor. Random and concurrent workloads mix insertion, removal and replacement. Concurrent authors edit independent views. Sizes use MessagePack; updates are encoded individually. Load includes decoding and construction. Receive includes decoding and applying one complete edit batch. Preparation, checks, destruction and explicit JS process garbage collection are outside timings.
