# Words benchmarks

2026-12-19T10:22:08.919Z · local run

3 runs, 6,000 edits. Median results.

| Workload | Mode | Snapshot KiB | Snapshot gzip KiB | Mean update B | Encode ops/s | Load ops/s | Receive batches/s |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| append | dict | 90.38 | 35.04 | 58.38 | 4,266 | 309 | 27 |
| append | list | 11.78 | 4.91 | 37.98 | 2,753 | 1,372 | 69 |
| append | text | 5.92 | 3.64 | 36.98 | 27,995 | 60,468 | 80 |
| append | tuple | 29.18 | 5.37 | 38.30 | 3,489 | 875 | 69 |
| append | value | 62.31 | 23.01 | 55.61 | 7,046 | 349 | 28 |
| prepend | dict | 62.31 | 23.01 | 58.61 | 5,355 | 357 | 27 |
| prepend | list | 11.78 | 4.91 | 37.99 | 2,747 | 549 | 74 |
| prepend | text | 5.92 | 3.65 | 36.99 | 29,743 | 1,571 | 91 |
| prepend | tuple | 11.78 | 4.92 | 37.31 | 2,877 | 920 | 83 |
| prepend | value | 62.31 | 23.01 | 55.61 | 5,467 | 350 | 29 |
| random | dict | 59.55 | 33.55 | 52.96 | 6,316 | 442 | 35 |
| random | list | 40.51 | 27.78 | 45.54 | 5,148 | 420 | 34 |
| random | text | 38.95 | 27.43 | 44.77 | 17,449 | 388 | 32 |
| random | tuple | 46.84 | 27.47 | 45.29 | 6,567 | 460 | 42 |
| random | value | 44.73 | 18.32 | 49.61 | 6,047 | 485 | 32 |
| concurrent | dict | 63.73 | 33.60 | 56.96 | 4,688 | 393 | 43 |
| concurrent | list | 36.83 | 21.18 | 44.97 | 4,543 | 385 | 31 |
| concurrent | text | 33.93 | 20.86 | 44.11 | 19,282 | 568 | 43 |
| concurrent | tuple | 44.50 | 22.90 | 40.98 | 4,311 | 588 | 47 |
| concurrent | value | 61.24 | 24.00 | 52.15 | 5,463 | 283 | 32 |

## API and transport latency

| Workload | Mode | Operation | Median ns | IQR ns |
| --- | --- | --- | ---: | ---: |
| append | dict | sequence | 1234658.82 | 217687.77 |
| append | dict | encode | 234398.84 | 48219.82 |
| append | dict | decode | 113970.45 | 49060.25 |
| append | dict | create | 2879928.57 | 334132.54 |
| append | dict | load | 3238400.00 | 415216.67 |
| append | dict | apply | 27125400.00 | 5125025.00 |
| append | dict | receive | 36626100.00 | 12652350.00 |
| append | list | sequence | 1107.72 | 716.69 |
| append | list | encode | 363239.29 | 645795.83 |
| append | list | decode | 733542.86 | 374308.12 |
| append | list | create | 14031.42 | 10375.24 |
| append | list | load | 728635.71 | 329163.75 |
| append | list | apply | 10989250.00 | 10561450.00 |
| append | list | receive | 14484650.00 | 3924225.00 |
| append | text | sequence | 1210.37 | 192.92 |
| append | text | encode | 35721.25 | 2148.72 |
| append | text | decode | 3916.66 | 195.76 |
| append | text | create | 8536.79 | 217.28 |
| append | text | load | 16537.69 | 637.16 |
| append | text | apply | 8690600.00 | 1809525.00 |
| append | text | receive | 12561550.00 | 856950.00 |
| append | tuple | sequence | 659519.35 | 114460.06 |
| append | tuple | encode | 286650.00 | 41194.10 |
| append | tuple | decode | 410334.00 | 120193.63 |
| append | tuple | create | 729228.57 | 70066.87 |
| append | tuple | load | 1142555.56 | 172500.19 |
| append | tuple | apply | 7515833.33 | 1367087.50 |
| append | tuple | receive | 14466800.00 | 4367100.00 |
| append | value | sequence | 1121755.56 | 189544.32 |
| append | value | encode | 141921.28 | 38672.74 |
| append | value | decode | 71568.21 | 34379.76 |
| append | value | create | 3017300.00 | 493533.33 |
| append | value | load | 2862214.29 | 423935.42 |
| append | value | apply | 22507200.00 | 5636975.00 |
| append | value | receive | 35582500.00 | 4302550.00 |
| prepend | dict | sequence | 1046980.00 | 40675.92 |
| prepend | dict | encode | 186730.56 | 39728.29 |
| prepend | dict | decode | 70341.05 | 3218.02 |
| prepend | dict | create | 2721350.00 | 1438643.75 |
| prepend | dict | load | 2798500.00 | 64250.00 |
| prepend | dict | apply | 32959300.00 | 7773000.00 |
| prepend | dict | receive | 37001800.00 | 3809600.00 |
| prepend | list | sequence | 710785.71 | 31547.70 |
| prepend | list | encode | 364001.82 | 46013.13 |
| prepend | list | decode | 535850.00 | 166855.86 |
| prepend | list | create | 607748.48 | 68787.92 |
| prepend | list | load | 1821045.45 | 436510.29 |
| prepend | list | apply | 12107300.00 | 894375.00 |
| prepend | list | receive | 13517850.00 | 3549375.00 |
| prepend | text | sequence | 409102.04 | 60968.75 |
| prepend | text | encode | 33620.84 | 1722.15 |
| prepend | text | decode | 4040.55 | 178.26 |
| prepend | text | create | 633656.25 | 31562.63 |
| prepend | text | load | 636431.25 | 25453.33 |
| prepend | text | apply | 9061433.33 | 1408050.00 |
| prepend | text | receive | 10937700.00 | 783025.00 |
| prepend | tuple | sequence | 655480.65 | 57597.27 |
| prepend | tuple | encode | 347529.31 | 61829.46 |
| prepend | tuple | decode | 446206.52 | 51762.61 |
| prepend | tuple | create | 628325.00 | 32179.24 |
| prepend | tuple | load | 1087205.26 | 174905.97 |
| prepend | tuple | apply | 12042400.00 | 1802725.00 |
| prepend | tuple | receive | 12070200.00 | 1637650.00 |
| prepend | value | sequence | 1125983.33 | 49465.63 |
| prepend | value | encode | 182899.09 | 32430.33 |
| prepend | value | decode | 68519.18 | 14275.30 |
| prepend | value | create | 2601850.00 | 212318.75 |
| prepend | value | load | 2860928.57 | 419291.27 |
| prepend | value | apply | 23043300.00 | 6588125.00 |
| prepend | value | receive | 34738700.00 | 1090800.00 |
| random | dict | sequence | 963680.95 | 124569.81 |
| random | dict | encode | 158333.07 | 6732.65 |
| random | dict | decode | 61735.49 | 22170.62 |
| random | dict | create | 2379766.67 | 307552.50 |
| random | dict | load | 2264933.33 | 19855.56 |
| random | dict | apply | 21674200.00 | 3681675.00 |
| random | dict | receive | 28826900.00 | 2923100.00 |
| random | list | sequence | 964619.05 | 38926.14 |
| random | list | encode | 194232.69 | 12902.85 |
| random | list | decode | 162912.20 | 21996.94 |
| random | list | create | 1874900.00 | 192152.50 |
| random | list | load | 2383544.44 | 148004.17 |
| random | list | apply | 23246900.00 | 5419600.00 |
| random | list | receive | 29084400.00 | 3522300.00 |
| random | text | sequence | 800504.00 | 92365.11 |
| random | text | encode | 57310.00 | 12024.57 |
| random | text | decode | 3654.99 | 2561.84 |
| random | text | create | 1667558.33 | 578853.85 |
| random | text | load | 2578700.00 | 705695.24 |
| random | text | apply | 22957100.00 | 2447800.00 |
| random | text | receive | 31274900.00 | 3099700.00 |
| random | tuple | sequence | 619581.82 | 45320.48 |
| random | tuple | encode | 152284.85 | 15658.41 |
| random | tuple | decode | 67583.78 | 2873.80 |
| random | tuple | create | 1903245.45 | 21095.45 |
| random | tuple | load | 2172900.00 | 128041.67 |
| random | tuple | apply | 20459600.00 | 1670700.00 |
| random | tuple | receive | 24073300.00 | 1543300.00 |
| random | value | sequence | 850804.17 | 23079.17 |
| random | value | encode | 165358.68 | 64221.30 |
| random | value | decode | 58700.88 | 10958.94 |
| random | value | create | 1794908.33 | 245590.28 |
| random | value | load | 2062820.00 | 392967.05 |
| random | value | apply | 24447900.00 | 7631900.00 |
| random | value | receive | 31704300.00 | 3200900.00 |
| concurrent | dict | sequence | 847966.67 | 74508.38 |
| concurrent | dict | encode | 213314.89 | 11357.00 |
| concurrent | dict | decode | 76524.05 | 9219.53 |
| concurrent | dict | create | 2022410.00 | 241389.39 |
| concurrent | dict | load | 2544000.00 | 182329.17 |
| concurrent | dict | apply | 23960200.00 | 1299650.00 |
| concurrent | dict | receive | 23351400.00 | 1677800.00 |
| concurrent | list | sequence | 844300.00 | 95497.92 |
| concurrent | list | encode | 220141.76 | 135493.08 |
| concurrent | list | decode | 291294.20 | 92260.51 |
| concurrent | list | create | 1717616.67 | 132776.14 |
| concurrent | list | load | 2599337.50 | 266846.83 |
| concurrent | list | apply | 25822100.00 | 3537300.00 |
| concurrent | list | receive | 32163700.00 | 3571100.00 |
| concurrent | text | sequence | 695265.52 | 11355.46 |
| concurrent | text | encode | 51861.50 | 2740.87 |
| concurrent | text | decode | 3721.73 | 423.71 |
| concurrent | text | create | 1703691.67 | 89300.32 |
| concurrent | text | load | 1759358.33 | 45571.21 |
| concurrent | text | apply | 15816650.00 | 3211300.00 |
| concurrent | text | receive | 22995700.00 | 1011450.00 |
| concurrent | tuple | sequence | 865387.50 | 34425.76 |
| concurrent | tuple | encode | 231958.62 | 26897.96 |
| concurrent | tuple | decode | 408675.51 | 63777.45 |
| concurrent | tuple | create | 1152611.11 | 108521.62 |
| concurrent | tuple | load | 1701208.33 | 91224.68 |
| concurrent | tuple | apply | 13582650.00 | 1413575.00 |
| concurrent | tuple | receive | 21135700.00 | 5222600.00 |
| concurrent | value | sequence | 841095.83 | 101416.00 |
| concurrent | value | encode | 183040.00 | 37838.27 |
| concurrent | value | decode | 80322.49 | 8372.03 |
| concurrent | value | create | 2347233.33 | 8744.44 |
| concurrent | value | load | 3528600.00 | 99683.33 |
| concurrent | value | apply | 22324000.00 | 9827050.00 |
| concurrent | value | receive | 30976500.00 | 7570900.00 |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. Random and concurrent workloads mix insertion, removal and replacement. Concurrent authors edit independent views. Sizes use MessagePack; updates are encoded individually. Load includes decoding and construction. Receive includes decoding and applying one complete edit batch. Preparation, checks, destruction and explicit JS process garbage collection are outside timings.
