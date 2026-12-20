2026-12-20T14:32:44.161Z · local run

Application validation: **disabled**. Attachments: **disabled**. batchFor: **disabled**.
3 runs; actual call-weighted throughput, in ops/s. Each case starts from its own warmed fixture.

| Method / case | 2 capacity<br>2 Frames | 4 capacity<br>4 Frames | 8 capacity<br>8 Frames | 100 capacity<br>100 Frames |
| --- | ---: | ---: | ---: | ---: |
| apply.duplicate | 352,833 | 399,169 | 517,975 | 430,650 |
| apply.remove | 70,503 | 225,133 | 228,126 | 396,479 |
| apply.replace | 191,390 | 258,217 | 236,763 | 234,923 |
| create.empty | 129,913 | 160,867 | 177,404 | 151,409 |
| create.sequence | 94,836 | 143,662 | 159,396 | 39,470 |
| footage | 1,473,809 | 1,757,708 | 2,055,780 | 488,202 |
| frame.head | 5,223,674 | 6,518,755 | 5,367,854 | 5,320,569 |
| frame.middle | 3,433,670 | 5,625,242 | 5,787,309 | 5,815,084 |
| frame.random | 4,623,532 | 6,191,171 | 6,330,207 | 5,982,353 |
| frame.sameIndex | 5,144,519 | 6,407,192 | 6,237,742 | 5,775,484 |
| frame.tail | 4,754,244 | 6,657,401 | 5,981,701 | 6,299,580 |
| group | 130,785 | 233,673 | 220,996 | 206,375 |
| insert.random | 590,903 | 583,720 | 596,434 | 557,475 |
| length | 3,984,384 | 6,580,195 | 9,498,946 | 8,495,715 |
| merge.duplicate | 570,256 | 662,701 | 491,805 | 68,212 |
| remove.all | 78,857 | 107,099 | 56,895 | 21,969 |
| remove.index | 105,757 | 150,974 | 307,078 | 384,950 |
| replace.head | 351,923 | 396,828 | 535,291 | 502,777 |
| replace.middle | 249,773 | 493,089 | 520,632 | 448,743 |
| replace.random | 421,114 | 394,352 | 432,930 | 508,080 |
| replace.sameIndex | 423,135 | 503,210 | 357,819 | 391,013 |
| replace.tail | 344,443 | 265,991 | 487,013 | 522,211 |
| sequence | 535,208 | 913,814 | 748,698 | 111,499 |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. Preparation, serialization, verification, destruction and explicit JS process garbage collection are outside API timings. Time-limited bursts retain their actual call counts; final states with different call counts are different document sizes.
[Full throughput results](benchmark/.results/tuple-throughput.md).
