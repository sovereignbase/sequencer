# Large string benchmarks

2026-12-12T15:49:54.910Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/48993212821)

3 runs; times are median ns/call. IQR is Q3 minus Q1.

| UTF-16 code units | Operation | Representation | Median ns | IQR ns |
| ---: | --- | --- | ---: | ---: |
| 1024 | insert | array | 1268.33 | 144.65 |
| 1024 | insert.append | array | 11311.86 | 3217.83 |
| 1024 | replace | array | 1956.86 | 386.27 |
| 1024 | remove | array | 550.89 | 66.88 |
| 1024 | remove.middle | array | 1161.16 | 289.53 |
| 1024 | replace.middle | array | 1538.67 | 277.67 |
| 1024 | apply | array | 444.38 | 75.92 |
| 1024 | apply.array | array | 345.78 | 74.79 |
| 1024 | concurrent.apply | array | 30874.09 | 3467.49 |
| 1024 | merge | array | 1825.52 | 74.65 |
| 1024 | create | array | 1677.05 | 180.93 |
| 1024 | value.random | array | 23.38 | 8.98 |
| 1024 | values.range | array | 83.70 | 13.22 |
| 1024 | values.array | array | 623.74 | 318.98 |
| 1024 | values.text | array | 6618.55 | 919.31 |
| 1024 | sequence.array | array | 732.93 | 181.56 |
| 1024 | sequence.text | array | 5678.46 | 1411.48 |
| 1024 | sequence.edited.text | array | 5930.98 | 1451.79 |
| 1024 | sequence.masked.text | array | 6532.34 | 1010.81 |
| 1024 | insert | string | 293.64 | 26.43 |
| 1024 | insert.append | string | 2068.33 | 190.78 |
| 1024 | replace | string | 842.67 | 84.79 |
| 1024 | remove | string | 464.94 | 44.88 |
| 1024 | remove.middle | string | 481.87 | 44.36 |
| 1024 | replace.middle | string | 714.32 | 54.54 |
| 1024 | apply | string | 539.51 | 74.07 |
| 1024 | apply.array | string | 1317.64 | 207.09 |
| 1024 | concurrent.apply | string | 2374.25 | 176.69 |
| 1024 | merge | string | 782.46 | 52.56 |
| 1024 | create | string | 654.53 | 76.51 |
| 1024 | value.random | string | 36.13 | 6.72 |
| 1024 | values.range | string | 97.86 | 8.21 |
| 1024 | values.array | string | 1030.65 | 187.32 |
| 1024 | values.text | string | 40.55 | 2.55 |
| 1024 | sequence.array | string | 1061.00 | 221.38 |
| 1024 | sequence.text | string | 87.47 | 11.39 |
| 1024 | sequence.edited.text | string | 170.27 | 18.41 |
| 1024 | sequence.masked.text | string | 1984.30 | 145.49 |
| 65536 | insert | array | 217204.48 | 18188.80 |
| 65536 | insert.append | array | 884529.00 | 123869.63 |
| 65536 | replace | array | 214561.56 | 29674.74 |
| 65536 | remove | array | 1029.84 | 79.86 |
| 65536 | remove.middle | array | 218284.80 | 13916.19 |
| 65536 | replace.middle | array | 220876.32 | 13735.25 |
| 65536 | apply | array | 487.03 | 54.35 |
| 65536 | apply.array | array | 332.85 | 61.96 |
| 65536 | concurrent.apply | array | 2316474.73 | 14220.84 |
| 65536 | merge | array | 201596.12 | 10856.72 |
| 65536 | create | array | 199859.26 | 16311.45 |
| 65536 | value.random | array | 25.84 | 5.24 |
| 65536 | values.range | array | 96.27 | 25.99 |
| 65536 | values.array | array | 210027.50 | 6076.23 |
| 65536 | values.text | array | 507808.96 | 6758.11 |
| 65536 | sequence.array | array | 214802.84 | 27520.00 |
| 65536 | sequence.text | array | 427387.98 | 45347.70 |
| 65536 | sequence.edited.text | array | 424078.84 | 85304.31 |
| 65536 | sequence.masked.text | array | 418145.81 | 79742.87 |
| 65536 | insert | string | 268.75 | 18.82 |
| 65536 | insert.append | string | 10871.29 | 454.95 |
| 65536 | replace | string | 751.04 | 53.97 |
| 65536 | remove | string | 493.62 | 26.73 |
| 65536 | remove.middle | string | 488.46 | 24.52 |
| 65536 | replace.middle | string | 714.34 | 43.57 |
| 65536 | apply | string | 452.73 | 45.86 |
| 65536 | apply.array | string | 219207.21 | 3299.23 |
| 65536 | concurrent.apply | string | 101304.74 | 657.95 |
| 65536 | merge | string | 744.88 | 39.16 |
| 65536 | create | string | 562.18 | 20.01 |
| 65536 | value.random | string | 25.20 | 0.32 |
| 65536 | values.range | string | 110.13 | 10.32 |
| 65536 | values.array | string | 214557.43 | 247.68 |
| 65536 | values.text | string | 34.36 | 8.25 |
| 65536 | sequence.array | string | 214300.10 | 2049.85 |
| 65536 | sequence.text | string | 93.06 | 2.59 |
| 65536 | sequence.edited.text | string | 170.56 | 3.00 |
| 65536 | sequence.masked.text | string | 1932.91 | 93.82 |
| 1048576 | insert | array | 3494840.25 | 51797.44 |
| 1048576 | insert.append | array | 19308110.00 | 1150381.00 |
| 1048576 | replace | array | 3416213.75 | 68150.88 |
| 1048576 | remove | array | 6490.14 | 16.59 |
| 1048576 | remove.middle | array | 4503292.67 | 148421.25 |
| 1048576 | replace.middle | array | 3591686.29 | 209135.82 |
| 1048576 | apply | array | 544.18 | 37.29 |
| 1048576 | apply.array | array | 337.12 | 19.61 |
| 1048576 | concurrent.apply | array | 49858164.00 | 2976469.50 |
| 1048576 | merge | array | 3637109.00 | 246893.56 |
| 1048576 | create | array | 3171044.50 | 21536.88 |
| 1048576 | value.random | array | 28.14 | 7.12 |
| 1048576 | values.range | array | 101.50 | 12.01 |
| 1048576 | values.array | array | 3854356.14 | 159779.43 |
| 1048576 | values.text | array | 8932839.00 | 130266.67 |
| 1048576 | sequence.array | array | 3713925.86 | 31666.71 |
| 1048576 | sequence.text | array | 11635389.00 | 594405.83 |
| 1048576 | sequence.edited.text | array | 33337148.50 | 4873783.50 |
| 1048576 | sequence.masked.text | array | 10412623.33 | 592859.17 |
| 1048576 | insert | string | 285.86 | 22.32 |
| 1048576 | insert.append | string | 426535.59 | 20239.83 |
| 1048576 | replace | string | 759.38 | 40.47 |
| 1048576 | remove | string | 480.83 | 45.59 |
| 1048576 | remove.middle | string | 473.38 | 9.43 |
| 1048576 | replace.middle | string | 698.42 | 24.42 |
| 1048576 | apply | string | 412.96 | 70.24 |
| 1048576 | apply.array | string | 3480410.87 | 51681.06 |
| 1048576 | concurrent.apply | string | 1597501.19 | 219883.57 |
| 1048576 | merge | string | 761.23 | 45.72 |
| 1048576 | create | string | 588.87 | 68.01 |
| 1048576 | value.random | string | 26.23 | 4.86 |
| 1048576 | values.range | string | 95.38 | 4.04 |
| 1048576 | values.array | string | 3507880.00 | 28721.31 |
| 1048576 | values.text | string | 33.32 | 1.55 |
| 1048576 | sequence.array | string | 3386450.00 | 126984.00 |
| 1048576 | sequence.text | string | 97.09 | 12.51 |
| 1048576 | sequence.edited.text | string | 187.22 | 23.17 |
| 1048576 | sequence.masked.text | string | 1908.65 | 18.94 |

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

Measured on Node 24.22.3, V8 13.6.233.17-node.63, linux x64, Intel(R) Xeon(R) 6973P-C. Splitting and text assembly are included where required; peer preparation, encoding and explicit JS process garbage collection are outside API timings.
