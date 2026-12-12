# Batch benchmarks

2026-12-12T17:49:56.854Z · local run

3 runs, 6,000 edits per author. Concurrent authors edit independent views; causal authors exchange history before the second author edits. Median results.

| Workload | Mode | Author edits/s | Apply edits/s | Receive edits/s | Update/author KiB | Document KiB | Memory MiB |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| append | individual | 1,432,186 | 2,233,389 | 1,120,825 | 76.05 | 5.99 | 0.00 |
| append | batch | 912,631 | 273,972,603 | 217,391,304 | 5.88 | 5.99 | 0.00 |
| prepend | individual | 1,089,780 | 1,653,211 | 597,455 | 76.11 | 5.99 | 0.88 |
| prepend | batch | 1,154,957 | 1,744,642 | 1,618,603 | 5.89 | 5.99 | 0.88 |
| random.characters | individual | 637,728 | 678,695 | 564,069 | 82.09 | 28.31 | 0.91 |
| random.characters | batch | 549,330 | 1,048,658 | 1,367,771 | 22.95 | 28.31 | 0.91 |
| random.words | individual | 846,621 | 1,039,951 | 613,365 | 125.68 | 73.88 | 0.92 |
| random.words | batch | 803,546 | 1,188,613 | 688,563 | 59.71 | 73.88 | 0.92 |
| concurrent.characters | individual | 1,028,472 | 821,468 | 644,680 | 82.04 | 56.41 | 1.81 |
| concurrent.characters | batch | 841,208 | 1,487,818 | 1,370,927 | 22.92 | 56.41 | 1.81 |
| concurrent.words | individual | 712,230 | 514,845 | 443,815 | 125.74 | 147.81 | 1.84 |
| concurrent.words | batch | 677,342 | 1,157,910 | 974,089 | 59.79 | 147.81 | 1.84 |
| concurrent.mixed | individual | 533,416 | 585,869 | 387,224 | 154.61 | 97.82 | 1.42 |
| concurrent.mixed | batch | 401,387 | 793,835 | 688,385 | 56.87 | 97.82 | 1.42 |
| causal.characters | individual | 553,965 | 791,447 | 454,241 | 88.96 | 63.81 | 1.82 |
| causal.characters | batch | 313,621 | 774,653 | 842,969 | 23.18 | 63.81 | 1.82 |
| causal.words | individual | 737,903 | 721,644 | 500,532 | 135.13 | 156.41 | 1.85 |
| causal.words | batch | 705,675 | 1,175,249 | 997,556 | 60.68 | 156.41 | 1.85 |
| causal.mixed | individual | 400,001 | 567,744 | 450,089 | 161.05 | 103.75 | 1.42 |
| causal.mixed | batch | 498,996 | 721,622 | 796,792 | 57.34 | 103.75 | 1.42 |

## Timing dispersion

| Workload | Mode | Operation | Median ms | IQR ms |
| --- | --- | --- | ---: | ---: |
| append | individual | author | 4.189 | 2.990 |
| append | individual | apply | 2.686 | 6.170 |
| append | individual | receive | 5.353 | 6.049 |
| append | individual | encode | 8.265 | 1.976 |
| append | individual | decode | 13.646 | 3.143 |
| append | batch | author | 6.574 | 0.846 |
| append | batch | apply | 0.022 | 0.014 |
| append | batch | receive | 0.028 | 0.007 |
| append | batch | encode | 0.327 | 0.163 |
| append | batch | decode | 0.155 | 0.035 |
| prepend | individual | author | 5.506 | 0.477 |
| prepend | individual | apply | 3.629 | 1.570 |
| prepend | individual | receive | 10.043 | 3.343 |
| prepend | individual | encode | 6.961 | 1.521 |
| prepend | individual | decode | 11.134 | 2.915 |
| prepend | batch | author | 5.195 | 1.472 |
| prepend | batch | apply | 3.439 | 0.845 |
| prepend | batch | receive | 3.707 | 0.535 |
| prepend | batch | encode | 0.269 | 0.034 |
| prepend | batch | decode | 0.129 | 0.044 |
| random.characters | individual | author | 9.408 | 2.105 |
| random.characters | individual | apply | 8.841 | 1.156 |
| random.characters | individual | receive | 10.637 | 3.442 |
| random.characters | individual | encode | 8.924 | 1.855 |
| random.characters | individual | decode | 9.874 | 0.894 |
| random.characters | batch | author | 10.922 | 2.488 |
| random.characters | batch | apply | 5.722 | 2.360 |
| random.characters | batch | receive | 4.387 | 1.159 |
| random.characters | batch | encode | 0.256 | 0.048 |
| random.characters | batch | decode | 0.139 | 0.049 |
| random.words | individual | author | 7.087 | 0.114 |
| random.words | individual | apply | 5.770 | 0.678 |
| random.words | individual | receive | 9.782 | 1.927 |
| random.words | individual | encode | 6.391 | 1.113 |
| random.words | individual | decode | 8.434 | 0.826 |
| random.words | batch | author | 7.467 | 0.138 |
| random.words | batch | apply | 5.048 | 1.188 |
| random.words | batch | receive | 8.714 | 4.665 |
| random.words | batch | encode | 0.552 | 0.048 |
| random.words | batch | decode | 0.134 | 0.033 |
| concurrent.characters | individual | author | 11.668 | 2.661 |
| concurrent.characters | individual | apply | 14.608 | 2.389 |
| concurrent.characters | individual | receive | 18.614 | 1.055 |
| concurrent.characters | individual | encode | 12.981 | 2.311 |
| concurrent.characters | individual | decode | 19.253 | 4.101 |
| concurrent.characters | batch | author | 14.265 | 0.384 |
| concurrent.characters | batch | apply | 8.066 | 0.073 |
| concurrent.characters | batch | receive | 8.753 | 0.393 |
| concurrent.characters | batch | encode | 0.394 | 0.071 |
| concurrent.characters | batch | decode | 0.140 | 0.007 |
| concurrent.words | individual | author | 16.849 | 3.569 |
| concurrent.words | individual | apply | 23.308 | 7.522 |
| concurrent.words | individual | receive | 27.038 | 5.728 |
| concurrent.words | individual | encode | 16.016 | 2.808 |
| concurrent.words | individual | decode | 21.147 | 7.388 |
| concurrent.words | batch | author | 17.716 | 1.089 |
| concurrent.words | batch | apply | 10.363 | 7.152 |
| concurrent.words | batch | receive | 12.319 | 4.324 |
| concurrent.words | batch | encode | 1.071 | 0.316 |
| concurrent.words | batch | decode | 0.169 | 0.204 |
| concurrent.mixed | individual | author | 22.497 | 19.130 |
| concurrent.mixed | individual | apply | 20.482 | 7.458 |
| concurrent.mixed | individual | receive | 30.990 | 7.635 |
| concurrent.mixed | individual | encode | 11.281 | 6.836 |
| concurrent.mixed | individual | decode | 21.973 | 7.425 |
| concurrent.mixed | batch | author | 29.896 | 6.713 |
| concurrent.mixed | batch | apply | 15.117 | 1.330 |
| concurrent.mixed | batch | receive | 17.432 | 3.041 |
| concurrent.mixed | batch | encode | 0.673 | 0.155 |
| concurrent.mixed | batch | decode | 0.157 | 0.092 |
| causal.characters | individual | author | 21.662 | 5.407 |
| causal.characters | individual | apply | 15.162 | 3.656 |
| causal.characters | individual | receive | 26.418 | 13.410 |
| causal.characters | individual | encode | 12.045 | 8.287 |
| causal.characters | individual | decode | 19.589 | 4.784 |
| causal.characters | batch | author | 38.263 | 9.659 |
| causal.characters | batch | apply | 15.491 | 5.430 |
| causal.characters | batch | receive | 14.235 | 5.362 |
| causal.characters | batch | encode | 0.478 | 0.309 |
| causal.characters | batch | decode | 0.218 | 0.083 |
| causal.words | individual | author | 16.262 | 4.352 |
| causal.words | individual | apply | 16.629 | 8.548 |
| causal.words | individual | receive | 23.975 | 26.640 |
| causal.words | individual | encode | 13.631 | 1.689 |
| causal.words | individual | decode | 16.091 | 8.640 |
| causal.words | batch | author | 17.005 | 4.064 |
| causal.words | batch | apply | 10.211 | 2.504 |
| causal.words | batch | receive | 12.029 | 0.905 |
| causal.words | batch | encode | 0.976 | 0.059 |
| causal.words | batch | decode | 0.168 | 0.050 |
| causal.mixed | individual | author | 30.000 | 9.449 |
| causal.mixed | individual | apply | 21.136 | 2.292 |
| causal.mixed | individual | receive | 26.661 | 2.725 |
| causal.mixed | individual | encode | 13.813 | 10.186 |
| causal.mixed | individual | decode | 19.101 | 2.815 |
| causal.mixed | batch | author | 24.048 | 1.757 |
| causal.mixed | batch | apply | 16.629 | 1.092 |
| causal.mixed | batch | receive | 15.060 | 3.695 |
| causal.mixed | batch | encode | 0.534 | 0.038 |
| causal.mixed | batch | decode | 0.143 | 0.010 |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. Both modes group each author's binary Gossip into one MessagePack message. Batch Footage is uncompressed. Receive includes MessagePack decoding; apply excludes it. Document size follows complete acknowledgement exchange. Memory estimates include native allocations and JS array slots, including Footage arrays, for one receiver recreated from that compact checkpoint in a fresh runtime. The author runtime and referenced payload contents are excluded. Preparation, verification, destruction and explicit JS process garbage collection are outside timings.
