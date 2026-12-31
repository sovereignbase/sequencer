# text lifecycle

31 December 2026, 00:40 UTC · Local run

Scale: causal entries after acknowledged compaction, in both directions. Actual retained history is recorded separately.
Application validation, optional attachments and batchFor: disabled. No ACKs delivered after Author registration. Each replica restores its own snapshot.
Times and rates are means of independent runs.

## Scale up

### Hot paths since the previous roundtrip

| Method / measurement            |       10 |     100 |     1000 |    10000 |
| :------------------------------ | -------: | ------: | -------: | -------: |
| apply.average                   |  205 kHz | 161 kHz |  141 kHz | 78.8 kHz |
| apply.concurrent                |  252 kHz | 173 kHz |  131 kHz | 68.9 kHz |
| apply.insert                    |  189 kHz | 199 kHz |  225 kHz |  260 kHz |
| apply.insert.concurrent         |  361 kHz | 197 kHz |  143 kHz |  141 kHz |
| apply.insert.head               |  102 kHz | 157 kHz |  210 kHz |  280 kHz |
| apply.insert.concurrent.head    |  308 kHz | 196 kHz |  105 kHz |  140 kHz |
| apply.insert.middle             |  306 kHz | 208 kHz |  243 kHz |  262 kHz |
| apply.insert.concurrent.middle  |  384 kHz | 208 kHz |  151 kHz |  157 kHz |
| apply.insert.tail               |  237 kHz | 236 kHz |  245 kHz |  288 kHz |
| apply.insert.concurrent.tail    |  375 kHz | 235 kHz |  237 kHz |  295 kHz |
| apply.insert.random             |  300 kHz | 229 kHz |  215 kHz |  225 kHz |
| apply.insert.concurrent.random  |  398 kHz | 235 kHz |  169 kHz |  130 kHz |
| apply.remove                    |  219 kHz | 180 kHz |  193 kHz |  227 kHz |
| apply.remove.concurrent         |  280 kHz | 234 kHz |  239 kHz |  276 kHz |
| apply.remove.head               |  182 kHz | 177 kHz |  191 kHz |  235 kHz |
| apply.remove.concurrent.head    |  257 kHz | 234 kHz |  240 kHz |  274 kHz |
| apply.remove.middle             |  233 kHz | 185 kHz |  216 kHz |  263 kHz |
| apply.remove.concurrent.middle  |  328 kHz | 230 kHz |  258 kHz |  283 kHz |
| apply.remove.tail               |  245 kHz | 197 kHz |  210 kHz |  254 kHz |
| apply.remove.concurrent.tail    |  319 kHz | 265 kHz |  229 kHz |  285 kHz |
| apply.remove.random             |  289 kHz | 172 kHz |  169 kHz |  182 kHz |
| apply.remove.concurrent.random  |  240 kHz | 237 kHz |  241 kHz |  272 kHz |
| apply.replace                   |  140 kHz | 115 kHz |  123 kHz |  149 kHz |
| apply.replace.concurrent        |  183 kHz | 129 kHz |  100 kHz | 46.7 kHz |
| apply.replace.head              |  104 kHz | 115 kHz |  124 kHz |  149 kHz |
| apply.replace.concurrent.head   |  187 kHz | 124 kHz | 79.3 kHz | 75.4 kHz |
| apply.replace.middle            |  149 kHz | 124 kHz |  142 kHz |  163 kHz |
| apply.replace.concurrent.middle |  189 kHz | 147 kHz |  116 kHz | 84.7 kHz |
| apply.replace.tail              |  180 kHz | 125 kHz |  115 kHz |  161 kHz |
| apply.replace.concurrent.tail   |  187 kHz | 121 kHz |  133 kHz | 82.1 kHz |
| apply.replace.random            |  152 kHz | 120 kHz |  119 kHz |  130 kHz |
| apply.replace.concurrent.random |  185 kHz | 141 kHz |  125 kHz | 51.1 kHz |
| insert                          |  371 kHz | 249 kHz |  222 kHz |  302 kHz |
| insert.head                     |  361 kHz | 271 kHz |  247 kHz |  341 kHz |
| insert.middle                   |  324 kHz | 239 kHz |  220 kHz |  300 kHz |
| insert.tail                     |  437 kHz | 275 kHz |  268 kHz |  403 kHz |
| insert.random                   |  382 kHz | 234 kHz |  199 kHz |  224 kHz |
| remove                          |  340 kHz | 214 kHz |  219 kHz |  216 kHz |
| remove.head                     |  356 kHz | 229 kHz |  224 kHz |  203 kHz |
| remove.middle                   |  342 kHz | 207 kHz |  240 kHz |  280 kHz |
| remove.tail                     |  309 kHz | 249 kHz |  230 kHz |  218 kHz |
| remove.random                   |  316 kHz | 203 kHz |  191 kHz |  209 kHz |
| replace                         |  207 kHz | 142 kHz |  147 kHz |  156 kHz |
| replace.head                    |  189 kHz | 159 kHz |  145 kHz |  158 kHz |
| replace.middle                  |  192 kHz | 133 kHz |  156 kHz |  149 kHz |
| replace.tail                    |  231 kHz | 143 kHz |  155 kHz |  180 kHz |
| replace.random                  |  225 kHz | 144 kHz |  138 kHz |  147 kHz |
| frame                           |  847 kHz | 465 kHz |  428 kHz |  638 kHz |
| frame.head                      |  633 kHz | 334 kHz |  334 kHz |  561 kHz |
| frame.middle                    |  1.1 MHz | 541 kHz |  521 kHz |  992 kHz |
| frame.tail                      | 1.24 MHz | 760 kHz |  578 kHz | 1.13 MHz |
| frame.random                    | 1.29 MHz | 469 kHz |  390 kHz |  391 kHz |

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
| footage              | 5.34 µs | 15.8 µs |  157 µs | 1.06 ms |
| attachments          | 1.42 µs | 1.92 µs | 3.44 µs | 3.44 µs |
| sequence             | 42.9 µs |  191 µs | 1.98 ms | 16.3 ms |

### Cold paths after compaction

| Method / measurement |      10 |     100 |    1000 |   10000 |
| :------------------- | ------: | ------: | ------: | ------: |
| project              | 86.9 µs |  314 µs | 4.45 ms |  469 ms |
| merge                | 91.6 µs |  431 µs | 5.63 ms |  479 ms |
| footage              |  4.3 µs | 14.5 µs | 64.3 µs | 2.07 ms |
| attachments          | 1.02 µs |  1.5 µs | 2.46 µs | 4.98 µs |

### Retained state and snapshot

| Method / measurement        |      10 |     100 |    1000 |   10000 |
| :-------------------------- | ------: | ------: | ------: | ------: |
| Causal entries before       |    76.2 |   507.2 |  4669.6 | 45203.8 |
| Causal entries after        |    76.2 |   507.2 |  4669.6 | 45203.8 |
| Frames before               |    10.8 |     106 |  1060.4 | 10455.2 |
| Frames after                |    10.8 |     106 |  1060.4 | 10455.2 |
| Library memory before       | 44.9 kB |  102 kB |  715 kB | 6.23 MB |
| Library memory after        | 47.6 kB |  122 kB |  836 kB | 8.02 MB |
| Sequence Cues               |   242 B | 1.92 kB | 19.5 kB |  217 kB |
| Sequence MessagePack        |   293 B | 2.08 kB | 20.7 kB |  228 kB |
| Sequence MessagePack + gzip |   316 B | 1.73 kB | 15.5 kB |  149 kB |

### Gossip since the previous roundtrip

| Method / measurement              |     10 |    100 |   1000 |  10000 |
| :-------------------------------- | -----: | -----: | -----: | -----: |
| Messages                          |   62.2 |  351.2 |   3380 |  32898 |
| Mean Cues / message               | 13.2 B | 14.9 B | 16.1 B |   17 B |
| Mean MessagePack / message        | 53.3 B | 55.2 B | 56.4 B | 57.3 B |
| Mean MessagePack + gzip / message | 73.5 B | 75.4 B | 76.6 B | 77.7 B |

## Scale down

### Hot paths since the previous roundtrip

| Method / measurement            |     1000 |      100 |       10 |        1 |
| :------------------------------ | -------: | -------: | -------: | -------: |
| apply.average                   |   37 kHz |  152 kHz |  207 kHz |  156 kHz |
| apply.concurrent                | 21.4 kHz |  139 kHz |  198 kHz |  156 kHz |
| apply.insert                    |  146 kHz |  239 kHz |  261 kHz |  129 kHz |
| apply.insert.concurrent         | 61.4 kHz |  232 kHz |  263 kHz |  207 kHz |
| apply.insert.head               |  252 kHz |  243 kHz |  206 kHz |   63 kHz |
| apply.insert.concurrent.head    | 67.5 kHz |  213 kHz |  241 kHz |  164 kHz |
| apply.insert.middle             |  237 kHz |  260 kHz |  298 kHz |  181 kHz |
| apply.insert.concurrent.middle  |   88 kHz |  245 kHz |  284 kHz |  241 kHz |
| apply.insert.tail               | 91.5 kHz |  230 kHz |  284 kHz |  211 kHz |
| apply.insert.concurrent.tail    |  284 kHz |  311 kHz |  383 kHz |  228 kHz |
| apply.insert.random             |  225 kHz |  231 kHz |  286 kHz |  329 kHz |
| apply.insert.concurrent.random  | 56.4 kHz |  250 kHz |  243 kHz |  235 kHz |
| apply.remove                    |  245 kHz |  214 kHz |  283 kHz |  256 kHz |
| apply.remove.concurrent         |  304 kHz |  302 kHz |  350 kHz |  328 kHz |
| apply.remove.head               |  260 kHz |  208 kHz |  296 kHz |  237 kHz |
| apply.remove.concurrent.head    |  306 kHz |  312 kHz |  343 kHz |  294 kHz |
| apply.remove.middle             |  293 kHz |  271 kHz |  306 kHz |  287 kHz |
| apply.remove.concurrent.middle  |  343 kHz |  332 kHz |  382 kHz |  361 kHz |
| apply.remove.tail               |  278 kHz |  257 kHz |  289 kHz |  297 kHz |
| apply.remove.concurrent.tail    |  300 kHz |  283 kHz |  360 kHz |  359 kHz |
| apply.remove.random             |  189 kHz |  172 kHz |  255 kHz |  231 kHz |
| apply.remove.concurrent.random  |  282 kHz |  292 kHz |  335 kHz |  332 kHz |
| apply.replace                   |  152 kHz |  148 kHz |  178 kHz |  141 kHz |
| apply.replace.concurrent        | 13.6 kHz | 89.1 kHz |  137 kHz |  108 kHz |
| apply.replace.head              |  160 kHz |  151 kHz |  167 kHz |  106 kHz |
| apply.replace.concurrent.head   | 40.7 kHz |  132 kHz |  163 kHz |  129 kHz |
| apply.replace.middle            |  177 kHz |  149 kHz |  193 kHz |  156 kHz |
| apply.replace.concurrent.middle | 52.5 kHz | 86.1 kHz |  148 kHz |  117 kHz |
| apply.replace.tail              |  142 kHz |  158 kHz |  181 kHz |  175 kHz |
| apply.replace.concurrent.tail   | 91.2 kHz |   96 kHz |  155 kHz |  114 kHz |
| apply.replace.random            |  137 kHz |  139 kHz |  173 kHz |  175 kHz |
| apply.replace.concurrent.random | 30.8 kHz | 95.9 kHz |  129 kHz |  131 kHz |
| insert                          |  247 kHz |  209 kHz |  302 kHz |  273 kHz |
| insert.head                     |  330 kHz |  323 kHz |  379 kHz |  221 kHz |
| insert.middle                   |  287 kHz |  287 kHz |  335 kHz |  331 kHz |
| insert.tail                     |  310 kHz |  180 kHz |  271 kHz |  331 kHz |
| insert.random                   |  219 kHz |  239 kHz |  285 kHz |  410 kHz |
| remove                          |  287 kHz |  283 kHz |  333 kHz |  331 kHz |
| remove.head                     |  299 kHz |  314 kHz |  358 kHz |  347 kHz |
| remove.middle                   |  339 kHz |  294 kHz |  338 kHz |  313 kHz |
| remove.tail                     |  326 kHz |  328 kHz |  347 kHz |  356 kHz |
| remove.random                   |  223 kHz |  235 kHz |  303 kHz |  330 kHz |
| replace                         |  177 kHz |  188 kHz |  214 kHz |  195 kHz |
| replace.head                    |  170 kHz |  185 kHz |  204 kHz |  172 kHz |
| replace.middle                  |  202 kHz |  215 kHz |  252 kHz |  234 kHz |
| replace.tail                    |  194 kHz |  197 kHz |  215 kHz |  193 kHz |
| replace.random                  |  152 kHz |  164 kHz |  199 kHz |  239 kHz |
| frame                           |  758 kHz |  922 kHz | 1.12 MHz | 1.41 MHz |
| frame.head                      |  763 kHz |  949 kHz |  999 kHz |  959 kHz |
| frame.middle                    | 1.24 MHz | 1.37 MHz | 1.45 MHz | 1.82 MHz |
| frame.tail                      | 1.45 MHz | 1.57 MHz |  1.8 MHz | 1.98 MHz |
| frame.random                    |  411 kHz |  529 kHz |  770 kHz | 1.46 MHz |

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
| footage              | 1.35 ms |  315 µs |  328 µs | 6.98 µs |
| attachments          | 4.44 µs | 2.34 µs | 3.88 µs | 1.96 µs |
| sequence             |  129 ms |  105 ms |  121 ms |  130 ms |

### Cold paths after compaction

| Method / measurement |   1000 |    100 |      10 |       1 |
| :------------------- | -----: | -----: | ------: | ------: |
| project              | 1.43 s |  1.6 s |  1.37 s |  1.68 s |
| merge                | 1.51 s | 1.58 s |  1.52 s |  1.67 s |
| footage              | 358 µs | 269 µs |  183 µs | 15.4 µs |
| attachments          | 3.9 µs | 2.9 µs | 2.64 µs | 3.52 µs |

### Retained state and snapshot

| Method / measurement        |     1000 |      100 |       10 |        1 |
| :-------------------------- | -------: | -------: | -------: | -------: |
| Causal entries before       | 224884.6 | 241984.6 | 243734.6 | 243961.6 |
| Causal entries after        | 224884.6 | 241984.6 | 243734.6 | 243961.6 |
| Frames before               |     1000 |      100 |       10 |        1 |
| Frames after                |     1000 |      100 |       10 |        1 |
| Library memory before       |  32.9 MB |  39.9 MB |  42.3 MB |  42.5 MB |
| Library memory after        |  39.9 MB |  42.3 MB |  42.5 MB |  42.5 MB |
| Sequence Cues               |  1.06 MB |  1.13 MB |  1.13 MB |  1.14 MB |
| Sequence MessagePack        |  1.06 MB |  1.13 MB |  1.13 MB |  1.14 MB |
| Sequence MessagePack + gzip |   712 kB |   761 kB |   766 kB |   767 kB |

### Gossip since the previous roundtrip

| Method / measurement              |     1000 |    100 |     10 |      1 |
| :-------------------------------- | -------: | -----: | -----: | -----: |
| Messages                          | 141853.6 |  13500 |   1382 |    179 |
| Mean Cues / message               |   18.9 B | 17.1 B | 16.5 B | 14.9 B |
| Mean MessagePack / message        |   58.7 B | 56.9 B | 56.4 B | 54.8 B |
| Mean MessagePack + gzip / message |   79.3 B | 77.3 B | 76.7 B |   75 B |

Measured on Node.js 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. The constructor is timed only while replacing the previous instance with its compacted Sequence. Transport, benchmark verification, encoding and explicit JS process garbage collection are outside API timings. Memory covers one owner and its runtime, including array slots; referenced application payload contents are excluded, except text code units.
