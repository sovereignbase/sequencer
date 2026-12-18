# Tuple benchmarks

2026-12-18T17:57:21.168Z · local run

Arithmetic means of 3 runs. A List versus a static tuple with maxLength. Both contain the same values; replacements preserve the field count.

## Throughput (ops/s)

| Indices | Method / case | List | Static tuple | Tuple / List |
| ---: | --- | ---: | ---: | ---: |
| 2 | create.empty | 147,657 | 149,451 | 1.01× |
| 2 | create.sequence | 160,774 | 152,599 | 0.95× |
| 2 | group.insert | 594,580 | 534,792 | 0.90× |
| 2 | replace.random | 385,756 | 336,208 | 0.87× |
| 2 | apply.replace | 205,312 | 260,544 | 1.27× |
| 2 | apply.duplicate | 447,229 | 432,158 | 0.97× |
| 2 | merge.duplicate | 1,104,750 | 997,938 | 0.90× |
| 2 | length | 23,917,335 | 23,958,965 | 1.00× |
| 2 | frame.random | 16,204,150 | 17,047,910 | 1.05× |
| 2 | footage | 5,000,426 | 5,351,434 | 1.07× |
| 2 | sequence | 1,315,123 | 1,163,038 | 0.88× |
| 4 | create.empty | 164,684 | 158,206 | 0.96× |
| 4 | create.sequence | 146,060 | 162,896 | 1.12× |
| 4 | group.insert | 806,834 | 644,207 | 0.80× |
| 4 | replace.random | 394,756 | 402,255 | 1.02× |
| 4 | apply.replace | 245,304 | 233,782 | 0.95× |
| 4 | apply.duplicate | 475,195 | 467,213 | 0.98× |
| 4 | merge.duplicate | 910,121 | 797,686 | 0.88× |
| 4 | length | 23,528,118 | 24,108,233 | 1.02× |
| 4 | frame.random | 12,468,413 | 18,068,772 | 1.45× |
| 4 | footage | 4,224,550 | 4,299,786 | 1.02× |
| 4 | sequence | 1,228,815 | 1,099,914 | 0.90× |
| 8 | create.empty | 173,747 | 151,628 | 0.87× |
| 8 | create.sequence | 140,221 | 141,461 | 1.01× |
| 8 | group.insert | 838,826 | 463,995 | 0.55× |
| 8 | replace.random | 312,350 | 326,200 | 1.04× |
| 8 | apply.replace | 168,503 | 247,692 | 1.47× |
| 8 | apply.duplicate | 415,593 | 401,745 | 0.97× |
| 8 | merge.duplicate | 623,687 | 627,197 | 1.01× |
| 8 | length | 21,748,617 | 23,184,246 | 1.07× |
| 8 | frame.random | 8,821,528 | 18,024,609 | 2.04× |
| 8 | footage | 3,008,599 | 3,326,897 | 1.11× |
| 8 | sequence | 1,079,165 | 908,032 | 0.84× |
| 100 | create.empty | 168,062 | 163,401 | 0.97× |
| 100 | create.sequence | 50,818 | 60,033 | 1.18× |
| 100 | group.insert | 916,945 | 92,821 | 0.10× |
| 100 | replace.random | 414,520 | 483,524 | 1.17× |
| 100 | apply.replace | 235,528 | 285,630 | 1.21× |
| 100 | apply.duplicate | 507,639 | 488,365 | 0.96× |
| 100 | merge.duplicate | 131,090 | 87,815 | 0.67× |
| 100 | length | 23,765,032 | 23,700,877 | 1.00× |
| 100 | frame.random | 5,948,846 | 18,507,518 | 3.11× |
| 100 | footage | 490,951 | 582,870 | 1.19× |
| 100 | sequence | 150,936 | 163,832 | 1.09× |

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
