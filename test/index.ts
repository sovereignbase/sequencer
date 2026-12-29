/** Runs verification and publishes the README test summary. */
import { spawnSync } from 'node:child_process'
import {
  existsSync,
  mkdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { runSource } from '../scripts/.shared/run-source.ts'
import { testBuild, type TestBuild } from './.runWith/configuration.ts'

export const builds: TestBuild[] = ['production', 'sanitizers']

/** Coverage metrics in the order used by the README. */
export const metrics = ['statements', 'branches', 'functions', 'lines'] as const
export type Coverage = Record<(typeof metrics)[number], { pct: number }>

/** README coverage statement. */
export function coverageReadme(
  coverage: Coverage | undefined,
  thresholds: Partial<Record<(typeof metrics)[number], number>> | undefined
): string {
  const configured = metrics.map((metric) => thresholds?.[metric] ?? 0)
  const uniform = configured.every((value) => value === configured[0])
  const threshold_label = uniform
    ? `The configured ${configured[0]}% coverage threshold`
    : 'The configured coverage thresholds'
  const met =
    coverage &&
    metrics.every((metric, index) => coverage[metric].pct >= configured[index])
  return coverage
    ? `${threshold_label} ${met ? (uniform ? 'is met' : 'are met') : uniform ? 'remains unmet' : 'remain unmet'} (${metrics.map((metric) => `${coverage[metric].pct}% ${metric}`).join(', ')}).`
    : 'Coverage was not collected in the latest Vitest run.'
}

/** README text for Vitest results and coverage. */
export function readme(
  passed: number,
  suffix: string,
  coverage: string,
  source?: string
): string {
  return [
    '### Behaviour guaranteed by excessive tests',
    '',
    `The latest verification passed ${passed} Vitest tests${suffix}.`,
    coverage,
    'See the [test suites](test/README.md) and',
    '[automated test report](https://sovereignbase.dev/sequencer/tests/).',
    '',
    ...(source ? [source] : []),
  ].join('\n')
}

async function runTests(suite: string, arguments_: string[]): Promise<void> {
  const { paths, update_reports } =
    await import('../scripts/.shared/test-report.ts')
  /** Repository directory used by both runners and their report destinations. */
  const root = fileURLToPath(new URL('../', import.meta.url))
  if (!['all', 'vitest', 'compatibility'].includes(suite))
    throw new Error(`Unknown test suite: ${suite}`)

  mkdirSync(dirname(paths.vitest), { recursive: true })
  // Remove only reports being regenerated so disabled coverage cannot reuse old totals.
  if (suite !== 'compatibility') {
    rmSync(paths.vitest, { force: true })
    rmSync(paths.vitestHtml, { force: true })
    rmSync(paths.coverage, { force: true })
  }
  if (suite !== 'vitest') rmSync(paths.compatibility, { force: true })

  let status = 0
  /**
   * Executes a runner with visible output and retains any failure for the final exit status.
   * @param args Arguments passed directly to the current Node executable.
   */
  function run(args: readonly string[]): void {
    const result = spawnSync(process.execPath, args, {
      cwd: root,
      stdio: 'inherit',
      windowsHide: true,
    })
    if (result.error) console.error(result.error)
    if (result.status !== 0) status ||= result.status ?? 1
  }

  /** Attaches origin only to results produced by this invocation. */
  function recordSource(path: string): void {
    if (!existsSync(path)) return
    const report = JSON.parse(readFileSync(path, 'utf8'))
    writeFileSync(
      path,
      JSON.stringify({ ...report, ...runSource(), build: testBuild }, null, 2) +
        '\n'
    )
  }

  try {
    if (suite !== 'compatibility')
      run(['node_modules/vitest/vitest.mjs', 'run', ...arguments_])
    // Coverage failures must not prevent the independent compatibility verification.
    if (suite !== 'vitest')
      run([
        '--test',
        '--test-reporter=spec',
        '--test-reporter-destination=stdout',
        '--test-reporter=./scripts/compatibility-report.ts',
        `--test-reporter-destination=${paths.compatibility}`,
        ...(suite === 'compatibility' ? arguments_ : []),
        'test/compatibility/index.ts',
      ])
  } finally {
    if (suite !== 'compatibility') recordSource(paths.vitest)
    if (suite !== 'vitest') recordSource(paths.compatibility)
    await update_reports()
  }
  process.exitCode = status
}

async function main(): Promise<void> {
  const [suite, ...arguments_] = process.argv.slice(2)
  if (suite) await runTests(suite, arguments_)
  else {
    const { verify } = await import('./.runWith/runWith.ts')
    await verify(builds)
  }
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(resolve(process.argv[1])).href
) {
  main().catch((error) => {
    console.error(error)
    process.exitCode = 1
  })
}
