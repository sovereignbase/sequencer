20 December 2026, 16:35 UTC · Local run

Application validation: **disabled**. Attachments: **disabled**. batchFor: **disabled**.
3 runs; actual call-weighted throughput, in Hz. Each case starts from its own warmed fixture.
25 ms warmup; at least 100 ms measured API time per case.

| Method / case | 8 keys<br>8 Frames | 1,000 keys<br>1,000 Frames | 6,000 keys<br>6,000 Frames |
| --- | ---: | ---: | ---: |
| apply.duplicate | 373 kHz | 408 kHz | 433 kHz |
| apply.insert | 239 kHz | 266 kHz | 271 kHz |
| apply.remove | 351 kHz | 483 kHz | 409 kHz |
| apply.replace | 235 kHz | 258 kHz | 266 kHz |
| attachments | 2.66 MHz | 47.8 kHz | 7.49 kHz |
| project.empty | 152 kHz | 190 kHz | 96.3 kHz |
| project.sequence | 112 kHz | 5.45 kHz | 746 Hz |
| footage | 1.78 MHz | 31.2 kHz | 4.75 kHz |
| frame.head | 9.29 MHz | 7.5 MHz | 7.87 MHz |
| frame.middle | 9.47 MHz | 7.58 MHz | 7.91 MHz |
| frame.random | 8.83 MHz | 5.94 MHz | 4.56 MHz |
| frame.sameIndex | 9.23 MHz | 7.29 MHz | 7.85 MHz |
| frame.tail | 9.08 MHz | 7.79 MHz | 8.14 MHz |
| group | 237 kHz | 316 kHz | 307 kHz |
| insert.random | 443 kHz | 501 kHz | 369 kHz |
| length | 30 MHz | 35.4 MHz | 29.5 MHz |
| merge.duplicate | 455 kHz | 6.59 kHz | 1.14 kHz |
| remove.all | 88.7 kHz | 1.07 kHz | 161 Hz |
| remove.index | 592 kHz | 577 kHz | 458 kHz |
| replace.head | 440 kHz | 489 kHz | 428 kHz |
| replace.middle | 461 kHz | 464 kHz | 385 kHz |
| replace.random | 434 kHz | 427 kHz | 384 kHz |
| replace.sameIndex | 415 kHz | 481 kHz | 397 kHz |
| replace.tail | 380 kHz | 480 kHz | 399 kHz |
| sequence | 683 kHz | 11.2 kHz | 1.85 kHz |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. Preparation, serialization, verification, destruction and explicit JS process garbage collection are outside API timings. Time-limited bursts retain their actual call counts; final states with different call counts are different document sizes.
[Full throughput results](benchmark/.results/map-throughput.md).
