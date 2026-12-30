# Batch benchmarks

2026-12-30T01:34:07.770Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/52654515975)

3 runs, 6,000 edits per author. Concurrent authors edit independent views; causal authors exchange history before the second author edits. Median results.

| Workload | Mode | Author edits/s | Apply edits/s | Receive edits/s | Update/author KiB | Document KiB | Memory MiB |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| append | individual | 4,065,217 | 6,728,796 | 2,443,385 | 76.05 | 5.99 | 0.012 |
| append | batch | 3,114,763 | 640,546,600 | 495,785,821 | 5.88 | 5.99 | 0.012 |
| prepend | individual | 3,043,157 | 3,027,867 | 1,812,414 | 76.11 | 5.99 | 0.896 |
| prepend | batch | 2,463,369 | 5,520,546 | 4,811,945 | 5.89 | 5.99 | 0.896 |
| random.characters | individual | 1,882,142 | 1,859,022 | 1,718,084 | 82.09 | 28.31 | 0.917 |
| random.characters | batch | 1,343,988 | 2,533,204 | 2,735,270 | 22.95 | 28.31 | 0.917 |
| random.words | individual | 1,818,954 | 2,133,565 | 1,471,076 | 125.68 | 73.88 | 0.991 |
| random.words | batch | 1,658,168 | 2,408,926 | 2,531,457 | 59.71 | 73.88 | 0.991 |
| concurrent.characters | individual | 1,985,225 | 2,068,010 | 1,599,159 | 82.04 | 56.41 | 1.834 |
| concurrent.characters | batch | 1,862,988 | 2,801,807 | 2,485,624 | 22.92 | 56.41 | 1.834 |
| concurrent.words | individual | 2,075,490 | 2,175,842 | 1,459,312 | 125.74 | 147.81 | 1.981 |
| concurrent.words | batch | 1,901,181 | 2,555,607 | 2,179,998 | 59.79 | 147.81 | 1.981 |
| concurrent.mixed | individual | 1,322,014 | 1,508,638 | 1,066,866 | 154.61 | 97.82 | 1.505 |
| concurrent.mixed | batch | 1,542,247 | 1,841,400 | 1,690,978 | 56.87 | 97.82 | 1.505 |
| causal.characters | individual | 1,773,600 | 2,229,465 | 1,611,799 | 88.96 | 63.81 | 1.842 |
| causal.characters | batch | 1,769,091 | 2,761,193 | 2,411,926 | 23.18 | 63.81 | 1.842 |
| causal.words | individual | 1,849,588 | 2,134,089 | 1,236,955 | 135.13 | 156.41 | 1.989 |
| causal.words | batch | 1,713,864 | 2,499,901 | 2,180,160 | 60.68 | 156.41 | 1.989 |
| causal.mixed | individual | 1,295,144 | 1,514,620 | 1,108,555 | 161.05 | 103.75 | 1.509 |
| causal.mixed | batch | 1,370,654 | 1,777,739 | 1,680,767 | 57.34 | 103.75 | 1.509 |

## Timing dispersion

| Workload | Mode | Operation | Median ms | IQR ms |
| --- | --- | --- | ---: | ---: |
| append | individual | author | 1.476 | 0.494 |
| append | individual | apply | 0.892 | 2.050 |
| append | individual | receive | 2.456 | 2.296 |
| append | individual | encode | 3.220 | 0.938 |
| append | individual | decode | 4.554 | 0.694 |
| append | batch | author | 1.926 | 0.425 |
| append | batch | apply | 0.009 | 0.006 |
| append | batch | receive | 0.012 | 0.004 |
| append | batch | encode | 0.095 | 0.021 |
| append | batch | decode | 0.051 | 0.019 |
| prepend | individual | author | 1.972 | 0.307 |
| prepend | individual | apply | 1.982 | 0.321 |
| prepend | individual | receive | 3.311 | 0.866 |
| prepend | individual | encode | 3.416 | 0.284 |
| prepend | individual | decode | 3.511 | 0.481 |
| prepend | batch | author | 2.436 | 0.079 |
| prepend | batch | apply | 1.087 | 0.250 |
| prepend | batch | receive | 1.247 | 0.240 |
| prepend | batch | encode | 0.095 | 0.007 |
| prepend | batch | decode | 0.055 | 0.003 |
| random.characters | individual | author | 3.188 | 0.381 |
| random.characters | individual | apply | 3.228 | 0.480 |
| random.characters | individual | receive | 3.492 | 1.184 |
| random.characters | individual | encode | 3.115 | 0.253 |
| random.characters | individual | decode | 4.931 | 1.009 |
| random.characters | batch | author | 4.464 | 0.514 |
| random.characters | batch | apply | 2.369 | 0.232 |
| random.characters | batch | receive | 2.194 | 0.182 |
| random.characters | batch | encode | 0.094 | 0.028 |
| random.characters | batch | decode | 0.056 | 0.011 |
| random.words | individual | author | 3.299 | 0.056 |
| random.words | individual | apply | 2.812 | 0.494 |
| random.words | individual | receive | 4.079 | 0.060 |
| random.words | individual | encode | 2.289 | 0.513 |
| random.words | individual | decode | 4.830 | 0.355 |
| random.words | batch | author | 3.618 | 0.694 |
| random.words | batch | apply | 2.491 | 0.170 |
| random.words | batch | receive | 2.370 | 0.191 |
| random.words | batch | encode | 0.246 | 0.051 |
| random.words | batch | decode | 0.059 | 0.012 |
| concurrent.characters | individual | author | 6.045 | 0.373 |
| concurrent.characters | individual | apply | 5.803 | 0.205 |
| concurrent.characters | individual | receive | 7.504 | 0.521 |
| concurrent.characters | individual | encode | 4.830 | 0.093 |
| concurrent.characters | individual | decode | 8.355 | 0.307 |
| concurrent.characters | batch | author | 6.441 | 0.871 |
| concurrent.characters | batch | apply | 4.283 | 0.065 |
| concurrent.characters | batch | receive | 4.828 | 0.157 |
| concurrent.characters | batch | encode | 0.160 | 0.008 |
| concurrent.characters | batch | decode | 0.063 | 0.001 |
| concurrent.words | individual | author | 5.782 | 0.247 |
| concurrent.words | individual | apply | 5.515 | 0.297 |
| concurrent.words | individual | receive | 8.223 | 0.687 |
| concurrent.words | individual | encode | 4.878 | 0.123 |
| concurrent.words | individual | decode | 8.127 | 0.918 |
| concurrent.words | batch | author | 6.312 | 0.206 |
| concurrent.words | batch | apply | 4.696 | 0.076 |
| concurrent.words | batch | receive | 5.505 | 0.110 |
| concurrent.words | batch | encode | 0.445 | 0.049 |
| concurrent.words | batch | decode | 0.070 | 0.003 |
| concurrent.mixed | individual | author | 9.077 | 0.671 |
| concurrent.mixed | individual | apply | 7.954 | 0.309 |
| concurrent.mixed | individual | receive | 11.248 | 0.406 |
| concurrent.mixed | individual | encode | 5.617 | 0.033 |
| concurrent.mixed | individual | decode | 7.319 | 0.606 |
| concurrent.mixed | batch | author | 7.781 | 0.424 |
| concurrent.mixed | batch | apply | 6.517 | 0.006 |
| concurrent.mixed | batch | receive | 7.096 | 0.063 |
| concurrent.mixed | batch | encode | 0.318 | 0.019 |
| concurrent.mixed | batch | decode | 0.066 | 0.001 |
| causal.characters | individual | author | 6.766 | 0.195 |
| causal.characters | individual | apply | 5.382 | 0.336 |
| causal.characters | individual | receive | 7.445 | 1.066 |
| causal.characters | individual | encode | 4.315 | 0.719 |
| causal.characters | individual | decode | 7.788 | 0.700 |
| causal.characters | batch | author | 6.783 | 0.426 |
| causal.characters | batch | apply | 4.346 | 0.007 |
| causal.characters | batch | receive | 4.975 | 0.086 |
| causal.characters | batch | encode | 0.124 | 0.006 |
| causal.characters | batch | decode | 0.063 | 0.003 |
| causal.words | individual | author | 6.488 | 0.085 |
| causal.words | individual | apply | 5.623 | 0.021 |
| causal.words | individual | receive | 9.701 | 0.076 |
| causal.words | individual | encode | 4.754 | 0.885 |
| causal.words | individual | decode | 8.728 | 0.349 |
| causal.words | batch | author | 7.002 | 0.423 |
| causal.words | batch | apply | 4.800 | 0.015 |
| causal.words | batch | receive | 5.504 | 0.015 |
| causal.words | batch | encode | 0.314 | 0.013 |
| causal.words | batch | decode | 0.069 | 0.003 |
| causal.mixed | individual | author | 9.265 | 0.137 |
| causal.mixed | individual | apply | 7.923 | 0.084 |
| causal.mixed | individual | receive | 10.825 | 0.348 |
| causal.mixed | individual | encode | 5.857 | 1.079 |
| causal.mixed | individual | decode | 7.262 | 0.598 |
| causal.mixed | batch | author | 8.755 | 0.690 |
| causal.mixed | batch | apply | 6.750 | 0.036 |
| causal.mixed | batch | receive | 7.140 | 0.045 |
| causal.mixed | batch | encode | 0.235 | 0.004 |
| causal.mixed | batch | decode | 0.063 | 0.000 |

Measured on Node 24.24.0, V8 13.6.233.17-node.66, linux x64, Intel(R) Xeon(R) 6975P-C. Both modes group each author's binary Gossip into one MessagePack message. Batch Footage is uncompressed. Receive includes MessagePack decoding; apply excludes it. Document size follows complete acknowledgement exchange. Memory estimates use one receiver recreated from that compact checkpoint in a fresh runtime, excluding the author runtime. Preparation, verification, destruction and explicit JS process garbage collection are outside timings.
