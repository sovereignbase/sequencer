# Large string benchmarks

2026-12-10T13:01:42.244Z · local run

3 runs; times are median ns/call. IQR is Q3 minus Q1.

| UTF-16 code units | Operation | Representation | Median ns | IQR ns |
| ---: | --- | --- | ---: | ---: |
| 1024 | insert | array | 2185.97 | 317.07 |
| 1024 | insert.append | array | 17481.97 | 2364.71 |
| 1024 | replace | array | 3584.30 | 74.57 |
| 1024 | remove | array | 1070.35 | 111.40 |
| 1024 | remove.middle | array | 2053.16 | 79.06 |
| 1024 | replace.middle | array | 2523.72 | 23.80 |
| 1024 | apply | array | 1020.12 | 145.70 |
| 1024 | apply.array | array | 584.45 | 14.27 |
| 1024 | concurrent.apply | array | 60709.71 | 2122.81 |
| 1024 | merge | array | 2815.36 | 179.20 |
| 1024 | create | array | 2719.73 | 310.89 |
| 1024 | value.random | array | 51.96 | 2.90 |
| 1024 | values.range | array | 119.03 | 28.33 |
| 1024 | values.array | array | 1524.84 | 231.24 |
| 1024 | values.text | array | 13415.02 | 804.18 |
| 1024 | sequence.array | array | 1830.07 | 617.02 |
| 1024 | sequence.text | array | 9970.22 | 1200.86 |
| 1024 | sequence.edited.text | array | 10753.12 | 351.95 |
| 1024 | sequence.masked.text | array | 11886.22 | 485.66 |
| 1024 | insert | string | 481.18 | 82.68 |
| 1024 | insert.append | string | 4420.57 | 433.64 |
| 1024 | replace | string | 1534.46 | 162.67 |
| 1024 | remove | string | 1131.53 | 116.46 |
| 1024 | remove.middle | string | 962.57 | 48.00 |
| 1024 | replace.middle | string | 1350.99 | 29.66 |
| 1024 | apply | string | 1109.80 | 33.76 |
| 1024 | apply.array | string | 2426.59 | 216.27 |
| 1024 | concurrent.apply | string | 4273.61 | 538.45 |
| 1024 | merge | string | 1314.28 | 130.19 |
| 1024 | create | string | 1040.88 | 83.18 |
| 1024 | value.random | string | 50.65 | 4.37 |
| 1024 | values.range | string | 158.89 | 5.81 |
| 1024 | values.array | string | 1816.56 | 70.63 |
| 1024 | values.text | string | 57.63 | 6.59 |
| 1024 | sequence.array | string | 2177.31 | 76.78 |
| 1024 | sequence.text | string | 211.84 | 38.54 |
| 1024 | sequence.edited.text | string | 496.58 | 49.59 |
| 1024 | sequence.masked.text | string | 3734.60 | 167.32 |
| 65536 | insert | array | 275853.91 | 33867.29 |
| 65536 | insert.append | array | 1211195.24 | 62884.78 |
| 65536 | replace | array | 345165.75 | 39606.37 |
| 65536 | remove | array | 3014.20 | 64.78 |
| 65536 | remove.middle | array | 294507.06 | 50924.42 |
| 65536 | replace.middle | array | 266790.43 | 7307.97 |
| 65536 | apply | array | 972.61 | 198.49 |
| 65536 | apply.array | array | 642.10 | 25.26 |
| 65536 | concurrent.apply | array | 3970571.43 | 431214.29 |
| 65536 | merge | array | 233995.33 | 33985.52 |
| 65536 | create | array | 220059.65 | 30453.30 |
| 65536 | value.random | array | 53.31 | 3.76 |
| 65536 | values.range | array | 124.78 | 14.76 |
| 65536 | values.array | array | 222018.90 | 5532.28 |
| 65536 | values.text | array | 809037.50 | 16410.94 |
| 65536 | sequence.array | array | 229542.52 | 5150.52 |
| 65536 | sequence.text | array | 684029.73 | 151672.40 |
| 65536 | sequence.edited.text | array | 614224.39 | 170148.02 |
| 65536 | sequence.masked.text | array | 659860.53 | 139725.33 |
| 65536 | insert | string | 377.10 | 29.09 |
| 65536 | insert.append | string | 16821.39 | 1250.82 |
| 65536 | replace | string | 1511.41 | 145.57 |
| 65536 | remove | string | 977.05 | 147.91 |
| 65536 | remove.middle | string | 982.45 | 192.97 |
| 65536 | replace.middle | string | 1293.59 | 98.89 |
| 65536 | apply | string | 1054.82 | 108.54 |
| 65536 | apply.array | string | 202680.65 | 32425.43 |
| 65536 | concurrent.apply | string | 150893.37 | 5778.41 |
| 65536 | merge | string | 1276.26 | 78.41 |
| 65536 | create | string | 959.53 | 78.36 |
| 65536 | value.random | string | 49.72 | 9.36 |
| 65536 | values.range | string | 179.45 | 26.57 |
| 65536 | values.array | string | 208068.60 | 29214.38 |
| 65536 | values.text | string | 76.63 | 14.60 |
| 65536 | sequence.array | string | 259121.09 | 5303.13 |
| 65536 | sequence.text | string | 206.80 | 25.65 |
| 65536 | sequence.edited.text | string | 386.91 | 4.09 |
| 65536 | sequence.masked.text | string | 3476.67 | 30.73 |
| 1048576 | insert | array | 3551725.00 | 73668.75 |
| 1048576 | insert.append | array | 25391600.00 | 312625.00 |
| 1048576 | replace | array | 3871400.00 | 324182.14 |
| 1048576 | remove | array | 14182.02 | 518.96 |
| 1048576 | remove.middle | array | 3750657.14 | 648230.56 |
| 1048576 | replace.middle | array | 3337733.33 | 395572.22 |
| 1048576 | apply | array | 1601.68 | 252.44 |
| 1048576 | apply.array | array | 617.00 | 23.54 |
| 1048576 | concurrent.apply | array | 71970200.00 | 2901450.00 |
| 1048576 | merge | array | 3605312.50 | 637106.25 |
| 1048576 | create | array | 3701262.50 | 1317780.00 |
| 1048576 | value.random | array | 44.61 | 55.16 |
| 1048576 | values.range | array | 113.79 | 186.93 |
| 1048576 | values.array | array | 2859444.44 | 221273.61 |
| 1048576 | values.text | array | 13399100.00 | 950475.00 |
| 1048576 | sequence.array | array | 2798577.78 | 204115.66 |
| 1048576 | sequence.text | array | 20397300.00 | 6637100.00 |
| 1048576 | sequence.edited.text | array | 60315250.00 | 6105700.00 |
| 1048576 | sequence.masked.text | array | 20238550.00 | 1207550.00 |
| 1048576 | insert | string | 360.47 | 25.17 |
| 1048576 | insert.append | string | 559663.04 | 29899.05 |
| 1048576 | replace | string | 1525.35 | 109.10 |
| 1048576 | remove | string | 925.22 | 45.54 |
| 1048576 | remove.middle | string | 831.40 | 63.54 |
| 1048576 | replace.middle | string | 1386.04 | 101.35 |
| 1048576 | apply | string | 906.69 | 90.22 |
| 1048576 | apply.array | string | 3512212.50 | 168156.25 |
| 1048576 | concurrent.apply | string | 1498976.47 | 69332.29 |
| 1048576 | merge | string | 1296.06 | 39.05 |
| 1048576 | create | string | 1103.06 | 61.16 |
| 1048576 | value.random | string | 70.76 | 12.95 |
| 1048576 | values.range | string | 163.12 | 25.92 |
| 1048576 | values.array | string | 3476662.50 | 134787.50 |
| 1048576 | values.text | string | 60.92 | 3.74 |
| 1048576 | sequence.array | string | 3476312.50 | 39118.75 |
| 1048576 | sequence.text | string | 201.67 | 5.57 |
| 1048576 | sequence.edited.text | string | 392.31 | 51.92 |
| 1048576 | sequence.masked.text | string | 3449.63 | 60.67 |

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

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. Splitting and text assembly are included where required; peer preparation, encoding and explicit JS process garbage collection are outside API timings.
