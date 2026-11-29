# Tuple benchmarks

2026-11-29T19:21:45.646Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/46299978117)

Arithmetic means of 3 runs. Ordinary Projection versus a static tuple with maxLength. Both contain the same values; replacements preserve the field count.

## Throughput (ops/s)

| Indices | Method / case | Projection | Static tuple | Tuple / Projection |
| ---: | --- | ---: | ---: | ---: |
| 2 | create.empty | 3,622,869 | 3,506,655 | 0.97× |
| 2 | create.sequence | 942,167 | 757,273 | 0.80× |
| 2 | batch.insert | 3,727,996 | 1,264,777 | 0.34× |
| 2 | replace.random | 1,334,891 | 2,043,977 | 1.53× |
| 2 | apply.replace | 784,407 | 872,287 | 1.11× |
| 2 | apply.duplicate | 2,377,512 | 2,751,172 | 1.16× |
| 2 | merge.duplicate | 1,420,264 | 1,247,796 | 0.88× |
| 2 | length | 96,669,421 | 96,112,599 | 0.99× |
| 2 | value.random | 40,625,275 | 69,773,265 | 1.72× |
| 2 | values | 13,985,821 | 14,039,197 | 1.00× |
| 2 | sequence | 4,465,251 | 4,088,437 | 0.92× |
| 4 | create.empty | 3,528,029 | 3,494,390 | 0.99× |
| 4 | create.sequence | 684,963 | 710,209 | 1.04× |
| 4 | batch.insert | 3,819,825 | 1,120,440 | 0.29× |
| 4 | replace.random | 1,106,745 | 1,715,049 | 1.55× |
| 4 | apply.replace | 785,892 | 995,462 | 1.27× |
| 4 | apply.duplicate | 2,870,632 | 2,558,487 | 0.89× |
| 4 | merge.duplicate | 819,616 | 735,716 | 0.90× |
| 4 | length | 101,622,155 | 97,178,376 | 0.96× |
| 4 | value.random | 30,000,886 | 71,508,213 | 2.38× |
| 4 | values | 9,531,037 | 9,885,148 | 1.04× |
| 4 | sequence | 3,975,655 | 3,398,112 | 0.85× |
| 8 | create.empty | 3,581,586 | 3,498,075 | 0.98× |
| 8 | create.sequence | 507,752 | 543,750 | 1.07× |
| 8 | batch.insert | 3,807,998 | 818,489 | 0.21× |
| 8 | replace.random | 1,085,241 | 1,967,189 | 1.81× |
| 8 | apply.replace | 780,525 | 992,479 | 1.27× |
| 8 | apply.duplicate | 2,881,558 | 2,125,941 | 0.74× |
| 8 | merge.duplicate | 483,391 | 778,351 | 1.61× |
| 8 | length | 103,345,601 | 100,920,903 | 0.98× |
| 8 | value.random | 24,693,207 | 71,468,537 | 2.89× |
| 8 | values | 6,120,677 | 6,383,112 | 1.04× |
| 8 | sequence | 2,626,302 | 3,110,968 | 1.18× |
| 100 | create.empty | 3,479,525 | 3,081,494 | 0.89× |
| 100 | create.sequence | 91,430 | 101,425 | 1.11× |
| 100 | batch.insert | 3,817,510 | 135,607 | 0.04× |
| 100 | replace.random | 1,149,093 | 2,094,020 | 1.82× |
| 100 | apply.replace | 774,607 | 993,950 | 1.28× |
| 100 | apply.duplicate | 2,271,424 | 2,651,994 | 1.17× |
| 100 | merge.duplicate | 125,353 | 140,235 | 1.12× |
| 100 | length | 49,546,951 | 49,720,951 | 1.00× |
| 100 | value.random | 16,758,645 | 68,239,548 | 4.07× |
| 100 | values | 642,855 | 749,296 | 1.17× |
| 100 | sequence | 159,020 | 211,616 | 1.33× |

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

Measured on Node 24.22.3, V8 13.6.233.17-node.63, linux x64, AMD EPYC 9V74 80-Core Processor. Fixtures are hydrated compacted snapshots after one replacement per field. Each case warms up for ≥25 ms and measures ≥50 ms of API time; mutation bursts restart after 4,096 replacements. Batch insertions use 512 fresh instances per burst, constructed outside timing. Peer authoring, encoding, result checks, destruction and explicit JS process garbage collection are outside API timings. Memory estimates are the increase in live native allocator bytes plus retained JS array slots for one instance, including exercised runtime buffers. Unused WASM capacity, JS object headers and referenced payload objects are excluded.
