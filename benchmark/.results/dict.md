2026-12-18T17:58:08.620Z · local run

3 runs; median results.

#### Lifecycle checkpoints

| Indices / keys | Edits | Create ops/s | Sequence ops/s | Footage ops/s | Estimated KiB | Snapshot KiB | gzip KiB | Mean update KiB |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 8 | 0 | 10,695 | 156,250 | 270,270 | 3.30 | 0.08 | 0.09 | 0.00 |
| 8 | 100 | 8,354 | 18,215 | 204,082 | 3.23 | 0.08 | 0.10 | 0.05 |
| 8 | 1000 | 10,246 | 12,771 | 172,414 | 3.23 | 0.09 | 0.12 | 0.05 |
| 8 | 10000 | 6,640 | 785 | 142,857 | 3.23 | 0.09 | 0.12 | 0.05 |
| 1000 | 0 | 2,834 | 5,097 | 10,977 | 106.70 | 8.93 | 4.39 | 0.00 |
| 1000 | 100 | 2,932 | 4,342 | 13,812 | 106.68 | 8.97 | 4.47 | 0.05 |
| 1000 | 1000 | 2,765 | 4,596 | 21,142 | 106.97 | 9.32 | 4.81 | 0.05 |
| 1000 | 10000 | 2,275 | 1,007 | 15,625 | 107.66 | 10.26 | 6.17 | 0.05 |
| 6000 | 0 | 593 | 749 | 1,917 | 606.19 | 57.76 | 27.88 | 0.00 |
| 6000 | 100 | 603 | 1,314 | 4,297 | 606.16 | 57.79 | 28.02 | 0.05 |
| 6000 | 1000 | 592 | 1,127 | 4,029 | 606.46 | 58.10 | 28.66 | 0.05 |
| 6000 | 10000 | 592 | 641 | 2,382 | 609.16 | 60.85 | 30.82 | 0.05 |

#### Average throughput from 0 to checkpoint

| Indices / keys | Edits | Operation | ops/s |
| ---: | ---: | --- | ---: |
| 8 | 100 | remove.random | 173,647 |
| 8 | 100 | frame.random | 1,672,241 |
| 8 | 100 | insert.random | 278,232 |
| 8 | 100 | replace.random | 243,553 |
| 8 | 100 | apply.remove | 49,390 |
| 8 | 100 | apply.insert | 194,411 |
| 8 | 100 | apply.replace | 123,077 |
| 8 | 1000 | remove.random | 312,033 |
| 8 | 1000 | frame.random | 1,917,178 |
| 8 | 1000 | insert.random | 360,069 |
| 8 | 1000 | replace.random | 326,427 |
| 8 | 1000 | apply.remove | 82,020 |
| 8 | 1000 | apply.insert | 233,179 |
| 8 | 1000 | apply.replace | 143,326 |
| 8 | 10000 | remove.random | 425,863 |
| 8 | 10000 | frame.random | 2,951,942 |
| 8 | 10000 | insert.random | 451,199 |
| 8 | 10000 | replace.random | 368,414 |
| 8 | 10000 | apply.remove | 211,251 |
| 8 | 10000 | apply.insert | 355,687 |
| 8 | 10000 | apply.replace | 204,852 |
| 1000 | 100 | remove.random | 257,576 |
| 1000 | 100 | frame.random | 2,083,333 |
| 1000 | 100 | insert.random | 275,527 |
| 1000 | 100 | replace.random | 291,096 |
| 1000 | 100 | apply.remove | 231,608 |
| 1000 | 100 | apply.insert | 225,989 |
| 1000 | 100 | apply.replace | 146,520 |
| 1000 | 1000 | remove.random | 321,030 |
| 1000 | 1000 | frame.random | 2,026,753 |
| 1000 | 1000 | insert.random | 370,864 |
| 1000 | 1000 | replace.random | 282,285 |
| 1000 | 1000 | apply.remove | 272,209 |
| 1000 | 1000 | apply.insert | 238,369 |
| 1000 | 1000 | apply.replace | 143,054 |
| 1000 | 10000 | remove.random | 379,830 |
| 1000 | 10000 | frame.random | 2,790,412 |
| 1000 | 10000 | insert.random | 455,888 |
| 1000 | 10000 | replace.random | 373,893 |
| 1000 | 10000 | apply.remove | 376,256 |
| 1000 | 10000 | apply.insert | 360,053 |
| 1000 | 10000 | apply.replace | 206,421 |
| 6000 | 100 | remove.random | 200,946 |
| 6000 | 100 | frame.random | 2,074,689 |
| 6000 | 100 | insert.random | 123,816 |
| 6000 | 100 | replace.random | 271,132 |
| 6000 | 100 | apply.remove | 218,790 |
| 6000 | 100 | apply.insert | 205,128 |
| 6000 | 100 | apply.replace | 133,556 |
| 6000 | 1000 | remove.random | 300,198 |
| 6000 | 1000 | frame.random | 2,356,823 |
| 6000 | 1000 | insert.random | 352,469 |
| 6000 | 1000 | replace.random | 352,991 |
| 6000 | 1000 | apply.remove | 327,194 |
| 6000 | 1000 | apply.insert | 302,258 |
| 6000 | 1000 | apply.replace | 174,903 |
| 6000 | 10000 | remove.random | 341,395 |
| 6000 | 10000 | frame.random | 2,962,436 |
| 6000 | 10000 | insert.random | 465,136 |
| 6000 | 10000 | replace.random | 387,620 |
| 6000 | 10000 | apply.remove | 373,633 |
| 6000 | 10000 | apply.insert | 322,275 |
| 6000 | 10000 | apply.replace | 206,725 |

#### Independent throughput

| Indices / keys | Operation | ops/s |
| ---: | --- | ---: |
| 8 | create.empty | 122,154 |
| 8 | create.sequence | 102,123 |
| 8 | group | 244,131 |
| 8 | apply.remove | 241,368 |
| 8 | apply.replace | 298,900 |
| 8 | apply.duplicate | 375,845 |
| 8 | merge.duplicate | 325,863 |
| 8 | sequence | 641,790 |
| 8 | footage | 1,489,644 |
| 8 | length | 2,391,615 |
| 8 | frame.head | 6,053,142 |
| 8 | frame.middle | 8,969,403 |
| 8 | frame.random | 8,686,331 |
| 8 | frame.sameIndex | 9,102,398 |
| 8 | frame.tail | 6,800,863 |
| 8 | replace.head | 593,047 |
| 8 | replace.middle | 595,583 |
| 8 | replace.random | 598,253 |
| 8 | replace.sameIndex | 290,319 |
| 8 | replace.tail | 528,789 |
| 8 | insert.random | 511,594 |
| 8 | remove.index | 154,359 |
| 8 | remove.all | 52,967 |
| 8 | attachments | 1,506,256 |
| 1000 | create.empty | 145,772 |
| 1000 | create.sequence | 4,501 |
| 1000 | group | 229,955 |
| 1000 | apply.remove | 421,219 |
| 1000 | apply.replace | 210,485 |
| 1000 | apply.duplicate | 475,406 |
| 1000 | merge.duplicate | 5,080 |
| 1000 | sequence | 11,312 |
| 1000 | footage | 28,470 |
| 1000 | length | 10,493,354 |
| 1000 | frame.head | 8,058,471 |
| 1000 | frame.middle | 7,661,803 |
| 1000 | frame.random | 6,560,639 |
| 1000 | frame.sameIndex | 6,323,671 |
| 1000 | frame.tail | 7,139,966 |
| 1000 | replace.head | 542,251 |
| 1000 | replace.middle | 527,115 |
| 1000 | replace.random | 561,954 |
| 1000 | replace.sameIndex | 610,828 |
| 1000 | replace.tail | 593,718 |
| 1000 | insert.random | 465,259 |
| 1000 | remove.index | 591,448 |
| 1000 | remove.all | 967 |
| 1000 | attachments | 41,404 |
| 6000 | create.empty | 68,471 |
| 6000 | create.sequence | 706 |
| 6000 | group | 267,907 |
| 6000 | apply.remove | 470,825 |
| 6000 | apply.replace | 206,188 |
| 6000 | apply.duplicate | 465,462 |
| 6000 | merge.duplicate | 825 |
| 6000 | sequence | 1,917 |
| 6000 | footage | 4,627 |
| 6000 | length | 15,879,915 |
| 6000 | frame.head | 8,172,794 |
| 6000 | frame.middle | 8,634,726 |
| 6000 | frame.random | 4,023,259 |
| 6000 | frame.sameIndex | 8,144,032 |
| 6000 | frame.tail | 8,347,502 |
| 6000 | replace.head | 321,280 |
| 6000 | replace.middle | 530,591 |
| 6000 | replace.random | 489,882 |
| 6000 | replace.sameIndex | 561,284 |
| 6000 | replace.tail | 538,349 |
| 6000 | insert.random | 418,403 |
| 6000 | remove.index | 432,345 |
| 6000 | remove.all | 147 |
| 6000 | attachments | 7,195 |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. Lifecycle checkpoints compact, destroy and recreate both peers. Memory estimates cover one instance's native allocation and JS containers; application payload contents and the separate peer runtime are excluded. Peer authoring, synchronization, encoding and explicit JS process garbage collection are outside API timings.
