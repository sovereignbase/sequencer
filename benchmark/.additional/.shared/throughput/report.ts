import { writeModeThroughput } from '../../../.shared/throughput-report.ts'
import type { ThroughputReport } from './index.ts'

/** Retains starting and final space observations beside the common graph rows. */
export async function writeThroughputReport(report: ThroughputReport) {
  if (report.config.outputPath === null) return null
  return writeModeThroughput(
    {
      schemaVersion: 1,
      suite: 'throughput',
      mode: report.config.mode,
      generatedAt: report.generatedAt,
      run: report.run,
      environment: `Node ${report.environment.node}, V8 ${report.environment.v8}, ${report.environment.platform} ${report.environment.architecture}, ${report.environment.cpu}`,
      runs: report.config.runs,
      settings: report.settings,
      samples: report.samples.map((sample) => ({
        run: sample.run,
        scale: sample.initialStripCount,
        frameCount: sample.before.frameCount,
        operation: sample.operation,
        calls: sample.metric.count,
        totalNanoseconds: sample.metric.totalNanoseconds,
        before: sample.before,
        after: sample.after,
      })),
    },
    report.config.outputPath
  )
}
