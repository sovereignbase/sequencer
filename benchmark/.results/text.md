# Large string benchmarks

2026-11-29T19:36:46.718Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/46301380551)

3 runs; times are median ns/call. IQR is Q3 minus Q1.

| UTF-16 code units | Operation | Representation | Median ns | IQR ns |
| ---: | --- | --- | ---: | ---: |
| 1024 | insert | array | 857.39 | 63.23 |
| 1024 | insert.append | array | 10111.39 | 2659.08 |
| 1024 | replace | array | 1474.25 | 139.90 |
| 1024 | remove | array | 591.14 | 52.25 |
| 1024 | remove.middle | array | 976.34 | 108.48 |
| 1024 | replace.middle | array | 1209.15 | 199.01 |
| 1024 | apply | array | 585.39 | 50.73 |
| 1024 | apply.array | array | 371.83 | 13.32 |
| 1024 | concurrent.apply | array | 21303.24 | 943.06 |
| 1024 | merge | array | 1502.19 | 140.62 |
| 1024 | create | array | 1546.33 | 137.11 |
| 1024 | value.random | array | 29.63 | 6.52 |
| 1024 | values.range | array | 58.49 | 3.62 |
| 1024 | values.array | array | 313.09 | 53.75 |
| 1024 | values.text | array | 4490.90 | 224.08 |
| 1024 | sequence.array | array | 484.29 | 71.68 |
| 1024 | sequence.text | array | 3749.68 | 292.11 |
| 1024 | sequence.edited.text | array | 3538.40 | 20.35 |
| 1024 | sequence.masked.text | array | 4750.89 | 524.03 |
| 1024 | insert | string | 252.49 | 31.17 |
| 1024 | insert.append | string | 1817.30 | 234.18 |
| 1024 | replace | string | 875.32 | 73.51 |
| 1024 | remove | string | 560.32 | 17.39 |
| 1024 | remove.middle | string | 615.27 | 82.77 |
| 1024 | replace.middle | string | 808.28 | 54.89 |
| 1024 | apply | string | 582.63 | 15.18 |
| 1024 | apply.array | string | 1022.76 | 57.25 |
| 1024 | concurrent.apply | string | 1798.65 | 48.57 |
| 1024 | merge | string | 840.22 | 56.96 |
| 1024 | create | string | 730.61 | 71.67 |
| 1024 | value.random | string | 36.11 | 4.47 |
| 1024 | values.range | string | 70.62 | 15.87 |
| 1024 | values.array | string | 597.58 | 47.42 |
| 1024 | values.text | string | 33.53 | 4.37 |
| 1024 | sequence.array | string | 723.13 | 51.70 |
| 1024 | sequence.text | string | 78.78 | 6.57 |
| 1024 | sequence.edited.text | string | 163.25 | 6.93 |
| 1024 | sequence.masked.text | string | 1592.98 | 34.38 |
| 65536 | insert | array | 222995.55 | 7984.03 |
| 65536 | insert.append | array | 749712.29 | 15205.76 |
| 65536 | replace | array | 228728.27 | 4248.14 |
| 65536 | remove | array | 819.66 | 42.26 |
| 65536 | remove.middle | array | 211139.83 | 5760.18 |
| 65536 | replace.middle | array | 211961.28 | 3823.67 |
| 65536 | apply | array | 550.49 | 26.64 |
| 65536 | apply.array | array | 346.32 | 36.61 |
| 65536 | concurrent.apply | array | 1896256.21 | 37485.90 |
| 65536 | merge | array | 227970.43 | 6702.55 |
| 65536 | create | array | 221716.60 | 7050.91 |
| 65536 | value.random | array | 29.58 | 5.87 |
| 65536 | values.range | array | 61.89 | 30.93 |
| 65536 | values.array | array | 209049.02 | 829.96 |
| 65536 | values.text | array | 404563.89 | 4651.22 |
| 65536 | sequence.array | array | 209397.72 | 3600.13 |
| 65536 | sequence.text | array | 231940.31 | 80785.13 |
| 65536 | sequence.edited.text | array | 217195.34 | 73674.48 |
| 65536 | sequence.masked.text | array | 217982.55 | 14398.76 |
| 65536 | insert | string | 225.04 | 18.62 |
| 65536 | insert.append | string | 5785.78 | 136.32 |
| 65536 | replace | string | 768.98 | 31.25 |
| 65536 | remove | string | 549.74 | 24.40 |
| 65536 | remove.middle | string | 584.40 | 11.52 |
| 65536 | replace.middle | string | 790.25 | 18.08 |
| 65536 | apply | string | 509.18 | 60.82 |
| 65536 | apply.array | string | 225469.13 | 2829.92 |
| 65536 | concurrent.apply | string | 114096.16 | 1039.89 |
| 65536 | merge | string | 846.49 | 60.78 |
| 65536 | create | string | 844.80 | 40.15 |
| 65536 | value.random | string | 35.87 | 2.07 |
| 65536 | values.range | string | 68.24 | 0.39 |
| 65536 | values.array | string | 221066.91 | 38517.24 |
| 65536 | values.text | string | 32.00 | 3.39 |
| 65536 | sequence.array | string | 217699.74 | 7662.01 |
| 65536 | sequence.text | string | 80.49 | 6.10 |
| 65536 | sequence.edited.text | string | 177.78 | 14.56 |
| 65536 | sequence.masked.text | string | 1649.79 | 79.05 |
| 1048576 | insert | array | 3378500.62 | 20384.00 |
| 1048576 | insert.append | array | 18019235.50 | 3253392.00 |
| 1048576 | replace | array | 3277229.25 | 13714.25 |
| 1048576 | remove | array | 2295.49 | 39.02 |
| 1048576 | remove.middle | array | 3193844.88 | 14424.03 |
| 1048576 | replace.middle | array | 3336400.33 | 106769.83 |
| 1048576 | apply | array | 555.85 | 21.34 |
| 1048576 | apply.array | array | 381.50 | 9.55 |
| 1048576 | concurrent.apply | array | 32038263.00 | 110517.50 |
| 1048576 | merge | array | 3325400.62 | 49777.69 |
| 1048576 | create | array | 3253421.38 | 39578.25 |
| 1048576 | value.random | array | 33.54 | 3.62 |
| 1048576 | values.range | array | 57.57 | 8.52 |
| 1048576 | values.array | array | 2961506.33 | 29624.61 |
| 1048576 | values.text | array | 6583409.25 | 66055.62 |
| 1048576 | sequence.array | array | 2963532.78 | 19038.56 |
| 1048576 | sequence.text | array | 21379816.00 | 3742691.58 |
| 1048576 | sequence.edited.text | array | 22709059.50 | 2659573.00 |
| 1048576 | sequence.masked.text | array | 20253696.50 | 1798754.00 |
| 1048576 | insert | string | 283.42 | 27.81 |
| 1048576 | insert.append | string | 428046.37 | 53010.09 |
| 1048576 | replace | string | 938.06 | 11.80 |
| 1048576 | remove | string | 661.34 | 40.08 |
| 1048576 | remove.middle | string | 648.90 | 9.25 |
| 1048576 | replace.middle | string | 821.64 | 67.31 |
| 1048576 | apply | string | 576.41 | 38.26 |
| 1048576 | apply.array | string | 3388378.50 | 51247.50 |
| 1048576 | concurrent.apply | string | 1584739.19 | 28704.91 |
| 1048576 | merge | string | 778.50 | 74.87 |
| 1048576 | create | string | 750.51 | 11.14 |
| 1048576 | value.random | string | 34.73 | 5.16 |
| 1048576 | values.range | string | 67.47 | 3.46 |
| 1048576 | values.array | string | 3286454.25 | 35410.06 |
| 1048576 | values.text | string | 37.33 | 5.60 |
| 1048576 | sequence.array | string | 3345479.50 | 601496.19 |
| 1048576 | sequence.text | string | 83.55 | 8.06 |
| 1048576 | sequence.edited.text | string | 151.74 | 8.69 |
| 1048576 | sequence.masked.text | string | 1536.70 | 63.60 |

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

Measured on Node 24.22.3, V8 13.6.233.17-node.63, linux x64, AMD EPYC 9V45 96-Core Processor. Splitting and text assembly are included where required; peer preparation, encoding and explicit JS process garbage collection are outside API timings.
