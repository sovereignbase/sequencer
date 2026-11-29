# Words benchmarks

2026-11-29T08:36:05.531Z · local run

5 runs, 6,000 edits. Median results; string Footage in both modes.

| Workload | Words | Snapshot KiB | Snapshot gzip KiB | Mean update B | Encode ops/s | Load ops/s | Receive batches/s |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| append | unpacked | 5.90 | 3.61 | 22.88 | 30,112 | 126,914 | 197 |
| append | packed | 5.90 | 3.61 | 13.98 | 26,395 | 155,953 | 277 |
| prepend | unpacked | 40.07 | 18.06 | 22.94 | 1,616 | 686 | 216 |
| prepend | packed | 5.90 | 3.62 | 13.99 | 30,830 | 1,579 | 236 |
| random | unpacked | 138.05 | 57.31 | 39.88 | 454 | 191 | 78 |
| random | packed | 49.58 | 35.38 | 23.45 | 14,137 | 473 | 117 |
| concurrent | unpacked | 92.24 | 42.76 | 32.34 | 671 | 238 | 90 |
| concurrent | packed | 38.94 | 28.15 | 20.71 | 15,547 | 409 | 136 |

## API and transport latency

| Workload | Words | Operation | Median ns | IQR ns |
| --- | --- | --- | ---: | ---: |
| append | numeric | sequence | 694.14 | 179.93 |
| append | numeric | encode | 33209.89 | 4144.73 |
| append | numeric | decode | 2931.98 | 137.50 |
| append | numeric | create | 2365.26 | 84.55 |
| append | numeric | load | 7879.34 | 2527.92 |
| append | numeric | apply | 4548727.27 | 1211248.33 |
| append | numeric | receive | 5081510.00 | 348916.36 |
| append | binary | sequence | 744.80 | 349.48 |
| append | binary | encode | 37885.91 | 5255.92 |
| append | binary | decode | 2603.22 | 494.75 |
| append | binary | create | 2736.10 | 588.11 |
| append | binary | load | 6412.20 | 1013.93 |
| append | binary | apply | 1816139.29 | 176287.78 |
| append | binary | receive | 3613850.00 | 1337573.33 |
| prepend | numeric | sequence | 512878.57 | 71936.67 |
| prepend | numeric | encode | 618780.25 | 30052.87 |
| prepend | numeric | decode | 197907.11 | 7528.18 |
| prepend | numeric | create | 652725.97 | 3790.91 |
| prepend | numeric | load | 1458500.00 | 73768.46 |
| prepend | numeric | apply | 2540595.00 | 67830.00 |
| prepend | numeric | receive | 4630627.27 | 1041769.48 |
| prepend | binary | sequence | 365336.50 | 10753.41 |
| prepend | binary | encode | 32436.06 | 3139.62 |
| prepend | binary | decode | 1729.41 | 520.52 |
| prepend | binary | create | 623770.37 | 136376.17 |
| prepend | binary | load | 633230.38 | 43819.64 |
| prepend | binary | apply | 2686963.16 | 50347.37 |
| prepend | binary | receive | 4244191.67 | 415524.36 |
| random | numeric | sequence | 959583.02 | 49964.91 |
| random | numeric | encode | 2201021.74 | 51974.46 |
| random | numeric | decode | 1115893.33 | 29746.86 |
| random | numeric | create | 1865440.74 | 77299.29 |
| random | numeric | load | 5233240.00 | 212250.00 |
| random | numeric | apply | 8672216.67 | 633166.67 |
| random | numeric | receive | 12873175.00 | 1009750.00 |
| random | binary | sequence | 1004358.00 | 115944.15 |
| random | binary | encode | 70736.36 | 11814.04 |
| random | binary | decode | 1788.73 | 150.23 |
| random | binary | create | 2066668.00 | 233564.91 |
| random | binary | load | 2116120.83 | 619892.63 |
| random | binary | apply | 7883214.29 | 257542.86 |
| random | binary | receive | 8538333.33 | 2152705.71 |
| concurrent | numeric | sequence | 1117948.89 | 23452.85 |
| concurrent | numeric | encode | 1491223.53 | 98054.04 |
| concurrent | numeric | decode | 714725.71 | 339308.22 |
| concurrent | numeric | create | 2560185.00 | 454092.06 |
| concurrent | numeric | load | 4194575.00 | 1489129.91 |
| concurrent | numeric | apply | 6456962.50 | 205137.50 |
| concurrent | numeric | receive | 11121320.00 | 887280.00 |
| concurrent | binary | sequence | 763618.18 | 12812.93 |
| concurrent | binary | encode | 64320.95 | 10684.75 |
| concurrent | binary | decode | 3048.24 | 368.95 |
| concurrent | binary | create | 2433709.52 | 56852.38 |
| concurrent | binary | load | 2447161.90 | 155440.95 |
| concurrent | binary | apply | 6118388.89 | 822343.06 |
| concurrent | binary | receive | 7358414.29 | 161414.29 |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. Random and concurrent workloads mix insertion, removal and replacement. Concurrent authors edit independent views. Sizes use MessagePack; updates are encoded individually. Load includes decoding and construction. Receive includes decoding and applying one complete edit batch. Preparation, checks, destruction and explicit JS process garbage collection are outside timings.
