import { execFileSync } from 'node:child_process'
import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

/** Package identity shared by development and release badges. */
export type PackageIdentity = { name: string; version: string; license: string }

const name = 'sequencer'
const repository = `sovereignbase/${name}`
const website = `https://sovereignbase.dev/${name}`
const github = `https://github.com/${repository}`
const testsBadge = `[![Vitest](https://img.shields.io/badge/Vitest-Test%20report-6E9F18?logo=vitest)](${website}/tests/)`

/** Fixed text prevents a later registry release or CI run from relabelling a release. */
function badge(
  label: string,
  message: string,
  color: string,
  link: string,
  logo?: string
): string {
  const query = new URLSearchParams({ label, message, color })
  if (logo) {
    query.set('logo', logo)
    query.set('logoColor', 'white')
  }
  return `[![${label}](https://img.shields.io/static/v1?${query})](${link})`
}

/** Live registry versions and the selected development branch's verification. */
export function developmentBadges(
  pkg: PackageIdentity,
  branch: string
): string {
  const ref = encodeURIComponent(branch)
  return [
    `[![npm](https://img.shields.io/npm/v/${pkg.name}?logo=npm&logoColor=white&color=CB3837)](https://www.npmjs.com/package/${pkg.name})`,
    `[![JSR](https://jsr.io/badges/${pkg.name})](https://jsr.io/${pkg.name})`,
    badge('GitHub', branch, '181717', `${github}/tree/${ref}`, 'github'),
    `[![CI status](${github}/actions/workflows/ci.yaml/badge.svg?branch=${ref})](${github}/actions/workflows/ci.yaml?query=branch%3A${ref})`,
    testsBadge,
    `[![Coverage](https://codecov.io/gh/${repository}/branch/${ref}/graph/badge.svg)](https://app.codecov.io/gh/${repository}/tree/${ref})`,
    badge('License', pkg.license, 'blue', `${github}/blob/${ref}/LICENSE`),
  ].join('\n')
}

/** Release versions and observations from the successful verification that produced them. */
export function releaseBadges(
  pkg: PackageIdentity,
  source: {
    commit: string
    verifiedCommit: string
    run: string
    coverage: number
  }
): string {
  return [
    badge(
      'npm',
      `v${pkg.version}`,
      'CB3837',
      `https://www.npmjs.com/package/${pkg.name}/v/${pkg.version}`,
      'npm'
    ),
    badge(
      'JSR',
      `v${pkg.version}`,
      'blue',
      `https://jsr.io/${pkg.name}@${pkg.version}`
    ),
    badge(
      'GitHub',
      `v${pkg.version}`,
      '181717',
      `${github}/tree/${source.commit}`,
      'github'
    ),
    badge('CI', 'passing', 'brightgreen', source.run),
    testsBadge,
    badge(
      'Coverage',
      `${source.coverage}%`,
      'brightgreen',
      `https://app.codecov.io/gh/${repository}/commit/${source.verifiedCommit}`
    ),
    badge(
      'License',
      pkg.license,
      'blue',
      `${github}/blob/${source.commit}/LICENSE`
    ),
  ].join('\n')
}

/** Replaces only the badge block, preserving the rest of the README verbatim. */
export function replaceBadges(readme: string, badges: string): string {
  const begin = '<!-- BEGIN GENERATED:badges -->'
  const end = '<!-- END GENERATED:badges -->'
  const start = readme.indexOf(begin),
    stop = readme.indexOf(end)
  if (
    start < 0 ||
    stop < start ||
    readme.indexOf(begin, start + begin.length) >= 0 ||
    readme.indexOf(end, stop + end.length) >= 0
  )
    throw new Error('Missing or duplicate README badge block')
  const newline = readme.includes('\r\n') ? '\r\n' : '\n'
  return (
    readme.slice(0, start + begin.length) +
    newline +
    newline +
    badges.replaceAll('\n', newline) +
    newline +
    newline +
    readme.slice(stop)
  )
}

/** Updates development badges without changing other README sections. */
function main(): void {
  const root = new URL('../../', import.meta.url)
  const path = new URL('README.md', root)
  const pkg: PackageIdentity = JSON.parse(
    readFileSync(new URL('package.json', root), 'utf8')
  )
  const branch =
    process.env.GITHUB_HEAD_REF ||
    process.env.GITHUB_REF_NAME ||
    execFileSync('git', ['branch', '--show-current'], {
      cwd: fileURLToPath(root),
      encoding: 'utf8',
    }).trim() ||
    'master'
  const original = readFileSync(path, 'utf8')
  const updated = replaceBadges(original, developmentBadges(pkg, branch))
  if (updated !== original) writeFileSync(path, updated)
  console.log('README badges updated.')
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(resolve(process.argv[1])).href
)
  main()
