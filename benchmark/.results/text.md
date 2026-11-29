# Large string benchmarks

2026-11-29T09:10:53.894Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/46245647538)

3 runs; times are median ns/call. IQR is Q3 minus Q1.

| UTF-16 code units | Operation | Representation | Median ns | IQR ns |
| ---: | --- | --- | ---: | ---: |
| 1024 | insert | array | 1031.31 | 73.88 |
| 1024 | insert.append | array | 10193.13 | 1996.82 |
| 1024 | replace | array | 1691.43 | 116.59 |
| 1024 | remove | array | 574.51 | 32.36 |
| 1024 | remove.middle | array | 1278.51 | 167.53 |
| 1024 | replace.middle | array | 1450.32 | 180.69 |
| 1024 | apply | array | 497.76 | 36.96 |
| 1024 | apply.array | array | 338.03 | 43.02 |
| 1024 | concurrent.apply | array | 31241.38 | 702.01 |
| 1024 | merge | array | 1471.24 | 180.42 |
| 1024 | create | array | 1761.79 | 89.10 |
| 1024 | value.random | array | 25.54 | 5.20 |
| 1024 | values.range | array | 57.76 | 15.70 |
| 1024 | values.array | array | 652.33 | 193.23 |
| 1024 | values.text | array | 6754.51 | 234.33 |
| 1024 | sequence.array | array | 731.43 | 119.44 |
| 1024 | sequence.text | array | 3930.92 | 99.78 |
| 1024 | sequence.edited.text | array | 3980.81 | 97.76 |
| 1024 | sequence.masked.text | array | 5308.68 | 125.13 |
| 1024 | insert | string | 269.41 | 33.57 |
| 1024 | insert.append | string | 1986.30 | 207.49 |
| 1024 | replace | string | 885.14 | 101.06 |
| 1024 | remove | string | 546.14 | 27.37 |
| 1024 | remove.middle | string | 558.95 | 4.14 |
| 1024 | replace.middle | string | 804.98 | 28.56 |
| 1024 | apply | string | 465.62 | 106.65 |
| 1024 | apply.array | string | 1142.04 | 153.12 |
| 1024 | concurrent.apply | string | 1852.80 | 125.86 |
| 1024 | merge | string | 756.39 | 162.46 |
| 1024 | create | string | 799.57 | 65.22 |
| 1024 | value.random | string | 37.36 | 1.32 |
| 1024 | values.range | string | 82.41 | 1.56 |
| 1024 | values.array | string | 757.28 | 129.97 |
| 1024 | values.text | string | 39.00 | 0.68 |
| 1024 | sequence.array | string | 937.20 | 75.13 |
| 1024 | sequence.text | string | 100.24 | 14.12 |
| 1024 | sequence.edited.text | string | 192.40 | 13.97 |
| 1024 | sequence.masked.text | string | 2141.91 | 181.96 |
| 65536 | insert | array | 196283.02 | 12494.62 |
| 65536 | insert.append | array | 852168.90 | 51865.47 |
| 65536 | replace | array | 200399.24 | 13458.26 |
| 65536 | remove | array | 1123.23 | 48.53 |
| 65536 | remove.middle | array | 210719.42 | 13466.75 |
| 65536 | replace.middle | array | 208097.03 | 9338.18 |
| 65536 | apply | array | 479.20 | 44.38 |
| 65536 | apply.array | array | 366.92 | 33.07 |
| 65536 | concurrent.apply | array | 2392225.64 | 117229.61 |
| 65536 | merge | array | 201987.59 | 4879.36 |
| 65536 | create | array | 200780.55 | 7085.47 |
| 65536 | value.random | array | 27.45 | 4.99 |
| 65536 | values.range | array | 91.08 | 27.86 |
| 65536 | values.array | array | 208574.22 | 903.36 |
| 65536 | values.text | array | 520556.24 | 3121.71 |
| 65536 | sequence.array | array | 207891.28 | 13144.87 |
| 65536 | sequence.text | array | 298681.29 | 31361.31 |
| 65536 | sequence.edited.text | array | 287578.92 | 71051.22 |
| 65536 | sequence.masked.text | array | 275663.20 | 8916.18 |
| 65536 | insert | string | 231.93 | 60.19 |
| 65536 | insert.append | string | 8055.17 | 309.90 |
| 65536 | replace | string | 970.53 | 116.67 |
| 65536 | remove | string | 528.10 | 13.68 |
| 65536 | remove.middle | string | 563.15 | 1.88 |
| 65536 | replace.middle | string | 796.55 | 26.52 |
| 65536 | apply | string | 484.23 | 47.30 |
| 65536 | apply.array | string | 199310.95 | 5161.04 |
| 65536 | concurrent.apply | string | 107571.59 | 5265.31 |
| 65536 | merge | string | 693.15 | 24.43 |
| 65536 | create | string | 808.35 | 86.55 |
| 65536 | value.random | string | 35.79 | 10.45 |
| 65536 | values.range | string | 84.63 | 3.54 |
| 65536 | values.array | string | 200563.43 | 3851.81 |
| 65536 | values.text | string | 39.66 | 2.16 |
| 65536 | sequence.array | string | 199409.34 | 3416.92 |
| 65536 | sequence.text | string | 106.67 | 18.31 |
| 65536 | sequence.edited.text | string | 187.42 | 2.71 |
| 65536 | sequence.masked.text | string | 2050.29 | 80.33 |
| 1048576 | insert | array | 3394257.75 | 5936.69 |
| 1048576 | insert.append | array | 20069768.50 | 321040.75 |
| 1048576 | replace | array | 3383815.25 | 22304.88 |
| 1048576 | remove | array | 7017.39 | 135.09 |
| 1048576 | remove.middle | array | 4424576.00 | 120693.17 |
| 1048576 | replace.middle | array | 3646480.29 | 44396.79 |
| 1048576 | apply | array | 629.71 | 23.53 |
| 1048576 | apply.array | array | 353.22 | 51.86 |
| 1048576 | concurrent.apply | array | 50814294.00 | 725916.00 |
| 1048576 | merge | array | 3244686.62 | 30104.81 |
| 1048576 | create | array | 2976013.33 | 22336.78 |
| 1048576 | value.random | array | 34.11 | 2.89 |
| 1048576 | values.range | array | 57.60 | 3.18 |
| 1048576 | values.array | array | 3432210.75 | 108686.14 |
| 1048576 | values.text | array | 8792216.00 | 253789.67 |
| 1048576 | sequence.array | array | 3483020.63 | 128959.77 |
| 1048576 | sequence.text | array | 29279438.50 | 5409489.25 |
| 1048576 | sequence.edited.text | array | 29921293.50 | 5613133.50 |
| 1048576 | sequence.masked.text | array | 29420931.50 | 5085671.75 |
| 1048576 | insert | string | 278.31 | 9.21 |
| 1048576 | insert.append | string | 425300.72 | 20842.79 |
| 1048576 | replace | string | 1015.10 | 137.76 |
| 1048576 | remove | string | 607.51 | 72.72 |
| 1048576 | remove.middle | string | 622.43 | 4.86 |
| 1048576 | replace.middle | string | 879.29 | 1.49 |
| 1048576 | apply | string | 581.87 | 27.36 |
| 1048576 | apply.array | string | 3407218.75 | 66560.63 |
| 1048576 | concurrent.apply | string | 1641172.62 | 35389.94 |
| 1048576 | merge | string | 691.81 | 40.25 |
| 1048576 | create | string | 802.19 | 47.56 |
| 1048576 | value.random | string | 35.34 | 4.46 |
| 1048576 | values.range | string | 91.77 | 3.55 |
| 1048576 | values.array | string | 3253104.50 | 18047.81 |
| 1048576 | values.text | string | 36.81 | 0.73 |
| 1048576 | sequence.array | string | 3219758.50 | 48867.06 |
| 1048576 | sequence.text | string | 104.15 | 9.77 |
| 1048576 | sequence.edited.text | string | 187.17 | 2.91 |
| 1048576 | sequence.masked.text | string | 2022.00 | 32.80 |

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

Measured on Node 24.22.3, V8 13.6.233.17-node.63, linux x64, Intel(R) Xeon(R) 6975P-C. Splitting and text assembly are included where required; peer preparation, encoding and explicit JS process garbage collection are outside API timings.
