2026-12-20T14:33:09.760Z · local run

Application validation: **disabled**. Attachments: **disabled**. batchFor: **disabled**.
3 runs; actual call-weighted throughput, in ops/s. Each case starts from its own warmed fixture.

| Method / case | 1 capacity<br>1 Frames |
| --- | ---: |
| apply.duplicate | 336,547 |
| apply.remove | 120,591 |
| apply.replace | 189,465 |
| create.empty | 113,553 |
| create.sequence | 132,846 |
| footage | 2,131,400 |
| frame.head | 7,968,372 |
| frame.middle | 4,220,478 |
| frame.random | 5,920,695 |
| frame.sameIndex | 6,362,121 |
| frame.tail | 5,811,213 |
| group | 185,590 |
| insert.random | 344,441 |
| length | 4,831,744 |
| merge.duplicate | 595,493 |
| remove.index | 190,027 |
| replace.head | 324,196 |
| replace.middle | 217,262 |
| replace.random | 368,641 |
| replace.sameIndex | 338,524 |
| replace.tail | 329,498 |
| sequence | 737,287 |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. Preparation, serialization, verification, destruction and explicit JS process garbage collection are outside API timings. Time-limited bursts retain their actual call counts; final states with different call counts are different document sizes.
[Full throughput results](benchmark/.results/value-throughput.md).
