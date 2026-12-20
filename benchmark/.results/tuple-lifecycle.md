2026-12-20T14:32:20.002Z · local run

Application validation: **disabled**. Attachments: **disabled**. batchFor: **disabled**.
Acknowledged compaction and checkpoint recreation: **enabled**. 3 runs; arithmetic means.

The axis counts edits. Tuple capacity and Value capacity stay fixed; history grows between checkpoint recreations. Frames mean Projection.length, including empty fixed Tuple indices.

#### Capacity: 2

**Editing history**

#### Average throughput during editing to checkpoint (ops/s)

| Method / measurement | 0 edits<br>2 Frames<br>2 retained Insertions<br>0 edits since recreation | 1,000 edits<br>2 Frames<br>1 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>2 Frames<br>2 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>2 Frames<br>1 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>2 Frames<br>2 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>2 Frames<br>2 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>2 Frames<br>1 retained Insertions<br>5,000 edits since recreation |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| apply.insert | — | 199,516 | 246,191 | 248,930 | 259,799 | 266,803 | 267,940 |
| apply.remove | — | 142,312 | 165,030 | 176,346 | 182,597 | 191,953 | 193,788 |
| apply.replace | — | 98,320 | 126,250 | 125,504 | 123,238 | 128,802 | 130,029 |
| frame.random | — | 846,320 | 1,566,002 | 1,497,827 | 1,539,859 | 1,658,183 | 1,749,582 |
| insert.random | — | 173,273 | 264,041 | 258,063 | 262,479 | 265,916 | 269,532 |
| remove.random | — | 126,800 | 186,281 | 173,695 | 165,438 | 154,715 | 163,033 |
| replace.random | — | 124,108 | 169,419 | 165,852 | 168,637 | 172,493 | 167,987 |

#### API throughput at checkpoint (ops/s)

| Method / measurement | 0 edits<br>2 Frames<br>2 retained Insertions<br>0 edits since recreation | 1,000 edits<br>2 Frames<br>1 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>2 Frames<br>2 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>2 Frames<br>1 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>2 Frames<br>2 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>2 Frames<br>2 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>2 Frames<br>1 retained Insertions<br>5,000 edits since recreation |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| create | 32,410 | 36,749 | 28,862 | 31,197 | 37,683 | 37,918 | 36,803 |
| sequence | 78,128 | 10,380 | 2,445 | 2,237 | 2,172 | 2,469 | 2,403 |
| footage | 165,806 | 525,794 | 447,281 | 530,807 | 508,418 | 451,437 | 627,839 |

#### Codec throughput at checkpoint (ops/s)

| Method / measurement | 0 edits<br>2 Frames<br>2 retained Insertions<br>0 edits since recreation | 1,000 edits<br>2 Frames<br>1 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>2 Frames<br>2 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>2 Frames<br>1 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>2 Frames<br>2 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>2 Frames<br>2 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>2 Frames<br>1 retained Insertions<br>5,000 edits since recreation |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Sequence encode | 73,741 | 217,023 | 142,206 | 152,800 | 199,213 | 141,270 | 204,594 |
| Sequence decode | 157,220 | 381,563 | 303,030 | 235,922 | 329,900 | 375,397 | 399,791 |
| Sequence load | 22,126 | 10,413 | 8,623 | 8,768 | 11,394 | 9,354 | 9,360 |

#### Gossip and Sequence size (KiB)

| Method / measurement | 0 edits<br>2 Frames<br>2 retained Insertions<br>0 edits since recreation | 1,000 edits<br>2 Frames<br>1 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>2 Frames<br>2 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>2 Frames<br>1 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>2 Frames<br>2 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>2 Frames<br>2 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>2 Frames<br>1 retained Insertions<br>5,000 edits since recreation |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Sequence Cues | 0.02 | 0.02 | 0.02 | 0.02 | 0.02 | 0.02 | 0.02 |
| Sequence MessagePack | 0.04 | 0.04 | 0.06 | 0.04 | 0.05 | 0.06 | 0.04 |
| Sequence MessagePack + gzip | 0.06 | 0.07 | 0.08 | 0.07 | 0.07 | 0.08 | 0.07 |
| Mean Gossip Cues | — | 0.01 | 0.01 | 0.01 | 0.01 | 0.01 | 0.01 |
| Mean Gossip MessagePack | — | 0.04 | 0.04 | 0.04 | 0.04 | 0.04 | 0.04 |
| Mean Gossip MessagePack + gzip | — | 0.06 | 0.06 | 0.06 | 0.06 | 0.06 | 0.06 |

#### Estimated library memory (KiB)

| Method / measurement | 0 edits<br>2 Frames<br>2 retained Insertions<br>0 edits since recreation | 1,000 edits<br>2 Frames<br>1 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>2 Frames<br>2 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>2 Frames<br>1 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>2 Frames<br>2 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>2 Frames<br>2 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>2 Frames<br>1 retained Insertions<br>5,000 edits since recreation |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| One instance | 0.66 | 0.59 | 0.70 | 0.59 | 0.67 | 0.70 | 0.59 |

#### Capacity: 4

**Editing history**

#### Average throughput during editing to checkpoint (ops/s)

| Method / measurement | 0 edits<br>4 Frames<br>4 retained Insertions<br>0 edits since recreation | 1,000 edits<br>4 Frames<br>3 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>4 Frames<br>4 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>4 Frames<br>3 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>4 Frames<br>4 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>4 Frames<br>4 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>4 Frames<br>3 retained Insertions<br>5,000 edits since recreation |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| apply.insert | — | 223,184 | 177,900 | 213,702 | 237,051 | 253,557 | 270,078 |
| apply.remove | — | 155,691 | 121,136 | 144,393 | 157,799 | 166,219 | 168,697 |
| apply.replace | — | 119,553 | 97,840 | 115,376 | 128,868 | 136,669 | 142,753 |
| frame.random | — | 924,774 | 966,554 | 984,406 | 1,114,227 | 1,256,779 | 1,386,992 |
| insert.random | — | 228,861 | 208,105 | 221,761 | 244,145 | 263,357 | 285,718 |
| remove.random | — | 154,325 | 136,213 | 149,585 | 169,101 | 181,452 | 195,471 |
| replace.random | — | 147,830 | 125,877 | 134,643 | 145,708 | 157,478 | 169,278 |

#### API throughput at checkpoint (ops/s)

| Method / measurement | 0 edits<br>4 Frames<br>4 retained Insertions<br>0 edits since recreation | 1,000 edits<br>4 Frames<br>3 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>4 Frames<br>4 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>4 Frames<br>3 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>4 Frames<br>4 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>4 Frames<br>4 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>4 Frames<br>3 retained Insertions<br>5,000 edits since recreation |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| create | 35,930 | 35,258 | 36,334 | 38,000 | 32,197 | 32,910 | 39,553 |
| sequence | 92,098 | 10,229 | 3,329 | 2,620 | 2,334 | 2,382 | 2,594 |
| footage | 242,939 | 434,641 | 520,299 | 530,994 | 465,920 | 585,689 | 499,513 |

#### Codec throughput at checkpoint (ops/s)

| Method / measurement | 0 edits<br>4 Frames<br>4 retained Insertions<br>0 edits since recreation | 1,000 edits<br>4 Frames<br>3 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>4 Frames<br>4 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>4 Frames<br>3 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>4 Frames<br>4 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>4 Frames<br>4 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>4 Frames<br>3 retained Insertions<br>5,000 edits since recreation |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Sequence encode | 104,896 | 227,961 | 219,068 | 216,954 | 157,408 | 200,053 | 177,392 |
| Sequence decode | 189,672 | 347,749 | 363,622 | 401,338 | 281,025 | 392,720 | 361,919 |
| Sequence load | 23,428 | 10,835 | 10,852 | 11,498 | 8,911 | 6,590 | 9,646 |

#### Gossip and Sequence size (KiB)

| Method / measurement | 0 edits<br>4 Frames<br>4 retained Insertions<br>0 edits since recreation | 1,000 edits<br>4 Frames<br>3 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>4 Frames<br>4 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>4 Frames<br>3 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>4 Frames<br>4 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>4 Frames<br>4 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>4 Frames<br>3 retained Insertions<br>5,000 edits since recreation |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Sequence Cues | 0.02 | 0.02 | 0.03 | 0.02 | 0.03 | 0.03 | 0.02 |
| Sequence MessagePack | 0.05 | 0.06 | 0.07 | 0.06 | 0.06 | 0.07 | 0.06 |
| Sequence MessagePack + gzip | 0.07 | 0.08 | 0.09 | 0.08 | 0.09 | 0.09 | 0.08 |
| Mean Gossip Cues | — | 0.01 | 0.01 | 0.01 | 0.01 | 0.01 | 0.01 |
| Mean Gossip MessagePack | — | 0.04 | 0.04 | 0.04 | 0.04 | 0.04 | 0.04 |
| Mean Gossip MessagePack + gzip | — | 0.06 | 0.06 | 0.06 | 0.06 | 0.06 | 0.06 |

#### Estimated library memory (KiB)

| Method / measurement | 0 edits<br>4 Frames<br>4 retained Insertions<br>0 edits since recreation | 1,000 edits<br>4 Frames<br>3 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>4 Frames<br>4 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>4 Frames<br>3 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>4 Frames<br>4 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>4 Frames<br>4 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>4 Frames<br>3 retained Insertions<br>5,000 edits since recreation |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| One instance | 0.84 | 0.74 | 0.88 | 0.74 | 0.85 | 0.88 | 0.74 |

#### Capacity: 8

**Editing history**

#### Average throughput during editing to checkpoint (ops/s)

| Method / measurement | 0 edits<br>8 Frames<br>8 retained Insertions<br>0 edits since recreation | 1,000 edits<br>8 Frames<br>7 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>8 Frames<br>8 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>8 Frames<br>7 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>8 Frames<br>8 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>8 Frames<br>8 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>8 Frames<br>7 retained Insertions<br>5,000 edits since recreation |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| apply.insert | — | 215,549 | 213,184 | 235,187 | 257,072 | 269,732 | 280,037 |
| apply.remove | — | 160,267 | 156,172 | 164,787 | 180,725 | 172,260 | 182,158 |
| apply.replace | — | 122,798 | 112,321 | 126,271 | 134,620 | 142,510 | 148,409 |
| frame.random | — | 927,960 | 1,212,520 | 1,115,350 | 1,212,126 | 1,349,891 | 1,461,978 |
| insert.random | — | 224,745 | 205,631 | 198,518 | 205,088 | 213,847 | 226,644 |
| remove.random | — | 137,963 | 166,746 | 168,462 | 170,602 | 178,332 | 189,357 |
| replace.random | — | 113,144 | 141,745 | 135,577 | 148,558 | 156,075 | 161,353 |

#### API throughput at checkpoint (ops/s)

| Method / measurement | 0 edits<br>8 Frames<br>8 retained Insertions<br>0 edits since recreation | 1,000 edits<br>8 Frames<br>7 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>8 Frames<br>8 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>8 Frames<br>7 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>8 Frames<br>8 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>8 Frames<br>8 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>8 Frames<br>7 retained Insertions<br>5,000 edits since recreation |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| create | 30,005 | 39,791 | 29,142 | 36,040 | 25,908 | 36,582 | 39,177 |
| sequence | 86,281 | 10,711 | 3,037 | 2,486 | 1,876 | 2,321 | 2,583 |
| footage | 209,275 | 582,071 | 538,446 | 525,866 | 389,831 | 495,430 | 556,391 |

#### Codec throughput at checkpoint (ops/s)

| Method / measurement | 0 edits<br>8 Frames<br>8 retained Insertions<br>0 edits since recreation | 1,000 edits<br>8 Frames<br>7 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>8 Frames<br>8 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>8 Frames<br>7 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>8 Frames<br>8 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>8 Frames<br>8 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>8 Frames<br>7 retained Insertions<br>5,000 edits since recreation |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Sequence encode | 83,107 | 227,503 | 141,967 | 209,091 | 90,696 | 182,089 | 207,977 |
| Sequence decode | 116,142 | 376,481 | 258,644 | 355,829 | 263,116 | 337,925 | 388,889 |
| Sequence load | 24,641 | 10,964 | 8,746 | 9,882 | 8,332 | 9,742 | 9,189 |

#### Gossip and Sequence size (KiB)

| Method / measurement | 0 edits<br>8 Frames<br>8 retained Insertions<br>0 edits since recreation | 1,000 edits<br>8 Frames<br>7 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>8 Frames<br>8 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>8 Frames<br>7 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>8 Frames<br>8 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>8 Frames<br>8 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>8 Frames<br>7 retained Insertions<br>5,000 edits since recreation |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Sequence Cues | 0.03 | 0.04 | 0.05 | 0.04 | 0.04 | 0.05 | 0.04 |
| Sequence MessagePack | 0.07 | 0.08 | 0.10 | 0.08 | 0.09 | 0.10 | 0.08 |
| Sequence MessagePack + gzip | 0.09 | 0.11 | 0.12 | 0.11 | 0.11 | 0.12 | 0.11 |
| Mean Gossip Cues | — | 0.01 | 0.01 | 0.01 | 0.01 | 0.01 | 0.01 |
| Mean Gossip MessagePack | — | 0.04 | 0.04 | 0.04 | 0.04 | 0.04 | 0.04 |
| Mean Gossip MessagePack + gzip | — | 0.06 | 0.06 | 0.06 | 0.06 | 0.06 | 0.06 |

#### Estimated library memory (KiB)

| Method / measurement | 0 edits<br>8 Frames<br>8 retained Insertions<br>0 edits since recreation | 1,000 edits<br>8 Frames<br>7 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>8 Frames<br>8 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>8 Frames<br>7 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>8 Frames<br>8 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>8 Frames<br>8 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>8 Frames<br>7 retained Insertions<br>5,000 edits since recreation |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| One instance | 1.20 | 1.15 | 1.23 | 1.15 | 1.21 | 1.23 | 1.15 |

#### Capacity: 100

**Editing history**

#### Average throughput during editing to checkpoint (ops/s)

| Method / measurement | 0 edits<br>100 Frames<br>100 retained Insertions<br>0 edits since recreation | 1,000 edits<br>100 Frames<br>99 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>100 Frames<br>100 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>100 Frames<br>99 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>100 Frames<br>100 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>100 Frames<br>100 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>100 Frames<br>99 retained Insertions<br>5,000 edits since recreation |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| apply.insert | — | 238,237 | 184,605 | 189,536 | 217,456 | 239,611 | 256,644 |
| apply.remove | — | 165,253 | 142,563 | 163,012 | 179,498 | 189,750 | 199,972 |
| apply.replace | — | 122,680 | 101,174 | 106,291 | 120,732 | 132,438 | 139,376 |
| frame.random | — | 1,000,392 | 1,016,975 | 976,408 | 1,112,837 | 1,280,008 | 1,413,886 |
| insert.random | — | 239,682 | 206,319 | 212,069 | 242,554 | 251,582 | 275,508 |
| remove.random | — | 160,544 | 155,133 | 165,623 | 185,216 | 199,765 | 212,461 |
| replace.random | — | 163,659 | 134,309 | 143,202 | 157,473 | 172,003 | 184,810 |

#### API throughput at checkpoint (ops/s)

| Method / measurement | 0 edits<br>100 Frames<br>100 retained Insertions<br>0 edits since recreation | 1,000 edits<br>100 Frames<br>99 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>100 Frames<br>100 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>100 Frames<br>99 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>100 Frames<br>100 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>100 Frames<br>100 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>100 Frames<br>99 retained Insertions<br>5,000 edits since recreation |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| create | 24,824 | 25,384 | 22,655 | 22,560 | 24,633 | 25,479 | 22,546 |
| sequence | 34,620 | 8,042 | 2,865 | 2,253 | 2,360 | 2,456 | 2,348 |
| footage | 127,756 | 176,953 | 151,924 | 158,800 | 162,153 | 175,214 | 132,160 |

#### Codec throughput at checkpoint (ops/s)

| Method / measurement | 0 edits<br>100 Frames<br>100 retained Insertions<br>0 edits since recreation | 1,000 edits<br>100 Frames<br>99 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>100 Frames<br>100 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>100 Frames<br>99 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>100 Frames<br>100 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>100 Frames<br>100 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>100 Frames<br>99 retained Insertions<br>5,000 edits since recreation |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Sequence encode | 50,446 | 84,995 | 111,122 | 113,095 | 126,313 | 131,826 | 99,640 |
| Sequence decode | 23,270 | 108,226 | 122,502 | 80,577 | 118,991 | 141,409 | 110,215 |
| Sequence load | 12,377 | 11,975 | 7,559 | 8,022 | 8,855 | 7,904 | 7,442 |

#### Gossip and Sequence size (KiB)

| Method / measurement | 0 edits<br>100 Frames<br>100 retained Insertions<br>0 edits since recreation | 1,000 edits<br>100 Frames<br>99 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>100 Frames<br>100 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>100 Frames<br>99 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>100 Frames<br>100 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>100 Frames<br>100 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>100 Frames<br>99 retained Insertions<br>5,000 edits since recreation |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Sequence Cues | 0.30 | 0.38 | 0.41 | 0.40 | 0.40 | 0.41 | 0.40 |
| Sequence MessagePack | 0.43 | 0.63 | 0.73 | 0.72 | 0.72 | 0.73 | 0.72 |
| Sequence MessagePack + gzip | 0.34 | 0.52 | 0.60 | 0.57 | 0.57 | 0.58 | 0.57 |
| Mean Gossip Cues | — | 0.01 | 0.01 | 0.01 | 0.01 | 0.01 | 0.01 |
| Mean Gossip MessagePack | — | 0.04 | 0.04 | 0.04 | 0.04 | 0.04 | 0.04 |
| Mean Gossip MessagePack + gzip | — | 0.06 | 0.06 | 0.06 | 0.06 | 0.06 | 0.06 |

#### Estimated library memory (KiB)

| Method / measurement | 0 edits<br>100 Frames<br>100 retained Insertions<br>0 edits since recreation | 1,000 edits<br>100 Frames<br>99 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>100 Frames<br>100 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>100 Frames<br>99 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>100 Frames<br>100 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>100 Frames<br>100 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>100 Frames<br>99 retained Insertions<br>5,000 edits since recreation |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| One instance | 10.03 | 10.07 | 10.16 | 10.07 | 10.13 | 10.16 | 10.07 |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz.
API timings use a persistent Wasm singleton and exclude peer synchronization, codec probes and explicit JS process garbage collection. Memory is sampled from one separately hydrated owner in a fresh isolated runtime. Load includes MessagePack decoding and construction. Gossip sizes include actual messages and acknowledgements, encoded individually. Memory includes native allocations and JS containers, including Footage array slots; referenced application data is excluded, while Text includes its UTF-16 content.
[Full lifecycle results](benchmark/.results/tuple-lifecycle.md) · [Throughput results](benchmark/.results/tuple-throughput.md).
