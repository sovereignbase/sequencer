# Tuple benchmarks

2026-12-12T17:47:54.716Z · local run

Arithmetic means of 3 runs. Ordinary Projection versus a static tuple with maxLength. Both contain the same values; replacements preserve the field count.

## Throughput (ops/s)

| Indices | Method / case | Projection | Static tuple | Tuple / Projection |
| ---: | --- | ---: | ---: | ---: |
| 2 | create.empty | 1,990,850 | 1,923,944 | 0.97× |
| 2 | create.sequence | 742,471 | 707,269 | 0.95× |
| 2 | batch.insert | 1,414,509 | 705,816 | 0.50× |
| 2 | replace.random | 1,080,700 | 999,359 | 0.92× |
| 2 | apply.replace | 468,031 | 733,176 | 1.57× |
| 2 | apply.duplicate | 1,332,996 | 1,253,092 | 0.94× |
| 2 | merge.duplicate | 1,213,256 | 1,212,224 | 1.00× |
| 2 | length | 47,571,029 | 40,314,741 | 0.85× |
| 2 | value.random | 21,476,483 | 33,918,186 | 1.58× |
| 2 | values | 7,398,371 | 6,170,850 | 0.83× |
| 2 | sequence | 3,440,383 | 2,054,253 | 0.60× |
| 4 | create.empty | 1,944,548 | 1,649,819 | 0.85× |
| 4 | create.sequence | 528,156 | 490,758 | 0.93× |
| 4 | batch.insert | 1,514,965 | 673,642 | 0.44× |
| 4 | replace.random | 906,734 | 1,324,280 | 1.46× |
| 4 | apply.replace | 560,171 | 843,565 | 1.51× |
| 4 | apply.duplicate | 1,454,949 | 1,398,706 | 0.96× |
| 4 | merge.duplicate | 1,149,341 | 1,091,758 | 0.95× |
| 4 | length | 62,446,162 | 65,208,135 | 1.04× |
| 4 | value.random | 18,666,467 | 46,019,545 | 2.47× |
| 4 | values | 5,255,504 | 5,945,286 | 1.13× |
| 4 | sequence | 3,062,979 | 1,514,224 | 0.49× |
| 8 | create.empty | 1,631,345 | 1,654,866 | 1.01× |
| 8 | create.sequence | 365,439 | 424,484 | 1.16× |
| 8 | batch.insert | 1,882,618 | 435,373 | 0.23× |
| 8 | replace.random | 805,339 | 1,063,418 | 1.32× |
| 8 | apply.replace | 469,159 | 794,977 | 1.69× |
| 8 | apply.duplicate | 1,178,409 | 1,248,603 | 1.06× |
| 8 | merge.duplicate | 670,234 | 692,050 | 1.03× |
| 8 | length | 27,244,736 | 27,320,528 | 1.00× |
| 8 | value.random | 13,215,202 | 45,285,664 | 3.43× |
| 8 | values | 3,583,124 | 3,908,290 | 1.09× |
| 8 | sequence | 1,963,816 | 1,540,591 | 0.78× |
| 100 | create.empty | 1,951,332 | 1,854,037 | 0.95× |
| 100 | create.sequence | 56,820 | 76,472 | 1.35× |
| 100 | batch.insert | 2,089,436 | 88,930 | 0.04× |
| 100 | replace.random | 958,009 | 1,253,459 | 1.31× |
| 100 | apply.replace | 623,300 | 900,192 | 1.44× |
| 100 | apply.duplicate | 1,545,510 | 1,490,936 | 0.96× |
| 100 | merge.duplicate | 144,654 | 126,158 | 0.87× |
| 100 | length | 30,809,904 | 31,626,685 | 1.03× |
| 100 | value.random | 9,984,433 | 43,102,721 | 4.32× |
| 100 | values | 460,940 | 568,232 | 1.23× |
| 100 | sequence | 157,984 | 160,245 | 1.01× |

## Memory and encoded size

| Indices | Mode | Estimated allocated memory (KiB) | MessagePack (KiB) | MessagePack + gzip (KiB) |
| ---: | --- | ---: | ---: | ---: |
| 2 | Projection | 0.63 | 0.03 | 0.04 |
| 2 | Static tuple | 0.68 | 0.04 | 0.05 |
| 4 | Projection | 1.33 | 0.06 | 0.05 |
| 4 | Static tuple | 0.90 | 0.06 | 0.07 |
| 8 | Projection | 2.17 | 0.12 | 0.08 |
| 8 | Static tuple | 1.34 | 0.10 | 0.09 |
| 100 | Projection | 20.08 | 0.67 | 0.57 |
| 100 | Static tuple | 11.29 | 0.51 | 0.35 |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. Fixtures are hydrated compacted snapshots after one replacement per field. Each case warms up for ≥25 ms and measures ≥50 ms of API time; mutation bursts restart after 4,096 replacements. Batch insertions use 512 fresh instances per burst, constructed outside timing. Peer authoring, encoding, result checks, destruction and explicit JS process garbage collection are outside API timings. Memory estimates include live native allocations, exercised runtime buffers and JS array slots, including Footage arrays, for one instance. Referenced payload contents, unused WASM capacity and JS object headers are excluded.
