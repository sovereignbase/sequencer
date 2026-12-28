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
const summary = { ...runSource(), ...aggregate(reports) }
const svg = render(summary.points)
const markdown = [
  '### No ever growing history 🍃',
  '',
  '![Lifecycle summary](benchmark/.results/summary.svg)',
  '',
  sourceLine(summary, 'npm run bench:summary'),
  '<br>',
  '<sub>Arithmetic means of all available mode/run samples at each checkpoint, from saved lifecycle results. Added memory usage estimates native allocations and runtime arrays, excluding application payloads; added size is binary Cues metadata. N/A samples are excluded.</sub>',
  '',
].join('\n')

await writeReportFiles(
  fileURLToPath(new URL('summary.json', results)),
  summary,
  markdown.replace('benchmark/.results/summary.svg', 'summary.svg')
)
await writeFile(new URL('summary.svg', results), svg)
await updateReadme('benchmark:summary', markdown)
console.log(`Summary written from ${reports.length} saved lifecycle reports.`)
