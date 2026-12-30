# Words benchmarks

2026-12-30T02:40:54.842Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/52663574474)

3 runs, 6,000 edits. Median results; string Footage in both modes.

| Workload | Words | Snapshot KiB | Snapshot gzip KiB | Mean update B | Encode ops/s | Load ops/s | Receive batches/s |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| append | unpacked | 5.90 | 3.61 | 22.88 | 40,042 | 235,046 | 347 |
| append | packed | 5.90 | 3.61 | 13.98 | 53,384 | 272,888 | 350 |
| prepend | unpacked | 40.07 | 18.07 | 22.94 | 2,702 | 850 | 253 |
| prepend | packed | 5.90 | 3.61 | 13.99 | 45,071 | 1,925 | 311 |
| random | unpacked | 138.05 | 57.30 | 39.88 | 624 | 296 | 109 |
| random | packed | 49.58 | 35.37 | 23.45 | 28,352 | 567 | 145 |
| concurrent | unpacked | 92.22 | 42.76 | 32.34 | 820 | 376 | 125 |
| concurrent | packed | 38.94 | 28.18 | 20.71 | 27,631 | 648 | 159 |

## API and transport latency

| Workload | Words | Operation | Median ns | IQR ns |
| --- | --- | --- | ---: | ---: |
| append | numeric | sequence | 370.27 | 222.20 |
| append | numeric | encode | 24973.50 | 7379.39 |
| append | numeric | decode | 2357.05 | 82.61 |
| append | numeric | create | 2155.82 | 171.44 |
| append | numeric | load | 4254.48 | 770.71 |
| append | numeric | apply | 1551377.64 | 665935.84 |
| append | numeric | receive | 2878368.50 | 316267.21 |
| append | binary | sequence | 433.43 | 39.15 |
| append | binary | encode | 18732.26 | 314.65 |
| append | binary | decode | 1677.31 | 226.95 |
| append | binary | create | 1702.11 | 158.69 |
| append | binary | load | 3664.50 | 613.69 |
| append | binary | apply | 1393059.53 | 120473.44 |
| append | binary | receive | 2855345.11 | 219758.41 |
| prepend | numeric | sequence | 350966.76 | 7530.86 |
| prepend | numeric | encode | 370114.65 | 5521.52 |
| prepend | numeric | decode | 152588.20 | 17261.18 |
| prepend | numeric | create | 779689.25 | 130808.79 |
| prepend | numeric | load | 1176366.37 | 11071.30 |
| prepend | numeric | apply | 2214025.57 | 228352.18 |
| prepend | numeric | receive | 3946329.77 | 503161.21 |
| prepend | binary | sequence | 287030.60 | 3274.37 |
| prepend | binary | encode | 22187.07 | 4391.92 |
| prepend | binary | decode | 2605.69 | 261.89 |
| prepend | binary | create | 480967.59 | 8653.73 |
| prepend | binary | load | 519524.57 | 9143.68 |
| prepend | binary | apply | 2049187.88 | 231142.90 |
| prepend | binary | receive | 3218577.62 | 30711.63 |
| random | numeric | sequence | 904960.45 | 13505.73 |
| random | numeric | encode | 1603796.25 | 21423.11 |
| random | numeric | decode | 1099854.02 | 78705.44 |
| random | numeric | create | 2501299.65 | 636640.31 |
| random | numeric | load | 3377625.47 | 536079.14 |
| random | numeric | apply | 6268185.63 | 229750.16 |
| random | numeric | receive | 9161139.83 | 2201321.83 |
| random | binary | sequence | 836761.12 | 49216.44 |
| random | binary | encode | 35270.34 | 15028.85 |
| random | binary | decode | 1294.05 | 909.65 |
| random | binary | create | 1681079.60 | 40709.66 |
| random | binary | load | 1763763.07 | 254563.71 |
| random | binary | apply | 5247009.50 | 37201.50 |
| random | binary | receive | 6892404.75 | 400463.78 |
| concurrent | numeric | sequence | 738681.54 | 107610.09 |
| concurrent | numeric | encode | 1219708.66 | 182311.43 |
| concurrent | numeric | decode | 721208.10 | 9570.29 |
| concurrent | numeric | create | 2041498.96 | 338164.74 |
| concurrent | numeric | load | 2659573.32 | 179194.90 |
| concurrent | numeric | apply | 4816223.82 | 17728.73 |
| concurrent | numeric | receive | 7986088.00 | 405356.49 |
| concurrent | binary | sequence | 633577.42 | 17467.76 |
| concurrent | binary | encode | 36191.27 | 3356.75 |
| concurrent | binary | decode | 1421.71 | 864.46 |
| concurrent | binary | create | 1419738.28 | 45916.72 |
| concurrent | binary | load | 1542392.64 | 56886.41 |
| concurrent | binary | apply | 4344031.92 | 44253.50 |
| concurrent | binary | receive | 6275610.87 | 169261.61 |

Measured on Node 24.24.0, V8 13.6.233.17-node.66, linux x64, AMD EPYC 7763 64-Core Processor. Random and concurrent workloads mix insertion, removal and replacement. Concurrent authors edit independent views. Sizes use MessagePack; updates are encoded individually. Load includes decoding and construction. Receive includes decoding and applying one complete edit batch. Preparation, checks, destruction and explicit JS process garbage collection are outside timings.
