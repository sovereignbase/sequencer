# Words benchmarks

2026-12-20T14:35:51.840Z · local run
Application validation: **disabled**. Attachments: **disabled**. batchFor: **disabled**.

3 runs, 6,000 edits. Median results.

| Workload | Mode | Sequence KiB | Sequence + gzip KiB | Mean Gossip B | Encode ops/s | Load ops/s | Receive batches/s |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| append | map | 90.38 | 35.04 | 58.38 | 2,942 | 185 | 23 |
| append | list | 11.78 | 4.90 | 37.98 | 2,866 | 1,032 | 43 |
| append | text | 5.92 | 3.64 | 36.98 | 20,230 | 44,996 | 35 |
| append | tuple | 29.18 | 5.37 | 38.30 | 2,980 | 320 | 37 |
| append | value | 62.31 | 23.01 | 55.61 | 7,549 | 222 | 20 |
| prepend | map | 62.31 | 23.01 | 58.61 | 4,958 | 199 | 20 |
| prepend | list | 11.78 | 4.91 | 37.99 | 2,681 | 480 | 37 |
| prepend | text | 5.92 | 3.65 | 36.99 | 24,270 | 1,167 | 45 |
| prepend | tuple | 11.78 | 4.91 | 37.31 | 1,529 | 328 | 35 |
| prepend | value | 62.31 | 23.01 | 55.61 | 4,182 | 179 | 18 |
| random | map | 59.55 | 33.54 | 52.96 | 2,580 | 272 | 19 |
| random | list | 40.51 | 27.78 | 45.54 | 2,600 | 243 | 21 |
| random | text | 38.95 | 27.42 | 44.77 | 16,136 | 484 | 27 |
| random | tuple | 46.84 | 27.46 | 45.29 | 4,831 | 326 | 22 |
| random | value | 44.73 | 18.31 | 49.61 | 5,326 | 275 | 25 |
| concurrent | map | 63.73 | 33.60 | 56.96 | 3,569 | 277 | 29 |
| concurrent | list | 36.83 | 21.28 | 44.97 | 2,603 | 225 | 19 |
| concurrent | text | 33.93 | 21.11 | 44.11 | 12,005 | 264 | 20 |
| concurrent | tuple | 44.50 | 22.90 | 40.98 | 3,078 | 277 | 23 |
| concurrent | value | 61.24 | 24.00 | 52.15 | 3,784 | 200 | 20 |

## API and transport latency

| Workload | Mode | Operation | Median ns | IQR ns |
| --- | --- | --- | ---: | ---: |
| append | map | sequence | 2056970.00 | 655370.24 |
| append | map | encode | 339876.27 | 21919.22 |
| append | map | decode | 156622.66 | 128733.66 |
| append | map | create | 5035840.00 | 863179.17 |
| append | map | load | 5398250.00 | 904850.00 |
| append | map | apply | 42343600.00 | 12866500.00 |
| append | map | receive | 42802300.00 | 7597000.00 |
| append | list | sequence | 1988.45 | 443.19 |
| append | list | encode | 348886.21 | 68068.69 |
| append | list | decode | 1180676.47 | 339879.46 |
| append | list | create | 23624.79 | 8973.07 |
| append | list | load | 969233.33 | 1013343.15 |
| append | list | apply | 20802500.00 | 8216425.00 |
| append | list | receive | 23171400.00 | 4408400.00 |
| append | text | sequence | 2084.04 | 339.36 |
| append | text | encode | 49430.62 | 5838.25 |
| append | text | decode | 6517.14 | 893.19 |
| append | text | create | 15241.81 | 3419.20 |
| append | text | load | 22224.44 | 2534.06 |
| append | text | apply | 14524650.00 | 5001500.00 |
| append | text | receive | 28251100.00 | 7984425.00 |
| append | tuple | sequence | 890756.52 | 256685.07 |
| append | tuple | encode | 335600.00 | 78989.79 |
| append | tuple | decode | 585138.89 | 109639.03 |
| append | tuple | create | 1114533.33 | 209723.64 |
| append | tuple | load | 3122985.71 | 1172766.07 |
| append | tuple | apply | 20957400.00 | 4505550.00 |
| append | tuple | receive | 27134100.00 | 2931350.00 |
| append | value | sequence | 1262606.25 | 103937.78 |
| append | value | encode | 132460.93 | 43064.34 |
| append | value | decode | 263298.68 | 52154.68 |
| append | value | create | 3680566.67 | 357464.29 |
| append | value | load | 4507040.00 | 449306.67 |
| append | value | apply | 36617900.00 | 6501200.00 |
| append | value | receive | 49480100.00 | 8253700.00 |
| prepend | map | sequence | 1165533.33 | 81439.58 |
| prepend | map | encode | 201714.00 | 47291.53 |
| prepend | map | decode | 126629.11 | 134766.04 |
| prepend | map | create | 3718716.67 | 653211.67 |
| prepend | map | load | 5036375.00 | 741825.00 |
| prepend | map | apply | 40131200.00 | 601150.00 |
| prepend | map | receive | 49699200.00 | 758050.00 |
| prepend | list | sequence | 825440.00 | 8642.00 |
| prepend | list | encode | 373061.11 | 108380.10 |
| prepend | list | decode | 716975.00 | 324123.68 |
| prepend | list | create | 870952.17 | 170370.56 |
| prepend | list | load | 2084650.00 | 109612.27 |
| prepend | list | apply | 21467500.00 | 2334450.00 |
| prepend | list | receive | 27396000.00 | 5328050.00 |
| prepend | text | sequence | 876291.30 | 307446.35 |
| prepend | text | encode | 41203.29 | 9154.48 |
| prepend | text | decode | 5130.94 | 1250.60 |
| prepend | text | create | 778734.62 | 99755.84 |
| prepend | text | load | 857120.83 | 74940.76 |
| prepend | text | apply | 24711700.00 | 2266850.00 |
| prepend | text | receive | 22131000.00 | 386050.00 |
| prepend | tuple | sequence | 1677683.33 | 1739200.00 |
| prepend | tuple | encode | 654029.03 | 130243.52 |
| prepend | tuple | decode | 1012805.00 | 113560.50 |
| prepend | tuple | create | 1176827.78 | 307250.43 |
| prepend | tuple | load | 3045300.00 | 999955.00 |
| prepend | tuple | apply | 21098500.00 | 7598250.00 |
| prepend | tuple | receive | 28195700.00 | 3142300.00 |
| prepend | value | sequence | 1255718.75 | 75463.33 |
| prepend | value | encode | 239100.00 | 58339.37 |
| prepend | value | decode | 152965.65 | 113267.97 |
| prepend | value | create | 3700400.00 | 446173.33 |
| prepend | value | load | 5593825.00 | 1414410.00 |
| prepend | value | apply | 41898800.00 | 6490050.00 |
| prepend | value | receive | 55874500.00 | 10799800.00 |
| random | map | sequence | 1758491.67 | 212869.17 |
| random | map | encode | 387586.54 | 188775.28 |
| random | map | decode | 103845.08 | 32777.00 |
| random | map | create | 3162871.43 | 388572.92 |
| random | map | load | 3677016.67 | 107908.33 |
| random | map | apply | 39567200.00 | 294350.00 |
| random | map | receive | 52357300.00 | 8110400.00 |
| random | list | sequence | 2004740.00 | 272528.21 |
| random | list | encode | 384646.15 | 84465.30 |
| random | list | decode | 325082.26 | 127023.91 |
| random | list | create | 2861214.29 | 240320.54 |
| random | list | load | 4109680.00 | 1627433.33 |
| random | list | apply | 48888500.00 | 11428450.00 |
| random | list | receive | 48616000.00 | 6523500.00 |
| random | text | sequence | 1114247.37 | 209297.37 |
| random | text | encode | 61973.99 | 20129.15 |
| random | text | decode | 5317.30 | 1421.47 |
| random | text | create | 1837263.64 | 305734.72 |
| random | text | load | 2066470.00 | 298972.16 |
| random | text | apply | 33916400.00 | 14772200.00 |
| random | text | receive | 37479600.00 | 5295000.00 |
| random | tuple | sequence | 747537.04 | 213247.37 |
| random | tuple | encode | 206989.69 | 8484.54 |
| random | tuple | decode | 153940.00 | 35853.22 |
| random | tuple | create | 2243955.56 | 196165.00 |
| random | tuple | load | 3071657.14 | 1485556.25 |
| random | tuple | apply | 28621500.00 | 2526050.00 |
| random | tuple | receive | 45002600.00 | 9573100.00 |
| random | value | sequence | 959100.00 | 30873.16 |
| random | value | encode | 187754.21 | 28785.42 |
| random | value | decode | 105553.68 | 173828.78 |
| random | value | create | 3450683.33 | 4180625.00 |
| random | value | load | 3637650.00 | 10845250.00 |
| random | value | apply | 33459300.00 | 15938650.00 |
| random | value | receive | 39231100.00 | 15055950.00 |
| concurrent | map | sequence | 1257656.25 | 220005.08 |
| concurrent | map | encode | 280154.17 | 22981.93 |
| concurrent | map | decode | 195205.83 | 55187.49 |
| concurrent | map | create | 3416616.67 | 4527453.57 |
| concurrent | map | load | 3603683.33 | 708375.00 |
| concurrent | map | apply | 26292300.00 | 5332250.00 |
| concurrent | map | receive | 34948200.00 | 12210650.00 |
| concurrent | list | sequence | 2411322.22 | 1075860.71 |
| concurrent | list | encode | 384194.34 | 283936.19 |
| concurrent | list | decode | 889539.13 | 348877.42 |
| concurrent | list | create | 3008428.57 | 872510.00 |
| concurrent | list | load | 4437740.00 | 880000.00 |
| concurrent | list | apply | 40252300.00 | 25023950.00 |
| concurrent | list | receive | 51772100.00 | 27169200.00 |
| concurrent | text | sequence | 1176688.24 | 243187.88 |
| concurrent | text | encode | 83299.17 | 15947.83 |
| concurrent | text | decode | 6282.60 | 1322.73 |
| concurrent | text | create | 4072483.33 | 1719510.00 |
| concurrent | text | load | 3794666.67 | 867073.75 |
| concurrent | text | apply | 33417400.00 | 7601500.00 |
| concurrent | text | receive | 49629700.00 | 28012150.00 |
| concurrent | tuple | sequence | 1444685.71 | 2777046.25 |
| concurrent | tuple | encode | 324879.03 | 547081.50 |
| concurrent | tuple | decode | 742148.15 | 410254.76 |
| concurrent | tuple | create | 2059220.00 | 603861.61 |
| concurrent | tuple | load | 3608433.33 | 1310368.06 |
| concurrent | tuple | apply | 36270100.00 | 28858700.00 |
| concurrent | tuple | receive | 43563900.00 | 9689700.00 |
| concurrent | value | sequence | 1917881.82 | 511744.71 |
| concurrent | value | encode | 264305.19 | 77194.96 |
| concurrent | value | decode | 244515.85 | 109076.90 |
| concurrent | value | create | 4982040.00 | 1229112.50 |
| concurrent | value | load | 4994520.00 | 557360.00 |
| concurrent | value | apply | 36613600.00 | 3510850.00 |
| concurrent | value | receive | 49715300.00 | 10702750.00 |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. Random and concurrent workloads mix insertion, removal and replacement. Concurrent authors edit independent views. Sizes use MessagePack; updates are encoded individually. Load includes decoding and construction. Receive includes decoding and applying one complete edit batch. Preparation, checks, destruction and explicit JS process garbage collection are outside timings.
