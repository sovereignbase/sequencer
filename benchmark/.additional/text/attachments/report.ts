import type { Report } from './index.ts'
import { sourceLine } from '../../../.shared/readme.ts'
import { formatBytes, formatRate } from '../../../.shared/units.ts'

/** Median of complete independent runs, shared by the full report and README. */
function median(values: number[]) {
  const a = values.toSorted((a, b) => a - b)
  return (a[(a.length - 1) >>> 1] + a[a.length >>> 1]) / 2
}
export function render(report: Report, summary = false) {
  const lines = [
    summary ? '' : '# Attachment benchmarks',
    '',
    sourceLine(report),
    'Text mode. Application validation: **disabled**. batchFor: **disabled**. Attachment settings are shown per case.',
    '',
    `${report.runs} runs; median throughput in Hz. One attachment value per range, not per Frame.`,
    '',
  ]
  const throughput = (samples: Report['samples']) =>
    samples.length
      ? formatRate(
          1e9 / median(samples.map((s) => (s.milliseconds * 1e6) / s.calls))
        )
      : '—'
  if (summary) {
    const modes = [...new Set(report.samples.map((s) => s.mode))]
    lines.push(
      `| Frames | Operation | ${modes.join(' | ')} |`,
      `| ---: | --- | ${modes.map(() => '---:').join(' | ')} |`
    )
    for (const size of new Set(report.samples.map((s) => s.size)))
      for (const operation of new Set(report.samples.map((s) => s.operation)))
        lines.push(
          `| ${size} | ${operation} | ${modes.map((mode) => throughput(report.samples.filter((s) => s.size === size && s.operation === operation && s.mode === mode))).join(' | ')} |`
        )
  } else {
    lines.push(
      '| Frames | Mode | Operation | Hz |',
      '| ---: | --- | --- | ---: |'
    )
    for (const key of new Set(
      report.samples.map((s) => `${s.size}/${s.mode}/${s.operation}`)
    )) {
      const samples = report.samples.filter(
        (s) => `${s.size}/${s.mode}/${s.operation}` === key
      )
      lines.push(`| ${key.split('/').join(' | ')} | ${throughput(samples)} |`)
    }
  }
  lines.push(
    '',
    '| Frames | Mode | Estimated memory | Sequence | Sequence + gzip | Update |',
    '| ---: | --- | ---: | ---: | ---: | ---: |'
  )
  for (const key of new Set(report.space.map((s) => `${s.size}/${s.mode}`))) {
    const rows = report.space.filter((s) => `${s.size}/${s.mode}` === key)
    const values = (
      [
        'estimatedBytes',
        'snapshotBytes',
        'snapshotGzipBytes',
        'updateBytes',
      ] as const
    ).map((k) => formatBytes(median(rows.map((s) => s[k]))))
    lines.push(`| ${key.split('/').join(' | ')} | ${values.join(' | ')} |`)
  }
  lines.push(
    '',
    `Measured on ${report.environment}. Payloads, transport encoding and explicit JS process garbage collection are outside API timings. Memory estimates cover one instance’s native allocation and JS array slots, including Footage arrays. Referenced Footage and attachment payload contents are excluded.`,
    ''
  )
  return lines.join('\n')
}
