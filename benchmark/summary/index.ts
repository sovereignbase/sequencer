import { readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import type { Report as LifecycleReport } from '../lifecycle/.shared/types.ts'
import { runSource, sourceLine, updateReadme } from '../.shared/readme.ts'
import { writeReportFiles } from '../.shared/report.ts'
import { aggregate, render } from './report.ts'

const modes = ['list', 'map', 'text', 'tuple', 'value'] as const
const results = new URL('../.results/', import.meta.url)
const reports = await Promise.all(
  modes.map(async (mode) => {
    const report: LifecycleReport = JSON.parse(
      await readFile(new URL(`${mode}-lifecycle.json`, results), 'utf8')
    )
    if (report.mode !== mode)
      throw new Error(`Unexpected mode in ${mode}-lifecycle.json`)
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
const summary = { ...runSource(), ...aggregate(reports, traces) }
const svg = render(summary.points, summary.editingAverages, !!traces)
const markdown = [
  '### No ever-growing history 🍃',
  '',
  '<pre><img src="benchmark/.results/summary.svg#gh-light-mode-only" alt="Lifecycle summary"><img src="benchmark/.results/summary.svg#gh-dark-mode-only" alt="Lifecycle summary"></pre>',
  '',
  sourceLine(summary, 'npm run bench:summary'),
  '<br>',
  `<sub>Averages across ${summary.sources.map(({ mode }) => mode).join(', ')} and all runs. Memory overhead estimates the extra memory needed to use Sequencer. Storage overhead is the extra data saved with your content. Gossip overhead is the extra data sent per message. Your content is excluded from these overheads. Edit time averages insert, replace and delete. Read time measures resolving a single frame. Apply time averages all sequential and concurrent cases, weighted by call count.</sub>`,
  '',
].join('\n')

await writeReportFiles(
  fileURLToPath(new URL('summary.json', results)),
  summary,
  markdown.replaceAll('benchmark/.results/summary.svg', 'summary.svg')
)
await writeFile(new URL('summary.svg', results), svg)
await updateReadme('benchmark:summary', markdown)
console.log(
  `Summary written from ${summary.sources.length} saved lifecycle reports (${summary.editingGranularity}).`
)
