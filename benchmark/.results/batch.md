# Batch benchmarks

2026-12-30T02:53:45.160Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/52665409490)

3 runs, 6,000 edits per author. Concurrent authors edit independent views; causal authors exchange history before the second author edits. Median results.

| Workload | Mode | Author edits/s | Apply edits/s | Receive edits/s | Update/author KiB | Document KiB | Memory MiB |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| append | individual | 2,481,789 | 3,325,083 | 1,748,063 | 76.05 | 5.99 | 0.012 |
| append | batch | 2,867,752 | 297,781,528 | 420,138,646 | 5.88 | 5.99 | 0.012 |
| prepend | individual | 2,037,670 | 2,292,521 | 1,995,170 | 76.11 | 5.99 | 0.896 |
| prepend | batch | 2,022,202 | 3,180,736 | 3,317,791 | 5.89 | 5.99 | 0.896 |
| random.characters | individual | 1,393,855 | 1,668,919 | 1,490,855 | 82.09 | 28.31 | 0.917 |
| random.characters | batch | 1,369,622 | 2,479,980 | 2,462,489 | 22.95 | 28.31 | 0.917 |
| random.words | individual | 1,457,180 | 1,779,750 | 1,360,203 | 125.68 | 73.88 | 0.991 |
| random.words | batch | 1,419,008 | 2,414,681 | 2,265,295 | 59.71 | 73.88 | 0.991 |
| concurrent.characters | individual | 1,441,506 | 1,940,861 | 1,204,539 | 82.04 | 56.41 | 1.834 |
| concurrent.characters | batch | 1,684,344 | 2,418,107 | 2,132,487 | 22.92 | 56.41 | 1.834 |
| concurrent.words | individual | 1,712,228 | 1,776,489 | 1,152,799 | 125.74 | 147.81 | 1.981 |
| concurrent.words | batch | 1,304,780 | 2,317,260 | 2,008,376 | 59.79 | 147.81 | 1.981 |
| concurrent.mixed | individual | 1,022,356 | 1,368,114 | 1,109,320 | 154.61 | 97.82 | 1.505 |
| concurrent.mixed | batch | 1,261,786 | 1,723,528 | 1,576,007 | 56.87 | 97.82 | 1.505 |
| causal.characters | individual | 1,404,901 | 1,971,518 | 1,216,808 | 88.96 | 63.81 | 1.842 |
| causal.characters | batch | 1,584,731 | 2,376,591 | 2,093,753 | 23.18 | 63.81 | 1.842 |
| causal.words | individual | 1,365,648 | 1,622,974 | 1,370,267 | 135.13 | 156.41 | 1.989 |
| causal.words | batch | 1,393,421 | 2,226,253 | 1,884,880 | 60.68 | 156.41 | 1.989 |
| causal.mixed | individual | 919,020 | 1,348,109 | 1,098,410 | 161.05 | 103.75 | 1.509 |
| causal.mixed | batch | 1,026,530 | 1,646,122 | 1,505,803 | 57.34 | 103.75 | 1.509 |

## Timing dispersion

| Workload | Mode | Operation | Median ms | IQR ms |
| --- | --- | --- | ---: | ---: |
| append | individual | author | 2.418 | 0.069 |
| append | individual | apply | 1.804 | 2.592 |
| append | individual | receive | 3.432 | 3.605 |
| append | individual | encode | 3.654 | 0.498 |
| append | individual | decode | 5.342 | 0.049 |
| append | batch | author | 2.092 | 0.681 |
| append | batch | apply | 0.020 | 0.006 |
| append | batch | receive | 0.014 | 0.003 |
| append | batch | encode | 0.102 | 0.038 |
| append | batch | decode | 0.059 | 0.023 |
| prepend | individual | author | 2.945 | 0.305 |
| prepend | individual | apply | 2.617 | 0.262 |
| prepend | individual | receive | 3.007 | 0.731 |
| prepend | individual | encode | 3.826 | 0.464 |
| prepend | individual | decode | 4.673 | 0.329 |
| prepend | batch | author | 2.967 | 0.679 |
| prepend | batch | apply | 1.886 | 0.314 |
| prepend | batch | receive | 1.808 | 0.293 |
| prepend | batch | encode | 0.117 | 0.018 |
| prepend | batch | decode | 0.068 | 0.015 |
| random.characters | individual | author | 4.305 | 0.060 |
| random.characters | individual | apply | 3.595 | 0.656 |
| random.characters | individual | receive | 4.025 | 1.129 |
| random.characters | individual | encode | 3.447 | 0.745 |
| random.characters | individual | decode | 6.000 | 0.908 |
| random.characters | batch | author | 4.381 | 0.291 |
| random.characters | batch | apply | 2.419 | 0.161 |
| random.characters | batch | receive | 2.437 | 0.196 |
| random.characters | batch | encode | 0.110 | 0.006 |
| random.characters | batch | decode | 0.068 | 0.017 |
| random.words | individual | author | 4.118 | 0.315 |
| random.words | individual | apply | 3.371 | 0.621 |
| random.words | individual | receive | 4.411 | 0.386 |
| random.words | individual | encode | 3.075 | 0.358 |
| random.words | individual | decode | 5.609 | 0.835 |
| random.words | batch | author | 4.228 | 0.406 |
| random.words | batch | apply | 2.485 | 0.198 |
| random.words | batch | receive | 2.649 | 0.200 |
| random.words | batch | encode | 0.233 | 0.022 |
| random.words | batch | decode | 0.072 | 0.008 |
| concurrent.characters | individual | author | 8.325 | 0.773 |
| concurrent.characters | individual | apply | 6.183 | 0.327 |
| concurrent.characters | individual | receive | 9.962 | 0.166 |
| concurrent.characters | individual | encode | 5.144 | 0.905 |
| concurrent.characters | individual | decode | 8.353 | 0.616 |
| concurrent.characters | batch | author | 7.124 | 0.160 |
| concurrent.characters | batch | apply | 4.963 | 0.127 |
| concurrent.characters | batch | receive | 5.627 | 0.041 |
| concurrent.characters | batch | encode | 0.183 | 0.006 |
| concurrent.characters | batch | decode | 0.080 | 0.006 |
| concurrent.words | individual | author | 7.008 | 0.606 |
| concurrent.words | individual | apply | 6.755 | 0.211 |
| concurrent.words | individual | receive | 10.409 | 1.273 |
| concurrent.words | individual | encode | 5.018 | 0.847 |
| concurrent.words | individual | decode | 9.221 | 1.607 |
| concurrent.words | batch | author | 9.197 | 1.165 |
| concurrent.words | batch | apply | 5.179 | 0.064 |
| concurrent.words | batch | receive | 5.975 | 0.102 |
| concurrent.words | batch | encode | 0.407 | 0.033 |
| concurrent.words | batch | decode | 0.088 | 0.005 |
| concurrent.mixed | individual | author | 11.738 | 1.180 |
| concurrent.mixed | individual | apply | 8.771 | 0.610 |
| concurrent.mixed | individual | receive | 10.817 | 1.156 |
| concurrent.mixed | individual | encode | 6.394 | 0.322 |
| concurrent.mixed | individual | decode | 8.415 | 0.278 |
| concurrent.mixed | batch | author | 9.510 | 0.810 |
| concurrent.mixed | batch | apply | 6.962 | 0.043 |
| concurrent.mixed | batch | receive | 7.614 | 0.032 |
| concurrent.mixed | batch | encode | 0.340 | 0.017 |
| concurrent.mixed | batch | decode | 0.082 | 0.007 |
| causal.characters | individual | author | 8.542 | 0.961 |
| causal.characters | individual | apply | 6.087 | 0.031 |
| causal.characters | individual | receive | 9.862 | 0.165 |
| causal.characters | individual | encode | 4.683 | 0.532 |
| causal.characters | individual | decode | 9.053 | 0.600 |
| causal.characters | batch | author | 7.572 | 0.480 |
| causal.characters | batch | apply | 5.049 | 0.016 |
| causal.characters | batch | receive | 5.731 | 0.075 |
| causal.characters | batch | encode | 0.151 | 0.027 |
| causal.characters | batch | decode | 0.090 | 0.013 |
| causal.words | individual | author | 8.787 | 0.466 |
| causal.words | individual | apply | 7.394 | 0.554 |
| causal.words | individual | receive | 8.757 | 0.277 |
| causal.words | individual | encode | 5.160 | 0.737 |
| causal.words | individual | decode | 10.146 | 0.542 |
| causal.words | batch | author | 8.612 | 0.985 |
| causal.words | batch | apply | 5.390 | 0.031 |
| causal.words | batch | receive | 6.366 | 0.010 |
| causal.words | batch | encode | 0.349 | 0.011 |
| causal.words | batch | decode | 0.090 | 0.005 |
| causal.mixed | individual | author | 13.057 | 0.539 |
| causal.mixed | individual | apply | 8.901 | 0.505 |
| causal.mixed | individual | receive | 10.925 | 1.330 |
| causal.mixed | individual | encode | 6.942 | 0.891 |
| causal.mixed | individual | decode | 7.951 | 0.783 |
| causal.mixed | batch | author | 11.690 | 1.107 |
| causal.mixed | batch | apply | 7.290 | 0.181 |
| causal.mixed | batch | receive | 7.969 | 0.395 |
| causal.mixed | batch | encode | 0.296 | 0.025 |
| causal.mixed | batch | decode | 0.097 | 0.008 |

Measured on Node 24.24.0, V8 13.6.233.17-node.66, linux x64, AMD EPYC 9V74 80-Core Processor. Both modes group each author's binary Gossip into one MessagePack message. Batch Footage is uncompressed. Receive includes MessagePack decoding; apply excludes it. Document size follows complete acknowledgement exchange. Memory estimates use one receiver recreated from that compact checkpoint in a fresh runtime, excluding the author runtime. Preparation, verification, destruction and explicit JS process garbage collection are outside timings.
