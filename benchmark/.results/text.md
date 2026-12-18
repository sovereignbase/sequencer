# Large string benchmarks

2026-12-18T17:58:31.895Z · local run

3 runs; times are median ns/call. IQR is Q3 minus Q1.

| UTF-16 code units | Operation | Representation | Median ns | IQR ns |
| ---: | --- | --- | ---: | ---: |
| 1024 | insert | list | 3036.22 | 2063.75 |
| 1024 | insert.append | list | 59959.71 | 14140.70 |
| 1024 | replace | list | 4414.35 | 1298.32 |
| 1024 | remove | list | 3876.22 | 3507.69 |
| 1024 | remove.middle | list | 6725.36 | 2690.79 |
| 1024 | replace.middle | list | 7537.29 | 2182.49 |
| 1024 | apply | list | 3400.24 | 1369.92 |
| 1024 | concurrent.apply | list | 10571.59 | 5459.39 |
| 1024 | merge | list | 4557.49 | 1224.22 |
| 1024 | create | list | 8139.81 | 1560.09 |
| 1024 | frame.random | list | 106.47 | 27.14 |
| 1024 | footage.range | list | 129.24 | 9.74 |
| 1024 | footage | list | 1349.32 | 49.58 |
| 1024 | sequence | list | 2305.02 | 424.59 |
| 1024 | sequence.edited | list | 4351.71 | 396.20 |
| 1024 | sequence.masked | list | 4708.63 | 535.77 |
| 1024 | insert | text | 3346.13 | 786.88 |
| 1024 | insert.append | text | 23884.26 | 3690.32 |
| 1024 | replace | text | 4243.86 | 521.64 |
| 1024 | remove | text | 3053.38 | 282.30 |
| 1024 | remove.middle | text | 3278.14 | 956.28 |
| 1024 | replace.middle | text | 4223.36 | 853.11 |
| 1024 | apply | text | 3694.59 | 444.29 |
| 1024 | concurrent.apply | text | 9762.87 | 2059.48 |
| 1024 | merge | text | 4531.92 | 431.90 |
| 1024 | create | text | 7306.08 | 1153.78 |
| 1024 | frame.random | text | 109.79 | 32.42 |
| 1024 | footage.range | text | 91.97 | 6.25 |
| 1024 | footage | text | 101.96 | 5.04 |
| 1024 | sequence | text | 705.86 | 83.78 |
| 1024 | sequence.edited | text | 773.93 | 171.93 |
| 1024 | sequence.masked | text | 7942.56 | 947.26 |
| 65536 | insert | list | 4948.77 | 2608.93 |
| 65536 | insert.append | list | 2340345.45 | 445546.26 |
| 65536 | replace | list | 5537.56 | 887.22 |
| 65536 | remove | list | 4163.58 | 652.94 |
| 65536 | remove.middle | list | 163867.97 | 9461.78 |
| 65536 | replace.middle | list | 179520.00 | 18342.84 |
| 65536 | apply | list | 4762.27 | 1112.50 |
| 65536 | concurrent.apply | list | 10235.53 | 453.64 |
| 65536 | merge | list | 5363.81 | 1106.74 |
| 65536 | create | list | 9219.99 | 747.44 |
| 65536 | frame.random | list | 104.43 | 3.63 |
| 65536 | footage.range | list | 120.52 | 13.46 |
| 65536 | footage | list | 234909.45 | 132917.72 |
| 65536 | sequence | list | 242001.92 | 32588.19 |
| 65536 | sequence.edited | list | 515474.60 | 21046.83 |
| 65536 | sequence.masked | list | 4379.07 | 201.80 |
| 65536 | insert | text | 2886.89 | 245.97 |
| 65536 | insert.append | text | 16535.12 | 3169.97 |
| 65536 | replace | text | 4479.02 | 48.44 |
| 65536 | remove | text | 3095.23 | 318.48 |
| 65536 | remove.middle | text | 3350.96 | 283.96 |
| 65536 | replace.middle | text | 3643.46 | 586.94 |
| 65536 | apply | text | 3662.75 | 654.19 |
| 65536 | concurrent.apply | text | 9498.78 | 1192.52 |
| 65536 | merge | text | 3765.20 | 539.62 |
| 65536 | create | text | 6947.99 | 364.87 |
| 65536 | frame.random | text | 103.90 | 6.94 |
| 65536 | footage.range | text | 93.12 | 6.83 |
| 65536 | footage | text | 100.25 | 16.99 |
| 65536 | sequence | text | 563.09 | 152.93 |
| 65536 | sequence.edited | text | 948.26 | 11.13 |
| 65536 | sequence.masked | text | 7315.91 | 428.34 |
| 1048576 | insert | list | 26462.43 | 5702.71 |
| 1048576 | insert.append | list | 21629850.00 | 9185575.00 |
| 1048576 | replace | list | 18398.31 | 243.50 |
| 1048576 | remove | list | 18636.36 | 955.97 |
| 1048576 | remove.middle | list | 2312741.67 | 124230.68 |
| 1048576 | replace.middle | list | 2600690.00 | 105336.36 |
| 1048576 | apply | list | 33757.89 | 2926.58 |
| 1048576 | concurrent.apply | list | 48340.15 | 2645.46 |
| 1048576 | merge | list | 33431.55 | 1780.53 |
| 1048576 | create | list | 60561.26 | 3182.58 |
| 1048576 | frame.random | list | 76.32 | 6.71 |
| 1048576 | footage.range | list | 137.64 | 51.97 |
| 1048576 | footage | list | 2986066.67 | 146175.00 |
| 1048576 | sequence | list | 2844733.33 | 236233.75 |
| 1048576 | sequence.edited | list | 8373633.33 | 1156400.00 |
| 1048576 | sequence.masked | list | 5999.71 | 1504.37 |
| 1048576 | insert | text | 2903.36 | 706.76 |
| 1048576 | insert.append | text | 20878.57 | 4597.05 |
| 1048576 | replace | text | 3683.63 | 300.71 |
| 1048576 | remove | text | 3218.01 | 114.72 |
| 1048576 | remove.middle | text | 3339.87 | 209.47 |
| 1048576 | replace.middle | text | 3687.57 | 797.12 |
| 1048576 | apply | text | 3336.55 | 3481.49 |
| 1048576 | concurrent.apply | text | 8635.72 | 5042.91 |
| 1048576 | merge | text | 6097.27 | 1614.86 |
| 1048576 | create | text | 7998.38 | 3525.47 |
| 1048576 | frame.random | text | 97.20 | 21.27 |
| 1048576 | footage.range | text | 128.46 | 36.78 |
| 1048576 | footage | text | 112.65 | 17.20 |
| 1048576 | sequence | text | 649.08 | 464.96 |
| 1048576 | sequence.edited | text | 948.60 | 676.20 |
| 1048576 | sequence.masked | text | 7266.26 | 955.86 |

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
