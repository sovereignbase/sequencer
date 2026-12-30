/** Pins the published README to the release and its successful CI verification. */
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { readFileSync, writeFileSync } from 'node:fs'
import { releaseBadges, replaceBadges } from './updaters/readme-badges.ts'

const root = new URL('../', import.meta.url)
const pkg = JSON.parse(readFileSync(new URL('package.json', root), 'utf8'))
const jsr = JSON.parse(readFileSync(new URL('jsr.json', root), 'utf8'))
assert.match(pkg.version, /^1\./)
assert.equal(jsr.version, pkg.version)
assert.equal(process.env.CI, 'true', 'Release badges require CI verification')
const verifiedCommit = readFileSync(
  new URL('.verification/docs/tests/verified-commit.txt', root),
  'utf8'
).trim()
const run = process.env.GITHUB_RUN_ID
assert.match(verifiedCommit, /^[a-f0-9]{40}$/)
assert.match(run ?? '', /^\d+$/)
const git = (...args: string[]) =>
  execFileSync('git', args, { cwd: root, encoding: 'utf8' }).trim()
assert.equal(
  git('describe', '--tags', '--exact-match', 'HEAD'),
  `v${pkg.version}`
)
// CI may have committed only reports between verification and release tagging.
const changes = git('diff', '--name-only', verifiedCommit, 'HEAD')
  .split('\n')
  .filter(Boolean)
assert(
  changes.every(
    (path) =>
      path === 'README.md' ||
      path.startsWith('docs/tests/') ||
      path.startsWith('benchmark/.results/')
  ),
  'Release source differs from the verified source'
)
const coverage = JSON.parse(
  readFileSync(
    new URL('.verification/docs/tests/coverage/coverage-summary.json', root),
    'utf8'
  )
).total
const pct = coverage.lines.pct
assert(typeof pct === 'number' && pct >= 0 && pct <= 100)
const readme = readFileSync(new URL('.verification/README.md', root), 'utf8')
writeFileSync(
  new URL('README.md', root),
  replaceBadges(
    readme,
    releaseBadges(pkg, {
      commit: git('rev-parse', 'HEAD'),
      verifiedCommit,
      run: `https://github.com/sovereignbase/sequencer/actions/runs/${run}`,
      coverage: pct,
    })
  )
)
