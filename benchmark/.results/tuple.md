# Tuple benchmarks

2026-11-28T15:20:55.787Z · local run

Arithmetic means of 5 runs. Ordinary Projection versus a static tuple with maxLength. Both contain the same values; replacements preserve the field count.

## Throughput (ops/s)

| Indices | Method / case | Projection | Static tuple | Tuple / Projection |
| ---: | --- | ---: | ---: | ---: |
| 2 | create.empty | 2,574,400 | 2,280,699 | 0.89× |
| 2 | create.sequence | 893,421 | 707,126 | 0.79× |
| 2 | batch.insert | 2,311,960 | 908,349 | 0.39× |
| 2 | replace.random | 1,198,667 | 1,440,012 | 1.20× |
| 2 | apply.replace | 664,547 | 868,820 | 1.31× |
| 2 | apply.duplicate | 1,646,223 | 1,641,929 | 1.00× |
| 2 | merge.duplicate | 1,472,953 | 1,503,080 | 1.02× |
| 2 | length | 132,270,971 | 133,797,388 | 1.01× |
| 2 | value.random | 33,881,438 | 53,117,020 | 1.57× |
| 2 | values | 12,919,654 | 12,208,411 | 0.94× |
| 2 | sequence | 2,988,045 | 2,704,533 | 0.91× |
| 4 | create.empty | 2,404,017 | 2,347,087 | 0.98× |
| 4 | create.sequence | 687,327 | 692,609 | 1.01× |
| 4 | batch.insert | 2,169,705 | 756,030 | 0.35× |
| 4 | replace.random | 953,074 | 1,385,590 | 1.45× |
| 4 | apply.replace | 530,739 | 815,545 | 1.54× |
| 4 | apply.duplicate | 1,552,728 | 1,548,131 | 1.00× |
| 4 | merge.duplicate | 1,180,003 | 1,146,686 | 0.97× |
| 4 | length | 32,579,546 | 32,120,422 | 0.99× |
| 4 | value.random | 22,958,798 | 53,275,013 | 2.32× |
| 4 | values | 6,444,007 | 6,788,736 | 1.05× |
| 4 | sequence | 2,492,805 | 2,496,419 | 1.00× |
| 8 | create.empty | 2,483,260 | 2,366,293 | 0.95× |
| 8 | create.sequence | 465,057 | 526,849 | 1.13× |
| 8 | batch.insert | 2,290,606 | 581,964 | 0.25× |
| 8 | replace.random | 909,956 | 1,516,634 | 1.67× |
| 8 | apply.replace | 611,108 | 962,412 | 1.57× |
| 8 | apply.duplicate | 1,590,343 | 1,618,290 | 1.02× |
| 8 | merge.duplicate | 885,842 | 817,922 | 0.92× |
| 8 | length | 31,963,010 | 36,543,700 | 1.14× |
| 8 | value.random | 17,980,097 | 53,964,293 | 3.00× |
| 8 | values | 4,228,151 | 4,707,700 | 1.11× |
| 8 | sequence | 1,636,612 | 1,859,999 | 1.14× |
| 100 | create.empty | 2,301,673 | 2,176,160 | 0.95× |
| 100 | create.sequence | 65,662 | 82,779 | 1.26× |
| 100 | batch.insert | 2,175,481 | 101,864 | 0.05× |
| 100 | replace.random | 965,571 | 1,467,704 | 1.52× |
| 100 | apply.replace | 566,697 | 837,293 | 1.48× |
| 100 | apply.duplicate | 1,437,115 | 1,536,565 | 1.07× |
| 100 | merge.duplicate | 105,705 | 73,293 | 0.69× |
| 100 | length | 35,017,369 | 36,015,209 | 1.03× |
| 100 | value.random | 12,684,253 | 52,402,284 | 4.13× |
| 100 | values | 532,354 | 620,801 | 1.17× |
| 100 | sequence | 172,151 | 184,704 | 1.07× |

## Memory and encoded size

| Indices | Mode | Estimated allocated memory (MiB) | MessagePack (KiB) | MessagePack + gzip (KiB) |
| ---: | --- | ---: | ---: | ---: |
| 2 | Projection | 0.0006 | 0.03 | 0.04 |
| 2 | Static tuple | 0.0007 | 0.04 | 0.05 |
| 4 | Projection | 0.0013 | 0.06 | 0.05 |
| 4 | Static tuple | 0.0009 | 0.06 | 0.07 |
| 8 | Projection | 0.0022 | 0.12 | 0.08 |
| 8 | Static tuple | 0.0013 | 0.10 | 0.09 |
| 100 | Projection | 0.0196 | 0.67 | 0.57 |
| 100 | Static tuple | 0.0110 | 0.51 | 0.35 |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. Fixtures are hydrated compacted snapshots after one replacement per field. Each case warms up for ≥25 ms and measures ≥50 ms of API time; mutation bursts restart after 4,096 replacements. Batch insertions use 512 fresh instances per burst, constructed outside timing. Peer authoring, encoding, result checks, destruction and explicit JS process garbage collection are outside API timings. Memory estimates are the increase in live native allocator bytes plus retained JS array slots for one instance, including exercised runtime buffers. Unused WASM capacity, JS object headers and referenced payload objects are excluded.
