# Large string benchmarks

2026-12-19T10:19:10.509Z · local run

3 runs; times are median ns/call. IQR is Q3 minus Q1.

| UTF-16 code units | Operation | Representation | Median ns | IQR ns |
| ---: | --- | --- | ---: | ---: |
| 1024 | insert | list | 3313.68 | 1279.35 |
| 1024 | insert.append | list | 40005.12 | 11471.36 |
| 1024 | replace | list | 5391.72 | 2422.63 |
| 1024 | remove | list | 5423.10 | 3715.46 |
| 1024 | remove.middle | list | 7188.24 | 1246.94 |
| 1024 | replace.middle | list | 7755.58 | 1930.19 |
| 1024 | apply | list | 4118.80 | 796.71 |
| 1024 | concurrent.apply | list | 10697.69 | 731.40 |
| 1024 | merge | list | 5126.41 | 929.33 |
| 1024 | create | list | 8371.14 | 697.59 |
| 1024 | frame.random | list | 47.45 | 11.77 |
| 1024 | footage.range | list | 119.93 | 28.88 |
| 1024 | footage | list | 1458.00 | 44.35 |
| 1024 | sequence | list | 2959.54 | 421.78 |
| 1024 | sequence.edited | list | 4696.73 | 194.08 |
| 1024 | sequence.masked | list | 4169.80 | 208.34 |
| 1024 | insert | text | 4258.96 | 630.30 |
| 1024 | insert.append | text | 34613.08 | 6291.06 |
| 1024 | replace | text | 3960.48 | 843.65 |
| 1024 | remove | text | 3322.51 | 498.30 |
| 1024 | remove.middle | text | 3949.64 | 430.78 |
| 1024 | replace.middle | text | 4795.21 | 517.14 |
| 1024 | apply | text | 3547.64 | 461.77 |
| 1024 | concurrent.apply | text | 10237.84 | 1220.23 |
| 1024 | merge | text | 5062.48 | 1000.92 |
| 1024 | create | text | 8471.59 | 483.74 |
| 1024 | frame.random | text | 109.90 | 21.49 |
| 1024 | footage.range | text | 105.59 | 10.86 |
| 1024 | footage | text | 95.61 | 18.22 |
| 1024 | sequence | text | 700.29 | 100.56 |
| 1024 | sequence.edited | text | 883.98 | 116.52 |
| 1024 | sequence.masked | text | 6850.11 | 513.68 |
| 65536 | insert | list | 4844.98 | 701.42 |
| 65536 | insert.append | list | 1949015.38 | 765006.90 |
| 65536 | replace | list | 6111.90 | 528.16 |
| 65536 | remove | list | 4003.28 | 363.90 |
| 65536 | remove.middle | list | 184525.00 | 34177.85 |
| 65536 | replace.middle | list | 146001.16 | 7344.13 |
| 65536 | apply | list | 5625.13 | 183.20 |
| 65536 | concurrent.apply | list | 14040.26 | 2518.97 |
| 65536 | merge | list | 6833.07 | 395.60 |
| 65536 | create | list | 10268.34 | 1480.46 |
| 65536 | frame.random | list | 68.33 | 30.51 |
| 65536 | footage.range | list | 113.01 | 12.65 |
| 65536 | footage | list | 230779.53 | 30278.35 |
| 65536 | sequence | list | 227986.61 | 16246.85 |
| 65536 | sequence.edited | list | 524084.13 | 77027.41 |
| 65536 | sequence.masked | list | 4934.68 | 1499.00 |
| 65536 | insert | text | 3991.86 | 5674.44 |
| 65536 | insert.append | text | 36055.33 | 32351.61 |
| 65536 | replace | text | 4099.39 | 1869.79 |
| 65536 | remove | text | 3353.92 | 218.17 |
| 65536 | remove.middle | text | 3520.83 | 345.14 |
| 65536 | replace.middle | text | 4552.18 | 413.51 |
| 65536 | apply | text | 4128.35 | 226.29 |
| 65536 | concurrent.apply | text | 10621.54 | 1358.92 |
| 65536 | merge | text | 4706.65 | 433.25 |
| 65536 | create | text | 6971.64 | 916.47 |
| 65536 | frame.random | text | 103.53 | 40.17 |
| 65536 | footage.range | text | 101.53 | 18.75 |
| 65536 | footage | text | 101.93 | 12.38 |
| 65536 | sequence | text | 626.46 | 149.03 |
| 65536 | sequence.edited | text | 935.13 | 33.94 |
| 65536 | sequence.masked | text | 7120.98 | 525.42 |
| 1048576 | insert | list | 31087.95 | 4200.33 |
| 1048576 | insert.append | list | 20503850.00 | 1035250.00 |
| 1048576 | replace | list | 16926.79 | 1045.88 |
| 1048576 | remove | list | 17183.16 | 2609.19 |
| 1048576 | remove.middle | list | 2212950.00 | 177919.70 |
| 1048576 | replace.middle | list | 2276118.18 | 756261.31 |
| 1048576 | apply | list | 32776.02 | 2349.54 |
| 1048576 | concurrent.apply | list | 45830.22 | 1392.13 |
| 1048576 | merge | list | 32158.48 | 689.68 |
| 1048576 | create | list | 57403.90 | 1712.14 |
| 1048576 | frame.random | list | 121.40 | 29.70 |
| 1048576 | footage.range | list | 115.50 | 7.80 |
| 1048576 | footage | list | 3033000.00 | 718309.74 |
| 1048576 | sequence | list | 2513290.00 | 277851.01 |
| 1048576 | sequence.edited | list | 6967700.00 | 105612.50 |
| 1048576 | sequence.masked | list | 5238.13 | 207.72 |
| 1048576 | insert | text | 3691.83 | 131.72 |
| 1048576 | insert.append | text | 21892.82 | 1785.37 |
| 1048576 | replace | text | 4212.28 | 542.46 |
| 1048576 | remove | text | 3486.85 | 326.30 |
| 1048576 | remove.middle | text | 3455.93 | 127.10 |
| 1048576 | replace.middle | text | 5384.84 | 491.02 |
| 1048576 | apply | text | 4780.25 | 356.48 |
| 1048576 | concurrent.apply | text | 13069.42 | 1003.95 |
| 1048576 | merge | text | 5164.24 | 687.37 |
| 1048576 | create | text | 8363.28 | 904.14 |
| 1048576 | frame.random | text | 71.72 | 8.77 |
| 1048576 | footage.range | text | 73.16 | 23.34 |
| 1048576 | footage | text | 121.60 | 29.71 |
| 1048576 | sequence | text | 565.34 | 123.60 |
| 1048576 | sequence.edited | text | 868.58 | 27.35 |
| 1048576 | sequence.masked | text | 6640.55 | 244.58 |

Each mode exports its native Footage representation.

## Estimated retained memory and snapshot size

| UTF-16 code units | Representation | Estimated MiB | Snapshot MessagePack KiB | Snapshot gzip KiB | Gossip MessagePack KiB | Gossip gzip KiB |
| ---: | --- | ---: | ---: | ---: | ---: | ---: |
| 1024 | list | 0.01 | 2.04 | 0.08 | 2.04 | 0.07 |
| 1024 | text | 0.00 | 1.04 | 0.07 | 1.04 | 0.06 |
| 65536 | list | 0.50 | 128.04 | 0.22 | 128.04 | 0.22 |
| 65536 | text | 0.13 | 64.04 | 0.16 | 64.04 | 0.16 |
| 1048576 | list | 8.00 | 2048.04 | 2.08 | 2048.04 | 2.08 |
| 1048576 | text | 2.00 | 1024.04 | 1.09 | 1024.04 | 1.09 |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. Payload preparation, peer authoring, encoding and explicit JS process garbage collection are outside API timings. insert.append inserts 16 chunks; concurrent.apply applies four concurrent messages.
