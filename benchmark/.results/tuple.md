# Tuple benchmarks

2026-12-10T13:00:53.693Z · local run

Arithmetic means of 3 runs. Ordinary Projection versus a static tuple with maxLength. Both contain the same values; replacements preserve the field count.

## Throughput (ops/s)

| Indices | Method / case | Projection | Static tuple | Tuple / Projection |
| ---: | --- | ---: | ---: | ---: |
| 2 | create.empty | 2,261,986 | 1,993,297 | 0.88× |
| 2 | create.sequence | 793,010 | 708,528 | 0.89× |
| 2 | batch.insert | 2,198,383 | 826,326 | 0.38× |
| 2 | replace.random | 1,217,418 | 1,403,976 | 1.15× |
| 2 | apply.replace | 662,520 | 888,270 | 1.34× |
| 2 | apply.duplicate | 1,554,566 | 1,506,363 | 0.97× |
| 2 | merge.duplicate | 1,526,154 | 1,479,607 | 0.97× |
| 2 | length | 63,029,000 | 68,350,300 | 1.08× |
| 2 | value.random | 31,015,406 | 47,262,909 | 1.52× |
| 2 | values | 9,627,643 | 9,316,753 | 0.97× |
| 2 | sequence | 4,554,156 | 2,294,286 | 0.50× |
| 4 | create.empty | 2,179,428 | 2,128,921 | 0.98× |
| 4 | create.sequence | 629,997 | 650,057 | 1.03× |
| 4 | batch.insert | 2,108,598 | 801,220 | 0.38× |
| 4 | replace.random | 1,029,095 | 1,451,609 | 1.41× |
| 4 | apply.replace | 645,517 | 920,274 | 1.43× |
| 4 | apply.duplicate | 1,674,693 | 1,625,878 | 0.97× |
| 4 | merge.duplicate | 1,166,635 | 1,208,450 | 1.04× |
| 4 | length | 34,313,714 | 34,010,947 | 0.99× |
| 4 | value.random | 21,747,783 | 49,898,639 | 2.29× |
| 4 | values | 6,381,142 | 6,739,339 | 1.06× |
| 4 | sequence | 3,940,610 | 2,423,677 | 0.62× |
| 8 | create.empty | 2,440,185 | 2,228,398 | 0.91× |
| 8 | create.sequence | 439,660 | 507,023 | 1.15× |
| 8 | batch.insert | 2,359,882 | 543,787 | 0.23× |
| 8 | replace.random | 997,932 | 1,426,997 | 1.43× |
| 8 | apply.replace | 640,368 | 950,458 | 1.48× |
| 8 | apply.duplicate | 1,634,080 | 1,620,364 | 0.99× |
| 8 | merge.duplicate | 883,624 | 790,116 | 0.89× |
| 8 | length | 35,021,558 | 35,102,832 | 1.00× |
| 8 | value.random | 16,816,157 | 47,114,516 | 2.80× |
| 8 | values | 4,459,703 | 4,946,462 | 1.11× |
| 8 | sequence | 2,416,215 | 1,853,067 | 0.77× |
| 100 | create.empty | 2,225,183 | 2,052,739 | 0.92× |
| 100 | create.sequence | 65,852 | 80,334 | 1.22× |
| 100 | batch.insert | 2,193,091 | 96,284 | 0.04× |
| 100 | replace.random | 986,971 | 1,500,182 | 1.52× |
| 100 | apply.replace | 632,441 | 918,550 | 1.45× |
| 100 | apply.duplicate | 1,573,152 | 1,632,191 | 1.04× |
| 100 | merge.duplicate | 157,084 | 136,389 | 0.87× |
| 100 | length | 34,888,553 | 35,860,564 | 1.03× |
| 100 | value.random | 11,676,482 | 46,848,626 | 4.01× |
| 100 | values | 513,402 | 614,982 | 1.20× |
| 100 | sequence | 174,923 | 175,526 | 1.00× |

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

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. Fixtures are hydrated compacted snapshots after one replacement per field. Each case warms up for ≥25 ms and measures ≥50 ms of API time; mutation bursts restart after 4,096 replacements. Batch insertions use 512 fresh instances per burst, constructed outside timing. Peer authoring, encoding, result checks, destruction and explicit JS process garbage collection are outside API timings. Memory estimates are the increase in live native allocator bytes plus retained JS array slots for one instance, including exercised runtime buffers. Unused WASM capacity, JS object headers and referenced payload objects are excluded.
