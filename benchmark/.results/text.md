# Large string benchmarks

2026-12-30T01:32:47.823Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/52654515975)

3 runs; times are median ns/call. IQR is Q3 minus Q1.

| UTF-16 code units | Operation | Representation | Median ns | IQR ns |
| ---: | --- | --- | ---: | ---: |
| 1024 | insert | array | 1071.07 | 139.86 |
| 1024 | insert.append | array | 9656.58 | 1651.64 |
| 1024 | replace | array | 1506.71 | 104.19 |
| 1024 | remove | array | 532.56 | 46.49 |
| 1024 | remove.middle | array | 971.36 | 119.44 |
| 1024 | replace.middle | array | 1305.26 | 94.21 |
| 1024 | apply | array | 517.28 | 35.32 |
| 1024 | apply.array | array | 326.13 | 9.98 |
| 1024 | concurrent.apply | array | 30600.02 | 633.16 |
| 1024 | merge | array | 1447.34 | 75.78 |
| 1024 | create | array | 1314.60 | 200.43 |
| 1024 | value.random | array | 26.86 | 6.65 |
| 1024 | values.range | array | 86.60 | 9.67 |
| 1024 | values.array | array | 470.75 | 132.13 |
| 1024 | values.text | array | 6251.41 | 138.66 |
| 1024 | sequence.array | array | 616.32 | 20.45 |
| 1024 | sequence.text | array | 3755.54 | 83.03 |
| 1024 | sequence.edited.text | array | 3771.80 | 106.61 |
| 1024 | sequence.masked.text | array | 5049.53 | 76.18 |
| 1024 | insert | string | 256.57 | 18.53 |
| 1024 | insert.append | string | 2072.47 | 69.39 |
| 1024 | replace | string | 797.45 | 101.54 |
| 1024 | remove | string | 472.06 | 40.47 |
| 1024 | remove.middle | string | 537.82 | 32.15 |
| 1024 | replace.middle | string | 712.71 | 26.94 |
| 1024 | apply | string | 520.05 | 92.82 |
| 1024 | apply.array | string | 1082.12 | 20.14 |
| 1024 | concurrent.apply | string | 1798.41 | 27.90 |
| 1024 | merge | string | 770.11 | 54.54 |
| 1024 | create | string | 655.12 | 18.09 |
| 1024 | value.random | string | 28.31 | 5.81 |
| 1024 | values.range | string | 89.98 | 8.58 |
| 1024 | values.array | string | 780.13 | 89.64 |
| 1024 | values.text | string | 38.32 | 5.53 |
| 1024 | sequence.array | string | 802.21 | 107.30 |
| 1024 | sequence.text | string | 90.88 | 2.97 |
| 1024 | sequence.edited.text | string | 188.73 | 7.58 |
| 1024 | sequence.masked.text | string | 1895.04 | 62.51 |
| 65536 | insert | array | 205085.31 | 15509.91 |
| 65536 | insert.append | array | 846826.50 | 157580.67 |
| 65536 | replace | array | 198705.02 | 14019.58 |
| 65536 | remove | array | 1080.99 | 79.04 |
| 65536 | remove.middle | array | 179859.71 | 4579.28 |
| 65536 | replace.middle | array | 185830.76 | 7889.61 |
| 65536 | apply | array | 452.08 | 74.91 |
| 65536 | apply.array | array | 350.63 | 31.21 |
| 65536 | concurrent.apply | array | 2515275.00 | 105408.62 |
| 65536 | merge | array | 186764.01 | 6902.61 |
| 65536 | create | array | 176246.04 | 13461.11 |
| 65536 | value.random | array | 31.46 | 4.29 |
| 65536 | values.range | array | 67.15 | 24.49 |
| 65536 | values.array | array | 198275.17 | 7129.07 |
| 65536 | values.text | array | 502388.48 | 5641.69 |
| 65536 | sequence.array | array | 186008.87 | 11270.25 |
| 65536 | sequence.text | array | 282129.02 | 38266.63 |
| 65536 | sequence.edited.text | array | 265138.84 | 90516.69 |
| 65536 | sequence.masked.text | array | 262121.43 | 8994.58 |
| 65536 | insert | string | 322.02 | 30.16 |
| 65536 | insert.append | string | 6283.61 | 704.69 |
| 65536 | replace | string | 763.42 | 30.14 |
| 65536 | remove | string | 488.92 | 8.20 |
| 65536 | remove.middle | string | 530.05 | 31.65 |
| 65536 | replace.middle | string | 755.92 | 78.01 |
| 65536 | apply | string | 507.09 | 73.49 |
| 65536 | apply.array | string | 209740.26 | 3553.86 |
| 65536 | concurrent.apply | string | 106338.13 | 2241.77 |
| 65536 | merge | string | 746.76 | 81.02 |
| 65536 | create | string | 580.87 | 17.66 |
| 65536 | value.random | string | 35.93 | 5.43 |
| 65536 | values.range | string | 86.97 | 2.04 |
| 65536 | values.array | string | 203050.69 | 1972.74 |
| 65536 | values.text | string | 39.87 | 4.88 |
| 65536 | sequence.array | string | 184535.77 | 6539.55 |
| 65536 | sequence.text | string | 93.51 | 13.55 |
| 65536 | sequence.edited.text | string | 181.89 | 1.82 |
| 65536 | sequence.masked.text | string | 1919.14 | 103.05 |
| 1048576 | insert | array | 3234848.88 | 110830.11 |
| 1048576 | insert.append | array | 17975098.00 | 541760.75 |
| 1048576 | replace | array | 2878703.33 | 117182.06 |
| 1048576 | remove | array | 6820.33 | 271.96 |
| 1048576 | remove.middle | array | 3982749.86 | 223388.32 |
| 1048576 | replace.middle | array | 3248789.37 | 11331.45 |
| 1048576 | apply | array | 541.03 | 59.03 |
| 1048576 | apply.array | array | 403.33 | 49.22 |
| 1048576 | concurrent.apply | array | 45038442.00 | 2291984.00 |
| 1048576 | merge | array | 2938816.78 | 405745.96 |
| 1048576 | create | array | 2706967.90 | 196648.73 |
| 1048576 | value.random | array | 20.69 | 1.34 |
| 1048576 | values.range | array | 55.94 | 0.65 |
| 1048576 | values.array | array | 3309623.25 | 44616.81 |
| 1048576 | values.text | array | 8234774.75 | 62325.50 |
| 1048576 | sequence.array | array | 3254118.00 | 26937.81 |
| 1048576 | sequence.text | array | 10783143.00 | 199682.67 |
| 1048576 | sequence.edited.text | array | 27799602.50 | 1614472.25 |
| 1048576 | sequence.masked.text | array | 10882347.33 | 190370.17 |
| 1048576 | insert | string | 227.14 | 39.15 |
| 1048576 | insert.append | string | 405410.19 | 14988.07 |
| 1048576 | replace | string | 846.68 | 68.98 |
| 1048576 | remove | string | 538.99 | 25.89 |
| 1048576 | remove.middle | string | 507.92 | 22.13 |
| 1048576 | replace.middle | string | 745.33 | 12.53 |
| 1048576 | apply | string | 527.09 | 22.32 |
| 1048576 | apply.array | string | 3309520.00 | 249233.08 |
| 1048576 | concurrent.apply | string | 1528043.94 | 211492.83 |
| 1048576 | merge | string | 685.26 | 12.63 |
| 1048576 | create | string | 605.82 | 23.82 |
| 1048576 | value.random | string | 27.62 | 5.88 |
| 1048576 | values.range | string | 112.61 | 9.90 |
| 1048576 | values.array | string | 3330911.25 | 91834.50 |
| 1048576 | values.text | string | 35.69 | 2.47 |
| 1048576 | sequence.array | string | 3015413.78 | 133461.19 |
| 1048576 | sequence.text | string | 90.76 | 8.41 |
| 1048576 | sequence.edited.text | string | 183.42 | 6.46 |
| 1048576 | sequence.masked.text | string | 1943.94 | 106.65 |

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

Measured on Node 24.24.0, V8 13.6.233.17-node.66, linux x64, Intel(R) Xeon(R) 6975P-C. Splitting and text assembly are included where required; peer preparation, encoding and explicit JS process garbage collection are outside API timings.
