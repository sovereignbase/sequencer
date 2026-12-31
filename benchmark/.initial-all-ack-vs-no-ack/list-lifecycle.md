# list lifecycle

31 December 2026, 00:32 UTC · Local run

Scale: causal entries after acknowledged compaction, in both directions. Actual retained history is recorded separately.
Application validation, optional attachments and batchFor: disabled. All ACKs delivered.
Times and rates are means of independent runs.

## Scale up

### Hot paths since the previous roundtrip

| Method / measurement            |       10 |      100 |    1000 |    10000 |
| :------------------------------ | -------: | -------: | ------: | -------: |
| apply.average                   |  185 kHz |  174 kHz | 169 kHz | 80.4 kHz |
| apply.concurrent                |  203 kHz |  184 kHz | 171 kHz | 63.4 kHz |
| apply.insert                    |  211 kHz |  215 kHz | 245 kHz |  274 kHz |
| apply.insert.concurrent         |  267 kHz |  225 kHz | 235 kHz |  113 kHz |
| apply.insert.head               |  115 kHz |  153 kHz | 225 kHz |  279 kHz |
| apply.insert.concurrent.head    |  265 kHz |  219 kHz | 239 kHz |  148 kHz |
| apply.insert.middle             |  297 kHz |  231 kHz | 251 kHz |  288 kHz |
| apply.insert.concurrent.middle  |  316 kHz |  220 kHz | 243 kHz | 98.6 kHz |
| apply.insert.tail               |  270 kHz |  251 kHz | 278 kHz |  305 kHz |
| apply.insert.concurrent.tail    |  259 kHz |  250 kHz | 253 kHz |  302 kHz |
| apply.insert.random             |  316 kHz |  287 kHz | 238 kHz |  250 kHz |
| apply.insert.concurrent.random  |  276 kHz |  223 kHz | 236 kHz |  104 kHz |
| apply.remove                    |  236 kHz |  198 kHz | 189 kHz |  246 kHz |
| apply.remove.concurrent         |  218 kHz |  231 kHz | 227 kHz |  260 kHz |
| apply.remove.head               |  223 kHz |  164 kHz | 179 kHz |  246 kHz |
| apply.remove.concurrent.head    |  228 kHz |  219 kHz | 226 kHz |  269 kHz |
| apply.remove.middle             |  229 kHz |  212 kHz | 230 kHz |  280 kHz |
| apply.remove.concurrent.middle  |  251 kHz |  229 kHz | 241 kHz |  290 kHz |
| apply.remove.tail               |  244 kHz |  216 kHz | 225 kHz |  271 kHz |
| apply.remove.concurrent.tail    |  252 kHz |  236 kHz | 234 kHz |  271 kHz |
| apply.remove.random             |  254 kHz |  226 kHz | 188 kHz |  203 kHz |
| apply.remove.concurrent.random  |  180 kHz |  253 kHz | 217 kHz |  220 kHz |
| apply.replace                   |  122 kHz |  119 kHz | 130 kHz |  151 kHz |
| apply.replace.concurrent        |  158 kHz |  134 kHz | 122 kHz | 48.6 kHz |
| apply.replace.head              | 98.9 kHz | 95.9 kHz | 127 kHz |  150 kHz |
| apply.replace.concurrent.head   |  164 kHz |  141 kHz | 123 kHz | 74.2 kHz |
| apply.replace.middle            |  139 kHz |  124 kHz | 128 kHz |  166 kHz |
| apply.replace.concurrent.middle |  159 kHz |  129 kHz | 121 kHz |  123 kHz |
| apply.replace.tail              |  164 kHz |  143 kHz | 135 kHz |  164 kHz |
| apply.replace.concurrent.tail   |  172 kHz |  139 kHz | 131 kHz |  111 kHz |
| apply.replace.random            |  124 kHz |  129 kHz | 132 kHz |  132 kHz |
| apply.replace.concurrent.random |  163 kHz |  137 kHz | 139 kHz | 62.8 kHz |
| insert                          |  309 kHz |  256 kHz | 251 kHz |  289 kHz |
| insert.head                     |  324 kHz |  292 kHz | 259 kHz |  342 kHz |
| insert.middle                   |  284 kHz |  246 kHz | 251 kHz |  295 kHz |
| insert.tail                     |  329 kHz |  282 kHz | 279 kHz |  354 kHz |
| insert.random                   |  318 kHz |  222 kHz | 223 kHz |  216 kHz |
| remove                          |  248 kHz |  195 kHz | 197 kHz |  215 kHz |
| remove.head                     |  262 kHz |  214 kHz | 205 kHz |  221 kHz |
| remove.middle                   |  227 kHz |  201 kHz | 217 kHz |  243 kHz |
| remove.tail                     |  230 kHz |  204 kHz | 199 kHz |  221 kHz |
| remove.random                   |  240 kHz |  182 kHz | 177 kHz |  185 kHz |
| replace                         |  168 kHz |  152 kHz | 149 kHz |  164 kHz |
| replace.head                    |  170 kHz |  156 kHz | 153 kHz |  164 kHz |
| replace.middle                  |  150 kHz |  152 kHz | 156 kHz |  171 kHz |
| replace.tail                    |  181 kHz |  161 kHz | 155 kHz |  195 kHz |
| replace.random                  |  184 kHz |  145 kHz | 136 kHz |  140 kHz |
| frame                           |  884 kHz |  503 kHz | 559 kHz |  737 kHz |
| frame.head                      |  556 kHz |  440 kHz | 440 kHz |  734 kHz |
| frame.middle                    | 1.04 MHz |  622 kHz | 745 kHz | 1.29 MHz |
| frame.tail                      | 1.42 MHz |  717 kHz | 758 kHz | 1.38 MHz |
| frame.random                    |    1 MHz |  422 kHz | 463 kHz |  396 kHz |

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
| footage              | 5.86 µs | 27.4 µs |  127 µs | 1.32 ms |
| attachments          | 1.74 µs |  3.1 µs | 2.42 µs |  3.6 µs |
| sequence             |   25 µs |  110 µs |  488 µs | 5.87 ms |

### Cold paths after compaction

| Method / measurement |      10 |     100 |    1000 |   10000 |
| :------------------- | ------: | ------: | ------: | ------: |
| project              | 61.3 µs |  110 µs |  296 µs | 2.16 ms |
| merge                | 21.4 µs |  102 µs |  628 µs | 4.93 ms |
| footage              | 2.86 µs | 9.82 µs | 53.1 µs |  311 µs |
| attachments          |  980 ns | 1.78 µs | 2.02 µs | 3.06 µs |

### Retained state and snapshot

| Method / measurement        |      10 |     100 |    1000 |   10000 |
| :-------------------------- | ------: | ------: | ------: | ------: |
| Causal entries before       |    76.2 |     441 |  4262.4 | 41534.2 |
| Causal entries after        |      10 |     100 |    1000 |   10000 |
| Frames before               |    10.8 |     106 |  1060.4 | 10455.2 |
| Frames after                |    10.8 |     106 |  1060.4 | 10455.2 |
| Library memory before       | 29.4 kB | 83.9 kB |  587 kB | 5.46 MB |
| Library memory after        | 20.1 kB | 39.3 kB |  215 kB | 2.19 MB |
| Sequence Cues               |  47.2 B |   412 B | 4.23 kB | 46.4 kB |
| Sequence MessagePack        |    96 B |   667 B | 7.42 kB | 77.8 kB |
| Sequence MessagePack + gzip |   117 B |   593 B | 5.31 kB | 54.7 kB |

### Gossip since the previous roundtrip

| Method / measurement              |     10 |    100 |   1000 |   10000 |
| :-------------------------------- | -----: | -----: | -----: | ------: |
| Messages                          |  100.4 |  553.6 | 5315.2 | 51698.4 |
| Mean Cues / message               | 11.3 B | 12.6 B | 13.5 B |  14.2 B |
| Mean MessagePack / message        | 50.2 B | 52.1 B | 53.5 B |  54.2 B |
| Mean MessagePack + gzip / message | 70.5 B | 72.3 B | 73.8 B |  74.5 B |

## Scale down

### Hot paths since the previous roundtrip

| Method / measurement            |     1000 |      100 |       10 |        1 |
| :------------------------------ | -------: | -------: | -------: | -------: |
| apply.average                   |  120 kHz |  221 kHz |  233 kHz |  199 kHz |
| apply.concurrent                |  101 kHz |  225 kHz |  243 kHz |  213 kHz |
| apply.insert                    |  216 kHz |  276 kHz |  281 kHz |  268 kHz |
| apply.insert.concurrent         |  147 kHz |  251 kHz |  274 kHz |  242 kHz |
| apply.insert.head               |  256 kHz |  280 kHz |  225 kHz |  178 kHz |
| apply.insert.concurrent.head    |  149 kHz |  286 kHz |  277 kHz |  283 kHz |
| apply.insert.middle             |  266 kHz |  301 kHz |  320 kHz |  336 kHz |
| apply.insert.concurrent.middle  |  147 kHz |  243 kHz |  263 kHz |  341 kHz |
| apply.insert.tail               |  173 kHz |  265 kHz |  308 kHz |  322 kHz |
| apply.insert.concurrent.tail    |  325 kHz |  313 kHz |  349 kHz |  293 kHz |
| apply.insert.random             |  212 kHz |  287 kHz |  310 kHz |  330 kHz |
| apply.insert.concurrent.random  |  150 kHz |  245 kHz |  254 kHz |  213 kHz |
| apply.remove                    |  259 kHz |  270 kHz |  276 kHz |  212 kHz |
| apply.remove.concurrent         |  297 kHz |  307 kHz |  303 kHz |  290 kHz |
| apply.remove.head               |  273 kHz |  266 kHz |  241 kHz |  234 kHz |
| apply.remove.concurrent.head    |  315 kHz |  318 kHz |  294 kHz |  298 kHz |
| apply.remove.middle             |  304 kHz |  301 kHz |  304 kHz |  252 kHz |
| apply.remove.concurrent.middle  |  330 kHz |  337 kHz |  324 kHz |  292 kHz |
| apply.remove.tail               |  284 kHz |  282 kHz |  306 kHz |  192 kHz |
| apply.remove.concurrent.tail    |  277 kHz |  291 kHz |  304 kHz |  325 kHz |
| apply.remove.random             |  201 kHz |  240 kHz |  276 kHz |  274 kHz |
| apply.remove.concurrent.random  |  275 kHz |  287 kHz |  305 kHz |  289 kHz |
| apply.replace                   |  154 kHz |  163 kHz |  168 kHz |  144 kHz |
| apply.replace.concurrent        | 75.7 kHz |  181 kHz |  190 kHz |  169 kHz |
| apply.replace.head              |  152 kHz |  158 kHz |  151 kHz |  126 kHz |
| apply.replace.concurrent.head   | 88.1 kHz |  164 kHz |  171 kHz |  162 kHz |
| apply.replace.middle            |  170 kHz |  174 kHz |  182 kHz |  172 kHz |
| apply.replace.concurrent.middle |   99 kHz |  203 kHz |  204 kHz |  193 kHz |
| apply.replace.tail              |  164 kHz |  174 kHz |  174 kHz |  139 kHz |
| apply.replace.concurrent.tail   |  132 kHz |  204 kHz |  206 kHz |  184 kHz |
| apply.replace.random            |  135 kHz |  151 kHz |  173 kHz |  164 kHz |
| apply.replace.concurrent.random | 92.8 kHz |  168 kHz |  188 kHz |  162 kHz |
| insert                          |  217 kHz |  206 kHz |  297 kHz |  250 kHz |
| insert.head                     |  338 kHz |  305 kHz |  318 kHz |  203 kHz |
| insert.middle                   |  276 kHz |  296 kHz |  300 kHz |  290 kHz |
| insert.tail                     |  241 kHz |  188 kHz |  308 kHz |  360 kHz |
| insert.random                   |  205 kHz |  231 kHz |  285 kHz |  244 kHz |
| remove                          |  256 kHz |  284 kHz |  286 kHz |  271 kHz |
| remove.head                     |  275 kHz |  288 kHz |  301 kHz |  304 kHz |
| remove.middle                   |  295 kHz |  303 kHz |  289 kHz |  295 kHz |
| remove.tail                     |  281 kHz |  305 kHz |  286 kHz |  269 kHz |
| remove.random                   |  199 kHz |  248 kHz |  275 kHz |  234 kHz |
| replace                         |  179 kHz |  193 kHz |  197 kHz |  170 kHz |
| replace.head                    |  183 kHz |  190 kHz |  182 kHz |  160 kHz |
| replace.middle                  |  213 kHz |  217 kHz |  213 kHz |  218 kHz |
| replace.tail                    |  194 kHz |  205 kHz |  212 kHz |  208 kHz |
| replace.random                  |  142 kHz |  169 kHz |  187 kHz |  139 kHz |
| frame                           |  796 kHz | 1.03 MHz | 1.01 MHz | 1.24 MHz |
| frame.head                      |  992 kHz |  1.1 MHz |  980 kHz |  893 kHz |
| frame.middle                    | 1.54 MHz | 1.58 MHz | 1.42 MHz | 1.66 MHz |
| frame.tail                      |  1.7 MHz | 1.78 MHz | 1.54 MHz | 1.73 MHz |
| frame.random                    |  363 kHz |  567 kHz |  660 kHz | 1.24 MHz |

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
| footage              | 1.24 ms | 92.8 µs | 16.6 µs |   10 µs |
| attachments          | 3.98 µs |  3.8 µs | 2.22 µs | 2.94 µs |
| sequence             | 17.4 ms |  996 µs | 86.4 µs | 16.5 µs |

### Cold paths after compaction

| Method / measurement |    1000 |     100 |      10 |       1 |
| :------------------- | ------: | ------: | ------: | ------: |
| project              |  275 µs |  106 µs | 72.2 µs | 95.6 µs |
| merge                |  589 µs |  115 µs | 22.1 µs | 10.1 µs |
| footage              | 24.7 µs | 5.44 µs | 2.72 µs | 3.16 µs |
| attachments          |  1.6 µs | 1.18 µs | 1.06 µs | 1.42 µs |

### Retained state and snapshot

| Method / measurement        |     1000 |    100 |     10 |      1 |
| :-------------------------- | -------: | -----: | -----: | -----: |
| Causal entries before       | 189680.8 |  18100 |   1850 |    237 |
| Causal entries after        |     1000 |    100 |     10 |      1 |
| Frames before               |     1000 |    100 |     10 |      1 |
| Frames after                |     1000 |    100 |     10 |      1 |
| Library memory before       |  26.3 MB | 2.9 MB | 525 kB | 277 kB |
| Library memory after        |   434 kB | 266 kB | 247 kB | 245 kB |
| Sequence Cues               |  5.45 kB |  459 B | 51.8 B |   15 B |
| Sequence MessagePack        |  10.5 kB |   1 kB |  140 B |   58 B |
| Sequence MessagePack + gzip |  6.55 kB |  712 B |  146 B |   79 B |

### Gossip since the previous roundtrip

| Method / measurement              |     1000 |    100 |     10 |      1 |
| :-------------------------------- | -------: | -----: | -----: | -----: |
| Messages                          | 245878.4 |  23400 |   2394 |    309 |
| Mean Cues / message               |     15 B | 13.7 B | 13.3 B | 12.1 B |
| Mean MessagePack / message        |   54.7 B | 53.6 B | 53.2 B |   52 B |
| Mean MessagePack + gzip / message |   75.4 B | 73.9 B | 73.6 B | 72.2 B |

Measured on Node.js 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. The constructor is timed only while replacing the previous instance with its compacted Sequence. Transport, benchmark verification, encoding and explicit JS process garbage collection are outside API timings. Memory covers one owner and its runtime, including array slots; referenced application payload contents are excluded, except text code units.
