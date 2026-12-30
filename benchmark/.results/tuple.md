# Tuple benchmarks

2026-12-30T01:59:29.265Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/52658166918)

Arithmetic means of 3 runs. Ordinary Projection versus a static tuple with maxLength. Both contain the same values; replacements preserve the field count.

## Throughput (ops/s)

| Indices | Method / case | Projection | Static tuple | Tuple / Projection |
| ---: | --- | ---: | ---: | ---: |
| 2 | create.empty | 2,849,707 | 2,695,544 | 0.95× |
| 2 | create.sequence | 805,130 | 727,658 | 0.90× |
| 2 | batch.insert | 2,644,240 | 921,889 | 0.35× |
| 2 | replace.random | 1,319,441 | 1,319,516 | 1.00× |
| 2 | apply.replace | 753,267 | 1,043,667 | 1.39× |
| 2 | apply.duplicate | 1,865,048 | 1,807,166 | 0.97× |
| 2 | merge.duplicate | 1,398,689 | 1,453,686 | 1.04× |
| 2 | length | 76,519,299 | 77,273,824 | 1.01× |
| 2 | value.random | 35,344,407 | 56,980,375 | 1.61× |
| 2 | values | 11,442,967 | 11,420,121 | 1.00× |
| 2 | sequence | 6,645,676 | 3,717,728 | 0.56× |
| 4 | create.empty | 2,694,715 | 2,558,726 | 0.95× |
| 4 | create.sequence | 636,103 | 638,455 | 1.00× |
| 4 | batch.insert | 3,004,907 | 801,900 | 0.27× |
| 4 | replace.random | 1,008,487 | 1,564,544 | 1.55× |
| 4 | apply.replace | 709,948 | 1,004,258 | 1.41× |
| 4 | apply.duplicate | 1,979,522 | 1,678,350 | 0.85× |
| 4 | merge.duplicate | 1,139,185 | 1,166,576 | 1.02× |
| 4 | length | 41,534,008 | 40,471,396 | 0.97× |
| 4 | value.random | 26,026,803 | 59,055,180 | 2.27× |
| 4 | values | 7,640,426 | 8,023,549 | 1.05× |
| 4 | sequence | 4,740,742 | 2,849,378 | 0.60× |
| 8 | create.empty | 2,674,146 | 2,627,773 | 0.98× |
| 8 | create.sequence | 464,486 | 492,365 | 1.06× |
| 8 | batch.insert | 2,776,323 | 600,315 | 0.22× |
| 8 | replace.random | 1,076,767 | 1,556,076 | 1.45× |
| 8 | apply.replace | 705,824 | 1,053,399 | 1.49× |
| 8 | apply.duplicate | 1,866,774 | 1,784,564 | 0.96× |
| 8 | merge.duplicate | 811,091 | 800,738 | 0.99× |
| 8 | length | 42,077,936 | 41,285,611 | 0.98× |
| 8 | value.random | 19,288,930 | 58,337,793 | 3.02× |
| 8 | values | 5,290,479 | 5,573,622 | 1.05× |
| 8 | sequence | 3,095,730 | 2,295,160 | 0.74× |
| 100 | create.empty | 2,660,279 | 2,496,249 | 0.94× |
| 100 | create.sequence | 81,334 | 84,280 | 1.04× |
| 100 | batch.insert | 2,908,035 | 103,329 | 0.04× |
| 100 | replace.random | 997,301 | 1,578,395 | 1.58× |
| 100 | apply.replace | 700,276 | 1,088,753 | 1.55× |
| 100 | apply.duplicate | 1,862,105 | 1,727,034 | 0.93× |
| 100 | merge.duplicate | 158,752 | 135,984 | 0.86× |
| 100 | length | 40,352,486 | 43,364,185 | 1.07× |
| 100 | value.random | 14,176,722 | 59,146,511 | 4.17× |
| 100 | values | 604,790 | 720,144 | 1.19× |
| 100 | sequence | 194,202 | 215,833 | 1.11× |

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
