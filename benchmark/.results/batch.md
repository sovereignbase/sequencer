# Batch benchmarks

2026-11-29T08:36:19.858Z · local run

5 runs, 6,000 edits per author. Concurrent authors edit independent views; causal authors exchange history before the second author edits. Median results.

| Workload | Mode | Author edits/s | Apply edits/s | Receive edits/s | Update/author KiB | Document KiB | Memory MiB |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| append | individual | 2,231,645 | 772,211 | 587,953 | 76.05 | 5.99 | 0.012 |
| append | batch | 1,676,586 | 220,588,235 | 209,790,210 | 5.88 | 5.99 | 0.012 |
| prepend | individual | 1,118,777 | 1,238,595 | 669,045 | 76.11 | 5.99 | 0.896 |
| prepend | batch | 1,347,073 | 1,861,677 | 1,858,909 | 5.89 | 5.99 | 0.896 |
| random.characters | individual | 722,048 | 1,171,532 | 769,843 | 82.09 | 28.31 | 0.917 |
| random.characters | batch | 1,044,805 | 1,869,683 | 1,758,345 | 22.95 | 28.31 | 0.917 |
| random.words | individual | 973,141 | 1,279,100 | 842,862 | 125.68 | 73.88 | 0.991 |
| random.words | batch | 1,091,127 | 1,709,889 | 1,604,836 | 59.71 | 73.88 | 0.991 |
| concurrent.characters | individual | 959,892 | 1,354,325 | 891,511 | 82.04 | 56.41 | 1.834 |
| concurrent.characters | batch | 1,214,403 | 1,773,705 | 1,585,163 | 22.92 | 56.41 | 1.834 |
| concurrent.words | individual | 1,200,384 | 1,273,683 | 843,650 | 125.74 | 147.81 | 1.981 |
| concurrent.words | batch | 1,155,335 | 1,634,632 | 1,437,659 | 59.79 | 147.81 | 1.981 |
| concurrent.mixed | individual | 609,434 | 866,464 | 634,571 | 154.61 | 97.82 | 1.505 |
| concurrent.mixed | batch | 836,336 | 1,176,240 | 1,092,468 | 56.87 | 97.82 | 1.505 |
| causal.characters | individual | 1,077,161 | 1,239,733 | 905,012 | 88.96 | 63.81 | 1.842 |
| causal.characters | batch | 1,154,490 | 1,595,511 | 1,587,785 | 23.18 | 63.81 | 1.842 |
| causal.words | individual | 1,007,168 | 1,079,214 | 746,649 | 135.13 | 156.41 | 1.989 |
| causal.words | batch | 1,113,968 | 1,477,851 | 1,465,846 | 60.68 | 156.41 | 1.989 |
| causal.mixed | individual | 704,035 | 955,444 | 685,405 | 161.05 | 103.75 | 1.509 |
| causal.mixed | batch | 945,247 | 1,138,822 | 1,115,812 | 57.34 | 103.75 | 1.509 |

## Timing dispersion

| Workload | Mode | Operation | Median ms | IQR ms |
| --- | --- | --- | ---: | ---: |
| append | individual | author | 2.689 | 1.001 |
| append | individual | apply | 7.770 | 0.909 |
| append | individual | receive | 10.205 | 1.930 |
| append | individual | encode | 5.728 | 2.173 |
| append | individual | decode | 7.424 | 1.132 |
| append | batch | author | 3.579 | 1.555 |
| append | batch | apply | 0.027 | 0.014 |
| append | batch | receive | 0.029 | 0.026 |
| append | batch | encode | 0.245 | 0.099 |
| append | batch | decode | 0.116 | 0.115 |
| prepend | individual | author | 5.363 | 0.604 |
| prepend | individual | apply | 4.844 | 0.094 |
| prepend | individual | receive | 8.968 | 0.848 |
| prepend | individual | encode | 6.757 | 2.070 |
| prepend | individual | decode | 6.945 | 1.597 |
| prepend | batch | author | 4.454 | 1.869 |
| prepend | batch | apply | 3.223 | 1.544 |
| prepend | batch | receive | 3.228 | 0.440 |
| prepend | batch | encode | 0.319 | 0.079 |
| prepend | batch | decode | 0.124 | 0.022 |
| random.characters | individual | author | 8.310 | 1.088 |
| random.characters | individual | apply | 5.121 | 0.096 |
| random.characters | individual | receive | 7.794 | 0.746 |
| random.characters | individual | encode | 5.307 | 0.210 |
| random.characters | individual | decode | 7.948 | 1.971 |
| random.characters | batch | author | 5.743 | 1.134 |
| random.characters | batch | apply | 3.209 | 0.141 |
| random.characters | batch | receive | 3.412 | 0.118 |
| random.characters | batch | encode | 0.191 | 0.012 |
| random.characters | batch | decode | 0.117 | 0.010 |
| random.words | individual | author | 6.166 | 0.536 |
| random.words | individual | apply | 4.691 | 0.188 |
| random.words | individual | receive | 7.119 | 0.236 |
| random.words | individual | encode | 4.337 | 0.697 |
| random.words | individual | decode | 7.705 | 0.231 |
| random.words | batch | author | 5.499 | 0.471 |
| random.words | batch | apply | 3.509 | 0.108 |
| random.words | batch | receive | 3.739 | 0.295 |
| random.words | batch | encode | 0.426 | 0.029 |
| random.words | batch | decode | 0.108 | 0.004 |
| concurrent.characters | individual | author | 12.501 | 1.256 |
| concurrent.characters | individual | apply | 8.861 | 0.204 |
| concurrent.characters | individual | receive | 13.460 | 5.695 |
| concurrent.characters | individual | encode | 8.215 | 2.325 |
| concurrent.characters | individual | decode | 11.581 | 1.408 |
| concurrent.characters | batch | author | 9.881 | 1.073 |
| concurrent.characters | batch | apply | 6.765 | 1.015 |
| concurrent.characters | batch | receive | 7.570 | 0.026 |
| concurrent.characters | batch | encode | 0.327 | 0.152 |
| concurrent.characters | batch | decode | 0.122 | 0.006 |
| concurrent.words | individual | author | 9.997 | 0.807 |
| concurrent.words | individual | apply | 9.422 | 0.396 |
| concurrent.words | individual | receive | 14.224 | 1.466 |
| concurrent.words | individual | encode | 8.232 | 0.728 |
| concurrent.words | individual | decode | 11.584 | 0.642 |
| concurrent.words | batch | author | 10.387 | 1.405 |
| concurrent.words | batch | apply | 7.341 | 0.173 |
| concurrent.words | batch | receive | 8.347 | 0.144 |
| concurrent.words | batch | encode | 0.831 | 0.093 |
| concurrent.words | batch | decode | 0.125 | 0.006 |
| concurrent.mixed | individual | author | 19.690 | 10.717 |
| concurrent.mixed | individual | apply | 13.849 | 1.512 |
| concurrent.mixed | individual | receive | 18.910 | 1.957 |
| concurrent.mixed | individual | encode | 10.327 | 2.651 |
| concurrent.mixed | individual | decode | 10.957 | 1.518 |
| concurrent.mixed | batch | author | 14.348 | 2.581 |
| concurrent.mixed | batch | apply | 10.202 | 0.501 |
| concurrent.mixed | batch | receive | 10.984 | 0.437 |
| concurrent.mixed | batch | encode | 0.672 | 0.094 |
| concurrent.mixed | batch | decode | 0.130 | 0.038 |
| causal.characters | individual | author | 11.140 | 1.395 |
| causal.characters | individual | apply | 9.679 | 0.831 |
| causal.characters | individual | receive | 13.259 | 1.004 |
| causal.characters | individual | encode | 7.517 | 0.985 |
| causal.characters | individual | decode | 11.851 | 2.118 |
| causal.characters | batch | author | 10.394 | 3.076 |
| causal.characters | batch | apply | 7.521 | 0.740 |
| causal.characters | batch | receive | 7.558 | 0.124 |
| causal.characters | batch | encode | 0.242 | 0.016 |
| causal.characters | batch | decode | 0.110 | 0.007 |
| causal.words | individual | author | 11.915 | 2.412 |
| causal.words | individual | apply | 11.119 | 0.736 |
| causal.words | individual | receive | 16.072 | 2.944 |
| causal.words | individual | encode | 9.269 | 1.507 |
| causal.words | individual | decode | 12.524 | 2.326 |
| causal.words | batch | author | 10.772 | 1.404 |
| causal.words | batch | apply | 8.120 | 1.036 |
| causal.words | batch | receive | 8.186 | 0.173 |
| causal.words | batch | encode | 0.713 | 0.035 |
| causal.words | batch | decode | 0.136 | 0.012 |
| causal.mixed | individual | author | 17.045 | 3.135 |
| causal.mixed | individual | apply | 12.560 | 0.314 |
| causal.mixed | individual | receive | 17.508 | 0.741 |
| causal.mixed | individual | encode | 9.281 | 1.727 |
| causal.mixed | individual | decode | 11.384 | 1.858 |
| causal.mixed | batch | author | 12.695 | 0.637 |
| causal.mixed | batch | apply | 10.537 | 0.183 |
| causal.mixed | batch | receive | 10.755 | 1.029 |
| causal.mixed | batch | encode | 0.492 | 0.022 |
| causal.mixed | batch | decode | 0.135 | 0.004 |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. Both modes group each author's binary Gossip into one MessagePack message. Batch Footage is uncompressed. Receive includes MessagePack decoding; apply excludes it. Document size follows complete acknowledgement exchange. Memory estimates use one receiver recreated from that compact checkpoint in a fresh runtime, excluding the author runtime. Preparation, verification, destruction and explicit JS process garbage collection are outside timings.
