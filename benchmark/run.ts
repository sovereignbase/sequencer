/** Runs the common lifecycle and focused suites serially. */
import { spawnSync } from 'node:child_process'

const suites = [
  ['benchmark/bundle/index.ts'],
  ['benchmark/lifecycle/index.ts'],
  ['benchmark/summary/index.ts'],
  ['benchmark/.additional/throughput/cli.ts', '--mode', 'list'],
  ['benchmark/.additional/throughput/cli.ts', '--mode', 'text'],
  ['benchmark/.additional/throughput/stable.ts', 'map'],
  ['benchmark/.additional/throughput/stable.ts', 'tuple'],
  ['benchmark/.additional/throughput/stable.ts', 'value'],
  ['benchmark/.additional/text/index.ts'],
  ['benchmark/.additional/cues/index.ts'],
  ['benchmark/.additional/batch/index.ts'],
  ['benchmark/.additional/attachments/index.ts'],
]
for (const args of suites) {
  const result = spawnSync(
    process.execPath,
    ['--expose-gc', ...args, ...process.argv.slice(2)],
    { stdio: 'inherit', windowsHide: true }
  )
  if (result.error) throw result.error
  if (result.status !== 0) process.exit(result.status ?? 1)
}
