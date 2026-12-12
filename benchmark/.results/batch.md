# Batch benchmarks

2026-12-12T15:51:17.916Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/48993212821)

3 runs, 6,000 edits per author. Concurrent authors edit independent views; causal authors exchange history before the second author edits. Median results.

| Workload | Mode | Author edits/s | Apply edits/s | Receive edits/s | Update/author KiB | Document KiB | Memory MiB |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| append | individual | 3,976,122 | 4,550,809 | 2,012,816 | 76.05 | 5.99 | 0.012 |
| append | batch | 2,649,632 | 850,581,230 | 666,296,502 | 5.88 | 5.99 | 0.012 |
| prepend | individual | 3,054,736 | 4,029,913 | 2,140,167 | 76.11 | 5.99 | 0.896 |
| prepend | batch | 2,090,299 | 3,961,965 | 3,710,082 | 5.89 | 5.99 | 0.896 |
| random.characters | individual | 1,902,203 | 1,880,279 | 1,688,625 | 82.09 | 28.31 | 0.917 |
| random.characters | batch | 1,680,862 | 3,031,229 | 2,974,579 | 22.95 | 28.31 | 0.917 |
| random.words | individual | 1,878,373 | 1,924,068 | 1,466,271 | 125.68 | 73.88 | 0.991 |
| random.words | batch | 1,301,323 | 2,529,492 | 2,663,466 | 59.71 | 73.88 | 0.991 |
| concurrent.characters | individual | 1,985,186 | 2,005,315 | 1,426,450 | 82.04 | 56.41 | 1.834 |
| concurrent.characters | batch | 1,780,672 | 2,811,052 | 2,393,867 | 22.92 | 56.41 | 1.834 |
| concurrent.words | individual | 2,012,481 | 1,965,848 | 1,561,987 | 125.74 | 147.81 | 1.981 |
| concurrent.words | batch | 1,759,338 | 2,635,436 | 2,267,078 | 59.79 | 147.81 | 1.981 |
| concurrent.mixed | individual | 1,432,237 | 1,537,938 | 1,084,583 | 154.61 | 97.83 | 1.505 |
| concurrent.mixed | batch | 1,401,110 | 1,898,247 | 1,732,239 | 56.87 | 97.83 | 1.505 |
| causal.characters | individual | 1,776,719 | 2,021,778 | 1,647,301 | 88.96 | 63.81 | 1.842 |
| causal.characters | batch | 1,718,071 | 2,780,104 | 2,360,622 | 23.18 | 63.81 | 1.842 |
| causal.words | individual | 1,857,686 | 1,958,808 | 1,522,980 | 135.13 | 156.41 | 1.989 |
| causal.words | batch | 1,733,506 | 2,488,198 | 2,208,517 | 60.68 | 156.41 | 1.989 |
| causal.mixed | individual | 1,225,701 | 1,436,728 | 1,032,268 | 161.05 | 103.75 | 1.509 |
| causal.mixed | batch | 1,298,481 | 1,833,971 | 1,714,833 | 57.34 | 103.75 | 1.509 |

## Timing dispersion

| Workload | Mode | Operation | Median ms | IQR ms |
| --- | --- | --- | ---: | ---: |
| append | individual | author | 1.509 | 0.432 |
| append | individual | apply | 1.318 | 2.296 |
| append | individual | receive | 2.981 | 0.933 |
| append | individual | encode | 3.115 | 0.631 |
| append | individual | decode | 4.605 | 0.423 |
| append | batch | author | 2.264 | 0.326 |
| append | batch | apply | 0.007 | 0.006 |
| append | batch | receive | 0.009 | 0.019 |
| append | batch | encode | 0.086 | 0.008 |
| append | batch | decode | 0.049 | 0.001 |
| prepend | individual | author | 1.964 | 0.337 |
| prepend | individual | apply | 1.489 | 0.501 |
| prepend | individual | receive | 2.804 | 0.639 |
| prepend | individual | encode | 3.094 | 0.543 |
| prepend | individual | decode | 3.394 | 0.760 |
| prepend | batch | author | 2.870 | 0.380 |
| prepend | batch | apply | 1.514 | 0.261 |
| prepend | batch | receive | 1.617 | 0.241 |
| prepend | batch | encode | 0.122 | 0.038 |
| prepend | batch | decode | 0.065 | 0.011 |
| random.characters | individual | author | 3.154 | 1.111 |
| random.characters | individual | apply | 3.191 | 0.112 |
| random.characters | individual | receive | 3.553 | 1.372 |
| random.characters | individual | encode | 3.085 | 1.000 |
| random.characters | individual | decode | 4.967 | 1.120 |
| random.characters | batch | author | 3.570 | 0.516 |
| random.characters | batch | apply | 1.979 | 0.353 |
| random.characters | batch | receive | 2.017 | 0.357 |
| random.characters | batch | encode | 0.099 | 0.010 |
| random.characters | batch | decode | 0.051 | 0.005 |
| random.words | individual | author | 3.194 | 0.325 |
| random.words | individual | apply | 3.118 | 0.479 |
| random.words | individual | receive | 4.092 | 0.275 |
| random.words | individual | encode | 2.714 | 0.291 |
| random.words | individual | decode | 5.378 | 0.613 |
| random.words | batch | author | 4.611 | 0.238 |
| random.words | batch | apply | 2.372 | 0.212 |
| random.words | batch | receive | 2.253 | 0.354 |
| random.words | batch | encode | 0.295 | 0.026 |
| random.words | batch | decode | 0.071 | 0.004 |
| concurrent.characters | individual | author | 6.045 | 0.256 |
| concurrent.characters | individual | apply | 5.984 | 0.788 |
| concurrent.characters | individual | receive | 8.412 | 1.786 |
| concurrent.characters | individual | encode | 4.503 | 0.210 |
| concurrent.characters | individual | decode | 7.698 | 0.490 |
| concurrent.characters | batch | author | 6.739 | 0.370 |
| concurrent.characters | batch | apply | 4.269 | 0.489 |
| concurrent.characters | batch | receive | 5.013 | 0.468 |
| concurrent.characters | batch | encode | 0.181 | 0.016 |
| concurrent.characters | batch | decode | 0.062 | 0.005 |
| concurrent.words | individual | author | 5.963 | 0.403 |
| concurrent.words | individual | apply | 6.104 | 0.463 |
| concurrent.words | individual | receive | 7.683 | 0.485 |
| concurrent.words | individual | encode | 4.992 | 0.617 |
| concurrent.words | individual | decode | 8.163 | 0.778 |
| concurrent.words | batch | author | 6.821 | 0.627 |
| concurrent.words | batch | apply | 4.553 | 0.343 |
| concurrent.words | batch | receive | 5.293 | 0.344 |
| concurrent.words | batch | encode | 0.455 | 0.023 |
| concurrent.words | batch | decode | 0.086 | 0.011 |
| concurrent.mixed | individual | author | 8.378 | 2.108 |
| concurrent.mixed | individual | apply | 7.803 | 0.582 |
| concurrent.mixed | individual | receive | 11.064 | 1.388 |
| concurrent.mixed | individual | encode | 5.587 | 0.625 |
| concurrent.mixed | individual | decode | 6.643 | 0.442 |
| concurrent.mixed | batch | author | 8.565 | 0.790 |
| concurrent.mixed | batch | apply | 6.322 | 0.572 |
| concurrent.mixed | batch | receive | 6.927 | 0.662 |
| concurrent.mixed | batch | encode | 0.336 | 0.043 |
| concurrent.mixed | batch | decode | 0.066 | 0.007 |
| causal.characters | individual | author | 6.754 | 0.470 |
| causal.characters | individual | apply | 5.935 | 0.265 |
| causal.characters | individual | receive | 7.285 | 1.269 |
| causal.characters | individual | encode | 3.928 | 0.277 |
| causal.characters | individual | decode | 8.804 | 0.290 |
| causal.characters | batch | author | 6.985 | 0.250 |
| causal.characters | batch | apply | 4.316 | 0.316 |
| causal.characters | batch | receive | 5.083 | 0.269 |
| causal.characters | batch | encode | 0.118 | 0.014 |
| causal.characters | batch | decode | 0.060 | 0.007 |
| causal.words | individual | author | 6.460 | 0.070 |
| causal.words | individual | apply | 6.126 | 0.418 |
| causal.words | individual | receive | 7.879 | 0.814 |
| causal.words | individual | encode | 4.837 | 0.274 |
| causal.words | individual | decode | 8.345 | 0.300 |
| causal.words | batch | author | 6.922 | 0.411 |
| causal.words | batch | apply | 4.823 | 0.071 |
| causal.words | batch | receive | 5.434 | 0.081 |
| causal.words | batch | encode | 0.331 | 0.006 |
| causal.words | batch | decode | 0.068 | 0.003 |
| causal.mixed | individual | author | 9.790 | 0.064 |
| causal.mixed | individual | apply | 8.352 | 0.368 |
| causal.mixed | individual | receive | 11.625 | 1.070 |
| causal.mixed | individual | encode | 5.614 | 0.626 |
| causal.mixed | individual | decode | 6.487 | 0.507 |
| causal.mixed | batch | author | 9.242 | 0.496 |
| causal.mixed | batch | apply | 6.543 | 0.115 |
| causal.mixed | batch | receive | 6.998 | 0.019 |
| causal.mixed | batch | encode | 0.237 | 0.015 |
| causal.mixed | batch | decode | 0.064 | 0.009 |

Measured on Node 24.22.3, V8 13.6.233.17-node.63, linux x64, Intel(R) Xeon(R) 6973P-C. Both modes group each author's binary Gossip into one MessagePack message. Batch Footage is uncompressed. Receive includes MessagePack decoding; apply excludes it. Document size follows complete acknowledgement exchange. Memory estimates use one receiver recreated from that compact checkpoint in a fresh runtime, excluding the author runtime. Preparation, verification, destruction and explicit JS process garbage collection are outside timings.
