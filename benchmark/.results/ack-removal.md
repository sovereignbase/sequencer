# ACK removal: bundle and wire sizes

Baseline: [benchmark/.initial-all-ack-vs-no-ack](../.initial-all-ack-vs-no-ack/). No other baseline is used.

Five runs per mode, the same workload seed and 64 warmup cycles, up to 10,000 entries. Values below are arithmetic means.

## Bundle

| Format | Measurement | Before | After | Change |
| :--- | :--- | ---: | ---: | ---: |
| ESM | Bundle | 261 kB | 228 kB | -12.72% |
| ESM | Minified | 206 kB | 175 kB | -15.19% |
| ESM | Minified + gzip | 71.6 kB | 61.5 kB | -14.04% |
| CommonJS | Bundle | 261 kB | 228 kB | -12.70% |
| CommonJS | Minified | 206 kB | 175 kB | -15.17% |
| CommonJS | Minified + gzip | 71.5 kB | 61.5 kB | -13.92% |

## Gossip

Total MessagePack traffic per run, excluding setup. The old all-ACK run includes ACK messages. The old no-ACK run filters them out but still retains ACK state in snapshots.

| Mode | Before, all ACKs | Before, no ACKs | After | vs all ACKs | vs no ACKs |
| :--- | ---: | ---: | ---: | ---: | ---: |
| list | 18 MB | 11.6 MB | 11.6 MB | -35.38% | -0.01% |
| map | 9.12 MB | 6.11 MB | 5.96 MB | -34.65% | -2.53% |
| text | 17.6 MB | 11.3 MB | 11.3 MB | -36.00% | -0.06% |
| tuple | 605 kB | 711 kB | 588 kB | -2.71% | -17.33% |
| value | 615 kB | 349 kB | 341 kB | -44.51% | -2.25% |

| Mode | Edits: all / none / after | Messages: all / none / after | Mean message: all / none / after |
| :--- | ---: | ---: | ---: |
| list | 193606.0 / 193606.0 / 193606.0 | 329649.0 / 193606.0 / 193606.0 | 54.5 B / 60 B / 60 B |
| map | 95956.4 / 95956.4 / 95956.4 | 157260.2 / 95956.4 / 95956.4 | 58 B / 63.7 B / 62.1 B |
| text | 193606.0 / 193606.0 / 193606.0 | 329649.0 / 193606.0 / 193606.0 | 53.5 B / 58.3 B / 58.3 B |
| tuple | 10652.6 / 10652.6 / 10652.6 | 11015.0 / 10652.6 / 10652.6 | 54.9 B / 66.8 B / 55.2 B |
| value | 6230.0 / 5600.0 / 5600.0 | 11125.0 / 5600.0 / 5600.0 | 55.2 B / 62.3 B / 60.9 B |

Value performs fewer edits after removing checkpoint garbage collection. Normalize by edit count when comparing traffic cost:

| Mode | MessagePack per edit, all ACKs | After | Change |
| :--- | ---: | ---: | ---: |
| list | 92.8 B | 60 B | -35.38% |
| map | 95 B | 62.1 B | -34.65% |
| text | 91 B | 58.3 B | -36.00% |
| tuple | 56.8 B | 55.2 B | -2.71% |
| value | 98.6 B | 60.9 B | -38.27% |

## Sequence at the 10,000-entry growth checkpoint

Comparison with the old no-ACK run retains the same kind of history. Cues no longer contain Author membership or Session reports. Grouped removals also no longer carry an Author.

| Mode | Cues before | Cues after | Change | MessagePack before | MessagePack after | Change |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| list | 217 kB | 217 kB | -0.17% | 250 kB | 249 kB | -0.15% |
| map | 401 kB | 401 kB | +0.04% | 490 kB | 490 kB | +0.04% |
| text | 217 kB | 217 kB | +0.24% | 228 kB | 229 kB | +0.23% |
| tuple | 31.1 kB | 31.1 kB | -0.07% | 51.2 kB | 51.2 kB | -0.04% |
| value | 25.1 kB | 25.1 kB | -0.10% | 25.1 kB | 25.1 kB | -0.10% |

Fresh Session identifiers and concurrent ordering can also affect coordinate packing. These measured differences do not isolate the exact number of ACK bytes.

| Mode | Retained entries: all / none / after | MessagePack: all / after |
| :--- | ---: | ---: |
| list | 10000.0 / 45203.8 / 45203.8 | 77.8 kB / 249 kB |
| map | 10000.0 / 79896.6 / 79896.6 | 121 kB / 490 kB |
| text | 10000.0 / 45203.8 / 45203.8 | 56.3 kB / 229 kB |
| tuple | 10000.0 / 10536.0 / 10536.0 | 50 kB / 51.2 kB |
| value | 1.0 / 10001.0 / 10001.0 | 56 B / 25.1 kB |

The old all-ACK run could discard removal history. Removing that protocol also removes its garbage collection, so its smaller snapshots are not a measure of ACK metadata cost. Original identities and masks now remain available for delayed edits.

Unrounded values, gzip sizes and every checkpoint are in [ack-removal.json](ack-removal.json).
