import { writeModeThroughput } from '../../.shared/throughput-report.ts'
import {
  observeSnapshot,
  GossipAccumulator,
  writeLifecycleReport,
  lifecycleSettings,
  type LifecycleReport,
  type SnapshotObservation,
  type GossipObservation,
} from '../../.shared/lifecycle-report.ts'
import { sequenceCounts } from '../../.shared/sequence.ts'
import type { RuntimeMemoryResult } from '../../.shared/types.ts'
/** Shared measurement machinery for stable tuple indices, dictionary keys and scalar values. */
import { strict as assert } from 'node:assert'
import { arch, cpus, platform } from 'node:os'
import type { Sequence } from '../../../dist/index.js'
import {
  Projection,
  PeerProjection,
  resetRuntime,
  measureSnapshotMemory,
} from '../../.shared/runtime.ts'
import { watch, synchronize, assertAccepted } from '../../.shared/transport.ts'
import { runSource, type RunSource } from '../../.shared/readme.ts'
import { measure } from '../../.shared/support.ts'

type Mode = 'map' | 'tuple' | 'value'
type Peer = Projection<Mode, number>
type Metric = { calls: number; nanoseconds: number }
type Point = {
  run: number
  size: number
  edits: number
  scale: number
  metrics: Record<string, Metric>
  management: Record<string, number>
  phase: 'up' | 'down' | 'history'
  visibleFrames: number
  retainedInsertions: number
  editsSinceRestart: number
  memory: RuntimeMemoryResult
  sequence: SnapshotObservation
  gossip: GossipObservation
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

function project(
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
  let state = project(mode, size)
  populate(state, size)
  let peer = project(mode, size, 2, state.sequence(), true)
  watch(state)
  watch(peer)
  state.merge(peer.sequence())
  synchronize(state, peer)
  const model = new Map(Array.from({ length: size }, (_, at) => [at, at])),
    metrics: Record<string, Metric> = {},
    points: Point[] = [],
    gossip = new GossipAccumulator(),
    checkpoints = new Set([
      0,
      ...[1000, 5000, 10000, 15000, 20000, 25000].filter(
        (value) => value <= config.edits
      ),
      config.edits,
    ])
  let previousEdits = 0
  function checkpoint(edits: number) {
    assert.deepEqual(view(state), expected(mode, model, size))
    assert.deepEqual(view(peer), expected(mode, model, size))
    const footage = measure(() => state.footage()),
      snapshot = measure(() => state.sequence())
    retained = footage.result
    const representation = observeSnapshot(snapshot.result, (decoded) =>
      project(mode, size, 1, decoded)
    )
    state.destroy()
    peer.destroy()
    const recreated = measure(() => project(mode, size, 1, snapshot.result))
    state = recreated.result
    peer = project(mode, size, 2, snapshot.result, true)
    watch(state)
    watch(peer)
    assert.deepEqual(view(state), expected(mode, model, size))
    points.push({
      run,
      size,
      edits,
      scale: edits,
      phase: 'history',
      visibleFrames: state.length,
      retainedInsertions: sequenceCounts(snapshot.result[1])
        .retainedInsertionCount,
      editsSinceRestart: edits - previousEdits,
      memory: measureSnapshotMemory(mode, snapshot.result, size),
      sequence: representation,
      gossip: gossip.snapshot(),
      metrics: structuredClone(metrics),
      management: {
        project: recreated.nanoseconds,
        sequence: snapshot.nanoseconds,
        footage: footage.nanoseconds,
      },
    })
    previousEdits = edits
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
        for (const packet of packets) gossip.observe(packet)
        assert.equal(packets.length, 1)
        add(
          metrics,
          operation,
          measure(() => state.apply(packets[0])).nanoseconds
        )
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
      }
      if (kind === 0 || kind === 3) model.delete(at)
      else model.set(at, value)
      synchronize(state, peer, gossip.observe)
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

/** Map cardinality grows and shrinks; its history is acknowledged by both Actors. */
function mapLifecycle(run: number, config: Config): Point[] {
  resetRuntime()
  const maximum = Math.max(...config.sizes),
    scales = new Set([
      0,
      ...[1000, 5000, 10000, 15000, 20000, 25000].filter((n) => n <= maximum),
      maximum,
    ]),
    points: Point[] = [],
    keys: number[] = [],
    model = new Map<number, number>()
  let state = project('map', maximum),
    peer = project('map', maximum, 2, state.sequence(), true),
    metrics: Record<string, Metric> = {},
    gossip = new GossipAccumulator(),
    edits = 0,
    previousEdits = 0
  watch(state)
  watch(peer)
  state.merge(peer.sequence())
  synchronize(state, peer)
  const sync = () => synchronize(state, peer, gossip.observe)
  function checkpoint(phase: 'up' | 'down') {
    assert.deepEqual(view(state), model)
    assert.deepEqual(view(peer), model)
    const footage = measure(() => state.footage()),
      snapshot = measure(() => state.sequence())
    retained = footage.result
    const representation = observeSnapshot(snapshot.result, (decoded) =>
      project('map', maximum, 1, decoded)
    )
    state.destroy()
    peer.destroy()
    const recreated = measure(() => project('map', maximum, 1, snapshot.result))
    state = recreated.result
    peer = project('map', maximum, 2, snapshot.result, true)
    watch(state)
    watch(peer)
    points.push({
      run,
      size: maximum,
      edits,
      scale: keys.length,
      phase,
      visibleFrames: state.length,
      retainedInsertions: sequenceCounts(snapshot.result[1])
        .retainedInsertionCount,
      editsSinceRestart: edits - previousEdits,
      metrics: structuredClone(metrics),
      management: {
        project: recreated.nanoseconds,
        sequence: snapshot.nanoseconds,
        footage: footage.nanoseconds,
      },
      memory: measureSnapshotMemory('map', snapshot.result),
      sequence: representation,
      gossip: gossip.snapshot(),
    })
    previousEdits = edits
    assert.deepEqual(view(state), model)
  }
  function editExisting(step: number) {
    if (!keys.length) return
    const key = keys[(Math.imul(step + 1, 2654435761) >>> 0) % keys.length],
      value = maximum + step
    add(
      metrics,
      'replace.random',
      measure(() => state.replace({ value, start: key })).nanoseconds
    )
    edits++
    model.set(key, value)
    sync()
    peer.replace({ value: value + 1, start: key })
    const packets = watch(peer).outgoing.splice(0)
    assert.equal(packets.length, 1)
    gossip.observe(packets[0])
    add(
      metrics,
      'apply.replace',
      measure(() => state.apply(packets[0])).nanoseconds
    )
    edits++
    model.set(key, value + 1)
    sync()
    for (const remote of [false, true]) {
      for (const kind of ['remove', 'insert'] as const) {
        const author = remote ? peer : state
        const edit = () => {
          if (kind === 'remove') author.remove({ start: key })
          else author.insert({ value: value + 1, at: key })
        }
        if (remote) {
          edit()
          const packets = watch(peer).outgoing.splice(0)
          assert.equal(packets.length, 1)
          gossip.observe(packets[0])
          add(
            metrics,
            `apply.${kind}`,
            measure(() => state.apply(packets[0])).nanoseconds
          )
        } else add(metrics, `${kind}.random`, measure(edit).nanoseconds)
        edits++
        if (kind === 'remove') model.delete(key)
        else model.set(key, value + 1)
        sync()
      }
    }
    const read = measure(() => state.frame({ at: key }))
    add(metrics, 'frame.random', read.nanoseconds)
    assert.equal(read.result, model.get(key))
  }
  try {
    checkpoint('up')
    for (let at = 0; at < maximum; at++) {
      if (at % 2 === 0)
        add(
          metrics,
          'insert',
          measure(() => state.insert({ value: at, at })).nanoseconds
        )
      else {
        peer.insert({ value: at, at })
        const packets = watch(peer).outgoing.splice(0)
        assert.equal(packets.length, 1)
        gossip.observe(packets[0])
        add(
          metrics,
          'apply.insert',
          measure(() => state.apply(packets[0])).nanoseconds
        )
      }
      edits++
      keys.push(at)
      model.set(at, at)
      sync()
      editExisting(at)
      if (scales.has(keys.length)) checkpoint('up')
    }
    metrics = {}
    gossip = new GossipAccumulator()
    for (let step = 0; keys.length; step++) {
      const at = (Math.imul(step + 1, 2654435761) >>> 0) % keys.length,
        key = keys[at]
      if (step % 2 === 0)
        add(
          metrics,
          'remove',
          measure(() => state.remove({ start: key })).nanoseconds
        )
      else {
        peer.remove({ start: key })
        const packets = watch(peer).outgoing.splice(0)
        assert.equal(packets.length, 1)
        gossip.observe(packets[0])
        add(
          metrics,
          'apply.remove',
          measure(() => state.apply(packets[0])).nanoseconds
        )
      }
      edits++
      model.delete(key)
      keys[at] = keys[keys.length - 1]
      keys.pop()
      sync()
      editExisting(maximum + step)
      if (scales.has(keys.length)) checkpoint('down')
    }
    return points
  } finally {
    state.destroy()
    peer.destroy()
  }
}

function fixture(mode: Mode, size: number) {
  const source = project(mode, size, 1, undefined, true)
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
  const state = project(mode, size, 1, snapshot),
    peer = project(mode, size, 2, snapshot, true)
  let count = config.calls
  if (
    operation.startsWith('project.') ||
    operation === 'sequence' ||
    operation === 'footage' ||
    operation === 'merge.duplicate'
  )
    count = Math.min(count, Math.max(1, Math.floor(32768 / size)))
  if (operation.startsWith('remove.') || operation === 'apply.remove')
    count = size
  if (operation === 'remove.all') count = 1
  const indices = Array.from({ length: count }, (_, index) =>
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
    values =
      operation.startsWith('insert.') ||
      operation.startsWith('replace.') ||
      operation === 'group' ||
      operation === 'apply.insert' ||
      operation === 'apply.replace' ||
      operation === 'apply.duplicate'
        ? indices.map((_, index) => input(mode, index + size))
        : [],
    params = operation.startsWith('frame.')
      ? indices.map((at) => (mode === 'value' ? undefined : { at }))
      : [],
    updates: unknown[] = [],
    created: Peer[] = []
  watch(state)
  watch(peer)
  if (
    operation === 'apply.insert' ||
    operation === 'apply.remove' ||
    operation === 'apply.replace' ||
    operation === 'apply.duplicate'
  ) {
    if (operation === 'apply.duplicate') count = config.calls
    const authorCount = operation === 'apply.duplicate' ? 1 : count
    for (let i = 0; i < authorCount; ++i) {
      const at = operation === 'apply.remove' ? i : indices[i]
      if (operation === 'apply.insert')
        peer.insert({ value: values[i], at: slot(mode, at) })
      else if (operation === 'apply.remove')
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
    else if (
      operation === 'apply.insert' ||
      operation === 'apply.remove' ||
      operation === 'apply.replace'
    )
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
    else if (operation === 'project.empty') created.push(project(mode, size))
    else if (operation === 'project.sequence')
      created.push(project(mode, size, 1, snapshot))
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
      'project.empty',
      'project.sequence',
      'group',
      'apply.insert',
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
    let warmupMilliseconds = 0
    do {
      warmupMilliseconds += burst(
        mode,
        size,
        operation,
        config,
        snapshot
      ).milliseconds
    } while (warmupMilliseconds < 25)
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

/** Stable modes share the ordered modes' checkpoint tables and graph schema. */
function normalizedLifecycle(report: Report): LifecycleReport {
  return {
    schemaVersion: 1,
    suite: 'lifecycle',
    generatedAt: report.generatedAt,
    run: report.run,
    mode: report.mode,
    scaleUnit: report.mode === 'map' ? 'visible-entries' : 'edits',
    runs: report.runs,
    environment: report.environment,
    settings: lifecycleSettings,
    checkpoints: report.lifecycle.map((point) => ({
      run: point.run,
      phase: point.phase,
      scale: point.scale,
      capacity: report.mode === 'map' ? null : point.size,
      frameCount: point.visibleFrames,
      retainedInsertions: point.retainedInsertions,
      editsSinceRestart: point.editsSinceRestart,
      editing: Object.fromEntries(
        Object.entries(point.metrics).map(([name, value]) => [
          report.mode === 'value' ? name.replace(/\.random$/, '') : name,
          { count: value.calls, totalNanoseconds: value.nanoseconds },
        ])
      ),
      management: Object.fromEntries(
        Object.entries(point.management).map(([name, value]) => [
          name,
          { count: 1, totalNanoseconds: value },
        ])
      ),
      sequence: point.sequence,
      gossip: point.gossip,
      memory: point.memory,
    })),
  }
}
export async function runStableMode(
  mode: Mode,
  sizes: number[],
  suite: Config['suite'] = 'both',
  args = process.argv.slice(2)
) {
  const config: Config = {
    runs: 3,
    sizes,
    edits: 25000,
    calls: 4096,
    minimum: 100,
    suite,
    output: `benchmark/.results/${mode}${suite === 'both' ? '' : '-' + suite}.json`,
  }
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
  if (!args.includes('--output') && !args.includes('--no-output'))
    config.output = `benchmark/.results/${mode}${config.suite === 'both' ? '' : '-' + config.suite}.json`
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
      if (
        mode === 'map' &&
        size === config.sizes[0] &&
        config.suite !== 'throughput'
      )
        report.lifecycle.push(...mapLifecycle(run, config))
      if (mode !== 'map' && config.suite !== 'throughput')
        report.lifecycle.push(...lifecycle(mode, size, run, config))
      if (config.suite !== 'lifecycle')
        report.throughput.push(...throughput(mode, size, run, config))
      console.log(`${mode}: run ${run}/${config.runs}, ${size} indices / keys`)
    }
  if (config.output === null) return
  if (report.lifecycle.length) {
    const normalized = normalizedLifecycle(report)
    const path = config.output.replace(
      /(\.json)?$/i,
      config.suite === 'both' ? '-lifecycle.json' : '.json'
    )
    await writeLifecycleReport(
      normalized,
      path,
      mode === 'tuple' ? 'tuple:lifecycle' : mode + ':benchmarks'
    )
  }
  if (report.throughput.length) {
    const path = config.output.replace(
      /(\.json)?$/i,
      config.suite === 'both' ? '-throughput.json' : '.json'
    )
    await writeModeThroughput(
      {
        schemaVersion: 1,
        suite: 'throughput',
        mode,
        generatedAt: report.generatedAt,
        run: report.run,
        environment: report.environment,
        runs: report.runs,
        warmupMilliseconds: 25,
        minimumMilliseconds: config.minimum,
        settings: {
          applicationValidation: false,
          attachments: false,
          batchFor: null,
        },
        samples: report.throughput.map((sample) => ({
          run: sample.run,
          scale: sample.size,
          frameCount: sample.size,
          operation: sample.operation,
          calls: sample.calls,
          totalNanoseconds: sample.milliseconds * 1e6,
        })),
      },
      path
    )
  }
}
