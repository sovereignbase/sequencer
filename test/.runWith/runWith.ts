/** Builds frozen copies so sanitizer code can never replace the production module or bundle. */
import { spawnSync } from 'node:child_process'
import { cp, mkdir, mkdtemp, symlink, writeFile } from 'node:fs/promises'
import { delimiter, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { update_reports } from '../../scripts/.shared/test-report.ts'
import { runSource } from '../../scripts/.shared/run-source.ts'
import type { TestBuild } from './configuration.ts'

const root = fileURLToPath(new URL('../../', import.meta.url))

/** Executes the complete suite; type errors do not prevent the independent runtime tests. */
export async function runWith(
  build: TestBuild,
  directory: string
): Promise<number> {
  const env: NodeJS.ProcessEnv = { ...process.env, SEQUENCER_TEST_BUILD: build }
  const pathKey =
    Object.keys(env).find((key) => key.toLowerCase() === 'path') ?? 'PATH'
  env[pathKey] = [join(root, 'node_modules/.bin'), env[pathKey]].join(delimiter)
  if (build === 'sanitizers') env.SEQUENCER_STRESS_TIMEOUT ??= '30000'
  const run = (command: string, args: string[]) => {
    const result = spawnSync(command, args, {
      cwd: directory,
      env,
      stdio: 'inherit',
      windowsHide: true,
    })
    if (result.error) throw result.error
    return result.status ?? 1
  }
  const preset = build === 'production' ? 'wasm-release' : 'wasm-sanitizers'
  console.log(`\n=== ${build}: complete verification ===`)
  for (const [command, ...args] of [
    ['emcmake', 'cmake', '--preset', preset],
    [process.execPath, 'scripts/build-wasm.ts', preset],
    [process.execPath, 'node_modules/tsdown/dist/run.mjs'],
  ]) {
    const status = run(command, args)
    if (status) return status
  }
  if (build === 'production') {
    if (run(process.execPath, ['test/.runWith/probe.ts', 'production']))
      return 1
  } else {
    for (const [kind, diagnostic] of [
      'AddressSanitizer',
      'runtime error:',
      'LeakSanitizer',
    ].entries()) {
      const result = spawnSync(
        process.execPath,
        ['test/.runWith/probe.ts', String(kind)],
        {
          cwd: directory,
          env,
          encoding: 'utf8',
          windowsHide: true,
        }
      )
      const output = (result.stdout ?? '') + (result.stderr ?? '')
      console.log(output)
      if (
        result.error ||
        result.status === 0 ||
        !output.includes(diagnostic) ||
        !/WASM (?:sanitizer|LeakSanitizer) failure/.test(output)
      )
        throw new Error(
          `${build}: ${diagnostic} failure control did not fail as required`
        )
    }
  }
  const types = run(process.execPath, [
    'node_modules/typescript/bin/tsc',
    '--noEmit',
    '--project',
    'test/tsconfig.json',
  ])
  const tests = run(process.execPath, ['scripts/run-tests.ts'])
  return types || tests
}

/** Freezes the same source and tests for both builds, preserving each run's reports. */
export async function verify(builds: TestBuild[]): Promise<void> {
  await mkdir(join(root, 'temp'), { recursive: true })
  const workspace = await mkdtemp(join(root, 'temp/verification-'))
  const first = join(workspace, builds[0])
  await mkdir(first)
  const entries = [
    'src',
    'test',
    'scripts',
    'benchmark',
    'CMakeLists.txt',
    'CMakePresets.json',
    'package.json',
    'package-lock.json',
    'jsr.json',
    'tsconfig.json',
    'tsdown.config.ts',
    'vitest.config.ts',
    'README.md',
    'INTERNALS.md',
    'LICENSE',
  ]
  for (const entry of entries)
    await cp(join(root, entry), join(first, entry), {
      recursive: true,
      filter: (path) =>
        !path.replaceAll('\\', '/').includes('/benchmark/.results'),
    })
  for (const build of builds.slice(1))
    await cp(first, join(workspace, build), { recursive: true })
  for (const build of builds)
    await symlink(
      join(root, 'node_modules'),
      join(workspace, build, 'node_modules'),
      process.platform === 'win32' ? 'junction' : 'dir'
    )
  const results: { build: TestBuild; status: number; error?: string }[] = []
  for (const build of builds) {
    const directory = join(workspace, build)
    let status = 1,
      error: string | undefined
    try {
      status = await runWith(build, directory)
    } catch (failure) {
      error = String(failure)
      console.error(failure)
    }
    results.push({ build, status, ...(error ? { error } : {}) })
    const relative =
      build === 'production' ? 'docs/tests' : 'docs/tests/sanitizers'
    try {
      await cp(join(directory, relative), join(root, relative), {
        recursive: true,
      })
    } catch (failure) {
      if ((failure as NodeJS.ErrnoException).code !== 'ENOENT') throw failure
    }
    if (build === 'production') {
      // Only production artifacts are available to subsequent benchmarks and package builds.
      for (const generated of ['dist', 'src/typescript/wasm/raw'])
        try {
          await cp(join(directory, generated), join(root, generated), {
            recursive: true,
          })
        } catch (failure) {
          if ((failure as NodeJS.ErrnoException).code !== 'ENOENT')
            throw failure
        }
    }
  }
  await mkdir(join(root, 'docs/tests'), { recursive: true })
  await writeFile(
    join(root, 'docs/tests/builds.json'),
    JSON.stringify({ ...runSource(), results }, null, 2) + '\n'
  )
  await update_reports()
  console.log(`Verification source copies: ${workspace}`)
  process.exitCode = results.some((result) => result.status !== 0) ? 1 : 0
}
