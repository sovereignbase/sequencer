# Words benchmarks

2026-11-29T09:12:01.086Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/46245647538)

3 runs, 6,000 edits. Median results; string Footage in both modes.

| Workload | Words | Snapshot KiB | Snapshot gzip KiB | Mean update B | Encode ops/s | Load ops/s | Receive batches/s |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| append | unpacked | 5.90 | 3.61 | 22.88 | 66,736 | 295,758 | 550 |
| append | packed | 5.90 | 3.61 | 13.98 | 66,448 | 436,731 | 609 |
| prepend | unpacked | 40.07 | 18.07 | 22.94 | 4,174 | 1,389 | 440 |
| prepend | packed | 5.90 | 3.61 | 13.99 | 62,692 | 2,438 | 472 |
| random | unpacked | 138.05 | 57.31 | 39.88 | 917 | 349 | 148 |
| random | packed | 49.58 | 35.37 | 23.45 | 31,863 | 830 | 207 |
| concurrent | unpacked | 92.22 | 42.77 | 32.34 | 1,325 | 445 | 209 |
| concurrent | packed | 38.94 | 28.16 | 20.71 | 39,180 | 562 | 231 |

## API and transport latency

| Workload | Words | Operation | Median ns | IQR ns |
| --- | --- | --- | ---: | ---: |
| append | numeric | sequence | 319.24 | 114.20 |
| append | numeric | encode | 14984.43 | 419.21 |
| append | numeric | decode | 1591.82 | 100.87 |
| append | numeric | create | 1320.03 | 209.55 |
| append | numeric | load | 3381.14 | 243.50 |
| append | numeric | apply | 855032.92 | 87682.86 |
| append | numeric | receive | 1819255.29 | 73133.55 |
| append | binary | sequence | 287.19 | 57.50 |
| append | binary | encode | 15049.46 | 727.04 |
| append | binary | decode | 1591.62 | 343.98 |
| append | binary | create | 1397.98 | 176.36 |
| append | binary | load | 2289.74 | 488.29 |
| append | binary | apply | 866295.78 | 167346.71 |
| append | binary | receive | 1642572.13 | 5166.61 |
| prepend | numeric | sequence | 236350.71 | 9967.87 |
| prepend | numeric | encode | 239603.34 | 48533.98 |
| prepend | numeric | decode | 92273.38 | 5556.59 |
| prepend | numeric | create | 561110.51 | 86019.38 |
| prepend | numeric | load | 719784.73 | 2707.64 |
| prepend | numeric | apply | 1402117.67 | 16747.25 |
| prepend | numeric | receive | 2274022.73 | 60657.70 |
| prepend | binary | sequence | 188665.51 | 3007.04 |
| prepend | binary | encode | 15951.03 | 569.04 |
| prepend | binary | decode | 1126.23 | 168.23 |
| prepend | binary | create | 396033.35 | 2737.68 |
| prepend | binary | load | 410177.84 | 3888.48 |
| prepend | binary | apply | 1334112.42 | 3550.54 |
| prepend | binary | receive | 2117873.54 | 44172.14 |
| random | numeric | sequence | 614254.80 | 3243.15 |
| random | numeric | encode | 1090291.91 | 10303.39 |
| random | numeric | decode | 678298.93 | 17564.09 |
| random | numeric | create | 1785828.18 | 394267.10 |
| random | numeric | load | 2863713.56 | 129161.46 |
| random | numeric | apply | 4695767.55 | 167242.05 |
| random | numeric | receive | 6735527.50 | 206699.62 |
| random | binary | sequence | 486152.63 | 1144.77 |
| random | binary | encode | 31384.48 | 651.84 |
| random | binary | decode | 947.98 | 313.64 |
| random | binary | create | 1226738.63 | 24873.81 |
| random | binary | load | 1204920.55 | 24228.22 |
| random | binary | apply | 3846826.77 | 270017.02 |
| random | binary | receive | 4820476.64 | 170547.09 |
| concurrent | numeric | sequence | 493941.90 | 28753.57 |
| concurrent | numeric | encode | 754928.28 | 36412.60 |
| concurrent | numeric | decode | 497960.82 | 28417.00 |
| concurrent | numeric | create | 1456995.06 | 287289.12 |
| concurrent | numeric | load | 2247495.61 | 31318.27 |
| concurrent | numeric | apply | 3591811.07 | 71177.11 |
| concurrent | numeric | receive | 4790439.55 | 161634.00 |
| concurrent | binary | sequence | 393651.99 | 2586.65 |
| concurrent | binary | encode | 25523.39 | 445.38 |
| concurrent | binary | decode | 975.13 | 67.76 |
| concurrent | binary | create | 1736548.72 | 338873.13 |
| concurrent | binary | load | 1778421.97 | 347115.59 |
| concurrent | binary | apply | 3155238.00 | 66875.16 |
| concurrent | binary | receive | 4327610.50 | 154672.55 |

Measured on Node 24.22.3, V8 13.6.233.17-node.63, linux x64, Intel(R) Xeon(R) 6975P-C. Random and concurrent workloads mix insertion, removal and replacement. Concurrent authors edit independent views. Sizes use MessagePack; updates are encoded individually. Load includes decoding and construction. Receive includes decoding and applying one complete edit batch. Preparation, checks, destruction and explicit JS process garbage collection are outside timings.
