# Tuple benchmarks

2026-12-12T15:49:13.433Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/48993212821)

Arithmetic means of 3 runs. Ordinary Projection versus a static tuple with maxLength. Both contain the same values; replacements preserve the field count.

## Throughput (ops/s)

| Indices | Method / case | Projection | Static tuple | Tuple / Projection |
| ---: | --- | ---: | ---: | ---: |
| 2 | create.empty | 3,514,466 | 3,391,201 | 0.96× |
| 2 | create.sequence | 1,528,804 | 1,344,716 | 0.88× |
| 2 | batch.insert | 4,182,143 | 1,825,186 | 0.44× |
| 2 | replace.random | 2,117,463 | 2,657,641 | 1.26× |
| 2 | apply.replace | 1,149,017 | 1,579,219 | 1.37× |
| 2 | apply.duplicate | 3,267,867 | 3,326,674 | 1.02× |
| 2 | merge.duplicate | 3,008,056 | 2,812,404 | 0.93× |
| 2 | length | 85,096,959 | 71,676,789 | 0.84× |
| 2 | value.random | 47,676,259 | 94,305,712 | 1.98× |
| 2 | values | 13,805,380 | 13,460,257 | 0.98× |
| 2 | sequence | 9,050,370 | 5,899,026 | 0.65× |
| 4 | create.empty | 3,661,866 | 3,501,499 | 0.96× |
| 4 | create.sequence | 1,083,149 | 1,137,626 | 1.05× |
| 4 | batch.insert | 3,754,995 | 1,370,029 | 0.36× |
| 4 | replace.random | 1,686,190 | 2,415,881 | 1.43× |
| 4 | apply.replace | 1,036,860 | 1,604,363 | 1.55× |
| 4 | apply.duplicate | 3,315,793 | 3,096,744 | 0.93× |
| 4 | merge.duplicate | 2,324,859 | 2,090,515 | 0.90× |
| 4 | length | 68,220,986 | 65,219,766 | 0.96× |
| 4 | value.random | 31,103,295 | 86,955,604 | 2.80× |
| 4 | values | 9,100,427 | 9,238,377 | 1.02× |
| 4 | sequence | 6,711,103 | 4,083,010 | 0.61× |
| 8 | create.empty | 3,500,618 | 3,178,315 | 0.91× |
| 8 | create.sequence | 768,961 | 837,499 | 1.09× |
| 8 | batch.insert | 3,836,814 | 1,079,043 | 0.28× |
| 8 | replace.random | 1,469,354 | 2,453,321 | 1.67× |
| 8 | apply.replace | 958,160 | 1,548,826 | 1.62× |
| 8 | apply.duplicate | 3,141,440 | 3,171,128 | 1.01× |
| 8 | merge.duplicate | 1,544,046 | 1,366,384 | 0.88× |
| 8 | length | 68,079,639 | 72,241,288 | 1.06× |
| 8 | value.random | 26,171,692 | 94,659,526 | 3.62× |
| 8 | values | 6,891,407 | 7,275,868 | 1.06× |
| 8 | sequence | 4,439,074 | 3,557,465 | 0.80× |
| 100 | create.empty | 3,722,629 | 3,890,524 | 1.05× |
| 100 | create.sequence | 136,194 | 139,821 | 1.03× |
| 100 | batch.insert | 3,998,518 | 166,387 | 0.04× |
| 100 | replace.random | 1,586,419 | 2,516,690 | 1.59× |
| 100 | apply.replace | 995,530 | 1,690,651 | 1.70× |
| 100 | apply.duplicate | 3,253,276 | 3,113,259 | 0.96× |
| 100 | merge.duplicate | 255,236 | 215,203 | 0.84× |
| 100 | length | 71,802,954 | 72,184,846 | 1.01× |
| 100 | value.random | 18,345,296 | 94,731,056 | 5.16× |
| 100 | values | 774,631 | 900,142 | 1.16× |
| 100 | sequence | 289,107 | 297,679 | 1.03× |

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

Measured on Node 24.22.3, V8 13.6.233.17-node.63, linux x64, Intel(R) Xeon(R) 6973P-C. Fixtures are hydrated compacted snapshots after one replacement per field. Each case warms up for ≥25 ms and measures ≥50 ms of API time; mutation bursts restart after 4,096 replacements. Batch insertions use 512 fresh instances per burst, constructed outside timing. Peer authoring, encoding, result checks, destruction and explicit JS process garbage collection are outside API timings. Memory estimates are the increase in live native allocator bytes plus retained JS array slots for one instance, including exercised runtime buffers. Unused WASM capacity, JS object headers and referenced payload objects are excluded.
