# Tuple benchmarks

2026-12-19T10:17:59.895Z · local run

Arithmetic means of 3 runs. A List versus a static tuple with maxLength. Both contain the same values; replacements preserve the field count.

## Throughput (ops/s)

| Indices | Method / case | List | Static tuple | Tuple / List |
| ---: | --- | ---: | ---: | ---: |
| 2 | project.empty | 163,638 | 163,787 | 1.00× |
| 2 | project.sequence | 165,400 | 166,256 | 1.01× |
| 2 | group.insert | 711,566 | 623,993 | 0.88× |
| 2 | replace.random | 391,280 | 363,526 | 0.93× |
| 2 | apply.replace | 229,884 | 243,618 | 1.06× |
| 2 | apply.duplicate | 497,020 | 472,500 | 0.95× |
| 2 | merge.duplicate | 1,107,045 | 754,778 | 0.68× |
| 2 | length | 22,743,111 | 23,486,886 | 1.03× |
| 2 | frame.random | 16,041,979 | 18,166,001 | 1.13× |
| 2 | footage | 4,900,426 | 4,830,052 | 0.99× |
| 2 | sequence | 1,554,381 | 1,469,235 | 0.95× |
| 4 | project.empty | 175,939 | 165,800 | 0.94× |
| 4 | project.sequence | 169,455 | 157,627 | 0.93× |
| 4 | group.insert | 844,556 | 563,771 | 0.67× |
| 4 | replace.random | 477,403 | 498,234 | 1.04× |
| 4 | apply.replace | 240,636 | 264,232 | 1.10× |
| 4 | apply.duplicate | 528,577 | 485,823 | 0.92× |
| 4 | merge.duplicate | 917,458 | 837,532 | 0.91× |
| 4 | length | 24,125,298 | 23,813,858 | 0.99× |
| 4 | frame.random | 11,393,900 | 14,343,286 | 1.26× |
| 4 | footage | 3,517,619 | 3,987,788 | 1.13× |
| 4 | sequence | 1,359,046 | 1,092,641 | 0.80× |
| 8 | project.empty | 161,332 | 160,285 | 0.99× |
| 8 | project.sequence | 143,632 | 148,895 | 1.04× |
| 8 | group.insert | 902,484 | 546,003 | 0.61× |
| 8 | replace.random | 475,026 | 512,194 | 1.08× |
| 8 | apply.replace | 238,676 | 282,153 | 1.18× |
| 8 | apply.duplicate | 493,283 | 517,042 | 1.05× |
| 8 | merge.duplicate | 751,117 | 562,966 | 0.75× |
| 8 | length | 24,126,369 | 20,867,205 | 0.86× |
| 8 | frame.random | 10,115,150 | 18,618,979 | 1.84× |
| 8 | footage | 3,061,250 | 3,057,099 | 1.00× |
| 8 | sequence | 1,156,934 | 976,705 | 0.84× |
| 100 | project.empty | 176,175 | 170,120 | 0.97× |
| 100 | project.sequence | 49,622 | 58,610 | 1.18× |
| 100 | group.insert | 808,589 | 98,623 | 0.12× |
| 100 | replace.random | 435,630 | 472,477 | 1.08× |
| 100 | apply.replace | 238,228 | 284,366 | 1.19× |
| 100 | apply.duplicate | 468,480 | 447,857 | 0.96× |
| 100 | merge.duplicate | 124,876 | 117,504 | 0.94× |
| 100 | length | 22,663,608 | 23,338,397 | 1.03× |
| 100 | frame.random | 7,320,242 | 19,311,523 | 2.64× |
| 100 | footage | 502,312 | 582,615 | 1.16× |
| 100 | sequence | 150,417 | 171,953 | 1.14× |

## Memory and encoded size

| Indices | Mode | Estimated allocated memory (KiB) | MessagePack (KiB) | MessagePack + gzip (KiB) |
| ---: | --- | ---: | ---: | ---: |
| 2 | List | 0.60 | 0.04 | 0.06 |
| 2 | Static tuple | 0.64 | 0.04 | 0.06 |
| 4 | List | 1.26 | 0.05 | 0.07 |
| 4 | Static tuple | 0.82 | 0.05 | 0.07 |
| 8 | List | 2.02 | 0.06 | 0.08 |
| 8 | Static tuple | 1.18 | 0.07 | 0.09 |
| 100 | List | 19.38 | 0.44 | 0.43 |
| 100 | Static tuple | 10.01 | 0.43 | 0.34 |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. Fixtures are hydrated compacted snapshots after one replacement per field. Each case warms up for ≥25 ms and measures ≥50 ms of API time; mutation bursts restart after 4,096 replacements. Grouped insertions use 512 fresh instances per burst, constructed outside timing. Peer authoring, encoding, result checks, destruction and explicit JS process garbage collection are outside API timings. Memory estimates include live native allocations, exercised runtime buffers and JS array slots, including Footage arrays, for one instance. Referenced payload contents, unused WASM capacity and JS object headers are excluded.
