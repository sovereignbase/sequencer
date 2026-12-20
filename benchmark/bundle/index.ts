/** Measures the normal and minified tsdown builds once, including inline WASM. */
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

const options = {
  config: fileURLToPath(new URL('../../tsdown.config.ts', import.meta.url)),
  deps: { alwaysBundle: [/.*/] },
  write: false,
  clean: false,
  dts: false,
  logLevel: 'silent' as const,
}
const bundled = await build({ ...options, minify: false })
const minified = await build({ ...options, minify: true })
const originalChunks = bundled.bundles.flatMap((bundle) => bundle.chunks)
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
  const original = originalChunks.find(
    (chunk) =>
      chunk.type === 'chunk' && chunk.isEntry && chunk.fileName === file
  )
  if (chunk?.type !== 'chunk' || original?.type !== 'chunk')
    throw new Error(`Missing ${format} bundle`)
  bundles[format] = {
    bundleBytes: Buffer.byteLength(original.code),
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
