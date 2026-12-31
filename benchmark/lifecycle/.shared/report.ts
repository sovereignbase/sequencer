import { writeReportFiles } from '../../.shared/report.ts'
import { render, renderRates } from './readme.ts'
import { updateReadme } from '../../.shared/readme.ts'
import type { Report } from './types.ts'
import type { EditingTrace } from './editing.ts'
import { basename, resolve } from 'node:path'

/** Saved reports and the mode's README table use the same lifecycle observations. */
export async function writeReport(
  report: Report,
  output: string | null,
  trace?: EditingTrace
): Promise<void> {
  if (output !== null && trace) {
    const path = resolve(output.replace(/(\.json)?$/i, '.editing.csv'))
    await trace.write(path, report.generatedAt)
    report.editing = { format: 'csv', file: basename(path) }
  }
  const markdown = render(report)
  console.log(markdown)
  const paths = await writeReportFiles(output, report, markdown)
  if (paths) {
    if (report.settings.acknowledgedCompaction)
      await updateReadme(
        `benchmark:lifecycle:${report.mode}`,
        renderRates(report)
      )
    console.log(`JSON: ${paths.jsonPath}\nMarkdown: ${paths.markdownPath}`)
  }
}
