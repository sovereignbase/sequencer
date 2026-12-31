import { readFile } from 'node:fs/promises'
import type { Report } from './.shared/types.ts'
import { renderRates } from './.shared/readme.ts'
import { updateReadme } from '../.shared/readme.ts'

/** Refreshes the mode tables from saved results without executing measurements. */
for (const mode of ['list', 'map', 'text', 'tuple', 'value'] as const) {
  const report: Report = JSON.parse(
    await readFile(
      new URL(`../.results/${mode}-lifecycle.json`, import.meta.url),
      'utf8'
    )
  )
  if (report.mode !== mode || report.schemaVersion !== 4)
    throw new Error(`Unexpected lifecycle report: ${mode}`)
  await updateReadme(`benchmark:lifecycle:${mode}`, renderRates(report))
}
console.log('README lifecycle rates refreshed from saved results.')
