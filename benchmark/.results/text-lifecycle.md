2026-12-20T14:30:49.268Z · local run

Application validation: **disabled**. Attachments: **disabled**. batchFor: **disabled**.
Acknowledged compaction and checkpoint recreation: **enabled**. 3 runs; arithmetic means.

The axis counts visible workload Strips or Map entries. Headers also show visible Frames and retained snapshot Insertions.

**↑ Scale up**

#### Average throughput during editing to checkpoint (ops/s)

| Method / measurement | 1,000 Strips<br>50,871 Frames<br>1,000 retained Insertions<br>7,000 edits since recreation | 5,000 Strips<br>252,214 Frames<br>5,000 retained Insertions<br>28,000 edits since recreation | 10,000 Strips<br>504,871 Frames<br>10,000 retained Insertions<br>35,000 edits since recreation | 15,000 Strips<br>758,280 Frames<br>15,000 retained Insertions<br>35,000 edits since recreation | 20,000 Strips<br>1,010,749 Frames<br>20,000 retained Insertions<br>35,000 edits since recreation | 25,000 Strips<br>1,264,003 Frames<br>25,000 retained Insertions<br>35,000 edits since recreation |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| apply.replace | 70,372 | 94,421 | 101,363 | 105,663 | 105,529 | 106,508 |
| frame.head | 373,267 | 654,631 | 742,931 | 786,981 | 849,690 | 906,921 |
| frame.random | 478,547 | 470,583 | 474,759 | 479,976 | 481,651 | 489,063 |
| frame.tail | 1,698,557 | 2,787,917 | 3,019,442 | 2,512,934 | 2,652,463 | 2,799,815 |
| insert.head | 150,752 | 199,657 | 241,677 | 267,246 | 276,715 | 286,737 |
| insert.random | 126,690 | 149,655 | 172,259 | 182,510 | 186,678 | 193,354 |
| insert.tail | 154,606 | 207,611 | 254,586 | 277,718 | 290,249 | 300,120 |
| remove.head | — | — | — | — | — | — |
| remove.random | 113,046 | 143,844 | 158,410 | 171,597 | 178,048 | 183,805 |
| remove.tail | — | — | — | — | — | — |
| replace.head | 104,420 | 149,248 | 167,679 | 178,769 | 181,837 | 184,914 |
| replace.random | 98,423 | 128,412 | 141,829 | 148,007 | 148,331 | 151,999 |
| replace.tail | 103,860 | 148,037 | 168,252 | 179,949 | 181,978 | 186,884 |

#### API throughput at checkpoint (ops/s)

| Method / measurement | 1,000 Strips<br>50,871 Frames<br>1,000 retained Insertions<br>7,000 edits since recreation | 5,000 Strips<br>252,214 Frames<br>5,000 retained Insertions<br>28,000 edits since recreation | 10,000 Strips<br>504,871 Frames<br>10,000 retained Insertions<br>35,000 edits since recreation | 15,000 Strips<br>758,280 Frames<br>15,000 retained Insertions<br>35,000 edits since recreation | 20,000 Strips<br>1,010,749 Frames<br>20,000 retained Insertions<br>35,000 edits since recreation | 25,000 Strips<br>1,264,003 Frames<br>25,000 retained Insertions<br>35,000 edits since recreation |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| create | 4,219 | 1,161 | 554 | 379 | 245 | 224 |
| sequence | 995 | 258 | 155 | 124 | 100 | 110 |
| footage | 4,816 | 702 | 512 | 345 | 273 | 251 |

#### Codec throughput at checkpoint (ops/s)

| Method / measurement | 1,000 Strips<br>50,871 Frames<br>1,000 retained Insertions<br>7,000 edits since recreation | 5,000 Strips<br>252,214 Frames<br>5,000 retained Insertions<br>28,000 edits since recreation | 10,000 Strips<br>504,871 Frames<br>10,000 retained Insertions<br>35,000 edits since recreation | 15,000 Strips<br>758,280 Frames<br>15,000 retained Insertions<br>35,000 edits since recreation | 20,000 Strips<br>1,010,749 Frames<br>20,000 retained Insertions<br>35,000 edits since recreation | 25,000 Strips<br>1,264,003 Frames<br>25,000 retained Insertions<br>35,000 edits since recreation |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Sequence encode | 761 | 190 | 74 | 51 | 35 | 32 |
| Sequence decode | 3,373 | 1,259 | 586 | 347 | 329 | 351 |
| Sequence load | 1,769 | 498 | 287 | 159 | 132 | 136 |

#### Gossip and Sequence size (KiB)

| Method / measurement | 1,000 Strips<br>50,871 Frames<br>1,000 retained Insertions<br>7,000 edits since recreation | 5,000 Strips<br>252,214 Frames<br>5,000 retained Insertions<br>28,000 edits since recreation | 10,000 Strips<br>504,871 Frames<br>10,000 retained Insertions<br>35,000 edits since recreation | 15,000 Strips<br>758,280 Frames<br>15,000 retained Insertions<br>35,000 edits since recreation | 20,000 Strips<br>1,010,749 Frames<br>20,000 retained Insertions<br>35,000 edits since recreation | 25,000 Strips<br>1,264,003 Frames<br>25,000 retained Insertions<br>35,000 edits since recreation |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Sequence Cues | 6.63 | 33.13 | 68.47 | 106.43 | 144.54 | 182.93 |
| Sequence MessagePack | 155.08 | 772.07 | 1547.48 | 2307.76 | 3096.80 | 3845.26 |
| Sequence MessagePack + gzip | 9.67 | 46.67 | 93.80 | 143.54 | 191.05 | 240.32 |
| Mean Gossip Cues | 0.02 | 0.02 | 0.02 | 0.02 | 0.02 | 0.02 |
| Mean Gossip MessagePack | 0.11 | 0.12 | 0.12 | 0.12 | 0.12 | 0.12 |
| Mean Gossip MessagePack + gzip | 0.07 | 0.07 | 0.07 | 0.07 | 0.07 | 0.07 |

#### Estimated library memory (MiB)

| Method / measurement | 1,000 Strips<br>50,871 Frames<br>1,000 retained Insertions<br>7,000 edits since recreation | 5,000 Strips<br>252,214 Frames<br>5,000 retained Insertions<br>28,000 edits since recreation | 10,000 Strips<br>504,871 Frames<br>10,000 retained Insertions<br>35,000 edits since recreation | 15,000 Strips<br>758,280 Frames<br>15,000 retained Insertions<br>35,000 edits since recreation | 20,000 Strips<br>1,010,749 Frames<br>20,000 retained Insertions<br>35,000 edits since recreation | 25,000 Strips<br>1,264,003 Frames<br>25,000 retained Insertions<br>35,000 edits since recreation |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| One instance | 0.26 | 1.27 | 2.54 | 3.89 | 5.09 | 6.63 |

**↓ Scale down**

#### Average throughput during editing to checkpoint (ops/s)

| Method / measurement | 20,000 Strips<br>1,012,742 Frames<br>20,000 retained Insertions<br>35,000 edits since recreation | 15,000 Strips<br>755,860 Frames<br>15,000 retained Insertions<br>35,000 edits since recreation | 10,000 Strips<br>504,103 Frames<br>10,000 retained Insertions<br>35,000 edits since recreation | 5,000 Strips<br>251,203 Frames<br>5,000 retained Insertions<br>35,000 edits since recreation | 1,000 Strips<br>51,057 Frames<br>1,000 retained Insertions<br>28,000 edits since recreation | 0 Strips<br>0 Frames<br>0 retained Insertions<br>6,999 edits since recreation |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| apply.replace | 110,184 | 110,015 | 104,864 | 106,395 | 107,426 | 107,441 |
| frame.head | 1,055,887 | 1,061,710 | 949,768 | 923,243 | 946,124 | 948,894 |
| frame.random | 553,710 | 549,199 | 528,389 | 525,845 | 526,641 | 533,921 |
| frame.tail | 2,785,885 | 2,761,406 | 2,619,142 | 2,649,145 | 2,671,390 | 2,677,865 |
| insert.head | — | — | — | — | — | — |
| insert.random | 210,640 | 210,546 | 200,037 | 203,467 | 205,117 | 206,448 |
| insert.tail | — | — | — | — | — | — |
| remove.head | 269,756 | 274,118 | 257,201 | 266,519 | 271,457 | 271,614 |
| remove.random | 216,593 | 216,081 | 206,457 | 210,531 | 212,103 | 212,991 |
| remove.tail | 290,179 | 289,762 | 276,499 | 284,071 | 287,339 | 287,472 |
| replace.head | 191,915 | 188,187 | 179,448 | 179,624 | 181,239 | 181,310 |
| replace.random | 163,868 | 160,714 | 155,638 | 157,120 | 158,493 | 159,201 |
| replace.tail | 150,226 | 118,347 | 97,254 | 109,856 | 116,613 | 118,306 |

#### API throughput at checkpoint (ops/s)

| Method / measurement | 20,000 Strips<br>1,012,742 Frames<br>20,000 retained Insertions<br>35,000 edits since recreation | 15,000 Strips<br>755,860 Frames<br>15,000 retained Insertions<br>35,000 edits since recreation | 10,000 Strips<br>504,103 Frames<br>10,000 retained Insertions<br>35,000 edits since recreation | 5,000 Strips<br>251,203 Frames<br>5,000 retained Insertions<br>35,000 edits since recreation | 1,000 Strips<br>51,057 Frames<br>1,000 retained Insertions<br>28,000 edits since recreation | 0 Strips<br>0 Frames<br>0 retained Insertions<br>6,999 edits since recreation |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| create | 257 | 354 | 505 | 970 | 3,213 | 22,365 |
| sequence | 114 | 127 | 128 | 172 | 284 | 8,509 |
| footage | 376 | 411 | 397 | 821 | 1,939 | 55,415 |

#### Codec throughput at checkpoint (ops/s)

| Method / measurement | 20,000 Strips<br>1,012,742 Frames<br>20,000 retained Insertions<br>35,000 edits since recreation | 15,000 Strips<br>755,860 Frames<br>15,000 retained Insertions<br>35,000 edits since recreation | 10,000 Strips<br>504,103 Frames<br>10,000 retained Insertions<br>35,000 edits since recreation | 5,000 Strips<br>251,203 Frames<br>5,000 retained Insertions<br>35,000 edits since recreation | 1,000 Strips<br>51,057 Frames<br>1,000 retained Insertions<br>28,000 edits since recreation | 0 Strips<br>0 Frames<br>0 retained Insertions<br>6,999 edits since recreation |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Sequence encode | 40 | 53 | 68 | 164 | 674 | 8,909 |
| Sequence decode | 318 | 432 | 644 | 1,343 | 4,186 | 8,340 |
| Sequence load | 133 | 176 | 247 | 547 | 1,423 | 7,739 |

#### Gossip and Sequence size (KiB)

| Method / measurement | 20,000 Strips<br>1,012,742 Frames<br>20,000 retained Insertions<br>35,000 edits since recreation | 15,000 Strips<br>755,860 Frames<br>15,000 retained Insertions<br>35,000 edits since recreation | 10,000 Strips<br>504,103 Frames<br>10,000 retained Insertions<br>35,000 edits since recreation | 5,000 Strips<br>251,203 Frames<br>5,000 retained Insertions<br>35,000 edits since recreation | 1,000 Strips<br>51,057 Frames<br>1,000 retained Insertions<br>28,000 edits since recreation | 0 Strips<br>0 Frames<br>0 retained Insertions<br>6,999 edits since recreation |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Sequence Cues | 158.19 | 118.50 | 77.30 | 37.00 | 7.07 | 0.01 |
| Sequence MessagePack | 3108.74 | 2302.58 | 1547.91 | 754.20 | 156.61 | 0.03 |
| Sequence MessagePack + gzip | 206.38 | 154.92 | 102.62 | 50.62 | 10.39 | 0.05 |
| Mean Gossip Cues | 0.02 | 0.02 | 0.02 | 0.02 | 0.02 | 0.02 |
| Mean Gossip MessagePack | 0.12 | 0.11 | 0.11 | 0.11 | 0.11 | 0.11 |
| Mean Gossip MessagePack + gzip | 0.07 | 0.07 | 0.07 | 0.07 | 0.07 | 0.07 |

#### Estimated library memory (MiB)

| Method / measurement | 20,000 Strips<br>1,012,742 Frames<br>20,000 retained Insertions<br>35,000 edits since recreation | 15,000 Strips<br>755,860 Frames<br>15,000 retained Insertions<br>35,000 edits since recreation | 10,000 Strips<br>504,103 Frames<br>10,000 retained Insertions<br>35,000 edits since recreation | 5,000 Strips<br>251,203 Frames<br>5,000 retained Insertions<br>35,000 edits since recreation | 1,000 Strips<br>51,057 Frames<br>1,000 retained Insertions<br>28,000 edits since recreation | 0 Strips<br>0 Frames<br>0 retained Insertions<br>6,999 edits since recreation |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| One instance | 5.10 | 3.90 | 2.55 | 1.27 | 0.26 | 0.00 |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz.
API timings use a persistent Wasm singleton and exclude peer synchronization, codec probes and explicit JS process garbage collection. Memory is sampled from one separately hydrated owner in a fresh isolated runtime. Load includes MessagePack decoding and construction. Gossip sizes include actual messages and acknowledgements, encoded individually. Memory includes native allocations and JS containers, including Footage array slots; referenced application data is excluded, while Text includes its UTF-16 content.
[Full lifecycle results](benchmark/.results/text-lifecycle.md) · [Throughput results](benchmark/.results/text-throughput.md).
