20 December 2026, 16:38 UTC · Local run

Application validation: **disabled**. Attachments: **disabled**. batchFor: **disabled**.
Acknowledged compaction and checkpoint recreation: **enabled**. 3 runs; arithmetic means.

The axis counts edits. Tuple capacity and Value capacity stay fixed; history grows between checkpoint recreations. Frames mean Projection.length, including empty fixed Tuple indices.

#### Capacity: 1

**Editing history**

#### Average throughput during editing to checkpoint (Hz)

| Method / measurement | 0 edits<br>1 Frames<br>1 retained Insertions<br>0 edits since recreation | 1,000 edits<br>0 Frames<br>0 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>1 Frames<br>1 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>0 Frames<br>0 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>1 Frames<br>1 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>1 Frames<br>1 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>0 Frames<br>0 retained Insertions<br>5,000 edits since recreation |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| apply.insert | — | 154 kHz | 171 kHz | 192 kHz | 207 kHz | 223 kHz | 233 kHz |
| apply.remove | — | 165 kHz | 178 kHz | 194 kHz | 212 kHz | 217 kHz | 227 kHz |
| apply.replace | — | 109 kHz | 125 kHz | 140 kHz | 152 kHz | 160 kHz | 166 kHz |
| frame | — | 1.2 MHz | 1.7 MHz | 1.74 MHz | 1.86 MHz | 2.09 MHz | 2.28 MHz |
| insert | — | 130 kHz | 166 kHz | 158 kHz | 180 kHz | 200 kHz | 212 kHz |
| remove | — | 124 kHz | 186 kHz | 167 kHz | 194 kHz | 213 kHz | 226 kHz |
| replace | — | 160 kHz | 189 kHz | 200 kHz | 217 kHz | 228 kHz | 238 kHz |

#### API throughput at checkpoint (Hz)

| Method / measurement | 0 edits<br>1 Frames<br>1 retained Insertions<br>0 edits since recreation | 1,000 edits<br>0 Frames<br>0 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>1 Frames<br>1 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>0 Frames<br>0 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>1 Frames<br>1 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>1 Frames<br>1 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>0 Frames<br>0 retained Insertions<br>5,000 edits since recreation |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| project | 27.3 kHz | 40.3 kHz | 36.3 kHz | 32.7 kHz | 39 kHz | 38.6 kHz | 42.6 kHz |
| sequence | 74.9 kHz | 11 kHz | 3.2 kHz | 2.26 kHz | 2.25 kHz | 2.83 kHz | 2.73 kHz |
| footage | 291 kHz | 447 kHz | 357 kHz | 721 kHz | 698 kHz | 798 kHz | 719 kHz |

#### Codec throughput at checkpoint (Hz)

| Method / measurement | 0 edits<br>1 Frames<br>1 retained Insertions<br>0 edits since recreation | 1,000 edits<br>0 Frames<br>0 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>1 Frames<br>1 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>0 Frames<br>0 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>1 Frames<br>1 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>1 Frames<br>1 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>0 Frames<br>0 retained Insertions<br>5,000 edits since recreation |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Sequence encode | 55.6 kHz | 119 kHz | 220 kHz | 8.36 kHz | 116 kHz | 203 kHz | 7.99 kHz |
| Sequence decode | 104 kHz | 404 kHz | 402 kHz | 204 kHz | 271 kHz | 435 kHz | 188 kHz |
| Sequence load | 16.2 kHz | 13.6 kHz | 11.1 kHz | 12 kHz | 11.2 kHz | 10 kHz | 13 kHz |

#### Gossip and Sequence size

| Method / measurement | 0 edits<br>1 Frames<br>1 retained Insertions<br>0 edits since recreation | 1,000 edits<br>0 Frames<br>0 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>1 Frames<br>1 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>0 Frames<br>0 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>1 Frames<br>1 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>1 Frames<br>1 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>0 Frames<br>0 retained Insertions<br>5,000 edits since recreation |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Sequence Cues | 14 B | 8 B | 16 B | 8 B | 16 B | 16 B | 8 B |
| Sequence MessagePack | 41 B | 35 B | 45 B | 35 B | 45 B | 45 B | 35 B |
| Sequence MessagePack + gzip | 61 B | 55 B | 65.7 B | 55 B | 66 B | 65.3 B | 55 B |
| Mean Gossip Cues | — | 13.1 B | 13.3 B | 13.3 B | 13.3 B | 13.3 B | 13.3 B |
| Mean Gossip MessagePack | — | 41.8 B | 42.1 B | 42.1 B | 42.1 B | 42.1 B | 42.1 B |
| Mean Gossip MessagePack + gzip | — | 62 B | 62.3 B | 62.3 B | 62.4 B | 62.4 B | 62.4 B |

#### Estimated library memory

| Method / measurement | 0 edits<br>1 Frames<br>1 retained Insertions<br>0 edits since recreation | 1,000 edits<br>0 Frames<br>0 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>1 Frames<br>1 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>0 Frames<br>0 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>1 Frames<br>1 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>1 Frames<br>1 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>0 Frames<br>0 retained Insertions<br>5,000 edits since recreation |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| One instance | 584 B | 424 B | 584 B | 424 B | 584 B | 584 B | 424 B |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz.
API timings use a persistent Wasm singleton and exclude peer synchronization, codec probes and explicit JS process garbage collection. Memory is sampled from one separately hydrated owner in a fresh isolated runtime. Load includes MessagePack decoding and construction. Gossip sizes include actual messages and acknowledgements, encoded individually. Memory includes native allocations and JS containers, including Footage array slots; referenced application data is excluded, while Text includes its UTF-16 content.
[Full lifecycle results](benchmark/.results/value-lifecycle.md) · [Throughput results](benchmark/.results/value-throughput.md).
