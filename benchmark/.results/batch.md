# Batch benchmarks

2026-12-30T02:02:07.892Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/52658166918)

3 runs, 6,000 edits per author. Concurrent authors edit independent views; causal authors exchange history before the second author edits. Median results.

| Workload | Mode | Author edits/s | Apply edits/s | Receive edits/s | Update/author KiB | Document KiB | Memory MiB |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| append | individual | 2,388,657 | 2,845,464 | 1,191,733 | 76.05 | 5.99 | 0.012 |
| append | batch | 2,029,197 | 795,334,040 | 449,606,594 | 5.88 | 5.99 | 0.012 |
| prepend | individual | 1,945,657 | 2,088,899 | 1,578,291 | 76.11 | 5.99 | 0.896 |
| prepend | batch | 1,516,837 | 3,731,824 | 3,478,136 | 5.89 | 5.99 | 0.896 |
| random.characters | individual | 1,128,262 | 1,810,747 | 1,228,536 | 82.09 | 28.31 | 0.917 |
| random.characters | batch | 1,060,581 | 2,164,511 | 2,117,303 | 22.95 | 28.31 | 0.917 |
| random.words | individual | 1,229,857 | 1,515,045 | 1,116,539 | 125.68 | 73.88 | 0.991 |
| random.words | batch | 1,040,886 | 2,066,198 | 1,932,759 | 59.71 | 73.88 | 0.991 |
| concurrent.characters | individual | 1,317,430 | 1,781,273 | 994,000 | 82.04 | 56.41 | 1.834 |
| concurrent.characters | batch | 1,246,328 | 2,073,810 | 1,774,698 | 22.92 | 56.41 | 1.834 |
| concurrent.words | individual | 1,408,456 | 1,572,427 | 1,151,180 | 125.74 | 147.81 | 1.981 |
| concurrent.words | batch | 1,303,395 | 1,958,747 | 1,726,889 | 59.79 | 147.81 | 1.981 |
| concurrent.mixed | individual | 910,845 | 1,134,747 | 743,053 | 154.61 | 97.83 | 1.505 |
| concurrent.mixed | batch | 1,086,415 | 1,429,895 | 1,333,333 | 56.87 | 97.82 | 1.505 |
| causal.characters | individual | 1,221,649 | 1,626,898 | 1,212,977 | 88.96 | 63.81 | 1.842 |
| causal.characters | batch | 1,169,937 | 2,029,621 | 1,806,977 | 23.18 | 63.81 | 1.842 |
| causal.words | individual | 1,270,969 | 1,535,096 | 1,050,643 | 135.13 | 156.41 | 1.989 |
| causal.words | batch | 1,286,738 | 1,864,833 | 1,630,078 | 60.68 | 156.41 | 1.989 |
| causal.mixed | individual | 840,930 | 1,106,564 | 734,253 | 161.05 | 103.75 | 1.509 |
| causal.mixed | batch | 943,648 | 1,388,401 | 1,294,321 | 57.34 | 103.75 | 1.509 |

## Timing dispersion

| Workload | Mode | Operation | Median ms | IQR ms |
| --- | --- | --- | ---: | ---: |
| append | individual | author | 2.512 | 0.278 |
| append | individual | apply | 2.109 | 2.569 |
| append | individual | receive | 5.035 | 1.926 |
| append | individual | encode | 4.758 | 0.582 |
| append | individual | decode | 7.740 | 1.695 |
| append | batch | author | 2.957 | 1.457 |
| append | batch | apply | 0.008 | 0.005 |
| append | batch | receive | 0.013 | 0.007 |
| append | batch | encode | 0.112 | 0.005 |
| append | batch | decode | 0.067 | 0.004 |
| prepend | individual | author | 3.084 | 1.096 |
| prepend | individual | apply | 2.872 | 0.634 |
| prepend | individual | receive | 3.802 | 0.929 |
| prepend | individual | encode | 4.774 | 1.329 |
| prepend | individual | decode | 6.245 | 0.716 |
| prepend | batch | author | 3.956 | 0.553 |
| prepend | batch | apply | 1.608 | 0.238 |
| prepend | batch | receive | 1.725 | 0.204 |
| prepend | batch | encode | 0.115 | 0.004 |
| prepend | batch | decode | 0.069 | 0.002 |
| random.characters | individual | author | 5.318 | 0.669 |
| random.characters | individual | apply | 3.314 | 1.345 |
| random.characters | individual | receive | 4.884 | 0.703 |
| random.characters | individual | encode | 3.749 | 1.352 |
| random.characters | individual | decode | 8.699 | 1.228 |
| random.characters | batch | author | 5.657 | 0.767 |
| random.characters | batch | apply | 2.772 | 0.262 |
| random.characters | batch | receive | 2.834 | 0.245 |
| random.characters | batch | encode | 0.121 | 0.014 |
| random.characters | batch | decode | 0.068 | 0.005 |
| random.words | individual | author | 4.879 | 0.005 |
| random.words | individual | apply | 3.960 | 0.885 |
| random.words | individual | receive | 5.374 | 0.127 |
| random.words | individual | encode | 4.966 | 0.355 |
| random.words | individual | decode | 7.336 | 0.622 |
| random.words | batch | author | 5.764 | 1.070 |
| random.words | batch | apply | 2.904 | 0.251 |
| random.words | batch | receive | 3.104 | 0.306 |
| random.words | batch | encode | 0.271 | 0.031 |
| random.words | batch | decode | 0.077 | 0.016 |
| concurrent.characters | individual | author | 9.109 | 0.056 |
| concurrent.characters | individual | apply | 6.737 | 0.593 |
| concurrent.characters | individual | receive | 12.072 | 0.168 |
| concurrent.characters | individual | encode | 6.571 | 0.304 |
| concurrent.characters | individual | decode | 13.465 | 1.199 |
| concurrent.characters | batch | author | 9.628 | 0.408 |
| concurrent.characters | batch | apply | 5.786 | 0.088 |
| concurrent.characters | batch | receive | 6.762 | 0.037 |
| concurrent.characters | batch | encode | 0.184 | 0.009 |
| concurrent.characters | batch | decode | 0.084 | 0.005 |
| concurrent.words | individual | author | 8.520 | 0.351 |
| concurrent.words | individual | apply | 7.632 | 0.291 |
| concurrent.words | individual | receive | 10.424 | 0.295 |
| concurrent.words | individual | encode | 7.325 | 0.649 |
| concurrent.words | individual | decode | 13.965 | 1.662 |
| concurrent.words | batch | author | 9.207 | 1.995 |
| concurrent.words | batch | apply | 6.126 | 0.062 |
| concurrent.words | batch | receive | 6.949 | 0.092 |
| concurrent.words | batch | encode | 0.480 | 0.006 |
| concurrent.words | batch | decode | 0.107 | 0.009 |
| concurrent.mixed | individual | author | 13.175 | 0.871 |
| concurrent.mixed | individual | apply | 10.575 | 0.420 |
| concurrent.mixed | individual | receive | 16.150 | 1.478 |
| concurrent.mixed | individual | encode | 8.800 | 1.166 |
| concurrent.mixed | individual | decode | 10.998 | 1.107 |
| concurrent.mixed | batch | author | 11.046 | 1.648 |
| concurrent.mixed | batch | apply | 8.392 | 0.031 |
| concurrent.mixed | batch | receive | 9.000 | 0.112 |
| concurrent.mixed | batch | encode | 0.365 | 0.004 |
| concurrent.mixed | batch | decode | 0.093 | 0.002 |
| causal.characters | individual | author | 9.823 | 0.311 |
| causal.characters | individual | apply | 7.376 | 0.579 |
| causal.characters | individual | receive | 9.893 | 0.604 |
| causal.characters | individual | encode | 6.330 | 0.278 |
| causal.characters | individual | decode | 13.593 | 1.495 |
| causal.characters | batch | author | 10.257 | 0.578 |
| causal.characters | batch | apply | 5.912 | 0.032 |
| causal.characters | batch | receive | 6.641 | 0.073 |
| causal.characters | batch | encode | 0.154 | 0.005 |
| causal.characters | batch | decode | 0.091 | 0.002 |
| causal.words | individual | author | 9.442 | 0.235 |
| causal.words | individual | apply | 7.817 | 0.128 |
| causal.words | individual | receive | 11.422 | 1.272 |
| causal.words | individual | encode | 8.004 | 0.391 |
| causal.words | individual | decode | 11.902 | 1.612 |
| causal.words | batch | author | 9.326 | 0.715 |
| causal.words | batch | apply | 6.435 | 0.021 |
| causal.words | batch | receive | 7.362 | 0.103 |
| causal.words | batch | encode | 0.395 | 0.004 |
| causal.words | batch | decode | 0.092 | 0.005 |
| causal.mixed | individual | author | 14.270 | 0.802 |
| causal.mixed | individual | apply | 10.844 | 0.461 |
| causal.mixed | individual | receive | 16.343 | 1.536 |
| causal.mixed | individual | encode | 9.209 | 0.973 |
| causal.mixed | individual | decode | 10.262 | 1.368 |
| causal.mixed | batch | author | 12.717 | 0.462 |
| causal.mixed | batch | apply | 8.643 | 0.023 |
| causal.mixed | batch | receive | 9.271 | 0.013 |
| causal.mixed | batch | encode | 0.304 | 0.005 |
| causal.mixed | batch | decode | 0.101 | 0.011 |

Measured on Node 24.24.0, V8 13.6.233.17-node.66, linux x64, AMD EPYC 7763 64-Core Processor. Both modes group each author's binary Gossip into one MessagePack message. Batch Footage is uncompressed. Receive includes MessagePack decoding; apply excludes it. Document size follows complete acknowledgement exchange. Memory estimates use one receiver recreated from that compact checkpoint in a fresh runtime, excluding the author runtime. Preparation, verification, destruction and explicit JS process garbage collection are outside timings.
