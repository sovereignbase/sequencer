2026-12-19T10:18:44.412Z · local run

3 runs; median results.

#### Lifecycle checkpoints

| Indices / keys | Edits | Create ops/s | Sequence ops/s | Footage ops/s | Estimated KiB | Snapshot KiB | gzip KiB | Mean update KiB |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 2 | 0 | 5,379 | 90,090 | 294,118 | 0.66 | 0.04 | 0.06 | 0.00 |
| 2 | 100 | 3,308 | 27,322 | 384,615 | 0.59 | 0.04 | 0.06 | 0.04 |
| 2 | 1000 | 3,250 | 6,793 | 243,902 | 0.59 | 0.04 | 0.07 | 0.04 |
| 2 | 10000 | 5,071 | 1,058 | 370,370 | 0.59 | 0.04 | 0.07 | 0.04 |
| 4 | 0 | 6,266 | 73,529 | 270,270 | 0.84 | 0.05 | 0.07 | 0.00 |
| 4 | 100 | 6,254 | 25,381 | 384,615 | 0.74 | 0.05 | 0.07 | 0.04 |
| 4 | 1000 | 4,897 | 7,605 | 312,500 | 0.74 | 0.06 | 0.08 | 0.04 |
| 4 | 10000 | 6,098 | 1,000 | 357,143 | 0.74 | 0.06 | 0.08 | 0.05 |
| 8 | 0 | 6,588 | 82,645 | 263,158 | 1.20 | 0.07 | 0.09 | 0.00 |
| 8 | 100 | 6,873 | 16,367 | 294,118 | 1.15 | 0.07 | 0.09 | 0.04 |
| 8 | 1000 | 5,546 | 9,911 | 161,290 | 1.15 | 0.08 | 0.11 | 0.04 |
| 8 | 10000 | 5,035 | 983 | 136,986 | 1.15 | 0.08 | 0.11 | 0.05 |
| 100 | 0 | 6,570 | 19,531 | 67,568 | 10.03 | 0.43 | 0.34 | 0.00 |
| 100 | 100 | 4,581 | 18,382 | 74,074 | 10.02 | 0.47 | 0.41 | 0.04 |
| 100 | 1000 | 5,556 | 7,013 | 65,359 | 10.08 | 0.64 | 0.52 | 0.04 |
| 100 | 10000 | 5,168 | 971 | 63,291 | 10.07 | 0.72 | 0.57 | 0.05 |

#### Average throughput from 0 to checkpoint

| Indices / keys | Edits | Operation | ops/s |
| ---: | ---: | --- | ---: |
| 2 | 100 | remove.random | 126,866 |
| 2 | 100 | frame.random | 1,477,105 |
| 2 | 100 | insert.random | 216,837 |
| 2 | 100 | replace.random | 143,098 |
| 2 | 100 | apply.remove | 127,916 |
| 2 | 100 | apply.insert | 195,599 |
| 2 | 100 | apply.replace | 67,711 |
| 2 | 1000 | remove.random | 138,154 |
| 2 | 1000 | frame.random | 965,997 |
| 2 | 1000 | insert.random | 255,040 |
| 2 | 1000 | replace.random | 92,199 |
| 2 | 1000 | apply.remove | 108,639 |
| 2 | 1000 | apply.insert | 182,598 |
| 2 | 1000 | apply.replace | 90,444 |
| 2 | 10000 | remove.random | 220,409 |
| 2 | 10000 | frame.random | 1,335,827 |
| 2 | 10000 | insert.random | 351,347 |
| 2 | 10000 | replace.random | 212,286 |
| 2 | 10000 | apply.remove | 204,342 |
| 2 | 10000 | apply.insert | 298,080 |
| 2 | 10000 | apply.replace | 143,192 |
| 4 | 100 | remove.random | 159,624 |
| 4 | 100 | frame.random | 1,236,094 |
| 4 | 100 | insert.random | 299,824 |
| 4 | 100 | replace.random | 168,651 |
| 4 | 100 | apply.remove | 147,314 |
| 4 | 100 | apply.insert | 201,258 |
| 4 | 100 | apply.replace | 96,911 |
| 4 | 1000 | remove.random | 211,339 |
| 4 | 1000 | frame.random | 1,334,579 |
| 4 | 1000 | insert.random | 342,494 |
| 4 | 1000 | replace.random | 153,719 |
| 4 | 1000 | apply.remove | 136,941 |
| 4 | 1000 | apply.insert | 211,223 |
| 4 | 1000 | apply.replace | 113,964 |
| 4 | 10000 | remove.random | 175,659 |
| 4 | 10000 | frame.random | 1,669,644 |
| 4 | 10000 | insert.random | 375,654 |
| 4 | 10000 | replace.random | 179,380 |
| 4 | 10000 | apply.remove | 185,484 |
| 4 | 10000 | apply.insert | 241,631 |
| 4 | 10000 | apply.replace | 119,431 |
| 8 | 100 | remove.random | 194,954 |
| 8 | 100 | frame.random | 1,798,561 |
| 8 | 100 | insert.random | 318,352 |
| 8 | 100 | replace.random | 229,420 |
| 8 | 100 | apply.remove | 164,093 |
| 8 | 100 | apply.insert | 240,602 |
| 8 | 100 | apply.replace | 125,098 |
| 8 | 1000 | remove.random | 241,679 |
| 8 | 1000 | frame.random | 1,763,357 |
| 8 | 1000 | insert.random | 361,237 |
| 8 | 1000 | replace.random | 204,331 |
| 8 | 1000 | apply.remove | 186,301 |
| 8 | 1000 | apply.insert | 258,406 |
| 8 | 1000 | apply.replace | 115,054 |
| 8 | 10000 | remove.random | 268,209 |
| 8 | 10000 | frame.random | 1,719,720 |
| 8 | 10000 | insert.random | 394,949 |
| 8 | 10000 | replace.random | 223,408 |
| 8 | 10000 | apply.remove | 209,683 |
| 8 | 10000 | apply.insert | 314,553 |
| 8 | 10000 | apply.replace | 130,090 |
| 100 | 100 | remove.random | 226,064 |
| 100 | 100 | frame.random | 2,237,136 |
| 100 | 100 | insert.random | 403,800 |
| 100 | 100 | replace.random | 265,625 |
| 100 | 100 | apply.remove | 218,228 |
| 100 | 100 | apply.insert | 307,102 |
| 100 | 100 | apply.replace | 142,476 |
| 100 | 1000 | remove.random | 170,914 |
| 100 | 1000 | frame.random | 1,907,669 |
| 100 | 1000 | insert.random | 409,514 |
| 100 | 1000 | replace.random | 123,841 |
| 100 | 1000 | apply.remove | 209,536 |
| 100 | 1000 | apply.insert | 261,706 |
| 100 | 1000 | apply.replace | 83,121 |
| 100 | 10000 | remove.random | 323,928 |
| 100 | 10000 | frame.random | 2,118,958 |
| 100 | 10000 | insert.random | 485,723 |
| 100 | 10000 | replace.random | 200,115 |
| 100 | 10000 | apply.remove | 272,711 |
| 100 | 10000 | apply.insert | 381,384 |
| 100 | 10000 | apply.replace | 160,668 |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. Lifecycle checkpoints compact, destroy and recreate both peers. Memory estimates cover one instance's native allocation and JS containers; application payload contents and the separate peer runtime are excluded. Peer authoring, synchronization, encoding and explicit JS process garbage collection are outside API timings.
