# Words benchmarks

2026-11-29T19:39:12.801Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/46301380551)

3 runs, 6,000 edits. Median results; string Footage in both modes.

| Workload | Words | Snapshot KiB | Snapshot gzip KiB | Mean update B | Encode ops/s | Load ops/s | Receive batches/s |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| append | unpacked | 5.90 | 3.61 | 22.88 | 94,763 | 342,237 | 712 |
| append | packed | 5.90 | 3.61 | 13.98 | 88,170 | 361,397 | 763 |
| prepend | unpacked | 40.07 | 18.07 | 22.94 | 5,268 | 1,754 | 551 |
| prepend | packed | 5.90 | 3.62 | 13.99 | 85,109 | 3,214 | 591 |
| random | unpacked | 138.05 | 57.31 | 39.88 | 1,216 | 431 | 192 |
| random | packed | 49.58 | 35.37 | 23.45 | 52,458 | 992 | 255 |
| concurrent | unpacked | 92.22 | 42.76 | 32.34 | 1,681 | 486 | 246 |
| concurrent | packed | 38.94 | 28.22 | 20.71 | 52,510 | 1,134 | 297 |

## API and transport latency

| Workload | Words | Operation | Median ns | IQR ns |
| --- | --- | --- | ---: | ---: |
| append | numeric | sequence | 258.21 | 89.74 |
| append | numeric | encode | 10552.61 | 59.42 |
| append | numeric | decode | 1280.77 | 254.83 |
| append | numeric | create | 1341.44 | 141.28 |
| append | numeric | load | 2921.95 | 101.47 |
| append | numeric | apply | 827359.87 | 150149.53 |
| append | numeric | receive | 1404272.11 | 87244.08 |
| append | binary | sequence | 330.25 | 61.58 |
| append | binary | encode | 11341.74 | 1036.94 |
| append | binary | decode | 1448.08 | 280.00 |
| append | binary | create | 1244.79 | 43.44 |
| append | binary | load | 2767.04 | 278.43 |
| append | binary | apply | 766769.11 | 56789.58 |
| append | binary | receive | 1309799.05 | 86687.63 |
| prepend | numeric | sequence | 197459.02 | 10851.41 |
| prepend | numeric | encode | 189836.00 | 9886.24 |
| prepend | numeric | decode | 62824.56 | 4484.59 |
| prepend | numeric | create | 462238.77 | 77907.90 |
| prepend | numeric | load | 570107.17 | 20472.55 |
| prepend | numeric | apply | 1174434.47 | 107668.91 |
| prepend | numeric | receive | 1813350.00 | 170294.68 |
| prepend | binary | sequence | 158359.62 | 329.19 |
| prepend | binary | encode | 11749.58 | 614.08 |
| prepend | binary | decode | 809.24 | 256.00 |
| prepend | binary | create | 300503.55 | 232.89 |
| prepend | binary | load | 311153.83 | 4770.96 |
| prepend | binary | apply | 1115920.09 | 148106.22 |
| prepend | binary | receive | 1692164.10 | 108438.95 |
| random | numeric | sequence | 552819.24 | 8630.12 |
| random | numeric | encode | 822500.85 | 138075.22 |
| random | numeric | decode | 541966.45 | 3438.76 |
| random | numeric | create | 1595515.28 | 304341.70 |
| random | numeric | load | 2319958.77 | 41637.59 |
| random | numeric | apply | 3754703.21 | 129334.92 |
| random | numeric | receive | 5198893.00 | 87906.45 |
| random | binary | sequence | 416306.92 | 3444.31 |
| random | binary | encode | 19062.70 | 1261.09 |
| random | binary | decode | 1038.91 | 163.02 |
| random | binary | create | 963270.17 | 6305.15 |
| random | binary | load | 1008319.64 | 25517.61 |
| random | binary | apply | 3277860.19 | 190609.13 |
| random | binary | receive | 3928557.62 | 26074.46 |
| concurrent | numeric | sequence | 465894.98 | 17764.76 |
| concurrent | numeric | encode | 595014.16 | 17126.37 |
| concurrent | numeric | decode | 382676.75 | 4059.74 |
| concurrent | numeric | create | 1287823.46 | 459120.49 |
| concurrent | numeric | load | 2056691.88 | 205211.41 |
| concurrent | numeric | apply | 2928604.44 | 90498.93 |
| concurrent | numeric | receive | 4070778.77 | 171520.16 |
| concurrent | binary | sequence | 342826.86 | 5867.36 |
| concurrent | binary | encode | 19044.10 | 1868.71 |
| concurrent | binary | decode | 793.76 | 126.71 |
| concurrent | binary | create | 867352.21 | 42667.34 |
| concurrent | binary | load | 881714.67 | 36601.16 |
| concurrent | binary | apply | 2681952.74 | 64788.68 |
| concurrent | binary | receive | 3361646.40 | 76347.25 |

Measured on Node 24.22.3, V8 13.6.233.17-node.63, linux x64, AMD EPYC 9V45 96-Core Processor. Random and concurrent workloads mix insertion, removal and replacement. Concurrent authors edit independent views. Sizes use MessagePack; updates are encoded individually. Load includes decoding and construction. Receive includes decoding and applying one complete edit batch. Preparation, checks, destruction and explicit JS process garbage collection are outside timings.
