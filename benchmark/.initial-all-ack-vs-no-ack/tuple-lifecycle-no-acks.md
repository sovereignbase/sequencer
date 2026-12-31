# tuple lifecycle

31 December 2026, 00:40 UTC · Local run

Scale: causal entries after acknowledged compaction, in both directions. Actual retained history is recorded separately.
Application validation, optional attachments and batchFor: disabled. No ACKs delivered after Author registration. Each replica restores its own snapshot.
Times and rates are means of independent runs.

## Scale up

### Hot paths since the previous roundtrip

| Method / measurement            |       10 |      100 |     1000 |    10000 |
| :------------------------------ | -------: | -------: | -------: | -------: |
| apply.average                   |  216 kHz |  158 kHz |  128 kHz | 80.5 kHz |
| apply.concurrent                |  238 kHz |  225 kHz |  143 kHz |  119 kHz |
| apply.insert                    |  223 kHz |  125 kHz |  151 kHz |  142 kHz |
| apply.insert.concurrent         |  384 kHz |  381 kHz |  276 kHz |  284 kHz |
| apply.insert.head               |  118 kHz | 51.5 kHz | 78.4 kHz | 60.9 kHz |
| apply.insert.concurrent.head    |  329 kHz |  325 kHz |  258 kHz |  297 kHz |
| apply.insert.middle             |  303 kHz |  265 kHz |  226 kHz |  246 kHz |
| apply.insert.concurrent.middle  |  421 kHz |  392 kHz |  300 kHz |  299 kHz |
| apply.insert.tail               |  318 kHz |  304 kHz |  265 kHz |  279 kHz |
| apply.insert.concurrent.tail    |  443 kHz |  402 kHz |  307 kHz |  346 kHz |
| apply.insert.random             |  338 kHz |  329 kHz |  223 kHz |  305 kHz |
| apply.insert.concurrent.random  |  401 kHz |  427 kHz |  360 kHz |  399 kHz |
| apply.remove                    |  226 kHz |  171 kHz |  151 kHz |  108 kHz |
| apply.remove.concurrent         |  226 kHz |  211 kHz |  156 kHz |  123 kHz |
| apply.remove.head               |  205 kHz |  186 kHz |  166 kHz |  179 kHz |
| apply.remove.concurrent.head    |  212 kHz |  186 kHz |  154 kHz |  166 kHz |
| apply.remove.middle             |  236 kHz |  149 kHz |  200 kHz |  212 kHz |
| apply.remove.concurrent.middle  |  219 kHz |  197 kHz |  137 kHz |  159 kHz |
| apply.remove.tail               |  240 kHz |  261 kHz |  182 kHz |  196 kHz |
| apply.remove.concurrent.tail    |  223 kHz |  211 kHz |  180 kHz |  189 kHz |
| apply.remove.random             |  241 kHz |  226 kHz |  121 kHz | 49.4 kHz |
| apply.remove.concurrent.random  |  290 kHz |  278 kHz |  208 kHz | 96.1 kHz |
| apply.replace                   |  161 kHz |  128 kHz | 89.2 kHz | 32.1 kHz |
| apply.replace.concurrent        |  180 kHz |  169 kHz | 99.4 kHz | 82.1 kHz |
| apply.replace.head              |  102 kHz | 74.8 kHz | 56.4 kHz | 21.3 kHz |
| apply.replace.concurrent.head   |  142 kHz |  134 kHz |  103 kHz |  124 kHz |
| apply.replace.middle            |  167 kHz |  139 kHz |  108 kHz | 36.4 kHz |
| apply.replace.concurrent.middle |  156 kHz |  146 kHz |  118 kHz |  133 kHz |
| apply.replace.tail              |  186 kHz |  151 kHz |  102 kHz | 34.6 kHz |
| apply.replace.concurrent.tail   |  160 kHz |  146 kHz | 82.1 kHz |  122 kHz |
| apply.replace.random            |  311 kHz |  318 kHz |  194 kHz |  109 kHz |
| apply.replace.concurrent.random |  415 kHz |  405 kHz |  203 kHz | 45.9 kHz |
| insert                          |  383 kHz |  410 kHz |  335 kHz |  301 kHz |
| insert.head                     |  327 kHz |  350 kHz |  271 kHz |  312 kHz |
| insert.middle                   |  395 kHz |  406 kHz |  221 kHz |  224 kHz |
| insert.tail                     |  421 kHz |  421 kHz |  236 kHz |  338 kHz |
| insert.random                   |  400 kHz |  413 kHz |  339 kHz |  304 kHz |
| remove                          |  180 kHz |  185 kHz |  113 kHz |  133 kHz |
| remove.head                     |  173 kHz |  174 kHz |  136 kHz |  156 kHz |
| remove.middle                   |  183 kHz |  185 kHz |  104 kHz |  137 kHz |
| remove.tail                     |  174 kHz |  187 kHz |  105 kHz |  157 kHz |
| remove.random                   |  195 kHz |  197 kHz |  134 kHz |  112 kHz |
| replace                         |  136 kHz |  139 kHz | 73.8 kHz | 84.8 kHz |
| replace.head                    |  119 kHz |  124 kHz | 86.9 kHz | 93.4 kHz |
| replace.middle                  |  125 kHz |  131 kHz | 82.3 kHz | 99.3 kHz |
| replace.tail                    |  144 kHz |  138 kHz | 62.6 kHz |  101 kHz |
| replace.random                  |  166 kHz |  171 kHz | 86.4 kHz | 80.7 kHz |
| frame                           |  788 kHz |  590 kHz |  311 kHz |  444 kHz |
| frame.head                      |  509 kHz |  305 kHz |  203 kHz |  213 kHz |
| frame.middle                    |  865 kHz |  708 kHz |  396 kHz |  742 kHz |
| frame.tail                      |    1 MHz |  934 kHz |  562 kHz |  802 kHz |
| frame.random                    | 1.05 MHz | 1.04 MHz |  570 kHz |  822 kHz |

### Mean measured calls per run

| Method / measurement |   10 |   100 |  1000 |   10000 |
| :------------------- | ---: | ----: | ----: | ------: |
| apply.average        |   24 |    24 |    24 |      24 |
| insert               | 18.4 | 100.4 | 918.8 | 9,095.4 |
| remove               |    8 |     8 |     8 |       8 |
| replace              |    8 |     8 |     8 |       8 |
| frame                |    8 |     8 |     8 |       8 |

### Cold paths before compaction

| Method / measurement |      10 |     100 |    1000 |   10000 |
| :------------------- | ------: | ------: | ------: | ------: |
| footage              | 9.06 µs | 15.3 µs | 18.6 µs | 26.4 µs |
| sequence             | 25.5 µs | 46.5 µs |  223 µs | 1.78 ms |

### Cold paths after compaction

| Method / measurement |      10 |     100 |    1000 |   10000 |
| :------------------- | ------: | ------: | ------: | ------: |
| project              | 83.3 µs |  122 µs |  299 µs |  2.1 ms |
| merge                | 63.9 µs |  119 µs |  468 µs |  3.4 ms |
| footage              |    5 µs | 9.34 µs | 7.58 µs | 10.9 µs |

### Retained state and snapshot

| Method / measurement        |      10 |     100 |    1000 |   10000 |
| :-------------------------- | ------: | ------: | ------: | ------: |
| Causal entries before       |      90 |     262 |  1263.2 |   10536 |
| Causal entries after        |      90 |     262 |  1263.2 |   10536 |
| Frames before               |     100 |     100 |     100 |     100 |
| Frames after                |     100 |     100 |     100 |     100 |
| Library memory before       |   26 kB | 42.2 kB |  147 kB | 1.21 MB |
| Library memory after        | 25.1 kB | 39.9 kB |  130 kB | 1.06 MB |
| Sequence Cues               |   236 B |   705 B | 3.64 kB | 31.1 kB |
| Sequence MessagePack        |   284 B |   875 B | 5.56 kB | 51.2 kB |
| Sequence MessagePack + gzip |   291 B |   720 B | 3.42 kB | 26.4 kB |

### Gossip since the previous roundtrip

| Method / measurement              |     10 |    100 |   1000 |  10000 |
| :-------------------------------- | -----: | -----: | -----: | -----: |
| Messages                          |   58.4 |  140.4 |  958.8 | 9135.4 |
| Mean Cues / message               | 14.4 B | 10.7 B | 8.53 B | 8.74 B |
| Mean MessagePack / message        | 55.4 B | 51.3 B | 49.5 B | 49.8 B |
| Mean MessagePack + gzip / message | 73.4 B | 71.2 B | 70.3 B | 70.7 B |

## Scale down

### Hot paths since the previous roundtrip

| Method / measurement            |     1000 |      100 |       10 |        1 |
| :------------------------------ | -------: | -------: | -------: | -------: |
| apply.average                   |   13 kHz | 53.7 kHz | 58.3 kHz | 67.7 kHz |
| apply.concurrent                | 26.6 kHz |  190 kHz |  141 kHz |  237 kHz |
| apply.insert                    | 57.1 kHz |  123 kHz |  127 kHz |  140 kHz |
| apply.insert.concurrent         |  355 kHz |  410 kHz |  323 kHz |  421 kHz |
| apply.insert.head               | 17.2 kHz | 44.4 kHz | 49.1 kHz | 50.9 kHz |
| apply.insert.concurrent.head    |  273 kHz |  321 kHz |  306 kHz |  432 kHz |
| apply.insert.middle             |  332 kHz |  285 kHz |  280 kHz |  338 kHz |
| apply.insert.concurrent.middle  |  425 kHz |  443 kHz |  322 kHz |  538 kHz |
| apply.insert.tail               |  304 kHz |  347 kHz |  367 kHz |  398 kHz |
| apply.insert.concurrent.tail    |  354 kHz |  466 kHz |  347 kHz |  478 kHz |
| apply.insert.random             |  317 kHz |  346 kHz |  303 kHz |  419 kHz |
| apply.insert.concurrent.random  |  475 kHz |  494 kHz |  447 kHz |  412 kHz |
| apply.remove                    | 17.1 kHz |  111 kHz |  219 kHz |  271 kHz |
| apply.remove.concurrent         |   14 kHz |  203 kHz |  130 kHz |  222 kHz |
| apply.remove.head               |  210 kHz |  201 kHz |  161 kHz |  209 kHz |
| apply.remove.concurrent.head    |  188 kHz |  226 kHz |  214 kHz |  232 kHz |
| apply.remove.middle             |  212 kHz |  127 kHz |  276 kHz |  290 kHz |
| apply.remove.concurrent.middle  | 71.7 kHz |  267 kHz |  191 kHz |  367 kHz |
| apply.remove.tail               |  213 kHz |  288 kHz |  297 kHz |  324 kHz |
| apply.remove.concurrent.tail    |  199 kHz |  217 kHz |  188 kHz |  182 kHz |
| apply.remove.random             | 4.57 kHz |  181 kHz |  230 kHz |  297 kHz |
| apply.remove.concurrent.random  |  5.3 kHz |  201 kHz |  219 kHz |  266 kHz |
| apply.replace                   | 3.76 kHz | 18.4 kHz | 16.3 kHz | 16.3 kHz |
| apply.replace.concurrent        | 45.1 kHz |  130 kHz |  159 kHz |  177 kHz |
| apply.replace.head              | 3.24 kHz | 5.18 kHz | 4.39 kHz | 4.35 kHz |
| apply.replace.concurrent.head   |  126 kHz |  138 kHz |  128 kHz |  153 kHz |
| apply.replace.middle            | 4.46 kHz |  205 kHz |  176 kHz |  193 kHz |
| apply.replace.concurrent.middle |  149 kHz |  113 kHz |  127 kHz |  151 kHz |
| apply.replace.tail              |  3.9 kHz |  192 kHz |  155 kHz |  221 kHz |
| apply.replace.concurrent.tail   |  156 kHz |  122 kHz |  137 kHz |  174 kHz |
| apply.replace.random            | 37.2 kHz |  281 kHz |  344 kHz |  364 kHz |
| apply.replace.concurrent.random |   97 kHz |  378 kHz |  472 kHz |  422 kHz |
| insert                          |  390 kHz |  409 kHz |  325 kHz |  353 kHz |
| insert.head                     |  229 kHz |  331 kHz |  359 kHz |  287 kHz |
| insert.middle                   |  323 kHz |  371 kHz |  223 kHz |  339 kHz |
| insert.tail                     |  353 kHz |  404 kHz |  314 kHz |  439 kHz |
| insert.random                   |  462 kHz |  493 kHz |  443 kHz |  419 kHz |
| remove                          | 24.2 kHz | 90.8 kHz |  147 kHz |  209 kHz |
| remove.head                     |   38 kHz |  116 kHz |  175 kHz |  171 kHz |
| remove.middle                   |   27 kHz | 93.3 kHz |  143 kHz |  241 kHz |
| remove.tail                     | 28.9 kHz |  115 kHz |  189 kHz |  241 kHz |
| remove.random                   | 24.4 kHz |  104 kHz |  161 kHz |  241 kHz |
| replace                         | 70.2 kHz |  128 kHz |  122 kHz |  140 kHz |
| replace.head                    | 92.1 kHz |  132 kHz |  111 kHz |  132 kHz |
| replace.middle                  |  111 kHz |  124 kHz |  108 kHz |  124 kHz |
| replace.tail                    |  126 kHz |  138 kHz |  130 kHz |  167 kHz |
| replace.random                  | 36.5 kHz |  147 kHz |  162 kHz |  168 kHz |
| frame                           |  412 kHz |  488 kHz |  570 kHz |  525 kHz |
| frame.head                      |  234 kHz |  263 kHz |  343 kHz |  261 kHz |
| frame.middle                    |  523 kHz |  635 kHz |  692 kHz |  709 kHz |
| frame.tail                      |  696 kHz |  744 kHz |  695 kHz |  971 kHz |
| frame.random                    |  619 kHz |  909 kHz |  992 kHz | 1.17 MHz |

### Mean measured calls per run

| Method / measurement | 1000 |  100 |   10 |   1 |
| :------------------- | ---: | ---: | ---: | --: |
| apply.average        |   24 |   24 |   24 |  24 |
| insert               |   31 | 13.8 | 17.6 |   9 |
| remove               | 91.6 | 31.6 |   18 |  19 |
| replace              |    8 |    8 |    8 |   8 |
| frame                |    8 |    8 |    8 |   8 |

### Cold paths before compaction

| Method / measurement |    1000 |     100 |      10 |       1 |
| :------------------- | ------: | ------: | ------: | ------: |
| footage              | 15.8 µs | 9.44 µs | 11.2 µs | 11.1 µs |
| sequence             | 1.13 ms |  904 µs | 1.02 ms | 1.05 ms |

### Cold paths after compaction

| Method / measurement |    1000 |     100 |      10 |       1 |
| :------------------- | ------: | ------: | ------: | ------: |
| project              | 4.58 ms |  4.7 ms | 5.23 ms | 4.48 ms |
| merge                | 7.42 ms | 7.37 ms | 7.73 ms | 8.22 ms |
| footage              | 13.5 µs | 12.9 µs | 13.3 µs | 16.5 µs |

### Retained state and snapshot

| Method / measurement        |    1000 |     100 |      10 |       1 |
| :-------------------------- | ------: | ------: | ------: | ------: |
| Causal entries before       | 19897.8 | 20905.2 |   21129 | 21217.2 |
| Causal entries after        | 19897.8 | 20905.2 |   21129 | 21217.2 |
| Frames before               |     100 |     100 |     100 |     100 |
| Frames after                |     100 |     100 |     100 |     100 |
| Library memory before       | 1.69 MB | 2.11 MB | 2.17 MB | 2.18 MB |
| Library memory after        | 1.32 MB | 1.33 MB | 1.34 MB | 1.34 MB |
| Sequence Cues               |   40 kB | 40.2 kB | 40.4 kB | 40.6 kB |
| Sequence MessagePack        |   42 kB | 40.4 kB | 40.5 kB | 40.7 kB |
| Sequence MessagePack + gzip | 25.9 kB | 25.3 kB | 25.5 kB | 25.7 kB |

### Gossip since the previous roundtrip

| Method / measurement              |    1000 |   100 |     10 |      1 |
| :-------------------------------- | ------: | ----: | -----: | -----: |
| Messages                          |   154.6 |  77.4 |   67.6 |     60 |
| Mean Cues / message               |   886 B | 180 B | 40.6 B | 14.7 B |
| Mean MessagePack / message        | 1.11 kB | 257 B | 88.1 B | 56.3 B |
| Mean MessagePack + gzip / message |   390 B | 138 B | 85.3 B | 75.2 B |

Measured on Node.js 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. The constructor is timed only while replacing the previous instance with its compacted Sequence. Transport, benchmark verification, encoding and explicit JS process garbage collection are outside API timings. Memory covers one owner and its runtime, including array slots; referenced application payload contents are excluded, except text code units.
