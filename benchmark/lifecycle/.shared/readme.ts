import { formatBytes, formatRate, formatSeconds } from '../../.shared/units.ts'
import { sourceLine } from '../../.shared/readme.ts'
import { hotpaths, type Checkpoint, type Report, type Timing } from './types.ts'

/** Reports sampled operations and checkpoint state without substituting missing data. */
export function render(report: Report): string {
  const mean = (values: number[]) =>
    values.reduce((sum, value) => sum + value, 0) / values.length
  const seconds = (value: Timing) =>
    value.count ? value.totalNanoseconds / value.count / 1e9 : null
  const lines = [
    `# ${report.mode} lifecycle`,
    '',
    sourceLine(report),
    '',
    report.scaleUnit === 'live-causal-entries'
      ? report.settings.acknowledgedCompaction
        ? 'Scale: Value history before compaction. Each interval starts with one compacted entry and completes a full measurement cycle reaching the history target. Actual counts are recorded below. There is no scale down.'
        : 'Scale: Value history without ACK delivery. History carries over between checkpoints. Each interval completes a full measurement cycle reaching the history target. Actual counts are recorded below. There is no scale down.'
      : 'Scale: causal entries after acknowledged compaction, in both directions. Actual retained history is recorded separately.',
    `Application validation, optional attachments and batchFor: disabled. ${report.settings.acknowledgedCompaction ? 'All ACKs delivered.' : 'No ACKs delivered after Author registration. Each replica restores its own snapshot.'}`,
    'Times and rates are means of independent runs.',
    '',
  ]
  type Row = [
    string,
    (point: Checkpoint) => number | null | undefined,
    (value: number | null) => string,
  ]
  for (const phase of ['up', 'down'] as const) {
    const points = report.checkpoints.filter(
      (point) =>
        point.phase === phase && (phase === 'down' || point.targetEntries > 1)
    )
    if (!points.length) continue
    lines.push(phase === 'up' ? '## Scale up' : '## Scale down', '')
    const targets = [
      ...new Set(
        points
          .filter((point) => !('unavailable' in point))
          .map((point) => point.targetEntries)
      ),
    ]
    if (!targets.length) continue
    const columns = targets.map((target) =>
      points.filter((point) => point.targetEntries === target)
    )

    const table = (title: string, rows: Row[]) => {
      lines.push(
        `### ${title}`,
        '',
        `| Method / measurement | ${targets.join(' | ')} |`,
        `| :--- | ${targets.map(() => '---:').join(' | ')} |`
      )
      for (const [name, select, format] of rows) {
        const cells = columns.map((points) => {
          const values = points.map((point) =>
            'unavailable' in point ? undefined : select(point)
          )
          if (values.every((value) => value === undefined)) return ''
          const present = values.filter(
            (value): value is number => typeof value === 'number'
          )
          return present.length ? format(mean(present)) : ''
        })
        if (cells.some(Boolean))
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
          return value == null
            ? undefined
            : value.count && value.totalNanoseconds
              ? (value.count * 1e9) / value.totalNanoseconds
              : null
        },
        formatRate,
      ])
    )
    table(
      'Mean measured calls per run',
      ['apply.average', 'insert', 'remove', 'replace', 'frame'].map(
        (name): Row => [
          name,
          (point) => point.hotpaths[name]?.count,
          (value) =>
            value === null
              ? '�'
              : value.toLocaleString('en-GB', { maximumFractionDigits: 1 }),
        ]
      )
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
      (['project', 'merge', 'footage', 'attachments'] as const).map(
        (name): Row => [
          name,
          (point) => {
            const value = point.after[name]
            return value == null ? undefined : seconds(value)
          },
          formatSeconds,
        ]
      )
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
      [
        'Library memory after',
        (point) => point.after.memory.bytes,
        formatBytes,
      ],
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
  }
  lines.push(
    `Measured on ${report.environment}. The constructor is timed only while replacing the previous instance with its compacted Sequence. Transport, benchmark verification, encoding and explicit JS process garbage collection are outside API timings. Memory covers one owner and its runtime, including array slots; referenced application payload contents are excluded, except text code units.`,
    ''
  )
  return lines.join('\n')
}

/** Publishes measured lifecycle rates with power-of-ten checkpoint columns. */
export function renderRates(report: Report): string {
  type Select = (point: Checkpoint) => Timing | null | undefined
  const rows: [string, Select][] = [
    ...hotpaths.map((name): [string, Select] => [
      name,
      (point) => point.hotpaths[name],
    ]),
    ['constructor', (point) => point.after.project],
    ['sequence', (point) => point.before.sequence],
    ['merge', (point) => point.after.merge],
    ['footage (before compaction)', (point) => point.before.footage],
    ['footage (after compaction)', (point) => point.after.footage],
    ['attachments (before compaction)', (point) => point.before.attachments],
    ['attachments (after compaction)', (point) => point.after.attachments],
  ]
  rows.sort(([a], [b]) => a.localeCompare(b))
  const power = (value: number) =>
    `10${String(Math.log10(value)).replace(/\d/g, (digit) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(digit)])}`
  const lines: string[] = []
  for (const phase of ['up', 'down'] as const) {
    const points = report.checkpoints.filter(
      (point) =>
        point.phase === phase && (phase === 'down' || point.targetEntries > 1)
    )
    if (!points.length) continue
    const targets = [
      ...new Set(
        points
          .filter((point) => !('unavailable' in point))
          .map((point) => point.targetEntries)
      ),
    ]
    if (!targets.length) continue
    lines.push(
      `#### ${phase === 'up' ? 'Scale up (Hz)' : 'Scale down (Hz)'} <a href="#table-of-contents"><img align="right" src="./assets/back-to-contents.svg" alt="↑ Back to contents"></a>`,
      '',
      `| Method | ${targets.map(power).join(' | ')} |`,
      `| :--- | ${targets.map(() => '---:').join(' | ')} |`
    )
    for (const [name, select] of rows) {
      const cells = targets.map((target) => {
        const available = points.filter(
          (point): point is Checkpoint =>
            point.targetEntries === target && !('unavailable' in point)
        )
        if (!available.length) return ''
        const measurements = available.map(select)
        const rates = measurements.flatMap((value) =>
          value?.count && value.totalNanoseconds > 0
            ? [(value.count * 1e9) / value.totalNanoseconds]
            : []
        )
        return rates.length
          ? formatRate(
              rates.reduce((sum, value) => sum + value, 0) / rates.length
            )
          : ''
      })
      if (cells.some(Boolean)) lines.push(`| ${name} | ${cells.join(' | ')} |`)
    }
    lines.push('')
  }
  lines.push(
    sourceLine(report, `npm run bench:${report.mode}:lifecycle`),
    '<br>',
    `<sub>Mean Hz across ${report.runs} runs. ${report.scaleUnit === 'live-causal-entries' ? 'Value checkpoints count history before compaction, starting from one entry each time. Complete cycles may cross the target. Compaction returns to one entry. No scale down.' : 'Checkpoints count causal entries after compaction.'} Application validation, optional attachments and batching disabled. Merge imports the compacted snapshot into an empty Projection.</sub>`,
    '',
    `[Full lifecycle results](benchmark/.results/${report.mode}-lifecycle.md).`,
    ''
  )
  return lines.join('\n')
}
