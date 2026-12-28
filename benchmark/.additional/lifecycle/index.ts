/** Regression lifecycles with variable-length insertions or fixed capacity. */
const args = process.argv.slice(2)
if (args.includes('--help')) {
  console.log(
    [
      'Usage: npm run bench:regression:lifecycle -- --mode <list|map|text|tuple|value>',
      'List/Text: --runs, --max-strips, --seed, --strip-length, --warmup-cycles',
      'Map/Tuple/Value: --runs, --sizes, --edits',
      'All modes: --output <path>, --no-output',
      'Default reports: benchmark/.results/additional/<mode>-lifecycle.json and .md',
    ].join('\n')
  )
  process.exit(0)
}
const at = args.indexOf('--mode')
const mode = at < 0 ? 'list' : args[at + 1]
if (!['list', 'map', 'text', 'tuple', 'value'].includes(mode))
  throw new TypeError('Expected list, map, text, tuple or value')
const output = `benchmark/.results/additional/${mode}-lifecycle.json`
if (mode === 'map' || mode === 'tuple' || mode === 'value') {
  const forwarded = [...args]
  if (at >= 0) forwarded.splice(at, 2)
  if (!args.includes('--output') && !args.includes('--no-output'))
    forwarded.push('--output', output)
  const { runStableMode } = await import('../../.shared/stable.ts')
  await runStableMode(
    mode,
    mode === 'tuple' ? [2, 4, 8, 100] : mode === 'map' ? [8, 1000, 6000] : [1],
    'lifecycle',
    [...forwarded, '--suite', 'lifecycle']
  )
} else {
  const { parseConfig } = await import('../throughput/cli.ts')
  const config = parseConfig([...args, '--suite', 'lifecycle'])
  if (!args.includes('--output') && !args.includes('--no-output'))
    config.outputPath = output
  const { runBenchmark } = await import('./ordered.ts')
  const report = await runBenchmark(config)
  if (config.outputPath !== null) {
    const { lifecycleReport } = await import('./readme.ts')
    const { writeLifecycleReport } =
      await import('../../.shared/lifecycle-report.ts')
    await writeLifecycleReport(
      lifecycleReport(report),
      config.outputPath,
      mode === 'text' ? 'text:lifecycle' : 'projection:benchmarks'
    )
  }
}
