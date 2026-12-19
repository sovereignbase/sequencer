/** Shared measurement machinery for stable tuple indices, dictionary keys and scalar values. */
import { strict as assert } from 'node:assert'
import { arch, cpus, platform } from 'node:os'
import { encode } from '@msgpack/msgpack'
import { gzipSync } from 'node:zlib'
import type { Sequence } from '../../dist/index.js'
import {
  Projection,
  PeerProjection,
  resetRuntime,
  measureRuntimeMemory,
} from './runtime.ts'
import { watch, synchronize, assertAccepted } from './transport.ts'
import { writeReportFiles } from './report.ts'
import {
  runSource,
  sourceLine,
  updateReadme,
  reportLink,
  type RunSource,
} from './readme.ts'
import { memoryUnit } from './units.ts'
import { measure } from './support.ts'

type Mode = 'map' | 'tuple' | 'value'
type Peer = Projection<Mode, number>
type Metric = { calls: number; nanoseconds: number }
type Point = {
  run: number
  size: number
  edits: number
  metrics: Record<string, Metric>
  management: Record<string, number>
  memoryBytes: number
  documentBytes: number
  gzipBytes: number
  updateBytes: number
}
type Sample = {
  run: number
  size: number
  operation: string
  calls: number
  milliseconds: number
}
type Report = RunSource & {
  mode: Mode
  environment: string
  runs: number
  lifecycle: Point[]
  throughput: Sample[]
}
type Config = {
  runs: number
  sizes: number[]
  edits: number
  calls: number
  minimum: number
  suite: 'both' | 'lifecycle' | 'throughput'
  output: string | null
}
let retained: unknown

function create(
  mode: Mode,
  size: number,
  actorID = 1,
  trustedSequence?: unknown,
  peer = false
): Peer {
  const Constructor = peer ? PeerProjection : Projection
  return new Constructor<Mode, number>({
    mode,
    actorID,
    trustedSequence,
    ...(mode === 'tuple' ? { maxLength: size } : {}),
  })
}
function input(mode: Mode, value: number): number | number[] {
  return mode === 'tuple' ? [value] : value
}
function slot(mode: Mode, at: number): number | undefined {
  return mode === 'value' ? undefined : at
}
function end(mode: Mode, at: number): number | undefined {
  return mode === 'tuple' ? at + 1 : undefined
}
function populate(projection: Peer, size: number) {
  projection.group((edit) => {
    for (let at = 0; at < size; ++at)
      edit.insert({
        value: input(projection.mode, at),
        at: slot(projection.mode, at),
      })
  })
}
function view(projection: Peer): unknown {
  return projection.mode === 'map'
    ? new Map(
        projection.footage({ withAttachments: true }) as [number, number][]
      )
    : projection.footage()
}
function expected(
  mode: Mode,
  model: Map<number, number>,
  size: number
): unknown {
  return mode === 'map'
    ? model
    : mode === 'value'
      ? model.get(0)
      : Array.from({ length: size }, (_, at) => model.get(at))
}
function add(
  metrics: Record<string, Metric>,
  operation: string,
  nanoseconds: number
) {
  const metric = (metrics[operation] ??= { calls: 0, nanoseconds: 0 })
  ++metric.calls
  metric.nanoseconds += nanoseconds
}
/** One timed mutation per step; peer authoring, delivery and models remain untimed. */
function lifecycle(
  mode: Mode,
  size: number,
  run: number,
  config: Config
): Point[] {
  resetRuntime()
  let state = create(mode, size)
  populate(state, size)
  let peer = create(mode, size, 2, state.sequence(), true)
  watch(state)
  watch(peer)
  state.merge(peer.sequence())
  synchronize(state, peer)
  const model = new Map(Array.from({ length: size }, (_, at) => [at, at])),
    metrics: Record<string, Metric> = {},
    points: Point[] = [],
    checkpoints = new Set([
      0,
      ...[100, 1000, 10000].filter((value) => value <= config.edits),
      config.edits,
    ])
  let updateBytes = 0,
    updates = 0
  function checkpoint(edits: number) {
    assert.deepEqual(view(state), expected(mode, model, size))
    assert.deepEqual(view(peer), expected(mode, model, size))
    const footage = measure(() => state.footage()),
      snapshot = measure(() => state.sequence())
    retained = footage.result
    const bytes = encode(snapshot.result),
      gzipBytes = gzipSync(bytes, { level: 9 }).byteLength
    state.destroy()
    peer.destroy()
    resetRuntime()
    const recreated = measure(() => create(mode, size, 1, snapshot.result))
    state = recreated.result
    peer = create(mode, size, 2, snapshot.result, true)
    watch(state)
    watch(peer)
    const memoryBytes = measureRuntimeMemory().bytes
    assert.deepEqual(view(state), expected(mode, model, size))
    points.push({
      run,
      size,
      edits,
      metrics: structuredClone(metrics),
      management: {
        create: recreated.nanoseconds,
        sequence: snapshot.nanoseconds,
        footage: footage.nanoseconds,
      },
      memoryBytes,
      documentBytes: bytes.byteLength,
      gzipBytes,
      updateBytes: updates ? updateBytes / updates : 0,
    })
  }
  try {
    checkpoint(0)
    for (let step = 0; step < config.edits; ++step) {
      const at =
          mode === 'value'
            ? 0
            : (Math.imul(Math.floor(step / 6) + 1, 2654435761) >>> 0) % size,
        value = step + size + 1,
        valueInput = input(mode, value),
        index = slot(mode, at),
        until = end(mode, at),
        kind = step % 6,
        operation =
          kind === 0
            ? 'remove.random'
            : kind === 1
              ? 'insert.random'
              : kind === 2
                ? 'replace.random'
                : kind === 3
                  ? 'apply.remove'
                  : kind === 4
                    ? 'apply.insert'
                    : 'apply.replace'
      if (kind >= 3) {
        if (kind === 3) peer.remove({ start: index, end: until })
        else if (kind === 4) peer.insert({ value: valueInput, at: index })
        else peer.replace({ value: valueInput, start: index, end: until })
        const packets = watch(peer).outgoing.splice(0)
        assert.equal(packets.length, 1)
        add(
          metrics,
          operation,
          measure(() => state.apply(packets[0])).nanoseconds
        )
        updateBytes += encode(packets[0]).byteLength
        ++updates
      } else {
        add(
          metrics,
          operation,
          measure(() => {
            if (kind === 0) state.remove({ start: index, end: until })
            else if (kind === 1) state.insert({ value: valueInput, at: index })
            else state.replace({ value: valueInput, start: index, end: until })
          }).nanoseconds
        )
        for (const packet of watch(state).outgoing) {
          updateBytes += encode(packet).byteLength
          ++updates
        }
      }
      if (kind === 0 || kind === 3) model.delete(at)
      else model.set(at, value)
      synchronize(state, peer)
      const read = measure(() =>
        state.frame(mode === 'value' ? undefined : { at })
      )
      add(metrics, 'frame.random', read.nanoseconds)
      assert.equal(read.result, model.get(at))
      if (checkpoints.has(step + 1)) checkpoint(step + 1)
    }
    return points
  } finally {
    state.destroy()
    peer.destroy()
  }
}

function fixture(mode: Mode, size: number) {
  const source = create(mode, size, 1, undefined, true)
  try {
    populate(source, size)
    return source.sequence()
  } finally {
    source.destroy()
  }
}
/** Prepares stable inputs and opaque payloads before timing a whole public-call loop. */
function burst(
  mode: Mode,
  size: number,
  operation: string,
  config: Config,
  snapshot: Sequence<number, Mode>
) {
  const state = create(mode, size, 1, snapshot),
    peer = create(mode, size, 2, snapshot, true),
    indices = Array.from({ length: config.calls }, (_, index) =>
      mode === 'value'
        ? 0
        : operation.endsWith('.head')
          ? 0
          : operation.endsWith('.tail')
            ? size - 1
            : operation.endsWith('.middle') || operation.endsWith('.sameIndex')
              ? Math.floor(size / 2)
              : (Math.imul(index + 1, 2654435761) >>> 0) % size
    ),
    values = indices.map((_, index) => input(mode, index + size)),
    params = indices.map((at) => (mode === 'value' ? undefined : { at })),
    updates: unknown[] = [],
    created: Peer[] = []
  watch(state)
  watch(peer)
  let count = config.calls
  if (
    operation.startsWith('create.') ||
    operation === 'sequence' ||
    operation === 'footage' ||
    operation === 'merge.duplicate'
  )
    count = Math.min(count, Math.max(1, Math.floor(32768 / size)))
  if (operation.startsWith('remove.') || operation === 'apply.remove')
    count = size
  if (operation === 'remove.all') count = 1
  if (
    operation === 'apply.remove' ||
    operation === 'apply.replace' ||
    operation === 'apply.duplicate'
  ) {
    if (operation === 'apply.duplicate') count = config.calls
    const authorCount = operation === 'apply.duplicate' ? 1 : count
    for (let i = 0; i < authorCount; ++i) {
      const at = operation === 'apply.remove' ? i : indices[i]
      if (operation === 'apply.remove')
        peer.remove({ start: slot(mode, at), end: end(mode, at) })
      else
        peer.replace({
          value: values[i],
          start: slot(mode, at),
          end: end(mode, at),
        })
      updates.push(...watch(peer).outgoing.splice(0))
    }
    if (operation === 'apply.duplicate') state.apply(updates[0])
  }
  const start = process.hrtime.bigint()
  for (let i = 0; i < count; ++i) {
    const at = indices[i]
    if (operation.startsWith('frame.')) retained = state.frame(params[i])
    else if (operation.startsWith('replace.'))
      state.replace({
        value: values[i],
        start: slot(mode, at),
        end: end(mode, at),
      })
    else if (operation.startsWith('insert.'))
      state.insert({ value: values[i], at: slot(mode, at) })
    else if (operation === 'remove.all') state.remove()
    else if (operation.startsWith('remove.'))
      state.remove({ start: slot(mode, i), end: end(mode, i) })
    else if (operation === 'apply.remove' || operation === 'apply.replace')
      state.apply(updates[i])
    else if (operation === 'apply.duplicate') state.apply(updates[0])
    else if (operation === 'merge.duplicate') state.merge(snapshot)
    else if (operation === 'sequence') retained = state.sequence()
    else if (operation === 'footage') retained = state.footage()
    else if (operation === 'attachments') retained = state.attachments()
    else if (operation === 'length') retained = state.length
    else if (operation === 'group')
      state.group((edit) =>
        edit.replace({
          value: values[i],
          start: slot(mode, at),
          end: end(mode, at),
        })
      )
    else if (operation === 'create.empty') created.push(create(mode, size))
    else if (operation === 'create.sequence')
      created.push(create(mode, size, 1, snapshot))
  }
  const milliseconds = Number(process.hrtime.bigint() - start) / 1e6
  assertAccepted(state)
  if (operation.startsWith('apply.')) assert.deepEqual(view(state), view(peer))
  if (operation.startsWith('remove.'))
    assert.deepEqual(view(state), expected(mode, new Map(), size))
  for (const projection of created) projection.destroy()
  state.destroy()
  peer.destroy()
  return { calls: count, milliseconds }
}
function throughput(
  mode: Mode,
  size: number,
  run: number,
  config: Config
): Sample[] {
  const positions = ['head', 'middle', 'random', 'sameIndex', 'tail'],
    operations = [
      'create.empty',
      'create.sequence',
      'group',
      'apply.remove',
      'apply.replace',
      'apply.duplicate',
      'merge.duplicate',
      'sequence',
      'footage',
      'length',
      ...positions.map((position) => `frame.${position}`),
      ...positions.map((position) => `replace.${position}`),
      'insert.random',
      'remove.index',
      ...(mode === 'value' ? [] : ['remove.all']),
      ...(mode === 'map' ? ['attachments'] : []),
    ],
    samples: Sample[] = []
  for (const operation of operations) {
    resetRuntime()
    const snapshot = fixture(mode, size)
    burst(
      mode,
      size,
      operation,
      { ...config, calls: Math.min(config.calls, 64) },
      snapshot
    )
    let calls = 0,
      milliseconds = 0
    do {
      const sample = burst(mode, size, operation, config, snapshot)
      calls += sample.calls
      milliseconds += sample.milliseconds
    } while (milliseconds < config.minimum)
    samples.push({ run, size, operation, calls, milliseconds })
  }
  return samples
}

/** Reports each mode separately; memory units follow the largest result in that table. */
function render(report: Report, summary = false): string {
  const median = (values: number[]) => {
      const a = values.toSorted((x, y) => x - y)
      return (a[(a.length - 1) >>> 1] + a[a.length >>> 1]) / 2
    },
    unit = memoryUnit(report.lifecycle.map((point) => point.memoryBytes)),
    lines = [sourceLine(report), '', `${report.runs} runs; median results.`, '']
  if (report.lifecycle.length) {
    lines.push(
      '#### Lifecycle checkpoints',
      '',
      `| Indices / keys | Edits | Create ops/s | Sequence ops/s | Footage ops/s | Estimated ${unit.label} | Snapshot KiB | gzip KiB | Mean update KiB |`,
      '| ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |'
    )
    for (const key of new Set(
      report.lifecycle.map((point) => `${point.size}/${point.edits}`)
    )) {
      const rows = report.lifecycle.filter(
        (point) => `${point.size}/${point.edits}` === key
      )
      lines.push(
        `| ${key.replace('/', ' | ')} | ${['create', 'sequence', 'footage'].map((operation) => Math.round(1e9 / median(rows.map((point) => point.management[operation]))).toLocaleString('en-US')).join(' | ')} | ${unit.format(median(rows.map((point) => point.memoryBytes)))} | ${(['documentBytes', 'gzipBytes', 'updateBytes'] as const).map((field) => (median(rows.map((point) => point[field])) / 1024).toFixed(2)).join(' | ')} |`
      )
    }
    if (!summary)
      lines.push(
        '',
        '#### Average throughput from 0 to checkpoint',
        '',
        '| Indices / keys | Edits | Operation | ops/s |',
        '| ---: | ---: | --- | ---: |'
      )
    if (!summary)
      for (const key of new Set(
        report.lifecycle
          .filter((point) => point.edits)
          .map((point) => `${point.size}/${point.edits}`)
      )) {
        const rows = report.lifecycle.filter(
          (point) => `${point.size}/${point.edits}` === key
        )
        for (const operation of Object.keys(rows[0].metrics))
          lines.push(
            `| ${key.replace('/', ' | ')} | ${operation} | ${Math.round(median(rows.map((point) => (point.metrics[operation].calls * 1e9) / point.metrics[operation].nanoseconds))).toLocaleString('en-US')} |`
          )
      }
  }
  if (report.throughput.length) {
    lines.push(
      '',
      '#### Independent throughput',
      '',
      '| Indices / keys | Operation | ops/s |',
      '| ---: | --- | ---: |'
    )
    for (const key of new Set(
      report.throughput
        .filter(
          (sample) =>
            !summary ||
            [
              'create.sequence',
              'sequence',
              'footage',
              'frame.random',
              'replace.random',
              'apply.replace',
            ].includes(sample.operation)
        )
        .map((sample) => `${sample.size}/${sample.operation}`)
    ))
      lines.push(
        `| ${key.replace('/', ' | ')} | ${Math.round(median(report.throughput.filter((sample) => `${sample.size}/${sample.operation}` === key).map((sample) => (sample.calls * 1000) / sample.milliseconds))).toLocaleString('en-US')} |`
      )
  }
  lines.push(
    '',
    `Measured on ${report.environment}. Lifecycle checkpoints compact, destroy and recreate both peers. Memory estimates cover one instance's native allocation and JS containers; application payload contents and the separate peer runtime are excluded. Peer authoring, synchronization, encoding and explicit JS process garbage collection are outside API timings.`
  )
  return lines.join('\n') + '\n'
}

export async function runStableMode(
  mode: Mode,
  sizes: number[],
  suite: Config['suite'] = 'both'
) {
  const config: Config = {
      runs: 3,
      sizes,
      edits: 10000,
      calls: 4096,
      minimum: 10,
      suite,
      output: `benchmark/.results/${mode}${suite === 'both' ? '' : '-' + suite}.json`,
    },
    args = process.argv.slice(2)
  for (let at = 0; at < args.length; ++at) {
    if (args[at] === '--runs') config.runs = Number(args[++at])
    else if (args[at] === '--sizes')
      config.sizes = args[++at].split(',').map(Number)
    else if (args[at] === '--edits') config.edits = Number(args[++at])
    else if (args[at] === '--calls') config.calls = Number(args[++at])
    else if (args[at] === '--min-ms') config.minimum = Number(args[++at])
    else if (args[at] === '--suite')
      config.suite = args[++at] as Config['suite']
    else if (args[at] === '--output') config.output = args[++at]
    else if (args[at] === '--no-output') config.output = null
    else throw new TypeError(`Unknown ${mode} benchmark option: ${args[at]}`)
  }
  if (
    ![
      config.runs,
      config.edits,
      config.calls,
      config.minimum,
      ...config.sizes,
    ].every((value) => Number.isSafeInteger(value) && value > 0) ||
    !config.sizes.length ||
    config.sizes.some((size) =>
      mode === 'value'
        ? size !== 1
        : mode === 'tuple'
          ? size > 100
          : size > 25000
    ) ||
    !['both', 'lifecycle', 'throughput'].includes(config.suite)
  )
    throw new RangeError('Invalid mode benchmark configuration')
  const report: Report = {
    ...runSource(),
    mode,
    environment: `Node ${process.versions.node}, V8 ${process.versions.v8}, ${platform()} ${arch()}, ${cpus()[0]?.model ?? 'unknown CPU'}`,
    runs: config.runs,
    lifecycle: [],
    throughput: [],
  }
  for (let run = 1; run <= config.runs; ++run)
    for (const size of config.sizes) {
      if (config.suite !== 'throughput')
        report.lifecycle.push(...lifecycle(mode, size, run, config))
      if (config.suite !== 'lifecycle')
        report.throughput.push(...throughput(mode, size, run, config))
      console.log(`${mode}: run ${run}/${config.runs}, ${size} indices / keys`)
    }
  const paths = await writeReportFiles(config.output, report, render(report))
  if (paths) {
    await updateReadme(
      mode === 'tuple' ? 'tuple:lifecycle' : `${mode}:benchmarks`,
      `${render(report, true)}\n[Full ${mode} results](${reportLink(paths.markdownPath)}).\n`
    )
    console.log(paths.markdownPath)
  }
}
