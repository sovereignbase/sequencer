# Tuple benchmarks

2026-11-29T08:34:51.797Z · local run

Arithmetic means of 5 runs. Ordinary Projection versus a static tuple with maxLength. Both contain the same values; replacements preserve the field count.

## Throughput (ops/s)

| Indices | Method / case | Projection | Static tuple | Tuple / Projection |
| ---: | --- | ---: | ---: | ---: |
| 2 | create.empty | 2,673,527 | 2,145,486 | 0.80× |
| 2 | create.sequence | 712,454 | 721,585 | 1.01× |
| 2 | batch.insert | 1,942,615 | 846,403 | 0.44× |
| 2 | replace.random | 1,056,229 | 1,162,887 | 1.10× |
| 2 | apply.replace | 624,453 | 578,211 | 0.93× |
| 2 | apply.duplicate | 1,340,004 | 1,311,003 | 0.98× |
| 2 | merge.duplicate | 691,217 | 813,232 | 1.18× |
| 2 | length | 126,885,478 | 131,649,755 | 1.04× |
| 2 | value.random | 31,131,834 | 50,807,067 | 1.63× |
| 2 | values | 10,917,273 | 10,957,233 | 1.00× |
| 2 | sequence | 2,976,462 | 2,764,314 | 0.93× |
| 4 | create.empty | 2,392,471 | 2,306,318 | 0.96× |
| 4 | create.sequence | 621,153 | 502,241 | 0.81× |
| 4 | batch.insert | 2,101,084 | 714,159 | 0.34× |
| 4 | replace.random | 890,098 | 1,068,212 | 1.20× |
| 4 | apply.replace | 552,643 | 635,779 | 1.15× |
| 4 | apply.duplicate | 1,141,103 | 1,225,384 | 1.07× |
| 4 | merge.duplicate | 537,591 | 605,691 | 1.13× |
| 4 | length | 34,817,419 | 35,438,314 | 1.02× |
| 4 | value.random | 21,387,330 | 47,758,792 | 2.23× |
| 4 | values | 5,874,869 | 5,866,487 | 1.00× |
| 4 | sequence | 2,158,063 | 2,025,136 | 0.94× |
| 8 | create.empty | 2,418,507 | 2,176,276 | 0.90× |
| 8 | create.sequence | 381,906 | 397,711 | 1.04× |
| 8 | batch.insert | 2,118,057 | 519,992 | 0.25× |
| 8 | replace.random | 901,866 | 1,108,952 | 1.23× |
| 8 | apply.replace | 518,706 | 555,004 | 1.07× |
| 8 | apply.duplicate | 828,441 | 787,432 | 0.95× |
| 8 | merge.duplicate | 338,903 | 580,992 | 1.71× |
| 8 | length | 34,201,417 | 32,088,235 | 0.94× |
| 8 | value.random | 16,202,755 | 43,484,352 | 2.68× |
| 8 | values | 3,757,053 | 3,298,686 | 0.88× |
| 8 | sequence | 1,264,480 | 1,266,362 | 1.00× |
| 100 | create.empty | 2,136,706 | 2,015,984 | 0.94× |
| 100 | create.sequence | 59,252 | 74,805 | 1.26× |
| 100 | batch.insert | 1,951,072 | 95,840 | 0.05× |
| 100 | replace.random | 810,958 | 1,146,848 | 1.41× |
| 100 | apply.replace | 548,931 | 591,828 | 1.08× |
| 100 | apply.duplicate | 918,411 | 1,044,621 | 1.14× |
| 100 | merge.duplicate | 83,557 | 96,818 | 1.16× |
| 100 | length | 34,801,363 | 37,065,511 | 1.07× |
| 100 | value.random | 11,405,805 | 45,725,173 | 4.01× |
| 100 | values | 444,182 | 564,710 | 1.27× |
| 100 | sequence | 164,346 | 153,611 | 0.93× |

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
