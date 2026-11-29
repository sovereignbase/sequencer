# Large string benchmarks

2026-11-29T19:22:31.538Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/46299978117)

3 runs; times are median ns/call. IQR is Q3 minus Q1.

| UTF-16 code units | Operation | Representation | Median ns | IQR ns |
| ---: | --- | --- | ---: | ---: |
| 1024 | insert | array | 1402.03 | 64.33 |
| 1024 | insert.append | array | 13621.17 | 3219.18 |
| 1024 | replace | array | 2320.98 | 103.32 |
| 1024 | remove | array | 764.26 | 46.84 |
| 1024 | remove.middle | array | 1434.98 | 142.74 |
| 1024 | replace.middle | array | 1743.36 | 163.70 |
| 1024 | apply | array | 688.67 | 86.81 |
| 1024 | apply.array | array | 432.19 | 25.26 |
| 1024 | concurrent.apply | array | 32157.57 | 342.16 |
| 1024 | merge | array | 1972.65 | 78.96 |
| 1024 | create | array | 2063.68 | 333.64 |
| 1024 | value.random | array | 42.21 | 6.65 |
| 1024 | values.range | array | 82.29 | 16.09 |
| 1024 | values.array | array | 766.30 | 222.80 |
| 1024 | values.text | array | 6905.16 | 292.26 |
| 1024 | sequence.array | array | 1110.92 | 130.94 |
| 1024 | sequence.text | array | 5366.50 | 182.49 |
| 1024 | sequence.edited.text | array | 5279.21 | 60.11 |
| 1024 | sequence.masked.text | array | 6248.81 | 380.64 |
| 1024 | insert | string | 376.19 | 25.70 |
| 1024 | insert.append | string | 2347.24 | 246.35 |
| 1024 | replace | string | 1272.77 | 55.09 |
| 1024 | remove | string | 701.86 | 41.37 |
| 1024 | remove.middle | string | 775.71 | 17.46 |
| 1024 | replace.middle | string | 1049.05 | 24.98 |
| 1024 | apply | string | 763.81 | 88.63 |
| 1024 | apply.array | string | 1518.86 | 55.42 |
| 1024 | concurrent.apply | string | 2502.40 | 88.88 |
| 1024 | merge | string | 961.84 | 171.77 |
| 1024 | create | string | 1073.52 | 146.29 |
| 1024 | value.random | string | 42.04 | 4.52 |
| 1024 | values.range | string | 87.67 | 3.34 |
| 1024 | values.array | string | 858.11 | 95.08 |
| 1024 | values.text | string | 43.14 | 1.76 |
| 1024 | sequence.array | string | 1353.89 | 232.34 |
| 1024 | sequence.text | string | 125.53 | 19.71 |
| 1024 | sequence.edited.text | string | 231.30 | 15.90 |
| 1024 | sequence.masked.text | string | 2255.99 | 56.21 |
| 65536 | insert | array | 229068.42 | 21941.74 |
| 65536 | insert.append | array | 1048689.72 | 8695.74 |
| 65536 | replace | array | 292159.42 | 13011.06 |
| 65536 | remove | array | 2108.88 | 128.14 |
| 65536 | remove.middle | array | 281624.34 | 13101.85 |
| 65536 | replace.middle | array | 285884.49 | 2023.12 |
| 65536 | apply | array | 810.20 | 82.06 |
| 65536 | apply.array | array | 477.60 | 8.35 |
| 65536 | concurrent.apply | array | 2677717.50 | 62408.47 |
| 65536 | merge | array | 232134.21 | 17993.01 |
| 65536 | create | array | 232173.42 | 13608.75 |
| 65536 | value.random | array | 40.75 | 5.38 |
| 65536 | values.range | array | 75.60 | 35.96 |
| 65536 | values.array | array | 228376.25 | 16012.49 |
| 65536 | values.text | array | 592059.98 | 2280.31 |
| 65536 | sequence.array | array | 227875.55 | 10970.39 |
| 65536 | sequence.text | array | 329965.97 | 64088.81 |
| 65536 | sequence.edited.text | array | 334717.13 | 185109.98 |
| 65536 | sequence.masked.text | array | 345993.45 | 61642.40 |
| 65536 | insert | string | 399.06 | 38.18 |
| 65536 | insert.append | string | 9763.11 | 408.88 |
| 65536 | replace | string | 1111.12 | 43.35 |
| 65536 | remove | string | 701.13 | 17.88 |
| 65536 | remove.middle | string | 760.26 | 50.04 |
| 65536 | replace.middle | string | 1024.93 | 45.90 |
| 65536 | apply | string | 792.97 | 77.02 |
| 65536 | apply.array | string | 232626.32 | 4658.85 |
| 65536 | concurrent.apply | string | 112321.62 | 5516.57 |
| 65536 | merge | string | 948.42 | 45.76 |
| 65536 | create | string | 969.76 | 59.30 |
| 65536 | value.random | string | 32.65 | 0.87 |
| 65536 | values.range | string | 87.00 | 5.46 |
| 65536 | values.array | string | 238212.94 | 50738.82 |
| 65536 | values.text | string | 46.68 | 4.75 |
| 65536 | sequence.array | string | 231137.00 | 1925.75 |
| 65536 | sequence.text | string | 129.48 | 6.82 |
| 65536 | sequence.edited.text | string | 213.25 | 3.73 |
| 65536 | sequence.masked.text | string | 2195.65 | 19.28 |
| 1048576 | insert | array | 4074132.00 | 232010.71 |
| 1048576 | insert.append | array | 23047506.00 | 2306067.75 |
| 1048576 | replace | array | 4260110.67 | 39097.50 |
| 1048576 | remove | array | 6999.25 | 84.83 |
| 1048576 | remove.middle | array | 4039831.29 | 79850.57 |
| 1048576 | replace.middle | array | 3759835.00 | 33670.14 |
| 1048576 | apply | array | 895.04 | 26.53 |
| 1048576 | apply.array | array | 450.16 | 59.28 |
| 1048576 | concurrent.apply | array | 46723177.00 | 1257944.00 |
| 1048576 | merge | array | 3862953.25 | 194145.24 |
| 1048576 | create | array | 3951324.50 | 216945.99 |
| 1048576 | value.random | array | 29.40 | 6.61 |
| 1048576 | values.range | array | 66.16 | 6.31 |
| 1048576 | values.array | array | 4031540.14 | 36473.86 |
| 1048576 | values.text | array | 9586972.33 | 131941.17 |
| 1048576 | sequence.array | array | 3992755.14 | 60341.14 |
| 1048576 | sequence.text | array | 25580238.50 | 3744769.75 |
| 1048576 | sequence.edited.text | array | 27192061.00 | 9320606.50 |
| 1048576 | sequence.masked.text | array | 27034350.00 | 4231343.75 |
| 1048576 | insert | string | 373.92 | 7.26 |
| 1048576 | insert.append | string | 456430.78 | 2310.70 |
| 1048576 | replace | string | 1209.61 | 128.27 |
| 1048576 | remove | string | 748.03 | 52.55 |
| 1048576 | remove.middle | string | 756.71 | 47.15 |
| 1048576 | replace.middle | string | 1035.93 | 18.67 |
| 1048576 | apply | string | 811.42 | 85.24 |
| 1048576 | apply.array | string | 4078457.75 | 251155.84 |
| 1048576 | concurrent.apply | string | 1865935.19 | 13972.34 |
| 1048576 | merge | string | 929.53 | 34.45 |
| 1048576 | create | string | 943.54 | 142.06 |
| 1048576 | value.random | string | 31.37 | 0.30 |
| 1048576 | values.range | string | 87.25 | 2.92 |
| 1048576 | values.array | string | 4018442.13 | 229132.22 |
| 1048576 | values.text | string | 40.79 | 4.98 |
| 1048576 | sequence.array | string | 3951449.75 | 174904.87 |
| 1048576 | sequence.text | string | 115.43 | 2.03 |
| 1048576 | sequence.edited.text | string | 215.84 | 7.91 |
| 1048576 | sequence.masked.text | string | 2226.55 | 31.34 |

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

Measured on Node 24.22.3, V8 13.6.233.17-node.63, linux x64, AMD EPYC 9V74 80-Core Processor. Splitting and text assembly are included where required; peer preparation, encoding and explicit JS process garbage collection are outside API timings.
