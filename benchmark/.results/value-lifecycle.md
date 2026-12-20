2026-12-20T14:33:00.522Z · local run

Application validation: **disabled**. Attachments: **disabled**. batchFor: **disabled**.
Acknowledged compaction and checkpoint recreation: **enabled**. 3 runs; arithmetic means.

The axis counts edits. Tuple capacity and Value capacity stay fixed; history grows between checkpoint recreations. Frames mean Projection.length, including empty fixed Tuple indices.

#### Capacity: 1

**Editing history**

#### Average throughput during editing to checkpoint (ops/s)

| Method / measurement | 0 edits<br>1 Frames<br>1 retained Insertions<br>0 edits since recreation | 1,000 edits<br>0 Frames<br>0 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>1 Frames<br>1 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>0 Frames<br>0 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>1 Frames<br>1 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>1 Frames<br>1 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>0 Frames<br>0 retained Insertions<br>5,000 edits since recreation |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| apply.insert | — | 111,133 | 107,509 | 129,185 | 142,037 | 157,414 | 170,183 |
| apply.remove | — | 116,832 | 112,455 | 133,860 | 149,011 | 163,267 | 175,741 |
| apply.replace | — | 79,575 | 79,257 | 95,742 | 99,075 | 109,660 | 119,214 |
| frame | — | 777,495 | 1,032,471 | 1,140,529 | 1,203,221 | 1,380,370 | 1,544,728 |
| insert | — | 124,263 | 130,074 | 139,707 | 156,247 | 172,529 | 184,948 |
| remove | — | 99,421 | 119,819 | 130,576 | 147,408 | 163,629 | 177,650 |
| replace | — | 114,416 | 126,127 | 141,666 | 156,288 | 169,312 | 182,147 |

#### API throughput at checkpoint (ops/s)

| Method / measurement | 0 edits<br>1 Frames<br>1 retained Insertions<br>0 edits since recreation | 1,000 edits<br>0 Frames<br>0 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>1 Frames<br>1 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>0 Frames<br>0 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>1 Frames<br>1 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>1 Frames<br>1 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>0 Frames<br>0 retained Insertions<br>5,000 edits since recreation |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| create | 11,617 | 29,773 | 17,152 | 25,455 | 33,561 | 34,729 | 30,821 |
| sequence | 41,065 | 7,653 | 1,684 | 1,712 | 1,891 | 2,253 | 1,941 |
| footage | 181,467 | 396,825 | 249,410 | 704,265 | 733,586 | 844,697 | 803,144 |

#### Codec throughput at checkpoint (ops/s)

| Method / measurement | 0 edits<br>1 Frames<br>1 retained Insertions<br>0 edits since recreation | 1,000 edits<br>0 Frames<br>0 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>1 Frames<br>1 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>0 Frames<br>0 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>1 Frames<br>1 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>1 Frames<br>1 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>0 Frames<br>0 retained Insertions<br>5,000 edits since recreation |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Sequence encode | 19,204 | 79,828 | 75,340 | 4,637 | 129,324 | 168,651 | 4,675 |
| Sequence decode | 35,798 | 319,192 | 133,911 | 118,328 | 264,660 | 313,657 | 165,139 |
| Sequence load | 4,470 | 11,468 | 7,479 | 9,447 | 12,074 | 10,609 | 8,976 |

#### Gossip and Sequence size (KiB)

| Method / measurement | 0 edits<br>1 Frames<br>1 retained Insertions<br>0 edits since recreation | 1,000 edits<br>0 Frames<br>0 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>1 Frames<br>1 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>0 Frames<br>0 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>1 Frames<br>1 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>1 Frames<br>1 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>0 Frames<br>0 retained Insertions<br>5,000 edits since recreation |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Sequence Cues | 0.01 | 0.01 | 0.02 | 0.01 | 0.02 | 0.02 | 0.01 |
| Sequence MessagePack | 0.04 | 0.03 | 0.04 | 0.03 | 0.04 | 0.04 | 0.03 |
| Sequence MessagePack + gzip | 0.06 | 0.05 | 0.06 | 0.05 | 0.06 | 0.06 | 0.05 |
| Mean Gossip Cues | — | 0.01 | 0.01 | 0.01 | 0.01 | 0.01 | 0.01 |
| Mean Gossip MessagePack | — | 0.04 | 0.04 | 0.04 | 0.04 | 0.04 | 0.04 |
| Mean Gossip MessagePack + gzip | — | 0.06 | 0.06 | 0.06 | 0.06 | 0.06 | 0.06 |

#### Estimated library memory (B)

| Method / measurement | 0 edits<br>1 Frames<br>1 retained Insertions<br>0 edits since recreation | 1,000 edits<br>0 Frames<br>0 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>1 Frames<br>1 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>0 Frames<br>0 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>1 Frames<br>1 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>1 Frames<br>1 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>0 Frames<br>0 retained Insertions<br>5,000 edits since recreation |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| One instance | 584.00 | 424.00 | 584.00 | 424.00 | 584.00 | 584.00 | 424.00 |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz.
API timings use a persistent Wasm singleton and exclude peer synchronization, codec probes and explicit JS process garbage collection. Memory is sampled from one separately hydrated owner in a fresh isolated runtime. Load includes MessagePack decoding and construction. Gossip sizes include actual messages and acknowledgements, encoded individually. Memory includes native allocations and JS containers, including Footage array slots; referenced application data is excluded, while Text includes its UTF-16 content.
[Full lifecycle results](benchmark/.results/value-lifecycle.md) · [Throughput results](benchmark/.results/value-throughput.md).
