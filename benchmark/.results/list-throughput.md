20 December 2026, 16:31 UTC · Local run

Application validation: **disabled**. Attachments: **disabled**. batchFor: **disabled**.
3 runs; actual call-weighted throughput, in Hz. Each case starts from its own warmed fixture.

| Method / case | 100 authored Strips<br>4,959 Frames | 1,000 authored Strips<br>51,335 Frames | 5,000 authored Strips<br>253,662 Frames | 10,000 authored Strips<br>505,598 Frames | 15,000 authored Strips<br>757,919 Frames | 20,000 authored Strips<br>1,012,086 Frames | 25,000 authored Strips<br>1,263,198 Frames |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| apply.duplicate | 470 kHz | 600 kHz | 533 kHz | 706 kHz | 667 kHz | 718 kHz | 675 kHz |
| apply.duplicateRemove | 331 kHz | 338 kHz | 330 kHz | 393 kHz | 413 kHz | 457 kHz | 273 kHz |
| apply.duplicateReplace | 182 kHz | 275 kHz | 271 kHz | 305 kHz | 323 kHz | 334 kHz | 213 kHz |
| apply.insert | 259 kHz | 429 kHz | 444 kHz | 403 kHz | 438 kHz | 402 kHz | 377 kHz |
| apply.remove | 179 kHz | 287 kHz | 267 kHz | 369 kHz | 355 kHz | 413 kHz | 389 kHz |
| apply.replace | 175 kHz | 137 kHz | 185 kHz | 192 kHz | 187 kHz | 187 kHz | 169 kHz |
| project.empty | 143 kHz | 141 kHz | 167 kHz | 164 kHz | 185 kHz | 152 kHz | 174 kHz |
| project.sequence | 133 kHz | 135 kHz | 172 kHz | 170 kHz | 185 kHz | 183 kHz | 178 kHz |
| footage | 207 kHz | 5.6 kHz | 1.78 kHz | 914 Hz | 547 Hz | 381 Hz | 302 Hz |
| footage.head | 2.75 MHz | 2.42 MHz | 2.82 MHz | 2.81 MHz | 2.68 MHz | 1.94 MHz | 2.75 MHz |
| footage.middle | 2.5 MHz | 2.06 MHz | 2.43 MHz | 3.02 MHz | 3.19 MHz | 2.63 MHz | 2.99 MHz |
| footage.random | 2.09 MHz | 1.87 MHz | 2.26 MHz | 2.31 MHz | 2.21 MHz | 1.69 MHz | 2.15 MHz |
| footage.sameIndex | 2.53 MHz | 2.25 MHz | 2.86 MHz | 2.68 MHz | 3.08 MHz | 2.01 MHz | 2.79 MHz |
| footage.tail | 2.47 MHz | 2.37 MHz | 2.81 MHz | 2.5 MHz | 3.13 MHz | 2.56 MHz | 3.07 MHz |
| frame.head | 2.92 MHz | 2.32 MHz | 3.8 MHz | 3.86 MHz | 3.88 MHz | 2.81 MHz | 3.99 MHz |
| frame.middle | 3.11 MHz | 2.5 MHz | 3.36 MHz | 3.62 MHz | 3.59 MHz | 3.51 MHz | 3.58 MHz |
| frame.random | 3.46 MHz | 2.06 MHz | 3.1 MHz | 2.98 MHz | 3.21 MHz | 2.83 MHz | 3.1 MHz |
| frame.sameIndex | 2.99 MHz | 3.19 MHz | 4.03 MHz | 4.13 MHz | 4.43 MHz | 4.27 MHz | 4.34 MHz |
| frame.tail | 3.59 MHz | 3.25 MHz | 3.89 MHz | 3.67 MHz | 3.74 MHz | 3.92 MHz | 4.05 MHz |
| insert.head | 350 kHz | 292 kHz | 412 kHz | 419 kHz | 389 kHz | 397 kHz | 407 kHz |
| insert.middle | 324 kHz | 333 kHz | 394 kHz | 381 kHz | 415 kHz | 472 kHz | 446 kHz |
| insert.random | 325 kHz | 316 kHz | 387 kHz | 372 kHz | 361 kHz | 329 kHz | 340 kHz |
| insert.sameIndex | 380 kHz | 322 kHz | 422 kHz | 475 kHz | 490 kHz | 496 kHz | 491 kHz |
| insert.tail | 285 kHz | 299 kHz | 297 kHz | 338 kHz | 358 kHz | 367 kHz | 357 kHz |
| length | 8.05 MHz | 7.96 MHz | 7.69 MHz | 8.11 MHz | 6.36 MHz | 8.96 MHz | 8.51 MHz |
| merge.duplicate | 482 kHz | 451 kHz | 491 kHz | 541 kHz | 523 kHz | 534 kHz | 530 kHz |
| merge.insert | 83.8 kHz | 82.9 kHz | 89.9 kHz | 90.6 kHz | 91.6 kHz | 92 kHz | 90.1 kHz |
| remove.head | 262 kHz | 296 kHz | 343 kHz | 320 kHz | 324 kHz | 335 kHz | 317 kHz |
| remove.middle | 305 kHz | 333 kHz | 360 kHz | 357 kHz | 353 kHz | 312 kHz | 350 kHz |
| remove.random | 276 kHz | 305 kHz | 318 kHz | 299 kHz | 328 kHz | 315 kHz | 289 kHz |
| remove.sameIndex | 247 kHz | 321 kHz | 332 kHz | 353 kHz | 359 kHz | 347 kHz | 347 kHz |
| remove.tail | 294 kHz | 401 kHz | 396 kHz | 385 kHz | 386 kHz | 400 kHz | 371 kHz |
| replace.head | 283 kHz | 288 kHz | 288 kHz | 298 kHz | 271 kHz | 269 kHz | 300 kHz |
| replace.middle | 304 kHz | 264 kHz | 265 kHz | 304 kHz | 286 kHz | 299 kHz | 279 kHz |
| replace.random | 227 kHz | 225 kHz | 258 kHz | 255 kHz | 262 kHz | 245 kHz | 258 kHz |
| replace.sameIndex | 283 kHz | 273 kHz | 296 kHz | 288 kHz | 323 kHz | 313 kHz | 303 kHz |
| replace.tail | 282 kHz | 217 kHz | 294 kHz | 256 kHz | 286 kHz | 262 kHz | 267 kHz |
| retire | 2.43 MHz | 1.67 MHz | 2.53 MHz | 2.58 MHz | 2.62 MHz | 2.79 MHz | 2.64 MHz |
| sequence | 602 kHz | 371 kHz | 620 kHz | 597 kHz | 605 kHz | 530 kHz | 652 kHz |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. Preparation, serialization, verification, destruction and explicit JS process garbage collection are outside API timings. Time-limited bursts retain their actual call counts; final states with different call counts are different document sizes.
[Full throughput results](benchmark/.results/list-throughput.md).
