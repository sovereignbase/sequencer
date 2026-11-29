# Large string benchmarks

2026-11-29T09:22:59.663Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/46246631278)

3 runs; times are median ns/call. IQR is Q3 minus Q1.

| UTF-16 code units | Operation | Representation | Median ns | IQR ns |
| ---: | --- | --- | ---: | ---: |
| 1024 | insert | array | 1347.99 | 71.54 |
| 1024 | insert.append | array | 11370.26 | 3212.05 |
| 1024 | replace | array | 2338.86 | 182.43 |
| 1024 | remove | array | 819.71 | 60.95 |
| 1024 | remove.middle | array | 1318.79 | 82.47 |
| 1024 | replace.middle | array | 1690.42 | 49.69 |
| 1024 | apply | array | 717.35 | 74.12 |
| 1024 | apply.array | array | 455.64 | 15.04 |
| 1024 | concurrent.apply | array | 31413.47 | 558.57 |
| 1024 | merge | array | 1874.07 | 193.52 |
| 1024 | create | array | 2383.78 | 129.46 |
| 1024 | value.random | array | 36.97 | 3.90 |
| 1024 | values.range | array | 70.95 | 3.25 |
| 1024 | values.array | array | 764.29 | 133.47 |
| 1024 | values.text | array | 7332.06 | 886.22 |
| 1024 | sequence.array | array | 1106.05 | 101.87 |
| 1024 | sequence.text | array | 5673.56 | 160.78 |
| 1024 | sequence.edited.text | array | 5289.38 | 224.85 |
| 1024 | sequence.masked.text | array | 6252.08 | 211.36 |
| 1024 | insert | string | 359.40 | 6.54 |
| 1024 | insert.append | string | 2447.12 | 97.52 |
| 1024 | replace | string | 1195.14 | 110.40 |
| 1024 | remove | string | 702.08 | 24.84 |
| 1024 | remove.middle | string | 742.86 | 11.64 |
| 1024 | replace.middle | string | 971.83 | 155.11 |
| 1024 | apply | string | 741.93 | 96.29 |
| 1024 | apply.array | string | 1557.49 | 89.85 |
| 1024 | concurrent.apply | string | 2427.87 | 138.36 |
| 1024 | merge | string | 917.39 | 91.05 |
| 1024 | create | string | 1111.06 | 31.31 |
| 1024 | value.random | string | 33.57 | 4.40 |
| 1024 | values.range | string | 92.99 | 5.15 |
| 1024 | values.array | string | 1064.99 | 100.48 |
| 1024 | values.text | string | 42.89 | 1.96 |
| 1024 | sequence.array | string | 1316.42 | 147.65 |
| 1024 | sequence.text | string | 119.60 | 3.34 |
| 1024 | sequence.edited.text | string | 216.20 | 19.23 |
| 1024 | sequence.masked.text | string | 2227.26 | 84.13 |
| 65536 | insert | array | 233012.32 | 20718.53 |
| 65536 | insert.append | array | 1017667.84 | 25196.30 |
| 65536 | replace | array | 279173.62 | 1548.74 |
| 65536 | remove | array | 2046.87 | 102.15 |
| 65536 | remove.middle | array | 268280.16 | 6385.86 |
| 65536 | replace.middle | array | 271982.98 | 6448.39 |
| 65536 | apply | array | 891.27 | 97.28 |
| 65536 | apply.array | array | 499.72 | 39.99 |
| 65536 | concurrent.apply | array | 2668346.30 | 123366.44 |
| 65536 | merge | array | 231190.42 | 29091.27 |
| 65536 | create | array | 231251.00 | 23752.74 |
| 65536 | value.random | array | 32.55 | 9.13 |
| 65536 | values.range | array | 71.37 | 36.50 |
| 65536 | values.array | array | 220971.60 | 16783.88 |
| 65536 | values.text | array | 582278.37 | 8617.42 |
| 65536 | sequence.array | array | 249125.59 | 48560.51 |
| 65536 | sequence.text | array | 338691.28 | 76700.35 |
| 65536 | sequence.edited.text | array | 314394.60 | 185052.20 |
| 65536 | sequence.masked.text | array | 326356.68 | 70167.77 |
| 65536 | insert | string | 367.67 | 48.54 |
| 65536 | insert.append | string | 9605.59 | 689.81 |
| 65536 | replace | string | 1186.38 | 29.58 |
| 65536 | remove | string | 744.73 | 32.39 |
| 65536 | remove.middle | string | 743.70 | 32.08 |
| 65536 | replace.middle | string | 1020.43 | 35.09 |
| 65536 | apply | string | 699.36 | 68.66 |
| 65536 | apply.array | string | 239338.08 | 2604.51 |
| 65536 | concurrent.apply | string | 107203.57 | 7946.08 |
| 65536 | merge | string | 938.12 | 13.17 |
| 65536 | create | string | 964.40 | 95.83 |
| 65536 | value.random | string | 40.33 | 4.73 |
| 65536 | values.range | string | 96.50 | 2.13 |
| 65536 | values.array | string | 228181.27 | 10191.58 |
| 65536 | values.text | string | 50.43 | 0.70 |
| 65536 | sequence.array | string | 235498.61 | 10047.55 |
| 65536 | sequence.text | string | 132.86 | 9.91 |
| 65536 | sequence.edited.text | string | 219.23 | 5.93 |
| 65536 | sequence.masked.text | string | 2305.61 | 58.17 |
| 1048576 | insert | array | 3770828.14 | 147935.63 |
| 1048576 | insert.append | array | 22688498.50 | 1186051.75 |
| 1048576 | replace | array | 4217739.17 | 180819.58 |
| 1048576 | remove | array | 7054.35 | 413.98 |
| 1048576 | remove.middle | array | 4189309.83 | 212842.96 |
| 1048576 | replace.middle | array | 3744500.14 | 86455.79 |
| 1048576 | apply | array | 761.44 | 63.56 |
| 1048576 | apply.array | array | 462.11 | 25.36 |
| 1048576 | concurrent.apply | array | 46190649.00 | 137080.00 |
| 1048576 | merge | array | 3874372.75 | 83842.94 |
| 1048576 | create | array | 3784235.75 | 64409.25 |
| 1048576 | value.random | array | 29.92 | 1.75 |
| 1048576 | values.range | array | 67.58 | 1.40 |
| 1048576 | values.array | array | 3787289.00 | 76271.64 |
| 1048576 | values.text | array | 9408951.00 | 63698.33 |
| 1048576 | sequence.array | array | 3919443.00 | 89548.93 |
| 1048576 | sequence.text | array | 25904065.00 | 1479570.75 |
| 1048576 | sequence.edited.text | array | 23920364.00 | 87548.25 |
| 1048576 | sequence.masked.text | array | 24033333.50 | 1756410.75 |
| 1048576 | insert | string | 389.16 | 32.57 |
| 1048576 | insert.append | string | 450166.30 | 6559.31 |
| 1048576 | replace | string | 1320.31 | 96.50 |
| 1048576 | remove | string | 766.80 | 52.97 |
| 1048576 | remove.middle | string | 739.53 | 46.21 |
| 1048576 | replace.middle | string | 1021.97 | 34.46 |
| 1048576 | apply | string | 754.95 | 67.07 |
| 1048576 | apply.array | string | 3702907.00 | 180533.79 |
| 1048576 | concurrent.apply | string | 1849191.69 | 32669.41 |
| 1048576 | merge | string | 903.83 | 20.93 |
| 1048576 | create | string | 962.16 | 83.77 |
| 1048576 | value.random | string | 39.29 | 0.75 |
| 1048576 | values.range | string | 96.65 | 15.24 |
| 1048576 | values.array | string | 3878840.25 | 126136.61 |
| 1048576 | values.text | string | 48.03 | 4.25 |
| 1048576 | sequence.array | string | 3862957.00 | 55188.69 |
| 1048576 | sequence.text | string | 137.80 | 9.29 |
| 1048576 | sequence.edited.text | string | 207.45 | 16.48 |
| 1048576 | sequence.masked.text | string | 2291.94 | 45.32 |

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
