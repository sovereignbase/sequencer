# text lifecycle

29 December 2026, 18:07 UTC · Local run

Scale: causal entries retained after the sequence-project roundtrip, in both directions. The pre-compaction history is recorded separately.
Application validation, optional attachments and batchFor: disabled. Registered Authors exchange acknowledgements.
Times and rates are means of independent runs.

## Scale up

### Hot paths since the previous roundtrip

| Method / measurement | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| apply.average | 105 kHz | 124 kHz | 73.8 kHz | 31 kHz | 11.7 kHz |
| apply.concurrent | 95.5 kHz | 126 kHz | 68.3 kHz | 23.8 kHz | 7.85 kHz |
| apply.insert | 167 kHz | 181 kHz | 118 kHz | 148 kHz | 115 kHz |
| apply.insert.concurrent | 135 kHz | 169 kHz | 91.6 kHz | 63 kHz | 47.5 kHz |
| apply.insert.head | 137 kHz | 176 kHz | 112 kHz | 156 kHz | 122 kHz |
| apply.insert.concurrent.head | 183 kHz | 155 kHz | 104 kHz | 71.5 kHz | 62 kHz |
| apply.insert.middle | 174 kHz | 185 kHz | 120 kHz | 161 kHz | 110 kHz |
| apply.insert.concurrent.middle | 183 kHz | 165 kHz | 87.7 kHz | 60.5 kHz | 42.7 kHz |
| apply.insert.tail | 194 kHz | 157 kHz | 124 kHz | 167 kHz | 117 kHz |
| apply.insert.concurrent.tail | 95.6 kHz | 191 kHz | 105 kHz | 137 kHz | 112 kHz |
| apply.insert.random | 218 kHz | 219 kHz | 119 kHz | 126 kHz | 110 kHz |
| apply.insert.concurrent.random | 195 kHz | 176 kHz | 93.8 kHz | 67 kHz | 48.8 kHz |
| apply.remove | 165 kHz | 143 kHz | 92.6 kHz | 129 kHz | 98.1 kHz |
| apply.remove.concurrent | 135 kHz | 157 kHz | 90.6 kHz | 140 kHz | 86 kHz |
| apply.remove.head | 159 kHz | 134 kHz | 94.1 kHz | 123 kHz | 98.9 kHz |
| apply.remove.concurrent.head | 159 kHz | 133 kHz | 103 kHz | 132 kHz | 77 kHz |
| apply.remove.middle | 170 kHz | 142 kHz | 94.4 kHz | 145 kHz | 107 kHz |
| apply.remove.concurrent.middle | 145 kHz | 172 kHz | 93.3 kHz | 146 kHz | 81.8 kHz |
| apply.remove.tail | 165 kHz | 171 kHz | 89.9 kHz | 139 kHz | 95.4 kHz |
| apply.remove.concurrent.tail | 184 kHz | 174 kHz | 107 kHz | 143 kHz | 101 kHz |
| apply.remove.random | 186 kHz | 159 kHz | 94.6 kHz | 120 kHz | 93.8 kHz |
| apply.remove.concurrent.random | 132 kHz | 163 kHz | 83.2 kHz | 138 kHz | 89.7 kHz |
| apply.replace | 95 kHz | 92 kHz | 59.8 kHz | 75.9 kHz | 59.1 kHz |
| apply.replace.concurrent | 67.2 kHz | 91.3 kHz | 51.8 kHz | 14.8 kHz | 9.61 kHz |
| apply.replace.head | 81.5 kHz | 94.1 kHz | 60.9 kHz | 77.9 kHz | 54.8 kHz |
| apply.replace.concurrent.head | 95.4 kHz | 86.7 kHz | 61.1 kHz | 31.8 kHz | 25.7 kHz |
| apply.replace.middle | 112 kHz | 92.3 kHz | 59.2 kHz | 77.6 kHz | 62.5 kHz |
| apply.replace.concurrent.middle | 91.2 kHz | 96.8 kHz | 48.1 kHz | 32.3 kHz | 42 kHz |
| apply.replace.tail | 88 kHz | 95.8 kHz | 60.4 kHz | 78.7 kHz | 63.8 kHz |
| apply.replace.concurrent.tail | 45.3 kHz | 94.5 kHz | 49.1 kHz | 49.8 kHz | 28.2 kHz |
| apply.replace.random | 115 kHz | 97.8 kHz | 59 kHz | 73.5 kHz | 56.8 kHz |
| apply.replace.concurrent.random | 119 kHz | 110 kHz | 60.5 kHz | 28.6 kHz | 8.66 kHz |
| insert | 188 kHz | 201 kHz | 104 kHz | 157 kHz | 115 kHz |
| insert.head | 138 kHz | 172 kHz | 106 kHz | 162 kHz | 118 kHz |
| insert.middle | 200 kHz | 207 kHz | 105 kHz | 153 kHz | 104 kHz |
| insert.tail | 221 kHz | 253 kHz | 109 kHz | 191 kHz | 152 kHz |
| insert.random | 235 kHz | 191 kHz | 100 kHz | 134 kHz | 98.5 kHz |
| remove | 131 kHz | 156 kHz | 76.2 kHz | 118 kHz | 77 kHz |
| remove.head | 117 kHz | 151 kHz | 77.9 kHz | 113 kHz | 71 kHz |
| remove.middle | 155 kHz | 176 kHz | 86.8 kHz | 129 kHz | 87.1 kHz |
| remove.tail | 187 kHz | 170 kHz | 87.1 kHz | 125 kHz | 71.9 kHz |
| remove.random | 184 kHz | 140 kHz | 74.1 kHz | 109 kHz | 81.6 kHz |
| replace | 109 kHz | 111 kHz | 64.6 kHz | 86.6 kHz | 55.8 kHz |
| replace.head | 91.2 kHz | 99.8 kHz | 68.4 kHz | 83 kHz | 45.6 kHz |
| replace.middle | 110 kHz | 114 kHz | 64.4 kHz | 86.5 kHz | 55.6 kHz |
| replace.tail | 116 kHz | 121 kHz | 65.1 kHz | 98.8 kHz | 72.7 kHz |
| replace.random | 133 kHz | 111 kHz | 61.1 kHz | 80.6 kHz | 55.9 kHz |
| frame | 663 kHz | 565 kHz | 241 kHz | 416 kHz | 385 kHz |
| frame.head | 415 kHz | 460 kHz | 204 kHz | 386 kHz | 378 kHz |
| frame.middle | 738 kHz | 648 kHz | 293 kHz | 605 kHz | 565 kHz |
| frame.tail | 986 kHz | 744 kHz | 306 kHz | 681 kHz | 729 kHz |
| frame.random | 893 kHz | 511 kHz | 203 kHz | 257 kHz | 218 kHz |

### Mean measured calls per run

| Method / measurement | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| apply.average | 24 | 148.8 | 1,440 | 14,342.4 | 142,051.2 |
| insert | 16 | 99.4 | 960 | 9,561.6 | 94,700.8 |
| remove | 14.6 | 53.8 | 483.6 | 4,789 | 47,357.4 |
| replace | 8 | 49.6 | 480 | 4,780.8 | 47,350.4 |
| frame | 8 | 28.8 | 244 | 2,394.4 | 23,679.2 |

### Cold paths before compaction

| Method / measurement | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| footage | 10.3 µs | 23 µs | 185 µs | 1.63 ms | 25.4 ms |
| attachments | 2.94 µs | 3.48 µs | 4.26 µs | 11 µs | 9.94 µs |
| sequence | 33.7 µs | 104 µs | 778 µs | 9.96 ms | 131 ms |

### Cold paths after compaction

| Method / measurement | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| project | 94 µs | 151 µs | 473 µs | 4.87 ms | 66.8 ms |
| merge | 37.7 µs | 145 µs | 1.91 ms | 11.8 ms | 155 ms |
| footage | 5.74 µs | 18.9 µs | 150 µs | 1.81 ms | 21 ms |
| attachments | 1.84 µs | 2.12 µs | 3.32 µs | 6.72 µs | 18.2 µs |

### Retained state and snapshot

| Method / measurement | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Causal entries before | 76 | 442.2 | 4243.6 | 42242.6 | 418404.2 |
| Causal entries after | 10 | 100 | 1000 | 10000 | 100000 |
| Frames before | 10.4 | 105.6 | 1062 | 10615.4 | 105309.2 |
| Frames after | 10.4 | 105.6 | 1062 | 10615.4 | 105309.2 |
| Library memory before | 29.4 kB | 83.5 kB | 583 kB | 5.41 MB | 59.2 MB |
| Library memory after | 20 kB | 38.6 kB | 209 kB | 2.13 MB | 21.5 MB |
| Sequence Cues | 52 B | 415 B | 4.15 kB | 47.1 kB | 499 kB |
| Sequence MessagePack | 100 B | 560 B | 5.25 kB | 57.8 kB | 605 kB |
| Sequence MessagePack + gzip | 121 B | 511 B | 3.89 kB | 38.3 kB | 380 kB |

### Gossip since the previous roundtrip

| Method / measurement | 10 | 100 | 1000 | 10000 | 100000 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Messages | 101.2 | 554.2 | 5287.2 | 52605.2 | 520868.4 |
| Mean Cues / message | 11.3 B | 12.6 B | 13.5 B | 14.2 B | 15.3 B |
| Mean MessagePack / message | 50.2 B | 51.7 B | 52.5 B | 53.3 B | 54.4 B |
| Mean MessagePack + gzip / message | 70.4 B | 71.8 B | 72.9 B | 73.6 B | 75 B |

## Scale down

### Hot paths since the previous roundtrip

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| apply.average | 11.8 kHz | 33 kHz | 106 kHz | 149 kHz | 168 kHz |
| apply.concurrent | 10.3 kHz | 20.5 kHz | 92.9 kHz | 148 kHz | 174 kHz |
| apply.insert | 37.9 kHz | 89.1 kHz | 147 kHz | 193 kHz | 201 kHz |
| apply.insert.concurrent | 10.6 kHz | 69.1 kHz | 147 kHz | 185 kHz | 234 kHz |
| apply.insert.head | 77.5 kHz | 127 kHz | 163 kHz | 173 kHz | 150 kHz |
| apply.insert.concurrent.head | 12.5 kHz | 82.1 kHz | 165 kHz | 187 kHz | 258 kHz |
| apply.insert.middle | 71.8 kHz | 132 kHz | 166 kHz | 203 kHz | 232 kHz |
| apply.insert.concurrent.middle | 11.2 kHz | 71.8 kHz | 141 kHz | 168 kHz | 226 kHz |
| apply.insert.tail | 15.8 kHz | 68.8 kHz | 141 kHz | 224 kHz | 246 kHz |
| apply.insert.concurrent.tail | 86.4 kHz | 145 kHz | 178 kHz | 226 kHz | 234 kHz |
| apply.insert.random | 71.1 kHz | 122 kHz | 133 kHz | 191 kHz | 211 kHz |
| apply.insert.concurrent.random | 9.12 kHz | 70.9 kHz | 150 kHz | 198 kHz | 237 kHz |
| apply.remove | 82.1 kHz | 130 kHz | 161 kHz | 181 kHz | 211 kHz |
| apply.remove.concurrent | 74.4 kHz | 144 kHz | 173 kHz | 200 kHz | 212 kHz |
| apply.remove.head | 82.8 kHz | 134 kHz | 157 kHz | 175 kHz | 175 kHz |
| apply.remove.concurrent.head | 79.3 kHz | 152 kHz | 185 kHz | 204 kHz | 199 kHz |
| apply.remove.middle | 92.7 kHz | 150 kHz | 171 kHz | 198 kHz | 218 kHz |
| apply.remove.concurrent.middle | 82.9 kHz | 154 kHz | 187 kHz | 228 kHz | 218 kHz |
| apply.remove.tail | 85.2 kHz | 126 kHz | 171 kHz | 185 kHz | 228 kHz |
| apply.remove.concurrent.tail | 63.8 kHz | 137 kHz | 183 kHz | 193 kHz | 225 kHz |
| apply.remove.random | 71 kHz | 118 kHz | 148 kHz | 180 kHz | 240 kHz |
| apply.remove.concurrent.random | 74.8 kHz | 136 kHz | 153 kHz | 189 kHz | 231 kHz |
| apply.replace | 44.6 kHz | 69.1 kHz | 92.3 kHz | 110 kHz | 116 kHz |
| apply.replace.concurrent | 8.31 kHz | 16.5 kHz | 61.3 kHz | 103 kHz | 121 kHz |
| apply.replace.head | 44.9 kHz | 74.6 kHz | 92.2 kHz | 109 kHz | 97.4 kHz |
| apply.replace.concurrent.head | 6.4 kHz | 50.6 kHz | 97.9 kHz | 115 kHz | 135 kHz |
| apply.replace.middle | 46.9 kHz | 80.4 kHz | 102 kHz | 113 kHz | 134 kHz |
| apply.replace.concurrent.middle | 30.4 kHz | 39.6 kHz | 61.7 kHz | 95.4 kHz | 121 kHz |
| apply.replace.tail | 46.7 kHz | 73.4 kHz | 101 kHz | 117 kHz | 136 kHz |
| apply.replace.concurrent.tail | 39.3 kHz | 35.5 kHz | 59.1 kHz | 104 kHz | 137 kHz |
| apply.replace.random | 41 kHz | 57.1 kHz | 81.8 kHz | 105 kHz | 113 kHz |
| apply.replace.concurrent.random | 9.59 kHz | 13.2 kHz | 61.4 kHz | 104 kHz | 104 kHz |
| insert | 59.9 kHz | 90.4 kHz | 132 kHz | 173 kHz | 177 kHz |
| insert.head | 81.4 kHz | 132 kHz | 187 kHz | 184 kHz | 140 kHz |
| insert.middle | 71.1 kHz | 126 kHz | 149 kHz | 205 kHz | 181 kHz |
| insert.tail | 53.7 kHz | 99.8 kHz | 116 kHz | 172 kHz | 199 kHz |
| insert.random | 63.3 kHz | 96.7 kHz | 150 kHz | 149 kHz | 223 kHz |
| remove | 78.5 kHz | 134 kHz | 173 kHz | 214 kHz | 200 kHz |
| remove.head | 72.7 kHz | 147 kHz | 181 kHz | 211 kHz | 189 kHz |
| remove.middle | 89.8 kHz | 152 kHz | 178 kHz | 215 kHz | 197 kHz |
| remove.tail | 83.4 kHz | 134 kHz | 182 kHz | 228 kHz | 240 kHz |
| remove.random | 71.2 kHz | 113 kHz | 159 kHz | 208 kHz | 223 kHz |
| replace | 43.1 kHz | 83.6 kHz | 101 kHz | 138 kHz | 123 kHz |
| replace.head | 36.8 kHz | 81.8 kHz | 120 kHz | 127 kHz | 104 kHz |
| replace.middle | 52.9 kHz | 94.2 kHz | 128 kHz | 158 kHz | 125 kHz |
| replace.tail | 42.1 kHz | 87.6 kHz | 99.1 kHz | 141 kHz | 132 kHz |
| replace.random | 43.5 kHz | 75.8 kHz | 105 kHz | 130 kHz | 153 kHz |
| frame | 330 kHz | 508 kHz | 648 kHz | 822 kHz | 1.05 MHz |
| frame.head | 412 kHz | 607 kHz | 704 kHz | 715 kHz | 632 kHz |
| frame.middle | 514 kHz | 821 kHz | 938 kHz | 984 kHz | 1.14 MHz |
| frame.tail | 662 kHz | 961 kHz | 1.1 MHz | 1.17 MHz | 1.53 MHz |
| frame.random | 162 kHz | 254 kHz | 364 kHz | 635 kHz | 1.55 MHz |

### Mean measured calls per run

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| apply.average | 571,819.2 | 53,952 | 5,352 | 504 | 24 |
| insert | 190,606.4 | 17,984 | 1,784 | 168 | 8 |
| remove | 476,522 | 44,968 | 4,468 | 426 | 25 |
| replace | 190,606.4 | 17,984 | 1,784 | 168 | 8 |
| frame | 95,307.2 | 8,996 | 896 | 88 | 8 |

### Cold paths before compaction

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| footage | 32.2 ms | 1.68 ms | 103 µs | 16.4 µs | 7.96 µs |
| attachments | 8.92 µs | 5.68 µs | 3.14 µs | 2.9 µs | 4.42 µs |
| sequence | 398 ms | 26.4 ms | 1.13 ms | 107 µs | 14.1 µs |

### Cold paths after compaction

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| project | 12 ms | 472 µs | 116 µs | 111 µs | 96.3 µs |
| merge | 23.3 ms | 1.22 ms | 197 µs | 26.8 µs | 13.3 µs |
| footage | 1.17 ms | 70.1 µs | 15.8 µs | 4.92 µs | 3.88 µs |
| attachments | 8 µs | 2.58 µs | 1.88 µs | 1.54 µs | 1.66 µs |

### Retained state and snapshot

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Causal entries before | 1910766.8 | 180856 | 17956 | 1702 | 91 |
| Causal entries after | 10000 | 1000 | 100 | 10 | 1 |
| Frames before | 10000 | 1000 | 100 | 10 | 1 |
| Frames after | 10000 | 1000 | 100 | 10 | 1 |
| Library memory before | 282 MB | 28.2 MB | 4.75 MB | 2.36 MB | 2.09 MB |
| Library memory after | 3.85 MB | 2.26 MB | 2.09 MB | 2.08 MB | 2.07 MB |
| Sequence Cues | 57 kB | 5.42 kB | 459 B | 55.4 B | 14 B |
| Sequence MessagePack | 67.1 kB | 6.46 kB | 599 B | 103 B | 53 B |
| Sequence MessagePack + gzip | 48 kB | 4.79 kB | 538 B | 125 B | 73 B |

### Gossip since the previous roundtrip

| Method / measurement | 10000 | 1000 | 100 | 10 | 1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Messages | 2477895.2 | 233808 | 23208 | 2196 | 114 |
| Mean Cues / message | 15.4 B | 15.1 B | 13.6 B | 13.2 B | 11.2 B |
| Mean MessagePack / message | 54.1 B | 53.7 B | 52.3 B | 51.9 B | 49.7 B |
| Mean MessagePack + gzip / message | 74.7 B | 74.2 B | 72.6 B | 72.2 B | 69.9 B |

Measured on Node.js 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. The constructor is timed only while replacing the previous instance with its compacted Sequence. Transport, benchmark verification, encoding and explicit JS process garbage collection are outside API timings. Memory covers one owner and its runtime, including array slots; referenced application payload contents are excluded, except text code units.
