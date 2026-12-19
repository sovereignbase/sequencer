# Batch benchmarks

2026-12-19T10:22:41.736Z · local run

3 runs, 6,000 edits per author. Concurrent authors edit independent views; causal authors exchange history before the second author edits. Median results.

| Workload | Mode | Author edits/s | Apply edits/s | Receive edits/s | Update/author KiB | Document KiB | Memory MiB |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| append | individual | 345,969 | 752,908 | 701,968 | 76.07 | 6.01 | 0.00 |
| append | group | 744,934 | 207,612,457 | 220,588,235 | 5.91 | 6.01 | 0.00 |
| prepend | individual | 389,633 | 682,361 | 660,924 | 76.14 | 6.02 | 0.88 |
| prepend | group | 675,858 | 2,007,831 | 1,880,170 | 5.91 | 6.02 | 0.88 |
| random.characters | individual | 331,161 | 543,311 | 540,448 | 82.11 | 28.33 | 0.91 |
| random.characters | group | 534,993 | 1,450,502 | 1,383,030 | 22.97 | 28.33 | 0.91 |
| random.words | individual | 491,537 | 390,691 | 530,532 | 125.70 | 73.90 | 0.92 |
| random.words | group | 552,059 | 1,112,347 | 1,044,859 | 59.73 | 73.90 | 0.92 |
| concurrent.characters | individual | 384,320 | 498,045 | 508,169 | 82.07 | 56.43 | 1.81 |
| concurrent.characters | group | 696,375 | 1,116,030 | 1,284,535 | 22.94 | 56.43 | 1.81 |
| concurrent.words | individual | 526,947 | 567,419 | 540,713 | 125.77 | 147.83 | 1.84 |
| concurrent.words | group | 671,592 | 1,150,571 | 1,211,595 | 59.81 | 147.83 | 1.84 |
| concurrent.mixed | individual | 342,113 | 430,986 | 395,002 | 154.63 | 97.85 | 1.42 |
| concurrent.mixed | group | 513,624 | 1,069,252 | 1,007,624 | 56.89 | 97.85 | 1.42 |
| causal.characters | individual | 530,131 | 606,652 | 572,929 | 88.99 | 63.83 | 1.82 |
| causal.characters | group | 600,577 | 1,353,424 | 1,291,795 | 23.21 | 63.83 | 1.82 |
| causal.words | individual | 474,680 | 631,260 | 496,147 | 135.16 | 156.43 | 1.85 |
| causal.words | group | 626,331 | 1,267,133 | 1,188,943 | 60.70 | 156.43 | 1.85 |
| causal.mixed | individual | 406,868 | 415,491 | 364,612 | 161.08 | 103.77 | 1.42 |
| causal.mixed | group | 500,384 | 1,088,376 | 1,124,912 | 57.36 | 103.77 | 1.42 |

## Timing dispersion

| Workload | Mode | Operation | Median ms | IQR ms |
| --- | --- | --- | ---: | ---: |
| append | individual | author | 17.343 | 5.058 |
| append | individual | apply | 7.969 | 1.727 |
| append | individual | receive | 8.547 | 1.727 |
| append | individual | encode | 5.656 | 0.588 |
| append | individual | decode | 6.111 | 2.120 |
| append | group | author | 8.054 | 0.483 |
| append | group | apply | 0.029 | 0.004 |
| append | group | receive | 0.027 | 0.007 |
| append | group | encode | 0.381 | 0.028 |
| append | group | decode | 0.106 | 0.006 |
| prepend | individual | author | 15.399 | 4.353 |
| prepend | individual | apply | 8.793 | 1.527 |
| prepend | individual | receive | 9.078 | 0.162 |
| prepend | individual | encode | 5.652 | 1.862 |
| prepend | individual | decode | 6.360 | 0.356 |
| prepend | group | author | 8.878 | 0.994 |
| prepend | group | apply | 2.988 | 0.079 |
| prepend | group | receive | 3.191 | 0.088 |
| prepend | group | encode | 0.542 | 0.075 |
| prepend | group | decode | 0.121 | 0.003 |
| random.characters | individual | author | 18.118 | 5.752 |
| random.characters | individual | apply | 11.043 | 6.452 |
| random.characters | individual | receive | 11.102 | 6.355 |
| random.characters | individual | encode | 5.479 | 3.013 |
| random.characters | individual | decode | 6.375 | 3.451 |
| random.characters | group | author | 11.215 | 0.868 |
| random.characters | group | apply | 4.137 | 0.610 |
| random.characters | group | receive | 4.338 | 1.756 |
| random.characters | group | encode | 0.483 | 0.084 |
| random.characters | group | decode | 0.116 | 0.030 |
| random.words | individual | author | 12.207 | 2.224 |
| random.words | individual | apply | 15.357 | 2.573 |
| random.words | individual | receive | 11.309 | 1.735 |
| random.words | individual | encode | 7.088 | 2.939 |
| random.words | individual | decode | 8.873 | 2.794 |
| random.words | group | author | 10.868 | 2.227 |
| random.words | group | apply | 5.394 | 0.594 |
| random.words | group | receive | 5.742 | 0.507 |
| random.words | group | encode | 0.810 | 0.099 |
| random.words | group | decode | 0.135 | 0.015 |
| concurrent.characters | individual | author | 31.224 | 5.702 |
| concurrent.characters | individual | apply | 24.094 | 5.054 |
| concurrent.characters | individual | receive | 23.614 | 2.208 |
| concurrent.characters | individual | encode | 10.106 | 1.278 |
| concurrent.characters | individual | decode | 12.680 | 1.704 |
| concurrent.characters | group | author | 17.232 | 1.230 |
| concurrent.characters | group | apply | 10.752 | 0.781 |
| concurrent.characters | group | receive | 9.342 | 0.553 |
| concurrent.characters | group | encode | 0.694 | 0.075 |
| concurrent.characters | group | decode | 0.189 | 0.013 |
| concurrent.words | individual | author | 22.773 | 6.390 |
| concurrent.words | individual | apply | 21.148 | 2.860 |
| concurrent.words | individual | receive | 22.193 | 0.843 |
| concurrent.words | individual | encode | 10.054 | 1.342 |
| concurrent.words | individual | decode | 11.935 | 1.622 |
| concurrent.words | group | author | 17.868 | 3.469 |
| concurrent.words | group | apply | 10.430 | 1.137 |
| concurrent.words | group | receive | 9.904 | 0.970 |
| concurrent.words | group | encode | 1.300 | 0.180 |
| concurrent.words | group | decode | 0.199 | 0.013 |
| concurrent.mixed | individual | author | 35.076 | 5.871 |
| concurrent.mixed | individual | apply | 27.843 | 3.155 |
| concurrent.mixed | individual | receive | 30.380 | 3.182 |
| concurrent.mixed | individual | encode | 10.189 | 0.796 |
| concurrent.mixed | individual | decode | 9.784 | 1.066 |
| concurrent.mixed | group | author | 23.363 | 1.904 |
| concurrent.mixed | group | apply | 11.223 | 0.476 |
| concurrent.mixed | group | receive | 11.909 | 0.913 |
| concurrent.mixed | group | encode | 1.015 | 0.097 |
| concurrent.mixed | group | decode | 0.190 | 0.012 |
| causal.characters | individual | author | 22.636 | 1.614 |
| causal.characters | individual | apply | 19.781 | 1.008 |
| causal.characters | individual | receive | 20.945 | 0.508 |
| causal.characters | individual | encode | 7.481 | 0.700 |
| causal.characters | individual | decode | 11.191 | 1.418 |
| causal.characters | group | author | 19.981 | 0.989 |
| causal.characters | group | apply | 8.866 | 0.600 |
| causal.characters | group | receive | 9.289 | 0.775 |
| causal.characters | group | encode | 0.488 | 0.017 |
| causal.characters | group | decode | 0.211 | 0.022 |
| causal.words | individual | author | 25.280 | 1.980 |
| causal.words | individual | apply | 19.010 | 1.787 |
| causal.words | individual | receive | 24.186 | 1.021 |
| causal.words | individual | encode | 8.898 | 0.684 |
| causal.words | individual | decode | 10.184 | 0.737 |
| causal.words | group | author | 19.159 | 0.161 |
| causal.words | group | apply | 9.470 | 0.514 |
| causal.words | group | receive | 10.093 | 0.587 |
| causal.words | group | encode | 1.111 | 0.310 |
| causal.words | group | decode | 0.188 | 0.046 |
| causal.mixed | individual | author | 29.494 | 0.624 |
| causal.mixed | individual | apply | 28.881 | 4.455 |
| causal.mixed | individual | receive | 32.912 | 1.951 |
| causal.mixed | individual | encode | 10.827 | 0.669 |
| causal.mixed | individual | decode | 11.903 | 2.760 |
| causal.mixed | group | author | 23.982 | 0.480 |
| causal.mixed | group | apply | 11.026 | 0.365 |
| causal.mixed | group | receive | 10.667 | 0.201 |
| causal.mixed | group | encode | 0.762 | 0.068 |
| causal.mixed | group | decode | 0.179 | 0.007 |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. Both modes group each author's binary Gossip into one MessagePack message. Batch Footage is uncompressed. Receive includes MessagePack decoding; apply excludes it. Document size follows complete acknowledgement exchange. Memory estimates include native allocations and JS array slots, including Footage arrays, for one receiver recreated from that compact checkpoint in a fresh runtime. The author runtime and referenced payload contents are excluded. Preparation, verification, destruction and explicit JS process garbage collection are outside timings.
