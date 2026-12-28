# Additional benchmarks

Focused regression measurements for optimization and special cases. Cases live
under `<mode>/<case>/`. Shared measurement code lives in `.shared/`.

## Commands

| Mode  | Case                                     | Command                                     |
| :---- | :--------------------------------------- | :------------------------------------------ |
| list  | [cues](list/cues/index.ts)               | `npm run bench:additional:list:cues`        |
| list  | [lifecycle](list/lifecycle/index.ts)     | `npm run bench:additional:list:lifecycle`   |
| list  | [throughput](list/throughput/index.ts)   | `npm run bench:additional:list:throughput`  |
| map   | [cues](map/cues/index.ts)                | `npm run bench:additional:map:cues`         |
| map   | [lifecycle](map/lifecycle/index.ts)      | `npm run bench:additional:map:lifecycle`    |
| map   | [throughput](map/throughput/index.ts)    | `npm run bench:additional:map:throughput`   |
| text  | [attachments](text/attachments/index.ts) | `npm run bench:additional:text:attachments` |
| text  | [cues](text/cues/index.ts)               | `npm run bench:additional:text:cues`        |
| text  | [group](text/group/index.ts)             | `npm run bench:additional:text:group`       |
| text  | [large-text](text/large-text/index.ts)   | `npm run bench:additional:text:large-text`  |
| text  | [lifecycle](text/lifecycle/index.ts)     | `npm run bench:additional:text:lifecycle`   |
| text  | [throughput](text/throughput/index.ts)   | `npm run bench:additional:text:throughput`  |
| tuple | [cues](tuple/cues/index.ts)              | `npm run bench:additional:tuple:cues`       |
| tuple | [lifecycle](tuple/lifecycle/index.ts)    | `npm run bench:additional:tuple:lifecycle`  |
| tuple | [throughput](tuple/throughput/index.ts)  | `npm run bench:additional:tuple:throughput` |
| value | [cues](value/cues/index.ts)              | `npm run bench:additional:value:cues`       |
| value | [lifecycle](value/lifecycle/index.ts)    | `npm run bench:additional:value:lifecycle`  |
| value | [throughput](value/throughput/index.ts)  | `npm run bench:additional:value:throughput` |

## Cases

- **throughput:** independent API calls across document sizes.
- **lifecycle:** variable-length insertion workloads and fixed-capacity histories.
- **cues:** Gossip, snapshots, encoding, decoding and concurrent edits.
- **large-text:** large strings compared with equivalent List inputs.
- **group:** grouped edits compared with individual edits.
- **attachments:** disabled, empty, single-range and multiple-range attachments.

Outputs default to `benchmark/.results/additional/<mode>/<case>.json` and `.md`.
Case-specific options follow `--`. Use `--no-output` to leave saved results alone.

The standard benchmarks are `../bundle/` and `../lifecycle/`. `../summary/` builds
the README chart from saved lifecycle results.
