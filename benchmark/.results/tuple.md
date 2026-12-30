# Tuple benchmarks

2026-12-30T01:32:06.037Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/52654515975)

Arithmetic means of 3 runs. Ordinary Projection versus a static tuple with maxLength. Both contain the same values; replacements preserve the field count.

## Throughput (ops/s)

| Indices | Method / case | Projection | Static tuple | Tuple / Projection |
| ---: | --- | ---: | ---: | ---: |
| 2 | create.empty | 3,872,595 | 3,660,078 | 0.95× |
| 2 | create.sequence | 1,456,408 | 1,350,691 | 0.93× |
| 2 | batch.insert | 4,512,962 | 1,825,342 | 0.40× |
| 2 | replace.random | 2,066,439 | 2,654,100 | 1.28× |
| 2 | apply.replace | 1,129,634 | 1,557,847 | 1.38× |
| 2 | apply.duplicate | 3,351,149 | 3,277,324 | 0.98× |
| 2 | merge.duplicate | 2,723,477 | 2,662,265 | 0.98× |
| 2 | length | 77,271,501 | 67,809,918 | 0.88× |
| 2 | value.random | 44,971,090 | 90,291,629 | 2.01× |
| 2 | values | 14,888,057 | 13,796,532 | 0.93× |
| 2 | sequence | 10,080,346 | 5,729,866 | 0.57× |
| 4 | create.empty | 3,872,610 | 3,528,459 | 0.91× |
| 4 | create.sequence | 1,055,072 | 1,092,298 | 1.04× |
| 4 | batch.insert | 4,475,962 | 1,423,318 | 0.32× |
| 4 | replace.random | 1,597,033 | 2,687,914 | 1.68× |
| 4 | apply.replace | 998,633 | 1,676,835 | 1.68× |
| 4 | apply.duplicate | 3,283,319 | 3,268,519 | 1.00× |
| 4 | merge.duplicate | 2,131,260 | 2,086,278 | 0.98× |
| 4 | length | 66,717,430 | 67,626,757 | 1.01× |
| 4 | value.random | 32,337,552 | 88,690,991 | 2.74× |
| 4 | values | 10,093,363 | 10,345,604 | 1.02× |
| 4 | sequence | 7,404,470 | 4,851,865 | 0.66× |
| 8 | create.empty | 3,841,795 | 3,675,385 | 0.96× |
| 8 | create.sequence | 770,066 | 816,027 | 1.06× |
| 8 | batch.insert | 4,528,444 | 1,070,682 | 0.24× |
| 8 | replace.random | 1,492,032 | 2,695,653 | 1.81× |
| 8 | apply.replace | 972,559 | 1,686,463 | 1.73× |
| 8 | apply.duplicate | 3,371,068 | 3,235,429 | 0.96× |
| 8 | merge.duplicate | 1,519,782 | 1,411,802 | 0.93× |
| 8 | length | 67,064,243 | 68,018,948 | 1.01× |
| 8 | value.random | 24,747,855 | 88,511,840 | 3.58× |
| 8 | values | 6,508,456 | 6,822,843 | 1.05× |
| 8 | sequence | 4,521,981 | 3,702,635 | 0.82× |
| 100 | create.empty | 3,881,833 | 3,639,807 | 0.94× |
| 100 | create.sequence | 128,362 | 133,090 | 1.04× |
| 100 | batch.insert | 4,519,686 | 161,551 | 0.04× |
| 100 | replace.random | 1,521,816 | 2,618,818 | 1.72× |
| 100 | apply.replace | 991,866 | 1,675,760 | 1.69× |
| 100 | apply.duplicate | 3,156,679 | 3,292,528 | 1.04× |
| 100 | merge.duplicate | 239,832 | 211,492 | 0.88× |
| 100 | length | 67,140,473 | 67,524,558 | 1.01× |
| 100 | value.random | 16,752,176 | 88,753,314 | 5.30× |
| 100 | values | 769,394 | 869,344 | 1.13× |
| 100 | sequence | 295,611 | 294,545 | 1.00× |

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

Measured on Node 24.24.0, V8 13.6.233.17-node.66, linux x64, Intel(R) Xeon(R) 6975P-C. Fixtures are hydrated compacted snapshots after one replacement per field. Each case warms up for ≥25 ms and measures ≥50 ms of API time; mutation bursts restart after 4,096 replacements. Batch insertions use 512 fresh instances per burst, constructed outside timing. Peer authoring, encoding, result checks, destruction and explicit JS process garbage collection are outside API timings. Memory estimates are the increase in live native allocator bytes plus retained JS array slots for one instance, including exercised runtime buffers. Unused WASM capacity, JS object headers and referenced payload objects are excluded.
