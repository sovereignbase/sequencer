/** Pins the published README to its release and the same workflow's successful verification. */
import { execFileSync } from 'node:child_process'
import { readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import {
  releaseBadges,
  replaceBadges,
  type PackageIdentity,
} from './updaters/readme-badges.ts'
import { runSource } from './.shared/run-source.ts'

const directory = process.argv[2]
const run = runSource().run
const verifiedCommit = process.env.VERIFICATION_COMMIT
if (
  !directory ||
  !run ||
  process.env.VERIFICATION_RESULT !== 'success' ||
  !verifiedCommit ||
  !/^[a-f0-9]{40}$/.test(verifiedCommit)
)
  throw new Error(
    'Release badges require the successful CI verification artifact and commit'
  )

const read = async (path: string) => JSON.parse(await readFile(path, 'utf8'))
const [
  pkg,
  jsr,
  vitest,
  compatibility,
  coverage,
  sanitizers,
  sanitizerCompatibility,
  builds,
  readme,
] = await Promise.all([
  read('package.json') as Promise<PackageIdentity>,
  read('jsr.json'),
  read(join(directory, 'docs/tests/vitest-results.json')),
  read(join(directory, 'docs/tests/compatibility-results.json')),
  read(join(directory, 'docs/tests/coverage/coverage-summary.json')),
  read(join(directory, 'docs/tests/sanitizers/vitest-results.json')),
  read(join(directory, 'docs/tests/sanitizers/compatibility-results.json')),
  read(join(directory, 'docs/tests/builds.json')),
  readFile(join(directory, 'README.md'), 'utf8'),
])
if (pkg.name !== jsr.name || pkg.version !== jsr.version)
  throw new Error('npm and JSR release identities must match')
if (
  builds.run !== run ||
  !['production', 'sanitizers'].every((build) =>
    builds.results.some(
      (result: { build: string; status: number }) =>
        result.build === build && result.status === 0
    )
  )
)
  throw new Error(
    'Both production and sanitizer verification must pass in this CI run'
  )
if (
  vitest.run !== run ||
  compatibility.run !== run ||
  !vitest.success ||
  vitest.numFailedTests ||
  compatibility.failed ||
  !vitest.numPassedTests ||
  !compatibility.passed ||
  sanitizers.run !== run ||
  sanitizerCompatibility.run !== run ||
  !sanitizers.success ||
  sanitizers.numFailedTests ||
  sanitizerCompatibility.failed ||
  !sanitizers.numPassedTests ||
  !sanitizerCompatibility.passed
)
  throw new Error(
    'Release verification must be successful and belong to this CI run'
  )
const percent = coverage.total.lines.pct
if (
  typeof percent !== 'number' ||
  !Number.isFinite(percent) ||
  percent < 0 ||
  percent > 100
)
  throw new Error('Release line coverage is unavailable')
const commit = execFileSync('git', ['rev-parse', 'HEAD'], {
  encoding: 'utf8',
}).trim()
// CI commits generated reports after verification; published sources must still match.
execFileSync(
  'git',
  [
    'diff',
    '--exit-code',
    verifiedCommit,
    commit,
    '--',
    '.',
    ':!README.md',
    ':!docs/tests/**',
    ':!benchmark/.results/**',
  ],
  { stdio: 'pipe' }
)
await writeFile(
  'README.md',
  replaceBadges(
    readme,
    releaseBadges(pkg, {
      commit,
      verifiedCommit,
      run,
      coverage: percent,
    })
  )
)
