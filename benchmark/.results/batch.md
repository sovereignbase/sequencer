# Batch benchmarks

2026-11-29T19:39:30.082Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/46301380551)

3 runs, 6,000 edits per author. Concurrent authors edit independent views; causal authors exchange history before the second author edits. Median results.

| Workload | Mode | Author edits/s | Apply edits/s | Receive edits/s | Update/author KiB | Document KiB | Memory MiB |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| append | individual | 5,116,690 | 8,021,058 | 3,069,343 | 76.05 | 5.99 | 0.012 |
| append | batch | 3,234,039 | 503,018,109 | 548,145,441 | 5.88 | 5.99 | 0.012 |
| prepend | individual | 3,789,163 | 5,257,651 | 2,142,816 | 76.11 | 5.99 | 0.896 |
| prepend | batch | 3,216,091 | 6,398,239 | 5,875,418 | 5.89 | 5.99 | 0.896 |
| random.characters | individual | 2,128,375 | 2,410,690 | 1,802,104 | 82.09 | 28.31 | 0.917 |
| random.characters | batch | 1,999,128 | 3,681,474 | 3,525,362 | 22.95 | 28.31 | 0.917 |
| random.words | individual | 1,995,260 | 2,769,936 | 1,715,244 | 125.68 | 73.88 | 0.991 |
| random.words | batch | 2,031,243 | 3,258,316 | 3,099,707 | 59.71 | 73.88 | 0.991 |
| concurrent.characters | individual | 2,360,668 | 2,601,183 | 1,746,498 | 82.04 | 56.41 | 1.834 |
| concurrent.characters | batch | 2,342,320 | 3,398,822 | 2,961,130 | 22.92 | 56.41 | 1.834 |
| concurrent.words | individual | 2,332,376 | 2,618,264 | 1,549,533 | 125.74 | 147.81 | 1.981 |
| concurrent.words | batch | 2,245,580 | 3,065,809 | 2,655,056 | 59.79 | 147.81 | 1.981 |
| concurrent.mixed | individual | 1,402,395 | 1,744,324 | 1,279,279 | 154.61 | 97.82 | 1.505 |
| concurrent.mixed | batch | 1,512,095 | 2,231,773 | 2,043,683 | 56.87 | 97.82 | 1.505 |
| causal.characters | individual | 2,094,318 | 2,750,772 | 1,898,197 | 88.96 | 63.81 | 1.842 |
| causal.characters | batch | 1,948,624 | 3,329,249 | 2,900,841 | 23.18 | 63.81 | 1.842 |
| causal.words | individual | 2,095,485 | 2,459,600 | 1,591,556 | 135.13 | 156.41 | 1.989 |
| causal.words | batch | 1,845,062 | 3,056,760 | 2,614,647 | 60.68 | 156.41 | 1.989 |
| causal.mixed | individual | 1,372,775 | 1,719,796 | 1,204,536 | 161.05 | 103.75 | 1.509 |
| causal.mixed | batch | 1,595,744 | 2,185,954 | 2,004,800 | 57.34 | 103.75 | 1.509 |

## Timing dispersion

| Workload | Mode | Operation | Median ms | IQR ms |
| --- | --- | --- | ---: | ---: |
| append | individual | author | 1.173 | 0.295 |
| append | individual | apply | 0.748 | 1.160 |
| append | individual | receive | 1.955 | 1.866 |
| append | individual | encode | 2.839 | 0.424 |
| append | individual | decode | 3.621 | 0.275 |
| append | batch | author | 1.855 | 0.531 |
| append | batch | apply | 0.012 | 0.005 |
| append | batch | receive | 0.011 | 0.003 |
| append | batch | encode | 0.070 | 0.020 |
| append | batch | decode | 0.046 | 0.024 |
| prepend | individual | author | 1.583 | 0.793 |
| prepend | individual | apply | 1.141 | 0.258 |
| prepend | individual | receive | 2.800 | 0.881 |
| prepend | individual | encode | 2.394 | 0.480 |
| prepend | individual | decode | 3.003 | 0.705 |
| prepend | batch | author | 1.866 | 0.067 |
| prepend | batch | apply | 0.938 | 0.200 |
| prepend | batch | receive | 1.021 | 0.188 |
| prepend | batch | encode | 0.080 | 0.005 |
| prepend | batch | decode | 0.052 | 0.001 |
| random.characters | individual | author | 2.819 | 0.400 |
| random.characters | individual | apply | 2.489 | 0.354 |
| random.characters | individual | receive | 3.329 | 0.545 |
| random.characters | individual | encode | 2.484 | 0.743 |
| random.characters | individual | decode | 3.379 | 0.404 |
| random.characters | batch | author | 3.001 | 0.045 |
| random.characters | batch | apply | 1.630 | 0.140 |
| random.characters | batch | receive | 1.702 | 0.130 |
| random.characters | batch | encode | 0.076 | 0.008 |
| random.characters | batch | decode | 0.054 | 0.003 |
| random.words | individual | author | 3.007 | 0.290 |
| random.words | individual | apply | 2.166 | 0.203 |
| random.words | individual | receive | 3.498 | 0.335 |
| random.words | individual | encode | 1.754 | 0.604 |
| random.words | individual | decode | 4.441 | 0.513 |
| random.words | batch | author | 2.954 | 0.091 |
| random.words | batch | apply | 1.841 | 0.134 |
| random.words | batch | receive | 1.936 | 0.152 |
| random.words | batch | encode | 0.163 | 0.006 |
| random.words | batch | decode | 0.054 | 0.001 |
| concurrent.characters | individual | author | 5.083 | 0.138 |
| concurrent.characters | individual | apply | 4.613 | 0.286 |
| concurrent.characters | individual | receive | 6.871 | 0.596 |
| concurrent.characters | individual | encode | 3.924 | 0.084 |
| concurrent.characters | individual | decode | 6.549 | 1.194 |
| concurrent.characters | batch | author | 5.123 | 0.236 |
| concurrent.characters | batch | apply | 3.531 | 0.086 |
| concurrent.characters | batch | receive | 4.053 | 0.089 |
| concurrent.characters | batch | encode | 0.124 | 0.005 |
| concurrent.characters | batch | decode | 0.062 | 0.000 |
| concurrent.words | individual | author | 5.145 | 0.213 |
| concurrent.words | individual | apply | 4.583 | 0.104 |
| concurrent.words | individual | receive | 7.744 | 0.771 |
| concurrent.words | individual | encode | 4.196 | 0.173 |
| concurrent.words | individual | decode | 6.548 | 0.410 |
| concurrent.words | batch | author | 5.344 | 0.345 |
| concurrent.words | batch | apply | 3.914 | 0.034 |
| concurrent.words | batch | receive | 4.520 | 0.140 |
| concurrent.words | batch | encode | 0.318 | 0.005 |
| concurrent.words | batch | decode | 0.065 | 0.003 |
| concurrent.mixed | individual | author | 8.557 | 1.211 |
| concurrent.mixed | individual | apply | 6.879 | 0.314 |
| concurrent.mixed | individual | receive | 9.380 | 0.825 |
| concurrent.mixed | individual | encode | 4.917 | 0.187 |
| concurrent.mixed | individual | decode | 5.243 | 0.899 |
| concurrent.mixed | batch | author | 7.936 | 0.386 |
| concurrent.mixed | batch | apply | 5.377 | 0.020 |
| concurrent.mixed | batch | receive | 5.872 | 0.201 |
| concurrent.mixed | batch | encode | 0.255 | 0.006 |
| concurrent.mixed | batch | decode | 0.069 | 0.002 |
| causal.characters | individual | author | 5.730 | 0.225 |
| causal.characters | individual | apply | 4.362 | 0.061 |
| causal.characters | individual | receive | 6.322 | 0.768 |
| causal.characters | individual | encode | 3.287 | 0.224 |
| causal.characters | individual | decode | 7.116 | 0.711 |
| causal.characters | batch | author | 6.158 | 0.616 |
| causal.characters | batch | apply | 3.604 | 0.017 |
| causal.characters | batch | receive | 4.137 | 0.212 |
| causal.characters | batch | encode | 0.107 | 0.016 |
| causal.characters | batch | decode | 0.068 | 0.011 |
| causal.words | individual | author | 5.727 | 0.324 |
| causal.words | individual | apply | 4.879 | 0.388 |
| causal.words | individual | receive | 7.540 | 0.867 |
| causal.words | individual | encode | 4.358 | 0.204 |
| causal.words | individual | decode | 7.506 | 0.128 |
| causal.words | batch | author | 6.504 | 0.748 |
| causal.words | batch | apply | 3.926 | 0.072 |
| causal.words | batch | receive | 4.590 | 0.142 |
| causal.words | batch | encode | 0.236 | 0.014 |
| causal.words | batch | decode | 0.070 | 0.005 |
| causal.mixed | individual | author | 8.741 | 0.212 |
| causal.mixed | individual | apply | 6.978 | 0.209 |
| causal.mixed | individual | receive | 9.962 | 1.152 |
| causal.mixed | individual | encode | 4.774 | 0.541 |
| causal.mixed | individual | decode | 6.038 | 0.896 |
| causal.mixed | batch | author | 7.520 | 0.290 |
| causal.mixed | batch | apply | 5.490 | 0.085 |
| causal.mixed | batch | receive | 5.986 | 0.102 |
| causal.mixed | batch | encode | 0.204 | 0.013 |
| causal.mixed | batch | decode | 0.076 | 0.006 |

Measured on Node 24.22.3, V8 13.6.233.17-node.63, linux x64, AMD EPYC 9V45 96-Core Processor. Both modes group each author's binary Gossip into one MessagePack message. Batch Footage is uncompressed. Receive includes MessagePack decoding; apply excludes it. Document size follows complete acknowledgement exchange. Memory estimates use one receiver recreated from that compact checkpoint in a fresh runtime, excluding the author runtime. Preparation, verification, destruction and explicit JS process garbage collection are outside timings.
