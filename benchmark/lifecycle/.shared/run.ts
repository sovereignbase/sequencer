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
import { sequenceCounts } from '../../.shared/sequence.ts'
import { runSource } from '../../.shared/readme.ts'
import { writeReport } from './report.ts'
import { observeGossip, measureSequence } from './space.ts'
import { EditingTrace } from './editing.ts'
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

type Step = { method: Method; placement: Placement; remote?: boolean }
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
      !indexed && name.includes('.') && !name.startsWith('apply.')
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
  const configuration = (actorID: number, trustedSequence?: unknown) => ({
    mode: config.mode,
    actorID,
    trustedSequence,
    ...(benchmark.maxLength === undefined
      ? {}
      : { maxLength: benchmark.maxLength }),
  })
  let state = new Projection(configuration(1))
  let peer = new PeerProjection(configuration(2, state.sequence()))
  watch(state)
  watch(peer)
  state.merge(peer.sequence())
  synchronize(state, peer)
  let metrics = counters(model.indexed)
  let gossip = emptyGossip()
  const observe = (packet: unknown) => observeGossip(packet, gossip)
  let serial = 0
  let ordinal = 0
  let cycle = 0
  let edits = 0
  const up: Step[] = [
    ...placements.flatMap((placement): Step[] => [
      { method: 'insert', placement },
      { method: 'insert', placement },
    ]),
    ...placements.map((placement): Step => ({ method: 'replace', placement })),
    ...placements.map((placement): Step => ({ method: 'frame', placement })),
    { method: 'remove', placement: 'head' },
    { method: 'insert', placement: 'random', remote: true },
    { method: 'replace', placement: 'random', remote: true },
    { method: 'remove', placement: 'random', remote: true },
  ]

  const down: Step[] = [
    { method: 'remove', placement: 'head' },
    { method: 'remove', placement: 'random' },
    { method: 'remove', placement: 'tail' },
    { method: 'insert', placement: 'random' },
    { method: 'replace', placement: 'random' },
    ...placements.map((placement): Step => ({ method: 'frame', placement })),
    { method: 'remove', placement: 'random', remote: true },
    { method: 'insert', placement: 'random', remote: true },
    { method: 'replace', placement: 'random', remote: true },
  ]
  let direction: 'up' | 'down' = 'up'

  function read(placement: Placement, phase = direction): void {
    if (model.indexed && !model.count) return
    const at = model.target('frame', placement)
    const result = measure(() => benchmark.frame(state, at))
    add(metrics, 'frame', result.nanoseconds)
    trace?.read(phase, model.retainedCount, result.nanoseconds)
    if (model.indexed) add(metrics, `frame.${placement}`, result.nanoseconds)
    assert.equal(result.result, model.value(at))
  }

  function edit(step: Step): void {
    const { method, remote } = step
    const placement =
      direction === 'up' && !remote && method === 'remove'
        ? placements[cycle % placements.length]
        : step.placement
    if (method === 'frame') {
      read(placement)
      return
    }
    const at = model.target(method, placement, direction)
    const present = model.value(at) !== undefined
    if (method !== 'insert' && !present) return
    const previousBytes = gossip.cuesBytes
    const previousMessages = gossip.messages
    let localNanoseconds: number | undefined
    const serialValue = ++serial
    const next =
      method === 'insert' ? model.insertionValue(at, serialValue) : serialValue
    const before = getCausalEntryAmount()
    const author = remote ? peer : state
    const operation = () => benchmark[method](author, at, next)
    if (remote) {
      operation()
      const packets = watch(peer).outgoing.splice(0)
      assert(packets.length > 0, 'Remote edit did not produce Gossip')
      for (const packet of packets) {
        const result = measure(() => state.apply(packet))
        add(metrics, 'apply', result.nanoseconds)
        add(metrics, `apply.${method}`, result.nanoseconds)
        observe(packet)
      }
    } else {
      const result = measure(operation)
      add(metrics, method, result.nanoseconds)
      localNanoseconds = result.nanoseconds
      if (model.indexed)
        add(metrics, `${method}.${placement}`, result.nanoseconds)
    }
    const extended = method === 'insert' && getCausalEntryAmount() === before
    model.change(method, at, next, extended)
    ++edits
    synchronize(state, peer, observe)
    const retained = model.retainedCount
    if (localNanoseconds !== undefined)
      trace?.edit(direction, retained, localNanoseconds)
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
    intervalStartEntries: number
  ): Checkpoint {
    assert.equal(model.retainedCount, targetEntries)
    for (const placement of model.indexed ? placements : (['random'] as const))
      read(placement, phase)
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
    const retained = sequenceCounts(sequence.result[1]).retainedInsertionCount
    assert.equal(afterEntries, retained)
    assert.equal(afterEntries, targetEntries)
    peer = new PeerProjection(configuration(2, sequence.result))
    watch(state)
    watch(peer)
    inspect(afterFootage.result, afterAttachments?.result)
    synchronize(state, peer)
    const point: Checkpoint = {
      run,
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
    return point
  }

  return {
    stepsPerCycle: up.length,
    get retainedCount() {
      return model.retainedCount
    },
    step(phase: 'up' | 'down' = 'up', filling = false) {
      if (phase !== direction) {
        direction = phase
        ordinal = cycle = 0
      }
      const steps = phase === 'up' ? up : down
      edit(
        filling
          ? { method: 'insert', placement: 'random' }
          : steps[ordinal++ % steps.length]
      )
      if (ordinal && ordinal % steps.length === 0) ++cycle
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
): Promise<void> {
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
          warmup.checkpoint(0, 'up', warmup.retainedCount, 0)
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
      const stages = [
        ...config.checkpoints.map((target) => ({
          phase: 'up' as const,
          target,
        })),
        ...config.checkpoints
          .slice(0, -1)
          .reverse()
          .map((target) => ({ phase: 'down' as const, target })),
      ]
      for (const { phase, target } of stages) {
        if (target > (benchmark.maxCompactedEntries ?? Infinity)) {
          checkpoints.push({
            run,
            phase,
            targetEntries: target,
            unavailable:
              'A causally synchronized Value compacts to at most one entry.',
          })
          continue
        }
        const start = getCausalEntryAmount()
        let attempts = 0
        let stalled = 0
        while (current.retainedCount !== target) {
          const before = current.retainedCount
          // A fixed register removal can clear many candidates at once. Refill
          // the resulting gap through real insertions; no snapshot is fabricated.
          const filling =
            (phase === 'down' && before < target) ||
            (benchmark.fixed &&
              phase === 'up' &&
              attempts >= current.stepsPerCycle)
          current.step(phase, filling)
          const after = current.retainedCount
          stalled = after !== before ? 0 : stalled + 1
          assert(
            stalled < 1000,
            'Workload stopped changing retained causal entries'
          )
          assert(
            ++attempts < Math.max(start, target, 1) * 100 + 10000,
            'Lifecycle target was not reached'
          )
        }
        checkpoints.push(current.checkpoint(run, phase, target, start))
      }
    } finally {
      current.close()
    }
  }
  const environment = `Node.js ${process.versions.node}, V8 ${process.versions.v8}, ${platform()} ${arch()}, ${cpus()[0]?.model ?? 'unknown CPU'}`
  await writeReport(
    {
      ...runSource(),
      schemaVersion: 3,
      suite: 'lifecycle',
      seed: config.seed,
      warmupCycles: config.warmupCycles,
      mode: config.mode,
      scaleUnit: 'compacted-causal-entries',
      runs: config.runs,
      environment,
      settings: {
        applicationValidation: false,
        attachments: false,
        batchFor: null,
        acknowledgedCompaction: true,
        checkpointRecreation: true,
        tupleCapacity: benchmark.maxLength ?? null,
      },
      checkpoints,
    },
    config.output,
    trace
  )
}
