import { readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import type { Report as LifecycleReport } from '../lifecycle/.shared/types.ts'
import { runSource, sourceLine, updateReadme } from '../.shared/readme.ts'
import { writeReportFiles } from '../.shared/report.ts'
import { aggregate, render } from './report.ts'

const modes = ['list', 'map', 'text', 'tuple', 'value'] as const
const deliveries = [
  { suffix: '', label: 'All ACKs delivered', acknowledged: true },
  { suffix: '-no-acks', label: 'No ACKs delivered', acknowledged: false },
] as const
const results = new URL('../.results/', import.meta.url)
const source = runSource()
const summaries = []
for (const delivery of deliveries) {
  const reports = await Promise.all(
    modes.map(async (mode) => {
      const file = `${mode}-lifecycle${delivery.suffix}.json`
      const report: LifecycleReport = JSON.parse(
        await readFile(new URL(file, results), 'utf8')
      )
      if (
        report.mode !== mode ||
        report.settings.acknowledgedCompaction !== delivery.acknowledged
      )
        throw new Error(`Unexpected mode or ACK delivery in ${file}`)
      return report
    })
  )
  const traces = reports.every((report) => report.editing)
    ? await Promise.all(
        reports.map((report) =>
          readFile(new URL(report.editing!.file, results), 'utf8')
        )
      )
    : undefined
  summaries.push({
    delivery,
    reports,
    traces,
    summary: { ...source, ...aggregate(reports, traces) },
  })
}
for (let i = 0; i < modes.length; ++i) {
  const [all, none] = summaries.map(({ reports }) => reports[i])
  if (
    all.seed !== none.seed ||
    all.runs !== none.runs ||
    all.warmupCycles !== none.warmupCycles ||
    JSON.stringify(
      all.checkpoints.map(({ run, phase, targetEntries }) => [
        run,
        phase,
        targetEntries,
      ])
    ) !==
      JSON.stringify(
        none.checkpoints.map(({ run, phase, targetEntries }) => [
          run,
          phase,
          targetEntries,
        ])
      )
  )
    throw new Error(
      `ACK comparison uses different lifecycle workloads: ${modes[i]}`
    )
}
const comparison = {
  points: summaries.flatMap(({ summary }) => summary.points),
  editing: summaries.flatMap(({ summary }) => summary.editingAverages),
}
const charts: string[] = []
for (const { delivery, summary, traces } of summaries) {
  const file = `summary${delivery.suffix}`
  const markdown = [
    `#### ${delivery.label}`,
    '',
    `<pre><img src="benchmark/.results/${file}.svg#gh-light-mode-only" alt="${delivery.label}"><img src="benchmark/.results/${file}.svg#gh-dark-mode-only" alt="${delivery.label}"></pre>`,
    '',
  ].join('\n')
  charts.push(markdown)
  await writeReportFiles(
    fileURLToPath(new URL(`${file}.json`, results)),
    summary,
    markdown.replaceAll('benchmark/.results/', '')
  )
  await writeFile(
    new URL(`${file}.svg`, results),
    render(summary.points, summary.editingAverages, !!traces, comparison)
  )
}
const markdown = [
  '### No ever-growing history 🍃',
  '',
  ...charts,
  sourceLine(source, 'npm run bench:summary'),
  '<br>',
  `<sub>Averages across ${modes.join(', ')} and all runs, with identical axis scales. Checkpoints show the entry count after full ACK compaction. Without ACK delivery, removal history remains. Memory overhead is the extra memory needed to use Sequencer. Storage and Gossip overhead are the extra bytes saved and sent with your content. Your content is excluded from these overheads. Edit time averages insert, replace and delete. Read time measures resolving a single frame. Apply time averages all sequential and concurrent cases, weighted by call count.</sub>`,
  '',
].join('\n')
await writeFile(
  new URL('summary.md', results),
  markdown.replaceAll('benchmark/.results/', '')
)
await updateReadme('benchmark:summary', markdown)
console.log(
  'Summary written from both saved ACK-delivery lifecycle runs, with shared axis scales.'
)
