# Attachments, batching and acknowledged snapshots

Baseline: `7473d5d7` (Sequencer 1.2.12). Final candidate: `attachments13` in `details.zip`. Production builds use Emscripten 7.0.1 and identical flags on Node 24.16.0, V8 13.6.233.17-node.49, Windows x64, Intel Core i5-10210U. Percentages compare medians of five independent runs, with IQRs retained for every row. The complete `final12-full` guard alternates baseline/candidate order. The final JS-only batch correction reuses those five fixed-seed baseline observations and runs all six suites five more times as `final13-full`. No external adapter or runner was changed.

## Changes

- Optional generic attachment ranges follow canonical Footage. A Lamport timestamp and Session tie-break select one value per Frame. Assignments survive splitting, deletion, acknowledged compaction, hydration and merge. Inheritance is a local editing option; resolved values travel with updates. JavaScript owns opaque payloads; native code owns range resolution.
- Ordinary instances retain their existing fields and mutator path. Enabled but empty instances defer attachment storage and skip assignment work, including after an empty snapshot. Attachment indexes reuse existing flat identity tables; values occupy 24 native bytes each.
- Removed the separate root-level `attachments.cpp` bridge, duplicated input/output buffers, reserve/export accessors and context wrapper. The existing `bindings.cpp`, staging buffer, header, words/byte output and span lanes serve both paths. JavaScript no longer allocates a generic output record, token staging array or empty range array for every native call.
- Removed the strong owner-binding map and duplicate native handle. A weak owner table plus numeric finalizer holdings permits attachment payloads to reference their own Projection without keeping it alive. Binding slots are reused and released after pending/outbound references expire.
- Empty batches allocate no collector. Single ordinary insertions reuse their direct result; multi-value tuple insertion goes straight to the existing packed collector. Further operations promote already-authored coordinates without replaying content. Batch acknowledgements omit fields implied by the last removal; old encodings remain readable.
- A control-confirmed batch prepend slowdown exposed repeated collector setup checks on every edit. The final JS-only correction moves all initialization/promotion under one `!handle` branch and removes the temporary direct-path flag. First-input payload accounting is initialized once. Native Wasm is byte-for-byte unchanged from candidate 12.
- Fully acknowledged empty snapshots omit deleted structural history. A single surviving canonical root exports its positive fragments directly. Live history and the acknowledgement barrier are unchanged. Whole-string reads reuse the retained source when their span covers it.
- Snapshot observation is consumed on native entry, before any JavaScript string conversion. A regression test covers a nested ordinary snapshot invoked by a Footage value’s `toString()`. The fix also removes a separate observer-end call.

## Concurrent insertion and retained-history snapshots

These candidate-12 public-API diagnostics include MessagePack transport and hydration checks. The read-only external B5 workload generator supplies the edit history. B2 uses both its seeded random text and a separate repeated-pattern fixture. Candidate 13 changes only the multi-edit JS batch initialization branch; the native snapshot and attachment ownership implementations remain identical. Cold checkpoints are not warmed API throughput measurements. Competitor rankings cannot be inferred from these local comparisons.

|      Operation | Baseline ms | Candidate ms | Baseline IQR | Candidate IQR |  Change |
| -------------: | ----------: | -----------: | -----------: | ------------: | ------: |
| b2Milliseconds |      3.1085 |       2.4287 |       0.1035 |        0.3258 | -21.87% |
|           prng |      3.6011 |       2.3742 |       1.0240 |        1.2660 | -34.07% |
|           up/0 |      1.2469 |       1.7981 |       0.0829 |        0.1489 | +44.21% |
|           up/1 |      0.0929 |       0.0774 |       0.0036 |        0.0352 | -16.68% |
|          up/10 |      0.1317 |       0.1657 |       0.0156 |        0.0450 | +25.82% |
|         up/100 |      0.4753 |       0.5466 |       0.2378 |        0.4623 | +15.00% |
|        up/1000 |      1.7246 |       2.1484 |       0.0673 |        0.4723 | +24.57% |
|        up/6000 |     11.2119 |      10.9053 |       2.3425 |        0.4175 |  -2.73% |
|      down/1000 |     16.8916 |      18.6796 |       0.1835 |        1.8250 | +10.59% |
|       down/100 |     17.0939 |      17.3368 |       2.2080 |        0.3213 |  +1.42% |
|        down/10 |     17.3552 |      18.2328 |       2.0723 |        0.2761 |  +5.06% |
|         down/1 |     17.6662 |       0.0388 |       2.6331 |        0.0065 | -99.78% |
|         down/0 |     17.5422 |       0.0228 |       0.8518 |        0.0096 | -99.87% |

Snapshot bytes match the baseline at every diagnostic checkpoint, including 107 bytes at down/1 and 16 bytes at down/0. Positive cold-snapshot deltas remain visible above and are not counted as improvements.

## Complete regression guard

1013 rows: 711 timing rows and 302 size/memory rows across lifecycle, throughput, tuple, text, words and batch. 138 timing medians improve by more than 5%; 142 increase by more than 5%. All raw observations, dispersions and per-row deltas are in `final13-full-base-to-attachments13.json`. The separate complete candidate-12 comparison is also retained.

| Full lifecycle method | Baseline ns/call | Candidate ns/call | Baseline IQR | Candidate IQR |  Change |
| --------------------: | ---------------: | ----------------: | -----------: | ------------: | ------: |
|          apply.random |         3,171.73 |          3,126.87 |       153.66 |        228.93 |  -1.41% |
|                create |     1,762,092.31 |      1,777,761.54 |    41,615.38 |     28,953.85 |  +0.89% |
|           insert.head |           780.70 |            818.80 |        61.23 |        150.57 |  +4.88% |
|         insert.random |         1,682.61 |          1,710.60 |        31.99 |        119.63 |  +1.66% |
|           insert.tail |           738.38 |            885.63 |        43.96 |        174.82 | +19.94% |
|           remove.head |         1,369.07 |          1,364.89 |        23.66 |         29.26 |  -0.31% |
|         remove.random |         1,960.33 |          2,008.60 |        31.87 |        108.57 |  +2.46% |
|           remove.tail |         1,237.18 |          1,245.81 |        40.64 |         36.22 |  +0.70% |
|          replace.head |         1,978.04 |          2,024.47 |        40.48 |         69.64 |  +2.35% |
|        replace.random |         2,767.67 |          2,804.15 |        47.37 |         42.79 |  +1.32% |
|          replace.tail |         3,573.03 |          3,637.34 |       200.67 |        175.76 |  +1.80% |
|              sequence |    12,269,516.67 |     11,855,650.00 |   175,400.00 |    632,125.00 |  -3.37% |
|            value.head |           375.76 |            362.39 |         9.91 |         26.29 |  -3.56% |
|          value.random |         1,060.37 |          1,096.09 |        19.80 |         64.46 |  +3.37% |
|            value.tail |           195.71 |            194.89 |         6.68 |          6.56 |  -0.41% |
|                values |     5,082,858.33 |      5,280,541.67 |    24,958.33 |     55,875.00 |  +3.89% |

The following rows exceeded +5% and were slower in every original pair. Focused control rechecks, where performed, are preserved separately; the original observations are never discarded.

|                                                  Row |   Baseline ns |  Candidate ns | Baseline IQR | Candidate IQR |  Change |
| ---------------------------------------------------: | ------------: | ------------: | -----------: | ------------: | ------: |
|                          checkpoint/down/5000/values |  2,168,100.00 |  2,834,300.00 |   254,000.00 |    352,700.00 | +30.73% |
|                             checkpoint/down/0/create |     16,700.00 |     22,400.00 |     4,600.00 |     10,100.00 | +34.13% |
|                     throughput/25000/apply.duplicate |        306.11 |        334.45 |        18.19 |         56.01 |  +9.26% |
|                          throughput/100/create.empty |        649.03 |        790.49 |        28.89 |         22.84 | +21.80% |
|                         throughput/20000/remove.tail |        906.26 |        986.36 |        84.41 |         81.07 |  +8.84% |
|                          throughput/100/value.middle |        247.71 |        274.07 |        12.33 |         27.41 | +10.64% |
|                          throughput/15000/value.tail |        169.84 |        182.75 |         1.24 |         35.65 |  +7.60% |
|                                throughput/100/values |      6,640.51 |      7,116.08 |       390.14 |        761.29 |  +7.16% |
|                        throughput/1000/values.middle |        249.52 |        271.02 |         3.69 |         67.66 |  +8.62% |
|                       throughput/25000/values.middle |        221.12 |        268.89 |        28.26 |         21.56 | +21.60% |
| batch/batch/concurrent.characters/authorMilliseconds |  8,598,200.00 |  9,159,300.00 |   106,500.00 |    263,200.00 |  +6.53% |
| batch/individual/concurrent.words/decodeMilliseconds | 10,967,000.00 | 12,346,100.00 |   597,800.00 |  2,142,300.00 | +12.57% |
|         batch/batch/causal.mixed/receiveMilliseconds | 10,247,500.00 | 10,764,100.00 |   391,200.00 |    943,700.00 |  +5.04% |
|          batch/batch/causal.mixed/decodeMilliseconds |    109,200.00 |    136,500.00 |     4,600.00 |     22,600.00 | +25.00% |

Five additional matched baseline/control/candidate-12 runs use the same selected throughput cases and text sizes; batch cases use the complete original batch suite. Baseline and control ESM SHA-256 are both `E74F3DCF2F09622ADFBAABFA98D3334EB46973E393EE099BF23ECECA2C2A0F1C`. Their difference measures environmental and sampling variation, not a source change. A control delta is shown alongside, never subtracted from the candidate result. These are follow-ups to the candidate-12 flags, not substitutes for the final complete guard.

|                                          Focused row |   Baseline ns |  Candidate ns | Baseline IQR | Candidate IQR | Candidate change | Identical control change |
| ---------------------------------------------------: | ------------: | ------------: | -----------: | ------------: | ---------------: | -----------------------: |
|                         throughput/100/apply.replace |      2,910.98 |      3,286.77 |       266.73 |        613.29 |          +12.91% |                   +8.90% |
|                         throughput/10000/insert.head |        951.46 |        979.50 |        59.35 |         63.28 |           +2.95% |                   -0.51% |
|                         throughput/10000/remove.head |      1,962.43 |      2,188.95 |       222.93 |        848.14 |          +11.54% |                   -1.03% |
|                       throughput/10000/remove.random |      1,713.20 |      1,853.01 |        32.06 |        143.33 |           +8.16% |                  +11.63% |
|                    throughput/10000/remove.sameIndex |      1,061.31 |      1,095.99 |        70.99 |         54.29 |           +3.27% |                   +5.68% |
|                     throughput/1000/insert.sameIndex |        926.36 |      1,021.58 |         1.23 |        100.21 |          +10.28% |                   +5.40% |
|                       throughput/15000/remove.middle |      2,667.41 |      2,565.76 |       207.98 |        255.73 |           -3.81% |                   -2.55% |
|                    throughput/15000/remove.sameIndex |      1,319.76 |      1,303.19 |       106.42 |        220.94 |           -1.26% |                   -3.99% |
|                        throughput/15000/replace.head |      1,607.26 |      1,538.39 |        90.38 |         79.02 |           -4.28% |                   -5.95% |
|                      throughput/15000/replace.random |      2,205.38 |      2,104.09 |       224.31 |        176.16 |           -4.59% |                   -4.76% |
|                   throughput/15000/replace.sameIndex |      1,566.19 |      1,574.85 |       118.72 |         66.86 |           +0.55% |                   -2.52% |
|                        throughput/20000/replace.head |      2,769.36 |      2,748.47 |       450.75 |        116.71 |           -0.75% |                   +2.89% |
|                            throughput/25000/sequence |        572.62 |        575.11 |       142.16 |         50.40 |           +0.43% |                   -2.55% |
|                    throughput/25000/values.sameIndex |        549.84 |        565.22 |        69.19 |         49.87 |           +2.80% |                   -3.27% |
|                               throughput/5000/values |    562,542.19 |    556,985.94 |    78,145.83 |     53,766.15 |           -0.99% |                   -0.33% |
|                      text/string/1024/sequence.array |      2,124.91 |      2,165.32 |       148.53 |        263.48 |           +1.90% |                   +1.11% |
|                text/string/1024/sequence.masked.text |      3,671.04 |      4,170.18 |       101.16 |      1,079.30 |          +13.60% |                   +1.67% |
|                     text/array/1048576/sequence.text | 46,807,750.00 | 58,225,050.00 | 2,667,050.00 | 12,261,450.00 |          +24.39% |                  +24.86% |
|              text/array/1048576/sequence.masked.text | 47,771,150.00 | 61,113,600.00 | 4,819,050.00 | 12,890,200.00 |          +27.93% |                  +26.36% |
|                          text/string/1048576/replace |      1,368.23 |      1,495.53 |       135.66 |        140.44 |           +9.30% |                   +5.55% |
|               batch/batch/prepend/authorMilliseconds |  3,931,200.00 |  4,906,000.00 | 1,222,200.00 |    648,600.00 |          +24.80% |                  -10.10% |
|     batch/batch/random.characters/authorMilliseconds |  5,501,400.00 |  6,032,200.00 |   127,000.00 |  1,461,200.00 |           +9.65% |                   -7.47% |
| batch/batch/concurrent.characters/authorMilliseconds |  9,048,600.00 |  9,029,000.00 |   576,300.00 |    124,300.00 |           -0.22% |                   +3.25% |
|     batch/batch/concurrent.mixed/receiveMilliseconds | 10,726,900.00 | 10,543,600.00 |   411,200.00 |    377,300.00 |           -1.71% |                   +2.83% |
|          batch/batch/causal.mixed/decodeMilliseconds |    129,100.00 |    119,800.00 |    21,200.00 |     20,800.00 |           -7.20% |                   -9.84% |

The control-confirmed prepend regression prompted the final batch correction. A new five-run matched batch comparison follows; the original candidate-12 observations above remain visible.

|                                      Final batch row |   Baseline ns |  Candidate ns | Baseline IQR | Candidate IQR | Candidate change | Identical control change |
| ---------------------------------------------------: | ------------: | ------------: | -----------: | ------------: | ---------------: | -----------------------: |
|               batch/batch/prepend/authorMilliseconds |  3,376,600.00 |  3,562,100.00 | 1,143,200.00 |    830,700.00 |           +5.49% |                  -10.72% |
|     batch/batch/random.characters/authorMilliseconds |  4,913,900.00 |  5,262,300.00 |    50,800.00 |  1,738,200.00 |           +7.09% |                   -6.52% |
| batch/batch/concurrent.characters/authorMilliseconds |  9,153,500.00 |  9,567,600.00 | 1,341,900.00 |    561,700.00 |           +4.52% |                   -9.46% |
|     batch/batch/concurrent.mixed/receiveMilliseconds | 10,216,900.00 | 10,089,800.00 |   593,000.00 |    403,900.00 |           -1.24% |                   -2.77% |
|          batch/batch/causal.mixed/decodeMilliseconds |    117,700.00 |    125,500.00 |     9,900.00 |     13,200.00 |           +6.63% |                   -1.78% |

The complete result is mixed, not an all-rows regression-free claim. Several original flags disappear or also affect the identical control; other positive medians remain with overlapping distributions. In particular, the original five-pair guard remains authoritative evidence and is not replaced by a favorable recheck. Cold first-snapshot startup also increases with the larger feature build. These costs and the bundle increase are explicit limitations of this feature checkpoint; no new competitor ranks are claimed.

No size/memory row in the complete ordinary-mode guard increases. Zero baselines are checked by absolute byte differences.

## Attachment-specific measurements

The same final benchmark implementation is used for all attachment candidates. Range fixtures remain ranges during snapshot and read measurements; updates are created only for the apply case. These comparisons measure refinement of the new feature, not featureless baseline performance.

| 6,000 Frames: attachment mode / method | Earlier ns |  Final ns |  Change |
| -------------------------------------: | ---------: | --------: | ------: |
|                        disabled/insert |     608.74 |    617.14 |  +1.38% |
|                       disabled/replace |   1,496.69 |  1,470.86 |  -1.73% |
|                        disabled/remove |   1,010.18 |  1,054.70 |  +4.41% |
|                         disabled/apply |     700.09 |    613.72 | -12.34% |
|                      disabled/sequence |     713.83 |    415.84 | -41.74% |
|                        disabled/create |     928.13 |    999.82 |  +7.72% |
|                  disabled/create.empty |     473.00 |    472.88 |  -0.03% |
|                   disabled/attachments |     180.87 |    167.10 |  -7.61% |
|                         enabled/insert |   1,286.87 |    989.07 | -23.14% |
|                        enabled/replace |   2,668.61 |  2,474.89 |  -7.26% |
|                         enabled/remove |   1,799.35 |  1,474.01 | -18.08% |
|                         enabled/attach |   2,215.78 |  2,153.67 |  -2.80% |
|                          enabled/apply |   2,257.40 |    967.19 | -57.15% |
|                       enabled/sequence |   1,375.99 |  1,593.79 | +15.83% |
|                         enabled/create |   3,054.84 |  3,091.47 |  +1.20% |
|                   enabled/create.empty |   2,631.35 |  2,574.05 |  -2.18% |
|                    enabled/attachments |     319.17 |    246.63 | -22.73% |
|                    single.range/insert |   3,316.60 |  2,982.74 | -10.07% |
|                   single.range/replace |   5,358.43 |  4,784.28 | -10.71% |
|                    single.range/remove |   2,235.65 |  1,946.36 | -12.94% |
|                    single.range/attach |   2,770.54 |  2,128.58 | -23.17% |
|                     single.range/apply |   2,528.47 |  2,098.31 | -17.01% |
|                  single.range/sequence |   1,682.85 |  2,020.80 | +20.08% |
|                    single.range/create |   3,753.77 |  3,359.31 | -10.51% |
|              single.range/create.empty |   2,369.75 |  2,627.09 | +10.86% |
|               single.range/attachments |     378.53 |    352.75 |  -6.81% |
|                          ranges/insert |   3,185.45 |  3,180.39 |  -0.16% |
|                         ranges/replace |   6,437.98 |  6,710.29 |  +4.23% |
|                          ranges/remove |   3,529.17 |  3,493.76 |  -1.00% |
|                          ranges/attach |   8,104.65 |  8,518.23 |  +5.10% |
|                           ranges/apply |   8,985.87 |  8,562.50 |  -4.71% |
|                        ranges/sequence |  19,530.56 | 19,497.40 |  -0.17% |
|                          ranges/create |  17,140.53 | 17,758.58 |  +3.61% |
|                    ranges/create.empty |   1,618.64 |  1,948.19 | +20.36% |
|                     ranges/attachments |   3,739.72 |  3,094.22 | -17.26% |

Three matched GC trials retain 10,000 live attachment-enabled instances whose payload points back to its Projection, then release all owners and request JS process garbage collection. This is an aggregate lifetime diagnostic; normal benchmark memory estimates still describe one instance and exclude application payloads and engine object headers.

|                             10,000-instance diagnostic | Earlier bytes | Final bytes |  Change |
| -----------------------------------------------------: | ------------: | ----------: | ------: |
|                        Live JS heap above initial heap |     9,199,560 |   8,730,856 |  -5.09% |
|                JS heap remaining after dropping owners |     9,124,520 |   1,110,920 | -87.82% |
| Estimated retained library bytes after dropping owners |     8,145,682 |     225,584 | -97.23% |

All three final weak-owner checks collected the instances; all three earlier checks retained them. Live estimated library bytes are 8,145,682 versus 8,145,642; the material improvement is lifetime release and JS object allocation, not a fabricated per-instance native estimate.

## Artifact cost

Same production compiler/linker, Terser with three compression passes, gzip level 9 and Brotli quality 11. This includes the new feature and therefore is not a featureless bundle-size win.

|              Artifact | Baseline bytes | Final bytes | Difference |  Change |
| --------------------: | -------------: | ----------: | ---------: | ------: |
|                  wasm |        123,975 |     173,394 |     49,419 | +39.86% |
| glue-with-inline-wasm |        137,211 |     189,707 |     52,496 | +38.26% |
|               esm.raw |        207,425 |     284,965 |     77,540 | +37.38% |
|               esm.min |        169,840 |     237,157 |     67,317 | +39.64% |
|        esm.min + gzip |         58,307 |      80,791 |     22,484 | +38.56% |
|      esm.min + Brotli |         48,837 |      66,334 |     17,497 | +35.83% |
|               cjs.raw |        207,608 |     285,178 |     77,570 | +37.36% |
|               cjs.min |        171,501 |     239,724 |     68,223 | +39.78% |
|        cjs.min + gzip |         58,517 |      80,970 |     22,453 | +38.37% |
|      cjs.min + Brotli |         48,971 |      66,531 |     17,560 | +35.86% |

The final ESM min+gzip is 78.90 KiB, above the earlier 50 KiB target. Within the feature implementation, replacing node hash maps and removing duplicate machinery reduced raw Wasm from 178,288 to 173,394 bytes (−2.75%). Additional source deletion must preserve pending assignments, outbound lifetime and exact snapshot coordinates.

|        Package output | Baseline bytes | Final bytes | Difference |  Change |
| --------------------: | -------------: | ----------: | ---------: | ------: |
|   Packed npm artifact |        324,176 |     436,325 |    112,149 | +34.60% |
| Unpacked npm artifact |      1,518,051 |   2,079,123 |    561,072 | +36.96% |

Package sizes use `npm pack --dry-run --ignore-scripts --json` against the frozen distributions and their respective README files. No tarball was published and no lifecycle script was invoked. README benchmark sections aggregate every final measured run through the existing report generators; the raw reports retain each original CLI configuration. The attachment section uses three fresh final-build runs.

## Correctness and rejected approaches

449 Vitest tests pass with 100% statements, branches, functions and lines. 152 compatibility checks pass in the locally selected runtimes. The browser/runtime matrix remains configured for CI. Four seeded histories pass 91,324 exact public-API comparisons against the baseline, including reordered delivery, acknowledgements and hydration. No convergence expectation or acknowledgement rule was weakened.

- The contiguous mask-preparation scan was measured and reverted: its targeted gains did not justify uncertain complete-suite effects. The early `final-full` cohort overlapped builds/tests and is explicitly excluded; later sequential cohorts are retained.
- An initially unconditional lazy direct insertion made multi-value tuple batches 2–4× slower. The native tuple probe and existing packed collector removed the promotion/slicing work. The permanent tuple suite now measures fresh batch insertion at 2, 4, 8 and 100 fields, with equal final values for both modes.
- Production Wasm disassembly disproved a lost-inlining hypothesis in `find_frame`: both builds retain the same 837-line body, 57 loads, four stores and callees. V8 trace output also shows both constructor paths inline. No speculative inlining/factory layer was added.
- SIMD, ILP and MLP were considered for snapshot traversal and attachment interval resolution. Eliminating complete historical walks removes more work than widening the walk. Interval boundaries and version comparisons are branch-dependent; speculative vector gathers/unrolling add work without independent contiguous lanes. Flat indexes reduce dependent pointer loads; shared buffers remove copies. No new SIMD gain is claimed.

## Reproduction and retained evidence

`details.zip` contains frozen source/builds, exact benchmark helpers, all valid and interrupted cohorts, raw JSON, logs, CPU profiles, Wasm disassembly/symbols and the report generators. `manifest.json` records entry lengths and SHA-256 digests. Intermediate cohorts are investigation evidence; the final complete comparisons are `final12-full` and the subsequent JS-only correction in `final13-full`.

```powershell
node temp/optimization_2026_11_28/run.mjs base,attachments13 5 reproduced-full
node temp/optimization_2026_11_28/compare.mjs base attachments13 reproduced-full 5
node temp/optimization_2026_11_28/summarize-complete.mjs attachments12 final12
node temp/optimization_2026_11_28/differential.mjs attachments12 6000
```

Commands use the extracted directory under the repository root so shared dev dependencies resolve. Public benchmark suites retain their ordinary warm-up, configured checkpoints and output rules. Seeded diagnostics fix Session entropy in their isolated process; production entropy is unchanged.
