/** Runs one portable public-contract suite across runtimes and browsers. */
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import type { Outcome } from './.shared/suite.ts'

/** Human-readable runtime names corresponding to the compatibility tests. */
export const runtimes = [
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

/** README text for runtime compatibility results. */
export function readme(rows: string[], source?: string): string {
  return [
    '### Works in all runtimes that support WASM and JavaScript 🔀',
    '',
    '| Runtime | Tests passed |',
    '| :--- | ---: |',
    ...rows,
    '',
    ...(source ? [source] : []),
    '<br>',
    '<sub>Each runtime is tested against the same suite covering all public Projection methods.</sub>',
  ].join('\n')
}

async function main(): Promise<void> {
  const [
    { build },
    { run: bun },
    { run: deno },
    { run: edge },
    { esm, cjs },
    { browsers, run: browser },
    { run: workerd },
  ] = await Promise.all([
    import('tsdown'),
    import('./bun/index.ts'),
    import('./deno/index.ts'),
    import('./edge/index.ts'),
    import('./node/index.ts'),
    import('./browsers/index.ts'),
    import('./workered/index.ts'),
  ])
  // Bundle once without Node APIs or polyfills for the sandboxed runtimes.
  const built = await build({
    config: false,
    entry: fileURLToPath(new URL('./.shared/suite.ts', import.meta.url)),
    format: 'iife',
    globalName: 'Compatibility',
    platform: 'neutral',
    deps: { alwaysBundle: [/.*/] },
    target: 'es2024',
    dts: false,
    write: false,
    clean: false,
    logLevel: 'silent',
  })
  const chunk = built.bundles[0].chunks.find(
    (chunk) => chunk.type === 'chunk' && chunk.isEntry
  )
  assert(chunk?.type === 'chunk', 'Missing compatibility bundle')
  const source = chunk.code

  /** Each launcher owns execution; asynchronous harness scheduling does not change the synchronous API. */
  const launchers: Array<[string, () => Outcome[] | Promise<Outcome[]>]> = [
    ['node.esm', esm],
    ['node.cjs', cjs],
    ['bun.esm', () => bun('esm')],
    ['bun.cjs', () => bun('cjs')],
    ['deno.esm', () => deno('esm')],
    ['deno.cjs', () => deno('cjs')],
    ['edge', () => edge(source)],
    ['workerd', () => workerd(source)],
    ...Object.keys(browsers).map(
      (name) =>
        [name, () => browser(name as keyof typeof browsers, source)] as [
          string,
          () => Promise<Outcome[]>,
        ]
    ),
  ]

  for (const [name, run] of launchers) {
    test(
      name,
      {
        timeout:
          process.env.SEQUENCER_TEST_BUILD === 'sanitizers' ? 300_000 : 60_000,
      },
      async (context) => {
        const outcomes = await run()
        assert(outcomes.length > 0, 'Runtime returned no test results')
        for (const { name, error } of outcomes)
          await context.test(name, () =>
            assert.equal(error, null, error ?? name)
          )
      }
    )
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
