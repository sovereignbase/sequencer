import { writeReportFiles } from '../../.shared/report.ts'
import { render } from './readme.ts'
import type { Report } from './types.ts'

/** JSON and Markdown use the same observations; no package README is modified. */
export async function writeReport(
  report: Report,
  output: string | null
): Promise<void> {
  const markdown = render(report)
  console.log(markdown)
  const paths = await writeReportFiles(output, report, markdown)
  if (paths)
    console.log(`JSON: ${paths.jsonPath}\nMarkdown: ${paths.markdownPath}`)
}
