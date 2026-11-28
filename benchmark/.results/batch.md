# Batch benchmarks

2026-11-28T15:21:40.831Z · local run

5 runs, 6,000 edits per author. Concurrent authors edit independent views; causal authors exchange history before the second author edits. Median results.

| Workload | Mode | Author edits/s | Apply edits/s | Receive edits/s | Update/author KiB | Document KiB | Memory MiB |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| append | individual | 1,778,726 | 1,115,014 | 578,860 | 76.05 | 5.99 | 0.012 |
| append | batch | 2,294,455 | 246,913,580 | 212,014,134 | 5.88 | 5.99 | 0.012 |
| prepend | individual | 1,617,425 | 1,476,959 | 846,489 | 76.11 | 5.99 | 0.896 |
| prepend | batch | 1,719,888 | 2,424,144 | 2,255,894 | 5.89 | 5.99 | 0.896 |
| random.characters | individual | 816,704 | 1,228,602 | 769,468 | 82.09 | 28.31 | 0.917 |
| random.characters | batch | 1,041,486 | 1,596,891 | 1,528,546 | 22.95 | 28.31 | 0.917 |
| random.words | individual | 1,049,098 | 1,017,294 | 760,389 | 125.68 | 73.88 | 0.991 |
| random.words | batch | 1,051,138 | 1,725,874 | 1,646,181 | 59.71 | 73.88 | 0.991 |
| concurrent.characters | individual | 1,305,511 | 1,210,788 | 802,633 | 82.04 | 56.41 | 1.834 |
| concurrent.characters | batch | 1,310,144 | 1,789,309 | 1,618,341 | 22.92 | 56.41 | 1.834 |
| concurrent.words | individual | 1,124,765 | 1,296,274 | 872,911 | 125.74 | 147.81 | 1.981 |
| concurrent.words | batch | 1,324,884 | 1,714,433 | 1,542,734 | 59.79 | 147.81 | 1.981 |
| concurrent.mixed | individual | 668,226 | 909,532 | 675,900 | 154.61 | 97.82 | 1.505 |
| concurrent.mixed | batch | 1,041,305 | 1,190,582 | 1,197,509 | 56.87 | 97.82 | 1.505 |
| causal.characters | individual | 1,199,760 | 1,442,481 | 977,079 | 88.96 | 63.81 | 1.842 |
| causal.characters | batch | 1,314,982 | 1,822,794 | 1,618,210 | 23.18 | 63.81 | 1.842 |
| causal.words | individual | 1,144,623 | 1,316,093 | 819,264 | 135.13 | 156.41 | 1.989 |
| causal.words | batch | 1,192,689 | 1,604,107 | 1,515,190 | 60.68 | 156.41 | 1.989 |
| causal.mixed | individual | 732,632 | 970,183 | 686,452 | 161.05 | 103.75 | 1.509 |
| causal.mixed | batch | 874,534 | 1,158,458 | 1,114,817 | 57.34 | 103.75 | 1.509 |

## Timing dispersion

| Workload | Mode | Operation | Median ms | IQR ms |
| --- | --- | --- | ---: | ---: |
| append | individual | author | 3.373 | 1.665 |
| append | individual | apply | 5.381 | 0.171 |
| append | individual | receive | 10.365 | 0.571 |
| append | individual | encode | 6.546 | 1.447 |
| append | individual | decode | 7.115 | 0.499 |
| append | batch | author | 2.615 | 0.299 |
| append | batch | apply | 0.024 | 0.003 |
| append | batch | receive | 0.028 | 0.001 |
| append | batch | encode | 0.193 | 0.009 |
| append | batch | decode | 0.096 | 0.001 |
| prepend | individual | author | 3.710 | 0.843 |
| prepend | individual | apply | 4.062 | 0.310 |
| prepend | individual | receive | 7.088 | 0.142 |
| prepend | individual | encode | 5.463 | 0.460 |
| prepend | individual | decode | 6.611 | 2.596 |
| prepend | batch | author | 3.489 | 0.442 |
| prepend | batch | apply | 2.475 | 0.096 |
| prepend | batch | receive | 2.660 | 0.128 |
| prepend | batch | encode | 0.254 | 0.043 |
| prepend | batch | decode | 0.115 | 0.009 |
| random.characters | individual | author | 7.347 | 1.970 |
| random.characters | individual | apply | 4.884 | 0.086 |
| random.characters | individual | receive | 7.798 | 0.866 |
| random.characters | individual | encode | 7.653 | 1.546 |
| random.characters | individual | decode | 7.817 | 1.001 |
| random.characters | batch | author | 5.761 | 0.213 |
| random.characters | batch | apply | 3.757 | 0.127 |
| random.characters | batch | receive | 3.925 | 0.385 |
| random.characters | batch | encode | 0.215 | 0.030 |
| random.characters | batch | decode | 0.107 | 0.015 |
| random.words | individual | author | 5.719 | 0.995 |
| random.words | individual | apply | 5.898 | 0.926 |
| random.words | individual | receive | 7.891 | 0.857 |
| random.words | individual | encode | 4.381 | 0.784 |
| random.words | individual | decode | 8.031 | 1.124 |
| random.words | batch | author | 5.708 | 0.119 |
| random.words | batch | apply | 3.476 | 0.107 |
| random.words | batch | receive | 3.645 | 0.153 |
| random.words | batch | encode | 0.398 | 0.050 |
| random.words | batch | decode | 0.103 | 0.005 |
| concurrent.characters | individual | author | 9.192 | 0.566 |
| concurrent.characters | individual | apply | 9.911 | 0.146 |
| concurrent.characters | individual | receive | 14.951 | 0.194 |
| concurrent.characters | individual | encode | 7.699 | 0.133 |
| concurrent.characters | individual | decode | 10.424 | 0.333 |
| concurrent.characters | batch | author | 9.159 | 0.263 |
| concurrent.characters | batch | apply | 6.707 | 0.686 |
| concurrent.characters | batch | receive | 7.415 | 0.796 |
| concurrent.characters | batch | encode | 0.308 | 0.027 |
| concurrent.characters | batch | decode | 0.115 | 0.008 |
| concurrent.words | individual | author | 10.669 | 1.165 |
| concurrent.words | individual | apply | 9.257 | 1.418 |
| concurrent.words | individual | receive | 13.747 | 0.288 |
| concurrent.words | individual | encode | 8.270 | 0.822 |
| concurrent.words | individual | decode | 12.346 | 2.142 |
| concurrent.words | batch | author | 9.057 | 0.697 |
| concurrent.words | batch | apply | 6.999 | 0.164 |
| concurrent.words | batch | receive | 7.778 | 0.530 |
| concurrent.words | batch | encode | 0.782 | 0.122 |
| concurrent.words | batch | decode | 0.126 | 0.013 |
| concurrent.mixed | individual | author | 17.958 | 1.443 |
| concurrent.mixed | individual | apply | 13.194 | 0.353 |
| concurrent.mixed | individual | receive | 17.754 | 0.712 |
| concurrent.mixed | individual | encode | 8.442 | 0.624 |
| concurrent.mixed | individual | decode | 10.842 | 0.880 |
| concurrent.mixed | batch | author | 11.524 | 0.518 |
| concurrent.mixed | batch | apply | 10.079 | 0.178 |
| concurrent.mixed | batch | receive | 10.021 | 0.825 |
| concurrent.mixed | batch | encode | 0.561 | 0.058 |
| concurrent.mixed | batch | decode | 0.133 | 0.035 |
| causal.characters | individual | author | 10.002 | 0.098 |
| causal.characters | individual | apply | 8.319 | 0.318 |
| causal.characters | individual | receive | 12.282 | 0.652 |
| causal.characters | individual | encode | 7.320 | 0.610 |
| causal.characters | individual | decode | 10.635 | 1.016 |
| causal.characters | batch | author | 9.126 | 0.269 |
| causal.characters | batch | apply | 6.583 | 0.056 |
| causal.characters | batch | receive | 7.416 | 0.250 |
| causal.characters | batch | encode | 0.247 | 0.103 |
| causal.characters | batch | decode | 0.118 | 0.014 |
| causal.words | individual | author | 10.484 | 0.207 |
| causal.words | individual | apply | 9.118 | 0.096 |
| causal.words | individual | receive | 14.647 | 1.228 |
| causal.words | individual | encode | 8.943 | 1.135 |
| causal.words | individual | decode | 10.982 | 0.369 |
| causal.words | batch | author | 10.061 | 0.854 |
| causal.words | batch | apply | 7.481 | 0.214 |
| causal.words | batch | receive | 7.920 | 0.178 |
| causal.words | batch | encode | 0.566 | 0.096 |
| causal.words | batch | decode | 0.119 | 0.008 |
| causal.mixed | individual | author | 16.379 | 2.511 |
| causal.mixed | individual | apply | 12.369 | 0.631 |
| causal.mixed | individual | receive | 17.481 | 1.300 |
| causal.mixed | individual | encode | 11.845 | 3.033 |
| causal.mixed | individual | decode | 11.247 | 2.164 |
| causal.mixed | batch | author | 13.722 | 1.095 |
| causal.mixed | batch | apply | 10.359 | 0.458 |
| causal.mixed | batch | receive | 10.764 | 0.944 |
| causal.mixed | batch | encode | 0.492 | 0.045 |
| causal.mixed | batch | decode | 0.137 | 0.023 |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. Both modes group each author's binary Gossip into one MessagePack message. Batch Footage is uncompressed. Receive includes MessagePack decoding; apply excludes it. Document size follows complete acknowledgement exchange. Memory estimates use one receiver recreated from that compact checkpoint in a fresh runtime, excluding the author runtime. Preparation, verification, destruction and explicit JS process garbage collection are outside timings.
