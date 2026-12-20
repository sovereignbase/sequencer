2026-12-20T14:31:55.146Z · local run

Application validation: **disabled**. Attachments: **disabled**. batchFor: **disabled**.
Acknowledged compaction and checkpoint recreation: **enabled**. 3 runs; arithmetic means.

The axis counts visible workload Strips or Map entries. Headers also show visible Frames and retained snapshot Insertions.

**↑ Scale up**

#### Average throughput during editing to checkpoint (ops/s)

| Method / measurement | 0 entries<br>0 Frames<br>0 retained Insertions<br>0 edits since recreation | 1,000 entries<br>1,000 Frames<br>1,000 retained Insertions<br>3,000 edits since recreation | 5,000 entries<br>5,000 Frames<br>5,000 retained Insertions<br>12,000 edits since recreation | 6,000 entries<br>6,000 Frames<br>6,000 retained Insertions<br>3,000 edits since recreation |
| --- | ---: | ---: | ---: | ---: |
| apply.insert | — | 143,079 | 173,739 | 181,423 |
| apply.replace | — | 99,344 | 119,651 | 124,402 |
| frame.random | — | 522,327 | 647,018 | 667,262 |
| insert | — | 140,248 | 163,721 | 172,852 |
| replace.random | — | 161,024 | 156,995 | 163,794 |

#### API throughput at checkpoint (ops/s)

| Method / measurement | 0 entries<br>0 Frames<br>0 retained Insertions<br>0 edits since recreation | 1,000 entries<br>1,000 Frames<br>1,000 retained Insertions<br>3,000 edits since recreation | 5,000 entries<br>5,000 Frames<br>5,000 retained Insertions<br>12,000 edits since recreation | 6,000 entries<br>6,000 Frames<br>6,000 retained Insertions<br>3,000 edits since recreation |
| --- | ---: | ---: | ---: | ---: |
| create | 30,872 | 1,440 | 473 | 496 |
| sequence | 111,635 | 1,961 | 512 | 894 |
| footage | 491,988 | 5,483 | 2,122 | 3,667 |

#### Codec throughput at checkpoint (ops/s)

| Method / measurement | 0 entries<br>0 Frames<br>0 retained Insertions<br>0 edits since recreation | 1,000 entries<br>1,000 Frames<br>1,000 retained Insertions<br>3,000 edits since recreation | 5,000 entries<br>5,000 Frames<br>5,000 retained Insertions<br>12,000 edits since recreation | 6,000 entries<br>6,000 Frames<br>6,000 retained Insertions<br>3,000 edits since recreation |
| --- | ---: | ---: | ---: | ---: |
| Sequence encode | 75,634 | 7,608 | 1,898 | 1,774 |
| Sequence decode | 111,397 | 9,689 | 5,519 | 6,256 |
| Sequence load | 21,139 | 1,154 | 389 | 503 |

#### Gossip and Sequence size (KiB)

| Method / measurement | 0 entries<br>0 Frames<br>0 retained Insertions<br>0 edits since recreation | 1,000 entries<br>1,000 Frames<br>1,000 retained Insertions<br>3,000 edits since recreation | 5,000 entries<br>5,000 Frames<br>5,000 retained Insertions<br>12,000 edits since recreation | 6,000 entries<br>6,000 Frames<br>6,000 retained Insertions<br>3,000 edits since recreation |
| --- | ---: | ---: | ---: | ---: |
| Sequence Cues | 0.01 | 5.11 | 27.31 | 32.28 |
| Sequence MessagePack | 0.04 | 10.56 | 56.25 | 67.07 |
| Sequence MessagePack + gzip | 0.05 | 7.32 | 35.94 | 44.31 |
| Mean Gossip Cues | — | 0.01 | 0.01 | 0.01 |
| Mean Gossip MessagePack | — | 0.05 | 0.05 | 0.05 |
| Mean Gossip MessagePack + gzip | — | 0.07 | 0.07 | 0.07 |

#### Estimated library memory (KiB)

| Method / measurement | 0 entries<br>0 Frames<br>0 retained Insertions<br>0 edits since recreation | 1,000 entries<br>1,000 Frames<br>1,000 retained Insertions<br>3,000 edits since recreation | 5,000 entries<br>5,000 Frames<br>5,000 retained Insertions<br>12,000 edits since recreation | 6,000 entries<br>6,000 Frames<br>6,000 retained Insertions<br>3,000 edits since recreation |
| --- | ---: | ---: | ---: | ---: |
| One instance | 0.40 | 108.03 | 539.91 | 615.19 |

**↓ Scale down**

#### Average throughput during editing to checkpoint (ops/s)

| Method / measurement | 5,000 entries<br>5,000 Frames<br>5,000 retained Insertions<br>3,000 edits since recreation | 1,000 entries<br>1,000 Frames<br>1,000 retained Insertions<br>12,000 edits since recreation | 0 entries<br>0 Frames<br>0 retained Insertions<br>2,998 edits since recreation |
| --- | ---: | ---: | ---: |
| apply.remove | 194,782 | 223,781 | 230,485 |
| apply.replace | 160,237 | 178,057 | 182,731 |
| frame.random | 946,727 | 1,038,037 | 1,046,412 |
| remove | 203,597 | 242,400 | 253,566 |
| replace.random | 221,246 | 234,673 | 244,428 |

#### API throughput at checkpoint (ops/s)

| Method / measurement | 5,000 entries<br>5,000 Frames<br>5,000 retained Insertions<br>3,000 edits since recreation | 1,000 entries<br>1,000 Frames<br>1,000 retained Insertions<br>12,000 edits since recreation | 0 entries<br>0 Frames<br>0 retained Insertions<br>2,998 edits since recreation |
| --- | ---: | ---: | ---: |
| create | 716 | 3,459 | 43,712 |
| sequence | 787 | 640 | 3,056 |
| footage | 4,750 | 9,617 | 308,545 |

#### Codec throughput at checkpoint (ops/s)

| Method / measurement | 5,000 entries<br>5,000 Frames<br>5,000 retained Insertions<br>3,000 edits since recreation | 1,000 entries<br>1,000 Frames<br>1,000 retained Insertions<br>12,000 edits since recreation | 0 entries<br>0 Frames<br>0 retained Insertions<br>2,998 edits since recreation |
| --- | ---: | ---: | ---: |
| Sequence encode | 2,382 | 7,542 | 254,925 |
| Sequence decode | 7,121 | 14,862 | 429,563 |
| Sequence load | 474 | 1,998 | 12,500 |

#### Gossip and Sequence size (KiB)

| Method / measurement | 5,000 entries<br>5,000 Frames<br>5,000 retained Insertions<br>3,000 edits since recreation | 1,000 entries<br>1,000 Frames<br>1,000 retained Insertions<br>12,000 edits since recreation | 0 entries<br>0 Frames<br>0 retained Insertions<br>2,998 edits since recreation |
| --- | ---: | ---: | ---: |
| Sequence Cues | 26.26 | 4.72 | 0.01 |
| Sequence MessagePack | 55.27 | 10.53 | 0.04 |
| Sequence MessagePack + gzip | 36.58 | 7.74 | 0.06 |
| Mean Gossip Cues | 0.01 | 0.01 | 0.01 |
| Mean Gossip MessagePack | 0.04 | 0.04 | 0.04 |
| Mean Gossip MessagePack + gzip | 0.07 | 0.07 | 0.07 |

#### Estimated library memory (KiB)

| Method / measurement | 5,000 entries<br>5,000 Frames<br>5,000 retained Insertions<br>3,000 edits since recreation | 1,000 entries<br>1,000 Frames<br>1,000 retained Insertions<br>12,000 edits since recreation | 0 entries<br>0 Frames<br>0 retained Insertions<br>2,998 edits since recreation |
| --- | ---: | ---: | ---: |
| One instance | 538.92 | 107.74 | 0.41 |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz.
API timings use a persistent Wasm singleton and exclude peer synchronization, codec probes and explicit JS process garbage collection. Memory is sampled from one separately hydrated owner in a fresh isolated runtime. Load includes MessagePack decoding and construction. Gossip sizes include actual messages and acknowledgements, encoded individually. Memory includes native allocations and JS containers, including Footage array slots; referenced application data is excluded, while Text includes its UTF-16 content.
[Full lifecycle results](benchmark/.results/map-lifecycle.md) · [Throughput results](benchmark/.results/map-throughput.md).
