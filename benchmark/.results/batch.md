# Batch benchmarks

2026-11-29T09:24:44.889Z · [CI run](https://github.com/sovereignbase/sequencer/actions/runs/46246631278)

3 runs, 6,000 edits per author. Concurrent authors edit independent views; causal authors exchange history before the second author edits. Median results.

| Workload | Mode | Author edits/s | Apply edits/s | Receive edits/s | Update/author KiB | Document KiB | Memory MiB |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| append | individual | 2,577,136 | 3,466,002 | 1,701,887 | 76.05 | 5.99 | 0.012 |
| append | batch | 2,422,571 | 533,001,688 | 470,994,584 | 5.88 | 5.99 | 0.012 |
| prepend | individual | 1,723,622 | 2,239,984 | 1,873,147 | 76.11 | 5.99 | 0.896 |
| prepend | batch | 2,287,276 | 4,487,820 | 4,034,357 | 5.89 | 5.99 | 0.896 |
| random.characters | individual | 1,427,837 | 1,526,377 | 1,551,711 | 82.09 | 28.31 | 0.917 |
| random.characters | batch | 1,003,668 | 2,490,632 | 2,559,071 | 22.95 | 28.31 | 0.917 |
| random.words | individual | 1,344,438 | 1,421,947 | 1,434,881 | 125.68 | 73.88 | 0.991 |
| random.words | batch | 1,448,932 | 2,379,530 | 2,292,308 | 59.71 | 73.88 | 0.991 |
| concurrent.characters | individual | 1,640,046 | 1,773,293 | 1,512,917 | 82.04 | 56.41 | 1.834 |
| concurrent.characters | batch | 1,592,824 | 2,444,864 | 2,119,307 | 22.92 | 56.41 | 1.834 |
| concurrent.words | individual | 1,662,349 | 1,779,661 | 1,312,946 | 125.74 | 147.81 | 1.981 |
| concurrent.words | batch | 1,687,693 | 2,278,659 | 1,947,085 | 59.79 | 147.81 | 1.981 |
| concurrent.mixed | individual | 1,069,527 | 1,389,916 | 1,057,986 | 154.61 | 97.82 | 1.505 |
| concurrent.mixed | batch | 1,276,012 | 1,740,386 | 1,549,997 | 56.87 | 97.82 | 1.505 |
| causal.characters | individual | 1,541,246 | 1,971,008 | 1,244,912 | 88.96 | 63.81 | 1.842 |
| causal.characters | batch | 1,599,163 | 2,385,757 | 2,084,412 | 23.18 | 63.81 | 1.842 |
| causal.words | individual | 1,463,183 | 1,647,529 | 1,373,532 | 135.13 | 156.41 | 1.989 |
| causal.words | batch | 1,611,129 | 2,215,068 | 1,932,022 | 60.68 | 156.41 | 1.989 |
| causal.mixed | individual | 1,025,913 | 1,231,771 | 1,040,580 | 161.05 | 103.75 | 1.509 |
| causal.mixed | batch | 1,205,910 | 1,662,864 | 1,505,392 | 57.34 | 103.75 | 1.509 |

## Timing dispersion

| Workload | Mode | Operation | Median ms | IQR ms |
| --- | --- | --- | ---: | ---: |
| append | individual | author | 2.328 | 0.504 |
| append | individual | apply | 1.731 | 2.317 |
| append | individual | receive | 3.525 | 1.995 |
| append | individual | encode | 4.101 | 0.890 |
| append | individual | decode | 5.017 | 0.983 |
| append | batch | author | 2.477 | 0.389 |
| append | batch | apply | 0.011 | 0.005 |
| append | batch | receive | 0.013 | 0.004 |
| append | batch | encode | 0.103 | 0.023 |
| append | batch | decode | 0.064 | 0.012 |
| prepend | individual | author | 3.481 | 1.409 |
| prepend | individual | apply | 2.679 | 1.023 |
| prepend | individual | receive | 3.203 | 1.114 |
| prepend | individual | encode | 4.162 | 1.296 |
| prepend | individual | decode | 4.606 | 0.584 |
| prepend | batch | author | 2.623 | 0.155 |
| prepend | batch | apply | 1.337 | 0.295 |
| prepend | batch | receive | 1.487 | 0.164 |
| prepend | batch | encode | 0.125 | 0.006 |
| prepend | batch | decode | 0.064 | 0.003 |
| random.characters | individual | author | 4.202 | 0.403 |
| random.characters | individual | apply | 3.931 | 1.012 |
| random.characters | individual | receive | 3.867 | 0.269 |
| random.characters | individual | encode | 3.244 | 0.241 |
| random.characters | individual | decode | 5.027 | 0.693 |
| random.characters | batch | author | 5.978 | 0.521 |
| random.characters | batch | apply | 2.409 | 0.179 |
| random.characters | batch | receive | 2.345 | 0.188 |
| random.characters | batch | encode | 0.177 | 0.041 |
| random.characters | batch | decode | 0.099 | 0.038 |
| random.words | individual | author | 4.463 | 0.292 |
| random.words | individual | apply | 4.220 | 0.940 |
| random.words | individual | receive | 4.182 | 0.246 |
| random.words | individual | encode | 2.978 | 0.267 |
| random.words | individual | decode | 5.823 | 0.543 |
| random.words | batch | author | 4.141 | 0.167 |
| random.words | batch | apply | 2.522 | 0.159 |
| random.words | batch | receive | 2.617 | 0.194 |
| random.words | batch | encode | 0.235 | 0.011 |
| random.words | batch | decode | 0.068 | 0.001 |
| concurrent.characters | individual | author | 7.317 | 0.369 |
| concurrent.characters | individual | apply | 6.767 | 0.254 |
| concurrent.characters | individual | receive | 7.932 | 1.770 |
| concurrent.characters | individual | encode | 5.170 | 0.173 |
| concurrent.characters | individual | decode | 8.904 | 0.863 |
| concurrent.characters | batch | author | 7.534 | 0.283 |
| concurrent.characters | batch | apply | 4.908 | 0.073 |
| concurrent.characters | batch | receive | 5.662 | 0.190 |
| concurrent.characters | batch | encode | 0.172 | 0.008 |
| concurrent.characters | batch | decode | 0.085 | 0.008 |
| concurrent.words | individual | author | 7.219 | 0.297 |
| concurrent.words | individual | apply | 6.743 | 0.338 |
| concurrent.words | individual | receive | 9.140 | 0.935 |
| concurrent.words | individual | encode | 5.586 | 0.318 |
| concurrent.words | individual | decode | 8.720 | 1.236 |
| concurrent.words | batch | author | 7.110 | 0.305 |
| concurrent.words | batch | apply | 5.266 | 0.069 |
| concurrent.words | batch | receive | 6.163 | 0.191 |
| concurrent.words | batch | encode | 0.430 | 0.022 |
| concurrent.words | batch | decode | 0.090 | 0.004 |
| concurrent.mixed | individual | author | 11.220 | 2.173 |
| concurrent.mixed | individual | apply | 8.634 | 0.412 |
| concurrent.mixed | individual | receive | 11.342 | 1.257 |
| concurrent.mixed | individual | encode | 6.540 | 0.784 |
| concurrent.mixed | individual | decode | 7.957 | 0.761 |
| concurrent.mixed | batch | author | 9.404 | 0.311 |
| concurrent.mixed | batch | apply | 6.895 | 0.058 |
| concurrent.mixed | batch | receive | 7.742 | 0.113 |
| concurrent.mixed | batch | encode | 0.341 | 0.006 |
| concurrent.mixed | batch | decode | 0.085 | 0.001 |
| causal.characters | individual | author | 7.786 | 0.138 |
| causal.characters | individual | apply | 6.088 | 0.154 |
| causal.characters | individual | receive | 9.639 | 0.972 |
| causal.characters | individual | encode | 5.846 | 0.265 |
| causal.characters | individual | decode | 8.271 | 0.392 |
| causal.characters | batch | author | 7.504 | 0.872 |
| causal.characters | batch | apply | 5.030 | 0.053 |
| causal.characters | batch | receive | 5.757 | 0.022 |
| causal.characters | batch | encode | 0.143 | 0.002 |
| causal.characters | batch | decode | 0.090 | 0.002 |
| causal.words | individual | author | 8.201 | 0.419 |
| causal.words | individual | apply | 7.284 | 0.225 |
| causal.words | individual | receive | 8.737 | 0.357 |
| causal.words | individual | encode | 5.665 | 0.232 |
| causal.words | individual | decode | 9.579 | 0.389 |
| causal.words | batch | author | 7.448 | 0.409 |
| causal.words | batch | apply | 5.417 | 0.039 |
| causal.words | batch | receive | 6.211 | 0.100 |
| causal.words | batch | encode | 0.341 | 0.001 |
| causal.words | batch | decode | 0.097 | 0.004 |
| causal.mixed | individual | author | 11.697 | 0.774 |
| causal.mixed | individual | apply | 9.742 | 0.356 |
| causal.mixed | individual | receive | 11.532 | 0.264 |
| causal.mixed | individual | encode | 6.375 | 0.197 |
| causal.mixed | individual | decode | 8.561 | 0.497 |
| causal.mixed | batch | author | 9.951 | 0.351 |
| causal.mixed | batch | apply | 7.216 | 0.018 |
| causal.mixed | batch | receive | 7.971 | 0.095 |
| causal.mixed | batch | encode | 0.279 | 0.009 |
| causal.mixed | batch | decode | 0.092 | 0.002 |

Measured on Node 24.22.3, V8 13.6.233.17-node.63, linux x64, AMD EPYC 9V74 80-Core Processor. Both modes group each author's binary Gossip into one MessagePack message. Batch Footage is uncompressed. Receive includes MessagePack decoding; apply excludes it. Document size follows complete acknowledgement exchange. Memory estimates use one receiver recreated from that compact checkpoint in a fresh runtime, excluding the author runtime. Preparation, verification, destruction and explicit JS process garbage collection are outside timings.
