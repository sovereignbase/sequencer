# Batch benchmarks

2026-11-29T19:24:18.752Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/46299978117)

3 runs, 6,000 edits per author. Concurrent authors edit independent views; causal authors exchange history before the second author edits. Median results.

| Workload | Mode | Author edits/s | Apply edits/s | Receive edits/s | Update/author KiB | Document KiB | Memory MiB |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| append | individual | 3,810,165 | 3,305,335 | 1,875,849 | 76.05 | 5.99 | 0.012 |
| append | batch | 2,563,515 | 571,156,592 | 432,245,515 | 5.88 | 5.99 | 0.012 |
| prepend | individual | 2,362,141 | 2,567,723 | 1,603,177 | 76.11 | 5.99 | 0.896 |
| prepend | batch | 1,950,964 | 3,475,869 | 3,428,979 | 5.89 | 5.99 | 0.896 |
| random.characters | individual | 1,556,564 | 1,520,903 | 1,507,251 | 82.09 | 28.31 | 0.917 |
| random.characters | batch | 1,365,877 | 2,427,854 | 2,494,387 | 22.95 | 28.31 | 0.917 |
| random.words | individual | 1,545,933 | 1,805,581 | 1,372,865 | 125.68 | 73.88 | 0.991 |
| random.words | batch | 1,369,214 | 2,378,448 | 2,254,193 | 59.71 | 73.88 | 0.991 |
| concurrent.characters | individual | 1,638,413 | 1,803,817 | 1,422,849 | 82.04 | 56.41 | 1.834 |
| concurrent.characters | batch | 1,292,838 | 2,423,058 | 2,156,720 | 22.92 | 56.41 | 1.834 |
| concurrent.words | individual | 1,732,965 | 1,818,686 | 1,158,066 | 125.74 | 147.81 | 1.981 |
| concurrent.words | batch | 1,654,934 | 2,250,586 | 1,953,486 | 59.79 | 147.81 | 1.981 |
| concurrent.mixed | individual | 1,136,898 | 1,365,376 | 1,069,165 | 154.61 | 97.83 | 1.505 |
| concurrent.mixed | batch | 1,280,198 | 1,700,282 | 1,540,083 | 56.87 | 97.82 | 1.505 |
| causal.characters | individual | 1,563,176 | 2,009,923 | 1,245,791 | 88.96 | 63.81 | 1.842 |
| causal.characters | batch | 1,441,737 | 2,347,223 | 2,078,574 | 23.18 | 63.81 | 1.842 |
| causal.words | individual | 1,525,581 | 1,771,580 | 1,300,959 | 135.13 | 156.41 | 1.989 |
| causal.words | batch | 1,601,174 | 2,179,797 | 1,884,531 | 60.68 | 156.41 | 1.989 |
| causal.mixed | individual | 991,922 | 1,253,281 | 1,081,248 | 161.05 | 103.75 | 1.509 |
| causal.mixed | batch | 1,001,264 | 1,659,736 | 1,512,118 | 57.34 | 103.75 | 1.509 |

## Timing dispersion

| Workload | Mode | Operation | Median ms | IQR ms |
| --- | --- | --- | ---: | ---: |
| append | individual | author | 1.575 | 0.334 |
| append | individual | apply | 1.815 | 2.910 |
| append | individual | receive | 3.199 | 1.717 |
| append | individual | encode | 3.602 | 0.341 |
| append | individual | decode | 5.062 | 0.498 |
| append | batch | author | 2.341 | 0.310 |
| append | batch | apply | 0.011 | 0.006 |
| append | batch | receive | 0.014 | 0.008 |
| append | batch | encode | 0.133 | 0.025 |
| append | batch | decode | 0.080 | 0.005 |
| prepend | individual | author | 2.540 | 0.464 |
| prepend | individual | apply | 2.337 | 0.378 |
| prepend | individual | receive | 3.743 | 0.782 |
| prepend | individual | encode | 3.693 | 0.202 |
| prepend | individual | decode | 5.600 | 0.851 |
| prepend | batch | author | 3.075 | 0.754 |
| prepend | batch | apply | 1.726 | 0.321 |
| prepend | batch | receive | 1.750 | 0.157 |
| prepend | batch | encode | 0.110 | 0.039 |
| prepend | batch | decode | 0.067 | 0.022 |
| random.characters | individual | author | 3.855 | 0.450 |
| random.characters | individual | apply | 3.945 | 1.093 |
| random.characters | individual | receive | 3.981 | 0.874 |
| random.characters | individual | encode | 3.301 | 0.574 |
| random.characters | individual | decode | 5.613 | 1.065 |
| random.characters | batch | author | 4.393 | 0.939 |
| random.characters | batch | apply | 2.471 | 0.165 |
| random.characters | batch | receive | 2.405 | 0.183 |
| random.characters | batch | encode | 0.117 | 0.040 |
| random.characters | batch | decode | 0.070 | 0.016 |
| random.words | individual | author | 3.881 | 0.047 |
| random.words | individual | apply | 3.323 | 0.588 |
| random.words | individual | receive | 4.370 | 0.143 |
| random.words | individual | encode | 2.459 | 0.368 |
| random.words | individual | decode | 5.862 | 0.433 |
| random.words | batch | author | 4.382 | 0.884 |
| random.words | batch | apply | 2.523 | 0.176 |
| random.words | batch | receive | 2.662 | 0.203 |
| random.words | batch | encode | 0.224 | 0.068 |
| random.words | batch | decode | 0.092 | 0.027 |
| concurrent.characters | individual | author | 7.324 | 0.291 |
| concurrent.characters | individual | apply | 6.653 | 0.551 |
| concurrent.characters | individual | receive | 8.434 | 1.748 |
| concurrent.characters | individual | encode | 5.338 | 0.575 |
| concurrent.characters | individual | decode | 9.019 | 1.114 |
| concurrent.characters | batch | author | 9.282 | 1.057 |
| concurrent.characters | batch | apply | 4.952 | 0.041 |
| concurrent.characters | batch | receive | 5.564 | 0.158 |
| concurrent.characters | batch | encode | 0.171 | 0.008 |
| concurrent.characters | batch | decode | 0.080 | 0.004 |
| concurrent.words | individual | author | 6.925 | 0.166 |
| concurrent.words | individual | apply | 6.598 | 0.187 |
| concurrent.words | individual | receive | 10.362 | 0.703 |
| concurrent.words | individual | encode | 5.573 | 0.431 |
| concurrent.words | individual | decode | 8.553 | 0.686 |
| concurrent.words | batch | author | 7.251 | 1.164 |
| concurrent.words | batch | apply | 5.332 | 0.045 |
| concurrent.words | batch | receive | 6.143 | 0.101 |
| concurrent.words | batch | encode | 0.422 | 0.008 |
| concurrent.words | batch | decode | 0.088 | 0.009 |
| concurrent.mixed | individual | author | 10.555 | 1.506 |
| concurrent.mixed | individual | apply | 8.789 | 0.461 |
| concurrent.mixed | individual | receive | 11.224 | 0.994 |
| concurrent.mixed | individual | encode | 6.192 | 0.540 |
| concurrent.mixed | individual | decode | 8.181 | 0.545 |
| concurrent.mixed | batch | author | 9.374 | 0.257 |
| concurrent.mixed | batch | apply | 7.058 | 0.079 |
| concurrent.mixed | batch | receive | 7.792 | 1.538 |
| concurrent.mixed | batch | encode | 0.335 | 0.015 |
| concurrent.mixed | batch | decode | 0.089 | 0.006 |
| causal.characters | individual | author | 7.677 | 0.429 |
| causal.characters | individual | apply | 5.970 | 0.335 |
| causal.characters | individual | receive | 9.632 | 0.713 |
| causal.characters | individual | encode | 4.943 | 0.544 |
| causal.characters | individual | decode | 9.625 | 0.840 |
| causal.characters | batch | author | 8.323 | 0.614 |
| causal.characters | batch | apply | 5.112 | 0.019 |
| causal.characters | batch | receive | 5.773 | 0.034 |
| causal.characters | batch | encode | 0.140 | 0.007 |
| causal.characters | batch | decode | 0.087 | 0.006 |
| causal.words | individual | author | 7.866 | 0.302 |
| causal.words | individual | apply | 6.774 | 0.290 |
| causal.words | individual | receive | 9.224 | 0.986 |
| causal.words | individual | encode | 5.476 | 0.447 |
| causal.words | individual | decode | 8.929 | 0.651 |
| causal.words | batch | author | 7.495 | 0.933 |
| causal.words | batch | apply | 5.505 | 0.022 |
| causal.words | batch | receive | 6.368 | 0.074 |
| causal.words | batch | encode | 0.351 | 0.012 |
| causal.words | batch | decode | 0.088 | 0.003 |
| causal.mixed | individual | author | 12.098 | 0.441 |
| causal.mixed | individual | apply | 9.575 | 0.346 |
| causal.mixed | individual | receive | 11.098 | 0.313 |
| causal.mixed | individual | encode | 6.528 | 0.830 |
| causal.mixed | individual | decode | 7.398 | 0.484 |
| causal.mixed | batch | author | 11.985 | 1.118 |
| causal.mixed | batch | apply | 7.230 | 0.017 |
| causal.mixed | batch | receive | 7.936 | 0.184 |
| causal.mixed | batch | encode | 0.276 | 0.006 |
| causal.mixed | batch | decode | 0.086 | 0.007 |

Measured on Node 24.22.3, V8 13.6.233.17-node.63, linux x64, AMD EPYC 9V74 80-Core Processor. Both modes group each author's binary Gossip into one MessagePack message. Batch Footage is uncompressed. Receive includes MessagePack decoding; apply excludes it. Document size follows complete acknowledgement exchange. Memory estimates use one receiver recreated from that compact checkpoint in a fresh runtime, excluding the author runtime. Preparation, verification, destruction and explicit JS process garbage collection are outside timings.
