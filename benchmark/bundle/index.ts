/** Measures the normal and minified tsdown builds once, including inline WASM. */
import { readFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { gzipSync } from 'node:zlib'
import { build } from 'tsdown'
import { runSource, updateReadme, type RunSource } from '../.shared/readme.ts'
import { writeReportFiles } from '../.shared/report.ts'
import { render } from './report.ts'

export type Report = RunSource & {
  bundles: Record<
    'ESM' | 'CommonJS',
    { bundleBytes: number; minifiedBytes: number; gzipBytes: number }
  >
}

const minified = await build({
  config: fileURLToPath(new URL('../../tsdown.config.ts', import.meta.url)),
  minify: true,
  write: false,
  clean: false,
  dts: false,
  logLevel: 'silent',
})
const chunks = minified.bundles.flatMap((bundle) => bundle.chunks)
const bundles = {} as Report['bundles']
for (const [format, file] of [
  ['ESM', 'index.js'],
  ['CommonJS', 'index.cjs'],
] as const) {
  const chunk = chunks.find(
    (chunk) =>
      chunk.type === 'chunk' && chunk.isEntry && chunk.fileName === file
  )
  if (chunk?.type !== 'chunk')
    throw new Error(`Missing minified ${format} bundle`)
  bundles[format] = {
    bundleBytes: (
      await readFile(new URL(`../../dist/${file}`, import.meta.url))
    ).byteLength,
    minifiedBytes: Buffer.byteLength(chunk.code),
    gzipBytes: gzipSync(chunk.code).byteLength,
  }
}
const report: Report = { ...runSource(), bundles }
const markdown = render(report)
console.log(markdown)
const paths = await writeReportFiles(
  process.argv.includes('--no-output')
    ? null
    : fileURLToPath(new URL('../.results/bundle.json', import.meta.url)),
  report,
  markdown
)
if (paths) await updateReadme('benchmark:bundle', markdown)
