# tuple lifecycle

31 December 2026, 00:34 UTC · Local run

Scale: causal entries after acknowledged compaction, in both directions. Actual retained history is recorded separately.
Application validation, optional attachments and batchFor: disabled. All ACKs delivered.
Times and rates are means of independent runs.

## Scale up

### Hot paths since the previous roundtrip

| Method / measurement            |       10 |      100 |     1000 |    10000 |
| :------------------------------ | -------: | -------: | -------: | -------: |
| apply.average                   |  182 kHz |  185 kHz |  153 kHz | 97.3 kHz |
| apply.concurrent                |  207 kHz |  218 kHz |  187 kHz |  145 kHz |
| apply.insert                    |  207 kHz |  203 kHz |  177 kHz |  110 kHz |
| apply.insert.concurrent         |  314 kHz |  335 kHz |  293 kHz |  261 kHz |
| apply.insert.head               |  117 kHz |  109 kHz | 93.8 kHz | 49.6 kHz |
| apply.insert.concurrent.head    |  310 kHz |  331 kHz |  293 kHz |  253 kHz |
| apply.insert.middle             |  256 kHz |  272 kHz |  246 kHz |  245 kHz |
| apply.insert.concurrent.middle  |  300 kHz |  329 kHz |  293 kHz |  277 kHz |
| apply.insert.tail               |  290 kHz |  315 kHz |  246 kHz |  249 kHz |
| apply.insert.concurrent.tail    |  323 kHz |  338 kHz |  284 kHz |  319 kHz |
| apply.insert.random             |  302 kHz |  301 kHz |  301 kHz |  252 kHz |
| apply.insert.concurrent.random  |  326 kHz |  346 kHz |  325 kHz |  276 kHz |
| apply.remove                    |  182 kHz |  190 kHz |  159 kHz |  140 kHz |
| apply.remove.concurrent         |  212 kHz |  208 kHz |  196 kHz |  161 kHz |
| apply.remove.head               |  173 kHz |  177 kHz |  152 kHz |  151 kHz |
| apply.remove.concurrent.head    |  203 kHz |  219 kHz |  193 kHz |  173 kHz |
| apply.remove.middle             |  188 kHz |  223 kHz |  185 kHz |  201 kHz |
| apply.remove.concurrent.middle  |  208 kHz |  168 kHz |  190 kHz |  202 kHz |
| apply.remove.tail               |  178 kHz |  215 kHz |  167 kHz |  169 kHz |
| apply.remove.concurrent.tail    |  208 kHz |  224 kHz |  210 kHz |  182 kHz |
| apply.remove.random             |  194 kHz |  171 kHz |  159 kHz | 94.2 kHz |
| apply.remove.concurrent.random  |  230 kHz |  238 kHz |  205 kHz |  150 kHz |
| apply.replace                   |  124 kHz |  122 kHz | 97.1 kHz | 46.5 kHz |
| apply.replace.concurrent        |  154 kHz |  167 kHz |  137 kHz | 96.7 kHz |
| apply.replace.head              | 85.8 kHz | 74.6 kHz |   68 kHz | 26.2 kHz |
| apply.replace.concurrent.head   |  120 kHz |  139 kHz |  129 kHz |  128 kHz |
| apply.replace.middle            |  120 kHz |  139 kHz |  102 kHz | 66.5 kHz |
| apply.replace.concurrent.middle |  141 kHz |  144 kHz |  137 kHz |  146 kHz |
| apply.replace.tail              |  134 kHz |  144 kHz | 99.6 kHz |   67 kHz |
| apply.replace.concurrent.tail   |  150 kHz |  164 kHz |  131 kHz |  153 kHz |
| apply.replace.random            |  207 kHz |  199 kHz |  192 kHz | 96.5 kHz |
| apply.replace.concurrent.random |  259 kHz |  276 kHz |  174 kHz | 72.4 kHz |
| insert                          |  337 kHz |  404 kHz |  317 kHz |  306 kHz |
| insert.head                     |  294 kHz |  325 kHz |  264 kHz |  230 kHz |
| insert.middle                   |  350 kHz |  354 kHz |  262 kHz |  273 kHz |
| insert.tail                     |  345 kHz |  364 kHz |  285 kHz |  293 kHz |
| insert.random                   |  361 kHz |  413 kHz |  319 kHz |  306 kHz |
| remove                          |  148 kHz |  141 kHz |  103 kHz | 78.8 kHz |
| remove.head                     |  138 kHz |  126 kHz |  102 kHz |  118 kHz |
| remove.middle                   |  153 kHz |  161 kHz |  114 kHz | 91.5 kHz |
| remove.tail                     |  142 kHz |  164 kHz |  140 kHz |  109 kHz |
| remove.random                   |  163 kHz |  156 kHz |  114 kHz | 83.1 kHz |
| replace                         |  119 kHz |  124 kHz | 92.7 kHz |   81 kHz |
| replace.head                    |  102 kHz |  107 kHz | 92.2 kHz | 82.7 kHz |
| replace.middle                  |  114 kHz |  122 kHz | 95.4 kHz |  107 kHz |
| replace.tail                    |  120 kHz |  123 kHz | 88.8 kHz | 97.5 kHz |
| replace.random                  |  149 kHz |  155 kHz |  114 kHz | 66.3 kHz |
| frame                           |  779 kHz |  783 kHz |  449 kHz |  447 kHz |
| frame.head                      |  521 kHz |  516 kHz |  274 kHz |  222 kHz |
| frame.middle                    |  903 kHz |  866 kHz |  482 kHz |  636 kHz |
| frame.tail                      |  978 kHz |  970 kHz |  718 kHz |  752 kHz |
| frame.random                    | 1.03 MHz | 1.03 MHz |  749 kHz |  787 kHz |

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
| footage              | 10.6 µs | 14.3 µs | 15.1 µs |   20 µs |
| sequence             | 28.3 µs | 50.7 µs |  265 µs | 3.61 ms |

### Cold paths after compaction

| Method / measurement |      10 |     100 |    1000 |   10000 |
| :------------------- | ------: | ------: | ------: | ------: |
| project              | 61.4 µs | 68.7 µs |  245 µs | 2.09 ms |
| merge                | 20.8 µs |   53 µs |  341 µs | 2.53 ms |
| footage              | 7.16 µs | 9.54 µs | 7.38 µs | 14.5 µs |

### Retained state and snapshot

| Method / measurement        |      10 |     100 |    1000 |   10000 |
| :-------------------------- | ------: | ------: | ------: | ------: |
| Causal entries before       |      90 |     182 |  1101.2 | 10272.8 |
| Causal entries after        |      10 |     100 |    1000 |   10000 |
| Frames before               |     100 |     100 |     100 |     100 |
| Frames after                |     100 |     100 |     100 |     100 |
| Library memory before       | 11.6 kB | 23.8 kB |  112 kB | 1.02 MB |
| Library memory after        |  5.6 kB | 15.2 kB |  103 kB | 1.04 MB |
| Sequence Cues               |  58.2 B |   343 B | 3.04 kB | 29.9 kB |
| Sequence MessagePack        |   106 B |   513 B | 4.96 kB |   50 kB |
| Sequence MessagePack + gzip |   126 B |   440 B | 2.93 kB | 25.3 kB |

### Gossip since the previous roundtrip

| Method / measurement              |     10 |    100 |   1000 |  10000 |
| :-------------------------------- | -----: | -----: | -----: | -----: |
| Messages                          |   86.4 |  168.4 |  989.2 | 9167.2 |
| Mean Cues / message               |   12 B | 10.1 B | 8.44 B | 8.64 B |
| Mean MessagePack / message        | 51.2 B | 49.8 B | 49.3 B | 49.6 B |
| Mean MessagePack + gzip / message | 71.5 B | 70.4 B | 70.1 B | 70.6 B |

## Scale down

### Hot paths since the previous roundtrip

| Method / measurement            |     1000 |      100 |       10 |        1 |
| :------------------------------ | -------: | -------: | -------: | -------: |
| apply.average                   | 35.2 kHz |  125 kHz |  127 kHz |  142 kHz |
| apply.concurrent                |  100 kHz |  203 kHz |  137 kHz |  196 kHz |
| apply.insert                    |   76 kHz |  136 kHz |  162 kHz |  120 kHz |
| apply.insert.concurrent         |  338 kHz |  356 kHz |  314 kHz |  277 kHz |
| apply.insert.head               | 23.4 kHz | 55.4 kHz | 93.4 kHz | 63.4 kHz |
| apply.insert.concurrent.head    |  297 kHz |  350 kHz |  385 kHz |  251 kHz |
| apply.insert.middle             |  265 kHz |  244 kHz |  236 kHz |  191 kHz |
| apply.insert.concurrent.middle  |  366 kHz |  364 kHz |  314 kHz |  322 kHz |
| apply.insert.tail               |  342 kHz |  323 kHz |  210 kHz |  298 kHz |
| apply.insert.concurrent.tail    |  368 kHz |  369 kHz |  299 kHz |  277 kHz |
| apply.insert.random             |  366 kHz |  326 kHz |  290 kHz |  230 kHz |
| apply.insert.concurrent.random  |  361 kHz |  385 kHz |  319 kHz |  372 kHz |
| apply.remove                    | 64.6 kHz |  109 kHz |  173 kHz |  156 kHz |
| apply.remove.concurrent         | 65.6 kHz |  191 kHz |  146 kHz |  211 kHz |
| apply.remove.head               |  166 kHz |  163 kHz |  166 kHz |  128 kHz |
| apply.remove.concurrent.head    |  221 kHz |  194 kHz |  195 kHz |  196 kHz |
| apply.remove.middle             |  200 kHz |  138 kHz |  186 kHz |  209 kHz |
| apply.remove.concurrent.middle  |  121 kHz |  218 kHz |  126 kHz |  225 kHz |
| apply.remove.tail               |  200 kHz |  239 kHz |  215 kHz |  233 kHz |
| apply.remove.concurrent.tail    |  246 kHz |  208 kHz |  205 kHz |  234 kHz |
| apply.remove.random             | 22.2 kHz |  171 kHz |  210 kHz |  134 kHz |
| apply.remove.concurrent.random  | 28.5 kHz |  214 kHz |  226 kHz |  244 kHz |
| apply.replace                   | 9.21 kHz | 83.2 kHz |  108 kHz |  105 kHz |
| apply.replace.concurrent        | 98.3 kHz |  163 kHz |  105 kHz |  147 kHz |
| apply.replace.head              | 4.31 kHz | 41.5 kHz | 70.1 kHz |   66 kHz |
| apply.replace.concurrent.head   |  149 kHz |  128 kHz |  122 kHz | 97.1 kHz |
| apply.replace.middle            | 12.9 kHz |  148 kHz |  125 kHz |  118 kHz |
| apply.replace.concurrent.middle |  168 kHz |  145 kHz |  134 kHz |  134 kHz |
| apply.replace.tail              | 13.1 kHz |  145 kHz |  138 kHz |  142 kHz |
| apply.replace.concurrent.tail   |  172 kHz |  177 kHz | 86.8 kHz |  182 kHz |
| apply.replace.random            | 65.9 kHz |  189 kHz |  220 kHz |  155 kHz |
| apply.replace.concurrent.random | 82.5 kHz |  301 kHz |  220 kHz |  338 kHz |
| insert                          |  421 kHz |  293 kHz |  280 kHz |  226 kHz |
| insert.head                     |  294 kHz |  246 kHz |  266 kHz |  230 kHz |
| insert.middle                   |  317 kHz |  357 kHz |  252 kHz |  231 kHz |
| insert.tail                     |  345 kHz |  300 kHz |  254 kHz |  235 kHz |
| insert.random                   |  468 kHz |  332 kHz |  327 kHz |  261 kHz |
| remove                          |   28 kHz | 85.6 kHz |  135 kHz |  132 kHz |
| remove.head                     | 48.8 kHz | 94.8 kHz |  150 kHz |  144 kHz |
| remove.middle                   | 37.2 kHz |   94 kHz |  127 kHz |  132 kHz |
| remove.tail                     | 49.3 kHz |  106 kHz |  152 kHz |  184 kHz |
| remove.random                   | 26.2 kHz |  101 kHz |  160 kHz |  156 kHz |
| replace                         | 85.5 kHz |  106 kHz | 85.5 kHz |  104 kHz |
| replace.head                    |  118 kHz | 99.9 kHz | 94.6 kHz | 86.7 kHz |
| replace.middle                  |  134 kHz |  116 kHz |  101 kHz |  103 kHz |
| replace.tail                    |  139 kHz |  131 kHz | 98.4 kHz |  116 kHz |
| replace.random                  | 43.9 kHz |  116 kHz |  119 kHz |  136 kHz |
| frame                           |  535 kHz |  544 kHz |  494 kHz |  589 kHz |
| frame.head                      |  287 kHz |  272 kHz |  297 kHz |  415 kHz |
| frame.middle                    |  743 kHz |  735 kHz |  649 kHz |  729 kHz |
| frame.tail                      |  858 kHz |  894 kHz |  778 kHz |  692 kHz |
| frame.random                    |  792 kHz |  942 kHz |  687 kHz |  804 kHz |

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
| footage              | 15.2 µs | 14.5 µs | 22.1 µs | 17.6 µs |
| sequence             | 1.53 ms |  194 µs | 74.2 µs | 35.7 µs |

### Cold paths after compaction

| Method / measurement |   1000 |     100 |      10 |       1 |
| :------------------- | -----: | ------: | ------: | ------: |
| project              | 200 µs | 87.3 µs |  163 µs | 69.4 µs |
| merge                | 239 µs | 44.4 µs | 20.6 µs | 11.4 µs |
| footage              |   7 µs | 4.94 µs | 6.68 µs | 4.94 µs |

### Retained state and snapshot

| Method / measurement        |    1000 |     100 |      10 |       1 |
| :-------------------------- | ------: | ------: | ------: | ------: |
| Causal entries before       | 19361.8 |  2007.4 |   323.8 |    98.2 |
| Causal entries after        |    1000 |     100 |      10 |       1 |
| Frames before               |     100 |     100 |     100 |     100 |
| Frames after                |     100 |     100 |     100 |     100 |
| Library memory before       | 1.65 MB |  241 kB | 70.9 kB | 54.7 kB |
| Library memory after        |  145 kB | 58.2 kB | 47.2 kB | 44.5 kB |
| Sequence Cues               | 3.96 kB |   496 B |    46 B |    17 B |
| Sequence MessagePack        | 6.01 kB |   726 B |   114 B |    58 B |
| Sequence MessagePack + gzip | 2.75 kB |   409 B |   136 B |    79 B |

### Gossip since the previous roundtrip

| Method / measurement              |  1000 |    100 |     10 |      1 |
| :-------------------------------- | ----: | -----: | -----: | -----: |
| Messages                          | 269.2 |  129.8 |  105.6 |   99.2 |
| Mean Cues / message               | 203 B | 51.8 B | 18.8 B |   12 B |
| Mean MessagePack / message        | 242 B |   91 B | 58.5 B | 51.4 B |
| Mean MessagePack + gzip / message | 189 B | 96.2 B | 76.4 B | 71.8 B |

Measured on Node.js 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. The constructor is timed only while replacing the previous instance with its compacted Sequence. Transport, benchmark verification, encoding and explicit JS process garbage collection are outside API timings. Memory covers one owner and its runtime, including array slots; referenced application payload contents are excluded, except text code units.
