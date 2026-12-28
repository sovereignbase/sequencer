20 December 2026, 16:28 UTC · Local run

Application validation: **disabled**. Attachments: **disabled**. batchFor: **disabled**.
Acknowledged compaction and checkpoint recreation: **enabled**. 3 runs; arithmetic means.

The axis counts visible workload Strips or Map entries. Headers also show visible Frames and retained snapshot Insertions.

**↑ Scale up**

#### Average throughput during editing to checkpoint (Hz)

| Method / measurement | 1,000 Strips<br>50,014 Frames<br>1,000 retained Insertions<br>11,000 edits since recreation | 5,000 Strips<br>250,713 Frames<br>5,000 retained Insertions<br>44,000 edits since recreation | 10,000 Strips<br>504,975 Frames<br>10,000 retained Insertions<br>55,000 edits since recreation | 15,000 Strips<br>756,985 Frames<br>15,000 retained Insertions<br>55,000 edits since recreation | 20,000 Strips<br>1,010,696 Frames<br>20,000 retained Insertions<br>55,000 edits since recreation | 25,000 Strips<br>1,263,188 Frames<br>25,000 retained Insertions<br>55,000 edits since recreation |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| apply.insert | 172 kHz | 207 kHz | 209 kHz | 210 kHz | 207 kHz | 205 kHz |
| apply.remove | 143 kHz | 169 kHz | 172 kHz | 174 kHz | 172 kHz | 170 kHz |
| apply.replace | 99.6 kHz | 129 kHz | 130 kHz | 131 kHz | 130 kHz | 129 kHz |
| frame.head | 2.62 MHz | 3.33 MHz | 3.48 MHz | 3.46 MHz | 3.39 MHz | 3.31 MHz |
| frame.middle | 352 kHz | 532 kHz | 557 kHz | 545 kHz | 521 kHz | 507 kHz |
| frame.random | 717 kHz | 685 kHz | 653 kHz | 648 kHz | 646 kHz | 650 kHz |
| frame.sameIndex | 1.61 MHz | 1.08 MHz | 979 kHz | 961 kHz | 940 kHz | 932 kHz |
| frame.tail | 1.98 MHz | 3.63 MHz | 4.05 MHz | 4.09 MHz | 4.09 MHz | 4.07 MHz |
| insert.head | 204 kHz | 270 kHz | 302 kHz | 316 kHz | 318 kHz | 318 kHz |
| insert.middle | 192 kHz | 264 kHz | 289 kHz | 269 kHz | 274 kHz | 270 kHz |
| insert.random | 161 kHz | 207 kHz | 211 kHz | 216 kHz | 216 kHz | 214 kHz |
| insert.sameIndex | 218 kHz | 311 kHz | 335 kHz | 347 kHz | 348 kHz | 346 kHz |
| insert.tail | 209 kHz | 299 kHz | 313 kHz | 329 kHz | 331 kHz | 327 kHz |
| remove.head | 170 kHz | 225 kHz | 213 kHz | 230 kHz | 237 kHz | 240 kHz |
| remove.middle | 155 kHz | 212 kHz | 222 kHz | 235 kHz | 241 kHz | 239 kHz |
| remove.random | 154 kHz | 186 kHz | 173 kHz | 184 kHz | 187 kHz | 189 kHz |
| remove.sameIndex | 173 kHz | 239 kHz | 250 kHz | 259 kHz | 269 kHz | 271 kHz |
| remove.tail | 123 kHz | 184 kHz | 202 kHz | 218 kHz | 227 kHz | 230 kHz |
| replace.head | 127 kHz | 173 kHz | 188 kHz | 194 kHz | 196 kHz | 192 kHz |
| replace.middle | 139 kHz | 188 kHz | 199 kHz | 201 kHz | 200 kHz | 197 kHz |
| replace.random | 118 kHz | 154 kHz | 160 kHz | 164 kHz | 162 kHz | 161 kHz |
| replace.sameIndex | 147 kHz | 189 kHz | 197 kHz | 199 kHz | 199 kHz | 198 kHz |
| replace.tail | 133 kHz | 193 kHz | 204 kHz | 207 kHz | 205 kHz | 204 kHz |

#### API throughput at checkpoint (Hz)

| Method / measurement | 1,000 Strips<br>50,014 Frames<br>1,000 retained Insertions<br>11,000 edits since recreation | 5,000 Strips<br>250,713 Frames<br>5,000 retained Insertions<br>44,000 edits since recreation | 10,000 Strips<br>504,975 Frames<br>10,000 retained Insertions<br>55,000 edits since recreation | 15,000 Strips<br>756,985 Frames<br>15,000 retained Insertions<br>55,000 edits since recreation | 20,000 Strips<br>1,010,696 Frames<br>20,000 retained Insertions<br>55,000 edits since recreation | 25,000 Strips<br>1,263,188 Frames<br>25,000 retained Insertions<br>55,000 edits since recreation |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| project | 4.97 kHz | 1.14 kHz | 640 Hz | 383 Hz | 303 Hz | 252 Hz |
| sequence | 662 Hz | 150 Hz | 86.5 Hz | 61 Hz | 41 Hz | 36.5 Hz |
| footage | 1.29 kHz | 301 Hz | 166 Hz | 109 Hz | 94.3 Hz | 77.2 Hz |

#### Codec throughput at checkpoint (Hz)

| Method / measurement | 1,000 Strips<br>50,014 Frames<br>1,000 retained Insertions<br>11,000 edits since recreation | 5,000 Strips<br>250,713 Frames<br>5,000 retained Insertions<br>44,000 edits since recreation | 10,000 Strips<br>504,975 Frames<br>10,000 retained Insertions<br>55,000 edits since recreation | 15,000 Strips<br>756,985 Frames<br>15,000 retained Insertions<br>55,000 edits since recreation | 20,000 Strips<br>1,010,696 Frames<br>20,000 retained Insertions<br>55,000 edits since recreation | 25,000 Strips<br>1,263,188 Frames<br>25,000 retained Insertions<br>55,000 edits since recreation |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Sequence encode | 186 Hz | 83.9 Hz | 41.1 Hz | 27.1 Hz | 21.9 Hz | 17 Hz |
| Sequence decode | 180 Hz | 94 Hz | 75.9 Hz | 57.1 Hz | 45.7 Hz | 42.5 Hz |
| Sequence load | 175 Hz | 93.2 Hz | 71.6 Hz | 50.8 Hz | 41.2 Hz | 36.3 Hz |

#### Gossip and Sequence size

| Method / measurement | 1,000 Strips<br>50,014 Frames<br>1,000 retained Insertions<br>11,000 edits since recreation | 5,000 Strips<br>250,713 Frames<br>5,000 retained Insertions<br>44,000 edits since recreation | 10,000 Strips<br>504,975 Frames<br>10,000 retained Insertions<br>55,000 edits since recreation | 15,000 Strips<br>756,985 Frames<br>15,000 retained Insertions<br>55,000 edits since recreation | 20,000 Strips<br>1,010,696 Frames<br>20,000 retained Insertions<br>55,000 edits since recreation | 25,000 Strips<br>1,263,188 Frames<br>25,000 retained Insertions<br>55,000 edits since recreation |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Sequence Cues | 6.78 kB | 35.2 kB | 71.1 kB | 109 kB | 148 kB | 188 kB |
| Sequence MessagePack | 157 kB | 787 kB | 2.46 MB | 3.87 MB | 5.19 MB | 6.5 MB |
| Sequence MessagePack + gzip | 9.63 kB | 47.4 kB | 101 kB | 153 kB | 203 kB | 256 kB |
| Mean Gossip Cues | 18.7 B | 18.9 B | 19 B | 19 B | 19 B | 19 B |
| Mean Gossip MessagePack | 118 B | 119 B | 136 B | 146 B | 152 B | 155 B |
| Mean Gossip MessagePack + gzip | 70.1 B | 70.4 B | 71 B | 71.3 B | 71.5 B | 71.6 B |

#### Estimated library memory

| Method / measurement | 1,000 Strips<br>50,014 Frames<br>1,000 retained Insertions<br>11,000 edits since recreation | 5,000 Strips<br>250,713 Frames<br>5,000 retained Insertions<br>44,000 edits since recreation | 10,000 Strips<br>504,975 Frames<br>10,000 retained Insertions<br>55,000 edits since recreation | 15,000 Strips<br>756,985 Frames<br>15,000 retained Insertions<br>55,000 edits since recreation | 20,000 Strips<br>1,010,696 Frames<br>20,000 retained Insertions<br>55,000 edits since recreation | 25,000 Strips<br>1,263,188 Frames<br>25,000 retained Insertions<br>55,000 edits since recreation |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| One instance | 571 kB | 2.83 MB | 5.69 MB | 8.62 MB | 11.4 MB | 14.5 MB |

**↓ Scale down**

#### Average throughput during editing to checkpoint (Hz)

| Method / measurement | 20,000 Strips<br>1,014,997 Frames<br>20,000 retained Insertions<br>55,000 edits since recreation | 15,000 Strips<br>761,998 Frames<br>15,000 retained Insertions<br>55,000 edits since recreation | 10,000 Strips<br>506,840 Frames<br>10,000 retained Insertions<br>55,000 edits since recreation | 5,000 Strips<br>253,899 Frames<br>5,000 retained Insertions<br>55,000 edits since recreation | 1,000 Strips<br>49,873 Frames<br>1,000 retained Insertions<br>44,000 edits since recreation | 0 Strips<br>0 Frames<br>0 retained Insertions<br>11,000 edits since recreation |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| apply.insert | 221 kHz | 213 kHz | 211 kHz | 212 kHz | 214 kHz | 215 kHz |
| apply.remove | 146 kHz | 152 kHz | 157 kHz | 162 kHz | 165 kHz | 166 kHz |
| apply.replace | 135 kHz | 130 kHz | 130 kHz | 132 kHz | 133 kHz | 134 kHz |
| frame.head | 2.46 MHz | 2.36 MHz | 2.34 MHz | 2.38 MHz | 2.4 MHz | 2.42 MHz |
| frame.middle | 542 kHz | 502 kHz | 489 kHz | 498 kHz | 508 kHz | 513 kHz |
| frame.random | 716 kHz | 695 kHz | 681 kHz | 672 kHz | 669 kHz | 679 kHz |
| frame.sameIndex | 973 kHz | 937 kHz | 915 kHz | 925 kHz | 974 kHz | 992 kHz |
| frame.tail | 3.1 MHz | 2.96 MHz | 2.94 MHz | 2.94 MHz | 3.04 MHz | 3.06 MHz |
| insert.head | 326 kHz | 321 kHz | 322 kHz | 326 kHz | 331 kHz | 332 kHz |
| insert.middle | 298 kHz | 289 kHz | 290 kHz | 290 kHz | 296 kHz | 298 kHz |
| insert.random | 227 kHz | 216 kHz | 214 kHz | 211 kHz | 214 kHz | 216 kHz |
| insert.sameIndex | 349 kHz | 332 kHz | 327 kHz | 334 kHz | 341 kHz | 342 kHz |
| insert.tail | 346 kHz | 334 kHz | 329 kHz | 335 kHz | 341 kHz | 342 kHz |
| remove.head | 280 kHz | 264 kHz | 251 kHz | 258 kHz | 261 kHz | 261 kHz |
| remove.middle | 292 kHz | 278 kHz | 275 kHz | 279 kHz | 283 kHz | 284 kHz |
| remove.random | 233 kHz | 224 kHz | 222 kHz | 223 kHz | 225 kHz | 225 kHz |
| remove.sameIndex | 342 kHz | 322 kHz | 317 kHz | 322 kHz | 326 kHz | 326 kHz |
| remove.tail | 284 kHz | 270 kHz | 267 kHz | 270 kHz | 275 kHz | 276 kHz |
| replace.head | 191 kHz | 170 kHz | 176 kHz | 181 kHz | 186 kHz | 187 kHz |
| replace.middle | 208 kHz | 199 kHz | 197 kHz | 199 kHz | 203 kHz | 205 kHz |
| replace.random | 177 kHz | 168 kHz | 168 kHz | 170 kHz | 171 kHz | 173 kHz |
| replace.sameIndex | 216 kHz | 206 kHz | 204 kHz | 205 kHz | 208 kHz | 209 kHz |
| replace.tail | 121 kHz | 83.6 kHz | 64.5 kHz | 63.2 kHz | 69.5 kHz | 71.4 kHz |

#### API throughput at checkpoint (Hz)

| Method / measurement | 20,000 Strips<br>1,014,997 Frames<br>20,000 retained Insertions<br>55,000 edits since recreation | 15,000 Strips<br>761,998 Frames<br>15,000 retained Insertions<br>55,000 edits since recreation | 10,000 Strips<br>506,840 Frames<br>10,000 retained Insertions<br>55,000 edits since recreation | 5,000 Strips<br>253,899 Frames<br>5,000 retained Insertions<br>55,000 edits since recreation | 1,000 Strips<br>49,873 Frames<br>1,000 retained Insertions<br>44,000 edits since recreation | 0 Strips<br>0 Frames<br>0 retained Insertions<br>11,000 edits since recreation |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| project | 199 Hz | 408 Hz | 513 Hz | 1.03 kHz | 3.59 kHz | 26.9 kHz |
| sequence | 44.1 Hz | 67.6 Hz | 82.1 Hz | 114 Hz | 181 Hz | 8.71 kHz |
| footage | 104 Hz | 142 Hz | 194 Hz | 368 Hz | 1.25 kHz | 66.8 kHz |

#### Codec throughput at checkpoint (Hz)

| Method / measurement | 20,000 Strips<br>1,014,997 Frames<br>20,000 retained Insertions<br>55,000 edits since recreation | 15,000 Strips<br>761,998 Frames<br>15,000 retained Insertions<br>55,000 edits since recreation | 10,000 Strips<br>506,840 Frames<br>10,000 retained Insertions<br>55,000 edits since recreation | 5,000 Strips<br>253,899 Frames<br>5,000 retained Insertions<br>55,000 edits since recreation | 1,000 Strips<br>49,873 Frames<br>1,000 retained Insertions<br>44,000 edits since recreation | 0 Strips<br>0 Frames<br>0 retained Insertions<br>11,000 edits since recreation |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Sequence encode | 23.7 Hz | 29.4 Hz | 45.3 Hz | 80.4 Hz | 197 Hz | 10.4 kHz |
| Sequence decode | 46.6 Hz | 56.4 Hz | 72.5 Hz | 89.6 Hz | 185 Hz | 9.17 kHz |
| Sequence load | 38.4 Hz | 54.6 Hz | 64.5 Hz | 97.7 Hz | 176 Hz | 8.41 kHz |

#### Gossip and Sequence size

| Method / measurement | 20,000 Strips<br>1,014,997 Frames<br>20,000 retained Insertions<br>55,000 edits since recreation | 15,000 Strips<br>761,998 Frames<br>15,000 retained Insertions<br>55,000 edits since recreation | 10,000 Strips<br>506,840 Frames<br>10,000 retained Insertions<br>55,000 edits since recreation | 5,000 Strips<br>253,899 Frames<br>5,000 retained Insertions<br>55,000 edits since recreation | 1,000 Strips<br>49,873 Frames<br>1,000 retained Insertions<br>44,000 edits since recreation | 0 Strips<br>0 Frames<br>0 retained Insertions<br>11,000 edits since recreation |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Sequence Cues | 160 kB | 120 kB | 78.3 kB | 37.6 kB | 7.44 kB | 7 B |
| Sequence MessagePack | 5.23 MB | 3.93 MB | 2.61 MB | 1.31 MB | 257 kB | 34 B |
| Sequence MessagePack + gzip | 218 kB | 164 kB | 107 kB | 52.1 kB | 10.9 kB | 54 B |
| Mean Gossip Cues | 19 B | 19 B | 19 B | 19 B | 19 B | 19 B |
| Mean Gossip MessagePack | 154 B | 153 B | 152 B | 152 B | 152 B | 152 B |
| Mean Gossip MessagePack + gzip | 71.5 B | 71.5 B | 71.5 B | 71.4 B | 71.4 B | 71.4 B |

#### Estimated library memory

| Method / measurement | 20,000 Strips<br>1,014,997 Frames<br>20,000 retained Insertions<br>55,000 edits since recreation | 15,000 Strips<br>761,998 Frames<br>15,000 retained Insertions<br>55,000 edits since recreation | 10,000 Strips<br>506,840 Frames<br>10,000 retained Insertions<br>55,000 edits since recreation | 5,000 Strips<br>253,899 Frames<br>5,000 retained Insertions<br>55,000 edits since recreation | 1,000 Strips<br>49,873 Frames<br>1,000 retained Insertions<br>44,000 edits since recreation | 0 Strips<br>0 Frames<br>0 retained Insertions<br>11,000 edits since recreation |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| One instance | 11.4 MB | 8.67 MB | 5.72 MB | 2.86 MB | 571 kB | 320 B |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz.
API timings use a persistent Wasm singleton and exclude peer synchronization, codec probes and explicit JS process garbage collection. Memory is sampled from one separately hydrated owner in a fresh isolated runtime. Load includes MessagePack decoding and construction. Gossip sizes include actual messages and acknowledgements, encoded individually. Memory includes native allocations and JS containers, including Footage array slots; referenced application data is excluded, while Text includes its UTF-16 content.
[Full lifecycle results](benchmark/.results/list-lifecycle.md) · [Throughput results](benchmark/.results/list-throughput.md).
