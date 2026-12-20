2026-12-20T14:32:06.754Z · local run

Application validation: **disabled**. Attachments: **disabled**. batchFor: **disabled**.
3 runs; actual call-weighted throughput, in ops/s. Each case starts from its own warmed fixture.

| Method / case | 8 keys<br>8 Frames | 1,000 keys<br>1,000 Frames | 6,000 keys<br>6,000 Frames |
| --- | ---: | ---: | ---: |
| apply.duplicate | 243,584 | 376,338 | 393,134 |
| apply.remove | 113,585 | 258,923 | 289,435 |
| apply.replace | 168,279 | 256,713 | 239,292 |
| attachments | 1,689,615 | 44,275 | 8,106 |
| create.empty | 119,312 | 141,490 | 60,971 |
| create.sequence | 81,538 | 4,940 | 751 |
| footage | 862,663 | 29,990 | 5,031 |
| frame.head | 6,203,661 | 6,677,855 | 7,550,328 |
| frame.middle | 4,649,564 | 7,009,735 | 7,295,101 |
| frame.random | 5,461,777 | 5,647,495 | 4,133,441 |
| frame.sameIndex | 5,369,467 | 7,005,347 | 7,244,708 |
| frame.tail | 5,658,804 | 7,625,357 | 7,627,286 |
| group | 136,728 | 245,981 | 275,877 |
| insert.random | 255,367 | 508,913 | 477,784 |
| length | 5,930,235 | 10,537,342 | 14,531,565 |
| merge.duplicate | 222,338 | 5,625 | 871 |
| remove.all | 54,741 | 1,104 | 168 |
| remove.index | 180,509 | 332,563 | 468,777 |
| replace.head | 464,190 | 584,739 | 473,011 |
| replace.middle | 396,415 | 603,597 | 470,591 |
| replace.random | 390,390 | 603,385 | 568,292 |
| replace.sameIndex | 373,236 | 355,282 | 483,409 |
| replace.tail | 475,063 | 603,671 | 446,238 |
| sequence | 409,491 | 8,392 | 1,756 |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. Preparation, serialization, verification, destruction and explicit JS process garbage collection are outside API timings. Time-limited bursts retain their actual call counts; final states with different call counts are different document sizes.
[Full throughput results](benchmark/.results/map-throughput.md).
