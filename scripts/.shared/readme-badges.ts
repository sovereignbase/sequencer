/** Package identity shared by development and release badges. */
export type PackageIdentity = { name: string; version: string; license: string }

const repository = 'sovereignbase/sequencer'
const github = `https://github.com/${repository}`

/** Fixed text prevents a later registry release or CI run from relabelling a release. */
function badge(
  label: string,
  message: string,
  color: string,
  link: string
): string {
  const query = new URLSearchParams({ label, message, color })
  return `[![${label}](https://img.shields.io/static/v1?${query})](${link})`
}

/** Live registry versions and the selected development branch's verification. */
export function developmentBadges(
  pkg: PackageIdentity,
  branch: string
): string {
  const ref = encodeURIComponent(branch)
  return [
    `[![npm](https://img.shields.io/npm/v/${pkg.name})](https://www.npmjs.com/package/${pkg.name})`,
    `[![JSR](https://jsr.io/badges/${pkg.name})](https://jsr.io/${pkg.name})`,
    `[![CI](${github}/actions/workflows/ci.yaml/badge.svg?branch=${ref})](${github}/actions/workflows/ci.yaml?query=branch%3A${ref})`,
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
      'blue',
      `https://www.npmjs.com/package/${pkg.name}/v/${pkg.version}`
    ),
    badge(
      'JSR',
      `v${pkg.version}`,
      'blue',
      `https://jsr.io/${pkg.name}@${pkg.version}`
    ),
    badge('CI', 'passing', 'brightgreen', source.run),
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
