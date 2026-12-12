# Words benchmarks

2026-12-10T13:02:41.217Z · local run

3 runs, 6,000 edits. Median results; string Footage in both modes.

| Workload | Words | Snapshot KiB | Snapshot gzip KiB | Mean update B | Encode ops/s | Load ops/s | Receive batches/s |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| append | unpacked | 5.90 | 3.61 | 22.88 | 29,052 | 166,938 | 256 |
| append | packed | 5.90 | 3.61 | 13.98 | 27,404 | 197,997 | 309 |
| prepend | unpacked | 40.07 | 18.07 | 22.94 | 1,799 | 786 | 211 |
| prepend | packed | 5.90 | 3.61 | 13.99 | 28,856 | 1,643 | 259 |
| random | unpacked | 138.05 | 57.31 | 39.88 | 463 | 242 | 90 |
| random | packed | 49.58 | 35.37 | 23.45 | 14,203 | 517 | 129 |
| concurrent | unpacked | 92.24 | 42.79 | 32.34 | 634 | 237 | 108 |
| concurrent | packed | 38.94 | 28.23 | 20.71 | 17,225 | 560 | 144 |

## API and transport latency

| Workload | Words | Operation | Median ns | IQR ns |
| --- | --- | --- | ---: | ---: |
| append | numeric | sequence | 416.50 | 143.60 |
| append | numeric | encode | 34420.92 | 1142.88 |
| append | numeric | decode | 2824.05 | 352.00 |
| append | numeric | create | 2428.67 | 354.90 |
| append | numeric | load | 5990.26 | 636.97 |
| append | numeric | apply | 1624187.10 | 120417.41 |
| append | numeric | receive | 3905200.00 | 596588.46 |
| append | binary | sequence | 622.57 | 20.96 |
| append | binary | encode | 36491.25 | 2127.02 |
| append | binary | decode | 2113.75 | 125.94 |
| append | binary | create | 1743.84 | 158.65 |
| append | binary | load | 5050.58 | 960.66 |
| append | binary | apply | 1776013.79 | 26823.46 |
| append | binary | receive | 3239618.75 | 228814.73 |
| prepend | numeric | sequence | 516071.43 | 51364.86 |
| prepend | numeric | encode | 555730.00 | 52970.91 |
| prepend | numeric | decode | 184556.09 | 11338.64 |
| prepend | numeric | create | 949037.74 | 199270.51 |
| prepend | numeric | load | 1272135.00 | 18764.68 |
| prepend | numeric | apply | 2684847.37 | 511756.21 |
| prepend | numeric | receive | 4740918.18 | 392063.33 |
| prepend | binary | sequence | 364757.25 | 7107.06 |
| prepend | binary | encode | 34655.02 | 2132.50 |
| prepend | binary | decode | 3076.80 | 333.17 |
| prepend | binary | create | 593683.53 | 27157.69 |
| prepend | binary | load | 608581.93 | 8788.18 |
| prepend | binary | apply | 2414290.48 | 170193.36 |
| prepend | binary | receive | 3860369.23 | 110883.79 |
| random | numeric | sequence | 931361.11 | 11881.84 |
| random | numeric | encode | 2161133.33 | 39012.50 |
| random | numeric | decode | 1111357.78 | 11120.87 |
| random | numeric | create | 3215987.50 | 729671.15 |
| random | numeric | load | 4140415.38 | 1263762.02 |
| random | numeric | apply | 7876385.71 | 259682.14 |
| random | numeric | receive | 11086900.00 | 138780.00 |
| random | binary | sequence | 897039.29 | 16595.04 |
| random | binary | encode | 70409.99 | 3504.73 |
| random | binary | decode | 2046.96 | 191.91 |
| random | binary | create | 2009820.00 | 237738.43 |
| random | binary | load | 1933050.00 | 58672.54 |
| random | binary | apply | 6272162.50 | 203070.83 |
| random | binary | receive | 7738414.29 | 627254.76 |
| concurrent | numeric | sequence | 830596.72 | 14382.94 |
| concurrent | numeric | encode | 1578046.88 | 49754.18 |
| concurrent | numeric | decode | 855566.10 | 37538.91 |
| concurrent | numeric | create | 2572880.00 | 488530.63 |
| concurrent | numeric | load | 4215975.00 | 589830.21 |
| concurrent | numeric | apply | 5882477.78 | 251770.00 |
| concurrent | numeric | receive | 9297633.33 | 88550.00 |
| concurrent | binary | sequence | 812456.45 | 25524.01 |
| concurrent | binary | encode | 58055.22 | 4296.92 |
| concurrent | binary | decode | 2638.09 | 283.77 |
| concurrent | binary | create | 1701053.33 | 77007.97 |
| concurrent | binary | load | 1786082.14 | 80210.36 |
| concurrent | binary | apply | 5146440.00 | 75340.00 |
| concurrent | binary | receive | 6960525.00 | 402042.86 |

Measured on Node 24.16.0, V8 13.6.233.17-node.49, win32 x64, Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz. Random and concurrent workloads mix insertion, removal and replacement. Concurrent authors edit independent views. Sizes use MessagePack; updates are encoded individually. Load includes decoding and construction. Receive includes decoding and applying one complete edit batch. Preparation, checks, destruction and explicit JS process garbage collection are outside timings.
