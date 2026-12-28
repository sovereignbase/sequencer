20 December 2026, 16:37 UTC · Local run

Application validation: **disabled**. Attachments: **disabled**. batchFor: **disabled**.
3 runs; actual call-weighted throughput, in Hz. Each case starts from its own warmed fixture.
25 ms warmup; at least 100 ms measured API time per case.

| Method / case | 2 capacity<br>2 Frames | 4 capacity<br>4 Frames | 8 capacity<br>8 Frames | 100 capacity<br>100 Frames |
| --- | ---: | ---: | ---: | ---: |
| apply.duplicate | 257 kHz | 371 kHz | 369 kHz | 396 kHz |
| apply.insert | 531 kHz | 697 kHz | 753 kHz | 605 kHz |
| apply.remove | 228 kHz | 372 kHz | 326 kHz | 434 kHz |
| apply.replace | 200 kHz | 229 kHz | 206 kHz | 238 kHz |
| project.empty | 79.7 kHz | 149 kHz | 143 kHz | 164 kHz |
| project.sequence | 100 kHz | 138 kHz | 136 kHz | 51.9 kHz |
| footage | 3.04 MHz | 1.98 MHz | 2.15 MHz | 427 kHz |
| frame.head | 6.51 MHz | 3.55 MHz | 5.32 MHz | 5.64 MHz |
| frame.middle | 6.67 MHz | 4.16 MHz | 5.47 MHz | 6.02 MHz |
| frame.random | 6.39 MHz | 4.59 MHz | 5.66 MHz | 5.99 MHz |
| frame.sameIndex | 6.72 MHz | 5.12 MHz | 5.21 MHz | 5.6 MHz |
| frame.tail | 5.81 MHz | 5.51 MHz | 5.58 MHz | 5.23 MHz |
| group | 151 kHz | 240 kHz | 237 kHz | 243 kHz |
| insert.random | 637 kHz | 482 kHz | 577 kHz | 488 kHz |
| length | 14.8 MHz | 8.15 MHz | 15.4 MHz | 15.9 MHz |
| merge.duplicate | 756 kHz | 484 kHz | 498 kHz | 95.9 kHz |
| remove.all | 194 kHz | 181 kHz | 142 kHz | 26 kHz |
| remove.index | 292 kHz | 314 kHz | 419 kHz | 424 kHz |
| replace.head | 368 kHz | 312 kHz | 380 kHz | 373 kHz |
| replace.middle | 363 kHz | 289 kHz | 363 kHz | 346 kHz |
| replace.random | 352 kHz | 360 kHz | 370 kHz | 358 kHz |
| replace.sameIndex | 328 kHz | 292 kHz | 367 kHz | 339 kHz |
| replace.tail | 327 kHz | 313 kHz | 347 kHz | 353 kHz |
| sequence | 959 kHz | 724 kHz | 710 kHz | 122 kHz |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. Preparation, serialization, verification, destruction and explicit JS process garbage collection are outside API timings. Time-limited bursts retain their actual call counts; final states with different call counts are different document sizes.
[Full throughput results](benchmark/.results/tuple-throughput.md).
