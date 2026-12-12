# Words benchmarks

2026-12-12T17:49:32.218Z · local run

3 runs, 6,000 edits. Median results; string Footage in both modes.

| Workload | Words | Snapshot KiB | Snapshot gzip KiB | Mean update B | Encode ops/s | Load ops/s | Receive batches/s |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| append | unpacked | 5.90 | 3.61 | 22.88 | 23,528 | 144,098 | 117 |
| append | packed | 5.90 | 3.61 | 13.98 | 21,372 | 192,671 | 200 |
| prepend | unpacked | 40.07 | 18.07 | 22.94 | 1,355 | 554 | 133 |
| prepend | packed | 5.90 | 3.61 | 13.99 | 22,209 | 1,243 | 179 |
| random | unpacked | 138.05 | 57.31 | 39.88 | 354 | 144 | 52 |
| random | packed | 49.58 | 35.37 | 23.45 | 11,887 | 279 | 74 |
| concurrent | unpacked | 92.24 | 42.76 | 32.34 | 487 | 158 | 36 |
| concurrent | packed | 38.94 | 28.17 | 20.71 | 15,401 | 385 | 93 |

## API and transport latency

| Workload | Words | Operation | Median ns | IQR ns |
| --- | --- | --- | ---: | ---: |
| append | numeric | sequence | 462.74 | 173.84 |
| append | numeric | encode | 42502.12 | 6997.25 |
| append | numeric | decode | 3692.16 | 420.53 |
| append | numeric | create | 2941.10 | 495.97 |
| append | numeric | load | 6939.74 | 1209.78 |
| append | numeric | apply | 10029980.00 | 4195544.12 |
| append | numeric | receive | 8512050.00 | 3108900.00 |
| append | binary | sequence | 623.07 | 213.74 |
| append | binary | encode | 46790.93 | 5637.21 |
| append | binary | decode | 3356.22 | 1117.88 |
| append | binary | create | 3196.29 | 588.31 |
| append | binary | load | 5190.20 | 1428.90 |
| append | binary | apply | 2686842.11 | 323997.74 |
| append | binary | receive | 5012140.00 | 884923.30 |
| prepend | numeric | sequence | 582470.93 | 77876.29 |
| prepend | numeric | encode | 737808.82 | 210598.81 |
| prepend | numeric | decode | 237045.97 | 109350.71 |
| prepend | numeric | create | 1332097.37 | 353893.00 |
| prepend | numeric | load | 1806567.86 | 8953932.69 |
| prepend | numeric | apply | 5795244.44 | 1286884.52 |
| prepend | numeric | receive | 7546457.14 | 1181927.14 |
| prepend | binary | sequence | 459325.69 | 562309.85 |
| prepend | binary | encode | 45026.73 | 5441.71 |
| prepend | binary | decode | 3832.26 | 64.04 |
| prepend | binary | create | 696322.22 | 97688.25 |
| prepend | binary | load | 804547.62 | 168237.29 |
| prepend | binary | apply | 3906600.00 | 560902.21 |
| prepend | binary | receive | 5591266.67 | 1075784.52 |
| random | numeric | sequence | 1234278.05 | 227526.57 |
| random | numeric | encode | 2820966.67 | 275820.45 |
| random | numeric | decode | 1398969.44 | 333020.76 |
| random | numeric | create | 4202353.85 | 1911407.14 |
| random | numeric | load | 6964762.50 | 2536695.56 |
| random | numeric | apply | 12030460.00 | 805377.50 |
| random | numeric | receive | 19153200.00 | 2327391.67 |
| random | binary | sequence | 1904092.59 | 597398.86 |
| random | binary | encode | 84126.05 | 7458.73 |
| random | binary | decode | 2839.21 | 1269.46 |
| random | binary | create | 2315477.27 | 1827796.53 |
| random | binary | load | 3584314.29 | 1486261.52 |
| random | binary | apply | 9055083.33 | 2111285.71 |
| random | binary | receive | 13567825.00 | 4031023.33 |
| concurrent | numeric | sequence | 1176054.55 | 250928.68 |
| concurrent | numeric | encode | 2052428.00 | 2363776.01 |
| concurrent | numeric | decode | 723270.00 | 117576.85 |
| concurrent | numeric | create | 3596435.71 | 922158.79 |
| concurrent | numeric | load | 6327775.00 | 1694519.05 |
| concurrent | numeric | apply | 11375660.00 | 1718045.71 |
| concurrent | numeric | receive | 28081750.00 | 27091912.50 |
| concurrent | binary | sequence | 1045979.17 | 224066.17 |
| concurrent | binary | encode | 64931.52 | 4894.38 |
| concurrent | binary | decode | 2538.66 | 2648.17 |
| concurrent | binary | create | 2575390.00 | 557897.41 |
| concurrent | binary | load | 2596880.00 | 4151370.38 |
| concurrent | binary | apply | 7358142.86 | 1705080.00 |
| concurrent | binary | receive | 10770400.00 | 2562270.83 |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. Random and concurrent workloads mix insertion, removal and replacement. Concurrent authors edit independent views. Sizes use MessagePack; updates are encoded individually. Load includes decoding and construction. Receive includes decoding and applying one complete edit batch. Preparation, checks, destruction and explicit JS process garbage collection are outside timings.
