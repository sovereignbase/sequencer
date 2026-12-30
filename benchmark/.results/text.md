# Large string benchmarks

2026-12-30T00:49:35.881Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/52648070772)

3 runs; times are median ns/call. IQR is Q3 minus Q1.

| UTF-16 code units | Operation | Representation | Median ns | IQR ns |
| ---: | --- | --- | ---: | ---: |
| 1024 | insert | array | 1372.67 | 26.94 |
| 1024 | insert.append | array | 12712.03 | 3031.58 |
| 1024 | replace | array | 2101.43 | 94.76 |
| 1024 | remove | array | 715.77 | 33.28 |
| 1024 | remove.middle | array | 1380.04 | 134.67 |
| 1024 | replace.middle | array | 1693.52 | 131.58 |
| 1024 | apply | array | 822.52 | 168.38 |
| 1024 | apply.array | array | 488.39 | 40.79 |
| 1024 | concurrent.apply | array | 33050.46 | 803.72 |
| 1024 | merge | array | 2051.94 | 115.44 |
| 1024 | create | array | 1957.49 | 73.75 |
| 1024 | value.random | array | 33.58 | 7.34 |
| 1024 | values.range | array | 78.73 | 5.39 |
| 1024 | values.array | array | 825.45 | 233.57 |
| 1024 | values.text | array | 7391.76 | 158.96 |
| 1024 | sequence.array | array | 978.84 | 174.83 |
| 1024 | sequence.text | array | 5239.65 | 129.33 |
| 1024 | sequence.edited.text | array | 5233.42 | 251.36 |
| 1024 | sequence.masked.text | array | 6495.43 | 293.34 |
| 1024 | insert | string | 362.55 | 22.07 |
| 1024 | insert.append | string | 2271.79 | 99.28 |
| 1024 | replace | string | 1074.61 | 87.62 |
| 1024 | remove | string | 630.37 | 21.48 |
| 1024 | remove.middle | string | 680.68 | 17.26 |
| 1024 | replace.middle | string | 992.61 | 125.34 |
| 1024 | apply | string | 781.33 | 73.39 |
| 1024 | apply.array | string | 1492.21 | 50.79 |
| 1024 | concurrent.apply | string | 2429.15 | 49.25 |
| 1024 | merge | string | 937.21 | 45.58 |
| 1024 | create | string | 777.02 | 11.49 |
| 1024 | value.random | string | 33.98 | 2.26 |
| 1024 | values.range | string | 96.22 | 4.49 |
| 1024 | values.array | string | 1099.43 | 97.77 |
| 1024 | values.text | string | 51.06 | 15.19 |
| 1024 | sequence.array | string | 1149.42 | 39.26 |
| 1024 | sequence.text | string | 121.07 | 7.55 |
| 1024 | sequence.edited.text | string | 230.70 | 18.30 |
| 1024 | sequence.masked.text | string | 2242.98 | 47.25 |
| 65536 | insert | array | 248198.22 | 17689.01 |
| 65536 | insert.append | array | 1040706.28 | 5188.46 |
| 65536 | replace | array | 291777.03 | 20909.43 |
| 65536 | remove | array | 2138.44 | 110.42 |
| 65536 | remove.middle | array | 281608.82 | 23517.55 |
| 65536 | replace.middle | array | 292876.00 | 20082.30 |
| 65536 | apply | array | 954.22 | 345.46 |
| 65536 | apply.array | array | 506.45 | 83.80 |
| 65536 | concurrent.apply | array | 2740557.00 | 85630.50 |
| 65536 | merge | array | 256824.69 | 9871.37 |
| 65536 | create | array | 237790.81 | 9629.57 |
| 65536 | value.random | array | 39.32 | 4.91 |
| 65536 | values.range | array | 69.94 | 36.92 |
| 65536 | values.array | array | 220122.75 | 15608.30 |
| 65536 | values.text | array | 581070.02 | 384.81 |
| 65536 | sequence.array | array | 217917.02 | 19715.83 |
| 65536 | sequence.text | array | 333737.16 | 68310.47 |
| 65536 | sequence.edited.text | array | 315338.46 | 185194.80 |
| 65536 | sequence.masked.text | array | 324825.05 | 68864.82 |
| 65536 | insert | string | 400.88 | 21.27 |
| 65536 | insert.append | string | 9280.91 | 1024.45 |
| 65536 | replace | string | 1094.92 | 51.41 |
| 65536 | remove | string | 689.20 | 92.65 |
| 65536 | remove.middle | string | 703.90 | 36.03 |
| 65536 | replace.middle | string | 1010.14 | 33.01 |
| 65536 | apply | string | 632.50 | 36.44 |
| 65536 | apply.array | string | 234237.40 | 2461.31 |
| 65536 | concurrent.apply | string | 112312.04 | 1045.01 |
| 65536 | merge | string | 1016.09 | 24.51 |
| 65536 | create | string | 754.95 | 31.39 |
| 65536 | value.random | string | 33.40 | 4.40 |
| 65536 | values.range | string | 96.94 | 14.29 |
| 65536 | values.array | string | 229843.95 | 6170.30 |
| 65536 | values.text | string | 46.37 | 4.40 |
| 65536 | sequence.array | string | 229673.17 | 2452.70 |
| 65536 | sequence.text | string | 128.32 | 6.62 |
| 65536 | sequence.edited.text | string | 245.14 | 12.85 |
| 65536 | sequence.masked.text | string | 2276.71 | 87.56 |
| 1048576 | insert | array | 3957913.87 | 123517.37 |
| 1048576 | insert.append | array | 22737454.50 | 845510.00 |
| 1048576 | replace | array | 4275343.50 | 181855.08 |
| 1048576 | remove | array | 10220.76 | 1442.86 |
| 1048576 | remove.middle | array | 4073943.43 | 254134.51 |
| 1048576 | replace.middle | array | 3794084.14 | 45808.43 |
| 1048576 | apply | array | 846.59 | 31.17 |
| 1048576 | apply.array | array | 449.81 | 20.14 |
| 1048576 | concurrent.apply | array | 46584485.00 | 1003659.50 |
| 1048576 | merge | array | 4011816.75 | 42188.00 |
| 1048576 | create | array | 4014525.13 | 65711.31 |
| 1048576 | value.random | array | 28.76 | 4.65 |
| 1048576 | values.range | array | 71.61 | 2.92 |
| 1048576 | values.array | array | 4002582.00 | 131186.79 |
| 1048576 | values.text | array | 9399453.67 | 97906.33 |
| 1048576 | sequence.array | array | 3942265.29 | 75098.93 |
| 1048576 | sequence.text | array | 11000285.33 | 82203.67 |
| 1048576 | sequence.edited.text | array | 24994135.50 | 1971462.25 |
| 1048576 | sequence.masked.text | array | 11155874.00 | 148919.00 |
| 1048576 | insert | string | 390.66 | 24.62 |
| 1048576 | insert.append | string | 429744.49 | 2482.18 |
| 1048576 | replace | string | 1151.27 | 82.12 |
| 1048576 | remove | string | 711.52 | 67.66 |
| 1048576 | remove.middle | string | 634.40 | 24.84 |
| 1048576 | replace.middle | string | 978.77 | 43.49 |
| 1048576 | apply | string | 746.65 | 40.96 |
| 1048576 | apply.array | string | 3625922.86 | 174884.29 |
| 1048576 | concurrent.apply | string | 1789943.44 | 30209.16 |
| 1048576 | merge | string | 1029.14 | 225.90 |
| 1048576 | create | string | 765.19 | 23.21 |
| 1048576 | value.random | string | 40.02 | 5.52 |
| 1048576 | values.range | string | 96.78 | 1.00 |
| 1048576 | values.array | string | 4001343.63 | 211826.36 |
| 1048576 | values.text | string | 39.74 | 12.41 |
| 1048576 | sequence.array | string | 3946017.50 | 50985.13 |
| 1048576 | sequence.text | string | 107.30 | 2.74 |
| 1048576 | sequence.edited.text | string | 210.06 | 19.16 |
| 1048576 | sequence.masked.text | string | 2118.33 | 69.46 |

Encoded snapshots use string Footage in both representations.

## Estimated retained memory and snapshot size

| UTF-16 code units | Representation | Estimated MiB | Snapshot MessagePack KiB | Snapshot gzip KiB | Gossip MessagePack KiB | Gossip gzip KiB |
| ---: | --- | ---: | ---: | ---: | ---: | ---: |
| 1024 | array | 0.0082 | 1.02 | 0.05 | 2.02 | 0.05 |
| 1024 | string | 0.0023 | 1.02 | 0.05 | 1.02 | 0.05 |
| 65536 | array | 0.5004 | 64.02 | 0.12 | 128.02 | 0.18 |
| 65536 | string | 0.1254 | 64.02 | 0.12 | 64.02 | 0.12 |
| 1048576 | array | 8.0004 | 1024.02 | 1.05 | 2048.02 | 2.04 |
| 1048576 | string | 2.0004 | 1024.02 | 1.05 | 1024.02 | 1.05 |

Measured on Node 24.24.0, V8 13.6.233.17-node.66, linux x64, AMD EPYC 9V74 80-Core Processor. Splitting and text assembly are included where required; peer preparation, encoding and explicit JS process garbage collection are outside API timings.
