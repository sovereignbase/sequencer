import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { execFileSync } from 'node:child_process'
import { format, resolveConfig } from 'prettier'
import vitest_config from '../../vitest.config.ts'
import { sourceLine, type RunSource } from './run-source.ts'
import { developmentBadges, replaceBadges } from './readme-badges.ts'
import {
  reportDirectory,
  testBuild,
} from '../../test/.runWith/configuration.ts'

/** Passed, failed, or unexecuted verification. */
export type Status = 'passed' | 'failed' | 'skipped'

/** Counts published by the test runner, including nested Node tests. */
export interface Counts {
  passed: number
  failed: number
  skipped: number
}

/** Result of one top-level runtime compatibility test. */
export interface RuntimeResult extends Counts {
  status: Status
  reason?: string
}

/** Compatibility results collected from Node's structured test events. */
export interface CompatibilityReport extends Counts, Partial<RunSource> {
  runtimes: Record<string, RuntimeResult>
}

/** Vitest's JSON summary; coverage failures are reported separately. */
interface VitestReport extends Partial<RunSource> {
  numPassedTests: number
  numFailedTests: number
  numPendingTests: number
  numTodoTests: number
}

/** Coverage metrics in the order used by the README. */
const metrics = ['statements', 'branches', 'functions', 'lines'] as const
type Coverage = Record<(typeof metrics)[number], { pct: number }>

/** Human-readable runtime names corresponding to the compatibility tests. */
const runtimes = [
  ['node.esm', 'Node.js (ESM)'],
  ['node.cjs', 'Node.js (CommonJS)'],
  ['deno.esm', 'Deno (ESM)'],
  ['deno.cjs', 'Deno (CommonJS)'],
  ['bun.esm', 'Bun (ESM)'],
  ['bun.cjs', 'Bun (CommonJS)'],
  ['edge', 'Edge Runtime'],
  ['workerd', 'workerd'],
  ['chromium', 'Chromium'],
  ['firefox', 'Firefox'],
  ['webkit', 'WebKit'],
] as const

/** Stable report locations shared by npm entry points and the Node reporter. */
const reportRoot = new URL(`../../${reportDirectory}/`, import.meta.url)
export const paths = {
  html: fileURLToPath(new URL('index.html', reportRoot)),
  vitestHtml: fileURLToPath(new URL('vitest/index.html', reportRoot)),
  readme: fileURLToPath(new URL('../../README.md', import.meta.url)),
  vitest: fileURLToPath(new URL('vitest-results.json', reportRoot)),
  coverage: fileURLToPath(
    new URL('coverage/coverage-summary.json', reportRoot)
  ),
  compatibility: fileURLToPath(
    new URL('compatibility-results.json', reportRoot)
  ),
}

/**
 * Reads a tool-generated report if this verification has produced it.
 * @param path Report file to read.
 * @returns Parsed results, or undefined when no results are available.
 */
function read_report<T>(path: string): T | undefined {
  const source = existsSync(path) ? readFileSync(path, 'utf8').trim() : ''
  return source ? (JSON.parse(source) as T) : undefined
}

/**
 * Includes unsuccessful test counts without adding a separate README paragraph.
 * @param counts Runner totals for one verification suite.
 * @returns A short parenthesized suffix, or an empty string for a clean run.
 */
function count_suffix(counts: Counts): string {
  const parts: string[] = []
  if (counts.failed) parts.push(`${counts.failed} failed`)
  if (counts.skipped) parts.push(`${counts.skipped} skipped`)
  return parts.length ? ` (${parts.join(', ')})` : ''
}

/** Includes failures, skipped checks and launch errors in a runtime's result. */
function runtime_counts(result?: RuntimeResult): string {
  if (!result) return '— (not run)'
  return `${result.passed}/${result.passed + result.failed + result.skipped}${count_suffix(result)}${result.reason ? ` — ${result.reason}` : ''}`
}

/** Replaces one generated block while preserving surrounding README content. */
function replace_block(source: string, id: string, body: string): string {
  const begin = `<!-- BEGIN GENERATED:${id} -->`
  const end = `<!-- END GENERATED:${id} -->`
  const start = source.indexOf(begin)
  const stop = source.indexOf(end)
  if (
    start < 0 ||
    stop < start ||
    source.indexOf(begin, start + begin.length) >= 0 ||
    source.indexOf(end, stop + end.length) >= 0
  )
    throw new Error(`Missing or duplicate README result block: ${id}`)
  const newline = source.includes('\r\n') ? '\r\n' : '\n'
  return (
    source.slice(0, start + begin.length) +
    newline +
    newline +
    body.replaceAll('\n', newline).trimEnd() +
    newline +
    newline +
    source.slice(stop)
  )
}

/** Refreshes README statistics and the redirect to the generated Vitest report. */
export async function update_reports(): Promise<void> {
  const vitest = read_report<VitestReport>(paths.vitest)
  const compatibility = read_report<CompatibilityReport>(paths.compatibility)
  const coverage = read_report<{ total: Coverage }>(paths.coverage)?.total
  const vitest_counts: Counts = {
    passed: vitest?.numPassedTests ?? 0,
    failed: vitest?.numFailedTests ?? 0,
    skipped: (vitest?.numPendingTests ?? 0) + (vitest?.numTodoTests ?? 0),
  }
  const compatibility_counts = compatibility ?? {
    passed: 0,
    failed: 0,
    skipped: 0,
  }
  const thresholds = vitest_config.test?.coverage?.thresholds
  const configured = metrics.map((metric) => thresholds?.[metric] ?? 0)
  const uniform = configured.every((value) => value === configured[0])
  const threshold_label = uniform
    ? `The configured ${configured[0]}% coverage threshold`
    : 'The configured coverage thresholds'
  const met =
    coverage &&
    metrics.every((metric, index) => coverage[metric].pct >= configured[index])
  const coverage_text = coverage
    ? `${threshold_label} ${met ? (uniform ? 'is met' : 'are met') : uniform ? 'remains unmet' : 'remain unmet'} (${metrics.map((metric) => `${coverage[metric].pct}% ${metric}`).join(', ')}).`
    : 'Coverage was not collected in the latest Vitest run.'

  const behavior = [
    '### Behaviour guaranteed by excessive tests',
    '',
    `The latest verification passed ${vitest_counts.passed} Vitest tests${count_suffix(vitest_counts)} and ${compatibility_counts.passed} compatibility checks${count_suffix(compatibility_counts)}.`,
    coverage_text,
    'See the [test suites](test/README.md) and',
    '[automated test report](https://sovereignbase.dev/sequencer/tests/).',
    '',
    ...(vitest?.generatedAt ? [sourceLine(vitest, 'npm run test')] : []),
  ].join('\n')
  const runtime_text = [
    '### Works in all runtimes that support WASM and JavaScript 🔀',
    '',
    '| Runtime | Tests passed |',
    '| :--- | ---: |',
    ...runtimes.flatMap(([name, label]) => {
      if (name.endsWith('.cjs')) return []
      const names = name.endsWith('.esm')
        ? [name, name.replace('.esm', '.cjs')]
        : [name]
      const results = names.map((name) => compatibility?.runtimes[name])
      const passed = results.every(
        (result) =>
          result?.status === 'passed' &&
          !result.failed &&
          !result.skipped &&
          result.passed === results[0]?.passed
      )
      const counts =
        names.length === 1 || passed
          ? runtime_counts(results[0])
          : results
              .map(
                (result, index) =>
                  `${index ? 'CJS' : 'ESM'}: ${runtime_counts(result)}`
              )
              .join('<br>')
      return [`| ${label.replace('(ESM)', '(ESM & CJS)')} | ${counts} |`]
    }),
    '',
    ...(compatibility?.generatedAt
      ? [sourceLine(compatibility, 'npm run test:compatibility')]
      : []),
    '<br>',
    '<sub>Each runtime is tested against the same suite covering all public Projection methods.</sub>',
  ].join('\n')
  const options = {
    ...(await resolveConfig(paths.readme)),
    parser: 'markdown',
    endOfLine: 'lf' as const,
  }
  const [behavior_markdown, runtime_markdown] = await Promise.all(
    [behavior, runtime_text].map((text) => format(text, options))
  )
  const pkg = JSON.parse(
    readFileSync(new URL('../../package.json', import.meta.url), 'utf8')
  )
  const branch =
    process.env.GITHUB_HEAD_REF ||
    process.env.GITHUB_REF_NAME ||
    execFileSync('git', ['branch', '--show-current'], {
      cwd: fileURLToPath(new URL('../../', import.meta.url)),
      encoding: 'utf8',
    }).trim() ||
    'master'
  const original = readFileSync(paths.readme, 'utf8')
  const updated = replaceBadges(
    replace_block(
      replace_block(original, 'test', behavior_markdown),
      'test:compatibility',
      runtime_markdown
    ),
    developmentBadges(pkg, branch)
  )
  if (testBuild === 'production' && updated !== original)
    writeFileSync(paths.readme, updated)

  mkdirSync(dirname(paths.html), { recursive: true })
  writeFileSync(
    paths.html,
    `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta http-equiv="refresh" content="0; url=./vitest/#/" />
    <title>Vitest report</title>
    <script>location.replace('./vitest/#/')</script>
  </head>
  <body><a href="./vitest/#/">Vitest report</a></body>
</html>
`
  )
}
