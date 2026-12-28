# Focused regression benchmarks

Special-case measurements for optimization and regression checks. Standard
measurements live in `../bundle` and `../lifecycle`. `../summary` renders saved
lifecycle results.

| Measurements                                  | Driver                 | Command                                                                            |
| :-------------------------------------------- | :--------------------- | :--------------------------------------------------------------------------------- |
| Independent List/Text API throughput          | `throughput/cli.ts`    | `npm run bench:throughput -- --mode list`                                          |
| Independent Map/Tuple/Value API throughput    | `throughput/stable.ts` | `npm run bench:map:throughput`, `bench:tuple:throughput`, `bench:value:throughput` |
| Variable-length and fixed-capacity lifecycles | `lifecycle/index.ts`   | `npm run bench:regression:lifecycle -- --mode list`                                |
| Large strings and equivalent lists            | `text/index.ts`        | `npm run bench:large-text`                                                         |
| Cues, Gossip, snapshots and codecs            | `cues/index.ts`        | `npm run bench:words`                                                              |
| Grouped edits                                 | `batch/index.ts`       | `npm run bench:batch`                                                              |
| Attachments                                   | `attachments/index.ts` | `npm run bench:attachments`                                                        |

The regression lifecycle supports all five modes. Its default reports go under
`benchmark/.results/additional` to keep standard lifecycle results separate.
