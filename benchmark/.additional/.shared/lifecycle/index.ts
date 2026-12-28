import type { Mode } from '../../../../dist/index.js'

/** Regression lifecycles with variable-length insertions or fixed capacity. */
export async function run(
  mode: Mode,
  args = process.argv.slice(2)
): Promise<void> {
  if (args.includes('--help')) {
    console.log(
      [
        `Usage: npm run bench:additional:${mode}:lifecycle -- [options]`,
        'List/Text: --runs, --max-strips, --seed, --strip-length, --warmup-cycles',
        'Map/Tuple/Value: --runs, --sizes, --edits',
        'All modes: --output <path>, --no-output',
        `Default reports: benchmark/.results/additional/${mode}/lifecycle.json and .md`,
      ].join('\n')
    )
    return
  }
  const output = `benchmark/.results/additional/${mode}/lifecycle.json`
  if (mode === 'map' || mode === 'tuple' || mode === 'value') {
    const options = [...args]
    if (!args.includes('--output') && !args.includes('--no-output'))
      options.push('--output', output)
    const { runStableMode } = await import('../stable.ts')
    await runStableMode(
      mode,
      mode === 'tuple'
        ? [2, 4, 8, 100]
        : mode === 'map'
          ? [8, 1000, 6000]
          : [1],
      'lifecycle',
      [...options, '--suite', 'lifecycle']
    )
  } else {
    const { parseConfig } = await import('../throughput/cli.ts')
    const config = parseConfig([
      ...args,
      '--mode',
      mode,
      '--suite',
      'lifecycle',
    ])
    if (!args.includes('--output') && !args.includes('--no-output'))
      config.outputPath = output
    const { runBenchmark } = await import('./ordered.ts')
    const report = await runBenchmark(config)
    if (config.outputPath !== null) {
      const { lifecycleReport } = await import('./readme.ts')
      const { writeLifecycleReport } =
        await import('../../../.shared/lifecycle-report.ts')
      await writeLifecycleReport(
        lifecycleReport(report),
        config.outputPath,
        mode === 'text' ? 'text:lifecycle' : 'projection:benchmarks'
      )
    }
  }
}
