/** Runs every mode and focused suite serially, preserving each suite's own reports. */
import { spawnSync } from 'node:child_process'

const suites = [
  ['benchmark/bundle/index.ts'],
  ['benchmark/index.ts', '--mode', 'list', '--suite', 'lifecycle'],
  ['benchmark/index.ts', '--mode', 'list', '--suite', 'throughput'],
  ['benchmark/index.ts', '--mode', 'text', '--suite', 'lifecycle'],
  ['benchmark/index.ts', '--mode', 'text', '--suite', 'throughput'],
  ['benchmark/map/index.ts', '--suite', 'lifecycle'],
  ['benchmark/map/index.ts', '--suite', 'throughput'],
  ['benchmark/tuple/lifecycle.ts'],
  ['benchmark/tuple/index.ts'],
  ['benchmark/value/index.ts', '--suite', 'lifecycle'],
  ['benchmark/value/index.ts', '--suite', 'throughput'],
  ['benchmark/text/index.ts'],
  ['benchmark/words/index.ts'],
  ['benchmark/batch/index.ts'],
  ['benchmark/attachments/index.ts'],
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
