# Batch benchmarks

2026-12-12T15:39:11.318Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/48991815778)

3 runs, 6,000 edits per author. Concurrent authors edit independent views; causal authors exchange history before the second author edits. Median results.

| Workload | Mode | Author edits/s | Apply edits/s | Receive edits/s | Update/author KiB | Document KiB | Memory MiB |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| append | individual | 2,795,001 | 2,945,297 | 1,303,277 | 76.05 | 5.99 | 0.012 |
| append | batch | 2,725,710 | 605,571,256 | 293,427,230 | 5.88 | 5.99 | 0.012 |
| prepend | individual | 1,868,624 | 2,163,644 | 1,454,197 | 76.11 | 5.99 | 0.896 |
| prepend | batch | 1,407,353 | 2,988,106 | 3,167,633 | 5.89 | 5.99 | 0.896 |
| random.characters | individual | 1,099,375 | 1,860,347 | 1,163,335 | 82.09 | 28.31 | 0.917 |
| random.characters | batch | 1,069,475 | 1,998,355 | 2,133,421 | 22.95 | 28.31 | 0.917 |
| random.words | individual | 1,203,806 | 1,774,956 | 1,209,610 | 125.68 | 73.88 | 0.991 |
| random.words | batch | 1,062,102 | 1,975,078 | 1,906,178 | 59.71 | 73.88 | 0.991 |
| concurrent.characters | individual | 1,326,277 | 1,436,178 | 1,080,729 | 82.04 | 56.41 | 1.834 |
| concurrent.characters | batch | 1,253,813 | 1,997,645 | 1,756,744 | 22.92 | 56.41 | 1.834 |
| concurrent.words | individual | 1,383,481 | 1,630,162 | 921,947 | 125.74 | 147.81 | 1.981 |
| concurrent.words | batch | 1,313,788 | 1,915,984 | 1,645,625 | 59.79 | 147.81 | 1.981 |
| concurrent.mixed | individual | 933,911 | 1,082,248 | 919,175 | 154.61 | 97.82 | 1.505 |
| concurrent.mixed | batch | 1,043,524 | 1,409,088 | 1,287,363 | 56.87 | 97.83 | 1.505 |
| causal.characters | individual | 1,201,664 | 1,596,930 | 1,271,765 | 88.96 | 63.81 | 1.842 |
| causal.characters | batch | 1,158,717 | 2,015,909 | 1,778,683 | 23.18 | 63.81 | 1.842 |
| causal.words | individual | 1,265,379 | 1,583,191 | 1,056,403 | 135.13 | 156.41 | 1.989 |
| causal.words | batch | 1,290,330 | 1,842,708 | 1,603,127 | 60.68 | 156.41 | 1.989 |
| causal.mixed | individual | 838,493 | 1,019,101 | 884,120 | 161.05 | 103.75 | 1.509 |
| causal.mixed | batch | 916,748 | 1,364,455 | 1,259,597 | 57.34 | 103.75 | 1.509 |

## Timing dispersion

| Workload | Mode | Operation | Median ms | IQR ms |
| --- | --- | --- | ---: | ---: |
| append | individual | author | 2.147 | 0.333 |
| append | individual | apply | 2.037 | 2.685 |
| append | individual | receive | 4.604 | 2.168 |
| append | individual | encode | 4.763 | 0.811 |
| append | individual | decode | 7.042 | 0.462 |
| append | batch | author | 2.201 | 0.601 |
| append | batch | apply | 0.010 | 0.005 |
| append | batch | receive | 0.020 | 0.006 |
| append | batch | encode | 0.113 | 0.042 |
| append | batch | decode | 0.065 | 0.023 |
| prepend | individual | author | 3.211 | 0.424 |
| prepend | individual | apply | 2.773 | 0.662 |
| prepend | individual | receive | 4.126 | 0.596 |
| prepend | individual | encode | 4.743 | 0.357 |
| prepend | individual | decode | 6.442 | 0.666 |
| prepend | batch | author | 4.263 | 1.107 |
| prepend | batch | apply | 2.008 | 0.462 |
| prepend | batch | receive | 1.894 | 0.214 |
| prepend | batch | encode | 0.112 | 0.030 |
| prepend | batch | decode | 0.075 | 0.021 |
| random.characters | individual | author | 5.458 | 0.731 |
| random.characters | individual | apply | 3.225 | 0.256 |
| random.characters | individual | receive | 5.158 | 0.571 |
| random.characters | individual | encode | 5.023 | 1.251 |
| random.characters | individual | decode | 7.297 | 0.675 |
| random.characters | batch | author | 5.610 | 1.292 |
| random.characters | batch | apply | 3.002 | 0.213 |
| random.characters | batch | receive | 2.812 | 0.240 |
| random.characters | batch | encode | 0.114 | 0.030 |
| random.characters | batch | decode | 0.073 | 0.018 |
| random.words | individual | author | 4.984 | 0.404 |
| random.words | individual | apply | 3.380 | 0.273 |
| random.words | individual | receive | 4.960 | 0.345 |
| random.words | individual | encode | 4.241 | 0.205 |
| random.words | individual | decode | 7.009 | 1.500 |
| random.words | batch | author | 5.649 | 1.753 |
| random.words | batch | apply | 3.038 | 0.221 |
| random.words | batch | receive | 3.148 | 0.249 |
| random.words | batch | encode | 0.259 | 0.009 |
| random.words | batch | decode | 0.078 | 0.003 |
| concurrent.characters | individual | author | 9.048 | 0.434 |
| concurrent.characters | individual | apply | 8.356 | 0.987 |
| concurrent.characters | individual | receive | 11.104 | 1.644 |
| concurrent.characters | individual | encode | 6.315 | 0.731 |
| concurrent.characters | individual | decode | 11.861 | 0.840 |
| concurrent.characters | batch | author | 9.571 | 0.748 |
| concurrent.characters | batch | apply | 6.007 | 0.035 |
| concurrent.characters | batch | receive | 6.831 | 0.068 |
| concurrent.characters | batch | encode | 0.174 | 0.002 |
| concurrent.characters | batch | decode | 0.084 | 0.010 |
| concurrent.words | individual | author | 8.674 | 0.258 |
| concurrent.words | individual | apply | 7.361 | 0.308 |
| concurrent.words | individual | receive | 13.016 | 1.473 |
| concurrent.words | individual | encode | 6.487 | 0.462 |
| concurrent.words | individual | decode | 12.895 | 2.063 |
| concurrent.words | batch | author | 9.134 | 0.205 |
| concurrent.words | batch | apply | 6.263 | 0.071 |
| concurrent.words | batch | receive | 7.292 | 0.082 |
| concurrent.words | batch | encode | 0.479 | 0.005 |
| concurrent.words | batch | decode | 0.090 | 0.001 |
| concurrent.mixed | individual | author | 12.849 | 1.558 |
| concurrent.mixed | individual | apply | 11.088 | 0.107 |
| concurrent.mixed | individual | receive | 13.055 | 0.049 |
| concurrent.mixed | individual | encode | 9.012 | 0.414 |
| concurrent.mixed | individual | decode | 11.434 | 0.421 |
| concurrent.mixed | batch | author | 11.499 | 0.279 |
| concurrent.mixed | batch | apply | 8.516 | 0.145 |
| concurrent.mixed | batch | receive | 9.321 | 0.139 |
| concurrent.mixed | batch | encode | 0.381 | 0.012 |
| concurrent.mixed | batch | decode | 0.098 | 0.009 |
| causal.characters | individual | author | 9.986 | 0.112 |
| causal.characters | individual | apply | 7.514 | 0.947 |
| causal.characters | individual | receive | 9.436 | 1.431 |
| causal.characters | individual | encode | 8.360 | 0.890 |
| causal.characters | individual | decode | 11.454 | 0.948 |
| causal.characters | batch | author | 10.356 | 0.537 |
| causal.characters | batch | apply | 5.953 | 0.028 |
| causal.characters | batch | receive | 6.747 | 0.171 |
| causal.characters | batch | encode | 0.146 | 0.002 |
| causal.characters | batch | decode | 0.083 | 0.001 |
| causal.words | individual | author | 9.483 | 0.028 |
| causal.words | individual | apply | 7.580 | 0.111 |
| causal.words | individual | receive | 11.359 | 1.344 |
| causal.words | individual | encode | 8.034 | 0.717 |
| causal.words | individual | decode | 11.307 | 0.403 |
| causal.words | batch | author | 9.300 | 1.343 |
| causal.words | batch | apply | 6.512 | 0.020 |
| causal.words | batch | receive | 7.485 | 0.169 |
| causal.words | batch | encode | 0.396 | 0.010 |
| causal.words | batch | decode | 0.092 | 0.003 |
| causal.mixed | individual | author | 14.311 | 0.525 |
| causal.mixed | individual | apply | 11.775 | 0.834 |
| causal.mixed | individual | receive | 13.573 | 1.353 |
| causal.mixed | individual | encode | 8.025 | 1.196 |
| causal.mixed | individual | decode | 11.716 | 1.212 |
| causal.mixed | batch | author | 13.090 | 1.737 |
| causal.mixed | batch | apply | 8.795 | 0.034 |
| causal.mixed | batch | receive | 9.527 | 0.047 |
| causal.mixed | batch | encode | 0.299 | 0.009 |
| causal.mixed | batch | decode | 0.091 | 0.004 |

Measured on Node 24.22.3, V8 13.6.233.17-node.63, linux x64, AMD EPYC 7763 64-Core Processor. Both modes group each author's binary Gossip into one MessagePack message. Batch Footage is uncompressed. Receive includes MessagePack decoding; apply excludes it. Document size follows complete acknowledgement exchange. Memory estimates use one receiver recreated from that compact checkpoint in a fresh runtime, excluding the author runtime. Preparation, verification, destruction and explicit JS process garbage collection are outside timings.
