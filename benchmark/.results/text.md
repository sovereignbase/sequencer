# Large string benchmarks

2026-11-28T15:21:11.975Z · local run

5 runs; times are median ns/call. IQR is Q3 minus Q1.

| UTF-16 code units | Operation | Representation | Median ns | IQR ns |
| ---: | --- | --- | ---: | ---: |
| 1024 | insert | array | 2312.50 | 59.02 |
| 1024 | insert.append | array | 13232.38 | 480.67 |
| 1024 | replace | array | 3468.67 | 102.10 |
| 1024 | remove | array | 1121.96 | 77.06 |
| 1024 | remove.middle | array | 2086.22 | 109.22 |
| 1024 | replace.middle | array | 2558.00 | 109.62 |
| 1024 | apply | array | 998.10 | 204.69 |
| 1024 | apply.array | array | 669.80 | 85.25 |
| 1024 | concurrent.apply | array | 66366.31 | 1158.89 |
| 1024 | merge | array | 3025.23 | 66.59 |
| 1024 | create | array | 3090.29 | 46.24 |
| 1024 | value.random | array | 47.98 | 3.36 |
| 1024 | values.range | array | 116.85 | 15.44 |
| 1024 | values.array | array | 1310.35 | 45.81 |
| 1024 | values.text | array | 13511.62 | 283.30 |
| 1024 | sequence.array | array | 1705.21 | 626.11 |
| 1024 | sequence.text | array | 9621.05 | 590.66 |
| 1024 | sequence.edited.text | array | 9383.38 | 581.08 |
| 1024 | sequence.masked.text | array | 10910.86 | 165.23 |
| 1024 | insert | string | 425.70 | 66.89 |
| 1024 | insert.append | string | 4096.54 | 21.04 |
| 1024 | replace | string | 1262.38 | 93.29 |
| 1024 | remove | string | 964.26 | 55.46 |
| 1024 | remove.middle | string | 999.91 | 18.55 |
| 1024 | replace.middle | string | 1574.44 | 189.34 |
| 1024 | apply | string | 964.17 | 397.75 |
| 1024 | apply.array | string | 2697.01 | 176.90 |
| 1024 | concurrent.apply | string | 4212.05 | 389.97 |
| 1024 | merge | string | 1487.01 | 81.03 |
| 1024 | create | string | 1127.47 | 47.22 |
| 1024 | value.random | string | 58.35 | 0.87 |
| 1024 | values.range | string | 160.89 | 31.62 |
| 1024 | values.array | string | 1952.68 | 91.02 |
| 1024 | values.text | string | 68.60 | 2.90 |
| 1024 | sequence.array | string | 2060.07 | 110.31 |
| 1024 | sequence.text | string | 201.19 | 28.56 |
| 1024 | sequence.edited.text | string | 471.93 | 0.97 |
| 1024 | sequence.masked.text | string | 3835.26 | 238.20 |
| 65536 | insert | array | 263930.53 | 4836.41 |
| 65536 | insert.append | array | 1101836.00 | 14112.00 |
| 65536 | replace | array | 245808.82 | 21880.62 |
| 65536 | remove | array | 2572.90 | 58.08 |
| 65536 | remove.middle | array | 233370.64 | 9236.70 |
| 65536 | replace.middle | array | 240210.91 | 10716.51 |
| 65536 | apply | array | 1000.28 | 188.20 |
| 65536 | apply.array | array | 559.67 | 27.71 |
| 65536 | concurrent.apply | array | 3956657.14 | 146114.29 |
| 65536 | merge | array | 212977.97 | 5156.28 |
| 65536 | create | array | 213807.69 | 5006.92 |
| 65536 | value.random | array | 49.52 | 2.54 |
| 65536 | values.range | array | 134.27 | 5.92 |
| 65536 | values.array | array | 212178.57 | 4261.90 |
| 65536 | values.text | array | 783750.00 | 17395.08 |
| 65536 | sequence.array | array | 204899.21 | 6874.60 |
| 65536 | sequence.text | array | 751191.18 | 132335.24 |
| 65536 | sequence.edited.text | array | 722948.57 | 136759.71 |
| 65536 | sequence.masked.text | array | 709344.44 | 123828.13 |
| 65536 | insert | string | 437.22 | 48.61 |
| 65536 | insert.append | string | 23128.37 | 3803.24 |
| 65536 | replace | string | 1328.54 | 27.87 |
| 65536 | remove | string | 1012.04 | 292.32 |
| 65536 | remove.middle | string | 994.89 | 99.15 |
| 65536 | replace.middle | string | 1295.29 | 35.44 |
| 65536 | apply | string | 861.49 | 131.65 |
| 65536 | apply.array | string | 255850.00 | 19778.91 |
| 65536 | concurrent.apply | string | 138545.30 | 7509.80 |
| 65536 | merge | string | 1136.45 | 55.54 |
| 65536 | create | string | 911.85 | 131.63 |
| 65536 | value.random | string | 59.61 | 6.38 |
| 65536 | values.range | string | 155.85 | 13.44 |
| 65536 | values.array | string | 265465.63 | 11125.78 |
| 65536 | values.text | string | 64.91 | 9.14 |
| 65536 | sequence.array | string | 251169.53 | 12511.72 |
| 65536 | sequence.text | string | 176.44 | 24.84 |
| 65536 | sequence.edited.text | string | 357.29 | 9.10 |
| 65536 | sequence.masked.text | string | 3339.19 | 84.73 |
| 1048576 | insert | array | 3407312.50 | 157487.50 |
| 1048576 | insert.append | array | 25067700.00 | 4320600.00 |
| 1048576 | replace | array | 3287400.00 | 76262.50 |
| 1048576 | remove | array | 11231.04 | 4383.57 |
| 1048576 | remove.middle | array | 3267512.50 | 254422.22 |
| 1048576 | replace.middle | array | 2668660.00 | 393361.11 |
| 1048576 | apply | array | 1136.82 | 136.11 |
| 1048576 | apply.array | array | 723.49 | 416.33 |
| 1048576 | concurrent.apply | array | 76386500.00 | 10608900.00 |
| 1048576 | merge | array | 3317462.50 | 70150.00 |
| 1048576 | create | array | 3221237.50 | 78575.00 |
| 1048576 | value.random | array | 49.05 | 0.66 |
| 1048576 | values.range | array | 105.33 | 2.78 |
| 1048576 | values.array | array | 2373518.18 | 180645.45 |
| 1048576 | values.text | array | 13177600.00 | 1055400.00 |
| 1048576 | sequence.array | array | 2429845.45 | 32745.45 |
| 1048576 | sequence.text | array | 58701200.00 | 5524400.00 |
| 1048576 | sequence.edited.text | array | 57624650.00 | 7639550.00 |
| 1048576 | sequence.masked.text | array | 62098100.00 | 15537450.00 |
| 1048576 | insert | string | 380.49 | 108.44 |
| 1048576 | insert.append | string | 545641.30 | 19819.94 |
| 1048576 | replace | string | 1401.16 | 80.29 |
| 1048576 | remove | string | 1058.44 | 31.99 |
| 1048576 | remove.middle | string | 951.84 | 3.31 |
| 1048576 | replace.middle | string | 1412.39 | 131.19 |
| 1048576 | apply | string | 1011.94 | 84.22 |
| 1048576 | apply.array | string | 3530100.00 | 69437.50 |
| 1048576 | concurrent.apply | string | 1409922.22 | 30533.33 |
| 1048576 | merge | string | 1191.05 | 54.46 |
| 1048576 | create | string | 919.48 | 62.06 |
| 1048576 | value.random | string | 58.04 | 17.79 |
| 1048576 | values.range | string | 142.39 | 7.23 |
| 1048576 | values.array | string | 3284700.00 | 51200.00 |
| 1048576 | values.text | string | 61.23 | 1.94 |
| 1048576 | sequence.array | string | 3325425.00 | 209475.00 |
| 1048576 | sequence.text | string | 180.09 | 15.68 |
| 1048576 | sequence.edited.text | string | 354.23 | 82.78 |
| 1048576 | sequence.masked.text | string | 3438.04 | 277.81 |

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
