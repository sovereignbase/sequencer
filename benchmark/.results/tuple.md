# Tuple benchmarks

2026-12-30T02:38:48.492Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/52663574474)

Arithmetic means of 3 runs. Ordinary Projection versus a static tuple with maxLength. Both contain the same values; replacements preserve the field count.

## Throughput (ops/s)

| Indices | Method / case | Projection | Static tuple | Tuple / Projection |
| ---: | --- | ---: | ---: | ---: |
| 2 | create.empty | 2,706,178 | 2,593,260 | 0.96× |
| 2 | create.sequence | 825,085 | 726,529 | 0.88× |
| 2 | batch.insert | 2,640,926 | 946,261 | 0.36× |
| 2 | replace.random | 1,402,710 | 1,597,718 | 1.14× |
| 2 | apply.replace | 746,029 | 1,018,930 | 1.37× |
| 2 | apply.duplicate | 1,869,316 | 1,848,282 | 0.99× |
| 2 | merge.duplicate | 1,503,674 | 1,421,714 | 0.95× |
| 2 | length | 77,474,357 | 76,307,204 | 0.98× |
| 2 | value.random | 33,729,140 | 58,752,605 | 1.74× |
| 2 | values | 11,787,630 | 11,735,211 | 1.00× |
| 2 | sequence | 6,126,683 | 3,427,626 | 0.56× |
| 4 | create.empty | 2,607,616 | 2,647,958 | 1.02× |
| 4 | create.sequence | 629,013 | 640,629 | 1.02× |
| 4 | batch.insert | 3,036,904 | 806,723 | 0.27× |
| 4 | replace.random | 1,128,165 | 1,617,053 | 1.43× |
| 4 | apply.replace | 705,630 | 1,031,031 | 1.46× |
| 4 | apply.duplicate | 2,011,993 | 1,800,006 | 0.89× |
| 4 | merge.duplicate | 1,162,477 | 1,092,549 | 0.94× |
| 4 | length | 40,890,057 | 40,461,213 | 0.99× |
| 4 | value.random | 25,791,358 | 58,868,639 | 2.28× |
| 4 | values | 7,135,527 | 7,945,256 | 1.11× |
| 4 | sequence | 4,795,268 | 3,002,119 | 0.63× |
| 8 | create.empty | 2,717,427 | 2,559,382 | 0.94× |
| 8 | create.sequence | 454,731 | 489,303 | 1.08× |
| 8 | batch.insert | 2,862,901 | 582,198 | 0.20× |
| 8 | replace.random | 968,116 | 1,612,086 | 1.67× |
| 8 | apply.replace | 677,666 | 1,053,310 | 1.55× |
| 8 | apply.duplicate | 1,964,924 | 1,813,925 | 0.92× |
| 8 | merge.duplicate | 834,644 | 798,713 | 0.96× |
| 8 | length | 42,092,175 | 41,894,439 | 1.00× |
| 8 | value.random | 19,347,316 | 56,535,540 | 2.92× |
| 8 | values | 4,987,545 | 5,271,250 | 1.06× |
| 8 | sequence | 3,052,498 | 2,056,888 | 0.67× |
| 100 | create.empty | 2,563,757 | 2,341,638 | 0.91× |
| 100 | create.sequence | 80,373 | 84,084 | 1.05× |
| 100 | batch.insert | 2,862,539 | 101,891 | 0.04× |
| 100 | replace.random | 1,081,930 | 1,507,297 | 1.39× |
| 100 | apply.replace | 683,746 | 1,057,330 | 1.55× |
| 100 | apply.duplicate | 1,721,964 | 1,733,246 | 1.01× |
| 100 | merge.duplicate | 162,442 | 124,999 | 0.77× |
| 100 | length | 42,772,945 | 42,786,534 | 1.00× |
| 100 | value.random | 14,094,121 | 58,676,697 | 4.16× |
| 100 | values | 607,268 | 715,470 | 1.18× |
| 100 | sequence | 179,761 | 210,650 | 1.17× |

## Memory and encoded size

| Indices | Mode | Estimated allocated memory (MiB) | MessagePack (KiB) | MessagePack + gzip (KiB) |
| ---: | --- | ---: | ---: | ---: |
| 2 | Projection | 0.0006 | 0.03 | 0.04 |
| 2 | Static tuple | 0.0007 | 0.04 | 0.05 |
| 4 | Projection | 0.0013 | 0.06 | 0.05 |
| 4 | Static tuple | 0.0009 | 0.06 | 0.07 |
| 8 | Projection | 0.0021 | 0.12 | 0.08 |
| 8 | Static tuple | 0.0013 | 0.10 | 0.09 |
| 100 | Projection | 0.0196 | 0.67 | 0.57 |
| 100 | Static tuple | 0.0110 | 0.51 | 0.35 |

Measured on Node 24.24.0, V8 13.6.233.17-node.66, linux x64, AMD EPYC 7763 64-Core Processor. Fixtures are hydrated compacted snapshots after one replacement per field. Each case warms up for ≥25 ms and measures ≥50 ms of API time; mutation bursts restart after 4,096 replacements. Batch insertions use 512 fresh instances per burst, constructed outside timing. Peer authoring, encoding, result checks, destruction and explicit JS process garbage collection are outside API timings. Memory estimates are the increase in live native allocator bytes plus retained JS array slots for one instance, including exercised runtime buffers. Unused WASM capacity, JS object headers and referenced payload objects are excluded.
