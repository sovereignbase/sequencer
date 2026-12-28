import { formatBytes, formatRate, formatSeconds } from '../../.shared/units.ts'
import { sourceLine } from '../../.shared/readme.ts'
import { hotpaths, type Checkpoint, type Report, type Timing } from './types.ts'

/** Every mode exposes the same rows; null denotes an unsupported operation. */
export function render(report: Report): string {
  const targets = [
    ...new Set(report.checkpoints.map((point) => point.targetEntries)),
  ]
  const columns = targets.map((target) =>
    report.checkpoints.filter((point) => point.targetEntries === target)
  )
  const mean = (values: number[]) =>
    values.reduce((sum, value) => sum + value, 0) / values.length
  const seconds = (value: Timing) =>
    value.count ? value.totalNanoseconds / value.count / 1e9 : null
  const lines = [
    `# ${report.mode} lifecycle`,
    '',
    sourceLine(report),
    '',
    'Scale: causal entries retained in the live instance before the sequence-project roundtrip.',
    'Application validation, optional attachments and batchFor: disabled. Registered Actors exchange acknowledgements.',
    'N/A: unsupported. —: no calls sampled. Times and rates are means of independent runs.',
    '',
  ]
  type Row = [
    string,
    (point: Checkpoint) => number | null | undefined,
    (value: number | null) => string,
  ]
  const table = (title: string, rows: Row[]) => {
    lines.push(
      `## ${title}`,
      '',
      `| Method / measurement | ${targets.join(' | ')} |`,
      `| :--- | ${targets.map(() => '---:').join(' | ')} |`
    )
    for (const [name, select, format] of rows) {
      const cells = columns.map((points) => {
        const values = points.map(select)
        if (values.every((value) => value === undefined)) return 'N/A'
        const present = values.filter(
          (value): value is number => typeof value === 'number'
        )
        return format(present.length ? mean(present) : null)
      })
      lines.push(`| ${name} | ${cells.join(' | ')} |`)
    }
    lines.push('')
  }
  table(
    'Hot paths since the previous roundtrip',
    hotpaths.map((name): Row => [
      name,
      (point) => {
        const value = point.hotpaths[name]
        return value === null
          ? undefined
          : value.count && value.totalNanoseconds
            ? (value.count * 1e9) / value.totalNanoseconds
            : null
      },
      formatRate,
    ])
  )
  table(
    'Cold paths before compaction',
    (['footage', 'attachments', 'sequence'] as const).map((name): Row => [
      name,
      (point) => {
        const value = point.before[name]
        return value === null ? undefined : seconds(value)
      },
      formatSeconds,
    ])
  )
  table(
    'Cold paths after compaction',
    (['project', 'footage', 'attachments'] as const).map((name): Row => [
      name,
      (point) => {
        const value = point.after[name]
        return value === null ? undefined : seconds(value)
      },
      formatSeconds,
    ])
  )
  const number = (value: number | null) =>
    value === null ? '—' : String(value)
  table('Retained state and snapshot', [
    ['Causal entries before', (point) => point.before.causalEntries, number],
    ['Causal entries after', (point) => point.after.causalEntries, number],
    ['Frames before', (point) => point.before.visibleFrames, number],
    ['Frames after', (point) => point.after.visibleFrames, number],
    [
      'Library memory before',
      (point) => point.before.memory.bytes,
      formatBytes,
    ],
    ['Library memory after', (point) => point.after.memory.bytes, formatBytes],
    ['Sequence Cues', (point) => point.snapshot.cuesBytes, formatBytes],
    [
      'Sequence MessagePack',
      (point) => point.snapshot.messagePackBytes,
      formatBytes,
    ],
    [
      'Sequence MessagePack + gzip',
      (point) => point.snapshot.gzipBytes,
      formatBytes,
    ],
  ])
  table('Gossip since the previous roundtrip', [
    ['Messages', (point) => point.gossip.messages, number],
    ...(['cuesBytes', 'messagePackBytes', 'gzipBytes'] as const).map(
      (key, index): Row => [
        [
          'Mean Cues / message',
          'Mean MessagePack / message',
          'Mean MessagePack + gzip / message',
        ][index],
        (point) =>
          point.gossip.messages
            ? point.gossip[key] / point.gossip.messages
            : null,
        formatBytes,
      ]
    ),
  ])
  lines.push(
    `Measured on ${report.environment}. The constructor is timed only while replacing the previous instance with its compacted Sequence. Transport, benchmark verification, encoding and explicit JS process garbage collection are outside API timings. Memory covers one owner and its runtime, including array slots; referenced application payload contents are excluded, except text code units.`,
    ''
  )
  return lines.join('\n')
}
