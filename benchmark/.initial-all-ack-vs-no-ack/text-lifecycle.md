# text lifecycle

31 December 2026, 00:34 UTC · Local run

Scale: causal entries after acknowledged compaction, in both directions. Actual retained history is recorded separately.
Application validation, optional attachments and batchFor: disabled. All ACKs delivered.
Times and rates are means of independent runs.

## Scale up

### Hot paths since the previous roundtrip

| Method / measurement            |       10 |     100 |     1000 |    10000 |
| :------------------------------ | -------: | ------: | -------: | -------: |
| apply.average                   |  206 kHz | 176 kHz |  136 kHz |  147 kHz |
| apply.concurrent                |  234 kHz | 169 kHz |  130 kHz |  140 kHz |
| apply.insert                    |  218 kHz | 243 kHz |  249 kHz |  289 kHz |
| apply.insert.concurrent         |  323 kHz | 165 kHz |  180 kHz |  131 kHz |
| apply.insert.head               |  121 kHz | 201 kHz |  224 kHz |  309 kHz |
| apply.insert.concurrent.head    |  314 kHz | 180 kHz |  191 kHz |  225 kHz |
| apply.insert.middle             |  308 kHz | 286 kHz |  270 kHz |  305 kHz |
| apply.insert.concurrent.middle  |  312 kHz | 272 kHz |  201 kHz |  111 kHz |
| apply.insert.tail               |  277 kHz | 265 kHz |  264 kHz |  348 kHz |
| apply.insert.concurrent.tail    |  341 kHz | 228 kHz |  249 kHz |  336 kHz |
| apply.insert.random             |  332 kHz | 264 kHz |  252 kHz |  251 kHz |
| apply.insert.concurrent.random  |  336 kHz | 150 kHz |  177 kHz |  109 kHz |
| apply.remove                    |  238 kHz | 214 kHz |  194 kHz |  266 kHz |
| apply.remove.concurrent         |  248 kHz | 236 kHz |  225 kHz |  266 kHz |
| apply.remove.head               |  219 kHz | 213 kHz |  220 kHz |  255 kHz |
| apply.remove.concurrent.head    |  225 kHz | 242 kHz |  220 kHz |  290 kHz |
| apply.remove.middle             |  241 kHz | 218 kHz |  199 kHz |  303 kHz |
| apply.remove.concurrent.middle  |  290 kHz | 252 kHz |  243 kHz |  278 kHz |
| apply.remove.tail               |  228 kHz | 217 kHz |  241 kHz |  301 kHz |
| apply.remove.concurrent.tail    |  289 kHz | 230 kHz |  247 kHz |  294 kHz |
| apply.remove.random             |  276 kHz | 234 kHz |  221 kHz |  236 kHz |
| apply.remove.concurrent.random  |  215 kHz | 229 kHz |  204 kHz |  239 kHz |
| apply.replace                   |  135 kHz | 135 kHz |  120 kHz |  151 kHz |
| apply.replace.concurrent        |  177 kHz | 137 kHz | 88.9 kHz |  123 kHz |
| apply.replace.head              |  106 kHz | 121 kHz |  136 kHz |  166 kHz |
| apply.replace.concurrent.head   |  169 kHz | 150 kHz |  117 kHz |  117 kHz |
| apply.replace.middle            |  141 kHz | 142 kHz |  129 kHz |  167 kHz |
| apply.replace.concurrent.middle |  181 kHz | 141 kHz | 86.7 kHz |  124 kHz |
| apply.replace.tail              |  171 kHz | 142 kHz |  121 kHz |  148 kHz |
| apply.replace.concurrent.tail   |  169 kHz | 130 kHz | 79.9 kHz |  126 kHz |
| apply.replace.random            |  144 kHz | 140 kHz |  136 kHz |  151 kHz |
| apply.replace.concurrent.random |  196 kHz | 137 kHz |  106 kHz |  131 kHz |
| insert                          |  382 kHz | 284 kHz |  248 kHz |  312 kHz |
| insert.head                     |  371 kHz | 308 kHz |  288 kHz |  386 kHz |
| insert.middle                   |  330 kHz | 277 kHz |  272 kHz |  315 kHz |
| insert.tail                     |  453 kHz | 324 kHz |  304 kHz |  408 kHz |
| insert.random                   |  399 kHz | 252 kHz |  201 kHz |  227 kHz |
| remove                          |  309 kHz | 223 kHz |  195 kHz |  252 kHz |
| remove.head                     |  320 kHz | 235 kHz |  189 kHz |  260 kHz |
| remove.middle                   |  307 kHz | 219 kHz |  228 kHz |  266 kHz |
| remove.tail                     |  288 kHz | 216 kHz |  217 kHz |  270 kHz |
| remove.random                   |  298 kHz | 231 kHz |  193 kHz |  222 kHz |
| replace                         |  199 kHz | 158 kHz |  151 kHz |  189 kHz |
| replace.head                    |  182 kHz | 144 kHz |  153 kHz |  189 kHz |
| replace.middle                  |  187 kHz | 167 kHz |  155 kHz |  197 kHz |
| replace.tail                    |  223 kHz | 176 kHz |  159 kHz |  221 kHz |
| replace.random                  |  215 kHz | 159 kHz |  142 kHz |  161 kHz |
| frame                           |  971 kHz | 507 kHz |  458 kHz |  801 kHz |
| frame.head                      |  641 kHz | 325 kHz |  428 kHz |  786 kHz |
| frame.middle                    | 1.05 MHz | 641 kHz |  599 kHz | 1.28 MHz |
| frame.tail                      | 1.34 MHz | 793 kHz |  686 kHz | 1.41 MHz |
| frame.random                    | 1.17 MHz | 564 kHz |  377 kHz |  453 kHz |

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
| footage              | 4.54 µs |   15 µs | 84.9 µs |  836 µs |
| attachments          | 1.52 µs | 2.06 µs | 5.24 µs | 2.98 µs |
| sequence             | 16.3 µs | 65.7 µs |  378 µs | 3.95 ms |

### Cold paths after compaction

| Method / measurement |      10 |     100 |    1000 |   10000 |
| :------------------- | ------: | ------: | ------: | ------: |
| project              | 46.9 µs |  113 µs |  259 µs | 2.33 ms |
| merge                | 18.6 µs | 86.1 µs |  591 µs | 4.42 ms |
| footage              | 2.62 µs | 14.1 µs |   44 µs | 1.43 ms |
| attachments          |  820 ns | 1.16 µs | 1.34 µs | 3.44 µs |

### Retained state and snapshot

| Method / measurement        |      10 |     100 |    1000 |   10000 |
| :-------------------------- | ------: | ------: | ------: | ------: |
| Causal entries before       |    76.2 |     441 |  4262.4 | 41534.2 |
| Causal entries after        |      10 |     100 |    1000 |   10000 |
| Frames before               |    10.8 |     106 |  1060.4 | 10455.2 |
| Frames after                |    10.8 |     106 |  1060.4 | 10455.2 |
| Library memory before       | 29.4 kB | 83.5 kB |  583 kB | 5.41 MB |
| Library memory after        |   20 kB | 38.6 kB |  209 kB | 2.13 MB |
| Sequence Cues               |  47.2 B |   407 B | 4.18 kB | 45.8 kB |
| Sequence MessagePack        |    96 B |   553 B | 5.28 kB | 56.3 kB |
| Sequence MessagePack + gzip |   117 B |   509 B |  3.9 kB | 37.3 kB |

### Gossip since the previous roundtrip

| Method / measurement              |     10 |    100 |   1000 |   10000 |
| :-------------------------------- | -----: | -----: | -----: | ------: |
| Messages                          |  100.4 |  553.6 | 5315.2 | 51698.4 |
| Mean Cues / message               | 11.3 B | 12.5 B | 13.4 B |  14.2 B |
| Mean MessagePack / message        | 50.2 B | 51.6 B | 52.5 B |  53.2 B |
| Mean MessagePack + gzip / message | 70.3 B | 71.8 B | 72.8 B |  73.7 B |

## Scale down

### Hot paths since the previous roundtrip

| Method / measurement            |     1000 |      100 |       10 |        1 |
| :------------------------------ | -------: | -------: | -------: | -------: |
| apply.average                   |  125 kHz |  208 kHz |  236 kHz |  303 kHz |
| apply.concurrent                | 92.4 kHz |  193 kHz |  228 kHz |  316 kHz |
| apply.insert                    |  228 kHz |  303 kHz |  302 kHz |  383 kHz |
| apply.insert.concurrent         |  216 kHz |  301 kHz |  266 kHz |  413 kHz |
| apply.insert.head               |  271 kHz |  296 kHz |  258 kHz |  265 kHz |
| apply.insert.concurrent.head    |  223 kHz |  310 kHz |  286 kHz |  398 kHz |
| apply.insert.middle             |  293 kHz |  327 kHz |  335 kHz |  434 kHz |
| apply.insert.concurrent.middle  |  227 kHz |  320 kHz |  234 kHz |  402 kHz |
| apply.insert.tail               |  169 kHz |  298 kHz |  305 kHz |  453 kHz |
| apply.insert.concurrent.tail    |  321 kHz |  316 kHz |  350 kHz |  441 kHz |
| apply.insert.random             |  223 kHz |  315 kHz |  337 kHz |  467 kHz |
| apply.insert.concurrent.random  |  224 kHz |  318 kHz |  238 kHz |  420 kHz |
| apply.remove                    |  273 kHz |  297 kHz |  304 kHz |  365 kHz |
| apply.remove.concurrent         |  303 kHz |  331 kHz |  316 kHz |  379 kHz |
| apply.remove.head               |  290 kHz |  298 kHz |  294 kHz |  347 kHz |
| apply.remove.concurrent.head    |  323 kHz |  341 kHz |  309 kHz |  368 kHz |
| apply.remove.middle             |  316 kHz |  323 kHz |  324 kHz |  373 kHz |
| apply.remove.concurrent.middle  |  336 kHz |  347 kHz |  317 kHz |  386 kHz |
| apply.remove.tail               |  296 kHz |  307 kHz |  314 kHz |  371 kHz |
| apply.remove.concurrent.tail    |  281 kHz |  333 kHz |  335 kHz |  376 kHz |
| apply.remove.random             |  215 kHz |  267 kHz |  291 kHz |  372 kHz |
| apply.remove.concurrent.random  |  282 kHz |  307 kHz |  308 kHz |  394 kHz |
| apply.replace                   |  156 kHz |  164 kHz |  178 kHz |  204 kHz |
| apply.replace.concurrent        | 58.3 kHz |  117 kHz |  164 kHz |  228 kHz |
| apply.replace.head              |  148 kHz |  174 kHz |  166 kHz |  185 kHz |
| apply.replace.concurrent.head   |  124 kHz |  182 kHz |  171 kHz |  228 kHz |
| apply.replace.middle            |  176 kHz |  188 kHz |  187 kHz |  209 kHz |
| apply.replace.concurrent.middle |  169 kHz |  109 kHz |  164 kHz |  221 kHz |
| apply.replace.tail              |  165 kHz |  154 kHz |  185 kHz |  200 kHz |
| apply.replace.concurrent.tail   |  100 kHz | 95.3 kHz |  165 kHz |  242 kHz |
| apply.replace.random            |  143 kHz |  165 kHz |  177 kHz |  227 kHz |
| apply.replace.concurrent.random | 60.5 kHz |  129 kHz |  167 kHz |  224 kHz |
| insert                          |  203 kHz |  251 kHz |  304 kHz |  392 kHz |
| insert.head                     |  368 kHz |  381 kHz |  314 kHz |  331 kHz |
| insert.middle                   |  291 kHz |  334 kHz |  315 kHz |  396 kHz |
| insert.tail                     |  181 kHz |  194 kHz |  340 kHz |  497 kHz |
| insert.random                   |  223 kHz |  259 kHz |  267 kHz |  425 kHz |
| remove                          |  285 kHz |  315 kHz |  315 kHz |  411 kHz |
| remove.head                     |  302 kHz |  330 kHz |  330 kHz |  419 kHz |
| remove.middle                   |  325 kHz |  309 kHz |  302 kHz |  403 kHz |
| remove.tail                     |  309 kHz |  347 kHz |  314 kHz |  416 kHz |
| remove.random                   |  229 kHz |  294 kHz |  318 kHz |  408 kHz |
| replace                         |  181 kHz |  221 kHz |  206 kHz |  265 kHz |
| replace.head                    |  195 kHz |  219 kHz |  199 kHz |  255 kHz |
| replace.middle                  |  195 kHz |  246 kHz |  213 kHz |  286 kHz |
| replace.tail                    |  204 kHz |  227 kHz |  216 kHz |  283 kHz |
| replace.random                  |  153 kHz |  197 kHz |  199 kHz |  240 kHz |
| frame                           |  822 kHz | 1.07 MHz | 1.01 MHz | 1.74 MHz |
| frame.head                      |  944 kHz | 1.06 MHz |  853 kHz | 1.24 MHz |
| frame.middle                    | 1.41 MHz | 1.54 MHz | 1.25 MHz | 2.07 MHz |
| frame.tail                      | 1.55 MHz | 1.64 MHz | 1.36 MHz | 2.31 MHz |
| frame.random                    |  410 kHz |  651 kHz |  826 kHz | 1.83 MHz |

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
| footage              | 1.14 ms | 84.4 µs |   12 µs | 5.54 µs |
| attachments          |  3.4 µs |  2.6 µs | 2.14 µs |  2.1 µs |
| sequence             |   15 ms |  926 µs | 76.4 µs | 9.24 µs |

### Cold paths after compaction

| Method / measurement |    1000 |     100 |      10 |       1 |
| :------------------- | ------: | ------: | ------: | ------: |
| project              |  239 µs |  116 µs | 72.5 µs |   67 µs |
| merge                |  511 µs |  115 µs | 18.6 µs | 8.62 µs |
| footage              | 50.9 µs | 7.92 µs | 3.54 µs | 2.44 µs |
| attachments          | 1.52 µs | 1.68 µs |  920 ns |    1 µs |

### Retained state and snapshot

| Method / measurement        |     1000 |     100 |     10 |      1 |
| :-------------------------- | -------: | ------: | -----: | -----: |
| Causal entries before       | 189680.8 |   18100 |   1850 |    237 |
| Causal entries after        |     1000 |     100 |     10 |      1 |
| Frames before               |     1000 |     100 |     10 |      1 |
| Frames after                |     1000 |     100 |     10 |      1 |
| Library memory before       |  26.5 MB | 2.92 MB | 527 kB | 277 kB |
| Library memory after        |   427 kB |  264 kB | 246 kB | 244 kB |
| Sequence Cues               |  5.42 kB |   459 B | 52.8 B |   15 B |
| Sequence MessagePack        |  6.46 kB |   599 B |  101 B |   54 B |
| Sequence MessagePack + gzip |  4.82 kB |   536 B |  123 B | 74.4 B |

### Gossip since the previous roundtrip

| Method / measurement              |     1000 |    100 |     10 |      1 |
| :-------------------------------- | -------: | -----: | -----: | -----: |
| Messages                          | 245878.4 |  23400 |   2394 |    309 |
| Mean Cues / message               |     15 B | 13.6 B | 13.3 B | 12.1 B |
| Mean MessagePack / message        |   53.7 B | 52.3 B |   52 B | 50.7 B |
| Mean MessagePack + gzip / message |   74.1 B | 72.8 B | 72.3 B | 70.9 B |

Measured on Node.js 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. The constructor is timed only while replacing the previous instance with its compacted Sequence. Transport, benchmark verification, encoding and explicit JS process garbage collection are outside API timings. Memory covers one owner and its runtime, including array slots; referenced application payload contents are excluded, except text code units.
