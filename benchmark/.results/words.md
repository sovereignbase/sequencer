# Words benchmarks

2026-12-30T01:33:50.097Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/52654515975)

3 runs, 6,000 edits. Median results; string Footage in both modes.

| Workload | Words | Snapshot KiB | Snapshot gzip KiB | Mean update B | Encode ops/s | Load ops/s | Receive batches/s |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| append | unpacked | 5.90 | 3.61 | 22.88 | 65,630 | 339,907 | 512 |
| append | packed | 5.90 | 3.61 | 13.98 | 67,596 | 431,892 | 574 |
| prepend | unpacked | 40.07 | 18.06 | 22.94 | 4,258 | 1,531 | 415 |
| prepend | packed | 5.90 | 3.62 | 13.99 | 64,938 | 2,747 | 454 |
| random | unpacked | 138.05 | 57.31 | 39.88 | 976 | 392 | 147 |
| random | packed | 49.58 | 35.37 | 23.45 | 37,747 | 882 | 190 |
| concurrent | unpacked | 92.24 | 42.77 | 32.34 | 1,377 | 452 | 185 |
| concurrent | packed | 38.94 | 28.17 | 20.71 | 40,360 | 967 | 226 |

## API and transport latency

| Workload | Words | Operation | Median ns | IQR ns |
| --- | --- | --- | ---: | ---: |
| append | numeric | sequence | 210.53 | 76.65 |
| append | numeric | encode | 15236.92 | 1147.57 |
| append | numeric | decode | 1671.92 | 113.40 |
| append | numeric | create | 1304.98 | 87.46 |
| append | numeric | load | 2941.98 | 202.93 |
| append | numeric | apply | 1099449.09 | 90539.21 |
| append | numeric | receive | 1952721.35 | 149517.51 |
| append | binary | sequence | 261.63 | 31.16 |
| append | binary | encode | 14793.86 | 1084.69 |
| append | binary | decode | 894.65 | 7.31 |
| append | binary | create | 1078.58 | 108.94 |
| append | binary | load | 2315.39 | 114.72 |
| append | binary | apply | 982513.75 | 52341.58 |
| append | binary | receive | 1742078.28 | 74774.57 |
| prepend | numeric | sequence | 221303.51 | 13589.06 |
| prepend | numeric | encode | 234870.33 | 6883.06 |
| prepend | numeric | decode | 88498.62 | 4661.56 |
| prepend | numeric | create | 513229.05 | 86626.39 |
| prepend | numeric | load | 653378.25 | 18670.41 |
| prepend | numeric | apply | 1445118.26 | 172400.96 |
| prepend | numeric | receive | 2409122.90 | 138048.52 |
| prepend | binary | sequence | 179632.18 | 930.65 |
| prepend | binary | encode | 15399.35 | 280.42 |
| prepend | binary | decode | 955.31 | 246.90 |
| prepend | binary | create | 351674.08 | 1945.55 |
| prepend | binary | load | 364045.79 | 4291.30 |
| prepend | binary | apply | 1464361.94 | 106218.34 |
| prepend | binary | receive | 2204690.48 | 74135.20 |
| random | numeric | sequence | 616650.95 | 9114.92 |
| random | numeric | encode | 1024460.61 | 56014.45 |
| random | numeric | decode | 690863.96 | 70560.48 |
| random | numeric | create | 1697061.93 | 338206.95 |
| random | numeric | load | 2549499.75 | 151788.04 |
| random | numeric | apply | 4645229.18 | 60105.14 |
| random | numeric | receive | 6789252.50 | 232578.19 |
| random | binary | sequence | 478708.78 | 4746.73 |
| random | binary | encode | 26492.38 | 994.23 |
| random | binary | decode | 1122.82 | 157.38 |
| random | binary | create | 1150833.39 | 25680.13 |
| random | binary | load | 1133579.69 | 15885.56 |
| random | binary | apply | 3994247.00 | 64387.85 |
| random | binary | receive | 5257148.20 | 101712.65 |
| concurrent | numeric | sequence | 486809.95 | 3943.31 |
| concurrent | numeric | encode | 726015.09 | 28339.04 |
| concurrent | numeric | decode | 473666.13 | 5749.62 |
| concurrent | numeric | create | 1405422.69 | 195583.34 |
| concurrent | numeric | load | 2211424.83 | 75438.59 |
| concurrent | numeric | apply | 3611593.00 | 19284.04 |
| concurrent | numeric | receive | 5407111.30 | 149672.22 |
| concurrent | binary | sequence | 398396.17 | 3864.87 |
| concurrent | binary | encode | 24777.10 | 677.18 |
| concurrent | binary | decode | 884.05 | 208.70 |
| concurrent | binary | create | 1012170.90 | 6662.93 |
| concurrent | binary | load | 1034646.06 | 16056.48 |
| concurrent | binary | apply | 3197560.75 | 26505.00 |
| concurrent | binary | receive | 4416296.42 | 39389.38 |

Measured on Node 24.24.0, V8 13.6.233.17-node.66, linux x64, Intel(R) Xeon(R) 6975P-C. Random and concurrent workloads mix insertion, removal and replacement. Concurrent authors edit independent views. Sizes use MessagePack; updates are encoded individually. Load includes decoding and construction. Receive includes decoding and applying one complete edit batch. Preparation, checks, destruction and explicit JS process garbage collection are outside timings.
