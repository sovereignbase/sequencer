2026-12-19T20:03:15.986Z · local run

3 runs; median results.

#### Lifecycle checkpoints

| Indices / keys | Edits | Create ops/s | Sequence ops/s | Footage ops/s | Estimated KiB | Snapshot KiB | gzip KiB | Mean update KiB |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 8 | 0 | 9,017 | 116,279 | 212,766 | 3.30 | 0.08 | 0.09 | 0.00 |
| 8 | 100 | 7,657 | 42,373 | 192,308 | 3.23 | 0.08 | 0.10 | 0.05 |
| 8 | 1000 | 9,416 | 13,055 | 140,845 | 3.23 | 0.09 | 0.12 | 0.05 |
| 8 | 10000 | 8,681 | 1,295 | 135,135 | 3.23 | 0.09 | 0.12 | 0.05 |
| 1000 | 0 | 2,362 | 9,074 | 21,645 | 106.70 | 8.93 | 4.39 | 0.00 |
| 1000 | 100 | 2,629 | 7,519 | 24,570 | 106.68 | 8.97 | 4.47 | 0.05 |
| 1000 | 1000 | 2,701 | 4,651 | 20,964 | 106.97 | 9.32 | 4.81 | 0.05 |
| 1000 | 10000 | 2,660 | 1,030 | 8,190 | 107.66 | 10.26 | 6.17 | 0.05 |
| 6000 | 0 | 512 | 759 | 2,019 | 606.19 | 57.76 | 27.88 | 0.00 |
| 6000 | 100 | 533 | 1,204 | 4,151 | 606.16 | 57.79 | 28.02 | 0.05 |
| 6000 | 1000 | 512 | 1,061 | 3,463 | 606.46 | 58.10 | 28.66 | 0.05 |
| 6000 | 10000 | 424 | 642 | 2,678 | 609.16 | 60.85 | 30.82 | 0.05 |

#### Average throughput from 0 to checkpoint

| Indices / keys | Edits | Operation | ops/s |
| ---: | ---: | --- | ---: |
| 8 | 100 | remove.random | 164,251 |
| 8 | 100 | frame.random | 1,845,018 |
| 8 | 100 | insert.random | 309,654 |
| 8 | 100 | replace.random | 275,974 |
| 8 | 100 | apply.remove | 193,182 |
| 8 | 100 | apply.insert | 229,226 |
| 8 | 100 | apply.replace | 128,928 |
| 8 | 1000 | remove.random | 306,816 |
| 8 | 1000 | frame.random | 1,849,454 |
| 8 | 1000 | insert.random | 357,143 |
| 8 | 1000 | replace.random | 242,556 |
| 8 | 1000 | apply.remove | 246,458 |
| 8 | 1000 | apply.insert | 226,745 |
| 8 | 1000 | apply.replace | 134,098 |
| 8 | 10000 | remove.random | 394,370 |
| 8 | 10000 | frame.random | 2,737,101 |
| 8 | 10000 | insert.random | 436,273 |
| 8 | 10000 | replace.random | 357,987 |
| 8 | 10000 | apply.remove | 324,294 |
| 8 | 10000 | apply.insert | 325,206 |
| 8 | 10000 | apply.replace | 188,253 |
| 1000 | 100 | remove.random | 186,608 |
| 1000 | 100 | frame.random | 1,851,852 |
| 1000 | 100 | insert.random | 221,066 |
| 1000 | 100 | replace.random | 242,165 |
| 1000 | 100 | apply.remove | 189,732 |
| 1000 | 100 | apply.insert | 224,404 |
| 1000 | 100 | apply.replace | 108,844 |
| 1000 | 1000 | remove.random | 321,154 |
| 1000 | 1000 | frame.random | 2,312,673 |
| 1000 | 1000 | insert.random | 410,319 |
| 1000 | 1000 | replace.random | 347,699 |
| 1000 | 1000 | apply.remove | 310,236 |
| 1000 | 1000 | apply.insert | 238,403 |
| 1000 | 1000 | apply.replace | 151,764 |
| 1000 | 10000 | remove.random | 373,390 |
| 1000 | 10000 | frame.random | 2,908,160 |
| 1000 | 10000 | insert.random | 461,134 |
| 1000 | 10000 | replace.random | 385,505 |
| 1000 | 10000 | apply.remove | 373,516 |
| 1000 | 10000 | apply.insert | 356,204 |
| 1000 | 10000 | apply.replace | 186,431 |
| 6000 | 100 | remove.random | 151,786 |
| 6000 | 100 | frame.random | 1,838,235 |
| 6000 | 100 | insert.random | 121,083 |
| 6000 | 100 | replace.random | 263,566 |
| 6000 | 100 | apply.remove | 198,830 |
| 6000 | 100 | apply.insert | 195,360 |
| 6000 | 100 | apply.replace | 125,196 |
| 6000 | 1000 | remove.random | 286,155 |
| 6000 | 1000 | frame.random | 2,315,351 |
| 6000 | 1000 | insert.random | 317,129 |
| 6000 | 1000 | replace.random | 342,634 |
| 6000 | 1000 | apply.remove | 270,752 |
| 6000 | 1000 | apply.insert | 266,239 |
| 6000 | 1000 | apply.replace | 149,711 |
| 6000 | 10000 | remove.random | 327,589 |
| 6000 | 10000 | frame.random | 2,766,634 |
| 6000 | 10000 | insert.random | 434,069 |
| 6000 | 10000 | replace.random | 384,757 |
| 6000 | 10000 | apply.remove | 339,525 |
| 6000 | 10000 | apply.insert | 339,584 |
| 6000 | 10000 | apply.replace | 194,893 |

#### Independent throughput

| Indices / keys | Operation | ops/s |
| ---: | --- | ---: |
| 8 | project.empty | 99,688 |
| 8 | project.sequence | 109,351 |
| 8 | group | 227,724 |
| 8 | apply.remove | 234,804 |
| 8 | apply.replace | 203,934 |
| 8 | apply.duplicate | 324,899 |
| 8 | merge.duplicate | 240,886 |
| 8 | sequence | 552,353 |
| 8 | footage | 994,706 |
| 8 | length | 3,102,413 |
| 8 | frame.head | 4,449,228 |
| 8 | frame.middle | 3,427,041 |
| 8 | frame.random | 5,407,669 |
| 8 | frame.sameIndex | 5,171,516 |
| 8 | frame.tail | 6,450,203 |
| 8 | replace.head | 467,559 |
| 8 | replace.middle | 440,196 |
| 8 | replace.random | 271,728 |
| 8 | replace.sameIndex | 400,305 |
| 8 | replace.tail | 431,901 |
| 8 | insert.random | 403,382 |
| 8 | remove.index | 138,308 |
| 8 | remove.all | 50,778 |
| 8 | attachments | 1,477,940 |
| 1000 | project.empty | 145,178 |
| 1000 | project.sequence | 4,498 |
| 1000 | group | 231,140 |
| 1000 | apply.remove | 370,484 |
| 1000 | apply.replace | 266,029 |
| 1000 | apply.duplicate | 422,475 |
| 1000 | merge.duplicate | 5,195 |
| 1000 | sequence | 10,820 |
| 1000 | footage | 28,282 |
| 1000 | length | 11,231,589 |
| 1000 | frame.head | 6,958,623 |
| 1000 | frame.middle | 7,244,785 |
| 1000 | frame.random | 5,946,286 |
| 1000 | frame.sameIndex | 6,950,966 |
| 1000 | frame.tail | 7,194,099 |
| 1000 | replace.head | 477,754 |
| 1000 | replace.middle | 529,401 |
| 1000 | replace.random | 590,261 |
| 1000 | replace.sameIndex | 606,873 |
| 1000 | replace.tail | 204,331 |
| 1000 | insert.random | 495,302 |
| 1000 | remove.index | 520,152 |
| 1000 | remove.all | 960 |
| 1000 | attachments | 41,745 |
| 6000 | project.empty | 65,856 |
| 6000 | project.sequence | 642 |
| 6000 | group | 237,496 |
| 6000 | apply.remove | 462,065 |
| 6000 | apply.replace | 215,129 |
| 6000 | apply.duplicate | 255,795 |
| 6000 | merge.duplicate | 859 |
| 6000 | sequence | 1,699 |
| 6000 | footage | 4,452 |
| 6000 | length | 16,177,414 |
| 6000 | frame.head | 8,102,388 |
| 6000 | frame.middle | 8,332,219 |
| 6000 | frame.random | 3,616,316 |
| 6000 | frame.sameIndex | 7,571,533 |
| 6000 | frame.tail | 7,579,128 |
| 6000 | replace.head | 600,675 |
| 6000 | replace.middle | 588,937 |
| 6000 | replace.random | 515,577 |
| 6000 | replace.sameIndex | 518,507 |
| 6000 | replace.tail | 584,558 |
| 6000 | insert.random | 417,616 |
| 6000 | remove.index | 534,416 |
| 6000 | remove.all | 182 |
| 6000 | attachments | 8,171 |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. Lifecycle checkpoints compact, destroy and recreate both peers. Memory estimates cover one instance's native allocation and JS containers; application payload contents and the separate peer runtime are excluded. Peer authoring, synchronization, encoding and explicit JS process garbage collection are outside API timings.
