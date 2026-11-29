# Batch benchmarks

2026-11-29T09:12:19.470Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/46245647538)

3 runs, 6,000 edits per author. Concurrent authors edit independent views; causal authors exchange history before the second author edits. Median results.

| Workload | Mode | Author edits/s | Apply edits/s | Receive edits/s | Update/author KiB | Document KiB | Memory MiB |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| append | individual | 2,852,603 | 4,252,035 | 1,993,151 | 76.05 | 5.99 | 0.012 |
| append | batch | 2,566,211 | 462,891,529 | 497,141,437 | 5.88 | 5.99 | 0.012 |
| prepend | individual | 2,287,540 | 2,939,986 | 1,716,449 | 76.11 | 5.99 | 0.896 |
| prepend | batch | 2,063,510 | 4,159,030 | 3,804,521 | 5.89 | 5.99 | 0.896 |
| random.characters | individual | 1,485,738 | 1,975,685 | 1,722,600 | 82.09 | 28.31 | 0.917 |
| random.characters | batch | 1,622,554 | 2,528,715 | 2,842,931 | 22.95 | 28.31 | 0.917 |
| random.words | individual | 1,526,890 | 2,324,296 | 1,538,411 | 125.68 | 73.88 | 0.991 |
| random.words | batch | 1,672,949 | 2,677,459 | 2,490,273 | 59.71 | 73.88 | 0.991 |
| concurrent.characters | individual | 1,850,449 | 1,994,724 | 1,381,049 | 82.04 | 56.41 | 1.834 |
| concurrent.characters | batch | 1,820,653 | 2,729,576 | 2,366,178 | 22.92 | 56.41 | 1.834 |
| concurrent.words | individual | 1,863,398 | 2,067,925 | 1,463,111 | 125.74 | 147.81 | 1.981 |
| concurrent.words | batch | 1,823,477 | 2,455,292 | 2,158,779 | 59.79 | 147.81 | 1.981 |
| concurrent.mixed | individual | 1,150,094 | 1,364,669 | 1,149,621 | 154.61 | 97.83 | 1.505 |
| concurrent.mixed | batch | 1,344,835 | 1,799,519 | 1,654,790 | 56.87 | 97.82 | 1.505 |
| causal.characters | individual | 1,626,061 | 2,133,491 | 1,567,016 | 88.96 | 63.81 | 1.842 |
| causal.characters | batch | 1,730,408 | 2,637,524 | 2,287,982 | 23.18 | 63.81 | 1.842 |
| causal.words | individual | 1,718,848 | 1,971,391 | 1,391,369 | 135.13 | 156.41 | 1.989 |
| causal.words | batch | 1,723,763 | 2,391,406 | 2,119,412 | 60.68 | 156.41 | 1.989 |
| causal.mixed | individual | 1,056,278 | 1,263,220 | 1,091,738 | 161.05 | 103.75 | 1.509 |
| causal.mixed | batch | 1,353,964 | 1,736,776 | 1,578,404 | 57.34 | 103.75 | 1.509 |

## Timing dispersion

| Workload | Mode | Operation | Median ms | IQR ms |
| --- | --- | --- | ---: | ---: |
| append | individual | author | 2.103 | 0.064 |
| append | individual | apply | 1.411 | 2.099 |
| append | individual | receive | 3.010 | 1.813 |
| append | individual | encode | 3.506 | 0.352 |
| append | individual | decode | 4.897 | 0.374 |
| append | batch | author | 2.338 | 0.283 |
| append | batch | apply | 0.013 | 0.004 |
| append | batch | receive | 0.012 | 0.002 |
| append | batch | encode | 0.146 | 0.005 |
| append | batch | decode | 0.080 | 0.018 |
| prepend | individual | author | 2.623 | 0.445 |
| prepend | individual | apply | 2.041 | 0.380 |
| prepend | individual | receive | 3.496 | 0.805 |
| prepend | individual | encode | 3.388 | 0.168 |
| prepend | individual | decode | 4.220 | 0.740 |
| prepend | batch | author | 2.908 | 0.318 |
| prepend | batch | apply | 1.443 | 0.243 |
| prepend | batch | receive | 1.577 | 0.260 |
| prepend | batch | encode | 0.154 | 0.033 |
| prepend | batch | decode | 0.076 | 0.011 |
| random.characters | individual | author | 4.038 | 0.307 |
| random.characters | individual | apply | 3.037 | 0.483 |
| random.characters | individual | receive | 3.483 | 0.408 |
| random.characters | individual | encode | 3.077 | 0.140 |
| random.characters | individual | decode | 3.888 | 0.803 |
| random.characters | batch | author | 3.698 | 0.608 |
| random.characters | batch | apply | 2.373 | 0.169 |
| random.characters | batch | receive | 2.110 | 0.184 |
| random.characters | batch | encode | 0.136 | 0.017 |
| random.characters | batch | decode | 0.075 | 0.008 |
| random.words | individual | author | 3.930 | 0.141 |
| random.words | individual | apply | 2.581 | 0.185 |
| random.words | individual | receive | 3.900 | 0.326 |
| random.words | individual | encode | 2.533 | 0.282 |
| random.words | individual | decode | 5.321 | 0.199 |
| random.words | batch | author | 3.586 | 0.112 |
| random.words | batch | apply | 2.241 | 0.152 |
| random.words | batch | receive | 2.409 | 0.186 |
| random.words | batch | encode | 0.258 | 0.021 |
| random.words | batch | decode | 0.063 | 0.003 |
| concurrent.characters | individual | author | 6.485 | 0.620 |
| concurrent.characters | individual | apply | 6.016 | 0.353 |
| concurrent.characters | individual | receive | 8.689 | 0.836 |
| concurrent.characters | individual | encode | 4.797 | 0.144 |
| concurrent.characters | individual | decode | 7.477 | 0.370 |
| concurrent.characters | batch | author | 6.591 | 0.094 |
| concurrent.characters | batch | apply | 4.396 | 0.065 |
| concurrent.characters | batch | receive | 5.071 | 0.037 |
| concurrent.characters | batch | encode | 0.231 | 0.008 |
| concurrent.characters | batch | decode | 0.070 | 0.002 |
| concurrent.words | individual | author | 6.440 | 0.255 |
| concurrent.words | individual | apply | 5.803 | 0.503 |
| concurrent.words | individual | receive | 8.202 | 0.951 |
| concurrent.words | individual | encode | 5.198 | 0.349 |
| concurrent.words | individual | decode | 8.117 | 1.078 |
| concurrent.words | batch | author | 6.581 | 0.058 |
| concurrent.words | batch | apply | 4.887 | 0.066 |
| concurrent.words | batch | receive | 5.559 | 0.033 |
| concurrent.words | batch | encode | 0.553 | 0.010 |
| concurrent.words | batch | decode | 0.085 | 0.011 |
| concurrent.mixed | individual | author | 10.434 | 1.360 |
| concurrent.mixed | individual | apply | 8.793 | 0.420 |
| concurrent.mixed | individual | receive | 10.438 | 0.994 |
| concurrent.mixed | individual | encode | 5.943 | 0.164 |
| concurrent.mixed | individual | decode | 7.698 | 0.483 |
| concurrent.mixed | batch | author | 8.923 | 0.555 |
| concurrent.mixed | batch | apply | 6.668 | 0.065 |
| concurrent.mixed | batch | receive | 7.252 | 0.082 |
| concurrent.mixed | batch | encode | 0.386 | 0.008 |
| concurrent.mixed | batch | decode | 0.085 | 0.004 |
| causal.characters | individual | author | 7.380 | 0.534 |
| causal.characters | individual | apply | 5.625 | 0.511 |
| causal.characters | individual | receive | 7.658 | 0.792 |
| causal.characters | individual | encode | 4.684 | 0.097 |
| causal.characters | individual | decode | 7.512 | 0.382 |
| causal.characters | batch | author | 6.935 | 0.128 |
| causal.characters | batch | apply | 4.550 | 0.026 |
| causal.characters | batch | receive | 5.245 | 0.161 |
| causal.characters | batch | encode | 0.150 | 0.010 |
| causal.characters | batch | decode | 0.076 | 0.010 |
| causal.words | individual | author | 6.981 | 0.063 |
| causal.words | individual | apply | 6.087 | 0.051 |
| causal.words | individual | receive | 8.625 | 0.609 |
| causal.words | individual | encode | 5.661 | 0.212 |
| causal.words | individual | decode | 7.424 | 0.091 |
| causal.words | batch | author | 6.962 | 0.170 |
| causal.words | batch | apply | 5.018 | 0.018 |
| causal.words | batch | receive | 5.662 | 0.101 |
| causal.words | batch | encode | 0.364 | 0.014 |
| causal.words | batch | decode | 0.087 | 0.001 |
| causal.mixed | individual | author | 11.361 | 0.208 |
| causal.mixed | individual | apply | 9.500 | 0.366 |
| causal.mixed | individual | receive | 10.992 | 0.842 |
| causal.mixed | individual | encode | 6.224 | 0.182 |
| causal.mixed | individual | decode | 7.464 | 0.727 |
| causal.mixed | batch | author | 8.863 | 0.241 |
| causal.mixed | batch | apply | 6.909 | 0.040 |
| causal.mixed | batch | receive | 7.603 | 0.256 |
| causal.mixed | batch | encode | 0.273 | 0.026 |
| causal.mixed | batch | decode | 0.080 | 0.007 |

Measured on Node 24.22.3, V8 13.6.233.17-node.63, linux x64, Intel(R) Xeon(R) 6975P-C. Both modes group each author's binary Gossip into one MessagePack message. Batch Footage is uncompressed. Receive includes MessagePack decoding; apply excludes it. Document size follows complete acknowledgement exchange. Memory estimates use one receiver recreated from that compact checkpoint in a fresh runtime, excluding the author runtime. Preparation, verification, destruction and explicit JS process garbage collection are outside timings.
