# Tuple benchmarks

2026-11-29T09:22:14.066Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/46246631278)

Arithmetic means of 3 runs. Ordinary Projection versus a static tuple with maxLength. Both contain the same values; replacements preserve the field count.

## Throughput (ops/s)

| Indices | Method / case | Projection | Static tuple | Tuple / Projection |
| ---: | --- | ---: | ---: | ---: |
| 2 | create.empty | 3,304,836 | 3,645,609 | 1.10× |
| 2 | create.sequence | 948,538 | 790,082 | 0.83× |
| 2 | batch.insert | 3,838,997 | 1,318,183 | 0.34× |
| 2 | replace.random | 1,605,489 | 2,019,706 | 1.26× |
| 2 | apply.replace | 790,974 | 1,075,463 | 1.36× |
| 2 | apply.duplicate | 2,905,294 | 2,767,007 | 0.95× |
| 2 | merge.duplicate | 1,567,623 | 994,481 | 0.63× |
| 2 | length | 98,360,977 | 95,325,069 | 0.97× |
| 2 | value.random | 39,521,293 | 69,895,718 | 1.77× |
| 2 | values | 13,490,492 | 13,317,058 | 0.99× |
| 2 | sequence | 4,557,692 | 4,600,717 | 1.01× |
| 4 | create.empty | 3,620,202 | 3,407,910 | 0.94× |
| 4 | create.sequence | 679,432 | 672,034 | 0.99× |
| 4 | batch.insert | 3,887,540 | 1,135,367 | 0.29× |
| 4 | replace.random | 1,170,478 | 1,896,122 | 1.62× |
| 4 | apply.replace | 810,443 | 1,146,076 | 1.41× |
| 4 | apply.duplicate | 2,481,260 | 2,258,822 | 0.91× |
| 4 | merge.duplicate | 1,052,384 | 735,043 | 0.70× |
| 4 | length | 102,397,949 | 98,115,137 | 0.96× |
| 4 | value.random | 31,075,808 | 70,294,011 | 2.26× |
| 4 | values | 9,599,108 | 9,725,187 | 1.01× |
| 4 | sequence | 3,648,321 | 3,799,025 | 1.04× |
| 8 | create.empty | 3,663,232 | 3,433,562 | 0.94× |
| 8 | create.sequence | 485,849 | 551,138 | 1.13× |
| 8 | batch.insert | 3,761,365 | 840,519 | 0.22× |
| 8 | replace.random | 1,139,873 | 2,132,626 | 1.87× |
| 8 | apply.replace | 796,187 | 1,002,289 | 1.26× |
| 8 | apply.duplicate | 2,840,388 | 2,546,199 | 0.90× |
| 8 | merge.duplicate | 770,764 | 452,740 | 0.59× |
| 8 | length | 100,465,335 | 99,604,280 | 0.99× |
| 8 | value.random | 25,632,476 | 71,241,240 | 2.78× |
| 8 | values | 5,825,116 | 6,578,762 | 1.13× |
| 8 | sequence | 2,615,973 | 3,265,282 | 1.25× |
| 100 | create.empty | 3,551,085 | 3,008,772 | 0.85× |
| 100 | create.sequence | 91,276 | 101,516 | 1.11× |
| 100 | batch.insert | 3,957,988 | 134,466 | 0.03× |
| 100 | replace.random | 1,146,622 | 2,004,796 | 1.75× |
| 100 | apply.replace | 799,898 | 1,017,548 | 1.27× |
| 100 | apply.duplicate | 2,752,636 | 2,646,713 | 0.96× |
| 100 | merge.duplicate | 124,198 | 140,343 | 1.13× |
| 100 | length | 48,176,735 | 50,460,965 | 1.05× |
| 100 | value.random | 16,775,973 | 70,865,632 | 4.22× |
| 100 | values | 648,570 | 725,445 | 1.12× |
| 100 | sequence | 165,196 | 214,931 | 1.30× |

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
