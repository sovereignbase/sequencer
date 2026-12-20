import { writeLifecycleReport } from '../.shared/lifecycle-report.ts'
import { lifecycleReport } from './readme.ts'
import type { BenchmarkReport } from '../.shared/types.ts'

/** Prints the actual scales rather than mixing modes' different axis meanings. */
export function printSummary(report: BenchmarkReport): void {
  console.table(
    lifecycleReport(report).checkpoints.map((point) => ({
      run: point.run,
      phase: point.phase,
      Strips: point.scale,
      Frames: point.frameCount,
      retainedInsertions: point.retainedInsertions,
      memoryBytes: point.memory.bytes,
    }))
  )
}

/** JSON, Markdown and README consume the same checkpoint observations. */
export async function writeReports(report: BenchmarkReport) {
  const path = report.config.outputPath
  if (path === null) return null
  return writeLifecycleReport(
    lifecycleReport(report),
    path,
    report.config.mode === 'text' ? 'text:lifecycle' : 'projection:benchmarks'
  )
}
