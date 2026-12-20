# Batch benchmarks

2026-12-20T14:36:39.364Z · local run
Text mode. Application validation: **disabled**. Attachments: **disabled**. batchFor: **disabled**. Grouping follows the delivery column.

3 runs, 6,000 edits per author. Concurrent authors edit independent views; causal authors exchange history before the second author edits. Median results.

| Workload | Delivery | Author edits/s | Apply edits/s | Receive edits/s | Gossip/author KiB | Sequence KiB | Memory MiB |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| append | individual | 205,774 | 495,925 | 369,720 | 76.07 | 6.01 | 0.00 |
| append | group | 321,690 | 113,207,547 | 107,526,882 | 5.91 | 6.01 | 0.00 |
| prepend | individual | 418,854 | 384,465 | 398,449 | 76.14 | 6.02 | 0.88 |
| prepend | group | 448,957 | 830,059 | 912,131 | 5.91 | 6.02 | 0.88 |
| random.characters | individual | 370,828 | 331,603 | 331,364 | 82.11 | 28.33 | 0.91 |
| random.characters | group | 348,975 | 1,087,370 | 1,195,767 | 22.97 | 28.33 | 0.91 |
| random.words | individual | 428,872 | 331,442 | 354,118 | 125.70 | 73.90 | 0.92 |
| random.words | group | 423,224 | 778,240 | 867,880 | 59.73 | 73.90 | 0.92 |
| concurrent.characters | individual | 313,467 | 445,871 | 366,748 | 82.07 | 56.43 | 1.81 |
| concurrent.characters | group | 458,912 | 911,626 | 967,875 | 22.94 | 56.43 | 1.81 |
| concurrent.words | individual | 272,884 | 374,473 | 335,620 | 125.77 | 147.83 | 1.84 |
| concurrent.words | group | 386,739 | 910,761 | 960,430 | 59.81 | 147.83 | 1.84 |
| concurrent.mixed | individual | 250,880 | 329,240 | 258,712 | 155.01 | 97.86 | 1.42 |
| concurrent.mixed | group | 281,779 | 538,725 | 666,341 | 56.79 | 97.86 | 1.42 |
| causal.characters | individual | 364,935 | 512,339 | 437,085 | 88.99 | 63.83 | 1.82 |
| causal.characters | group | 415,280 | 1,104,433 | 1,032,871 | 23.21 | 63.83 | 1.82 |
| causal.words | individual | 305,004 | 501,786 | 380,532 | 135.16 | 156.43 | 1.85 |
| causal.words | group | 362,118 | 906,522 | 775,054 | 60.70 | 156.43 | 1.85 |
| causal.mixed | individual | 235,431 | 283,394 | 273,318 | 161.30 | 103.77 | 1.42 |
| causal.mixed | group | 318,525 | 823,706 | 803,025 | 57.32 | 103.77 | 1.42 |

## Timing dispersion

| Workload | Mode | Operation | Median ms | IQR ms |
| --- | --- | --- | ---: | ---: |
| append | individual | author | 29.158 | 18.561 |
| append | individual | apply | 12.099 | 9.705 |
| append | individual | receive | 16.229 | 10.172 |
| append | individual | encode | 12.297 | 5.716 |
| append | individual | decode | 9.894 | 5.008 |
| append | group | author | 18.651 | 3.407 |
| append | group | apply | 0.053 | 0.009 |
| append | group | receive | 0.056 | 0.014 |
| append | group | encode | 0.562 | 0.138 |
| append | group | decode | 0.192 | 0.048 |
| prepend | individual | author | 14.325 | 5.503 |
| prepend | individual | apply | 15.606 | 5.091 |
| prepend | individual | receive | 15.058 | 14.386 |
| prepend | individual | encode | 8.260 | 4.043 |
| prepend | individual | decode | 13.388 | 10.018 |
| prepend | group | author | 13.364 | 4.363 |
| prepend | group | apply | 7.228 | 1.175 |
| prepend | group | receive | 6.578 | 1.499 |
| prepend | group | encode | 0.809 | 0.149 |
| prepend | group | decode | 0.230 | 0.042 |
| random.characters | individual | author | 16.180 | 0.605 |
| random.characters | individual | apply | 18.094 | 3.306 |
| random.characters | individual | receive | 18.107 | 1.509 |
| random.characters | individual | encode | 10.809 | 1.817 |
| random.characters | individual | decode | 17.449 | 4.249 |
| random.characters | group | author | 17.193 | 3.592 |
| random.characters | group | apply | 5.518 | 2.081 |
| random.characters | group | receive | 5.018 | 1.782 |
| random.characters | group | encode | 0.510 | 0.219 |
| random.characters | group | decode | 0.144 | 0.040 |
| random.words | individual | author | 13.990 | 0.947 |
| random.words | individual | apply | 18.103 | 0.612 |
| random.words | individual | receive | 16.943 | 2.395 |
| random.words | individual | encode | 9.812 | 1.046 |
| random.words | individual | decode | 11.705 | 1.524 |
| random.words | group | author | 14.177 | 0.602 |
| random.words | group | apply | 7.710 | 1.444 |
| random.words | group | receive | 6.913 | 0.850 |
| random.words | group | encode | 0.753 | 0.083 |
| random.words | group | decode | 0.142 | 0.024 |
| concurrent.characters | individual | author | 38.282 | 5.233 |
| concurrent.characters | individual | apply | 26.914 | 3.075 |
| concurrent.characters | individual | receive | 32.720 | 6.762 |
| concurrent.characters | individual | encode | 12.388 | 1.654 |
| concurrent.characters | individual | decode | 17.951 | 1.625 |
| concurrent.characters | group | author | 26.149 | 2.690 |
| concurrent.characters | group | apply | 13.163 | 5.725 |
| concurrent.characters | group | receive | 12.398 | 2.046 |
| concurrent.characters | group | encode | 0.928 | 0.130 |
| concurrent.characters | group | decode | 0.240 | 0.028 |
| concurrent.words | individual | author | 43.975 | 9.157 |
| concurrent.words | individual | apply | 32.045 | 5.246 |
| concurrent.words | individual | receive | 35.755 | 7.139 |
| concurrent.words | individual | encode | 18.636 | 2.737 |
| concurrent.words | individual | decode | 20.709 | 2.128 |
| concurrent.words | group | author | 31.029 | 4.895 |
| concurrent.words | group | apply | 13.176 | 1.232 |
| concurrent.words | group | receive | 12.494 | 0.937 |
| concurrent.words | group | encode | 1.403 | 0.116 |
| concurrent.words | group | decode | 0.242 | 0.041 |
| concurrent.mixed | individual | author | 47.832 | 8.783 |
| concurrent.mixed | individual | apply | 36.448 | 7.223 |
| concurrent.mixed | individual | receive | 46.384 | 3.480 |
| concurrent.mixed | individual | encode | 17.158 | 2.503 |
| concurrent.mixed | individual | decode | 15.382 | 2.959 |
| concurrent.mixed | group | author | 42.587 | 11.543 |
| concurrent.mixed | group | apply | 22.275 | 2.496 |
| concurrent.mixed | group | receive | 18.009 | 1.898 |
| concurrent.mixed | group | encode | 2.034 | 0.564 |
| concurrent.mixed | group | decode | 0.523 | 0.093 |
| causal.characters | individual | author | 32.883 | 4.990 |
| causal.characters | individual | apply | 23.422 | 7.743 |
| causal.characters | individual | receive | 27.455 | 0.638 |
| causal.characters | individual | encode | 11.701 | 1.371 |
| causal.characters | individual | decode | 16.157 | 0.661 |
| causal.characters | group | author | 28.896 | 2.343 |
| causal.characters | group | apply | 10.865 | 3.665 |
| causal.characters | group | receive | 11.618 | 1.705 |
| causal.characters | group | encode | 0.666 | 0.158 |
| causal.characters | group | decode | 0.292 | 0.054 |
| causal.words | individual | author | 39.344 | 4.738 |
| causal.words | individual | apply | 23.915 | 3.168 |
| causal.words | individual | receive | 31.535 | 3.077 |
| causal.words | individual | encode | 14.177 | 5.195 |
| causal.words | individual | decode | 16.948 | 2.912 |
| causal.words | group | author | 33.138 | 3.216 |
| causal.words | group | apply | 13.237 | 0.686 |
| causal.words | group | receive | 15.483 | 3.353 |
| causal.words | group | encode | 1.465 | 0.027 |
| causal.words | group | decode | 0.306 | 0.016 |
| causal.mixed | individual | author | 50.970 | 7.213 |
| causal.mixed | individual | apply | 42.344 | 4.894 |
| causal.mixed | individual | receive | 43.905 | 7.867 |
| causal.mixed | individual | encode | 17.663 | 2.309 |
| causal.mixed | individual | decode | 17.834 | 3.302 |
| causal.mixed | group | author | 37.674 | 6.009 |
| causal.mixed | group | apply | 14.568 | 1.839 |
| causal.mixed | group | receive | 14.943 | 0.669 |
| causal.mixed | group | encode | 0.956 | 0.347 |
| causal.mixed | group | decode | 0.289 | 0.029 |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. Both modes group each author's binary Gossip into one MessagePack message. Batch Footage is uncompressed. Receive includes MessagePack decoding; apply excludes it. Document size follows complete acknowledgement exchange. Memory estimates include native allocations and JS array slots, including Footage arrays, for one receiver recreated from that compact checkpoint in a fresh runtime. The author runtime and referenced payload contents are excluded. Preparation, verification, destruction and explicit JS process garbage collection are outside timings.
