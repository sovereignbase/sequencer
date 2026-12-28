20 December 2026, 16:35 UTC · Local run

Application validation: **disabled**. Attachments: **disabled**. batchFor: **disabled**.
3 runs; actual call-weighted throughput, in Hz. Each case starts from its own warmed fixture.

| Method / case | 100 authored Strips<br>4,959 Frames | 1,000 authored Strips<br>51,335 Frames | 5,000 authored Strips<br>253,662 Frames | 10,000 authored Strips<br>505,598 Frames | 15,000 authored Strips<br>757,919 Frames | 20,000 authored Strips<br>1,012,086 Frames | 25,000 authored Strips<br>1,263,198 Frames |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| apply.duplicate | 386 kHz | 593 kHz | 614 kHz | 556 kHz | 576 kHz | 579 kHz | 577 kHz |
| apply.duplicateRemove | 233 kHz | 349 kHz | 368 kHz | 303 kHz | 330 kHz | 317 kHz | 282 kHz |
| apply.duplicateReplace | 268 kHz | 289 kHz | 324 kHz | 267 kHz | 242 kHz | 181 kHz | 268 kHz |
| apply.insert | 223 kHz | 384 kHz | 343 kHz | 336 kHz | 406 kHz | 424 kHz | 480 kHz |
| apply.remove | 156 kHz | 273 kHz | 305 kHz | 311 kHz | 361 kHz | 401 kHz | 330 kHz |
| apply.replace | 136 kHz | 180 kHz | 159 kHz | 149 kHz | 194 kHz | 200 kHz | 218 kHz |
| project.empty | 118 kHz | 151 kHz | 156 kHz | 149 kHz | 159 kHz | 163 kHz | 160 kHz |
| project.sequence | 126 kHz | 165 kHz | 158 kHz | 147 kHz | 157 kHz | 156 kHz | 165 kHz |
| footage | 3.47 MHz | 3.38 MHz | 3.47 MHz | 3.33 MHz | 3.48 MHz | 3.54 MHz | 3.6 MHz |
| footage.head | 2.78 MHz | 2.95 MHz | 2.9 MHz | 3.04 MHz | 2.95 MHz | 2.97 MHz | 2.84 MHz |
| footage.middle | 2.95 MHz | 2.96 MHz | 2.68 MHz | 2.95 MHz | 2.87 MHz | 2.96 MHz | 2.94 MHz |
| footage.random | 2.86 MHz | 2.68 MHz | 2.65 MHz | 2.46 MHz | 2.72 MHz | 2.82 MHz | 2.87 MHz |
| footage.sameIndex | 2.89 MHz | 2.72 MHz | 2.79 MHz | 2.9 MHz | 2.9 MHz | 2.94 MHz | 2.98 MHz |
| footage.tail | 2.83 MHz | 2.76 MHz | 2.57 MHz | 2.88 MHz | 2.79 MHz | 2.95 MHz | 2.79 MHz |
| frame.head | 3.02 MHz | 3.16 MHz | 2.9 MHz | 3.44 MHz | 3.49 MHz | 3.26 MHz | 3.45 MHz |
| frame.middle | 2.76 MHz | 2.49 MHz | 2.62 MHz | 2.11 MHz | 2.65 MHz | 3.01 MHz | 2.62 MHz |
| frame.random | 3.25 MHz | 3.08 MHz | 3.12 MHz | 3.08 MHz | 2.6 MHz | 2.83 MHz | 2.85 MHz |
| frame.sameIndex | 3.72 MHz | 3.46 MHz | 2.68 MHz | 3.45 MHz | 3.58 MHz | 3.61 MHz | 3.51 MHz |
| frame.tail | 3.4 MHz | 3.04 MHz | 2.9 MHz | 3.31 MHz | 3.28 MHz | 3.34 MHz | 3.22 MHz |
| insert.head | 330 kHz | 408 kHz | 432 kHz | 415 kHz | 366 kHz | 335 kHz | 342 kHz |
| insert.middle | 304 kHz | 361 kHz | 393 kHz | 390 kHz | 368 kHz | 406 kHz | 434 kHz |
| insert.random | 274 kHz | 324 kHz | 357 kHz | 331 kHz | 336 kHz | 336 kHz | 334 kHz |
| insert.sameIndex | 342 kHz | 422 kHz | 405 kHz | 387 kHz | 419 kHz | 427 kHz | 422 kHz |
| insert.tail | 404 kHz | 491 kHz | 510 kHz | 421 kHz | 479 kHz | 432 kHz | 436 kHz |
| length | 7.57 MHz | 8.45 MHz | 7.5 MHz | 7.62 MHz | 8.46 MHz | 8.14 MHz | 8.18 MHz |
| merge.duplicate | 428 kHz | 447 kHz | 453 kHz | 419 kHz | 456 kHz | 421 kHz | 420 kHz |
| merge.insert | 83.6 kHz | 87.2 kHz | 86.4 kHz | 84.4 kHz | 86.7 kHz | 84.8 kHz | 82.7 kHz |
| remove.head | 284 kHz | 207 kHz | 357 kHz | 373 kHz | 409 kHz | 367 kHz | 391 kHz |
| remove.middle | 285 kHz | 403 kHz | 512 kHz | 558 kHz | 336 kHz | 345 kHz | 342 kHz |
| remove.random | 240 kHz | 292 kHz | 273 kHz | 293 kHz | 309 kHz | 336 kHz | 315 kHz |
| remove.sameIndex | 223 kHz | 405 kHz | 400 kHz | 384 kHz | 362 kHz | 347 kHz | 324 kHz |
| remove.tail | 257 kHz | 360 kHz | 347 kHz | 387 kHz | 408 kHz | 364 kHz | 443 kHz |
| replace.head | 251 kHz | 276 kHz | 251 kHz | 276 kHz | 285 kHz | 306 kHz | 287 kHz |
| replace.middle | 215 kHz | 267 kHz | 267 kHz | 272 kHz | 280 kHz | 285 kHz | 296 kHz |
| replace.random | 213 kHz | 239 kHz | 240 kHz | 236 kHz | 250 kHz | 227 kHz | 231 kHz |
| replace.sameIndex | 267 kHz | 286 kHz | 288 kHz | 300 kHz | 298 kHz | 309 kHz | 304 kHz |
| replace.tail | 252 kHz | 288 kHz | 272 kHz | 266 kHz | 275 kHz | 285 kHz | 292 kHz |
| retire | 2.57 MHz | 2.6 MHz | 2.47 MHz | 2.41 MHz | 2.51 MHz | 2.42 MHz | 2.5 MHz |
| sequence | 666 kHz | 622 kHz | 564 kHz | 595 kHz | 575 kHz | 544 kHz | 605 kHz |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. Preparation, serialization, verification, destruction and explicit JS process garbage collection are outside API timings. Time-limited bursts retain their actual call counts; final states with different call counts are different document sizes.
[Full throughput results](benchmark/.results/text-throughput.md).
