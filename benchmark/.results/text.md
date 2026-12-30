# Large string benchmarks

2026-12-30T02:52:14.725Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/52665409490)

3 runs; times are median ns/call. IQR is Q3 minus Q1.

| UTF-16 code units | Operation | Representation | Median ns | IQR ns |
| ---: | --- | --- | ---: | ---: |
| 1024 | insert | array | 1416.91 | 99.81 |
| 1024 | insert.append | array | 12923.28 | 2493.61 |
| 1024 | replace | array | 2191.42 | 62.79 |
| 1024 | remove | array | 702.66 | 32.52 |
| 1024 | remove.middle | array | 1447.98 | 32.72 |
| 1024 | replace.middle | array | 1714.98 | 84.24 |
| 1024 | apply | array | 688.76 | 37.62 |
| 1024 | apply.array | array | 522.89 | 51.88 |
| 1024 | concurrent.apply | array | 33328.93 | 6129.06 |
| 1024 | merge | array | 2097.23 | 159.94 |
| 1024 | create | array | 1954.46 | 132.71 |
| 1024 | value.random | array | 32.77 | 3.05 |
| 1024 | values.range | array | 72.79 | 4.93 |
| 1024 | values.array | array | 872.59 | 272.93 |
| 1024 | values.text | array | 7108.92 | 58.03 |
| 1024 | sequence.array | array | 1068.99 | 174.43 |
| 1024 | sequence.text | array | 5543.64 | 372.03 |
| 1024 | sequence.edited.text | array | 5480.64 | 45.80 |
| 1024 | sequence.masked.text | array | 6440.58 | 432.96 |
| 1024 | insert | string | 383.51 | 30.02 |
| 1024 | insert.append | string | 2354.09 | 102.68 |
| 1024 | replace | string | 1206.05 | 42.88 |
| 1024 | remove | string | 637.15 | 68.66 |
| 1024 | remove.middle | string | 700.39 | 5.47 |
| 1024 | replace.middle | string | 983.39 | 45.83 |
| 1024 | apply | string | 693.93 | 66.63 |
| 1024 | apply.array | string | 1571.58 | 98.22 |
| 1024 | concurrent.apply | string | 2592.33 | 61.07 |
| 1024 | merge | string | 925.17 | 127.46 |
| 1024 | create | string | 906.06 | 71.55 |
| 1024 | value.random | string | 37.91 | 5.71 |
| 1024 | values.range | string | 89.38 | 1.26 |
| 1024 | values.array | string | 936.98 | 28.70 |
| 1024 | values.text | string | 51.28 | 5.73 |
| 1024 | sequence.array | string | 1158.62 | 144.09 |
| 1024 | sequence.text | string | 113.18 | 5.30 |
| 1024 | sequence.edited.text | string | 219.25 | 10.82 |
| 1024 | sequence.masked.text | string | 2222.80 | 44.48 |
| 65536 | insert | array | 237411.27 | 20699.43 |
| 65536 | insert.append | array | 1054723.29 | 10509.66 |
| 65536 | replace | array | 303074.49 | 7968.18 |
| 65536 | remove | array | 2204.06 | 106.75 |
| 65536 | remove.middle | array | 288209.82 | 17754.82 |
| 65536 | replace.middle | array | 281300.27 | 69024.23 |
| 65536 | apply | array | 818.51 | 66.84 |
| 65536 | apply.array | array | 577.96 | 30.88 |
| 65536 | concurrent.apply | array | 2710893.20 | 150444.68 |
| 65536 | merge | array | 234335.24 | 18641.78 |
| 65536 | create | array | 226252.19 | 19087.89 |
| 65536 | value.random | array | 31.40 | 3.82 |
| 65536 | values.range | array | 70.30 | 41.76 |
| 65536 | values.array | array | 218448.09 | 10697.24 |
| 65536 | values.text | array | 583889.40 | 1285.16 |
| 65536 | sequence.array | array | 219871.50 | 9860.69 |
| 65536 | sequence.text | array | 312907.39 | 68937.78 |
| 65536 | sequence.edited.text | array | 313633.19 | 151276.23 |
| 65536 | sequence.masked.text | array | 358474.21 | 61148.36 |
| 65536 | insert | string | 337.93 | 62.55 |
| 65536 | insert.append | string | 9883.61 | 130.65 |
| 65536 | replace | string | 1092.75 | 94.11 |
| 65536 | remove | string | 746.26 | 77.95 |
| 65536 | remove.middle | string | 686.45 | 54.17 |
| 65536 | replace.middle | string | 941.02 | 208.83 |
| 65536 | apply | string | 721.09 | 137.65 |
| 65536 | apply.array | string | 246500.33 | 12988.52 |
| 65536 | concurrent.apply | string | 107382.98 | 3732.13 |
| 65536 | merge | string | 936.27 | 50.17 |
| 65536 | create | string | 758.98 | 74.78 |
| 65536 | value.random | string | 41.51 | 6.43 |
| 65536 | values.range | string | 101.28 | 14.51 |
| 65536 | values.array | string | 230519.19 | 2216.82 |
| 65536 | values.text | string | 42.78 | 3.94 |
| 65536 | sequence.array | string | 231594.20 | 1215.29 |
| 65536 | sequence.text | string | 128.41 | 9.20 |
| 65536 | sequence.edited.text | string | 225.14 | 29.66 |
| 65536 | sequence.masked.text | string | 2194.67 | 36.44 |
| 1048576 | insert | array | 4011921.75 | 46713.88 |
| 1048576 | insert.append | array | 22929109.00 | 195856.00 |
| 1048576 | replace | array | 4251701.33 | 69140.17 |
| 1048576 | remove | array | 10035.19 | 229.17 |
| 1048576 | remove.middle | array | 4223985.50 | 51518.25 |
| 1048576 | replace.middle | array | 3738770.00 | 58685.86 |
| 1048576 | apply | array | 886.23 | 101.45 |
| 1048576 | apply.array | array | 459.53 | 6.13 |
| 1048576 | concurrent.apply | array | 46678463.00 | 1202966.00 |
| 1048576 | merge | array | 4038758.00 | 15544.12 |
| 1048576 | create | array | 4033376.87 | 68485.31 |
| 1048576 | value.random | array | 28.14 | 8.40 |
| 1048576 | values.range | array | 62.46 | 0.60 |
| 1048576 | values.array | array | 4007257.29 | 77445.93 |
| 1048576 | values.text | array | 9480664.67 | 72280.17 |
| 1048576 | sequence.array | array | 4000918.43 | 68635.57 |
| 1048576 | sequence.text | array | 11041113.00 | 21732.50 |
| 1048576 | sequence.edited.text | array | 25561614.00 | 3697665.50 |
| 1048576 | sequence.masked.text | array | 10925296.00 | 196199.33 |
| 1048576 | insert | string | 399.41 | 4.36 |
| 1048576 | insert.append | string | 432274.47 | 76139.34 |
| 1048576 | replace | string | 1003.78 | 19.86 |
| 1048576 | remove | string | 692.85 | 29.95 |
| 1048576 | remove.middle | string | 685.58 | 3.59 |
| 1048576 | replace.middle | string | 922.78 | 16.31 |
| 1048576 | apply | string | 753.34 | 60.44 |
| 1048576 | apply.array | string | 3867735.75 | 205692.75 |
| 1048576 | concurrent.apply | string | 1733716.81 | 57151.97 |
| 1048576 | merge | string | 970.11 | 62.77 |
| 1048576 | create | string | 774.97 | 44.31 |
| 1048576 | value.random | string | 32.77 | 6.01 |
| 1048576 | values.range | string | 89.69 | 10.68 |
| 1048576 | values.array | string | 3928137.63 | 209131.22 |
| 1048576 | values.text | string | 44.84 | 11.74 |
| 1048576 | sequence.array | string | 4005880.12 | 70773.56 |
| 1048576 | sequence.text | string | 116.16 | 5.70 |
| 1048576 | sequence.edited.text | string | 237.48 | 10.71 |
| 1048576 | sequence.masked.text | string | 2222.36 | 56.40 |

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

Measured on Node 24.24.0, V8 13.6.233.17-node.66, linux x64, AMD EPYC 9V74 80-Core Processor. Splitting and text assembly are included where required; peer preparation, encoding and explicit JS process garbage collection are outside API timings.
