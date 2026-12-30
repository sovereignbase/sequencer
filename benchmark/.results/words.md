# Words benchmarks

2026-12-30T02:01:47.152Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/52658166918)

3 runs, 6,000 edits. Median results; string Footage in both modes.

| Workload | Words | Snapshot KiB | Snapshot gzip KiB | Mean update B | Encode ops/s | Load ops/s | Receive batches/s |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| append | unpacked | 5.90 | 3.61 | 22.88 | 50,621 | 227,848 | 357 |
| append | packed | 5.90 | 3.61 | 13.98 | 53,757 | 277,484 | 397 |
| prepend | unpacked | 40.07 | 18.07 | 22.94 | 2,665 | 974 | 296 |
| prepend | packed | 5.90 | 3.61 | 13.99 | 40,733 | 2,015 | 293 |
| random | unpacked | 138.05 | 57.31 | 39.88 | 676 | 298 | 108 |
| random | packed | 49.58 | 35.37 | 23.45 | 30,238 | 605 | 140 |
| concurrent | unpacked | 92.24 | 42.74 | 32.34 | 965 | 373 | 138 |
| concurrent | packed | 38.94 | 28.16 | 20.71 | 32,353 | 667 | 149 |

## API and transport latency

| Workload | Words | Operation | Median ns | IQR ns |
| --- | --- | --- | ---: | ---: |
| append | numeric | sequence | 393.28 | 198.96 |
| append | numeric | encode | 19754.47 | 4153.63 |
| append | numeric | decode | 2235.25 | 77.78 |
| append | numeric | create | 2090.62 | 285.18 |
| append | numeric | load | 4388.88 | 773.03 |
| append | numeric | apply | 1262788.07 | 42986.78 |
| append | numeric | receive | 2804223.61 | 168476.94 |
| append | binary | sequence | 636.84 | 122.09 |
| append | binary | encode | 18602.08 | 3355.46 |
| append | binary | decode | 1401.16 | 123.35 |
| append | binary | create | 1614.31 | 83.91 |
| append | binary | load | 3603.81 | 352.73 |
| append | binary | apply | 1292291.18 | 88557.34 |
| append | binary | receive | 2520163.80 | 203763.71 |
| prepend | numeric | sequence | 341209.14 | 27739.63 |
| prepend | numeric | encode | 375276.04 | 43262.91 |
| prepend | numeric | decode | 144574.99 | 8901.78 |
| prepend | numeric | create | 781508.16 | 141622.80 |
| prepend | numeric | load | 1026513.29 | 57267.66 |
| prepend | numeric | apply | 2012739.52 | 133729.76 |
| prepend | numeric | receive | 3376499.67 | 222577.89 |
| prepend | binary | sequence | 286870.05 | 3632.95 |
| prepend | binary | encode | 24549.97 | 582.76 |
| prepend | binary | decode | 1977.73 | 213.23 |
| prepend | binary | create | 475629.53 | 2837.49 |
| prepend | binary | load | 496203.19 | 2234.05 |
| prepend | binary | apply | 1982181.62 | 80583.28 |
| prepend | binary | receive | 3411239.93 | 359738.89 |
| random | numeric | sequence | 901732.96 | 3374.30 |
| random | numeric | encode | 1480104.15 | 16758.82 |
| random | numeric | decode | 988223.41 | 8576.62 |
| random | numeric | create | 2511473.40 | 609897.56 |
| random | numeric | load | 3357408.73 | 389673.29 |
| random | numeric | apply | 6125932.22 | 685981.08 |
| random | numeric | receive | 9297315.33 | 433402.88 |
| random | binary | sequence | 752536.75 | 14379.56 |
| random | binary | encode | 33070.92 | 1879.01 |
| random | binary | decode | 2203.76 | 465.48 |
| random | binary | create | 1655052.19 | 86472.76 |
| random | binary | load | 1653752.97 | 176936.90 |
| random | binary | apply | 5048735.70 | 73203.82 |
| random | binary | receive | 7146656.86 | 371378.74 |
| concurrent | numeric | sequence | 741042.65 | 8869.33 |
| concurrent | numeric | encode | 1036684.20 | 140669.76 |
| concurrent | numeric | decode | 727309.94 | 43519.78 |
| concurrent | numeric | create | 2141565.83 | 377073.08 |
| concurrent | numeric | load | 2680465.89 | 393889.94 |
| concurrent | numeric | apply | 4624608.73 | 120236.01 |
| concurrent | numeric | receive | 7259125.86 | 49217.93 |
| concurrent | binary | sequence | 630655.40 | 2741.34 |
| concurrent | binary | encode | 30909.43 | 1109.27 |
| concurrent | binary | decode | 2333.48 | 471.94 |
| concurrent | binary | create | 1434064.94 | 24670.14 |
| concurrent | binary | load | 1498142.79 | 28929.70 |
| concurrent | binary | apply | 4234420.25 | 65809.19 |
| concurrent | binary | receive | 6695767.25 | 161762.06 |

Measured on Node 24.24.0, V8 13.6.233.17-node.66, linux x64, AMD EPYC 7763 64-Core Processor. Random and concurrent workloads mix insertion, removal and replacement. Concurrent authors edit independent views. Sizes use MessagePack; updates are encoded individually. Load includes decoding and construction. Receive includes decoding and applying one complete edit batch. Preparation, checks, destruction and explicit JS process garbage collection are outside timings.
