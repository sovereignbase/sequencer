import { spawnSync } from 'node:child_process'
import { resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import type { Config } from './.shared/types.ts'

const modes = ['list', 'map', 'text', 'tuple', 'value'] as const
const defaults = {
  maximumEntries: 100_000,
  runs: 5,
  warmupCycles: 64,
  seed: 'sequencer-causal-lifecycle-v3',
  acknowledgements: 'both',
}

type Options = Omit<Config, 'mode' | 'output' | 'acknowledgements'> & {
  modes: Config['mode'][]
  acknowledgements: Config['acknowledgements'][]
  output: string | null | undefined
}

/** All modes use the same compacted-history checkpoints and measurement bounds. */
export function parseConfig(args: string[]): Options {
  let maximum = defaults.maximumEntries
  let runs = defaults.runs
  let warmupCycles = defaults.warmupCycles
  let seed = defaults.seed
  let selected: string = 'all'
  let acknowledgements = defaults.acknowledgements
  let output: string | null | undefined
  for (let i = 0; i < args.length; ++i) {
    const argument = args[i]
    if (argument === '--no-output') {
      output = null
      continue
    }
    const value = args[++i]
    if (value === undefined) throw new TypeError(`${argument} requires a value`)
    if (argument === '--mode') selected = value
    else if (argument === '--acks') acknowledgements = value
    else if (argument === '--max-entries') maximum = Number(value)
    else if (argument === '--runs') runs = Number(value)
    else if (argument === '--warmup-cycles') warmupCycles = Number(value)
    else if (argument === '--seed') seed = value
    else if (argument === '--output') output = value
    else throw new TypeError(`Unknown lifecycle option: ${argument}`)
  }
  if (selected !== 'all' && !modes.includes(selected as (typeof modes)[number]))
    throw new TypeError('--mode must be all, list, map, text, tuple or value')
  if (!['all', 'none', 'both'].includes(acknowledgements))
    throw new TypeError('--acks must be all, none or both')
  if (!Number.isSafeInteger(maximum) || maximum < 10)
    throw new RangeError('--max-entries must be a power of ten, at least 10')
  const checkpoints: number[] = []
  for (let entries = 1; entries <= maximum; entries *= 10)
    checkpoints.push(entries)
  if (checkpoints.at(-1) !== maximum)
    throw new RangeError('--max-entries must be a power of ten')
  if (!Number.isSafeInteger(runs) || runs < 1)
    throw new RangeError('--runs must be a positive integer')
  if (!Number.isSafeInteger(warmupCycles) || warmupCycles < 0)
    throw new RangeError('--warmup-cycles must be a non-negative integer')
  if (!seed || output === '')
    throw new TypeError('Seed and output must not be empty')
  return {
    modes: selected === 'all' ? [...modes] : [selected as Config['mode']],
    acknowledgements:
      acknowledgements === 'both'
        ? ['all', 'none']
        : [acknowledgements as Config['acknowledgements']],
    runs,
    checkpoints,
    warmupCycles,
    seed,
    output,
  }
}

/** Modes run serially in separate processes so retained memory cannot cross modes. */
async function main(): Promise<void> {
  if (process.argv.includes('--help')) {
    console.log(
      [
        'Usage: npm run bench:lifecycle -- [options]',
        '--mode <name>         all, list, map, text, tuple or value (default: all)',
        '--acks <delivery>     all, none or both (default: both)',
        '--max-entries <10^n>  Largest compacted causal-entry checkpoint (default: 100000)',
        '--runs <n>            Independent runs (default: 5)',
        '--warmup-cycles <n>   Untimed complete workload cycles (default: 64)',
        '--seed <text>         Reproducible workload seed',
        '--output <path>       JSON and Markdown; all-mode runs append the mode name',
        '--no-output           Leave reports and README untouched',
      ].join('\n')
    )
    return
  }
  const options = parseConfig(process.argv.slice(2))
  if (options.modes.length * options.acknowledgements.length > 1) {
    for (const acknowledgements of options.acknowledgements)
      for (const mode of options.modes) {
        const args = [
          '--mode',
          mode,
          '--acks',
          acknowledgements,
          '--max-entries',
          String(options.checkpoints.at(-1)),
          '--runs',
          String(options.runs),
          '--warmup-cycles',
          String(options.warmupCycles),
          '--seed',
          options.seed,
        ]
        if (options.output === null) args.push('--no-output')
        else if (options.output !== undefined)
          args.push(
            '--output',
            options.output.replace(
              /(\.json)?$/i,
              `${options.acknowledgements.length > 1 ? `.${acknowledgements}-acks` : ''}${options.modes.length > 1 ? `.${mode}` : ''}.json`
            )
          )
        const result = spawnSync(
          process.execPath,
          [...process.execArgv, fileURLToPath(import.meta.url), ...args],
          { stdio: 'inherit', windowsHide: true }
        )
        if (result.error) throw result.error
        if (result.status !== 0)
          throw new Error(
            `${mode} lifecycle failed (${result.status ?? result.signal})`
          )
      }
    if (
      options.output === undefined &&
      options.modes.length === modes.length &&
      options.acknowledgements.length === 2
    )
      await import('../summary/index.ts')
    return
  }
  const mode = options.modes[0]
  console.log(
    `${mode} lifecycle: ${options.acknowledgements[0] === 'all' ? 'All ACKs delivered' : 'No ACKs delivered'}`
  )
  const { benchmark } = await import(`./${mode}/index.ts`)
  const { runLifecycle } = await import('./.shared/run.ts')
  await runLifecycle(benchmark, {
    mode,
    acknowledgements: options.acknowledgements[0],
    runs: options.runs,
    checkpoints: options.checkpoints,
    warmupCycles: options.warmupCycles,
    seed: options.seed,
    output:
      options.output === undefined
        ? `benchmark/.results/${mode}-lifecycle${options.acknowledgements[0] === 'none' ? '-no-acks' : ''}.json`
        : options.output,
  })
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(resolve(process.argv[1])).href
)
  await main()
