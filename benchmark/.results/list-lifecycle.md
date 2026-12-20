2026-12-20T14:25:40.055Z · local run

Application validation: **disabled**. Attachments: **disabled**. batchFor: **disabled**.
Acknowledged compaction and checkpoint recreation: **enabled**. 3 runs; arithmetic means.

The axis counts visible workload Strips or Map entries. Headers also show visible Frames and retained snapshot Insertions.

**↑ Scale up**

#### Average throughput during editing to checkpoint (ops/s)

| Method / measurement | 1,000 Strips<br>50,871 Frames<br>1,000 retained Insertions<br>7,000 edits since recreation | 5,000 Strips<br>252,214 Frames<br>5,000 retained Insertions<br>28,000 edits since recreation | 10,000 Strips<br>504,871 Frames<br>10,000 retained Insertions<br>35,000 edits since recreation | 15,000 Strips<br>758,280 Frames<br>15,000 retained Insertions<br>35,000 edits since recreation | 20,000 Strips<br>1,010,749 Frames<br>20,000 retained Insertions<br>35,000 edits since recreation | 25,000 Strips<br>1,264,003 Frames<br>25,000 retained Insertions<br>35,000 edits since recreation |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| apply.replace | 74,339 | 89,885 | 91,677 | 94,125 | 94,974 | 94,532 |
| frame.head | 437,606 | 739,704 | 794,926 | 817,788 | 893,849 | 938,152 |
| frame.random | 541,486 | 525,947 | 508,657 | 509,878 | 514,947 | 518,492 |
| frame.tail | 1,930,893 | 2,925,711 | 3,144,119 | 3,250,340 | 3,462,150 | 3,588,309 |
| insert.head | 146,667 | 193,158 | 221,112 | 235,581 | 246,387 | 250,760 |
| insert.random | 134,076 | 152,558 | 163,372 | 172,837 | 175,191 | 177,977 |
| insert.tail | 166,452 | 208,106 | 222,457 | 239,501 | 251,755 | 256,352 |
| remove.head | — | — | — | — | — | — |
| remove.random | 119,827 | 139,809 | 143,367 | 151,293 | 157,505 | 160,213 |
| remove.tail | — | — | — | — | — | — |
| replace.head | 107,718 | 138,439 | 149,943 | 153,066 | 155,202 | 154,195 |
| replace.random | 101,932 | 118,537 | 123,265 | 126,321 | 128,624 | 127,150 |
| replace.tail | 101,538 | 134,149 | 146,882 | 151,514 | 153,575 | 144,217 |

#### API throughput at checkpoint (ops/s)

| Method / measurement | 1,000 Strips<br>50,871 Frames<br>1,000 retained Insertions<br>7,000 edits since recreation | 5,000 Strips<br>252,214 Frames<br>5,000 retained Insertions<br>28,000 edits since recreation | 10,000 Strips<br>504,871 Frames<br>10,000 retained Insertions<br>35,000 edits since recreation | 15,000 Strips<br>758,280 Frames<br>15,000 retained Insertions<br>35,000 edits since recreation | 20,000 Strips<br>1,010,749 Frames<br>20,000 retained Insertions<br>35,000 edits since recreation | 25,000 Strips<br>1,264,003 Frames<br>25,000 retained Insertions<br>35,000 edits since recreation |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| create | 3,690 | 1,118 | 479 | 321 | 172 | 199 |
| sequence | 721 | 189 | 83 | 64 | 38 | 35 |
| footage | 1,098 | 292 | 126 | 119 | 101 | 79 |

#### Codec throughput at checkpoint (ops/s)

| Method / measurement | 1,000 Strips<br>50,871 Frames<br>1,000 retained Insertions<br>7,000 edits since recreation | 5,000 Strips<br>252,214 Frames<br>5,000 retained Insertions<br>28,000 edits since recreation | 10,000 Strips<br>504,871 Frames<br>10,000 retained Insertions<br>35,000 edits since recreation | 15,000 Strips<br>758,280 Frames<br>15,000 retained Insertions<br>35,000 edits since recreation | 20,000 Strips<br>1,010,749 Frames<br>20,000 retained Insertions<br>35,000 edits since recreation | 25,000 Strips<br>1,264,003 Frames<br>25,000 retained Insertions<br>35,000 edits since recreation |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Sequence encode | 116 | 60 | 31 | 17 | 13 | 12 |
| Sequence decode | 119 | 73 | 53 | 30 | 34 | 31 |
| Sequence load | 128 | 69 | 44 | 40 | 29 | 27 |

#### Gossip and Sequence size (KiB)

| Method / measurement | 1,000 Strips<br>50,871 Frames<br>1,000 retained Insertions<br>7,000 edits since recreation | 5,000 Strips<br>252,214 Frames<br>5,000 retained Insertions<br>28,000 edits since recreation | 10,000 Strips<br>504,871 Frames<br>10,000 retained Insertions<br>35,000 edits since recreation | 15,000 Strips<br>758,280 Frames<br>15,000 retained Insertions<br>35,000 edits since recreation | 20,000 Strips<br>1,010,749 Frames<br>20,000 retained Insertions<br>35,000 edits since recreation | 25,000 Strips<br>1,264,003 Frames<br>25,000 retained Insertions<br>35,000 edits since recreation |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Sequence Cues | 6.63 | 33.13 | 68.47 | 106.43 | 144.54 | 182.93 |
| Sequence MessagePack | 155.70 | 772.07 | 1547.61 | 3394.82 | 4904.89 | 6265.30 |
| Sequence MessagePack + gzip | 9.34 | 45.72 | 92.31 | 150.57 | 198.14 | 251.26 |
| Mean Gossip Cues | 0.02 | 0.02 | 0.02 | 0.02 | 0.02 | 0.02 |
| Mean Gossip MessagePack | 0.12 | 0.12 | 0.12 | 0.13 | 0.14 | 0.15 |
| Mean Gossip MessagePack + gzip | 0.07 | 0.07 | 0.07 | 0.07 | 0.07 | 0.07 |

#### Estimated library memory (MiB)

| Method / measurement | 1,000 Strips<br>50,871 Frames<br>1,000 retained Insertions<br>7,000 edits since recreation | 5,000 Strips<br>252,214 Frames<br>5,000 retained Insertions<br>28,000 edits since recreation | 10,000 Strips<br>504,871 Frames<br>10,000 retained Insertions<br>35,000 edits since recreation | 15,000 Strips<br>758,280 Frames<br>15,000 retained Insertions<br>35,000 edits since recreation | 20,000 Strips<br>1,010,749 Frames<br>20,000 retained Insertions<br>35,000 edits since recreation | 25,000 Strips<br>1,264,003 Frames<br>25,000 retained Insertions<br>35,000 edits since recreation |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| One instance | 0.55 | 2.71 | 5.43 | 8.23 | 10.87 | 13.86 |

**↓ Scale down**

#### Average throughput during editing to checkpoint (ops/s)

| Method / measurement | 20,000 Strips<br>1,012,742 Frames<br>20,000 retained Insertions<br>35,000 edits since recreation | 15,000 Strips<br>755,860 Frames<br>15,000 retained Insertions<br>35,000 edits since recreation | 10,000 Strips<br>504,103 Frames<br>10,000 retained Insertions<br>35,000 edits since recreation | 5,000 Strips<br>251,203 Frames<br>5,000 retained Insertions<br>35,000 edits since recreation | 1,000 Strips<br>51,057 Frames<br>1,000 retained Insertions<br>28,000 edits since recreation | 0 Strips<br>0 Frames<br>0 retained Insertions<br>6,999 edits since recreation |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| apply.replace | 90,833 | 93,438 | 93,244 | 93,856 | 92,181 | 92,325 |
| frame.head | 907,597 | 923,646 | 907,455 | 917,617 | 907,499 | 909,703 |
| frame.random | 538,924 | 550,863 | 543,791 | 541,187 | 530,377 | 536,649 |
| frame.tail | 2,791,894 | 2,882,596 | 2,855,027 | 2,878,945 | 2,861,668 | 2,843,510 |
| insert.head | — | — | — | — | — | — |
| insert.random | 171,685 | 173,879 | 174,747 | 177,020 | 176,046 | 177,069 |
| insert.tail | — | — | — | — | — | — |
| remove.head | 202,886 | 212,849 | 208,702 | 213,009 | 211,386 | 211,290 |
| remove.random | 172,361 | 178,551 | 176,401 | 177,929 | 176,811 | 177,431 |
| remove.tail | 216,220 | 221,271 | 222,224 | 224,748 | 223,751 | 223,879 |
| replace.head | 142,377 | 144,227 | 144,084 | 144,887 | 143,373 | 143,536 |
| replace.random | 129,477 | 131,088 | 131,610 | 131,865 | 130,935 | 131,484 |
| replace.tail | 135,830 | 123,861 | 111,655 | 92,941 | 97,720 | 98,976 |

#### API throughput at checkpoint (ops/s)

| Method / measurement | 20,000 Strips<br>1,012,742 Frames<br>20,000 retained Insertions<br>35,000 edits since recreation | 15,000 Strips<br>755,860 Frames<br>15,000 retained Insertions<br>35,000 edits since recreation | 10,000 Strips<br>504,103 Frames<br>10,000 retained Insertions<br>35,000 edits since recreation | 5,000 Strips<br>251,203 Frames<br>5,000 retained Insertions<br>35,000 edits since recreation | 1,000 Strips<br>51,057 Frames<br>1,000 retained Insertions<br>28,000 edits since recreation | 0 Strips<br>0 Frames<br>0 retained Insertions<br>6,999 edits since recreation |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| create | 257 | 315 | 494 | 1,035 | 2,976 | 18,433 |
| sequence | 48 | 66 | 75 | 126 | 160 | 6,342 |
| footage | 110 | 132 | 169 | 347 | 762 | 55,277 |

#### Codec throughput at checkpoint (ops/s)

| Method / measurement | 20,000 Strips<br>1,012,742 Frames<br>20,000 retained Insertions<br>35,000 edits since recreation | 15,000 Strips<br>755,860 Frames<br>15,000 retained Insertions<br>35,000 edits since recreation | 10,000 Strips<br>504,103 Frames<br>10,000 retained Insertions<br>35,000 edits since recreation | 5,000 Strips<br>251,203 Frames<br>5,000 retained Insertions<br>35,000 edits since recreation | 1,000 Strips<br>51,057 Frames<br>1,000 retained Insertions<br>28,000 edits since recreation | 0 Strips<br>0 Frames<br>0 retained Insertions<br>6,999 edits since recreation |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Sequence encode | 19 | 21 | 30 | 51 | 102 | 7,763 |
| Sequence decode | 38 | 40 | 48 | 63 | 104 | 6,272 |
| Sequence load | 32 | 37 | 46 | 83 | 102 | 6,665 |

#### Gossip and Sequence size (KiB)

| Method / measurement | 20,000 Strips<br>1,012,742 Frames<br>20,000 retained Insertions<br>35,000 edits since recreation | 15,000 Strips<br>755,860 Frames<br>15,000 retained Insertions<br>35,000 edits since recreation | 10,000 Strips<br>504,103 Frames<br>10,000 retained Insertions<br>35,000 edits since recreation | 5,000 Strips<br>251,203 Frames<br>5,000 retained Insertions<br>35,000 edits since recreation | 1,000 Strips<br>51,057 Frames<br>1,000 retained Insertions<br>28,000 edits since recreation | 0 Strips<br>0 Frames<br>0 retained Insertions<br>6,999 edits since recreation |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Sequence Cues | 158.19 | 118.50 | 77.30 | 37.00 | 7.07 | 0.01 |
| Sequence MessagePack | 5055.47 | 3789.98 | 2533.10 | 1263.31 | 256.40 | 0.03 |
| Sequence MessagePack + gzip | 214.19 | 160.84 | 106.51 | 51.40 | 10.40 | 0.05 |
| Mean Gossip Cues | 0.02 | 0.02 | 0.02 | 0.02 | 0.02 | 0.02 |
| Mean Gossip MessagePack | 0.15 | 0.15 | 0.15 | 0.15 | 0.14 | 0.14 |
| Mean Gossip MessagePack + gzip | 0.07 | 0.07 | 0.07 | 0.07 | 0.07 | 0.07 |

#### Estimated library memory (MiB)

| Method / measurement | 20,000 Strips<br>1,012,742 Frames<br>20,000 retained Insertions<br>35,000 edits since recreation | 15,000 Strips<br>755,860 Frames<br>15,000 retained Insertions<br>35,000 edits since recreation | 10,000 Strips<br>504,103 Frames<br>10,000 retained Insertions<br>35,000 edits since recreation | 5,000 Strips<br>251,203 Frames<br>5,000 retained Insertions<br>35,000 edits since recreation | 1,000 Strips<br>51,057 Frames<br>1,000 retained Insertions<br>28,000 edits since recreation | 0 Strips<br>0 Frames<br>0 retained Insertions<br>6,999 edits since recreation |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| One instance | 10.90 | 8.23 | 5.43 | 2.71 | 0.55 | 0.00 |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz.
API timings use a persistent Wasm singleton and exclude peer synchronization, codec probes and explicit JS process garbage collection. Memory is sampled from one separately hydrated owner in a fresh isolated runtime. Load includes MessagePack decoding and construction. Gossip sizes include actual messages and acknowledgements, encoded individually. Memory includes native allocations and JS containers, including Footage array slots; referenced application data is excluded, while Text includes its UTF-16 content.
[Full lifecycle results](benchmark/.results/list-lifecycle.md) · [Throughput results](benchmark/.results/list-throughput.md).
