import {
  lifecycleSettings,
  type LifecycleReport,
  type Timing,
} from '../.shared/lifecycle-report.ts'
import type { BenchmarkReport } from '../.shared/types.ts'

/** Projects the detailed workload counters onto the mode-independent graph schema. */
export function lifecycleReport(report: BenchmarkReport): LifecycleReport {
  return {
    schemaVersion: 1,
    suite: 'lifecycle',
    generatedAt: report.generatedAt,
    run: report.run,
    mode: report.config.mode,
    scaleUnit: 'visible-strips',
    runs: report.runs.length,
    environment: `Node ${report.environment.node}, V8 ${report.environment.v8}, ${report.environment.platform} ${report.environment.architecture}, ${report.environment.cpu}`,
    settings: lifecycleSettings,
    checkpoints: report.runs.flatMap((run) => {
      const top = run.checkpoints.find(
        (point) =>
          point.direction === 'up' &&
          point.stripCount === report.config.maximumStripCount
      )!
      return run.checkpoints.map((point) => {
        const source = point.replicas.A,
          editing: Record<string, Timing> = {}
        for (const [name, metric] of Object.entries(source.operations)) {
          const before =
            point.direction === 'down'
              ? top.replicas.A.operations[
                  name as keyof typeof source.operations
                ]
              : undefined
          editing[name === 'apply.random' ? 'apply.replace' : name] = {
            count: metric.count - (before?.count ?? 0),
            totalNanoseconds:
              metric.totalNanoseconds - (before?.totalNanoseconds ?? 0),
          }
        }
        return {
          run: run.run,
          phase: point.direction,
          scale: point.stripCount,
          capacity: null,
          frameCount: point.frameCount,
          retainedInsertions: source.strips.retainedDeltaCount,
          editsSinceRestart: source.editsSinceRestart,
          editing,
          management: source.management,
          memory: point.runtimeMemory,
          sequence: source.sequence,
          gossip: source.gossip,
        }
      })
    }),
  }
}
