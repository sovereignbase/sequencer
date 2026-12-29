import type { Report } from './index.ts'
import { sourceLine } from '../.shared/readme.ts'
import { formatBytes } from '../.shared/units.ts'

/** Displays emitted byte counts with automatically scaled SI units. */
export function render(report: Report): string {
  return [
    '### Moderate bundle size 📦',
    '',
    '| Format | Bundle | Minified | Minified + gzip |',
    '| :--- | ---: | ---: | ---: |',
    ...Object.entries(report.bundles).map(
      ([format, sizes]) =>
        `| ${format} | ${[sizes.bundleBytes, sizes.minifiedBytes, sizes.gzipBytes].map(formatBytes).join(' | ')} |`
    ),
    '',
    sourceLine(report, 'npm run bench:bundle'),
    '<br>',
    '<sub>Bundled and minified using [tsdown](https://github.com/rolldown/tsdown). All measurements include WASM and external dependencies.</sub>',
    '',
  ].join('\n')
}
