import assert from 'node:assert/strict'
import { arch, cpus, platform } from 'node:os'
import {
  Projection,
  PeerProjection,
  resetRuntime,
  measureRuntimeMemory,
  getCausalEntryAmount,
} from '../../.shared/runtime.ts'
import { Random, measure, seedFromString } from '../../.shared/support.ts'
import { watch, synchronize, assertAccepted } from '../../.shared/transport.ts'
import { sequenceMetadata } from '../../.shared/sequence.ts'
import { runSource } from '../../.shared/readme.ts'
import { writeReport } from './report.ts'
import { observeGossip, measureSequence } from './space.ts'
import { EditingTrace } from './editing.ts'
import { withoutAcknowledgements } from './transport.ts'
import {
  hotpaths,
  placements,
  type Benchmark,
  type Config,
  type Checkpoint,
  type Hotpaths,
  type Method,
  type Placement,
  type Report,
  type Timing,
} from './types.ts'

type Step = {
  method: Method
  placement: Placement
  remote?: 'sequential' | 'concurrent'
}
const timing = (nanoseconds: number): Timing => ({
  count: 1,
  totalNanoseconds: nanoseconds,
})
const emptyGossip = (): Checkpoint['gossip'] => ({
  messages: 0,
  cuesBytes: 0,
  messagePackBytes: 0,
  gzipBytes: 0,
})

function counters(indexed: boolean): Hotpaths {
  return Object.fromEntries(
    hotpaths.map((name) => [
      name,
      !indexed && placements.some((placement) => name.endsWith(`.${placement}`))
        ? null
        : { count: 0, totalNanoseconds: 0 },
    ])
  )
}

function add(metrics: Hotpaths, name: string, nanoseconds: number): void {
  const metric = metrics[name]
  assert(metric, `Unsupported benchmark operation: ${name}`)
  ++metric.count
  metric.totalNanoseconds += nanoseconds
}

/** Selection, expected-state bookkeeping and transport are outside API timings. */
function workload(
  benchmark: Benchmark,
  config: Config,
  seed: string,
  trace?: EditingTrace
) {
  const model = benchmark.createModel(new Random(seedFromString(seed)))
  const configuration = (authorID: number, trustedSequence?: unknown) => ({
    mode: config.mode,
    authorID,
    trustedSequence,
    ...(benchmark.maxLength === undefined
      ? {}
      : { maxLength: benchmark.maxLength }),
  })
  let state = new Projection(configuration(1))
  const emptySequence = state.sequence()
  let peer = new PeerProjection(configuration(2, emptySequence))
  watch(state)
  watch(peer)
  state.merge(peer.sequence())
  synchronize(state, peer)
  const filter =
    config.acknowledgements === 'none' ? withoutAcknowledgements : undefined
  let metrics = counters(model.indexed)
  let gossip = emptyGossip()
  const observe = (packet: unknown) => observeGossip(packet, gossip)
  let serial = 0
  let ordinal = 0
  let edits = 0
  const entryCount = () =>
    config.mode === 'value' ? getCausalEntryAmount() : model.retainedCount
  const locations: readonly Placement[] = model.indexed
    ? placements
    : ['random']
  const concurrent: Step[] = locations.flatMap((placement) =>
    (['insert', 'replace', 'remove'] as const).map((method) => ({
      method,
      placement,
      remote: 'concurrent' as const,
    }))
  )
  const buildCycle = (methods: readonly Method[]): Step[] => [
    ...locations.flatMap((placement) =>
      (['insert', 'replace', 'remove'] as const).map((method) => ({
        method,
        placement,
        remote: 'sequential' as const,
      }))
    ),
    ...concurrent,
    ...locations.flatMap((placement) =>
      methods.map((method) => ({ method, placement }))
    ),
  ]
  const up: Step[] =
    config.mode === 'value'
      ? [
          { method: 'insert', placement: 'random' },
          { method: 'replace', placement: 'random' },
          { method: 'remove', placement: 'random' },
          { method: 'insert', placement: 'random' },
          { method: 'replace', placement: 'random', remote: 'sequential' },
          { method: 'remove', placement: 'random', remote: 'sequential' },
          { method: 'insert', placement: 'random', remote: 'sequential' },
          ...concurrent,
          { method: 'insert', placement: 'random' },
          { method: 'frame', placement: 'random' },
        ]
      : buildCycle(['insert', 'insert', 'insert', 'replace', 'frame', 'remove'])
  const down = buildCycle([
    'insert',
    'replace',
    'frame',
    'remove',
    'remove',
    'remove',
    'remove',
  ])
  let direction: 'up' | 'down' = 'up'

  function receive(
    method: Exclude<Method, 'frame'>,
    packets: unknown[],
    concurrent: boolean,
    placement: Placement
  ): Timing {
    assert(packets.length > 0, 'Remote edit did not produce Gossip')
    const applied = { count: 0, totalNanoseconds: 0 }
    for (const outgoing of packets) {
      const packet = filter ? filter(outgoing) : outgoing
      if (packet === undefined) continue
      const result = measure(() => state.apply(packet))
      add(metrics, 'apply.average', result.nanoseconds)
      ++applied.count
      applied.totalNanoseconds += result.nanoseconds
      add(
        metrics,
        `apply.${method}${concurrent ? '.concurrent' : ''}`,
        result.nanoseconds
      )
      if (concurrent) add(metrics, 'apply.concurrent', result.nanoseconds)
      if (model.indexed)
        add(
          metrics,
          `apply.${method}${concurrent ? '.concurrent' : ''}.${placement}`,
          result.nanoseconds
        )
      observe(packet)
    }
    return applied
  }

  function read(placement: Placement, phase = direction): void {
    if (model.indexed && !model.count) return
    const at = model.target('frame', placement)
    const result = measure(() => benchmark.frame(state, at))
    add(metrics, 'frame', result.nanoseconds)
    trace?.read(phase, entryCount(), result.nanoseconds)
    if (model.indexed) add(metrics, `frame.${placement}`, result.nanoseconds)
    assert.equal(result.result, model.value(at))
  }

  function edit(step: Step): void {
    const { method, remote, placement } = step
    if (method === 'frame') {
      read(placement)
      return
    }
    const at = model.target(method, placement, direction)
    const present = model.value(at) !== undefined
    if (
      !present &&
      (method === 'remove' || (method === 'replace' && config.mode !== 'tuple'))
    )
      return
    const previousBytes = gossip.cuesBytes
    const previousMessages = gossip.messages
    let localNanoseconds: number | undefined
    let applied: Timing | undefined
    const serialValue = ++serial
    const next =
      method === 'insert' ? model.insertionValue(at, serialValue) : serialValue
    const before = getCausalEntryAmount()
    const author = remote ? peer : state
    const operation = () => benchmark[method](author, at, next)
    if (remote === 'sequential') {
      operation()
      applied = receive(
        method,
        watch(peer).outgoing.splice(0),
        false,
        placement
      )
    } else {
      const result = measure(() => benchmark[method](state, at, next))
      add(metrics, method, result.nanoseconds)
      localNanoseconds = result.nanoseconds
      if (model.indexed)
        add(metrics, `${method}.${placement}`, result.nanoseconds)
    }
    const extended = method === 'insert' && getCausalEntryAmount() === before
    model.change(method, at, next, extended)
    ++edits
    if (localNanoseconds !== undefined)
      trace?.edit(direction, entryCount(), localNanoseconds)
    if (remote === 'concurrent') {
      // Both edits precede delivery. Equal payloads keep the expected content
      // independent of the Session winner at the shared position.
      operation()
      applied = receive(method, watch(peer).outgoing.splice(0), true, placement)
      if (method !== 'remove') model.change('insert', at, next, false, true)
      ++edits
    }
    synchronize(state, peer, observe, filter)
    const retained = entryCount()
    if (applied)
      trace?.apply(direction, retained, applied.totalNanoseconds, applied.count)
    trace?.gossip(
      direction,
      retained,
      gossip.cuesBytes - previousBytes,
      gossip.messages - previousMessages
    )
  }

  function inspect(footage: unknown, attachments: unknown): void {
    model.verify(state, footage, attachments)
    model.verify(
      peer,
      peer.footage(),
      benchmark.readAttachments ? peer.attachments() : undefined
    )
    assertAccepted(state)
    assertAccepted(peer)
  }

  function checkpoint(
    run: number,
    phase: 'up' | 'down',
    targetEntries: number,
    intervalStartEntries: number,
    baseline = false
  ): Checkpoint {
    if (config.mode === 'value') assert(getCausalEntryAmount() >= targetEntries)
    else assert.equal(model.retainedCount, targetEntries)
    for (const placement of model.indexed ? placements : (['random'] as const))
      read(placement, phase)
    if (run > 0 && !baseline)
      for (const [name, metric] of Object.entries(metrics))
        if (metric)
          assert(
            metric.count > 0,
            `Missing lifecycle measurement: ${config.mode}/${phase}/${targetEntries}/${name}`
          )
    const beforeEntries = getCausalEntryAmount()
    const beforeFrames = state.length
    const beforeMemory = measureRuntimeMemory(config.mode === 'text')
    const beforeFootage = measure(() => state.footage())
    const beforeAttachments = benchmark.readAttachments
      ? measure(() => state.attachments())
      : null
    const sequence = measure(() => state.sequence())
    assert.equal(getCausalEntryAmount(), beforeEntries)
    inspect(beforeFootage.result, beforeAttachments?.result)
    // Preserve each replica's own frontier when ACK delivery is disabled.
    const peerSequence = filter ? peer.sequence() : sequence.result
    state.destroy()
    peer.destroy()
    const next = configuration(1, sequence.result)
    const projected = measure(() => new Projection(next))
    state = projected.result
    const afterFootage = measure(() => state.footage())
    const afterAttachments = benchmark.readAttachments
      ? measure(() => state.attachments())
      : null
    const afterFrames = state.length
    const afterMemory = measureRuntimeMemory(config.mode === 'text')
    const afterEntries = getCausalEntryAmount()
    // The restored native count already includes implicit roots. No-ACK histories
    // need only a header check, not a second JS allocation of every coordinate.
    const metadata = sequenceMetadata(sequence.result[1], !filter)
    const retained = afterEntries
    if (filter)
      for (const frontier of metadata.frontiers)
        if (frontier[0] !== 1)
          assert.equal(
            frontier.length,
            1,
            'An ACK reached the measured replica'
          )
    if (!filter) assert.equal(afterEntries, metadata.insertions.length)
    if (!filter) assert.equal(afterEntries, model.retainedCount)
    else {
      assert(afterEntries >= model.retainedCount)
      if (!baseline)
        assert(
          afterEntries > model.retainedCount,
          'Unacknowledged removal history was discarded'
        )
    }
    // Merge imports the full compacted snapshot into an empty matching Projection.
    const receiver = new PeerProjection(configuration(2, emptySequence))
    let merged: ReturnType<typeof measure>
    try {
      watch(receiver)
      merged = measure(() => receiver.merge(sequence.result))
      model.verify(
        receiver,
        receiver.footage(),
        benchmark.readAttachments ? receiver.attachments() : undefined
      )
      assertAccepted(receiver)
    } finally {
      receiver.destroy()
    }
    peer = new PeerProjection(configuration(2, peerSequence))
    watch(state)
    watch(peer)
    inspect(afterFootage.result, afterAttachments?.result)
    synchronize(state, peer, undefined, filter)
    const point: Checkpoint = {
      run,
      ...(baseline ? { baseline: true as const } : {}),
      phase,
      targetEntries,
      intervalStartEntries,
      edits,
      hotpaths: structuredClone(metrics),
      gossip: { ...gossip },
      before: {
        causalEntries: beforeEntries,
        visibleFrames: beforeFrames,
        memory: beforeMemory,
        footage: timing(beforeFootage.nanoseconds),
        attachments: beforeAttachments
          ? timing(beforeAttachments.nanoseconds)
          : null,
        sequence: timing(sequence.nanoseconds),
      },
      after: {
        causalEntries: afterEntries,
        visibleFrames: afterFrames,
        memory: afterMemory,
        project: timing(projected.nanoseconds),
        merge: timing(merged.nanoseconds),
        footage: timing(afterFootage.nanoseconds),
        attachments: afterAttachments
          ? timing(afterAttachments.nanoseconds)
          : null,
      },
      snapshot: {
        causalEntries: retained,
        ...measureSequence(sequence.result),
      },
    }
    metrics = counters(model.indexed)
    gossip = emptyGossip()
    edits = 0
    ordinal = 0
    return point
  }

  return {
    stepsPerCycle: up.length,
    get retainedCount() {
      return model.retainedCount
    },
    get causalEntries() {
      return entryCount()
    },
    get cycleComplete() {
      return (
        ordinal > 0 &&
        ordinal % (direction === 'up' ? up.length : down.length) === 0
      )
    },
    step(phase: 'up' | 'down' = 'up', correction?: 'insert' | 'remove') {
      if (phase !== direction) {
        direction = phase
        ordinal = 0
      }
      const steps = phase === 'up' ? up : down
      edit(
        correction
          ? {
              method: correction,
              placement: config.mode === 'tuple' ? 'random' : 'head',
            }
          : steps[ordinal++ % steps.length]
      )
    },
    checkpoint,
    close() {
      state.destroy()
      peer.destroy()
    },
  }
}

export async function runLifecycle(
  benchmark: Benchmark,
  config: Config
): Promise<Report> {
  assert.equal(benchmark.mode, config.mode)
  const checkpoints: Report['checkpoints'] = []
  const trace = new EditingTrace()
  for (let run = 1; run <= config.runs; ++run) {
    resetRuntime()
    globalThis.gc?.()
    const warmup = workload(benchmark, config, `${config.seed}/warmup/${run}`)
    try {
      for (let cycle = 0; cycle < config.warmupCycles; ++cycle) {
        for (let step = 0; step < warmup.stepsPerCycle; ++step) warmup.step()
        // Warm the same checkpoint reads and hydration path as the measured run.
        if (cycle % 8 === 0 || cycle + 1 === config.warmupCycles)
          warmup.checkpoint(0, 'up', warmup.causalEntries, 0)
      }
    } finally {
      warmup.close()
    }
    const current = workload(
      benchmark,
      config,
      `${config.seed}/run/${run}`,
      trace
    )
    try {
      current.step('up', 'insert')
      checkpoints.push(current.checkpoint(run, 'up', 1, 0, true))
      const stages = [
        ...config.checkpoints
          .filter((target) => target > 1)
          .map((target) => ({
            phase: 'up' as const,
            target,
          })),
        ...(config.mode === 'value'
          ? []
          : config.checkpoints
              .slice(0, -1)
              .reverse()
              .map((target) => ({ phase: 'down' as const, target }))),
      ]
      for (const { phase, target } of stages) {
        const start = getCausalEntryAmount()
        let attempts = 0
        let reached = false
        const advance = (correction?: 'insert' | 'remove') => {
          assert(
            ++attempts < Math.max(start, target, 1) * 100 + 10000,
            `Lifecycle target was not reached: ${config.mode}/${phase}/${target}`
          )
          current.step(phase, correction)
        }
        // Sample every case before correcting the compacted count to the exact target.
        do {
          advance()
          reached ||=
            config.mode === 'value'
              ? current.causalEntries >= target && current.retainedCount > 0
              : benchmark.fixed ||
                (phase === 'up'
                  ? current.retainedCount >= target
                  : current.retainedCount <= target)
        } while (!current.cycleComplete || !reached)
        if (config.mode !== 'value')
          while (current.retainedCount !== target)
            advance(current.retainedCount < target ? 'insert' : 'remove')
        const point = current.checkpoint(run, phase, target, start)
        checkpoints.push(point)
        console.log(
          `${config.mode}: run ${run}/${config.runs}, ${phase} ${target}, ${point.before.causalEntries} -> ${point.after.causalEntries} causal entries`
        )
      }
    } finally {
      current.close()
    }
  }
  const environment = `Node.js ${process.versions.node}, V8 ${process.versions.v8}, ${platform()} ${arch()}, ${cpus()[0]?.model ?? 'unknown CPU'}`
  const report: Report = {
    ...runSource(),
    schemaVersion: 3,
    suite: 'lifecycle',
    seed: config.seed,
    warmupCycles: config.warmupCycles,
    mode: config.mode,
    scaleUnit:
      config.mode === 'value'
        ? 'live-causal-entries'
        : 'compacted-causal-entries',
    runs: config.runs,
    environment,
    settings: {
      applicationValidation: false,
      attachments: false,
      batchFor: null,
      acknowledgedCompaction: config.acknowledgements === 'all',
      checkpointRecreation: true,
      tupleCapacity: benchmark.maxLength ?? null,
    },
    checkpoints,
  }
  await writeReport(report, config.output, trace)
  return report
}
