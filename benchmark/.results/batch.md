# Batch benchmarks

2026-12-10T13:03:05.704Z · local run

3 runs, 6,000 edits per author. Concurrent authors edit independent views; causal authors exchange history before the second author edits. Median results.

| Workload | Mode | Author edits/s | Apply edits/s | Receive edits/s | Update/author KiB | Document KiB | Memory MiB |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| append | individual | 2,483,444 | 3,354,579 | 1,347,558 | 76.05 | 5.99 | 0.012 |
| append | batch | 2,039,914 | 422,535,211 | 408,163,265 | 5.88 | 5.99 | 0.012 |
| prepend | individual | 1,777,725 | 2,262,870 | 1,162,746 | 76.11 | 5.99 | 0.896 |
| prepend | batch | 1,675,042 | 3,010,537 | 2,740,727 | 5.89 | 5.99 | 0.896 |
| random.characters | individual | 1,118,235 | 1,436,747 | 914,035 | 82.09 | 28.31 | 0.917 |
| random.characters | batch | 961,816 | 1,539,211 | 1,362,119 | 22.95 | 28.31 | 0.917 |
| random.words | individual | 983,865 | 1,202,959 | 780,579 | 125.68 | 73.88 | 0.991 |
| random.words | batch | 866,614 | 1,497,380 | 1,413,494 | 59.71 | 73.88 | 0.991 |
| concurrent.characters | individual | 1,201,947 | 1,310,788 | 952,011 | 82.04 | 56.41 | 1.834 |
| concurrent.characters | batch | 1,101,847 | 1,749,144 | 1,525,669 | 22.92 | 56.41 | 1.834 |
| concurrent.words | individual | 1,145,771 | 1,181,323 | 815,472 | 125.74 | 147.81 | 1.981 |
| concurrent.words | batch | 968,828 | 1,599,083 | 1,395,187 | 59.79 | 147.81 | 1.981 |
| concurrent.mixed | individual | 730,985 | 932,821 | 691,296 | 154.61 | 97.82 | 1.505 |
| concurrent.mixed | batch | 913,965 | 1,158,268 | 1,105,828 | 56.87 | 97.83 | 1.505 |
| causal.characters | individual | 994,052 | 1,260,385 | 878,657 | 88.96 | 63.81 | 1.842 |
| causal.characters | batch | 1,161,913 | 1,785,608 | 1,497,436 | 23.18 | 63.81 | 1.842 |
| causal.words | individual | 1,071,792 | 1,241,041 | 801,775 | 135.13 | 156.41 | 1.989 |
| causal.words | batch | 1,114,920 | 1,571,524 | 1,322,416 | 60.68 | 156.41 | 1.989 |
| causal.mixed | individual | 747,976 | 956,137 | 695,567 | 161.05 | 103.75 | 1.509 |
| causal.mixed | batch | 874,158 | 1,176,840 | 1,091,485 | 57.34 | 103.75 | 1.509 |

## Timing dispersion

| Workload | Mode | Operation | Median ms | IQR ms |
| --- | --- | --- | ---: | ---: |
| append | individual | author | 2.416 | 0.777 |
| append | individual | apply | 1.789 | 3.316 |
| append | individual | receive | 4.452 | 2.261 |
| append | individual | encode | 5.372 | 1.218 |
| append | individual | decode | 5.104 | 1.489 |
| append | batch | author | 2.941 | 0.222 |
| append | batch | apply | 0.014 | 0.006 |
| append | batch | receive | 0.015 | 0.009 |
| append | batch | encode | 0.185 | 0.031 |
| append | batch | decode | 0.100 | 0.007 |
| prepend | individual | author | 3.375 | 0.243 |
| prepend | individual | apply | 2.651 | 1.161 |
| prepend | individual | receive | 5.160 | 1.396 |
| prepend | individual | encode | 6.012 | 0.444 |
| prepend | individual | decode | 4.411 | 1.761 |
| prepend | batch | author | 3.582 | 0.246 |
| prepend | batch | apply | 1.993 | 0.724 |
| prepend | batch | receive | 2.189 | 0.556 |
| prepend | batch | encode | 0.196 | 0.012 |
| prepend | batch | decode | 0.099 | 0.006 |
| random.characters | individual | author | 5.366 | 0.506 |
| random.characters | individual | apply | 4.176 | 0.819 |
| random.characters | individual | receive | 6.564 | 1.462 |
| random.characters | individual | encode | 5.732 | 0.648 |
| random.characters | individual | decode | 5.585 | 1.191 |
| random.characters | batch | author | 6.238 | 1.901 |
| random.characters | batch | apply | 3.898 | 1.364 |
| random.characters | batch | receive | 4.405 | 1.041 |
| random.characters | batch | encode | 0.215 | 0.057 |
| random.characters | batch | decode | 0.115 | 0.049 |
| random.words | individual | author | 6.098 | 0.425 |
| random.words | individual | apply | 4.988 | 0.193 |
| random.words | individual | receive | 7.687 | 0.854 |
| random.words | individual | encode | 3.958 | 0.688 |
| random.words | individual | decode | 7.320 | 1.903 |
| random.words | batch | author | 6.924 | 1.263 |
| random.words | batch | apply | 4.007 | 0.288 |
| random.words | batch | receive | 4.245 | 0.516 |
| random.words | batch | encode | 0.419 | 0.024 |
| random.words | batch | decode | 0.108 | 0.006 |
| concurrent.characters | individual | author | 9.984 | 0.553 |
| concurrent.characters | individual | apply | 9.155 | 0.590 |
| concurrent.characters | individual | receive | 12.605 | 0.443 |
| concurrent.characters | individual | encode | 7.915 | 0.326 |
| concurrent.characters | individual | decode | 11.233 | 0.905 |
| concurrent.characters | batch | author | 10.891 | 4.007 |
| concurrent.characters | batch | apply | 6.860 | 3.877 |
| concurrent.characters | batch | receive | 7.865 | 3.880 |
| concurrent.characters | batch | encode | 0.347 | 0.173 |
| concurrent.characters | batch | decode | 0.119 | 0.087 |
| concurrent.words | individual | author | 10.473 | 0.993 |
| concurrent.words | individual | apply | 10.158 | 0.793 |
| concurrent.words | individual | receive | 14.715 | 0.986 |
| concurrent.words | individual | encode | 8.630 | 1.344 |
| concurrent.words | individual | decode | 12.765 | 0.910 |
| concurrent.words | batch | author | 12.386 | 1.542 |
| concurrent.words | batch | apply | 7.504 | 0.718 |
| concurrent.words | batch | receive | 8.601 | 0.928 |
| concurrent.words | batch | encode | 0.805 | 0.201 |
| concurrent.words | batch | decode | 0.135 | 0.043 |
| concurrent.mixed | individual | author | 16.416 | 1.262 |
| concurrent.mixed | individual | apply | 12.864 | 0.065 |
| concurrent.mixed | individual | receive | 17.359 | 0.724 |
| concurrent.mixed | individual | encode | 8.723 | 1.193 |
| concurrent.mixed | individual | decode | 10.726 | 0.507 |
| concurrent.mixed | batch | author | 13.130 | 0.260 |
| concurrent.mixed | batch | apply | 10.360 | 0.071 |
| concurrent.mixed | batch | receive | 10.852 | 0.348 |
| concurrent.mixed | batch | encode | 0.530 | 0.041 |
| concurrent.mixed | batch | decode | 0.132 | 0.012 |
| causal.characters | individual | author | 12.072 | 1.283 |
| causal.characters | individual | apply | 9.521 | 0.393 |
| causal.characters | individual | receive | 13.657 | 0.948 |
| causal.characters | individual | encode | 7.609 | 0.721 |
| causal.characters | individual | decode | 11.360 | 0.511 |
| causal.characters | batch | author | 10.328 | 0.620 |
| causal.characters | batch | apply | 6.720 | 0.145 |
| causal.characters | batch | receive | 8.014 | 0.282 |
| causal.characters | batch | encode | 0.267 | 0.024 |
| causal.characters | batch | decode | 0.111 | 0.001 |
| causal.words | individual | author | 11.196 | 0.313 |
| causal.words | individual | apply | 9.669 | 0.054 |
| causal.words | individual | receive | 14.967 | 0.570 |
| causal.words | individual | encode | 9.431 | 1.129 |
| causal.words | individual | decode | 10.016 | 0.969 |
| causal.words | batch | author | 10.763 | 0.504 |
| causal.words | batch | apply | 7.636 | 0.072 |
| causal.words | batch | receive | 9.074 | 0.697 |
| causal.words | batch | encode | 0.575 | 0.005 |
| causal.words | batch | decode | 0.118 | 0.002 |
| causal.mixed | individual | author | 16.043 | 0.517 |
| causal.mixed | individual | apply | 12.550 | 0.486 |
| causal.mixed | individual | receive | 17.252 | 0.638 |
| causal.mixed | individual | encode | 10.041 | 0.799 |
| causal.mixed | individual | decode | 10.288 | 0.181 |
| causal.mixed | batch | author | 13.727 | 0.285 |
| causal.mixed | batch | apply | 10.197 | 0.321 |
| causal.mixed | batch | receive | 10.994 | 1.302 |
| causal.mixed | batch | encode | 0.447 | 0.021 |
| causal.mixed | batch | decode | 0.123 | 0.013 |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. Both modes group each author's binary Gossip into one MessagePack message. Batch Footage is uncompressed. Receive includes MessagePack decoding; apply excludes it. Document size follows complete acknowledgement exchange. Memory estimates use one receiver recreated from that compact checkpoint in a fresh runtime, excluding the author runtime. Preparation, verification, destruction and explicit JS process garbage collection are outside timings.
