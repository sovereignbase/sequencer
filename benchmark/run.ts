/** Runs the common lifecycle and focused suites serially. */
import { spawnSync } from 'node:child_process'

const suites = [
  ['benchmark/bundle/index.ts'],
  ['benchmark/lifecycle/index.ts'],
  ['benchmark/summary/index.ts'],
  ['benchmark/.additional/list/throughput/index.ts'],
  ['benchmark/.additional/text/throughput/index.ts'],
  ['benchmark/.additional/map/throughput/index.ts'],
  ['benchmark/.additional/tuple/throughput/index.ts'],
  ['benchmark/.additional/value/throughput/index.ts'],
  ['benchmark/.additional/text/large-text/index.ts'],
  ['benchmark/.additional/list/cues/index.ts'],
  ['benchmark/.additional/map/cues/index.ts'],
  ['benchmark/.additional/text/cues/index.ts'],
  ['benchmark/.additional/tuple/cues/index.ts'],
  ['benchmark/.additional/value/cues/index.ts'],
  ['benchmark/.additional/text/group/index.ts'],
  ['benchmark/.additional/text/attachments/index.ts'],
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
