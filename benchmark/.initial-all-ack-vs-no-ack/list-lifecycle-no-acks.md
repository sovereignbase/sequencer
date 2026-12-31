# list lifecycle

31 December 2026, 00:36 UTC · Local run

Scale: causal entries after acknowledged compaction, in both directions. Actual retained history is recorded separately.
Application validation, optional attachments and batchFor: disabled. No ACKs delivered after Author registration. Each replica restores its own snapshot.
Times and rates are means of independent runs.

## Scale up

### Hot paths since the previous roundtrip

| Method / measurement            |       10 |     100 |     1000 |    10000 |
| :------------------------------ | -------: | ------: | -------: | -------: |
| apply.average                   |  185 kHz | 179 kHz |  149 kHz | 31.2 kHz |
| apply.concurrent                |  228 kHz | 186 kHz |  132 kHz | 16.8 kHz |
| apply.insert                    |  178 kHz | 225 kHz |  229 kHz |  292 kHz |
| apply.insert.concurrent         |  306 kHz | 221 kHz |  238 kHz | 11.1 kHz |
| apply.insert.head               |  102 kHz | 191 kHz |  203 kHz |  330 kHz |
| apply.insert.concurrent.head    |  260 kHz | 189 kHz |  208 kHz | 4.43 kHz |
| apply.insert.middle             |  264 kHz | 246 kHz |  246 kHz |  297 kHz |
| apply.insert.concurrent.middle  |  316 kHz | 254 kHz |  250 kHz | 11.6 kHz |
| apply.insert.tail               |  222 kHz | 245 kHz |  239 kHz |  292 kHz |
| apply.insert.concurrent.tail    |  348 kHz | 241 kHz |  300 kHz |  326 kHz |
| apply.insert.random             |  256 kHz | 248 kHz |  237 kHz |  261 kHz |
| apply.insert.concurrent.random  |  329 kHz | 234 kHz |  261 kHz | 22.3 kHz |
| apply.remove                    |  203 kHz | 189 kHz |  192 kHz |  243 kHz |
| apply.remove.concurrent         |  247 kHz | 244 kHz |  251 kHz |  323 kHz |
| apply.remove.head               |  193 kHz | 209 kHz |  182 kHz |  229 kHz |
| apply.remove.concurrent.head    |  231 kHz | 287 kHz |  250 kHz |  324 kHz |
| apply.remove.middle             |  208 kHz | 222 kHz |  212 kHz |  275 kHz |
| apply.remove.concurrent.middle  |  288 kHz | 282 kHz |  259 kHz |  325 kHz |
| apply.remove.tail               |  196 kHz | 164 kHz |  196 kHz |  272 kHz |
| apply.remove.concurrent.tail    |  314 kHz | 279 kHz |  254 kHz |  330 kHz |
| apply.remove.random             |  222 kHz | 227 kHz |  183 kHz |  217 kHz |
| apply.remove.concurrent.random  |  223 kHz | 223 kHz |  250 kHz |  320 kHz |
| apply.replace                   |  119 kHz | 145 kHz |  133 kHz |  165 kHz |
| apply.replace.concurrent        |  179 kHz | 136 kHz | 73.2 kHz |   12 kHz |
| apply.replace.head              | 89.8 kHz | 133 kHz |  132 kHz |  164 kHz |
| apply.replace.concurrent.head   |  166 kHz | 118 kHz |  125 kHz | 5.53 kHz |
| apply.replace.middle            |  133 kHz | 153 kHz |  140 kHz |  187 kHz |
| apply.replace.concurrent.middle |  187 kHz | 153 kHz | 85.5 kHz | 13.7 kHz |
| apply.replace.tail              |  144 kHz | 149 kHz |  135 kHz |  185 kHz |
| apply.replace.concurrent.tail   |  178 kHz | 141 kHz | 56.2 kHz |   87 kHz |
| apply.replace.random            |  129 kHz | 151 kHz |  128 kHz |  140 kHz |
| apply.replace.concurrent.random |  193 kHz | 151 kHz | 91.2 kHz | 33.2 kHz |
| insert                          |  328 kHz | 274 kHz |  258 kHz |  340 kHz |
| insert.head                     |  328 kHz | 266 kHz |  267 kHz |  346 kHz |
| insert.middle                   |  273 kHz | 287 kHz |  255 kHz |  353 kHz |
| insert.tail                     |  399 kHz | 315 kHz |  300 kHz |  455 kHz |
| insert.random                   |  364 kHz | 254 kHz |  226 kHz |  263 kHz |
| remove                          |  255 kHz | 203 kHz |  207 kHz |  246 kHz |
| remove.head                     |  259 kHz | 216 kHz |  208 kHz |  239 kHz |
| remove.middle                   |  247 kHz | 239 kHz |  223 kHz |  274 kHz |
| remove.tail                     |  279 kHz | 195 kHz |  209 kHz |  275 kHz |
| remove.random                   |  290 kHz | 189 kHz |  191 kHz |  225 kHz |
| replace                         |  168 kHz | 146 kHz |  150 kHz |  178 kHz |
| replace.head                    |  158 kHz | 156 kHz |  147 kHz |  184 kHz |
| replace.middle                  |  151 kHz | 162 kHz |  163 kHz |  182 kHz |
| replace.tail                    |  179 kHz | 129 kHz |  156 kHz |  194 kHz |
| replace.random                  |  194 kHz | 149 kHz |  139 kHz |  160 kHz |
| frame                           |  931 kHz | 479 kHz |  494 kHz |  799 kHz |
| frame.head                      |  571 kHz | 360 kHz |  432 kHz |  811 kHz |
| frame.middle                    | 1.04 MHz | 608 kHz |  628 kHz | 1.22 MHz |
| frame.tail                      | 1.32 MHz | 718 kHz |  662 kHz | 1.35 MHz |
| frame.random                    | 1.24 MHz | 434 kHz |  395 kHz |  455 kHz |

### Mean measured calls per run

| Method / measurement |   10 |   100 |    1000 |    10000 |
| :------------------- | ---: | ----: | ------: | -------: |
| apply.average        |   24 | 148.8 | 1,444.8 | 14,097.6 |
| insert               |   16 |  99.2 |   963.2 |  9,398.4 |
| remove               | 14.2 |  53.6 |   490.4 |  4,702.8 |
| replace              |    8 |  49.6 |   481.6 |  4,699.2 |
| frame                |    8 |  28.8 |   244.8 |  2,353.6 |

### Cold paths before compaction

| Method / measurement |      10 |     100 |    1000 |   10000 |
| :------------------- | ------: | ------: | ------: | ------: |
| footage              |    5 µs | 18.4 µs |  119 µs |    1 ms |
| attachments          | 1.54 µs | 2.18 µs |  2.3 µs | 3.84 µs |
| sequence             | 42.4 µs |  207 µs | 1.75 ms | 17.3 ms |

### Cold paths after compaction

| Method / measurement |      10 |     100 |    1000 |   10000 |
| :------------------- | ------: | ------: | ------: | ------: |
| project              | 82.8 µs |  366 µs |  4.5 ms |  434 ms |
| merge                | 75.6 µs |  451 µs | 5.99 ms |  446 ms |
| footage              | 3.34 µs | 16.5 µs | 53.7 µs |  582 µs |
| attachments          |  920 ns | 2.08 µs | 1.94 µs | 6.86 µs |

### Retained state and snapshot

| Method / measurement        |      10 |     100 |    1000 |   10000 |
| :-------------------------- | ------: | ------: | ------: | ------: |
| Causal entries before       |    76.2 |   507.2 |  4669.6 | 45203.8 |
| Causal entries after        |    76.2 |   507.2 |  4669.6 | 45203.8 |
| Frames before               |    10.8 |     106 |  1060.4 | 10455.2 |
| Frames after                |    10.8 |     106 |  1060.4 | 10455.2 |
| Library memory before       | 46.9 kB |  104 kB |  721 kB | 6.27 MB |
| Library memory after        | 49.8 kB |  126 kB |  836 kB | 8.15 MB |
| Sequence Cues               |   243 B | 1.92 kB | 19.6 kB |  217 kB |
| Sequence MessagePack        |   294 B | 2.18 kB | 22.9 kB |  250 kB |
| Sequence MessagePack + gzip |   316 B | 1.81 kB |   17 kB |  168 kB |

### Gossip since the previous roundtrip

| Method / measurement              |     10 |    100 |   1000 |  10000 |
| :-------------------------------- | -----: | -----: | -----: | -----: |
| Messages                          |   62.2 |  351.2 |   3380 |  32898 |
| Mean Cues / message               | 13.2 B |   15 B |   16 B | 17.1 B |
| Mean MessagePack / message        | 53.3 B | 55.9 B | 57.7 B | 58.8 B |
| Mean MessagePack + gzip / message | 73.6 B | 76.1 B | 78.1 B | 79.4 B |

## Scale down

### Hot paths since the previous roundtrip

| Method / measurement            |     1000 |      100 |       10 |        1 |
| :------------------------------ | -------: | -------: | -------: | -------: |
| apply.average                   | 83.4 kHz |  173 kHz |  190 kHz |  161 kHz |
| apply.concurrent                | 61.3 kHz |  161 kHz |  164 kHz |  157 kHz |
| apply.insert                    |  232 kHz |  278 kHz |  263 kHz |  130 kHz |
| apply.insert.concurrent         |  200 kHz |  184 kHz |  124 kHz |  173 kHz |
| apply.insert.head               |  263 kHz |  281 kHz |  200 kHz | 55.3 kHz |
| apply.insert.concurrent.head    |  271 kHz |  164 kHz |  101 kHz |  127 kHz |
| apply.insert.middle             |  256 kHz |  304 kHz |  324 kHz |  238 kHz |
| apply.insert.concurrent.middle  |  210 kHz |  194 kHz | 96.1 kHz |  207 kHz |
| apply.insert.tail               |  267 kHz |  271 kHz |  263 kHz |  270 kHz |
| apply.insert.concurrent.tail    |  280 kHz |  372 kHz |  413 kHz |  192 kHz |
| apply.insert.random             |  236 kHz |  267 kHz |  315 kHz |  329 kHz |
| apply.insert.concurrent.random  |  217 kHz |  191 kHz |  117 kHz |  209 kHz |
| apply.remove                    |  249 kHz |  252 kHz |  279 kHz |  266 kHz |
| apply.remove.concurrent         |  313 kHz |  324 kHz |  345 kHz |  338 kHz |
| apply.remove.head               |  265 kHz |  259 kHz |  290 kHz |  234 kHz |
| apply.remove.concurrent.head    |  309 kHz |  363 kHz |  327 kHz |  351 kHz |
| apply.remove.middle             |  290 kHz |  282 kHz |  286 kHz |  302 kHz |
| apply.remove.concurrent.middle  |  356 kHz |  370 kHz |  361 kHz |  373 kHz |
| apply.remove.tail               |  279 kHz |  260 kHz |  296 kHz |  303 kHz |
| apply.remove.concurrent.tail    |  301 kHz |  285 kHz |  378 kHz |  303 kHz |
| apply.remove.random             |  194 kHz |  223 kHz |  251 kHz |  287 kHz |
| apply.remove.concurrent.random  |  294 kHz |  321 kHz |  371 kHz |  382 kHz |
| apply.replace                   |  154 kHz |  173 kHz |  176 kHz |  169 kHz |
| apply.replace.concurrent        | 51.1 kHz |  123 kHz |  148 kHz |  128 kHz |
| apply.replace.head              |  158 kHz |  169 kHz |  161 kHz |  139 kHz |
| apply.replace.concurrent.head   |  134 kHz |  114 kHz |  122 kHz |  120 kHz |
| apply.replace.middle            |  175 kHz |  188 kHz |  207 kHz |  199 kHz |
| apply.replace.concurrent.middle | 49.6 kHz |  144 kHz |  180 kHz |  174 kHz |
| apply.replace.tail              |  166 kHz |  182 kHz |  178 kHz |  195 kHz |
| apply.replace.concurrent.tail   | 78.3 kHz |  144 kHz |  161 kHz |  159 kHz |
| apply.replace.random            |  135 kHz |  158 kHz |  180 kHz |  168 kHz |
| apply.replace.concurrent.random | 60.9 kHz |  141 kHz |  167 kHz |  139 kHz |
| insert                          |  120 kHz |  262 kHz |  374 kHz |  236 kHz |
| insert.head                     |  346 kHz |  356 kHz |  396 kHz |  167 kHz |
| insert.middle                   |  293 kHz |  322 kHz |  354 kHz |  348 kHz |
| insert.tail                     | 96.4 kHz |  295 kHz |  468 kHz |  378 kHz |
| insert.random                   |  230 kHz |  233 kHz |  313 kHz |  381 kHz |
| remove                          |  284 kHz |  273 kHz |  339 kHz |  337 kHz |
| remove.head                     |  290 kHz |  272 kHz |  347 kHz |  325 kHz |
| remove.middle                   |  329 kHz |  339 kHz |  367 kHz |  350 kHz |
| remove.tail                     |  324 kHz |  306 kHz |  361 kHz |  343 kHz |
| remove.random                   |  222 kHz |  238 kHz |  295 kHz |  344 kHz |
| replace                         |  172 kHz |  184 kHz |  214 kHz |  210 kHz |
| replace.head                    |  167 kHz |  199 kHz |  204 kHz |  199 kHz |
| replace.middle                  |  199 kHz |  230 kHz |  240 kHz |  244 kHz |
| replace.tail                    |  185 kHz |  182 kHz |  227 kHz |  215 kHz |
| replace.random                  |  150 kHz |  160 kHz |  192 kHz |  199 kHz |
| frame                           |  825 kHz | 1.09 MHz | 1.25 MHz | 1.52 MHz |
| frame.head                      |  922 kHz | 1.31 MHz | 1.12 MHz |  986 kHz |
| frame.middle                    | 1.41 MHz | 1.56 MHz | 1.68 MHz |    2 MHz |
| frame.tail                      | 1.59 MHz | 1.81 MHz | 1.96 MHz | 2.26 MHz |
| frame.random                    |  416 kHz |  589 kHz |  854 kHz | 1.66 MHz |

### Mean measured calls per run

| Method / measurement |     1000 |   100 |  10 |   1 |
| :------------------- | -------: | ----: | --: | --: |
| apply.average        | 56,740.8 | 5,400 | 552 |  72 |
| insert               | 18,915.2 | 1,800 | 186 |  25 |
| remove               |   47,284 | 4,500 | 460 |  58 |
| replace              | 18,913.6 | 1,800 | 184 |  24 |
| frame                |  9,460.8 |   904 |  96 |  16 |

### Cold paths before compaction

| Method / measurement |    1000 |     100 |      10 |       1 |
| :------------------- | ------: | ------: | ------: | ------: |
| footage              | 1.24 ms |  337 µs |  239 µs | 8.18 µs |
| attachments          | 4.16 µs | 2.92 µs | 3.24 µs |  2.4 µs |
| sequence             |  117 ms | 94.3 ms |  103 ms |  101 ms |

### Cold paths after compaction

| Method / measurement |    1000 |    100 |     10 |       1 |
| :------------------- | ------: | -----: | -----: | ------: |
| project              |  1.33 s | 1.35 s | 1.34 s |  1.45 s |
| merge                |   1.4 s | 1.47 s | 1.42 s |  1.45 s |
| footage              |  299 µs | 232 µs | 176 µs | 12.6 µs |
| attachments          | 2.72 µs | 2.5 µs | 2.8 µs | 2.68 µs |

### Retained state and snapshot

| Method / measurement        |     1000 |      100 |       10 |        1 |
| :-------------------------- | -------: | -------: | -------: | -------: |
| Causal entries before       | 224884.6 | 241984.6 | 243734.6 | 243961.6 |
| Causal entries after        | 224884.6 | 241984.6 | 243734.6 | 243961.6 |
| Frames before               |     1000 |      100 |       10 |        1 |
| Frames after                |     1000 |      100 |       10 |        1 |
| Library memory before       |  32.8 MB |  39.9 MB |  42.3 MB |  42.5 MB |
| Library memory after        |  39.9 MB |  42.3 MB |  42.5 MB |  42.6 MB |
| Sequence Cues               |  1.05 MB |  1.12 MB |  1.13 MB |  1.13 MB |
| Sequence MessagePack        |  1.06 MB |  1.12 MB |  1.13 MB |  1.13 MB |
| Sequence MessagePack + gzip |   709 kB |   758 kB |   762 kB |   763 kB |

### Gossip since the previous roundtrip

| Method / measurement              |     1000 |    100 |     10 |      1 |
| :-------------------------------- | -------: | -----: | -----: | -----: |
| Messages                          | 141853.6 |  13500 |   1382 |    179 |
| Mean Cues / message               |   18.8 B | 17.1 B | 16.6 B | 14.9 B |
| Mean MessagePack / message        |   60.4 B | 59.1 B | 58.6 B |   57 B |
| Mean MessagePack + gzip / message |   81.1 B | 79.5 B |   79 B | 77.3 B |

Measured on Node.js 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. The constructor is timed only while replacing the previous instance with its compacted Sequence. Transport, benchmark verification, encoding and explicit JS process garbage collection are outside API timings. Memory covers one owner and its runtime, including array slots; referenced application payload contents are excluded, except text code units.
