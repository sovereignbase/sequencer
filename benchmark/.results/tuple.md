# Tuple benchmarks

2026-12-12T15:36:28.514Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/48991815778)

Arithmetic means of 3 runs. Ordinary Projection versus a static tuple with maxLength. Both contain the same values; replacements preserve the field count.

## Throughput (ops/s)

| Indices | Method / case | Projection | Static tuple | Tuple / Projection |
| ---: | --- | ---: | ---: | ---: |
| 2 | create.empty | 2,759,132 | 2,743,642 | 0.99× |
| 2 | create.sequence | 807,592 | 751,260 | 0.93× |
| 2 | batch.insert | 2,725,086 | 925,118 | 0.34× |
| 2 | replace.random | 1,344,248 | 1,724,805 | 1.28× |
| 2 | apply.replace | 768,678 | 1,006,641 | 1.31× |
| 2 | apply.duplicate | 1,989,244 | 1,898,679 | 0.95× |
| 2 | merge.duplicate | 1,386,443 | 1,294,769 | 0.93× |
| 2 | length | 73,003,914 | 72,693,732 | 1.00× |
| 2 | value.random | 33,589,955 | 55,656,928 | 1.66× |
| 2 | values | 10,924,087 | 11,597,692 | 1.06× |
| 2 | sequence | 6,679,097 | 3,643,504 | 0.55× |
| 4 | create.empty | 2,650,495 | 2,554,775 | 0.96× |
| 4 | create.sequence | 652,575 | 648,790 | 0.99× |
| 4 | batch.insert | 2,951,097 | 800,778 | 0.27× |
| 4 | replace.random | 1,107,601 | 1,681,334 | 1.52× |
| 4 | apply.replace | 715,589 | 1,021,034 | 1.43× |
| 4 | apply.duplicate | 1,924,654 | 1,765,320 | 0.92× |
| 4 | merge.duplicate | 1,192,535 | 1,082,541 | 0.91× |
| 4 | length | 42,451,973 | 41,601,186 | 0.98× |
| 4 | value.random | 25,667,602 | 58,982,061 | 2.30× |
| 4 | values | 7,593,603 | 7,743,850 | 1.02× |
| 4 | sequence | 4,272,016 | 2,971,313 | 0.70× |
| 8 | create.empty | 2,690,277 | 2,566,660 | 0.95× |
| 8 | create.sequence | 459,871 | 497,950 | 1.08× |
| 8 | batch.insert | 2,677,150 | 586,280 | 0.22× |
| 8 | replace.random | 1,043,808 | 1,583,812 | 1.52× |
| 8 | apply.replace | 702,035 | 1,080,202 | 1.54× |
| 8 | apply.duplicate | 1,769,529 | 1,831,315 | 1.03× |
| 8 | merge.duplicate | 831,229 | 822,903 | 0.99× |
| 8 | length | 42,415,472 | 41,571,868 | 0.98× |
| 8 | value.random | 18,540,292 | 58,374,495 | 3.15× |
| 8 | values | 4,941,799 | 5,343,612 | 1.08× |
| 8 | sequence | 2,982,099 | 2,451,330 | 0.82× |
| 100 | create.empty | 2,804,096 | 2,558,407 | 0.91× |
| 100 | create.sequence | 82,980 | 84,713 | 1.02× |
| 100 | batch.insert | 3,108,876 | 104,243 | 0.03× |
| 100 | replace.random | 1,065,210 | 1,640,823 | 1.54× |
| 100 | apply.replace | 712,702 | 1,077,002 | 1.51× |
| 100 | apply.duplicate | 1,824,286 | 1,868,273 | 1.02× |
| 100 | merge.duplicate | 159,885 | 130,571 | 0.82× |
| 100 | length | 40,985,489 | 39,692,400 | 0.97× |
| 100 | value.random | 14,193,465 | 56,622,489 | 3.99× |
| 100 | values | 575,482 | 720,022 | 1.25× |
| 100 | sequence | 196,469 | 217,519 | 1.11× |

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

Measured on Node 24.22.3, V8 13.6.233.17-node.63, linux x64, AMD EPYC 7763 64-Core Processor. Fixtures are hydrated compacted snapshots after one replacement per field. Each case warms up for ≥25 ms and measures ≥50 ms of API time; mutation bursts restart after 4,096 replacements. Batch insertions use 512 fresh instances per burst, constructed outside timing. Peer authoring, encoding, result checks, destruction and explicit JS process garbage collection are outside API timings. Memory estimates are the increase in live native allocator bytes plus retained JS array slots for one instance, including exercised runtime buffers. Unused WASM capacity, JS object headers and referenced payload objects are excluded.
