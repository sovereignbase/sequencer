20 December 2026, 16:35 UTC · Local run

Application validation: **disabled**. Attachments: **disabled**. batchFor: **disabled**.
Acknowledged compaction and checkpoint recreation: **enabled**. 3 runs; arithmetic means.

The axis counts visible workload Strips or Map entries. Headers also show visible Frames and retained snapshot Insertions.

**↑ Scale up**

#### Average throughput during editing to checkpoint (Hz)

| Method / measurement | 0 entries<br>0 Frames<br>0 retained Insertions<br>0 edits since recreation | 1,000 entries<br>1,000 Frames<br>1,000 retained Insertions<br>7,000 edits since recreation | 5,000 entries<br>5,000 Frames<br>5,000 retained Insertions<br>28,000 edits since recreation | 6,000 entries<br>6,000 Frames<br>6,000 retained Insertions<br>7,000 edits since recreation |
| --- | ---: | ---: | ---: | ---: |
| apply.insert | — | 171 kHz | 229 kHz | 235 kHz |
| apply.remove | — | 150 kHz | 205 kHz | 213 kHz |
| apply.replace | — | 121 kHz | 139 kHz | 146 kHz |
| frame.random | — | 626 kHz | 860 kHz | 890 kHz |
| insert | — | 193 kHz | 211 kHz | 226 kHz |
| insert.random | — | 209 kHz | 254 kHz | 267 kHz |
| remove.random | — | 170 kHz | 191 kHz | 205 kHz |
| replace.random | — | 173 kHz | 204 kHz | 213 kHz |

#### API throughput at checkpoint (Hz)

| Method / measurement | 0 entries<br>0 Frames<br>0 retained Insertions<br>0 edits since recreation | 1,000 entries<br>1,000 Frames<br>1,000 retained Insertions<br>7,000 edits since recreation | 5,000 entries<br>5,000 Frames<br>5,000 retained Insertions<br>28,000 edits since recreation | 6,000 entries<br>6,000 Frames<br>6,000 retained Insertions<br>7,000 edits since recreation |
| --- | ---: | ---: | ---: | ---: |
| project | 32.2 kHz | 2.89 kHz | 629 Hz | 646 Hz |
| sequence | 119 kHz | 1.32 kHz | 292 Hz | 741 Hz |
| footage | 403 kHz | 6.38 kHz | 1.62 kHz | 3.6 kHz |

#### Codec throughput at checkpoint (Hz)

| Method / measurement | 0 entries<br>0 Frames<br>0 retained Insertions<br>0 edits since recreation | 1,000 entries<br>1,000 Frames<br>1,000 retained Insertions<br>7,000 edits since recreation | 5,000 entries<br>5,000 Frames<br>5,000 retained Insertions<br>28,000 edits since recreation | 6,000 entries<br>6,000 Frames<br>6,000 retained Insertions<br>7,000 edits since recreation |
| --- | ---: | ---: | ---: | ---: |
| Sequence encode | 71.6 kHz | 3.37 kHz | 2.08 kHz | 2.25 kHz |
| Sequence decode | 130 kHz | 13.7 kHz | 6.86 kHz | 6.38 kHz |
| Sequence load | 22.3 kHz | 2.09 kHz | 539 Hz | 564 Hz |

#### Gossip and Sequence size

| Method / measurement | 0 entries<br>0 Frames<br>0 retained Insertions<br>0 edits since recreation | 1,000 entries<br>1,000 Frames<br>1,000 retained Insertions<br>7,000 edits since recreation | 5,000 entries<br>5,000 Frames<br>5,000 retained Insertions<br>28,000 edits since recreation | 6,000 entries<br>6,000 Frames<br>6,000 retained Insertions<br>7,000 edits since recreation |
| --- | ---: | ---: | ---: | ---: |
| Sequence Cues | 8 B | 5.43 kB | 29.5 kB | 34.7 kB |
| Sequence MessagePack | 36 B | 11 kB | 59.1 kB | 70.3 kB |
| Sequence MessagePack + gzip | 56 B | 7.63 kB | 37.8 kB | 46.7 kB |
| Mean Gossip Cues | — | 13.4 B | 13.8 B | 13.8 B |
| Mean Gossip MessagePack | — | 44.5 B | 45.5 B | 45.5 B |
| Mean Gossip MessagePack + gzip | — | 65.5 B | 66.6 B | 66.6 B |

#### Estimated library memory

| Method / measurement | 0 entries<br>0 Frames<br>0 retained Insertions<br>0 edits since recreation | 1,000 entries<br>1,000 Frames<br>1,000 retained Insertions<br>7,000 edits since recreation | 5,000 entries<br>5,000 Frames<br>5,000 retained Insertions<br>28,000 edits since recreation | 6,000 entries<br>6,000 Frames<br>6,000 retained Insertions<br>7,000 edits since recreation |
| --- | ---: | ---: | ---: | ---: |
| One instance | 408 B | 111 kB | 554 kB | 632 kB |

**↓ Scale down**

#### Average throughput during editing to checkpoint (Hz)

| Method / measurement | 5,000 entries<br>5,000 Frames<br>5,000 retained Insertions<br>7,000 edits since recreation | 1,000 entries<br>1,000 Frames<br>1,000 retained Insertions<br>28,000 edits since recreation | 0 entries<br>0 Frames<br>0 retained Insertions<br>6,994 edits since recreation |
| --- | ---: | ---: | ---: |
| apply.insert | 287 kHz | 311 kHz | 313 kHz |
| apply.remove | 278 kHz | 285 kHz | 289 kHz |
| apply.replace | 206 kHz | 208 kHz | 209 kHz |
| frame.random | 1.3 MHz | 1.28 MHz | 1.26 MHz |
| insert.random | 353 kHz | 368 kHz | 355 kHz |
| remove | 284 kHz | 333 kHz | 342 kHz |
| remove.random | 353 kHz | 336 kHz | 337 kHz |
| replace.random | 269 kHz | 264 kHz | 271 kHz |

#### API throughput at checkpoint (Hz)

| Method / measurement | 5,000 entries<br>5,000 Frames<br>5,000 retained Insertions<br>7,000 edits since recreation | 1,000 entries<br>1,000 Frames<br>1,000 retained Insertions<br>28,000 edits since recreation | 0 entries<br>0 Frames<br>0 retained Insertions<br>6,994 edits since recreation |
| --- | ---: | ---: | ---: |
| project | 734 Hz | 3.14 kHz | 41.3 kHz |
| sequence | 772 Hz | 415 Hz | 1.97 kHz |
| footage | 4.67 kHz | 8.88 kHz | 245 kHz |

#### Codec throughput at checkpoint (Hz)

| Method / measurement | 5,000 entries<br>5,000 Frames<br>5,000 retained Insertions<br>7,000 edits since recreation | 1,000 entries<br>1,000 Frames<br>1,000 retained Insertions<br>28,000 edits since recreation | 0 entries<br>0 Frames<br>0 retained Insertions<br>6,994 edits since recreation |
| --- | ---: | ---: | ---: |
| Sequence encode | 2.77 kHz | 6.29 kHz | 232 kHz |
| Sequence decode | 7.62 kHz | 15.3 kHz | 419 kHz |
| Sequence load | 518 Hz | 1.45 kHz | 11.7 kHz |

#### Gossip and Sequence size

| Method / measurement | 5,000 entries<br>5,000 Frames<br>5,000 retained Insertions<br>7,000 edits since recreation | 1,000 entries<br>1,000 Frames<br>1,000 retained Insertions<br>28,000 edits since recreation | 0 entries<br>0 Frames<br>0 retained Insertions<br>6,994 edits since recreation |
| --- | ---: | ---: | ---: |
| Sequence Cues | 28.5 kB | 5.24 kB | 9 B |
| Sequence MessagePack | 58.2 kB | 11.2 kB | 37 B |
| Sequence MessagePack + gzip | 37.5 kB | 7.62 kB | 58 B |
| Mean Gossip Cues | 13.1 B | 13.5 B | 13.4 B |
| Mean Gossip MessagePack | 44.1 B | 44.5 B | 44.4 B |
| Mean Gossip MessagePack + gzip | 65.3 B | 66 B | 65.9 B |

#### Estimated library memory

| Method / measurement | 5,000 entries<br>5,000 Frames<br>5,000 retained Insertions<br>7,000 edits since recreation | 1,000 entries<br>1,000 Frames<br>1,000 retained Insertions<br>28,000 edits since recreation | 0 entries<br>0 Frames<br>0 retained Insertions<br>6,994 edits since recreation |
| --- | ---: | ---: | ---: |
| One instance | 553 kB | 111 kB | 416 B |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz.
API timings use a persistent Wasm singleton and exclude peer synchronization, codec probes and explicit JS process garbage collection. Memory is sampled from one separately hydrated owner in a fresh isolated runtime. Load includes MessagePack decoding and construction. Gossip sizes include actual messages and acknowledgements, encoded individually. Memory includes native allocations and JS containers, including Footage array slots; referenced application data is excluded, while Text includes its UTF-16 content.
[Full lifecycle results](benchmark/.results/map-lifecycle.md) · [Throughput results](benchmark/.results/map-throughput.md).
