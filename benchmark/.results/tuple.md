# Tuple benchmarks

2026-12-30T00:48:48.475Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/52648070772)

Arithmetic means of 3 runs. Ordinary Projection versus a static tuple with maxLength. Both contain the same values; replacements preserve the field count.

## Throughput (ops/s)

| Indices | Method / case | Projection | Static tuple | Tuple / Projection |
| ---: | --- | ---: | ---: | ---: |
| 2 | create.empty | 3,565,637 | 3,468,202 | 0.97× |
| 2 | create.sequence | 1,063,029 | 952,112 | 0.90× |
| 2 | batch.insert | 3,872,765 | 1,316,290 | 0.34× |
| 2 | replace.random | 1,826,336 | 2,405,476 | 1.32× |
| 2 | apply.replace | 944,637 | 1,326,042 | 1.40× |
| 2 | apply.duplicate | 3,096,780 | 2,883,173 | 0.93× |
| 2 | merge.duplicate | 1,988,534 | 1,941,525 | 0.98× |
| 2 | length | 98,395,848 | 97,074,897 | 0.99× |
| 2 | value.random | 41,066,074 | 73,042,635 | 1.78× |
| 2 | values | 13,516,670 | 14,245,356 | 1.05× |
| 2 | sequence | 8,475,712 | 5,363,802 | 0.63× |
| 4 | create.empty | 3,404,179 | 3,347,372 | 0.98× |
| 4 | create.sequence | 804,671 | 815,414 | 1.01× |
| 4 | batch.insert | 4,177,892 | 1,139,296 | 0.27× |
| 4 | replace.random | 1,406,382 | 2,401,560 | 1.71× |
| 4 | apply.replace | 852,122 | 1,364,487 | 1.60× |
| 4 | apply.duplicate | 3,146,881 | 2,890,930 | 0.92× |
| 4 | merge.duplicate | 1,682,476 | 1,605,417 | 0.95× |
| 4 | length | 99,845,311 | 101,705,588 | 1.02× |
| 4 | value.random | 31,653,844 | 72,901,477 | 2.30× |
| 4 | values | 9,824,280 | 10,062,315 | 1.02× |
| 4 | sequence | 5,832,702 | 3,859,245 | 0.66× |
| 8 | create.empty | 3,432,453 | 3,394,311 | 0.99× |
| 8 | create.sequence | 570,601 | 630,451 | 1.10× |
| 8 | batch.insert | 3,905,696 | 843,876 | 0.22× |
| 8 | replace.random | 1,273,179 | 2,286,802 | 1.80× |
| 8 | apply.replace | 828,383 | 1,397,278 | 1.69× |
| 8 | apply.duplicate | 3,049,787 | 2,916,708 | 0.96× |
| 8 | merge.duplicate | 1,197,887 | 1,076,883 | 0.90× |
| 8 | length | 101,509,269 | 102,752,366 | 1.01× |
| 8 | value.random | 25,422,234 | 71,695,412 | 2.82× |
| 8 | values | 6,742,602 | 6,692,126 | 0.99× |
| 8 | sequence | 3,615,366 | 3,330,764 | 0.92× |
| 100 | create.empty | 3,500,277 | 3,199,977 | 0.91× |
| 100 | create.sequence | 95,729 | 108,050 | 1.13× |
| 100 | batch.insert | 4,105,615 | 134,973 | 0.03× |
| 100 | replace.random | 1,314,531 | 2,264,226 | 1.72× |
| 100 | apply.replace | 865,847 | 1,450,956 | 1.68× |
| 100 | apply.duplicate | 2,867,390 | 2,858,708 | 1.00× |
| 100 | merge.duplicate | 209,833 | 173,525 | 0.83× |
| 100 | length | 100,716,982 | 100,226,539 | 1.00× |
| 100 | value.random | 17,823,789 | 68,586,671 | 3.85× |
| 100 | values | 736,415 | 828,503 | 1.13× |
| 100 | sequence | 246,923 | 253,988 | 1.03× |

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

Measured on Node 24.24.0, V8 13.6.233.17-node.66, linux x64, AMD EPYC 9V74 80-Core Processor. Fixtures are hydrated compacted snapshots after one replacement per field. Each case warms up for ≥25 ms and measures ≥50 ms of API time; mutation bursts restart after 4,096 replacements. Batch insertions use 512 fresh instances per burst, constructed outside timing. Peer authoring, encoding, result checks, destruction and explicit JS process garbage collection are outside API timings. Memory estimates are the increase in live native allocator bytes plus retained JS array slots for one instance, including exercised runtime buffers. Unused WASM capacity, JS object headers and referenced payload objects are excluded.
