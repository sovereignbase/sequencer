2026-12-19T10:18:47.634Z · local run

3 runs; median results.

#### Lifecycle checkpoints

| Indices / keys | Edits | Create ops/s | Sequence ops/s | Footage ops/s | Estimated KiB | Snapshot KiB | gzip KiB | Mean update KiB |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 8 | 0 | 8,795 | 109,890 | 57,471 | 3.30 | 0.08 | 0.09 | 0.00 |
| 8 | 100 | 10,650 | 26,178 | 204,082 | 3.23 | 0.08 | 0.10 | 0.05 |
| 8 | 1000 | 8,177 | 12,376 | 169,492 | 3.23 | 0.09 | 0.12 | 0.05 |
| 8 | 10000 | 7,082 | 1,079 | 163,934 | 3.23 | 0.09 | 0.12 | 0.05 |
| 1000 | 0 | 2,968 | 11,481 | 26,247 | 106.70 | 8.93 | 4.39 | 0.00 |
| 1000 | 100 | 3,073 | 7,819 | 14,306 | 106.68 | 8.97 | 4.46 | 0.05 |
| 1000 | 1000 | 2,599 | 5,149 | 23,148 | 106.97 | 9.32 | 4.81 | 0.05 |
| 1000 | 10000 | 2,840 | 1,114 | 17,007 | 107.66 | 10.26 | 6.17 | 0.05 |
| 6000 | 0 | 547 | 1,686 | 3,960 | 606.19 | 57.76 | 27.89 | 0.00 |
| 6000 | 100 | 548 | 1,271 | 4,188 | 606.16 | 57.79 | 28.02 | 0.05 |
| 6000 | 1000 | 571 | 1,209 | 4,155 | 606.46 | 58.10 | 28.66 | 0.05 |
| 6000 | 10000 | 573 | 630 | 2,656 | 609.16 | 60.85 | 30.82 | 0.05 |

#### Average throughput from 0 to checkpoint

| Indices / keys | Edits | Operation | ops/s |
| ---: | ---: | --- | ---: |
| 8 | 100 | remove.random | 229,730 |
| 8 | 100 | frame.random | 2,061,856 |
| 8 | 100 | insert.random | 341,365 |
| 8 | 100 | replace.random | 289,608 |
| 8 | 100 | apply.remove | 196,987 |
| 8 | 100 | apply.insert | 212,766 |
| 8 | 100 | apply.replace | 129,660 |
| 8 | 1000 | remove.random | 369,551 |
| 8 | 1000 | frame.random | 2,483,238 |
| 8 | 1000 | insert.random | 429,527 |
| 8 | 1000 | replace.random | 352,618 |
| 8 | 1000 | apply.remove | 301,607 |
| 8 | 1000 | apply.insert | 273,882 |
| 8 | 1000 | apply.replace | 162,745 |
| 8 | 10000 | remove.random | 371,907 |
| 8 | 10000 | frame.random | 2,616,637 |
| 8 | 10000 | insert.random | 412,002 |
| 8 | 10000 | replace.random | 341,214 |
| 8 | 10000 | apply.remove | 270,038 |
| 8 | 10000 | apply.insert | 250,526 |
| 8 | 10000 | apply.replace | 147,280 |
| 1000 | 100 | remove.random | 188,470 |
| 1000 | 100 | frame.random | 1,792,115 |
| 1000 | 100 | insert.random | 243,205 |
| 1000 | 100 | replace.random | 244,604 |
| 1000 | 100 | apply.remove | 188,470 |
| 1000 | 100 | apply.insert | 219,178 |
| 1000 | 100 | apply.replace | 122,511 |
| 1000 | 1000 | remove.random | 362,807 |
| 1000 | 1000 | frame.random | 2,552,974 |
| 1000 | 1000 | insert.random | 466,350 |
| 1000 | 1000 | replace.random | 373,351 |
| 1000 | 1000 | apply.remove | 270,665 |
| 1000 | 1000 | apply.insert | 288,445 |
| 1000 | 1000 | apply.replace | 168,768 |
| 1000 | 10000 | remove.random | 391,526 |
| 1000 | 10000 | frame.random | 2,833,905 |
| 1000 | 10000 | insert.random | 484,889 |
| 1000 | 10000 | replace.random | 400,692 |
| 1000 | 10000 | apply.remove | 377,628 |
| 1000 | 10000 | apply.insert | 340,028 |
| 1000 | 10000 | apply.replace | 208,654 |
| 6000 | 100 | remove.random | 178,197 |
| 6000 | 100 | frame.random | 1,845,018 |
| 6000 | 100 | insert.random | 91,104 |
| 6000 | 100 | replace.random | 273,312 |
| 6000 | 100 | apply.remove | 221,932 |
| 6000 | 100 | apply.insert | 209,424 |
| 6000 | 100 | apply.replace | 132,670 |
| 6000 | 1000 | remove.random | 292,777 |
| 6000 | 1000 | frame.random | 2,398,657 |
| 6000 | 1000 | insert.random | 318,277 |
| 6000 | 1000 | replace.random | 327,772 |
| 6000 | 1000 | apply.remove | 336,761 |
| 6000 | 1000 | apply.insert | 336,237 |
| 6000 | 1000 | apply.replace | 175,754 |
| 6000 | 10000 | remove.random | 268,516 |
| 6000 | 10000 | frame.random | 2,719,608 |
| 6000 | 10000 | insert.random | 450,870 |
| 6000 | 10000 | replace.random | 369,091 |
| 6000 | 10000 | apply.remove | 381,412 |
| 6000 | 10000 | apply.insert | 361,883 |
| 6000 | 10000 | apply.replace | 214,257 |

#### Independent throughput

| Indices / keys | Operation | ops/s |
| ---: | --- | ---: |
| 8 | project.empty | 122,854 |
| 8 | project.sequence | 103,025 |
| 8 | group | 242,585 |
| 8 | apply.remove | 166,264 |
| 8 | apply.replace | 233,143 |
| 8 | apply.duplicate | 357,286 |
| 8 | merge.duplicate | 376,101 |
| 8 | sequence | 668,151 |
| 8 | footage | 1,094,222 |
| 8 | length | 5,142,548 |
| 8 | frame.head | 7,981,838 |
| 8 | frame.middle | 8,411,089 |
| 8 | frame.random | 7,901,235 |
| 8 | frame.sameIndex | 8,373,098 |
| 8 | frame.tail | 6,041,354 |
| 8 | replace.head | 599,488 |
| 8 | replace.middle | 244,494 |
| 8 | replace.random | 536,551 |
| 8 | replace.sameIndex | 610,851 |
| 8 | replace.tail | 320,213 |
| 8 | insert.random | 261,693 |
| 8 | remove.index | 321,988 |
| 8 | remove.all | 59,651 |
| 8 | attachments | 1,515,101 |
| 1000 | project.empty | 133,671 |
| 1000 | project.sequence | 4,809 |
| 1000 | group | 279,982 |
| 1000 | apply.remove | 382,647 |
| 1000 | apply.replace | 281,079 |
| 1000 | apply.duplicate | 480,478 |
| 1000 | merge.duplicate | 5,376 |
| 1000 | sequence | 10,804 |
| 1000 | footage | 28,357 |
| 1000 | length | 10,159,637 |
| 1000 | frame.head | 8,033,026 |
| 1000 | frame.middle | 7,626,963 |
| 1000 | frame.random | 6,214,064 |
| 1000 | frame.sameIndex | 7,909,474 |
| 1000 | frame.tail | 8,095,182 |
| 1000 | replace.head | 614,618 |
| 1000 | replace.middle | 649,200 |
| 1000 | replace.random | 373,934 |
| 1000 | replace.sameIndex | 580,301 |
| 1000 | replace.tail | 564,071 |
| 1000 | insert.random | 519,151 |
| 1000 | remove.index | 650,364 |
| 1000 | remove.all | 1,144 |
| 1000 | attachments | 40,183 |
| 6000 | project.empty | 70,926 |
| 6000 | project.sequence | 706 |
| 6000 | group | 275,667 |
| 6000 | apply.remove | 477,266 |
| 6000 | apply.replace | 297,029 |
| 6000 | apply.duplicate | 443,689 |
| 6000 | merge.duplicate | 992 |
| 6000 | sequence | 1,482 |
| 6000 | footage | 4,049 |
| 6000 | length | 15,143,993 |
| 6000 | frame.head | 8,452,747 |
| 6000 | frame.middle | 9,105,741 |
| 6000 | frame.random | 4,859,503 |
| 6000 | frame.sameIndex | 8,025,000 |
| 6000 | frame.tail | 8,173,691 |
| 6000 | replace.head | 625,544 |
| 6000 | replace.middle | 440,859 |
| 6000 | replace.random | 453,742 |
| 6000 | replace.sameIndex | 384,832 |
| 6000 | replace.tail | 493,435 |
| 6000 | insert.random | 507,339 |
| 6000 | remove.index | 670,773 |
| 6000 | remove.all | 180 |
| 6000 | attachments | 7,708 |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. Lifecycle checkpoints compact, destroy and recreate both peers. Memory estimates cover one instance's native allocation and JS containers; application payload contents and the separate peer runtime are excluded. Peer authoring, synchronization, encoding and explicit JS process garbage collection are outside API timings.
