# Tuple benchmarks

2026-12-30T02:51:31.747Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/52665409490)

Arithmetic means of 3 runs. Ordinary Projection versus a static tuple with maxLength. Both contain the same values; replacements preserve the field count.

## Throughput (ops/s)

| Indices | Method / case | Projection | Static tuple | Tuple / Projection |
| ---: | --- | ---: | ---: | ---: |
| 2 | create.empty | 3,581,710 | 3,541,038 | 0.99× |
| 2 | create.sequence | 1,070,638 | 935,635 | 0.87× |
| 2 | batch.insert | 3,558,893 | 1,298,008 | 0.36× |
| 2 | replace.random | 1,698,621 | 2,366,037 | 1.39× |
| 2 | apply.replace | 918,012 | 1,395,330 | 1.52× |
| 2 | apply.duplicate | 2,939,160 | 2,807,674 | 0.96× |
| 2 | merge.duplicate | 2,238,021 | 2,038,860 | 0.91× |
| 2 | length | 58,409,423 | 50,734,534 | 0.87× |
| 2 | value.random | 39,763,054 | 70,975,534 | 1.78× |
| 2 | values | 13,968,441 | 13,132,623 | 0.94× |
| 2 | sequence | 8,156,058 | 5,018,892 | 0.62× |
| 4 | create.empty | 3,662,128 | 3,346,013 | 0.91× |
| 4 | create.sequence | 820,190 | 806,024 | 0.98× |
| 4 | batch.insert | 4,042,152 | 1,115,212 | 0.28× |
| 4 | replace.random | 1,444,281 | 2,418,247 | 1.67× |
| 4 | apply.replace | 889,002 | 1,350,684 | 1.52× |
| 4 | apply.duplicate | 3,090,062 | 2,890,038 | 0.94× |
| 4 | merge.duplicate | 1,665,306 | 1,623,514 | 0.97× |
| 4 | length | 49,247,030 | 49,885,311 | 1.01× |
| 4 | value.random | 31,282,581 | 72,542,879 | 2.32× |
| 4 | values | 9,791,982 | 9,723,555 | 0.99× |
| 4 | sequence | 5,470,798 | 4,238,756 | 0.77× |
| 8 | create.empty | 3,706,606 | 3,311,111 | 0.89× |
| 8 | create.sequence | 574,868 | 615,185 | 1.07× |
| 8 | batch.insert | 3,258,132 | 835,655 | 0.26× |
| 8 | replace.random | 1,280,996 | 2,191,663 | 1.71× |
| 8 | apply.replace | 858,055 | 1,478,637 | 1.72× |
| 8 | apply.duplicate | 2,966,065 | 2,722,473 | 0.92× |
| 8 | merge.duplicate | 1,097,431 | 1,123,739 | 1.02× |
| 8 | length | 49,765,074 | 50,767,765 | 1.02× |
| 8 | value.random | 24,829,304 | 72,271,002 | 2.91× |
| 8 | values | 6,389,772 | 6,672,681 | 1.04× |
| 8 | sequence | 3,643,188 | 3,377,955 | 0.93× |
| 100 | create.empty | 3,469,422 | 3,152,166 | 0.91× |
| 100 | create.sequence | 94,748 | 97,013 | 1.02× |
| 100 | batch.insert | 4,102,509 | 134,296 | 0.03× |
| 100 | replace.random | 1,304,885 | 2,368,305 | 1.81× |
| 100 | apply.replace | 851,342 | 1,462,786 | 1.72× |
| 100 | apply.duplicate | 2,869,688 | 2,835,228 | 0.99× |
| 100 | merge.duplicate | 205,851 | 175,208 | 0.85× |
| 100 | length | 50,152,907 | 49,588,786 | 0.99× |
| 100 | value.random | 17,746,613 | 70,670,950 | 3.98× |
| 100 | values | 741,253 | 817,440 | 1.10× |
| 100 | sequence | 241,433 | 250,454 | 1.04× |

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
