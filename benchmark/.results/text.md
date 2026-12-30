# Large string benchmarks

2026-12-30T02:00:14.024Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/52658166918)

3 runs; times are median ns/call. IQR is Q3 minus Q1.

| UTF-16 code units | Operation | Representation | Median ns | IQR ns |
| ---: | --- | --- | ---: | ---: |
| 1024 | insert | array | 1431.77 | 265.33 |
| 1024 | insert.append | array | 13756.69 | 1948.86 |
| 1024 | replace | array | 2320.29 | 136.07 |
| 1024 | remove | array | 865.17 | 31.27 |
| 1024 | remove.middle | array | 1421.77 | 71.30 |
| 1024 | replace.middle | array | 1701.33 | 73.79 |
| 1024 | apply | array | 920.98 | 98.06 |
| 1024 | apply.array | array | 602.03 | 14.50 |
| 1024 | concurrent.apply | array | 42417.12 | 1170.37 |
| 1024 | merge | array | 2024.14 | 215.69 |
| 1024 | create | array | 2041.98 | 364.86 |
| 1024 | value.random | array | 40.74 | 5.42 |
| 1024 | values.range | array | 86.23 | 7.92 |
| 1024 | values.array | array | 758.42 | 99.11 |
| 1024 | values.text | array | 9489.59 | 172.21 |
| 1024 | sequence.array | array | 996.66 | 43.35 |
| 1024 | sequence.text | array | 6132.37 | 319.62 |
| 1024 | sequence.edited.text | array | 6414.92 | 321.80 |
| 1024 | sequence.masked.text | array | 7676.94 | 500.95 |
| 1024 | insert | string | 461.96 | 50.46 |
| 1024 | insert.append | string | 3375.85 | 291.27 |
| 1024 | replace | string | 1437.31 | 82.08 |
| 1024 | remove | string | 922.06 | 117.21 |
| 1024 | remove.middle | string | 857.67 | 51.02 |
| 1024 | replace.middle | string | 1183.45 | 203.68 |
| 1024 | apply | string | 902.86 | 166.69 |
| 1024 | apply.array | string | 1507.94 | 47.12 |
| 1024 | concurrent.apply | string | 3259.38 | 113.48 |
| 1024 | merge | string | 1208.59 | 89.41 |
| 1024 | create | string | 933.61 | 51.53 |
| 1024 | value.random | string | 36.73 | 11.49 |
| 1024 | values.range | string | 111.53 | 14.90 |
| 1024 | values.array | string | 999.13 | 126.63 |
| 1024 | values.text | string | 71.04 | 22.81 |
| 1024 | sequence.array | string | 1347.96 | 191.01 |
| 1024 | sequence.text | string | 204.30 | 27.99 |
| 1024 | sequence.edited.text | string | 418.98 | 87.25 |
| 1024 | sequence.masked.text | string | 2741.10 | 59.67 |
| 65536 | insert | array | 281196.60 | 20893.18 |
| 65536 | insert.append | array | 1160958.32 | 35184.59 |
| 65536 | replace | array | 365363.83 | 17450.09 |
| 65536 | remove | array | 2716.76 | 119.62 |
| 65536 | remove.middle | array | 318736.00 | 15729.00 |
| 65536 | replace.middle | array | 314783.14 | 7778.57 |
| 65536 | apply | array | 1024.33 | 43.57 |
| 65536 | apply.array | array | 574.15 | 2.71 |
| 65536 | concurrent.apply | array | 3359174.87 | 68834.94 |
| 65536 | merge | array | 274116.03 | 27428.64 |
| 65536 | create | array | 271797.66 | 23144.25 |
| 65536 | value.random | array | 44.68 | 4.54 |
| 65536 | values.range | array | 115.33 | 37.59 |
| 65536 | values.array | array | 232607.23 | 16658.28 |
| 65536 | values.text | array | 757809.85 | 121521.84 |
| 65536 | sequence.array | array | 233106.76 | 34971.59 |
| 65536 | sequence.text | array | 428960.66 | 134433.54 |
| 65536 | sequence.edited.text | array | 427177.15 | 66605.85 |
| 65536 | sequence.masked.text | array | 430697.03 | 198244.90 |
| 65536 | insert | string | 503.83 | 82.36 |
| 65536 | insert.append | string | 10631.90 | 3319.82 |
| 65536 | replace | string | 1553.13 | 38.38 |
| 65536 | remove | string | 902.21 | 78.34 |
| 65536 | remove.middle | string | 883.67 | 27.65 |
| 65536 | replace.middle | string | 1165.38 | 33.56 |
| 65536 | apply | string | 996.13 | 178.74 |
| 65536 | apply.array | string | 274188.36 | 3491.04 |
| 65536 | concurrent.apply | string | 129384.20 | 6041.79 |
| 65536 | merge | string | 1203.50 | 95.29 |
| 65536 | create | string | 1020.20 | 73.98 |
| 65536 | value.random | string | 42.33 | 7.55 |
| 65536 | values.range | string | 134.32 | 22.60 |
| 65536 | values.array | string | 268702.53 | 5021.87 |
| 65536 | values.text | string | 50.40 | 8.34 |
| 65536 | sequence.array | string | 272183.96 | 1716.76 |
| 65536 | sequence.text | string | 186.37 | 17.95 |
| 65536 | sequence.edited.text | string | 335.61 | 11.81 |
| 65536 | sequence.masked.text | string | 2701.58 | 50.85 |
| 1048576 | insert | array | 4085619.57 | 34618.57 |
| 1048576 | insert.append | array | 25894722.00 | 390453.00 |
| 1048576 | replace | array | 4824108.00 | 162387.53 |
| 1048576 | remove | array | 7843.94 | 701.93 |
| 1048576 | remove.middle | array | 4706149.83 | 141417.58 |
| 1048576 | replace.middle | array | 4098446.14 | 86399.64 |
| 1048576 | apply | array | 1187.28 | 68.54 |
| 1048576 | apply.array | array | 591.13 | 10.59 |
| 1048576 | concurrent.apply | array | 58908591.00 | 2063141.00 |
| 1048576 | merge | array | 4102983.43 | 95969.74 |
| 1048576 | create | array | 4079989.14 | 60035.07 |
| 1048576 | value.random | array | 41.92 | 5.53 |
| 1048576 | values.range | array | 92.45 | 10.57 |
| 1048576 | values.array | array | 4242194.43 | 81854.86 |
| 1048576 | values.text | array | 12151141.67 | 7119263.33 |
| 1048576 | sequence.array | array | 4361469.43 | 38924.29 |
| 1048576 | sequence.text | array | 14631873.00 | 251184.50 |
| 1048576 | sequence.edited.text | array | 34211031.50 | 4945409.75 |
| 1048576 | sequence.masked.text | array | 14535398.50 | 3066.75 |
| 1048576 | insert | string | 376.96 | 63.63 |
| 1048576 | insert.append | string | 460434.65 | 5615.18 |
| 1048576 | replace | string | 1441.39 | 45.81 |
| 1048576 | remove | string | 875.67 | 18.24 |
| 1048576 | remove.middle | string | 802.42 | 56.23 |
| 1048576 | replace.middle | string | 1174.23 | 78.61 |
| 1048576 | apply | string | 1009.63 | 95.92 |
| 1048576 | apply.array | string | 4122739.29 | 49046.08 |
| 1048576 | concurrent.apply | string | 1784980.07 | 27454.95 |
| 1048576 | merge | string | 1145.14 | 13.36 |
| 1048576 | create | string | 969.34 | 86.74 |
| 1048576 | value.random | string | 40.74 | 5.39 |
| 1048576 | values.range | string | 128.12 | 20.75 |
| 1048576 | values.array | string | 4054571.57 | 32336.29 |
| 1048576 | values.text | string | 52.60 | 6.16 |
| 1048576 | sequence.array | string | 4033290.29 | 48588.64 |
| 1048576 | sequence.text | string | 135.34 | 10.96 |
| 1048576 | sequence.edited.text | string | 405.90 | 43.82 |
| 1048576 | sequence.masked.text | string | 2725.18 | 168.16 |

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
