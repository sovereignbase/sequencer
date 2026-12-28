import { runStableMode } from '../../.shared/stable.ts'

const mode = process.argv[2]
if (mode !== 'tuple' && mode !== 'map' && mode !== 'value')
  throw new TypeError('Expected tuple, map or value')
await runStableMode(
  mode,
  mode === 'tuple' ? [2, 4, 8, 100] : mode === 'map' ? [8, 1000, 6000] : [1],
  'throughput',
  process.argv.slice(3)
)
