20 December 2026, 16:36 UTC · Local run

Application validation: **disabled**. Attachments: **disabled**. batchFor: **disabled**.
Acknowledged compaction and checkpoint recreation: **enabled**. 3 runs; arithmetic means.

The axis counts edits. Tuple capacity and Value capacity stay fixed; history grows between checkpoint recreations. Frames mean Projection.length, including empty fixed Tuple indices.

#### Capacity: 2

**Editing history**

#### Average throughput during editing to checkpoint (Hz)

| Method / measurement | 0 edits<br>2 Frames<br>2 retained Insertions<br>0 edits since recreation | 1,000 edits<br>2 Frames<br>1 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>2 Frames<br>2 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>2 Frames<br>1 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>2 Frames<br>2 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>2 Frames<br>2 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>2 Frames<br>1 retained Insertions<br>5,000 edits since recreation |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| apply.insert | — | 161 kHz | 151 kHz | 176 kHz | 202 kHz | 222 kHz | 234 kHz |
| apply.remove | — | 121 kHz | 115 kHz | 136 kHz | 147 kHz | 159 kHz | 168 kHz |
| apply.replace | — | 85.5 kHz | 82.9 kHz | 97.1 kHz | 111 kHz | 120 kHz | 127 kHz |
| frame.random | — | 761 kHz | 788 kHz | 819 kHz | 1 MHz | 1.19 MHz | 1.34 MHz |
| insert.random | — | 177 kHz | 175 kHz | 175 kHz | 209 kHz | 233 kHz | 257 kHz |
| remove.random | — | 118 kHz | 125 kHz | 133 kHz | 153 kHz | 170 kHz | 181 kHz |
| replace.random | — | 111 kHz | 113 kHz | 121 kHz | 139 kHz | 153 kHz | 164 kHz |

#### API throughput at checkpoint (Hz)

| Method / measurement | 0 edits<br>2 Frames<br>2 retained Insertions<br>0 edits since recreation | 1,000 edits<br>2 Frames<br>1 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>2 Frames<br>2 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>2 Frames<br>1 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>2 Frames<br>2 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>2 Frames<br>2 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>2 Frames<br>1 retained Insertions<br>5,000 edits since recreation |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| project | 26.5 kHz | 30.9 kHz | 29.5 kHz | 29.4 kHz | 36.7 kHz | 33.9 kHz | 37.9 kHz |
| sequence | 53.5 kHz | 9.44 kHz | 2.56 kHz | 2.15 kHz | 2.39 kHz | 2.33 kHz | 2.59 kHz |
| footage | 142 kHz | 420 kHz | 368 kHz | 509 kHz | 482 kHz | 517 kHz | 543 kHz |

#### Codec throughput at checkpoint (Hz)

| Method / measurement | 0 edits<br>2 Frames<br>2 retained Insertions<br>0 edits since recreation | 1,000 edits<br>2 Frames<br>1 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>2 Frames<br>2 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>2 Frames<br>1 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>2 Frames<br>2 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>2 Frames<br>2 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>2 Frames<br>1 retained Insertions<br>5,000 edits since recreation |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Sequence encode | 62 kHz | 182 kHz | 152 kHz | 129 kHz | 175 kHz | 146 kHz | 217 kHz |
| Sequence decode | 98.9 kHz | 293 kHz | 282 kHz | 223 kHz | 285 kHz | 301 kHz | 400 kHz |
| Sequence load | 16.2 kHz | 11 kHz | 8.83 kHz | 7.17 kHz | 11.1 kHz | 10 kHz | 11.4 kHz |

#### Gossip and Sequence size

| Method / measurement | 0 edits<br>2 Frames<br>2 retained Insertions<br>0 edits since recreation | 1,000 edits<br>2 Frames<br>1 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>2 Frames<br>2 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>2 Frames<br>1 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>2 Frames<br>2 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>2 Frames<br>2 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>2 Frames<br>1 retained Insertions<br>5,000 edits since recreation |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Sequence Cues | 16 B | 16 B | 25 B | 16 B | 19 B | 25 B | 16 B |
| Sequence MessagePack | 45 B | 46 B | 58 B | 46 B | 52 B | 58 B | 46 B |
| Sequence MessagePack + gzip | 65.7 B | 67 B | 79 B | 67 B | 73 B | 79 B | 67 B |
| Mean Gossip Cues | — | 11.8 B | 11.9 B | 11.9 B | 11.9 B | 11.9 B | 11.9 B |
| Mean Gossip MessagePack | — | 40.4 B | 40.7 B | 40.7 B | 40.7 B | 40.7 B | 40.7 B |
| Mean Gossip MessagePack + gzip | — | 60.8 B | 61 B | 61.1 B | 61.1 B | 61.1 B | 61.1 B |

#### Estimated library memory

| Method / measurement | 0 edits<br>2 Frames<br>2 retained Insertions<br>0 edits since recreation | 1,000 edits<br>2 Frames<br>1 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>2 Frames<br>2 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>2 Frames<br>1 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>2 Frames<br>2 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>2 Frames<br>2 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>2 Frames<br>1 retained Insertions<br>5,000 edits since recreation |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| One instance | 680 B | 600 B | 712 B | 600 B | 688 B | 712 B | 600 B |

#### Capacity: 4

**Editing history**

#### Average throughput during editing to checkpoint (Hz)

| Method / measurement | 0 edits<br>4 Frames<br>4 retained Insertions<br>0 edits since recreation | 1,000 edits<br>4 Frames<br>3 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>4 Frames<br>4 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>4 Frames<br>3 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>4 Frames<br>4 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>4 Frames<br>4 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>4 Frames<br>3 retained Insertions<br>5,000 edits since recreation |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| apply.insert | — | 212 kHz | 221 kHz | 238 kHz | 260 kHz | 275 kHz | 285 kHz |
| apply.remove | — | 142 kHz | 166 kHz | 181 kHz | 189 kHz | 184 kHz | 193 kHz |
| apply.replace | — | 115 kHz | 123 kHz | 130 kHz | 142 kHz | 149 kHz | 153 kHz |
| frame.random | — | 963 kHz | 1.27 MHz | 1.11 MHz | 1.24 MHz | 1.41 MHz | 1.54 MHz |
| insert.random | — | 176 kHz | 229 kHz | 191 kHz | 214 kHz | 227 kHz | 242 kHz |
| remove.random | — | 117 kHz | 163 kHz | 167 kHz | 180 kHz | 189 kHz | 199 kHz |
| replace.random | — | 140 kHz | 150 kHz | 141 kHz | 147 kHz | 155 kHz | 163 kHz |

#### API throughput at checkpoint (Hz)

| Method / measurement | 0 edits<br>4 Frames<br>4 retained Insertions<br>0 edits since recreation | 1,000 edits<br>4 Frames<br>3 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>4 Frames<br>4 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>4 Frames<br>3 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>4 Frames<br>4 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>4 Frames<br>4 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>4 Frames<br>3 retained Insertions<br>5,000 edits since recreation |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| project | 34.5 kHz | 39 kHz | 34.9 kHz | 31 kHz | 39.3 kHz | 38.7 kHz | 33.8 kHz |
| sequence | 83.5 kHz | 11.1 kHz | 3.03 kHz | 2.51 kHz | 2.44 kHz | 2.5 kHz | 2.39 kHz |
| footage | 232 kHz | 420 kHz | 443 kHz | 495 kHz | 512 kHz | 508 kHz | 434 kHz |

#### Codec throughput at checkpoint (Hz)

| Method / measurement | 0 edits<br>4 Frames<br>4 retained Insertions<br>0 edits since recreation | 1,000 edits<br>4 Frames<br>3 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>4 Frames<br>4 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>4 Frames<br>3 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>4 Frames<br>4 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>4 Frames<br>4 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>4 Frames<br>3 retained Insertions<br>5,000 edits since recreation |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Sequence encode | 92.7 kHz | 224 kHz | 185 kHz | 153 kHz | 185 kHz | 201 kHz | 144 kHz |
| Sequence decode | 155 kHz | 319 kHz | 308 kHz | 292 kHz | 376 kHz | 383 kHz | 253 kHz |
| Sequence load | 23.3 kHz | 14.3 kHz | 10.1 kHz | 9.97 kHz | 10.6 kHz | 9.91 kHz | 8.35 kHz |

#### Gossip and Sequence size

| Method / measurement | 0 edits<br>4 Frames<br>4 retained Insertions<br>0 edits since recreation | 1,000 edits<br>4 Frames<br>3 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>4 Frames<br>4 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>4 Frames<br>3 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>4 Frames<br>4 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>4 Frames<br>4 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>4 Frames<br>3 retained Insertions<br>5,000 edits since recreation |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Sequence Cues | 22 B | 23 B | 33 B | 23 B | 27 B | 33 B | 23 B |
| Sequence MessagePack | 53 B | 59 B | 72 B | 59 B | 66 B | 72 B | 59 B |
| Sequence MessagePack + gzip | 73.3 B | 80 B | 93.7 B | 80 B | 89 B | 93.7 B | 80 B |
| Mean Gossip Cues | — | 12 B | 12.1 B | 12.1 B | 12.1 B | 12.1 B | 12.1 B |
| Mean Gossip MessagePack | — | 40.6 B | 40.9 B | 40.9 B | 40.9 B | 40.9 B | 40.9 B |
| Mean Gossip MessagePack + gzip | — | 60.9 B | 61.1 B | 61.2 B | 61.3 B | 61.3 B | 61.3 B |

#### Estimated library memory

| Method / measurement | 0 edits<br>4 Frames<br>4 retained Insertions<br>0 edits since recreation | 1,000 edits<br>4 Frames<br>3 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>4 Frames<br>4 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>4 Frames<br>3 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>4 Frames<br>4 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>4 Frames<br>4 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>4 Frames<br>3 retained Insertions<br>5,000 edits since recreation |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| One instance | 864 B | 760 B | 896 B | 760 B | 872 B | 896 B | 760 B |

#### Capacity: 8

**Editing history**

#### Average throughput during editing to checkpoint (Hz)

| Method / measurement | 0 edits<br>8 Frames<br>8 retained Insertions<br>0 edits since recreation | 1,000 edits<br>8 Frames<br>7 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>8 Frames<br>8 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>8 Frames<br>7 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>8 Frames<br>8 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>8 Frames<br>8 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>8 Frames<br>7 retained Insertions<br>5,000 edits since recreation |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| apply.insert | — | 197 kHz | 155 kHz | 187 kHz | 213 kHz | 230 kHz | 242 kHz |
| apply.remove | — | 156 kHz | 123 kHz | 147 kHz | 166 kHz | 174 kHz | 182 kHz |
| apply.replace | — | 91.4 kHz | 75.6 kHz | 96.4 kHz | 108 kHz | 120 kHz | 127 kHz |
| frame.random | — | 896 kHz | 895 kHz | 892 kHz | 1.02 MHz | 1.18 MHz | 1.31 MHz |
| insert.random | — | 212 kHz | 180 kHz | 194 kHz | 224 kHz | 242 kHz | 264 kHz |
| remove.random | — | 130 kHz | 134 kHz | 149 kHz | 172 kHz | 187 kHz | 199 kHz |
| replace.random | — | 139 kHz | 122 kHz | 128 kHz | 146 kHz | 150 kHz | 154 kHz |

#### API throughput at checkpoint (Hz)

| Method / measurement | 0 edits<br>8 Frames<br>8 retained Insertions<br>0 edits since recreation | 1,000 edits<br>8 Frames<br>7 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>8 Frames<br>8 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>8 Frames<br>7 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>8 Frames<br>8 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>8 Frames<br>8 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>8 Frames<br>7 retained Insertions<br>5,000 edits since recreation |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| project | 21 kHz | 35.2 kHz | 31.6 kHz | 33.3 kHz | 36 kHz | 34.3 kHz | 37.2 kHz |
| sequence | 63.5 kHz | 10.5 kHz | 2.75 kHz | 2.53 kHz | 2.48 kHz | 2.33 kHz | 2.67 kHz |
| footage | 137 kHz | 449 kHz | 364 kHz | 428 kHz | 451 kHz | 432 kHz | 433 kHz |

#### Codec throughput at checkpoint (Hz)

| Method / measurement | 0 edits<br>8 Frames<br>8 retained Insertions<br>0 edits since recreation | 1,000 edits<br>8 Frames<br>7 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>8 Frames<br>8 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>8 Frames<br>7 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>8 Frames<br>8 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>8 Frames<br>8 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>8 Frames<br>7 retained Insertions<br>5,000 edits since recreation |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Sequence encode | 74 kHz | 222 kHz | 155 kHz | 171 kHz | 192 kHz | 183 kHz | 210 kHz |
| Sequence decode | 128 kHz | 356 kHz | 257 kHz | 314 kHz | 348 kHz | 342 kHz | 385 kHz |
| Sequence load | 20 kHz | 12.6 kHz | 9.1 kHz | 10.3 kHz | 10.7 kHz | 9.12 kHz | 10.4 kHz |

#### Gossip and Sequence size

| Method / measurement | 0 edits<br>8 Frames<br>8 retained Insertions<br>0 edits since recreation | 1,000 edits<br>8 Frames<br>7 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>8 Frames<br>8 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>8 Frames<br>7 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>8 Frames<br>8 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>8 Frames<br>8 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>8 Frames<br>7 retained Insertions<br>5,000 edits since recreation |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Sequence Cues | 34 B | 39 B | 49 B | 39 B | 43 B | 49 B | 39 B |
| Sequence MessagePack | 69 B | 87 B | 100 B | 87 B | 94 B | 100 B | 87 B |
| Sequence MessagePack + gzip | 89.7 B | 110 B | 123 B | 110 B | 117 B | 123 B | 110 B |
| Mean Gossip Cues | — | 12.1 B | 12.2 B | 12.2 B | 12.2 B | 12.2 B | 12.2 B |
| Mean Gossip MessagePack | — | 40.7 B | 41 B | 41 B | 41 B | 41 B | 41 B |
| Mean Gossip MessagePack + gzip | — | 61 B | 61.4 B | 61.4 B | 61.4 B | 61.4 B | 61.4 B |

#### Estimated library memory

| Method / measurement | 0 edits<br>8 Frames<br>8 retained Insertions<br>0 edits since recreation | 1,000 edits<br>8 Frames<br>7 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>8 Frames<br>8 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>8 Frames<br>7 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>8 Frames<br>8 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>8 Frames<br>8 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>8 Frames<br>7 retained Insertions<br>5,000 edits since recreation |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| One instance | 1.23 kB | 1.18 kB | 1.26 kB | 1.18 kB | 1.24 kB | 1.26 kB | 1.18 kB |

#### Capacity: 100

**Editing history**

#### Average throughput during editing to checkpoint (Hz)

| Method / measurement | 0 edits<br>100 Frames<br>100 retained Insertions<br>0 edits since recreation | 1,000 edits<br>100 Frames<br>99 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>100 Frames<br>100 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>100 Frames<br>99 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>100 Frames<br>100 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>100 Frames<br>100 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>100 Frames<br>99 retained Insertions<br>5,000 edits since recreation |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| apply.insert | — | 195 kHz | 200 kHz | 232 kHz | 258 kHz | 267 kHz | 280 kHz |
| apply.remove | — | 152 kHz | 157 kHz | 181 kHz | 198 kHz | 200 kHz | 207 kHz |
| apply.replace | — | 107 kHz | 109 kHz | 114 kHz | 129 kHz | 133 kHz | 141 kHz |
| frame.random | — | 890 kHz | 1.21 MHz | 1.21 MHz | 1.38 MHz | 1.45 MHz | 1.57 MHz |
| insert.random | — | 209 kHz | 236 kHz | 205 kHz | 230 kHz | 242 kHz | 262 kHz |
| remove.random | — | 123 kHz | 161 kHz | 175 kHz | 191 kHz | 194 kHz | 205 kHz |
| replace.random | — | 136 kHz | 127 kHz | 142 kHz | 154 kHz | 160 kHz | 170 kHz |

#### API throughput at checkpoint (Hz)

| Method / measurement | 0 edits<br>100 Frames<br>100 retained Insertions<br>0 edits since recreation | 1,000 edits<br>100 Frames<br>99 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>100 Frames<br>100 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>100 Frames<br>99 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>100 Frames<br>100 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>100 Frames<br>100 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>100 Frames<br>99 retained Insertions<br>5,000 edits since recreation |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| project | 15.8 kHz | 25.3 kHz | 20.6 kHz | 17.8 kHz | 21.8 kHz | 26.4 kHz | 25.8 kHz |
| sequence | 21 kHz | 8.82 kHz | 2.9 kHz | 2.29 kHz | 1.89 kHz | 2.5 kHz | 2.58 kHz |
| footage | 65.1 kHz | 140 kHz | 136 kHz | 126 kHz | 138 kHz | 172 kHz | 177 kHz |

#### Codec throughput at checkpoint (Hz)

| Method / measurement | 0 edits<br>100 Frames<br>100 retained Insertions<br>0 edits since recreation | 1,000 edits<br>100 Frames<br>99 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>100 Frames<br>100 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>100 Frames<br>99 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>100 Frames<br>100 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>100 Frames<br>100 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>100 Frames<br>99 retained Insertions<br>5,000 edits since recreation |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Sequence encode | 38.4 kHz | 97.9 kHz | 107 kHz | 86.1 kHz | 89.5 kHz | 128 kHz | 129 kHz |
| Sequence decode | 15.7 kHz | 130 kHz | 105 kHz | 102 kHz | 92.9 kHz | 130 kHz | 142 kHz |
| Sequence load | 6.47 kHz | 11.8 kHz | 8.14 kHz | 8.25 kHz | 7.14 kHz | 9.01 kHz | 10 kHz |

#### Gossip and Sequence size

| Method / measurement | 0 edits<br>100 Frames<br>100 retained Insertions<br>0 edits since recreation | 1,000 edits<br>100 Frames<br>99 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>100 Frames<br>100 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>100 Frames<br>99 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>100 Frames<br>100 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>100 Frames<br>100 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>100 Frames<br>99 retained Insertions<br>5,000 edits since recreation |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Sequence Cues | 310 B | 390 B | 417 B | 407 B | 411 B | 417 B | 407 B |
| Sequence MessagePack | 440 B | 648 B | 747 B | 734 B | 741 B | 747 B | 734 B |
| Sequence MessagePack + gzip | 348 B | 531 B | 609 B | 581 B | 587 B | 593 B | 582 B |
| Mean Gossip Cues | — | 12.1 B | 12.3 B | 12.3 B | 12.3 B | 12.3 B | 12.3 B |
| Mean Gossip MessagePack | — | 40.9 B | 41.1 B | 41.1 B | 41.1 B | 41.1 B | 41.1 B |
| Mean Gossip MessagePack + gzip | — | 61.1 B | 61.4 B | 61.5 B | 61.5 B | 61.5 B | 61.5 B |

#### Estimated library memory

| Method / measurement | 0 edits<br>100 Frames<br>100 retained Insertions<br>0 edits since recreation | 1,000 edits<br>100 Frames<br>99 retained Insertions<br>1,000 edits since recreation | 5,000 edits<br>100 Frames<br>100 retained Insertions<br>4,000 edits since recreation | 10,000 edits<br>100 Frames<br>99 retained Insertions<br>5,000 edits since recreation | 15,000 edits<br>100 Frames<br>100 retained Insertions<br>5,000 edits since recreation | 20,000 edits<br>100 Frames<br>100 retained Insertions<br>5,000 edits since recreation | 25,000 edits<br>100 Frames<br>99 retained Insertions<br>5,000 edits since recreation |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| One instance | 10.3 kB | 10.3 kB | 10.4 kB | 10.3 kB | 10.4 kB | 10.4 kB | 10.3 kB |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz.
API timings use a persistent Wasm singleton and exclude peer synchronization, codec probes and explicit JS process garbage collection. Memory is sampled from one separately hydrated owner in a fresh isolated runtime. Load includes MessagePack decoding and construction. Gossip sizes include actual messages and acknowledgements, encoded individually. Memory includes native allocations and JS containers, including Footage array slots; referenced application data is excluded, while Text includes its UTF-16 content.
[Full lifecycle results](benchmark/.results/tuple-lifecycle.md) · [Throughput results](benchmark/.results/tuple-throughput.md).
