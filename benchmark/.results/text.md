# Large string benchmarks

2026-11-29T08:35:23.447Z · local run

5 runs; times are median ns/call. IQR is Q3 minus Q1.

| UTF-16 code units | Operation | Representation | Median ns | IQR ns |
| ---: | --- | --- | ---: | ---: |
| 1024 | insert | array | 2482.30 | 275.05 |
| 1024 | insert.append | array | 12509.95 | 646.80 |
| 1024 | replace | array | 3517.91 | 561.89 |
| 1024 | remove | array | 1175.60 | 182.50 |
| 1024 | remove.middle | array | 2197.61 | 91.25 |
| 1024 | replace.middle | array | 2628.74 | 99.48 |
| 1024 | apply | array | 945.78 | 180.62 |
| 1024 | apply.array | array | 637.06 | 43.73 |
| 1024 | concurrent.apply | array | 64355.53 | 2202.40 |
| 1024 | merge | array | 3246.67 | 298.80 |
| 1024 | create | array | 3679.94 | 596.57 |
| 1024 | value.random | array | 62.02 | 14.39 |
| 1024 | values.range | array | 113.60 | 17.90 |
| 1024 | values.array | array | 1494.16 | 220.34 |
| 1024 | values.text | array | 13709.43 | 1217.95 |
| 1024 | sequence.array | array | 3187.17 | 415.90 |
| 1024 | sequence.text | array | 10262.25 | 409.46 |
| 1024 | sequence.edited.text | array | 10722.34 | 356.13 |
| 1024 | sequence.masked.text | array | 12205.12 | 1481.49 |
| 1024 | insert | string | 450.45 | 61.68 |
| 1024 | insert.append | string | 4394.29 | 252.94 |
| 1024 | replace | string | 1257.89 | 36.77 |
| 1024 | remove | string | 984.35 | 17.40 |
| 1024 | remove.middle | string | 1071.92 | 45.43 |
| 1024 | replace.middle | string | 1520.56 | 39.94 |
| 1024 | apply | string | 1106.65 | 139.28 |
| 1024 | apply.array | string | 2745.19 | 349.52 |
| 1024 | concurrent.apply | string | 4133.73 | 268.51 |
| 1024 | merge | string | 1581.31 | 67.10 |
| 1024 | create | string | 1624.24 | 197.16 |
| 1024 | value.random | string | 62.18 | 6.54 |
| 1024 | values.range | string | 162.55 | 18.12 |
| 1024 | values.array | string | 1944.65 | 73.91 |
| 1024 | values.text | string | 67.82 | 4.11 |
| 1024 | sequence.array | string | 2305.75 | 676.31 |
| 1024 | sequence.text | string | 238.96 | 48.06 |
| 1024 | sequence.edited.text | string | 518.49 | 37.73 |
| 1024 | sequence.masked.text | string | 4029.64 | 372.08 |
| 65536 | insert | array | 292203.49 | 15766.88 |
| 65536 | insert.append | array | 1132180.00 | 215125.89 |
| 65536 | replace | array | 282321.35 | 18320.56 |
| 65536 | remove | array | 2851.89 | 344.88 |
| 65536 | remove.middle | array | 240644.04 | 5180.73 |
| 65536 | replace.middle | array | 237365.14 | 10640.53 |
| 65536 | apply | array | 985.78 | 54.54 |
| 65536 | apply.array | array | 614.90 | 25.63 |
| 65536 | concurrent.apply | array | 4102471.43 | 706647.62 |
| 65536 | merge | array | 215963.79 | 11753.23 |
| 65536 | create | array | 213864.10 | 6422.00 |
| 65536 | value.random | array | 50.76 | 4.03 |
| 65536 | values.range | array | 141.15 | 9.44 |
| 65536 | values.array | array | 211629.37 | 9815.08 |
| 65536 | values.text | array | 788303.12 | 32120.92 |
| 65536 | sequence.array | array | 220975.86 | 13026.98 |
| 65536 | sequence.text | array | 772460.61 | 99599.61 |
| 65536 | sequence.edited.text | array | 693494.59 | 21821.32 |
| 65536 | sequence.masked.text | array | 759633.33 | 129911.06 |
| 65536 | insert | string | 436.87 | 17.70 |
| 65536 | insert.append | string | 21747.83 | 1242.33 |
| 65536 | replace | string | 1266.85 | 82.08 |
| 65536 | remove | string | 955.49 | 43.07 |
| 65536 | remove.middle | string | 998.86 | 43.23 |
| 65536 | replace.middle | string | 1317.52 | 84.07 |
| 65536 | apply | string | 909.75 | 131.07 |
| 65536 | apply.array | string | 261653.91 | 3536.72 |
| 65536 | concurrent.apply | string | 141509.04 | 4791.12 |
| 65536 | merge | string | 1168.71 | 30.38 |
| 65536 | create | string | 1547.19 | 74.27 |
| 65536 | value.random | string | 48.38 | 4.52 |
| 65536 | values.range | string | 152.23 | 15.39 |
| 65536 | values.array | string | 211711.76 | 46946.91 |
| 65536 | values.text | string | 65.76 | 22.24 |
| 65536 | sequence.array | string | 256919.53 | 11224.22 |
| 65536 | sequence.text | string | 242.93 | 76.15 |
| 65536 | sequence.edited.text | string | 400.37 | 44.64 |
| 65536 | sequence.masked.text | string | 3439.10 | 39.39 |
| 1048576 | insert | array | 3480825.00 | 153250.00 |
| 1048576 | insert.append | array | 26521250.00 | 5443350.00 |
| 1048576 | replace | array | 3838000.00 | 143657.14 |
| 1048576 | remove | array | 13051.20 | 2793.78 |
| 1048576 | remove.middle | array | 3212488.89 | 1060625.00 |
| 1048576 | replace.middle | array | 3036177.78 | 658755.56 |
| 1048576 | apply | array | 1612.18 | 278.91 |
| 1048576 | apply.array | array | 703.88 | 23.39 |
| 1048576 | concurrent.apply | array | 70871100.00 | 5745900.00 |
| 1048576 | merge | array | 3300675.00 | 269537.50 |
| 1048576 | create | array | 3234650.00 | 417075.00 |
| 1048576 | value.random | array | 41.72 | 6.15 |
| 1048576 | values.range | array | 117.55 | 4.78 |
| 1048576 | values.array | array | 2384536.36 | 255223.64 |
| 1048576 | values.text | array | 12950000.00 | 369500.00 |
| 1048576 | sequence.array | array | 2398881.82 | 9572.73 |
| 1048576 | sequence.text | array | 57203200.00 | 13455850.00 |
| 1048576 | sequence.edited.text | array | 58534400.00 | 12386650.00 |
| 1048576 | sequence.masked.text | array | 60398500.00 | 16452400.00 |
| 1048576 | insert | string | 393.25 | 50.94 |
| 1048576 | insert.append | string | 589106.98 | 5216.28 |
| 1048576 | replace | string | 1535.47 | 134.37 |
| 1048576 | remove | string | 1043.99 | 119.47 |
| 1048576 | remove.middle | string | 1132.62 | 126.86 |
| 1048576 | replace.middle | string | 1375.31 | 64.22 |
| 1048576 | apply | string | 1113.51 | 218.07 |
| 1048576 | apply.array | string | 3629337.50 | 87010.71 |
| 1048576 | concurrent.apply | string | 1731281.25 | 290575.00 |
| 1048576 | merge | string | 1338.99 | 165.26 |
| 1048576 | create | string | 1862.63 | 785.90 |
| 1048576 | value.random | string | 47.46 | 34.90 |
| 1048576 | values.range | string | 155.49 | 105.23 |
| 1048576 | values.array | string | 3533062.50 | 702400.00 |
| 1048576 | values.text | string | 68.05 | 17.00 |
| 1048576 | sequence.array | string | 3613500.00 | 471712.50 |
| 1048576 | sequence.text | string | 298.02 | 80.59 |
| 1048576 | sequence.edited.text | string | 417.09 | 68.28 |
| 1048576 | sequence.masked.text | string | 3499.60 | 619.88 |

Encoded snapshots use string Footage in both representations.

## Estimated retained memory and snapshot size

| UTF-16 code units | Representation | Estimated MiB | Snapshot MessagePack KiB | Snapshot gzip KiB | Gossip MessagePack KiB | Gossip gzip KiB |
| ---: | --- | ---: | ---: | ---: | ---: | ---: |
| 1024 | array | 0.0082 | 1.02 | 0.04 | 2.02 | 0.05 |
| 1024 | string | 0.0023 | 1.02 | 0.04 | 1.02 | 0.05 |
| 65536 | array | 0.5004 | 64.02 | 0.12 | 128.02 | 0.18 |
| 65536 | string | 0.1254 | 64.02 | 0.12 | 64.02 | 0.12 |
| 1048576 | array | 8.0004 | 1024.02 | 1.05 | 2048.02 | 2.05 |
| 1048576 | string | 2.0004 | 1024.02 | 1.05 | 1024.02 | 1.05 |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. Splitting and text assembly are included where required; peer preparation, encoding and explicit JS process garbage collection are outside API timings.
