# Words benchmarks

2026-12-12T15:38:50.598Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/48991815778)

3 runs, 6,000 edits. Median results; string Footage in both modes.

| Workload | Words | Snapshot KiB | Snapshot gzip KiB | Mean update B | Encode ops/s | Load ops/s | Receive batches/s |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| append | unpacked | 5.90 | 3.61 | 22.88 | 52,393 | 239,392 | 375 |
| append | packed | 5.90 | 3.61 | 13.98 | 48,204 | 271,673 | 410 |
| prepend | unpacked | 40.07 | 18.07 | 22.94 | 2,559 | 909 | 258 |
| prepend | packed | 5.90 | 3.62 | 13.99 | 48,604 | 1,939 | 290 |
| random | unpacked | 138.05 | 57.31 | 39.88 | 679 | 239 | 126 |
| random | packed | 49.58 | 35.37 | 23.45 | 30,705 | 604 | 137 |
| concurrent | unpacked | 92.24 | 42.80 | 32.34 | 936 | 294 | 139 |
| concurrent | packed | 38.94 | 28.16 | 20.71 | 31,810 | 671 | 167 |

## API and transport latency

| Workload | Words | Operation | Median ns | IQR ns |
| --- | --- | --- | ---: | ---: |
| append | numeric | sequence | 326.99 | 62.58 |
| append | numeric | encode | 19086.34 | 402.07 |
| append | numeric | decode | 2252.75 | 179.89 |
| append | numeric | create | 2154.39 | 343.30 |
| append | numeric | load | 4177.25 | 713.62 |
| append | numeric | apply | 1133591.78 | 20339.49 |
| append | numeric | receive | 2668728.47 | 569408.89 |
| append | binary | sequence | 606.37 | 124.42 |
| append | binary | encode | 20745.32 | 2894.83 |
| append | binary | decode | 1463.21 | 453.21 |
| append | binary | create | 1803.59 | 255.69 |
| append | binary | load | 3680.89 | 551.25 |
| append | binary | apply | 1152515.39 | 20571.28 |
| append | binary | receive | 2437618.81 | 219558.03 |
| prepend | numeric | sequence | 340764.93 | 40716.41 |
| prepend | numeric | encode | 390773.17 | 21195.86 |
| prepend | numeric | decode | 134648.66 | 43520.61 |
| prepend | numeric | create | 783718.33 | 171603.58 |
| prepend | numeric | load | 1100688.33 | 306167.46 |
| prepend | numeric | apply | 2103590.54 | 336348.71 |
| prepend | numeric | receive | 3874040.85 | 357441.21 |
| prepend | binary | sequence | 281518.04 | 2789.61 |
| prepend | binary | encode | 20574.41 | 690.57 |
| prepend | binary | decode | 2094.03 | 61.33 |
| prepend | binary | create | 476985.05 | 9227.91 |
| prepend | binary | load | 515796.64 | 17538.61 |
| prepend | binary | apply | 2024350.44 | 102986.74 |
| prepend | binary | receive | 3446642.07 | 252232.37 |
| random | numeric | sequence | 906082.27 | 14695.98 |
| random | numeric | encode | 1472874.74 | 46851.65 |
| random | numeric | decode | 980779.98 | 34034.91 |
| random | numeric | create | 2506556.00 | 501210.26 |
| random | numeric | load | 4183952.75 | 164258.48 |
| random | numeric | apply | 5845542.11 | 542656.82 |
| random | numeric | receive | 7964658.57 | 48528.36 |
| random | binary | sequence | 757231.67 | 13705.00 |
| random | binary | encode | 32568.10 | 1535.55 |
| random | binary | decode | 1812.49 | 189.90 |
| random | binary | create | 1541355.09 | 78496.22 |
| random | binary | load | 1656006.16 | 31995.58 |
| random | binary | apply | 4863523.55 | 193229.79 |
| random | binary | receive | 7315097.86 | 370980.44 |
| concurrent | numeric | sequence | 764495.42 | 120582.07 |
| concurrent | numeric | encode | 1067820.04 | 105823.77 |
| concurrent | numeric | decode | 660451.96 | 133774.28 |
| concurrent | numeric | create | 2148114.54 | 391566.92 |
| concurrent | numeric | load | 3398806.67 | 93108.79 |
| concurrent | numeric | apply | 4354245.67 | 276776.37 |
| concurrent | numeric | receive | 7213907.57 | 260338.43 |
| concurrent | binary | sequence | 629459.15 | 2259.82 |
| concurrent | binary | encode | 31436.56 | 801.79 |
| concurrent | binary | decode | 2018.40 | 653.77 |
| concurrent | binary | create | 1427050.14 | 26574.60 |
| concurrent | binary | load | 1490283.71 | 51846.62 |
| concurrent | binary | apply | 3997244.85 | 93287.19 |
| concurrent | binary | receive | 5984543.00 | 61716.00 |

Measured on Node 24.22.3, V8 13.6.233.17-node.63, linux x64, AMD EPYC 7763 64-Core Processor. Random and concurrent workloads mix insertion, removal and replacement. Concurrent authors edit independent views. Sizes use MessagePack; updates are encoded individually. Load includes decoding and construction. Receive includes decoding and applying one complete edit batch. Preparation, checks, destruction and explicit JS process garbage collection are outside timings.
