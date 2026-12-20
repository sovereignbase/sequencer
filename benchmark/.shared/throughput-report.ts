import type { Mode } from '../../dist/index.js'
import { writeReportFiles } from './report.ts'
import { formatRate, formatSeconds } from './units.ts'
import {
  sourceLine,
  updateReadme,
  reportLink,
  type RunSource,
} from './readme.ts'

/** Graph rows retain actual burst counts and their starting document sizes. */
export type ModeThroughputReport = RunSource & {
  schemaVersion: 1
  suite: 'throughput'
  mode: Mode
  environment: string
  runs: number
  warmupMilliseconds?: number
  minimumMilliseconds?: number
  settings: { applicationValidation: false; attachments: false; batchFor: null }
  samples: {
    run: number
    scale: number
    frameCount: number
    operation: string
    calls: number
    totalNanoseconds: number
    before?: unknown
    after?: unknown
  }[]
}

/** A common matrix keeps the same operations aligned across document scales. */
export async function writeModeThroughput(
  report: ModeThroughputReport,
  path: string
) {
  const scales = [...new Set(report.samples.map((sample) => sample.scale))]
  const operations = [
    ...new Set(report.samples.map((sample) => sample.operation)),
  ].sort()
  const format = (n: number) =>
    n.toLocaleString('en-US', { maximumFractionDigits: 0 })
  const row = (cells: string[]) => `| ${cells.join(' | ')} |`
  const label =
    report.mode === 'tuple' || report.mode === 'value'
      ? 'capacity'
      : report.mode === 'map'
        ? 'keys'
        : 'authored Strips'
  const lines = [
    sourceLine(report),
    '',
    'Application validation: **disabled**. Attachments: **disabled**. batchFor: **disabled**.',
    `${report.runs} runs; actual call-weighted throughput, in Hz. Each case starts from its own warmed fixture.`,
    ...(report.warmupMilliseconds === undefined
      ? []
      : [
          `${formatSeconds(report.warmupMilliseconds / 1000)} warmup; at least ${formatSeconds(report.minimumMilliseconds! / 1000)} measured API time per case.`,
        ]),
    '',
    row([
      'Method / case',
      ...scales.map((scale) => {
        const points = report.samples.filter((sample) => sample.scale === scale)
        return `${format(scale)} ${label}<br>${format(points.reduce((sum, point) => sum + point.frameCount, 0) / points.length)} Frames`
      }),
    ]),
    row(['---', ...scales.map(() => '---:')]),
    ...operations.map((operation) =>
      row([
        operation,
        ...scales.map((scale) => {
          const samples = report.samples.filter(
            (sample) => sample.scale === scale && sample.operation === operation
          )
          const calls = samples.reduce((sum, sample) => sum + sample.calls, 0)
          const elapsed = samples.reduce(
            (sum, sample) => sum + sample.totalNanoseconds,
            0
          )
          return calls && elapsed > 0
            ? formatRate((calls * 1e9) / elapsed)
            : '—'
        }),
      ])
    ),
    '',
    `Measured on ${report.environment}. Preparation, serialization, verification, destruction and explicit JS process garbage collection are outside API timings. Time-limited bursts retain their actual call counts; final states with different call counts are different document sizes.`,
    `[Full throughput results](${reportLink(path.replace(/\.json$/i, '.md'))}).`,
    '',
  ]
  const markdown = lines.join('\n'),
    paths = await writeReportFiles(path, report, markdown)
  if (paths) await updateReadme(`${report.mode}:throughput`, markdown)
  return paths
}
