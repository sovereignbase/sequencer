# Large string benchmarks

2026-12-30T02:39:33.140Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/52663574474)

3 runs; times are median ns/call. IQR is Q3 minus Q1.

| UTF-16 code units | Operation | Representation | Median ns | IQR ns |
| ---: | --- | --- | ---: | ---: |
| 1024 | insert | array | 1475.61 | 193.02 |
| 1024 | insert.append | array | 14088.74 | 2663.30 |
| 1024 | replace | array | 2413.62 | 203.36 |
| 1024 | remove | array | 1069.85 | 60.39 |
| 1024 | remove.middle | array | 1549.07 | 102.75 |
| 1024 | replace.middle | array | 1838.90 | 101.49 |
| 1024 | apply | array | 1182.61 | 153.98 |
| 1024 | apply.array | array | 613.56 | 26.85 |
| 1024 | concurrent.apply | array | 43753.89 | 351.51 |
| 1024 | merge | array | 2140.61 | 324.35 |
| 1024 | create | array | 1944.97 | 239.68 |
| 1024 | value.random | array | 49.10 | 6.56 |
| 1024 | values.range | array | 94.20 | 9.25 |
| 1024 | values.array | array | 789.18 | 117.62 |
| 1024 | values.text | array | 10134.19 | 126.82 |
| 1024 | sequence.array | array | 1023.38 | 131.46 |
| 1024 | sequence.text | array | 6156.20 | 377.31 |
| 1024 | sequence.edited.text | array | 6458.96 | 160.88 |
| 1024 | sequence.masked.text | array | 8003.31 | 79.46 |
| 1024 | insert | string | 526.80 | 17.34 |
| 1024 | insert.append | string | 3507.16 | 309.11 |
| 1024 | replace | string | 1584.15 | 98.30 |
| 1024 | remove | string | 876.87 | 137.44 |
| 1024 | remove.middle | string | 852.83 | 20.30 |
| 1024 | replace.middle | string | 1220.38 | 88.10 |
| 1024 | apply | string | 1081.90 | 92.93 |
| 1024 | apply.array | string | 1523.04 | 78.71 |
| 1024 | concurrent.apply | string | 3306.54 | 54.81 |
| 1024 | merge | string | 1335.28 | 173.11 |
| 1024 | create | string | 939.91 | 43.33 |
| 1024 | value.random | string | 42.91 | 0.51 |
| 1024 | values.range | string | 124.79 | 14.28 |
| 1024 | values.array | string | 1242.47 | 45.47 |
| 1024 | values.text | string | 63.41 | 27.37 |
| 1024 | sequence.array | string | 1348.24 | 105.36 |
| 1024 | sequence.text | string | 214.74 | 27.15 |
| 1024 | sequence.edited.text | string | 475.84 | 84.19 |
| 1024 | sequence.masked.text | string | 2912.54 | 164.06 |
| 65536 | insert | array | 280801.09 | 20461.24 |
| 65536 | insert.append | array | 1145597.23 | 20020.10 |
| 65536 | replace | array | 363290.13 | 15958.72 |
| 65536 | remove | array | 3054.83 | 17.56 |
| 65536 | remove.middle | array | 321722.92 | 85211.08 |
| 65536 | replace.middle | array | 309042.33 | 16819.23 |
| 65536 | apply | array | 1056.93 | 85.02 |
| 65536 | apply.array | array | 582.46 | 16.54 |
| 65536 | concurrent.apply | array | 3955616.29 | 1025153.78 |
| 65536 | merge | array | 278083.16 | 22983.87 |
| 65536 | create | array | 275603.13 | 21214.41 |
| 65536 | value.random | array | 37.70 | 7.71 |
| 65536 | values.range | array | 129.42 | 35.66 |
| 65536 | values.array | array | 233943.83 | 22329.69 |
| 65536 | values.text | array | 751785.74 | 10035.29 |
| 65536 | sequence.array | array | 238512.82 | 35969.31 |
| 65536 | sequence.text | array | 422672.69 | 81622.87 |
| 65536 | sequence.edited.text | array | 422294.47 | 63887.22 |
| 65536 | sequence.masked.text | array | 431890.85 | 121057.36 |
| 65536 | insert | string | 552.30 | 23.51 |
| 65536 | insert.append | string | 10486.35 | 2943.98 |
| 65536 | replace | string | 1560.23 | 70.47 |
| 65536 | remove | string | 1047.34 | 78.21 |
| 65536 | remove.middle | string | 851.27 | 38.20 |
| 65536 | replace.middle | string | 1186.92 | 25.76 |
| 65536 | apply | string | 1038.15 | 48.59 |
| 65536 | apply.array | string | 279686.29 | 2242.12 |
| 65536 | concurrent.apply | string | 133845.92 | 5892.15 |
| 65536 | merge | string | 1242.90 | 149.50 |
| 65536 | create | string | 971.81 | 126.47 |
| 65536 | value.random | string | 41.41 | 1.14 |
| 65536 | values.range | string | 153.67 | 17.88 |
| 65536 | values.array | string | 273509.05 | 3684.69 |
| 65536 | values.text | string | 52.07 | 7.84 |
| 65536 | sequence.array | string | 272487.30 | 1397.79 |
| 65536 | sequence.text | string | 182.35 | 13.89 |
| 65536 | sequence.edited.text | string | 400.12 | 23.12 |
| 65536 | sequence.masked.text | string | 3009.37 | 114.37 |
| 1048576 | insert | array | 4128136.71 | 19100.29 |
| 1048576 | insert.append | array | 25743918.50 | 125989.25 |
| 1048576 | replace | array | 5125381.60 | 13809.00 |
| 1048576 | remove | array | 9824.56 | 765.59 |
| 1048576 | remove.middle | array | 4746003.83 | 95908.08 |
| 1048576 | replace.middle | array | 4111531.71 | 108600.54 |
| 1048576 | apply | array | 1198.67 | 138.24 |
| 1048576 | apply.array | array | 590.69 | 14.08 |
| 1048576 | concurrent.apply | array | 58095947.00 | 1693750.00 |
| 1048576 | merge | array | 4138630.71 | 62377.73 |
| 1048576 | create | array | 4116700.71 | 4951.21 |
| 1048576 | value.random | array | 37.32 | 10.18 |
| 1048576 | values.range | array | 77.35 | 7.65 |
| 1048576 | values.array | array | 4495986.43 | 107822.07 |
| 1048576 | values.text | array | 12257914.67 | 1566527.75 |
| 1048576 | sequence.array | array | 4372364.71 | 120685.79 |
| 1048576 | sequence.text | array | 14898052.50 | 258213.00 |
| 1048576 | sequence.edited.text | array | 38384609.00 | 9321818.25 |
| 1048576 | sequence.masked.text | array | 15036671.50 | 981642.00 |
| 1048576 | insert | string | 533.61 | 58.46 |
| 1048576 | insert.append | string | 467189.35 | 15712.95 |
| 1048576 | replace | string | 1617.86 | 97.27 |
| 1048576 | remove | string | 924.83 | 126.17 |
| 1048576 | remove.middle | string | 837.88 | 8.15 |
| 1048576 | replace.middle | string | 1201.03 | 56.26 |
| 1048576 | apply | string | 1166.45 | 74.11 |
| 1048576 | apply.array | string | 4181733.00 | 20218.64 |
| 1048576 | concurrent.apply | string | 1802574.00 | 36988.98 |
| 1048576 | merge | string | 1167.26 | 31.56 |
| 1048576 | create | string | 976.20 | 46.29 |
| 1048576 | value.random | string | 52.83 | 5.53 |
| 1048576 | values.range | string | 117.45 | 10.14 |
| 1048576 | values.array | string | 4097468.29 | 24655.07 |
| 1048576 | values.text | string | 64.89 | 18.87 |
| 1048576 | sequence.array | string | 4104178.00 | 28116.93 |
| 1048576 | sequence.text | string | 166.01 | 15.80 |
| 1048576 | sequence.edited.text | string | 393.91 | 30.54 |
| 1048576 | sequence.masked.text | string | 2856.20 | 54.90 |

Encoded snapshots use string Footage in both representations.

## Estimated retained memory and snapshot size

| UTF-16 code units | Representation | Estimated MiB | Snapshot MessagePack KiB | Snapshot gzip KiB | Gossip MessagePack KiB | Gossip gzip KiB |
| ---: | --- | ---: | ---: | ---: | ---: | ---: |
| 1024 | array | 0.0082 | 1.02 | 0.05 | 2.02 | 0.05 |
| 1024 | string | 0.0023 | 1.02 | 0.05 | 1.02 | 0.05 |
| 65536 | array | 0.5004 | 64.02 | 0.12 | 128.02 | 0.18 |
| 65536 | string | 0.1254 | 64.02 | 0.12 | 64.02 | 0.12 |
| 1048576 | array | 8.0004 | 1024.02 | 1.05 | 2048.02 | 2.05 |
| 1048576 | string | 2.0004 | 1024.02 | 1.05 | 1024.02 | 1.05 |

Measured on Node 24.24.0, V8 13.6.233.17-node.66, linux x64, AMD EPYC 7763 64-Core Processor. Splitting and text assembly are included where required; peer preparation, encoding and explicit JS process garbage collection are outside API timings.
