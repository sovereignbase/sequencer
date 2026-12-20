import { runStableMode } from '../.shared/stable.ts'
await runStableMode('tuple', [2, 4, 8, 100], 'throughput')
