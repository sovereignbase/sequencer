# Large string benchmarks

2026-12-12T15:37:12.655Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/48991815778)

3 runs; times are median ns/call. IQR is Q3 minus Q1.

| UTF-16 code units | Operation | Representation | Median ns | IQR ns |
| ---: | --- | --- | ---: | ---: |
| 1024 | insert | array | 1341.25 | 242.25 |
| 1024 | insert.append | array | 14432.14 | 2559.46 |
| 1024 | replace | array | 2373.23 | 18.72 |
| 1024 | remove | array | 1039.53 | 148.28 |
| 1024 | remove.middle | array | 1470.40 | 124.53 |
| 1024 | replace.middle | array | 1719.10 | 53.27 |
| 1024 | apply | array | 995.24 | 83.44 |
| 1024 | apply.array | array | 596.27 | 65.18 |
| 1024 | concurrent.apply | array | 42692.03 | 1003.15 |
| 1024 | merge | array | 2105.70 | 245.86 |
| 1024 | create | array | 1862.75 | 342.28 |
| 1024 | value.random | array | 40.01 | 6.56 |
| 1024 | values.range | array | 92.69 | 3.64 |
| 1024 | values.array | array | 798.69 | 132.93 |
| 1024 | values.text | array | 9346.05 | 123.23 |
| 1024 | sequence.array | array | 960.32 | 24.75 |
| 1024 | sequence.text | array | 6928.41 | 574.93 |
| 1024 | sequence.edited.text | array | 6381.54 | 97.18 |
| 1024 | sequence.masked.text | array | 8569.54 | 892.83 |
| 1024 | insert | string | 518.40 | 32.96 |
| 1024 | insert.append | string | 2960.36 | 351.53 |
| 1024 | replace | string | 1492.90 | 152.18 |
| 1024 | remove | string | 873.84 | 61.28 |
| 1024 | remove.middle | string | 879.00 | 18.89 |
| 1024 | replace.middle | string | 1199.68 | 206.47 |
| 1024 | apply | string | 964.44 | 75.43 |
| 1024 | apply.array | string | 1481.42 | 105.83 |
| 1024 | concurrent.apply | string | 3095.12 | 66.99 |
| 1024 | merge | string | 1171.74 | 144.46 |
| 1024 | create | string | 992.92 | 105.81 |
| 1024 | value.random | string | 53.76 | 8.00 |
| 1024 | values.range | string | 108.85 | 7.11 |
| 1024 | values.array | string | 1029.08 | 147.62 |
| 1024 | values.text | string | 53.38 | 24.50 |
| 1024 | sequence.array | string | 1129.13 | 70.05 |
| 1024 | sequence.text | string | 180.26 | 26.53 |
| 1024 | sequence.edited.text | string | 377.29 | 6.31 |
| 1024 | sequence.masked.text | string | 2798.01 | 123.26 |
| 65536 | insert | array | 279093.66 | 21853.83 |
| 65536 | insert.append | array | 1133952.09 | 18964.19 |
| 65536 | replace | array | 365331.91 | 22402.29 |
| 65536 | remove | array | 2813.60 | 81.03 |
| 65536 | remove.middle | array | 310308.11 | 21169.92 |
| 65536 | replace.middle | array | 313034.66 | 14777.47 |
| 65536 | apply | array | 1041.82 | 103.44 |
| 65536 | apply.array | array | 564.85 | 11.48 |
| 65536 | concurrent.apply | array | 4208138.83 | 525842.97 |
| 65536 | merge | array | 283513.26 | 24905.84 |
| 65536 | create | array | 285118.52 | 19882.74 |
| 65536 | value.random | array | 39.33 | 2.36 |
| 65536 | values.range | array | 100.02 | 45.73 |
| 65536 | values.array | array | 237590.77 | 16256.22 |
| 65536 | values.text | array | 740543.91 | 1646.01 |
| 65536 | sequence.array | array | 239355.87 | 13403.03 |
| 65536 | sequence.text | array | 426586.05 | 98867.56 |
| 65536 | sequence.edited.text | array | 424734.42 | 64184.53 |
| 65536 | sequence.masked.text | array | 425353.90 | 195067.86 |
| 65536 | insert | string | 516.57 | 61.06 |
| 65536 | insert.append | string | 10060.47 | 3296.55 |
| 65536 | replace | string | 1561.53 | 37.03 |
| 65536 | remove | string | 865.38 | 75.48 |
| 65536 | remove.middle | string | 888.56 | 46.43 |
| 65536 | replace.middle | string | 1201.15 | 80.37 |
| 65536 | apply | string | 1087.17 | 98.15 |
| 65536 | apply.array | string | 278691.74 | 4184.41 |
| 65536 | concurrent.apply | string | 132159.48 | 1468.13 |
| 65536 | merge | string | 1186.87 | 47.18 |
| 65536 | create | string | 1180.66 | 134.61 |
| 65536 | value.random | string | 49.92 | 7.45 |
| 65536 | values.range | string | 106.45 | 5.88 |
| 65536 | values.array | string | 273578.20 | 2282.29 |
| 65536 | values.text | string | 63.72 | 9.11 |
| 65536 | sequence.array | string | 271748.38 | 2401.55 |
| 65536 | sequence.text | string | 186.96 | 68.43 |
| 65536 | sequence.edited.text | string | 381.19 | 20.79 |
| 65536 | sequence.masked.text | string | 2834.02 | 112.02 |
| 1048576 | insert | array | 4127851.14 | 1483059.32 |
| 1048576 | insert.append | array | 25290479.50 | 34242.00 |
| 1048576 | replace | array | 5114383.80 | 53777.70 |
| 1048576 | remove | array | 7092.11 | 313.23 |
| 1048576 | remove.middle | array | 4698349.83 | 57689.75 |
| 1048576 | replace.middle | array | 4042140.57 | 43975.71 |
| 1048576 | apply | array | 1104.65 | 146.12 |
| 1048576 | apply.array | array | 595.07 | 3.32 |
| 1048576 | concurrent.apply | array | 58824706.00 | 1403006.50 |
| 1048576 | merge | array | 4168984.50 | 29330.85 |
| 1048576 | create | array | 4084003.29 | 22557.57 |
| 1048576 | value.random | array | 47.16 | 8.33 |
| 1048576 | values.range | array | 80.68 | 5.78 |
| 1048576 | values.array | array | 4261089.43 | 35346.07 |
| 1048576 | values.text | array | 12137206.00 | 55357.83 |
| 1048576 | sequence.array | array | 4252639.57 | 36502.71 |
| 1048576 | sequence.text | array | 14591838.00 | 45894.50 |
| 1048576 | sequence.edited.text | array | 35824838.50 | 2450684.50 |
| 1048576 | sequence.masked.text | array | 14553426.00 | 34928.75 |
| 1048576 | insert | string | 512.83 | 24.78 |
| 1048576 | insert.append | string | 465995.13 | 3102.47 |
| 1048576 | replace | string | 1594.14 | 135.56 |
| 1048576 | remove | string | 936.47 | 137.63 |
| 1048576 | remove.middle | string | 793.83 | 41.03 |
| 1048576 | replace.middle | string | 1272.28 | 77.71 |
| 1048576 | apply | string | 1008.90 | 74.62 |
| 1048576 | apply.array | string | 4155800.43 | 30634.38 |
| 1048576 | concurrent.apply | string | 1803286.50 | 7574.11 |
| 1048576 | merge | string | 1136.00 | 25.98 |
| 1048576 | create | string | 950.20 | 64.91 |
| 1048576 | value.random | string | 41.17 | 9.02 |
| 1048576 | values.range | string | 122.34 | 12.12 |
| 1048576 | values.array | string | 4150721.71 | 27188.02 |
| 1048576 | values.text | string | 63.02 | 5.30 |
| 1048576 | sequence.array | string | 4086102.00 | 64901.08 |
| 1048576 | sequence.text | string | 162.64 | 6.64 |
| 1048576 | sequence.edited.text | string | 353.41 | 49.99 |
| 1048576 | sequence.masked.text | string | 2898.53 | 62.30 |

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

Measured on Node 24.22.3, V8 13.6.233.17-node.63, linux x64, AMD EPYC 7763 64-Core Processor. Splitting and text assembly are included where required; peer preparation, encoding and explicit JS process garbage collection are outside API timings.
