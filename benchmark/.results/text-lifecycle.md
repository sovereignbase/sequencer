20 December 2026, 16:34 UTC · Local run

Application validation: **disabled**. Attachments: **disabled**. batchFor: **disabled**.
Acknowledged compaction and checkpoint recreation: **enabled**. 3 runs; arithmetic means.

The axis counts visible workload Strips or Map entries. Headers also show visible Frames and retained snapshot Insertions.

**↑ Scale up**

#### Average throughput during editing to checkpoint (Hz)

| Method / measurement | 1,000 Strips<br>50,014 Frames<br>1,000 retained Insertions<br>11,000 edits since recreation | 5,000 Strips<br>250,713 Frames<br>5,000 retained Insertions<br>44,000 edits since recreation | 10,000 Strips<br>504,975 Frames<br>10,000 retained Insertions<br>55,000 edits since recreation | 15,000 Strips<br>756,985 Frames<br>15,000 retained Insertions<br>55,000 edits since recreation | 20,000 Strips<br>1,010,696 Frames<br>20,000 retained Insertions<br>55,000 edits since recreation | 25,000 Strips<br>1,263,188 Frames<br>25,000 retained Insertions<br>55,000 edits since recreation |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| apply.insert | 151 kHz | 185 kHz | 195 kHz | 198 kHz | 202 kHz | 202 kHz |
| apply.remove | 139 kHz | 166 kHz | 168 kHz | 171 kHz | 174 kHz | 176 kHz |
| apply.replace | 91.3 kHz | 118 kHz | 123 kHz | 125 kHz | 127 kHz | 128 kHz |
| frame.head | 2.17 MHz | 3.02 MHz | 3.07 MHz | 3.07 MHz | 3.08 MHz | 3.07 MHz |
| frame.middle | 313 kHz | 472 kHz | 537 kHz | 538 kHz | 536 kHz | 534 kHz |
| frame.random | 684 kHz | 651 kHz | 646 kHz | 644 kHz | 652 kHz | 659 kHz |
| frame.sameIndex | 1.18 MHz | 951 kHz | 947 kHz | 948 kHz | 964 kHz | 973 kHz |
| frame.tail | 1.67 MHz | 2.96 MHz | 3.44 MHz | 3.52 MHz | 3.55 MHz | 3.56 MHz |
| insert.head | 191 kHz | 261 kHz | 297 kHz | 311 kHz | 318 kHz | 323 kHz |
| insert.middle | 184 kHz | 251 kHz | 283 kHz | 293 kHz | 299 kHz | 302 kHz |
| insert.random | 165 kHz | 194 kHz | 206 kHz | 213 kHz | 218 kHz | 219 kHz |
| insert.sameIndex | 204 kHz | 281 kHz | 279 kHz | 300 kHz | 314 kHz | 323 kHz |
| insert.tail | 198 kHz | 277 kHz | 315 kHz | 329 kHz | 337 kHz | 338 kHz |
| remove.head | 168 kHz | 215 kHz | 235 kHz | 250 kHz | 262 kHz | 267 kHz |
| remove.middle | 161 kHz | 152 kHz | 170 kHz | 186 kHz | 198 kHz | 206 kHz |
| remove.random | 153 kHz | 183 kHz | 181 kHz | 194 kHz | 202 kHz | 206 kHz |
| remove.sameIndex | 176 kHz | 236 kHz | 256 kHz | 278 kHz | 291 kHz | 298 kHz |
| remove.tail | 172 kHz | 195 kHz | 219 kHz | 236 kHz | 250 kHz | 257 kHz |
| replace.head | 123 kHz | 172 kHz | 192 kHz | 199 kHz | 206 kHz | 206 kHz |
| replace.middle | 136 kHz | 183 kHz | 204 kHz | 210 kHz | 215 kHz | 213 kHz |
| replace.random | 124 kHz | 156 kHz | 164 kHz | 171 kHz | 171 kHz | 173 kHz |
| replace.sameIndex | 141 kHz | 178 kHz | 197 kHz | 198 kHz | 204 kHz | 207 kHz |
| replace.tail | 120 kHz | 180 kHz | 203 kHz | 210 kHz | 214 kHz | 217 kHz |

#### API throughput at checkpoint (Hz)

| Method / measurement | 1,000 Strips<br>50,014 Frames<br>1,000 retained Insertions<br>11,000 edits since recreation | 5,000 Strips<br>250,713 Frames<br>5,000 retained Insertions<br>44,000 edits since recreation | 10,000 Strips<br>504,975 Frames<br>10,000 retained Insertions<br>55,000 edits since recreation | 15,000 Strips<br>756,985 Frames<br>15,000 retained Insertions<br>55,000 edits since recreation | 20,000 Strips<br>1,010,696 Frames<br>20,000 retained Insertions<br>55,000 edits since recreation | 25,000 Strips<br>1,263,188 Frames<br>25,000 retained Insertions<br>55,000 edits since recreation |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| project | 4.67 kHz | 1.19 kHz | 529 Hz | 419 Hz | 324 Hz | 247 Hz |
| sequence | 991 Hz | 213 Hz | 111 Hz | 109 Hz | 87.6 Hz | 76.3 Hz |
| footage | 4.56 kHz | 663 Hz | 401 Hz | 412 Hz | 312 Hz | 285 Hz |

#### Codec throughput at checkpoint (Hz)

| Method / measurement | 1,000 Strips<br>50,014 Frames<br>1,000 retained Insertions<br>11,000 edits since recreation | 5,000 Strips<br>250,713 Frames<br>5,000 retained Insertions<br>44,000 edits since recreation | 10,000 Strips<br>504,975 Frames<br>10,000 retained Insertions<br>55,000 edits since recreation | 15,000 Strips<br>756,985 Frames<br>15,000 retained Insertions<br>55,000 edits since recreation | 20,000 Strips<br>1,010,696 Frames<br>20,000 retained Insertions<br>55,000 edits since recreation | 25,000 Strips<br>1,263,188 Frames<br>25,000 retained Insertions<br>55,000 edits since recreation |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Sequence encode | 722 Hz | 162 Hz | 59.4 Hz | 54.9 Hz | 40.6 Hz | 32.1 Hz |
| Sequence decode | 4.81 kHz | 1.43 kHz | 621 Hz | 467 Hz | 323 Hz | 407 Hz |
| Sequence load | 2.29 kHz | 578 Hz | 273 Hz | 212 Hz | 159 Hz | 150 Hz |

#### Gossip and Sequence size

| Method / measurement | 1,000 Strips<br>50,014 Frames<br>1,000 retained Insertions<br>11,000 edits since recreation | 5,000 Strips<br>250,713 Frames<br>5,000 retained Insertions<br>44,000 edits since recreation | 10,000 Strips<br>504,975 Frames<br>10,000 retained Insertions<br>55,000 edits since recreation | 15,000 Strips<br>756,985 Frames<br>15,000 retained Insertions<br>55,000 edits since recreation | 20,000 Strips<br>1,010,696 Frames<br>20,000 retained Insertions<br>55,000 edits since recreation | 25,000 Strips<br>1,263,188 Frames<br>25,000 retained Insertions<br>55,000 edits since recreation |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Sequence Cues | 6.78 kB | 35.2 kB | 71.1 kB | 109 kB | 148 kB | 188 kB |
| Sequence MessagePack | 157 kB | 787 kB | 1.58 MB | 2.36 MB | 3.14 MB | 3.91 MB |
| Sequence MessagePack + gzip | 10.1 kB | 48.7 kB | 97.4 kB | 147 kB | 197 kB | 247 kB |
| Mean Gossip Cues | 18.7 B | 18.9 B | 19 B | 19 B | 19 B | 19 B |
| Mean Gossip MessagePack | 114 B | 118 B | 118 B | 118 B | 118 B | 118 B |
| Mean Gossip MessagePack + gzip | 69.6 B | 70.2 B | 70.1 B | 70.2 B | 70.3 B | 70.3 B |

#### Estimated library memory

| Method / measurement | 1,000 Strips<br>50,014 Frames<br>1,000 retained Insertions<br>11,000 edits since recreation | 5,000 Strips<br>250,713 Frames<br>5,000 retained Insertions<br>44,000 edits since recreation | 10,000 Strips<br>504,975 Frames<br>10,000 retained Insertions<br>55,000 edits since recreation | 15,000 Strips<br>756,985 Frames<br>15,000 retained Insertions<br>55,000 edits since recreation | 20,000 Strips<br>1,010,696 Frames<br>20,000 retained Insertions<br>55,000 edits since recreation | 25,000 Strips<br>1,263,188 Frames<br>25,000 retained Insertions<br>55,000 edits since recreation |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| One instance | 271 kB | 1.33 MB | 2.66 MB | 4.08 MB | 5.33 MB | 6.95 MB |

**↓ Scale down**

#### Average throughput during editing to checkpoint (Hz)

| Method / measurement | 20,000 Strips<br>1,014,997 Frames<br>20,000 retained Insertions<br>55,000 edits since recreation | 15,000 Strips<br>761,998 Frames<br>15,000 retained Insertions<br>55,000 edits since recreation | 10,000 Strips<br>506,840 Frames<br>10,000 retained Insertions<br>55,000 edits since recreation | 5,000 Strips<br>253,899 Frames<br>5,000 retained Insertions<br>55,000 edits since recreation | 1,000 Strips<br>49,873 Frames<br>1,000 retained Insertions<br>44,000 edits since recreation | 0 Strips<br>0 Frames<br>0 retained Insertions<br>11,000 edits since recreation |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| apply.insert | 213 kHz | 209 kHz | 211 kHz | 210 kHz | 210 kHz | 211 kHz |
| apply.remove | 181 kHz | 180 kHz | 182 kHz | 181 kHz | 182 kHz | 183 kHz |
| apply.replace | 132 kHz | 130 kHz | 132 kHz | 132 kHz | 133 kHz | 133 kHz |
| frame.head | 2.31 MHz | 2.33 MHz | 2.35 MHz | 2.35 MHz | 2.37 MHz | 2.37 MHz |
| frame.middle | 529 kHz | 527 kHz | 530 kHz | 533 kHz | 539 kHz | 542 kHz |
| frame.random | 713 kHz | 704 kHz | 698 kHz | 682 kHz | 673 kHz | 682 kHz |
| frame.sameIndex | 947 kHz | 948 kHz | 961 kHz | 955 kHz | 993 kHz | 1.01 MHz |
| frame.tail | 2.71 MHz | 2.63 MHz | 2.65 MHz | 2.65 MHz | 2.74 MHz | 2.76 MHz |
| insert.head | 319 kHz | 323 kHz | 325 kHz | 327 kHz | 330 kHz | 329 kHz |
| insert.middle | 298 kHz | 295 kHz | 294 kHz | 295 kHz | 299 kHz | 300 kHz |
| insert.random | 218 kHz | 209 kHz | 212 kHz | 209 kHz | 210 kHz | 211 kHz |
| insert.sameIndex | 346 kHz | 341 kHz | 342 kHz | 343 kHz | 348 kHz | 348 kHz |
| insert.tail | 340 kHz | 332 kHz | 339 kHz | 340 kHz | 344 kHz | 344 kHz |
| remove.head | 294 kHz | 285 kHz | 282 kHz | 285 kHz | 285 kHz | 285 kHz |
| remove.middle | 304 kHz | 299 kHz | 298 kHz | 300 kHz | 300 kHz | 301 kHz |
| remove.random | 245 kHz | 239 kHz | 239 kHz | 240 kHz | 241 kHz | 242 kHz |
| remove.sameIndex | 354 kHz | 345 kHz | 347 kHz | 351 kHz | 351 kHz | 351 kHz |
| remove.tail | 297 kHz | 291 kHz | 292 kHz | 293 kHz | 296 kHz | 297 kHz |
| replace.head | 197 kHz | 203 kHz | 207 kHz | 207 kHz | 210 kHz | 209 kHz |
| replace.middle | 217 kHz | 214 kHz | 216 kHz | 217 kHz | 217 kHz | 215 kHz |
| replace.random | 181 kHz | 177 kHz | 180 kHz | 181 kHz | 182 kHz | 183 kHz |
| replace.sameIndex | 223 kHz | 220 kHz | 221 kHz | 219 kHz | 221 kHz | 222 kHz |
| replace.tail | 146 kHz | 59.2 kHz | 66.3 kHz | 58.1 kHz | 64.1 kHz | 65.9 kHz |

#### API throughput at checkpoint (Hz)

| Method / measurement | 20,000 Strips<br>1,014,997 Frames<br>20,000 retained Insertions<br>55,000 edits since recreation | 15,000 Strips<br>761,998 Frames<br>15,000 retained Insertions<br>55,000 edits since recreation | 10,000 Strips<br>506,840 Frames<br>10,000 retained Insertions<br>55,000 edits since recreation | 5,000 Strips<br>253,899 Frames<br>5,000 retained Insertions<br>55,000 edits since recreation | 1,000 Strips<br>49,873 Frames<br>1,000 retained Insertions<br>44,000 edits since recreation | 0 Strips<br>0 Frames<br>0 retained Insertions<br>11,000 edits since recreation |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| project | 227 Hz | 392 Hz | 536 Hz | 1.13 kHz | 4.51 kHz | 13.9 kHz |
| sequence | 68 Hz | 103 Hz | 109 Hz | 130 Hz | 222 Hz | 8.51 kHz |
| footage | 260 Hz | 365 Hz | 456 Hz | 773 Hz | 1.77 kHz | 56.1 kHz |

#### Codec throughput at checkpoint (Hz)

| Method / measurement | 20,000 Strips<br>1,014,997 Frames<br>20,000 retained Insertions<br>55,000 edits since recreation | 15,000 Strips<br>761,998 Frames<br>15,000 retained Insertions<br>55,000 edits since recreation | 10,000 Strips<br>506,840 Frames<br>10,000 retained Insertions<br>55,000 edits since recreation | 5,000 Strips<br>253,899 Frames<br>5,000 retained Insertions<br>55,000 edits since recreation | 1,000 Strips<br>49,873 Frames<br>1,000 retained Insertions<br>44,000 edits since recreation | 0 Strips<br>0 Frames<br>0 retained Insertions<br>11,000 edits since recreation |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Sequence encode | 34.5 Hz | 53 Hz | 77.2 Hz | 163 Hz | 816 Hz | 9.9 kHz |
| Sequence decode | 301 Hz | 470 Hz | 574 Hz | 1.34 kHz | 4.66 kHz | 8.74 kHz |
| Sequence load | 129 Hz | 200 Hz | 302 Hz | 563 Hz | 1.78 kHz | 7.4 kHz |

#### Gossip and Sequence size

| Method / measurement | 20,000 Strips<br>1,014,997 Frames<br>20,000 retained Insertions<br>55,000 edits since recreation | 15,000 Strips<br>761,998 Frames<br>15,000 retained Insertions<br>55,000 edits since recreation | 10,000 Strips<br>506,840 Frames<br>10,000 retained Insertions<br>55,000 edits since recreation | 5,000 Strips<br>253,899 Frames<br>5,000 retained Insertions<br>55,000 edits since recreation | 1,000 Strips<br>49,873 Frames<br>1,000 retained Insertions<br>44,000 edits since recreation | 0 Strips<br>0 Frames<br>0 retained Insertions<br>11,000 edits since recreation |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Sequence Cues | 160 kB | 120 kB | 78.3 kB | 37.6 kB | 7.44 kB | 7 B |
| Sequence MessagePack | 3.18 MB | 2.39 MB | 1.58 MB | 780 kB | 157 kB | 34 B |
| Sequence MessagePack + gzip | 209 kB | 157 kB | 104 kB | 50.9 kB | 10.8 kB | 54 B |
| Mean Gossip Cues | 19 B | 19 B | 19 B | 19 B | 19 B | 19 B |
| Mean Gossip MessagePack | 116 B | 115 B | 114 B | 113 B | 113 B | 113 B |
| Mean Gossip MessagePack + gzip | 70.2 B | 70.2 B | 70.1 B | 70.1 B | 70 B | 70 B |

#### Estimated library memory

| Method / measurement | 20,000 Strips<br>1,014,997 Frames<br>20,000 retained Insertions<br>55,000 edits since recreation | 15,000 Strips<br>761,998 Frames<br>15,000 retained Insertions<br>55,000 edits since recreation | 10,000 Strips<br>506,840 Frames<br>10,000 retained Insertions<br>55,000 edits since recreation | 5,000 Strips<br>253,899 Frames<br>5,000 retained Insertions<br>55,000 edits since recreation | 1,000 Strips<br>49,873 Frames<br>1,000 retained Insertions<br>44,000 edits since recreation | 0 Strips<br>0 Frames<br>0 retained Insertions<br>11,000 edits since recreation |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| One instance | 5.35 MB | 4.1 MB | 2.67 MB | 1.34 MB | 271 kB | 320 B |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz.
API timings use a persistent Wasm singleton and exclude peer synchronization, codec probes and explicit JS process garbage collection. Memory is sampled from one separately hydrated owner in a fresh isolated runtime. Load includes MessagePack decoding and construction. Gossip sizes include actual messages and acknowledgements, encoded individually. Memory includes native allocations and JS containers, including Footage array slots; referenced application data is excluded, while Text includes its UTF-16 content.
[Full lifecycle results](benchmark/.results/text-lifecycle.md) · [Throughput results](benchmark/.results/text-throughput.md).
