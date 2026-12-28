/** Current binary Cues through editing, transport, export and hydration. */
import { strict as assert } from 'node:assert'
import { arch, cpus, platform } from 'node:os'
import { encode, decode } from '@msgpack/msgpack'
import { gzipSync } from 'node:zlib'
import type { Mode, Sequence } from '../../../../dist/index.js'
import { Projection, resetRuntime } from '../../../.shared/runtime.ts'
import { watch, assertAccepted } from '../../../.shared/transport.ts'
import { writeReportFiles } from '../../../.shared/report.ts'
import {
  runSource,
  updateReadme,
  reportLink,
  type RunSource,
} from '../../../.shared/readme.ts'
import { render } from './report.ts'

const workloads = ['append', 'prepend', 'random', 'concurrent'] as const
const operations = [
  'sequence',
  'encode',
  'decode',
  'project',
  'load',
  'apply',
  'receive',
] as const
export type Workload = (typeof workloads)[number]
export type Operation = (typeof operations)[number]
export type Report = RunSource & {
  settings: { applicationValidation: false; attachments: false; batchFor: null }
  environment: string
  runs: number
  edits: number
  samples: {
    run: number
    workload: Workload
    mode: Mode
    operation: Operation
    calls: number
    milliseconds: number
  }[]
  space: {
    run: number
    workload: Workload
    mode: Mode
    metadataBytes: number
    documentBytes: number
    documentGzipBytes: number
    averageUpdateBytes: number
  }[]
}
type Peer = Projection<Mode, string>
let observed: unknown
function project(mode: Mode, actorID: number, trustedSequence?: unknown): Peer {
  const projection = new Projection<Mode, string>({
    mode,
    actorID,
    trustedSequence,
    ...(mode === 'tuple' ? { maxLength: 100 } : {}),
  })
  watch(projection)
  return projection
}
/** Fixed edit choices; concurrent authors retain independent views and active memberships. */
function fixture(workload: Workload, edits: number, mode: Mode) {
  const state = project(mode, 9)
  state.apply([
    state.id,
    ...[1, 2, 3, 4, 9].map((actor) => Uint8Array.of(actor)),
  ])
  const base = state.sequence(),
    output = watch(state)
  output.outgoing.length = 0
  state.insert({
    value: mode === 'list' || mode === 'tuple' ? ['initial'] : 'initial',
    at: mode === 'value' ? undefined : 0,
  })
  const roots = output.outgoing.splice(0),
    initial = state.sequence(),
    authors =
      workload === 'concurrent'
        ? [1, 2, 3, 4].map((actor) => project(mode, actor, initial))
        : [state],
    updates: unknown[] = []
  let seed = 0x13579bdf
  const random = () => {
    seed ^= seed << 13
    seed ^= seed >>> 17
    seed ^= seed << 5
    return seed >>> 0
  }
  for (let i = 0; i < edits; ++i) {
    const author = authors[i % authors.length],
      length = author.length,
      at =
        mode === 'value'
          ? undefined
          : mode === 'map' || mode === 'tuple'
            ? workload === 'prepend'
              ? 0
              : workload === 'append'
                ? i % 100
                : random() % 100
            : workload === 'append'
              ? length
              : workload === 'prepend'
                ? 0
                : random() % (length + 1),
      mixed = workload === 'random' || workload === 'concurrent',
      text = String.fromCharCode(97 + (random() % 26)),
      value = mode === 'list' || mode === 'tuple' ? [text] : text
    if (mixed && length && i % 4 === 0)
      author.remove({
        start: at,
        end:
          mode === 'map' || mode === 'value'
            ? undefined
            : Math.min(length, (at as number) + 1),
      })
    else if (mode === 'map' || mode === 'value')
      author.replace({ value: text, start: at })
    else if (mixed && (at as number) < length && i % 4 === 1)
      author.replace({ value, start: at, end: (at as number) + 1 })
    else author.insert({ value, at })
    updates.push(...watch(author).outgoing.splice(0))
  }
  const gossip = [
    state.id,
    ...[...roots, ...updates].flatMap((packet) =>
      (packet as readonly unknown[]).slice(1)
    ),
  ]
  if (workload === 'concurrent') {
    state.apply(gossip)
    for (const author of authors) author.destroy()
  }
  assertAccepted(state)
  return { state, base, gossip, updates, expected: view(state) }
}
/** Pure API and codec timings; setup, acceptance checks and destruction are untimed. */
function measure(
  operation: Operation,
  work: ReturnType<typeof fixture>,
  minimum: number
) {
  const mode = work.state.mode,
    snapshot = work.state.sequence(),
    encoded = encode(snapshot),
    message = encode(work.gossip)
  let calls = 0,
    milliseconds = 0
  do {
    const receiver =
      operation === 'apply' || operation === 'receive'
        ? project(mode, 9, work.base)
        : undefined
    let created: Peer | undefined
    const start = performance.now()
    switch (operation) {
      case 'sequence':
        observed = work.state.sequence()
        break
      case 'encode':
        observed = encode(snapshot)
        break
      case 'decode':
        observed = decode(encoded)
        break
      case 'project':
        observed = created = new Projection<Mode, string>({
          mode,
          actorID: 9,
          trustedSequence: snapshot,
          ...(mode === 'tuple' ? { maxLength: 100 } : {}),
        })
        break
      case 'load':
        observed = created = new Projection<Mode, string>({
          mode,
          actorID: 9,
          trustedSequence: decode(encoded),
          ...(mode === 'tuple' ? { maxLength: 100 } : {}),
        })
        break
      case 'apply':
        receiver!.apply(work.gossip)
        break
      case 'receive':
        receiver!.apply(decode(message))
        break
    }
    milliseconds += performance.now() - start
    ++calls
    if (receiver) {
      assertAccepted(receiver)
      assert.deepEqual(view(receiver), work.expected)
      receiver.destroy()
    }
    if (created) {
      assert.deepEqual(view(created), work.expected)
      created.destroy()
    }
  } while (calls < 10000 && milliseconds < minimum)
  return { calls, milliseconds }
}
function view(projection: Peer): unknown {
  return projection.mode === 'map'
    ? new Map(
        projection.footage({ withAttachments: true }) as [
          string | number,
          string,
        ][]
      )
    : projection.footage()
}

export async function run(
  mode: Mode,
  args = process.argv.slice(2)
): Promise<void> {
  let runs = 3,
    edits = 6000,
    modes: Mode[] = [mode],
    output: string | null = `benchmark/.results/additional/${mode}/cues.json`
  for (let i = 0; i < args.length; ++i) {
    if (args[i] === '--runs') runs = Number(args[++i])
    else if (args[i] === '--edits') edits = Number(args[++i])
    else if (args[i] === '--modes') modes = args[++i].split(',') as Mode[]
    else if (args[i] === '--output') output = args[++i]
    else if (args[i] === '--no-output') output = null
    else throw new TypeError(`Unknown Cues benchmark option: ${args[i]}`)
  }
  if (
    !Number.isInteger(runs) ||
    runs < 1 ||
    !Number.isInteger(edits) ||
    edits < 16 ||
    edits > 100000 ||
    !modes.length ||
    modes.some(
      (mode) => !['map', 'list', 'text', 'tuple', 'value'].includes(mode)
    )
  )
    throw new RangeError(
      'Runs must be positive; edits must be in 16..100000; use supported Projection modes.'
    )
  const report: Report = {
    ...runSource(),
    settings: {
      applicationValidation: false,
      attachments: false,
      batchFor: null,
    },
    environment: `Node ${process.versions.node}, V8 ${process.versions.v8}, ${platform()} ${arch()}, ${cpus()[0]?.model ?? 'unknown CPU'}`,
    runs,
    edits,
    samples: [],
    space: [],
  }
  for (let run = 1; run <= runs; ++run)
    for (const workload of workloads)
      for (const mode of run % 2 ? modes : modes.toReversed()) {
        resetRuntime()
        const work = fixture(workload, edits, mode),
          snapshot = work.state.sequence(),
          document = encode(snapshot)
        report.space.push({
          run,
          workload,
          mode,
          metadataBytes: snapshot[1].byteLength,
          documentBytes: document.byteLength,
          documentGzipBytes: gzipSync(document, { level: 9 }).byteLength,
          averageUpdateBytes: work.updates.length
            ? work.updates.reduce<number>(
                (sum, update) => sum + encode(update).byteLength,
                0
              ) / work.updates.length
            : 0,
        })
        for (const operation of operations) {
          globalThis.gc?.()
          measure(operation, work, 5)
          globalThis.gc?.()
          report.samples.push({
            run,
            workload,
            mode,
            operation,
            ...measure(operation, work, 20),
          })
        }
        work.state.destroy()
        console.log(`Cues benchmark: run ${run}/${runs}, ${workload}, ${mode}`)
      }
  const paths = await writeReportFiles(output, report, render(report))
  if (paths) {
    for (const mode of new Set(report.space.map((sample) => sample.mode))) {
      const selected = {
        ...report,
        samples: report.samples.filter((sample) => sample.mode === mode),
        space: report.space.filter((sample) => sample.mode === mode),
      }
      await updateReadme(
        `${mode}:words`,
        `${render(selected, true)}\n[Full Cues results](${reportLink(paths.markdownPath)}).\n`
      )
    }
    console.log(paths.markdownPath)
  }
}
