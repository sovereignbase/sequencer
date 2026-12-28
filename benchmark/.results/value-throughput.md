20 December 2026, 16:38 UTC · Local run

Application validation: **disabled**. Attachments: **disabled**. batchFor: **disabled**.
3 runs; actual call-weighted throughput, in Hz. Each case starts from its own warmed fixture.
25 ms warmup; at least 100 ms measured API time per case.

| Method / case | 1 capacity<br>1 Frames |
| --- | ---: |
| apply.duplicate | 410 kHz |
| apply.insert | 164 kHz |
| apply.remove | 206 kHz |
| apply.replace | 285 kHz |
| project.empty | 164 kHz |
| project.sequence | 186 kHz |
| footage | 9.81 MHz |
| frame.head | 14.3 MHz |
| frame.middle | 14 MHz |
| frame.random | 13.7 MHz |
| frame.sameIndex | 12.7 MHz |
| frame.tail | 12 MHz |
| group | 273 kHz |
| insert.random | 428 kHz |
| length | 28.5 MHz |
| merge.duplicate | 1.18 MHz |
| remove.index | 360 kHz |
| replace.head | 481 kHz |
| replace.middle | 426 kHz |
| replace.random | 434 kHz |
| replace.sameIndex | 416 kHz |
| replace.tail | 463 kHz |
| sequence | 1.59 MHz |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. Preparation, serialization, verification, destruction and explicit JS process garbage collection are outside API timings. Time-limited bursts retain their actual call counts; final states with different call counts are different document sizes.
[Full throughput results](benchmark/.results/value-throughput.md).
