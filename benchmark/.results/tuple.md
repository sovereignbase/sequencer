# Tuple benchmarks

2026-11-29T09:10:11.312Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/46245647538)

Arithmetic means of 3 runs. Ordinary Projection versus a static tuple with maxLength. Both contain the same values; replacements preserve the field count.

## Throughput (ops/s)

| Indices | Method / case | Projection | Static tuple | Tuple / Projection |
| ---: | --- | ---: | ---: | ---: |
| 2 | create.empty | 3,935,950 | 3,563,024 | 0.91× |
| 2 | create.sequence | 1,346,121 | 1,177,654 | 0.87× |
| 2 | batch.insert | 4,573,493 | 1,834,588 | 0.40× |
| 2 | replace.random | 1,811,227 | 2,656,751 | 1.47× |
| 2 | apply.replace | 999,848 | 1,193,100 | 1.19× |
| 2 | apply.duplicate | 3,202,420 | 2,703,876 | 0.84× |
| 2 | merge.duplicate | 2,557,918 | 2,671,845 | 1.04× |
| 2 | length | 128,994,995 | 129,453,633 | 1.00× |
| 2 | value.random | 43,304,058 | 85,654,413 | 1.98× |
| 2 | values | 15,092,381 | 14,908,057 | 0.99× |
| 2 | sequence | 5,287,415 | 5,083,670 | 0.96× |
| 4 | create.empty | 3,968,848 | 3,667,096 | 0.92× |
| 4 | create.sequence | 973,219 | 934,060 | 0.96× |
| 4 | batch.insert | 4,495,560 | 1,428,860 | 0.32× |
| 4 | replace.random | 1,423,293 | 2,606,715 | 1.83× |
| 4 | apply.replace | 825,289 | 1,512,504 | 1.83× |
| 4 | apply.duplicate | 3,156,759 | 3,143,580 | 1.00× |
| 4 | merge.duplicate | 1,308,156 | 1,820,198 | 1.39× |
| 4 | length | 65,996,934 | 68,371,653 | 1.04× |
| 4 | value.random | 31,199,625 | 85,500,795 | 2.74× |
| 4 | values | 9,015,875 | 10,058,140 | 1.12× |
| 4 | sequence | 4,559,356 | 4,309,635 | 0.95× |
| 8 | create.empty | 3,929,297 | 3,705,703 | 0.94× |
| 8 | create.sequence | 710,479 | 764,209 | 1.08× |
| 8 | batch.insert | 4,607,400 | 1,053,322 | 0.23× |
| 8 | replace.random | 1,245,630 | 2,160,927 | 1.73× |
| 8 | apply.replace | 855,190 | 1,499,620 | 1.75× |
| 8 | apply.duplicate | 3,061,784 | 3,036,254 | 0.99× |
| 8 | merge.duplicate | 739,472 | 618,899 | 0.84× |
| 8 | length | 68,971,592 | 68,205,496 | 0.99× |
| 8 | value.random | 23,471,377 | 88,490,198 | 3.77× |
| 8 | values | 6,249,512 | 6,519,049 | 1.04× |
| 8 | sequence | 3,273,831 | 3,744,588 | 1.14× |
| 100 | create.empty | 3,880,590 | 3,595,456 | 0.93× |
| 100 | create.sequence | 111,579 | 120,544 | 1.08× |
| 100 | batch.insert | 4,470,579 | 157,039 | 0.04× |
| 100 | replace.random | 1,376,559 | 2,454,439 | 1.78× |
| 100 | apply.replace | 747,041 | 1,503,030 | 2.01× |
| 100 | apply.duplicate | 2,669,131 | 3,132,965 | 1.17× |
| 100 | merge.duplicate | 136,633 | 88,589 | 0.65× |
| 100 | length | 66,159,323 | 67,099,486 | 1.01× |
| 100 | value.random | 16,386,714 | 88,119,067 | 5.38× |
| 100 | values | 657,031 | 782,960 | 1.19× |
| 100 | sequence | 202,516 | 256,239 | 1.27× |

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

Measured on Node 24.22.3, V8 13.6.233.17-node.63, linux x64, Intel(R) Xeon(R) 6975P-C. Fixtures are hydrated compacted snapshots after one replacement per field. Each case warms up for ≥25 ms and measures ≥50 ms of API time; mutation bursts restart after 4,096 replacements. Batch insertions use 512 fresh instances per burst, constructed outside timing. Peer authoring, encoding, result checks, destruction and explicit JS process garbage collection are outside API timings. Memory estimates are the increase in live native allocator bytes plus retained JS array slots for one instance, including exercised runtime buffers. Unused WASM capacity, JS object headers and referenced payload objects are excluded.
