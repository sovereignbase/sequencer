# Large string benchmarks

2026-12-12T17:48:41.229Z · local run

3 runs; times are median ns/call. IQR is Q3 minus Q1.

| UTF-16 code units | Operation | Representation | Median ns | IQR ns |
| ---: | --- | --- | ---: | ---: |
| 1024 | insert | array | 2307.20 | 519.76 |
| 1024 | insert.append | array | 18279.02 | 2591.09 |
| 1024 | replace | array | 3609.60 | 169.52 |
| 1024 | remove | array | 1126.60 | 122.81 |
| 1024 | remove.middle | array | 2075.29 | 71.03 |
| 1024 | replace.middle | array | 2551.11 | 68.98 |
| 1024 | apply | array | 1041.21 | 72.80 |
| 1024 | apply.array | array | 610.77 | 27.09 |
| 1024 | concurrent.apply | array | 62877.64 | 4879.65 |
| 1024 | merge | array | 3207.26 | 857.15 |
| 1024 | create | array | 2849.08 | 1434.45 |
| 1024 | value.random | array | 77.82 | 24.19 |
| 1024 | values.range | array | 141.95 | 100.56 |
| 1024 | values.array | array | 1419.90 | 647.64 |
| 1024 | values.text | array | 12862.40 | 2627.80 |
| 1024 | sequence.array | array | 1681.29 | 1391.16 |
| 1024 | sequence.text | array | 9800.86 | 3079.00 |
| 1024 | sequence.edited.text | array | 9810.91 | 7502.93 |
| 1024 | sequence.masked.text | array | 11172.56 | 8244.29 |
| 1024 | insert | string | 662.26 | 165.76 |
| 1024 | insert.append | string | 6812.07 | 3139.90 |
| 1024 | replace | string | 1993.81 | 703.28 |
| 1024 | remove | string | 1223.16 | 489.76 |
| 1024 | remove.middle | string | 1011.35 | 321.70 |
| 1024 | replace.middle | string | 1538.64 | 353.16 |
| 1024 | apply | string | 1323.79 | 185.99 |
| 1024 | apply.array | string | 2490.78 | 754.86 |
| 1024 | concurrent.apply | string | 4108.79 | 1070.35 |
| 1024 | merge | string | 1300.90 | 413.53 |
| 1024 | create | string | 1380.52 | 160.86 |
| 1024 | value.random | string | 67.84 | 10.89 |
| 1024 | values.range | string | 223.74 | 43.07 |
| 1024 | values.array | string | 2245.59 | 368.80 |
| 1024 | values.text | string | 83.08 | 21.18 |
| 1024 | sequence.array | string | 2518.91 | 339.25 |
| 1024 | sequence.text | string | 215.31 | 44.44 |
| 1024 | sequence.edited.text | string | 613.85 | 28.38 |
| 1024 | sequence.masked.text | string | 3759.19 | 476.30 |
| 65536 | insert | array | 262867.19 | 43290.17 |
| 65536 | insert.append | array | 1126226.09 | 86970.33 |
| 65536 | replace | array | 298147.62 | 30423.64 |
| 65536 | remove | array | 4458.41 | 697.70 |
| 65536 | remove.middle | array | 266148.94 | 39245.63 |
| 65536 | replace.middle | array | 301415.66 | 35271.85 |
| 65536 | apply | array | 1266.67 | 315.64 |
| 65536 | apply.array | array | 775.00 | 141.07 |
| 65536 | concurrent.apply | array | 4226716.67 | 976181.43 |
| 65536 | merge | array | 254682.81 | 62999.85 |
| 65536 | create | array | 256495.31 | 95522.34 |
| 65536 | value.random | array | 65.58 | 15.89 |
| 65536 | values.range | array | 226.13 | 62.34 |
| 65536 | values.array | array | 261344.88 | 33415.89 |
| 65536 | values.text | array | 955159.26 | 119863.70 |
| 65536 | sequence.array | array | 223776.79 | 8664.96 |
| 65536 | sequence.text | array | 900675.00 | 131518.75 |
| 65536 | sequence.edited.text | array | 744652.94 | 169267.50 |
| 65536 | sequence.masked.text | array | 877146.88 | 137453.75 |
| 65536 | insert | string | 430.00 | 93.10 |
| 65536 | insert.append | string | 17629.53 | 5762.55 |
| 65536 | replace | string | 1624.63 | 59.06 |
| 65536 | remove | string | 1189.23 | 128.27 |
| 65536 | remove.middle | string | 1045.46 | 26.02 |
| 65536 | replace.middle | string | 1394.92 | 766.09 |
| 65536 | apply | string | 1330.44 | 552.89 |
| 65536 | apply.array | string | 234203.74 | 23721.17 |
| 65536 | concurrent.apply | string | 152248.48 | 19350.35 |
| 65536 | merge | string | 1385.18 | 404.48 |
| 65536 | create | string | 1097.51 | 562.08 |
| 65536 | value.random | string | 81.61 | 46.15 |
| 65536 | values.range | string | 175.96 | 77.03 |
| 65536 | values.array | string | 268346.09 | 53241.24 |
| 65536 | values.text | string | 62.59 | 18.48 |
| 65536 | sequence.array | string | 258735.16 | 5390.53 |
| 65536 | sequence.text | string | 264.91 | 85.95 |
| 65536 | sequence.edited.text | string | 450.25 | 64.60 |
| 65536 | sequence.masked.text | string | 4551.76 | 949.89 |
| 1048576 | insert | array | 4160500.00 | 300593.75 |
| 1048576 | insert.append | array | 29460650.00 | 2878800.00 |
| 1048576 | replace | array | 4358900.00 | 1198750.00 |
| 1048576 | remove | array | 20049.64 | 3155.02 |
| 1048576 | remove.middle | array | 5633433.33 | 811891.67 |
| 1048576 | replace.middle | array | 3683237.50 | 495975.00 |
| 1048576 | apply | array | 1252.87 | 594.79 |
| 1048576 | apply.array | array | 747.66 | 230.53 |
| 1048576 | concurrent.apply | array | 82998400.00 | 4760550.00 |
| 1048576 | merge | array | 3904875.00 | 1988772.32 |
| 1048576 | create | array | 3694612.50 | 2586479.17 |
| 1048576 | value.random | array | 62.97 | 6.73 |
| 1048576 | values.range | array | 141.87 | 37.94 |
| 1048576 | values.array | array | 2502140.00 | 234480.30 |
| 1048576 | values.text | array | 13551150.00 | 519850.00 |
| 1048576 | sequence.array | array | 2366727.27 | 932961.31 |
| 1048576 | sequence.text | array | 20389750.00 | 2401625.00 |
| 1048576 | sequence.edited.text | array | 66608550.00 | 17070325.00 |
| 1048576 | sequence.masked.text | array | 22297550.00 | 3196450.00 |
| 1048576 | insert | string | 415.92 | 83.78 |
| 1048576 | insert.append | string | 561017.78 | 47224.11 |
| 1048576 | replace | string | 1563.54 | 308.04 |
| 1048576 | remove | string | 1117.83 | 321.48 |
| 1048576 | remove.middle | string | 905.76 | 114.09 |
| 1048576 | replace.middle | string | 1268.19 | 95.81 |
| 1048576 | apply | string | 1173.32 | 120.72 |
| 1048576 | apply.array | string | 3793525.00 | 738233.33 |
| 1048576 | concurrent.apply | string | 1654587.50 | 740924.27 |
| 1048576 | merge | string | 1474.10 | 746.29 |
| 1048576 | create | string | 1312.84 | 886.38 |
| 1048576 | value.random | string | 102.15 | 37.51 |
| 1048576 | values.range | string | 185.77 | 91.90 |
| 1048576 | values.array | string | 4778287.50 | 1466275.00 |
| 1048576 | values.text | string | 121.14 | 36.70 |
| 1048576 | sequence.array | string | 4439700.00 | 982736.25 |
| 1048576 | sequence.text | string | 291.70 | 147.41 |
| 1048576 | sequence.edited.text | string | 603.86 | 243.76 |
| 1048576 | sequence.masked.text | string | 4600.96 | 465.47 |

Encoded snapshots use string Footage in both representations.

## Estimated retained memory and snapshot size

| UTF-16 code units | Representation | Estimated MiB | Snapshot MessagePack KiB | Snapshot gzip KiB | Gossip MessagePack KiB | Gossip gzip KiB |
| ---: | --- | ---: | ---: | ---: | ---: | ---: |
| 1024 | array | 0.01 | 1.02 | 0.05 | 2.02 | 0.05 |
| 1024 | string | 0.00 | 1.02 | 0.05 | 1.02 | 0.05 |
| 65536 | array | 0.50 | 64.02 | 0.12 | 128.02 | 0.18 |
| 65536 | string | 0.13 | 64.02 | 0.12 | 64.02 | 0.12 |
| 1048576 | array | 8.00 | 1024.02 | 1.05 | 2048.02 | 2.04 |
| 1048576 | string | 2.00 | 1024.02 | 1.05 | 1024.02 | 1.05 |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. Memory includes the identical text payload in both representations. Splitting and text assembly are included where required; peer preparation, encoding and explicit JS process garbage collection are outside API timings.
