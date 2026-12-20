# Large string benchmarks

2026-12-20T14:33:17.062Z · local run
Application validation: **disabled**. Attachments: **disabled**. batchFor: **disabled**.

3 runs; times are median ns/call. IQR is Q3 minus Q1.

| UTF-16 code units | Operation | Representation | Median ns | IQR ns |
| ---: | --- | --- | ---: | ---: |
| 1024 | insert | list | 8211.59 | 2708.24 |
| 1024 | insert.append | list | 118906.16 | 50646.91 |
| 1024 | replace | list | 10884.07 | 3307.78 |
| 1024 | remove | list | 7394.38 | 1726.06 |
| 1024 | remove.middle | list | 9844.61 | 1697.13 |
| 1024 | replace.middle | list | 10564.55 | 952.75 |
| 1024 | apply | list | 5244.23 | 2489.88 |
| 1024 | concurrent.apply | list | 13792.66 | 9510.65 |
| 1024 | merge | list | 7461.56 | 1494.36 |
| 1024 | create | list | 11572.51 | 1560.69 |
| 1024 | frame.random | list | 107.24 | 35.50 |
| 1024 | footage.range | list | 233.12 | 39.33 |
| 1024 | footage | list | 1835.13 | 214.18 |
| 1024 | sequence | list | 3182.03 | 444.90 |
| 1024 | sequence.edited | list | 7830.22 | 2243.34 |
| 1024 | sequence.masked | list | 8108.68 | 3423.39 |
| 1024 | insert | text | 6036.55 | 2324.50 |
| 1024 | insert.append | text | 80120.77 | 31335.08 |
| 1024 | replace | text | 9438.51 | 2851.69 |
| 1024 | remove | text | 8568.27 | 3689.62 |
| 1024 | remove.middle | text | 7357.61 | 1314.62 |
| 1024 | replace.middle | text | 9111.75 | 9048.82 |
| 1024 | apply | text | 8249.75 | 5488.95 |
| 1024 | concurrent.apply | text | 23328.82 | 8152.88 |
| 1024 | merge | text | 6614.26 | 4192.60 |
| 1024 | create | text | 12237.84 | 4358.63 |
| 1024 | frame.random | text | 125.96 | 207.36 |
| 1024 | footage.range | text | 169.11 | 8.15 |
| 1024 | footage | text | 99.77 | 16.28 |
| 1024 | sequence | text | 1962.83 | 1129.67 |
| 1024 | sequence.edited | text | 1864.86 | 738.95 |
| 1024 | sequence.masked | text | 12218.02 | 7151.90 |
| 65536 | insert | list | 21457.80 | 31504.47 |
| 65536 | insert.append | list | 2623320.00 | 951710.71 |
| 65536 | replace | list | 13898.05 | 8403.49 |
| 65536 | remove | list | 9851.10 | 4414.80 |
| 65536 | remove.middle | list | 200348.00 | 52015.87 |
| 65536 | replace.middle | list | 183245.26 | 113144.98 |
| 65536 | apply | list | 14237.93 | 7202.61 |
| 65536 | concurrent.apply | list | 42461.12 | 25388.83 |
| 65536 | merge | list | 10402.25 | 4126.92 |
| 65536 | create | list | 15979.87 | 7256.64 |
| 65536 | frame.random | list | 164.66 | 132.86 |
| 65536 | footage.range | list | 237.75 | 66.12 |
| 65536 | footage | list | 239881.10 | 80096.83 |
| 65536 | sequence | list | 247467.72 | 32893.67 |
| 65536 | sequence.edited | list | 504488.00 | 206945.61 |
| 65536 | sequence.masked | list | 8900.00 | 3388.06 |
| 65536 | insert | text | 5661.80 | 2501.47 |
| 65536 | insert.append | text | 44565.95 | 13577.14 |
| 65536 | replace | text | 5404.30 | 1128.73 |
| 65536 | remove | text | 6950.78 | 1669.22 |
| 65536 | remove.middle | text | 6412.95 | 1437.55 |
| 65536 | replace.middle | text | 8021.46 | 2763.00 |
| 65536 | apply | text | 7149.79 | 3128.87 |
| 65536 | concurrent.apply | text | 16535.05 | 4944.57 |
| 65536 | merge | text | 6273.16 | 3222.72 |
| 65536 | create | text | 9918.29 | 2139.12 |
| 65536 | frame.random | text | 115.06 | 34.25 |
| 65536 | footage.range | text | 139.73 | 45.87 |
| 65536 | footage | text | 153.86 | 43.24 |
| 65536 | sequence | text | 1690.73 | 511.68 |
| 65536 | sequence.edited | text | 1078.06 | 1215.06 |
| 65536 | sequence.masked | text | 9452.86 | 1661.37 |
| 1048576 | insert | list | 58181.63 | 15911.85 |
| 1048576 | insert.append | list | 27575700.00 | 2801075.00 |
| 1048576 | replace | list | 32134.83 | 8456.90 |
| 1048576 | remove | list | 28206.20 | 7314.82 |
| 1048576 | remove.middle | list | 2887955.56 | 3318713.33 |
| 1048576 | replace.middle | list | 2387509.09 | 439437.50 |
| 1048576 | apply | list | 51380.00 | 16615.86 |
| 1048576 | concurrent.apply | list | 100816.94 | 43784.48 |
| 1048576 | merge | list | 53024.58 | 24567.55 |
| 1048576 | create | list | 110912.39 | 32835.00 |
| 1048576 | frame.random | list | 69.95 | 43.46 |
| 1048576 | footage.range | list | 223.56 | 50.53 |
| 1048576 | footage | list | 3681200.00 | 834263.89 |
| 1048576 | sequence | list | 4602116.67 | 1413572.22 |
| 1048576 | sequence.edited | list | 9305500.00 | 2900837.50 |
| 1048576 | sequence.masked | list | 7776.40 | 4320.04 |
| 1048576 | insert | text | 12855.50 | 8331.33 |
| 1048576 | insert.append | text | 93424.63 | 20548.81 |
| 1048576 | replace | text | 8347.81 | 2564.33 |
| 1048576 | remove | text | 8219.49 | 8246.11 |
| 1048576 | remove.middle | text | 7050.58 | 2546.98 |
| 1048576 | replace.middle | text | 9740.79 | 2431.64 |
| 1048576 | apply | text | 11000.40 | 3142.43 |
| 1048576 | concurrent.apply | text | 24962.38 | 9585.09 |
| 1048576 | merge | text | 8393.56 | 1404.75 |
| 1048576 | create | text | 12223.87 | 5527.79 |
| 1048576 | frame.random | text | 127.48 | 89.52 |
| 1048576 | footage.range | text | 198.33 | 103.61 |
| 1048576 | footage | text | 119.90 | 117.29 |
| 1048576 | sequence | text | 1835.78 | 600.65 |
| 1048576 | sequence.edited | text | 1813.21 | 783.92 |
| 1048576 | sequence.masked | text | 11340.71 | 2378.61 |

Each mode exports its native Footage representation.

## Estimated retained memory and snapshot size

| UTF-16 code units | Representation | Estimated MiB | Snapshot MessagePack KiB | Snapshot gzip KiB | Gossip MessagePack KiB | Gossip gzip KiB |
| ---: | --- | ---: | ---: | ---: | ---: | ---: |
| 1024 | list | 0.01 | 2.04 | 0.08 | 2.04 | 0.07 |
| 1024 | text | 0.00 | 1.04 | 0.07 | 1.04 | 0.06 |
| 65536 | list | 0.50 | 128.04 | 0.22 | 128.04 | 0.22 |
| 65536 | text | 0.13 | 64.04 | 0.16 | 64.04 | 0.15 |
| 1048576 | list | 8.00 | 2048.04 | 2.08 | 2048.04 | 2.08 |
| 1048576 | text | 2.00 | 1024.04 | 1.09 | 1024.04 | 1.08 |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. Payload preparation, peer authoring, encoding and explicit JS process garbage collection are outside API timings. insert.append inserts 16 chunks; concurrent.apply applies four concurrent messages.
