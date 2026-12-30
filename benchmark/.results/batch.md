# Batch benchmarks

2026-12-30T00:51:10.055Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/52648070772)

3 runs, 6,000 edits per author. Concurrent authors edit independent views; causal authors exchange history before the second author edits. Median results.

| Workload | Mode | Author edits/s | Apply edits/s | Receive edits/s | Update/author KiB | Document KiB | Memory MiB |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| append | individual | 3,261,685 | 3,445,296 | 1,695,101 | 76.05 | 5.99 | 0.012 |
| append | batch | 2,618,909 | 454,545,455 | 461,183,705 | 5.88 | 5.99 | 0.012 |
| prepend | individual | 2,526,257 | 3,328,165 | 1,888,166 | 76.11 | 5.99 | 0.896 |
| prepend | batch | 2,412,748 | 4,405,636 | 3,904,316 | 5.89 | 5.99 | 0.896 |
| random.characters | individual | 1,416,773 | 2,172,891 | 1,452,383 | 82.09 | 28.31 | 0.917 |
| random.characters | batch | 1,384,095 | 2,542,662 | 2,505,267 | 22.95 | 28.31 | 0.917 |
| random.words | individual | 1,498,984 | 1,798,582 | 1,495,034 | 125.68 | 73.88 | 0.991 |
| random.words | batch | 1,414,559 | 2,256,559 | 2,278,598 | 59.71 | 73.88 | 0.991 |
| concurrent.characters | individual | 1,791,657 | 1,967,306 | 1,288,592 | 82.04 | 56.41 | 1.834 |
| concurrent.characters | batch | 1,679,430 | 2,358,198 | 2,134,528 | 22.92 | 56.41 | 1.834 |
| concurrent.words | individual | 1,774,188 | 1,821,566 | 1,171,801 | 125.74 | 147.81 | 1.981 |
| concurrent.words | batch | 1,283,665 | 2,286,996 | 2,043,016 | 59.79 | 147.81 | 1.981 |
| concurrent.mixed | individual | 1,181,390 | 1,338,401 | 1,083,469 | 154.61 | 97.83 | 1.505 |
| concurrent.mixed | batch | 1,268,140 | 1,722,119 | 1,600,107 | 56.87 | 97.83 | 1.505 |
| causal.characters | individual | 1,562,040 | 1,916,117 | 1,511,289 | 88.96 | 63.81 | 1.842 |
| causal.characters | batch | 1,501,770 | 2,402,531 | 2,162,971 | 23.18 | 63.81 | 1.842 |
| causal.words | individual | 1,488,698 | 1,621,143 | 1,367,688 | 135.13 | 156.41 | 1.989 |
| causal.words | batch | 1,331,087 | 2,219,915 | 1,931,182 | 60.68 | 156.41 | 1.989 |
| causal.mixed | individual | 1,090,867 | 1,271,899 | 925,161 | 161.05 | 103.75 | 1.509 |
| causal.mixed | batch | 1,236,129 | 1,673,979 | 1,546,295 | 57.34 | 103.75 | 1.509 |

## Timing dispersion

| Workload | Mode | Operation | Median ms | IQR ms |
| --- | --- | --- | ---: | ---: |
| append | individual | author | 1.840 | 0.485 |
| append | individual | apply | 1.742 | 1.974 |
| append | individual | receive | 3.540 | 1.740 |
| append | individual | encode | 3.743 | 1.577 |
| append | individual | decode | 5.480 | 1.018 |
| append | batch | author | 2.291 | 0.711 |
| append | batch | apply | 0.013 | 0.005 |
| append | batch | receive | 0.013 | 0.003 |
| append | batch | encode | 0.112 | 0.030 |
| append | batch | decode | 0.064 | 0.018 |
| prepend | individual | author | 2.375 | 0.433 |
| prepend | individual | apply | 1.803 | 1.039 |
| prepend | individual | receive | 3.178 | 0.887 |
| prepend | individual | encode | 3.589 | 0.453 |
| prepend | individual | decode | 3.939 | 0.594 |
| prepend | batch | author | 2.487 | 0.527 |
| prepend | batch | apply | 1.362 | 0.194 |
| prepend | batch | receive | 1.537 | 0.149 |
| prepend | batch | encode | 0.107 | 0.006 |
| prepend | batch | decode | 0.062 | 0.003 |
| random.characters | individual | author | 4.235 | 0.894 |
| random.characters | individual | apply | 2.761 | 0.915 |
| random.characters | individual | receive | 4.131 | 0.541 |
| random.characters | individual | encode | 3.254 | 1.194 |
| random.characters | individual | decode | 5.409 | 0.925 |
| random.characters | batch | author | 4.335 | 0.109 |
| random.characters | batch | apply | 2.360 | 0.156 |
| random.characters | batch | receive | 2.395 | 0.207 |
| random.characters | batch | encode | 0.108 | 0.000 |
| random.characters | batch | decode | 0.064 | 0.001 |
| random.words | individual | author | 4.003 | 0.238 |
| random.words | individual | apply | 3.336 | 0.544 |
| random.words | individual | receive | 4.013 | 0.274 |
| random.words | individual | encode | 2.980 | 0.293 |
| random.words | individual | decode | 5.213 | 0.529 |
| random.words | batch | author | 4.242 | 0.089 |
| random.words | batch | apply | 2.659 | 0.163 |
| random.words | batch | receive | 2.633 | 0.192 |
| random.words | batch | encode | 0.234 | 0.004 |
| random.words | batch | decode | 0.068 | 0.005 |
| concurrent.characters | individual | author | 6.698 | 0.088 |
| concurrent.characters | individual | apply | 6.100 | 0.780 |
| concurrent.characters | individual | receive | 9.312 | 0.702 |
| concurrent.characters | individual | encode | 5.494 | 0.578 |
| concurrent.characters | individual | decode | 8.068 | 1.256 |
| concurrent.characters | batch | author | 7.145 | 1.066 |
| concurrent.characters | batch | apply | 5.089 | 0.012 |
| concurrent.characters | batch | receive | 5.622 | 0.047 |
| concurrent.characters | batch | encode | 0.180 | 0.011 |
| concurrent.characters | batch | decode | 0.085 | 0.010 |
| concurrent.words | individual | author | 6.764 | 0.094 |
| concurrent.words | individual | apply | 6.588 | 0.040 |
| concurrent.words | individual | receive | 10.241 | 0.571 |
| concurrent.words | individual | encode | 4.936 | 0.242 |
| concurrent.words | individual | decode | 9.104 | 0.364 |
| concurrent.words | batch | author | 9.348 | 1.263 |
| concurrent.words | batch | apply | 5.247 | 0.071 |
| concurrent.words | batch | receive | 5.874 | 0.119 |
| concurrent.words | batch | encode | 0.436 | 0.014 |
| concurrent.words | batch | decode | 0.084 | 0.005 |
| concurrent.mixed | individual | author | 10.158 | 0.723 |
| concurrent.mixed | individual | apply | 8.966 | 0.463 |
| concurrent.mixed | individual | receive | 11.076 | 0.859 |
| concurrent.mixed | individual | encode | 6.472 | 0.327 |
| concurrent.mixed | individual | decode | 7.598 | 0.473 |
| concurrent.mixed | batch | author | 9.463 | 1.033 |
| concurrent.mixed | batch | apply | 6.968 | 0.014 |
| concurrent.mixed | batch | receive | 7.500 | 0.079 |
| concurrent.mixed | batch | encode | 0.338 | 0.007 |
| concurrent.mixed | batch | decode | 0.088 | 0.001 |
| causal.characters | individual | author | 7.682 | 0.246 |
| causal.characters | individual | apply | 6.263 | 0.276 |
| causal.characters | individual | receive | 7.940 | 0.346 |
| causal.characters | individual | encode | 4.538 | 0.708 |
| causal.characters | individual | decode | 10.007 | 0.810 |
| causal.characters | batch | author | 7.991 | 0.322 |
| causal.characters | batch | apply | 4.995 | 0.016 |
| causal.characters | batch | receive | 5.548 | 0.142 |
| causal.characters | batch | encode | 0.146 | 0.001 |
| causal.characters | batch | decode | 0.086 | 0.012 |
| causal.words | individual | author | 8.061 | 0.205 |
| causal.words | individual | apply | 7.402 | 0.379 |
| causal.words | individual | receive | 8.774 | 0.282 |
| causal.words | individual | encode | 5.751 | 0.282 |
| causal.words | individual | decode | 10.148 | 0.511 |
| causal.words | batch | author | 9.015 | 0.830 |
| causal.words | batch | apply | 5.406 | 0.008 |
| causal.words | batch | receive | 6.214 | 0.182 |
| causal.words | batch | encode | 0.356 | 0.009 |
| causal.words | batch | decode | 0.093 | 0.001 |
| causal.mixed | individual | author | 11.000 | 0.409 |
| causal.mixed | individual | apply | 9.435 | 0.116 |
| causal.mixed | individual | receive | 12.971 | 0.167 |
| causal.mixed | individual | encode | 6.985 | 0.519 |
| causal.mixed | individual | decode | 8.338 | 0.404 |
| causal.mixed | batch | author | 9.708 | 0.314 |
| causal.mixed | batch | apply | 7.169 | 0.077 |
| causal.mixed | batch | receive | 7.760 | 0.076 |
| causal.mixed | batch | encode | 0.284 | 0.003 |
| causal.mixed | batch | decode | 0.095 | 0.006 |

Measured on Node 24.24.0, V8 13.6.233.17-node.66, linux x64, AMD EPYC 9V74 80-Core Processor. Both modes group each author's binary Gossip into one MessagePack message. Batch Footage is uncompressed. Receive includes MessagePack decoding; apply excludes it. Document size follows complete acknowledgement exchange. Memory estimates use one receiver recreated from that compact checkpoint in a fresh runtime, excluding the author runtime. Preparation, verification, destruction and explicit JS process garbage collection are outside timings.
