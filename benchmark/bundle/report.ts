import type { Report } from './index.ts'
import { sourceLine } from '../.shared/readme.ts'

/** Displays emitted byte counts in SI kilobytes using the same measurements as JSON. */
export function render(report: Report): string {
  return [
    '### Moderate bundle size',
    '',
    '| Format | bundle kB | min kB | min + gzip kB |',
    '| --- | ---: | ---: | ---: |',
    ...Object.entries(report.bundles).map(
      ([format, sizes]) =>
        `| ${format} | ${[sizes.bundleBytes, sizes.minifiedBytes, sizes.gzipBytes].map((bytes) => (bytes / 1000).toFixed(2)).join(' | ')} |`
    ),
    '',
    'All measurements include WASM. Bundled and minified using tsdown.',
    'Reproduce with `npm run bench:bundle`.',
    '',
    sourceLine(report),
    '',
  ].join('\n')
}
