import { runStableMode } from '../stable.ts'

export async function run(
  mode: 'map' | 'tuple' | 'value',
  args = process.argv.slice(2)
): Promise<void> {
  const options = [...args]
  if (!args.includes('--output') && !args.includes('--no-output'))
    options.push(
      '--output',
      `benchmark/.results/additional/${mode}/throughput.json`
    )
  await runStableMode(
    mode,
    mode === 'tuple' ? [2, 4, 8, 100] : mode === 'map' ? [8, 1000, 6000] : [1],
    'throughput',
    [...options, '--suite', 'throughput']
  )
}
