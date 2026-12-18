# Batch benchmarks

2026-12-18T18:02:15.086Z · local run

3 runs, 6,000 edits per author. Concurrent authors edit independent views; causal authors exchange history before the second author edits. Median results.

| Workload | Mode | Author edits/s | Apply edits/s | Receive edits/s | Update/author KiB | Document KiB | Memory MiB |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| append | individual | 369,151 | 613,221 | 582,270 | 76.07 | 6.01 | 0.00 |
| append | group | 663,379 | 136,054,422 | 157,068,063 | 5.91 | 6.01 | 0.00 |
| prepend | individual | 765,345 | 673,061 | 589,599 | 76.14 | 6.02 | 0.88 |
| prepend | group | 639,891 | 1,901,080 | 1,803,860 | 5.91 | 6.02 | 0.88 |
| random.characters | individual | 545,688 | 530,771 | 580,131 | 82.11 | 28.33 | 0.91 |
| random.characters | group | 592,979 | 1,395,057 | 1,291,100 | 22.97 | 28.33 | 0.91 |
| random.words | individual | 325,728 | 298,423 | 388,853 | 125.70 | 73.90 | 0.92 |
| random.words | group | 351,422 | 856,751 | 1,015,297 | 59.73 | 73.90 | 0.92 |
| concurrent.characters | individual | 361,609 | 543,481 | 484,463 | 82.07 | 56.43 | 1.81 |
| concurrent.characters | group | 502,092 | 1,027,732 | 1,005,278 | 22.94 | 56.43 | 1.81 |
| concurrent.words | individual | 417,008 | 430,569 | 516,473 | 125.77 | 147.83 | 1.84 |
| concurrent.words | group | 662,705 | 1,017,561 | 1,026,975 | 59.81 | 147.83 | 1.84 |
| concurrent.mixed | individual | 399,439 | 420,924 | 384,760 | 154.63 | 97.85 | 1.42 |
| concurrent.mixed | group | 462,561 | 1,010,603 | 1,009,914 | 56.89 | 97.85 | 1.42 |
| causal.characters | individual | 514,271 | 565,507 | 532,160 | 88.99 | 63.83 | 1.82 |
| causal.characters | group | 633,255 | 1,372,778 | 1,286,891 | 23.21 | 63.83 | 1.82 |
| causal.words | individual | 476,984 | 594,309 | 525,403 | 135.16 | 156.43 | 1.85 |
| causal.words | group | 672,243 | 1,271,617 | 1,205,715 | 60.70 | 156.43 | 1.85 |
| causal.mixed | individual | 399,208 | 418,709 | 376,013 | 161.08 | 103.77 | 1.42 |
| causal.mixed | group | 461,425 | 1,077,344 | 1,098,690 | 57.36 | 103.77 | 1.42 |

## Timing dispersion

| Workload | Mode | Operation | Median ms | IQR ms |
| --- | --- | --- | ---: | ---: |
| append | individual | author | 16.253 | 4.278 |
| append | individual | apply | 9.784 | 1.546 |
| append | individual | receive | 10.304 | 2.602 |
| append | individual | encode | 6.130 | 0.512 |
| append | individual | decode | 6.992 | 1.073 |
| append | group | author | 9.045 | 1.398 |
| append | group | apply | 0.044 | 0.001 |
| append | group | receive | 0.038 | 0.012 |
| append | group | encode | 0.469 | 0.130 |
| append | group | decode | 0.114 | 0.016 |
| prepend | individual | author | 7.840 | 8.588 |
| prepend | individual | apply | 8.914 | 1.686 |
| prepend | individual | receive | 10.176 | 2.803 |
| prepend | individual | encode | 5.947 | 0.818 |
| prepend | individual | decode | 7.382 | 0.699 |
| prepend | group | author | 9.377 | 0.959 |
| prepend | group | apply | 3.156 | 0.327 |
| prepend | group | receive | 3.326 | 0.270 |
| prepend | group | encode | 0.488 | 0.081 |
| prepend | group | decode | 0.138 | 0.014 |
| random.characters | individual | author | 10.995 | 1.108 |
| random.characters | individual | apply | 11.304 | 1.897 |
| random.characters | individual | receive | 10.343 | 4.024 |
| random.characters | individual | encode | 5.741 | 0.738 |
| random.characters | individual | decode | 9.848 | 1.929 |
| random.characters | group | author | 10.118 | 4.637 |
| random.characters | group | apply | 4.301 | 1.503 |
| random.characters | group | receive | 4.647 | 1.157 |
| random.characters | group | encode | 0.597 | 0.092 |
| random.characters | group | decode | 0.122 | 0.052 |
| random.words | individual | author | 18.420 | 4.375 |
| random.words | individual | apply | 20.106 | 6.348 |
| random.words | individual | receive | 15.430 | 4.165 |
| random.words | individual | encode | 9.543 | 2.697 |
| random.words | individual | decode | 15.604 | 8.005 |
| random.words | group | author | 17.073 | 3.568 |
| random.words | group | apply | 7.003 | 0.747 |
| random.words | group | receive | 5.910 | 0.572 |
| random.words | group | encode | 0.914 | 0.115 |
| random.words | group | decode | 0.200 | 0.017 |
| concurrent.characters | individual | author | 33.185 | 5.190 |
| concurrent.characters | individual | apply | 22.080 | 0.812 |
| concurrent.characters | individual | receive | 24.770 | 2.794 |
| concurrent.characters | individual | encode | 10.037 | 1.671 |
| concurrent.characters | individual | decode | 13.680 | 1.547 |
| concurrent.characters | group | author | 23.900 | 1.541 |
| concurrent.characters | group | apply | 11.676 | 3.698 |
| concurrent.characters | group | receive | 11.937 | 1.412 |
| concurrent.characters | group | encode | 0.820 | 0.117 |
| concurrent.characters | group | decode | 0.218 | 0.020 |
| concurrent.words | individual | author | 28.776 | 3.619 |
| concurrent.words | individual | apply | 27.870 | 4.797 |
| concurrent.words | individual | receive | 23.235 | 4.896 |
| concurrent.words | individual | encode | 9.572 | 1.250 |
| concurrent.words | individual | decode | 11.734 | 6.195 |
| concurrent.words | group | author | 18.108 | 3.144 |
| concurrent.words | group | apply | 11.793 | 1.074 |
| concurrent.words | group | receive | 11.685 | 3.032 |
| concurrent.words | group | encode | 1.268 | 0.122 |
| concurrent.words | group | decode | 0.191 | 0.007 |
| concurrent.mixed | individual | author | 30.042 | 3.434 |
| concurrent.mixed | individual | apply | 28.509 | 0.567 |
| concurrent.mixed | individual | receive | 31.188 | 1.121 |
| concurrent.mixed | individual | encode | 9.967 | 1.513 |
| concurrent.mixed | individual | decode | 9.902 | 0.309 |
| concurrent.mixed | group | author | 25.942 | 11.974 |
| concurrent.mixed | group | apply | 11.874 | 1.728 |
| concurrent.mixed | group | receive | 11.882 | 0.954 |
| concurrent.mixed | group | encode | 1.085 | 2.914 |
| concurrent.mixed | group | decode | 0.173 | 0.100 |
| causal.characters | individual | author | 23.334 | 2.412 |
| causal.characters | individual | apply | 21.220 | 0.921 |
| causal.characters | individual | receive | 22.550 | 2.035 |
| causal.characters | individual | encode | 8.009 | 0.319 |
| causal.characters | individual | decode | 10.489 | 0.555 |
| causal.characters | group | author | 18.950 | 0.519 |
| causal.characters | group | apply | 8.741 | 0.072 |
| causal.characters | group | receive | 9.325 | 0.307 |
| causal.characters | group | encode | 0.461 | 0.023 |
| causal.characters | group | decode | 0.171 | 0.010 |
| causal.words | individual | author | 25.158 | 2.027 |
| causal.words | individual | apply | 20.192 | 0.806 |
| causal.words | individual | receive | 22.840 | 1.896 |
| causal.words | individual | encode | 10.169 | 1.707 |
| causal.words | individual | decode | 10.275 | 2.663 |
| causal.words | group | author | 17.851 | 0.592 |
| causal.words | group | apply | 9.437 | 0.147 |
| causal.words | group | receive | 9.953 | 0.077 |
| causal.words | group | encode | 0.889 | 0.050 |
| causal.words | group | decode | 0.212 | 0.024 |
| causal.mixed | individual | author | 30.059 | 14.871 |
| causal.mixed | individual | apply | 28.659 | 3.091 |
| causal.mixed | individual | receive | 31.914 | 3.932 |
| causal.mixed | individual | encode | 11.207 | 2.570 |
| causal.mixed | individual | decode | 10.546 | 2.617 |
| causal.mixed | group | author | 26.006 | 11.677 |
| causal.mixed | group | apply | 11.138 | 2.140 |
| causal.mixed | group | receive | 10.922 | 4.073 |
| causal.mixed | group | encode | 0.743 | 0.299 |
| causal.mixed | group | decode | 0.176 | 0.104 |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. Both modes group each author's binary Gossip into one MessagePack message. Batch Footage is uncompressed. Receive includes MessagePack decoding; apply excludes it. Document size follows complete acknowledgement exchange. Memory estimates include native allocations and JS array slots, including Footage arrays, for one receiver recreated from that compact checkpoint in a fresh runtime. The author runtime and referenced payload contents are excluded. Preparation, verification, destruction and explicit JS process garbage collection are outside timings.
