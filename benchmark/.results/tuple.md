# Tuple benchmarks

2026-11-29T19:36:03.042Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/46301380551)

Arithmetic means of 3 runs. Ordinary Projection versus a static tuple with maxLength. Both contain the same values; replacements preserve the field count.

## Throughput (ops/s)

| Indices | Method / case | Projection | Static tuple | Tuple / Projection |
| ---: | --- | ---: | ---: | ---: |
| 2 | create.empty | 4,787,689 | 4,756,968 | 0.99× |
| 2 | create.sequence | 1,149,210 | 1,154,966 | 1.01× |
| 2 | batch.insert | 5,815,872 | 2,095,474 | 0.36× |
| 2 | replace.random | 2,137,459 | 2,596,380 | 1.21× |
| 2 | apply.replace | 899,817 | 1,159,687 | 1.29× |
| 2 | apply.duplicate | 3,002,531 | 3,432,210 | 1.14× |
| 2 | merge.duplicate | 2,170,245 | 2,259,425 | 1.04× |
| 2 | length | 142,270,880 | 145,073,326 | 1.02× |
| 2 | value.random | 49,643,256 | 97,035,162 | 1.95× |
| 2 | values | 17,918,591 | 20,411,970 | 1.14× |
| 2 | sequence | 5,900,089 | 6,150,998 | 1.04× |
| 4 | create.empty | 5,080,709 | 4,841,763 | 0.95× |
| 4 | create.sequence | 978,212 | 1,009,957 | 1.03× |
| 4 | batch.insert | 5,972,811 | 1,599,519 | 0.27× |
| 4 | replace.random | 1,724,483 | 3,041,504 | 1.76× |
| 4 | apply.replace | 865,253 | 1,806,622 | 2.09× |
| 4 | apply.duplicate | 3,604,344 | 3,397,184 | 0.94× |
| 4 | merge.duplicate | 1,538,751 | 1,527,436 | 0.99× |
| 4 | length | 152,184,073 | 144,028,565 | 0.95× |
| 4 | value.random | 38,570,899 | 104,971,099 | 2.72× |
| 4 | values | 14,305,619 | 14,781,236 | 1.03× |
| 4 | sequence | 5,046,364 | 5,620,259 | 1.11× |
| 8 | create.empty | 5,215,317 | 4,727,974 | 0.91× |
| 8 | create.sequence | 674,665 | 752,709 | 1.12× |
| 8 | batch.insert | 6,122,453 | 1,147,201 | 0.19× |
| 8 | replace.random | 1,389,334 | 2,471,270 | 1.78× |
| 8 | apply.replace | 849,078 | 1,618,427 | 1.91× |
| 8 | apply.duplicate | 3,274,325 | 3,458,885 | 1.06× |
| 8 | merge.duplicate | 865,024 | 946,111 | 1.09× |
| 8 | length | 68,080,561 | 68,428,317 | 1.01× |
| 8 | value.random | 30,652,542 | 107,290,148 | 3.50× |
| 8 | values | 8,646,701 | 9,525,850 | 1.10× |
| 8 | sequence | 3,877,435 | 3,661,454 | 0.94× |
| 100 | create.empty | 5,090,886 | 4,623,857 | 0.91× |
| 100 | create.sequence | 129,116 | 142,777 | 1.11× |
| 100 | batch.insert | 5,888,930 | 179,134 | 0.03× |
| 100 | replace.random | 1,235,992 | 2,416,335 | 1.95× |
| 100 | apply.replace | 814,933 | 1,679,229 | 2.06× |
| 100 | apply.duplicate | 2,651,370 | 2,503,659 | 0.94× |
| 100 | merge.duplicate | 156,650 | 158,656 | 1.01× |
| 100 | length | 65,247,456 | 68,149,486 | 1.04× |
| 100 | value.random | 20,018,276 | 104,397,413 | 5.22× |
| 100 | values | 898,129 | 1,109,056 | 1.23× |
| 100 | sequence | 271,951 | 301,022 | 1.11× |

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

Measured on Node 24.22.3, V8 13.6.233.17-node.63, linux x64, AMD EPYC 9V45 96-Core Processor. Fixtures are hydrated compacted snapshots after one replacement per field. Each case warms up for ≥25 ms and measures ≥50 ms of API time; mutation bursts restart after 4,096 replacements. Batch insertions use 512 fresh instances per burst, constructed outside timing. Peer authoring, encoding, result checks, destruction and explicit JS process garbage collection are outside API timings. Memory estimates are the increase in live native allocator bytes plus retained JS array slots for one instance, including exercised runtime buffers. Unused WASM capacity, JS object headers and referenced payload objects are excluded.
