# Words benchmarks

2026-12-18T18:01:42.271Z · local run

3 runs, 6,000 edits. Median results.

| Workload | Mode | Snapshot KiB | Snapshot gzip KiB | Mean update B | Encode ops/s | Load ops/s | Receive batches/s |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| append | dict | 90.38 | 35.04 | 58.38 | 4,450 | 335 | 27 |
| append | list | 11.78 | 4.91 | 37.98 | 2,763 | 1,647 | 50 |
| append | text | 5.92 | 3.64 | 36.98 | 23,788 | 56,777 | 79 |
| append | tuple | 29.18 | 5.37 | 38.30 | 3,292 | 710 | 76 |
| append | value | 62.31 | 23.01 | 55.61 | 7,044 | 311 | 30 |
| prepend | dict | 62.31 | 23.01 | 58.61 | 4,633 | 313 | 29 |
| prepend | list | 11.78 | 4.91 | 37.99 | 2,806 | 595 | 45 |
| prepend | text | 5.92 | 3.65 | 36.99 | 28,913 | 1,538 | 80 |
| prepend | tuple | 11.78 | 4.91 | 37.31 | 3,009 | 765 | 69 |
| prepend | value | 62.31 | 23.00 | 55.61 | 5,098 | 345 | 25 |
| random | dict | 59.55 | 33.55 | 52.96 | 5,916 | 413 | 33 |
| random | list | 40.51 | 27.78 | 45.54 | 4,830 | 411 | 34 |
| random | text | 38.95 | 27.43 | 44.77 | 17,340 | 617 | 38 |
| random | tuple | 46.84 | 27.46 | 45.29 | 6,390 | 430 | 39 |
| random | value | 44.73 | 18.31 | 49.61 | 6,748 | 518 | 35 |
| concurrent | dict | 63.73 | 33.60 | 56.96 | 5,446 | 394 | 37 |
| concurrent | list | 36.83 | 21.28 | 44.97 | 4,707 | 417 | 34 |
| concurrent | text | 33.93 | 21.10 | 44.11 | 20,797 | 583 | 41 |
| concurrent | tuple | 44.50 | 22.90 | 40.98 | 4,508 | 580 | 65 |
| concurrent | value | 61.24 | 24.00 | 52.15 | 5,329 | 337 | 24 |

## API and transport latency

| Workload | Mode | Operation | Median ns | IQR ns |
| --- | --- | --- | ---: | ---: |
| append | dict | sequence | 1364900.00 | 225344.29 |
| append | dict | encode | 224697.78 | 57164.98 |
| append | dict | decode | 80819.35 | 54535.58 |
| append | dict | create | 3560683.33 | 456616.67 |
| append | dict | load | 2984085.71 | 167875.00 |
| append | dict | apply | 20971700.00 | 3740350.00 |
| append | dict | receive | 36950500.00 | 3422650.00 |
| append | list | sequence | 1414.76 | 1108.23 |
| append | list | encode | 361912.50 | 260387.97 |
| append | list | decode | 635437.50 | 594956.41 |
| append | list | create | 11326.26 | 8336.05 |
| append | list | load | 607072.73 | 77553.87 |
| append | list | apply | 22354500.00 | 6749533.33 |
| append | list | receive | 20196700.00 | 3723475.00 |
| append | text | sequence | 1430.58 | 214.69 |
| append | text | encode | 42038.24 | 3974.52 |
| append | text | decode | 5112.88 | 96.22 |
| append | text | create | 9012.30 | 1331.12 |
| append | text | load | 17612.66 | 2529.21 |
| append | text | apply | 9582300.00 | 558575.00 |
| append | text | receive | 12712400.00 | 1307775.00 |
| append | tuple | sequence | 761200.00 | 90224.51 |
| append | tuple | encode | 303774.24 | 45718.91 |
| append | tuple | decode | 427961.70 | 101932.00 |
| append | tuple | create | 808628.00 | 30967.54 |
| append | tuple | load | 1409006.67 | 160464.68 |
| append | tuple | apply | 10238550.00 | 1796466.67 |
| append | tuple | receive | 13141600.00 | 3858075.00 |
| append | value | sequence | 1099221.05 | 221400.14 |
| append | value | encode | 141957.45 | 44285.22 |
| append | value | decode | 73240.51 | 929.08 |
| append | value | create | 2663475.00 | 9750.00 |
| append | value | load | 3213557.14 | 331845.24 |
| append | value | apply | 27526500.00 | 4719000.00 |
| append | value | receive | 33463700.00 | 1443450.00 |
| prepend | dict | sequence | 1116483.33 | 81760.36 |
| prepend | dict | encode | 215843.01 | 26784.61 |
| prepend | dict | decode | 69576.74 | 1427.16 |
| prepend | dict | create | 2964357.14 | 562164.29 |
| prepend | dict | load | 3193671.43 | 135570.24 |
| prepend | dict | apply | 29216700.00 | 3147050.00 |
| prepend | dict | receive | 34499800.00 | 2175950.00 |
| prepend | list | sequence | 620848.48 | 90592.93 |
| prepend | list | encode | 356436.84 | 51196.89 |
| prepend | list | decode | 530964.10 | 15904.61 |
| prepend | list | create | 627731.25 | 41392.86 |
| prepend | list | load | 1679516.67 | 328503.33 |
| prepend | list | apply | 13590600.00 | 1111000.00 |
| prepend | list | receive | 22293500.00 | 1380000.00 |
| prepend | text | sequence | 422158.33 | 18437.32 |
| prepend | text | encode | 34586.36 | 2059.53 |
| prepend | text | decode | 4168.78 | 906.12 |
| prepend | text | create | 618284.85 | 11011.27 |
| prepend | text | load | 650029.03 | 17681.62 |
| prepend | text | apply | 12914800.00 | 817550.00 |
| prepend | text | receive | 12444750.00 | 87500.00 |
| prepend | tuple | sequence | 555947.22 | 47210.36 |
| prepend | tuple | encode | 332308.20 | 48964.72 |
| prepend | tuple | decode | 471976.74 | 40052.51 |
| prepend | tuple | create | 622872.73 | 4259.71 |
| prepend | tuple | load | 1306400.00 | 490397.50 |
| prepend | tuple | apply | 9847800.00 | 845158.33 |
| prepend | tuple | receive | 14394200.00 | 1491000.00 |
| prepend | value | sequence | 1115344.44 | 51015.56 |
| prepend | value | encode | 196163.73 | 31860.27 |
| prepend | value | decode | 91500.91 | 19780.91 |
| prepend | value | create | 2765925.00 | 263247.32 |
| prepend | value | load | 2898285.71 | 152270.54 |
| prepend | value | apply | 18480350.00 | 3588950.00 |
| prepend | value | receive | 40307900.00 | 4765250.00 |
| random | dict | sequence | 1057636.84 | 44303.61 |
| random | dict | encode | 169026.89 | 17577.02 |
| random | dict | decode | 63349.37 | 7481.01 |
| random | dict | create | 2122230.00 | 27430.00 |
| random | dict | load | 2421255.56 | 192091.67 |
| random | dict | apply | 22002500.00 | 2142075.00 |
| random | dict | receive | 29887800.00 | 2638500.00 |
| random | list | sequence | 1030895.00 | 208247.73 |
| random | list | encode | 207051.55 | 9626.13 |
| random | list | decode | 172705.17 | 21126.61 |
| random | list | create | 1771508.33 | 274000.00 |
| random | list | load | 2430333.33 | 144168.75 |
| random | list | apply | 22632600.00 | 941800.00 |
| random | list | receive | 29719300.00 | 868050.00 |
| random | text | sequence | 844533.33 | 38137.83 |
| random | text | encode | 57670.32 | 4583.09 |
| random | text | decode | 3124.54 | 533.21 |
| random | text | create | 1684966.67 | 59764.42 |
| random | text | load | 1621676.92 | 36221.15 |
| random | text | apply | 20937700.00 | 4119750.00 |
| random | text | receive | 26192800.00 | 2740550.00 |
| random | tuple | sequence | 617518.18 | 26766.03 |
| random | tuple | encode | 156497.66 | 10946.55 |
| random | tuple | decode | 62094.12 | 9873.71 |
| random | tuple | create | 1878081.82 | 184997.50 |
| random | tuple | load | 2326722.22 | 58850.00 |
| random | tuple | apply | 15723950.00 | 4470500.00 |
| random | tuple | receive | 25334800.00 | 3178600.00 |
| random | value | sequence | 848332.00 | 30472.60 |
| random | value | encode | 148190.37 | 9011.32 |
| random | value | decode | 53297.34 | 2806.11 |
| random | value | create | 1869118.18 | 251140.00 |
| random | value | load | 1929054.55 | 123871.21 |
| random | value | apply | 22904000.00 | 1352950.00 |
| random | value | receive | 28902700.00 | 4364450.00 |
| concurrent | dict | sequence | 837345.83 | 37958.65 |
| concurrent | dict | encode | 183611.93 | 21220.71 |
| concurrent | dict | decode | 82388.48 | 15493.66 |
| concurrent | dict | create | 2134100.00 | 504501.30 |
| concurrent | dict | load | 2540375.00 | 395357.14 |
| concurrent | dict | apply | 26912400.00 | 1694800.00 |
| concurrent | dict | receive | 26708000.00 | 776150.00 |
| concurrent | list | sequence | 933559.09 | 49301.89 |
| concurrent | list | encode | 212451.58 | 23693.51 |
| concurrent | list | decode | 274169.86 | 38373.74 |
| concurrent | list | create | 1741066.67 | 68266.67 |
| concurrent | list | load | 2397888.89 | 416634.66 |
| concurrent | list | apply | 24373500.00 | 1648650.00 |
| concurrent | list | receive | 29203400.00 | 4778150.00 |
| concurrent | text | sequence | 727657.14 | 61545.49 |
| concurrent | text | encode | 48083.21 | 4517.86 |
| concurrent | text | decode | 4215.38 | 982.02 |
| concurrent | text | create | 1624869.23 | 78859.29 |
| concurrent | text | load | 1714808.33 | 186601.67 |
| concurrent | text | apply | 15999800.00 | 587675.00 |
| concurrent | text | receive | 24352000.00 | 1268150.00 |
| concurrent | tuple | sequence | 827236.00 | 11382.92 |
| concurrent | tuple | encode | 221850.55 | 35249.13 |
| concurrent | tuple | decode | 261146.75 | 47452.90 |
| concurrent | tuple | create | 1078826.32 | 164520.24 |
| concurrent | tuple | load | 1724750.00 | 308832.86 |
| concurrent | tuple | apply | 14188700.00 | 1690350.00 |
| concurrent | tuple | receive | 15444850.00 | 3439800.00 |
| concurrent | value | sequence | 1106400.00 | 232957.93 |
| concurrent | value | encode | 187643.93 | 67091.71 |
| concurrent | value | decode | 68803.44 | 19965.13 |
| concurrent | value | create | 2514225.00 | 64468.06 |
| concurrent | value | load | 2969928.57 | 343939.29 |
| concurrent | value | apply | 21577400.00 | 1378450.00 |
| concurrent | value | receive | 41537900.00 | 4880000.00 |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. Random and concurrent workloads mix insertion, removal and replacement. Concurrent authors edit independent views. Sizes use MessagePack; updates are encoded individually. Load includes decoding and construction. Receive includes decoding and applying one complete edit batch. Preparation, checks, destruction and explicit JS process garbage collection are outside timings.
