# Words benchmarks

2026-11-29T19:23:59.782Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/46299978117)

3 runs, 6,000 edits. Median results; string Footage in both modes.

| Workload | Words | Snapshot KiB | Snapshot gzip KiB | Mean update B | Encode ops/s | Load ops/s | Receive batches/s |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| append | unpacked | 5.90 | 3.61 | 22.88 | 65,250 | 254,115 | 472 |
| append | packed | 5.90 | 3.61 | 13.98 | 67,596 | 297,394 | 498 |
| prepend | unpacked | 40.07 | 18.07 | 22.94 | 3,628 | 1,231 | 375 |
| prepend | packed | 5.90 | 3.62 | 13.99 | 65,985 | 1,929 | 400 |
| random | unpacked | 138.05 | 57.31 | 39.88 | 890 | 308 | 146 |
| random | packed | 49.58 | 35.37 | 23.45 | 40,572 | 718 | 175 |
| concurrent | unpacked | 92.22 | 42.77 | 32.34 | 1,149 | 369 | 174 |
| concurrent | packed | 38.94 | 28.17 | 20.71 | 40,295 | 767 | 223 |

## API and transport latency

| Workload | Words | Operation | Median ns | IQR ns |
| --- | --- | --- | ---: | ---: |
| append | numeric | sequence | 222.76 | 120.44 |
| append | numeric | encode | 15325.70 | 1996.72 |
| append | numeric | decode | 2031.32 | 235.38 |
| append | numeric | create | 1928.89 | 185.95 |
| append | numeric | load | 3935.22 | 217.58 |
| append | numeric | apply | 1027209.08 | 119511.40 |
| append | numeric | receive | 2120316.92 | 71557.50 |
| append | binary | sequence | 313.80 | 31.63 |
| append | binary | encode | 14793.82 | 804.88 |
| append | binary | decode | 1768.53 | 192.24 |
| append | binary | create | 1726.73 | 299.67 |
| append | binary | load | 3362.54 | 142.07 |
| append | binary | apply | 1040457.00 | 60710.57 |
| append | binary | receive | 2008495.16 | 199805.24 |
| prepend | numeric | sequence | 286201.06 | 4788.93 |
| prepend | numeric | encode | 275636.06 | 30797.96 |
| prepend | numeric | decode | 106534.82 | 4804.55 |
| prepend | numeric | create | 640072.70 | 108158.43 |
| prepend | numeric | load | 812153.35 | 30796.96 |
| prepend | numeric | apply | 1573258.94 | 18321.44 |
| prepend | numeric | receive | 2663428.11 | 632263.51 |
| prepend | binary | sequence | 236770.26 | 3252.57 |
| prepend | binary | encode | 15154.95 | 767.25 |
| prepend | binary | decode | 1829.66 | 96.69 |
| prepend | binary | create | 400891.70 | 83908.27 |
| prepend | binary | load | 518415.09 | 86354.55 |
| prepend | binary | apply | 1822067.75 | 75562.85 |
| prepend | binary | receive | 2499419.48 | 107198.69 |
| random | numeric | sequence | 741739.57 | 16744.18 |
| random | numeric | encode | 1123014.78 | 16244.73 |
| random | numeric | decode | 771732.28 | 19143.43 |
| random | numeric | create | 2177544.83 | 461289.12 |
| random | numeric | load | 3250772.63 | 33250.78 |
| random | numeric | apply | 5018216.40 | 139149.02 |
| random | numeric | receive | 6853638.25 | 243818.12 |
| random | binary | sequence | 561301.01 | 5557.03 |
| random | binary | encode | 24647.49 | 2642.53 |
| random | binary | decode | 1793.33 | 547.03 |
| random | binary | create | 1411911.58 | 86285.76 |
| random | binary | load | 1393059.86 | 36404.68 |
| random | binary | apply | 4187022.17 | 29139.42 |
| random | binary | receive | 5729533.33 | 283215.63 |
| concurrent | numeric | sequence | 674112.31 | 44822.29 |
| concurrent | numeric | encode | 870614.16 | 68511.08 |
| concurrent | numeric | decode | 558865.52 | 17475.87 |
| concurrent | numeric | create | 1743880.83 | 578812.46 |
| concurrent | numeric | load | 2712976.95 | 374115.64 |
| concurrent | numeric | apply | 3783361.50 | 10056.07 |
| concurrent | numeric | receive | 5747293.89 | 289966.31 |
| concurrent | binary | sequence | 462071.03 | 40511.08 |
| concurrent | binary | encode | 24817.11 | 740.30 |
| concurrent | binary | decode | 1979.62 | 184.43 |
| concurrent | binary | create | 1255921.95 | 277407.98 |
| concurrent | binary | load | 1303459.49 | 296323.74 |
| concurrent | binary | apply | 3428003.67 | 66639.47 |
| concurrent | binary | receive | 4492930.92 | 124300.09 |

Measured on Node 24.22.3, V8 13.6.233.17-node.63, linux x64, AMD EPYC 9V74 80-Core Processor. Random and concurrent workloads mix insertion, removal and replacement. Concurrent authors edit independent views. Sizes use MessagePack; updates are encoded individually. Load includes decoding and construction. Receive includes decoding and applying one complete edit batch. Preparation, checks, destruction and explicit JS process garbage collection are outside timings.
