2026-12-18T17:58:06.196Z · local run

3 runs; median results.

#### Lifecycle checkpoints

| Indices / keys | Edits | Create ops/s | Sequence ops/s | Footage ops/s | Estimated KiB | Snapshot KiB | gzip KiB | Mean update KiB |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 2 | 0 | 7,391 | 128,205 | 243,902 | 0.66 | 0.04 | 0.06 | 0.00 |
| 2 | 100 | 7,225 | 52,910 | 500,000 | 0.59 | 0.04 | 0.06 | 0.04 |
| 2 | 1000 | 6,485 | 10,030 | 555,556 | 0.59 | 0.04 | 0.07 | 0.04 |
| 2 | 10000 | 4,274 | 1,014 | 416,667 | 0.59 | 0.04 | 0.07 | 0.04 |
| 4 | 0 | 3,709 | 100,000 | 256,410 | 0.84 | 0.05 | 0.07 | 0.00 |
| 4 | 100 | 7,326 | 19,763 | 303,030 | 0.74 | 0.05 | 0.07 | 0.04 |
| 4 | 1000 | 5,952 | 10,101 | 384,615 | 0.74 | 0.06 | 0.08 | 0.04 |
| 4 | 10000 | 5,420 | 1,159 | 357,143 | 0.74 | 0.06 | 0.08 | 0.05 |
| 8 | 0 | 6,274 | 96,154 | 256,410 | 1.20 | 0.07 | 0.09 | 0.00 |
| 8 | 100 | 8,826 | 31,250 | 243,902 | 1.15 | 0.07 | 0.09 | 0.04 |
| 8 | 1000 | 8,532 | 10,661 | 166,667 | 1.15 | 0.08 | 0.11 | 0.04 |
| 8 | 10000 | 6,748 | 1,280 | 217,391 | 1.15 | 0.08 | 0.11 | 0.05 |
| 100 | 0 | 9,814 | 29,940 | 81,301 | 10.03 | 0.43 | 0.34 | 0.00 |
| 100 | 100 | 7,369 | 19,569 | 79,365 | 10.02 | 0.47 | 0.40 | 0.04 |
| 100 | 1000 | 6,258 | 8,446 | 90,909 | 10.08 | 0.64 | 0.52 | 0.04 |
| 100 | 10000 | 7,107 | 1,276 | 169,492 | 10.07 | 0.72 | 0.57 | 0.05 |

#### Average throughput from 0 to checkpoint

| Indices / keys | Edits | Operation | ops/s |
| ---: | ---: | --- | ---: |
| 2 | 100 | remove.random | 259,146 |
| 2 | 100 | frame.random | 2,070,393 |
| 2 | 100 | insert.random | 557,377 |
| 2 | 100 | replace.random | 270,701 |
| 2 | 100 | apply.remove | 289,608 |
| 2 | 100 | apply.insert | 394,089 |
| 2 | 100 | apply.replace | 163,432 |
| 2 | 1000 | remove.random | 289,478 |
| 2 | 1000 | frame.random | 1,505,117 |
| 2 | 1000 | insert.random | 435,576 |
| 2 | 1000 | replace.random | 144,401 |
| 2 | 1000 | apply.remove | 203,932 |
| 2 | 1000 | apply.insert | 269,175 |
| 2 | 1000 | apply.replace | 147,858 |
| 2 | 10000 | remove.random | 272,430 |
| 2 | 10000 | frame.random | 1,246,681 |
| 2 | 10000 | insert.random | 429,706 |
| 2 | 10000 | replace.random | 233,837 |
| 2 | 10000 | apply.remove | 228,905 |
| 2 | 10000 | apply.insert | 359,230 |
| 2 | 10000 | apply.replace | 161,167 |
| 4 | 100 | remove.random | 152,330 |
| 4 | 100 | frame.random | 1,349,528 |
| 4 | 100 | insert.random | 296,684 |
| 4 | 100 | replace.random | 161,905 |
| 4 | 100 | apply.remove | 138,889 |
| 4 | 100 | apply.insert | 225,035 |
| 4 | 100 | apply.replace | 119,492 |
| 4 | 1000 | remove.random | 226,656 |
| 4 | 1000 | frame.random | 1,443,835 |
| 4 | 1000 | insert.random | 341,583 |
| 4 | 1000 | replace.random | 186,363 |
| 4 | 1000 | apply.remove | 202,670 |
| 4 | 1000 | apply.insert | 290,616 |
| 4 | 1000 | apply.replace | 150,717 |
| 4 | 10000 | remove.random | 332,231 |
| 4 | 10000 | frame.random | 1,893,939 |
| 4 | 10000 | insert.random | 492,714 |
| 4 | 10000 | replace.random | 250,007 |
| 4 | 10000 | apply.remove | 316,229 |
| 4 | 10000 | apply.insert | 446,338 |
| 4 | 10000 | apply.replace | 195,000 |
| 8 | 100 | remove.random | 102,843 |
| 8 | 100 | frame.random | 1,675,042 |
| 8 | 100 | insert.random | 287,648 |
| 8 | 100 | replace.random | 167,818 |
| 8 | 100 | apply.remove | 196,532 |
| 8 | 100 | apply.insert | 294,118 |
| 8 | 100 | apply.replace | 127,389 |
| 8 | 1000 | remove.random | 261,591 |
| 8 | 1000 | frame.random | 1,871,257 |
| 8 | 1000 | insert.random | 416,875 |
| 8 | 1000 | replace.random | 164,289 |
| 8 | 1000 | apply.remove | 291,856 |
| 8 | 1000 | apply.insert | 412,115 |
| 8 | 1000 | apply.replace | 142,845 |
| 8 | 10000 | remove.random | 336,584 |
| 8 | 10000 | frame.random | 2,379,253 |
| 8 | 10000 | insert.random | 564,090 |
| 8 | 10000 | replace.random | 237,617 |
| 8 | 10000 | apply.remove | 343,386 |
| 8 | 10000 | apply.insert | 490,216 |
| 8 | 10000 | apply.replace | 197,365 |
| 100 | 100 | remove.random | 220,493 |
| 100 | 100 | frame.random | 2,288,330 |
| 100 | 100 | insert.random | 480,226 |
| 100 | 100 | replace.random | 299,824 |
| 100 | 100 | apply.remove | 284,757 |
| 100 | 100 | apply.insert | 471,976 |
| 100 | 100 | apply.replace | 200,000 |
| 100 | 1000 | remove.random | 340,122 |
| 100 | 1000 | frame.random | 2,440,215 |
| 100 | 1000 | insert.random | 564,189 |
| 100 | 1000 | replace.random | 259,922 |
| 100 | 1000 | apply.remove | 312,969 |
| 100 | 1000 | apply.insert | 421,106 |
| 100 | 1000 | apply.replace | 211,654 |
| 100 | 10000 | remove.random | 388,108 |
| 100 | 10000 | frame.random | 2,397,679 |
| 100 | 10000 | insert.random | 605,829 |
| 100 | 10000 | replace.random | 304,809 |
| 100 | 10000 | apply.remove | 332,881 |
| 100 | 10000 | apply.insert | 508,407 |
| 100 | 10000 | apply.replace | 215,390 |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. Lifecycle checkpoints compact, destroy and recreate both peers. Memory estimates cover one instance's native allocation and JS containers; application payload contents and the separate peer runtime are excluded. Peer authoring, synchronization, encoding and explicit JS process garbage collection are outside API timings.
