# Batch benchmarks

2026-12-30T02:41:16.047Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/52663574474)

3 runs, 6,000 edits per author. Concurrent authors edit independent views; causal authors exchange history before the second author edits. Median results.

| Workload | Mode | Author edits/s | Apply edits/s | Receive edits/s | Update/author KiB | Document KiB | Memory MiB |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| append | individual | 2,954,261 | 4,744,081 | 1,576,777 | 76.05 | 5.99 | 0.012 |
| append | batch | 1,989,168 | 458,225,141 | 435,224,140 | 5.88 | 5.99 | 0.012 |
| prepend | individual | 1,903,027 | 2,833,440 | 1,341,379 | 76.11 | 5.99 | 0.896 |
| prepend | batch | 1,434,402 | 2,916,323 | 2,983,949 | 5.89 | 5.99 | 0.896 |
| random.characters | individual | 1,088,520 | 1,523,186 | 1,173,430 | 82.09 | 28.31 | 0.917 |
| random.characters | batch | 1,026,616 | 2,029,355 | 2,078,336 | 22.95 | 28.31 | 0.917 |
| random.words | individual | 1,172,897 | 1,055,991 | 1,099,344 | 125.68 | 73.88 | 0.991 |
| random.words | batch | 1,008,784 | 1,871,520 | 1,829,062 | 59.71 | 73.88 | 0.991 |
| concurrent.characters | individual | 1,414,849 | 1,680,785 | 947,738 | 82.04 | 56.41 | 1.834 |
| concurrent.characters | batch | 1,216,395 | 1,966,726 | 1,741,053 | 22.92 | 56.41 | 1.834 |
| concurrent.words | individual | 1,348,576 | 1,562,644 | 902,535 | 125.74 | 147.81 | 1.981 |
| concurrent.words | batch | 1,222,890 | 1,949,117 | 1,638,909 | 59.79 | 147.81 | 1.981 |
| concurrent.mixed | individual | 823,983 | 1,044,780 | 880,413 | 154.61 | 97.82 | 1.505 |
| concurrent.mixed | batch | 1,056,518 | 1,416,961 | 1,279,874 | 56.87 | 97.82 | 1.505 |
| causal.characters | individual | 1,216,138 | 1,686,994 | 970,580 | 88.96 | 63.81 | 1.842 |
| causal.characters | batch | 1,142,062 | 1,878,264 | 1,703,894 | 23.18 | 63.81 | 1.842 |
| causal.words | individual | 1,257,616 | 1,498,501 | 906,038 | 135.13 | 156.41 | 1.989 |
| causal.words | batch | 981,303 | 1,825,410 | 1,627,165 | 60.68 | 156.41 | 1.989 |
| causal.mixed | individual | 797,485 | 985,044 | 885,102 | 161.05 | 103.75 | 1.509 |
| causal.mixed | batch | 963,729 | 1,357,917 | 1,260,354 | 57.34 | 103.75 | 1.509 |

## Timing dispersion

| Workload | Mode | Operation | Median ms | IQR ms |
| --- | --- | --- | ---: | ---: |
| append | individual | author | 2.031 | 0.629 |
| append | individual | apply | 1.265 | 3.318 |
| append | individual | receive | 3.805 | 1.352 |
| append | individual | encode | 5.217 | 0.484 |
| append | individual | decode | 6.610 | 0.943 |
| append | batch | author | 3.016 | 0.678 |
| append | batch | apply | 0.013 | 0.007 |
| append | batch | receive | 0.014 | 0.007 |
| append | batch | encode | 0.138 | 0.017 |
| append | batch | decode | 0.072 | 0.003 |
| prepend | individual | author | 3.153 | 1.116 |
| prepend | individual | apply | 2.118 | 0.423 |
| prepend | individual | receive | 4.473 | 0.483 |
| prepend | individual | encode | 5.037 | 1.743 |
| prepend | individual | decode | 5.922 | 0.702 |
| prepend | batch | author | 4.183 | 1.076 |
| prepend | batch | apply | 2.057 | 0.470 |
| prepend | batch | receive | 2.011 | 0.188 |
| prepend | batch | encode | 0.127 | 0.042 |
| prepend | batch | decode | 0.093 | 0.027 |
| random.characters | individual | author | 5.512 | 0.761 |
| random.characters | individual | apply | 3.939 | 0.828 |
| random.characters | individual | receive | 5.113 | 1.699 |
| random.characters | individual | encode | 4.907 | 0.313 |
| random.characters | individual | decode | 7.362 | 0.264 |
| random.characters | batch | author | 5.844 | 0.566 |
| random.characters | batch | apply | 2.957 | 0.221 |
| random.characters | batch | receive | 2.887 | 0.250 |
| random.characters | batch | encode | 0.138 | 0.009 |
| random.characters | batch | decode | 0.084 | 0.005 |
| random.words | individual | author | 5.116 | 0.130 |
| random.words | individual | apply | 5.682 | 0.273 |
| random.words | individual | receive | 5.458 | 0.234 |
| random.words | individual | encode | 4.124 | 0.526 |
| random.words | individual | decode | 7.549 | 1.149 |
| random.words | batch | author | 5.948 | 0.790 |
| random.words | batch | apply | 3.206 | 0.277 |
| random.words | batch | receive | 3.280 | 0.333 |
| random.words | batch | encode | 0.288 | 0.007 |
| random.words | batch | decode | 0.090 | 0.005 |
| concurrent.characters | individual | author | 8.481 | 0.090 |
| concurrent.characters | individual | apply | 7.140 | 0.722 |
| concurrent.characters | individual | receive | 12.662 | 0.863 |
| concurrent.characters | individual | encode | 7.035 | 0.615 |
| concurrent.characters | individual | decode | 11.085 | 0.962 |
| concurrent.characters | batch | author | 9.865 | 1.385 |
| concurrent.characters | batch | apply | 6.102 | 0.110 |
| concurrent.characters | batch | receive | 6.892 | 0.214 |
| concurrent.characters | batch | encode | 0.209 | 0.005 |
| concurrent.characters | batch | decode | 0.102 | 0.002 |
| concurrent.words | individual | author | 8.898 | 0.623 |
| concurrent.words | individual | apply | 7.679 | 0.315 |
| concurrent.words | individual | receive | 13.296 | 0.039 |
| concurrent.words | individual | encode | 7.523 | 0.390 |
| concurrent.words | individual | decode | 11.948 | 2.645 |
| concurrent.words | batch | author | 9.813 | 2.095 |
| concurrent.words | batch | apply | 6.157 | 0.104 |
| concurrent.words | batch | receive | 7.322 | 0.164 |
| concurrent.words | batch | encode | 0.520 | 0.017 |
| concurrent.words | batch | decode | 0.102 | 0.003 |
| concurrent.mixed | individual | author | 14.563 | 0.573 |
| concurrent.mixed | individual | apply | 11.486 | 0.276 |
| concurrent.mixed | individual | receive | 13.630 | 1.721 |
| concurrent.mixed | individual | encode | 9.104 | 0.940 |
| concurrent.mixed | individual | decode | 12.144 | 0.655 |
| concurrent.mixed | batch | author | 11.358 | 0.375 |
| concurrent.mixed | batch | apply | 8.469 | 0.079 |
| concurrent.mixed | batch | receive | 9.376 | 0.168 |
| concurrent.mixed | batch | encode | 0.393 | 0.022 |
| concurrent.mixed | batch | decode | 0.105 | 0.006 |
| causal.characters | individual | author | 9.867 | 0.329 |
| causal.characters | individual | apply | 7.113 | 0.452 |
| causal.characters | individual | receive | 12.364 | 1.515 |
| causal.characters | individual | encode | 6.903 | 0.502 |
| causal.characters | individual | decode | 13.397 | 1.466 |
| causal.characters | batch | author | 10.507 | 0.948 |
| causal.characters | batch | apply | 6.389 | 1.107 |
| causal.characters | batch | receive | 7.043 | 0.519 |
| causal.characters | batch | encode | 0.178 | 0.042 |
| causal.characters | batch | decode | 0.105 | 0.026 |
| causal.words | individual | author | 9.542 | 0.328 |
| causal.words | individual | apply | 8.008 | 0.209 |
| causal.words | individual | receive | 13.244 | 0.973 |
| causal.words | individual | encode | 7.438 | 1.203 |
| causal.words | individual | decode | 12.955 | 1.596 |
| causal.words | batch | author | 12.229 | 0.234 |
| causal.words | batch | apply | 6.574 | 0.061 |
| causal.words | batch | receive | 7.375 | 0.140 |
| causal.words | batch | encode | 0.410 | 0.011 |
| causal.words | batch | decode | 0.107 | 0.005 |
| causal.mixed | individual | author | 15.047 | 0.640 |
| causal.mixed | individual | apply | 12.182 | 0.767 |
| causal.mixed | individual | receive | 13.558 | 0.326 |
| causal.mixed | individual | encode | 9.048 | 1.350 |
| causal.mixed | individual | decode | 11.491 | 1.844 |
| causal.mixed | batch | author | 12.452 | 1.676 |
| causal.mixed | batch | apply | 8.837 | 0.073 |
| causal.mixed | batch | receive | 9.521 | 0.306 |
| causal.mixed | batch | encode | 0.327 | 0.012 |
| causal.mixed | batch | decode | 0.109 | 0.002 |

Measured on Node 24.24.0, V8 13.6.233.17-node.66, linux x64, AMD EPYC 7763 64-Core Processor. Both modes group each author's binary Gossip into one MessagePack message. Batch Footage is uncompressed. Receive includes MessagePack decoding; apply excludes it. Document size follows complete acknowledgement exchange. Memory estimates use one receiver recreated from that compact checkpoint in a fresh runtime, excluding the author runtime. Preparation, verification, destruction and explicit JS process garbage collection are outside timings.
