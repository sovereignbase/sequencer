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
function workload(benchmark: Benchmark, config: Config, seed: string) {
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
  const steps: Step[] = [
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

  function read(placement: Placement): void {
    if (model.indexed && !model.count) return
    const at = model.target('frame', placement)
    const result = measure(() => benchmark.frame(state, at))
    add(metrics, 'frame', result.nanoseconds)
    if (model.indexed) add(metrics, `frame.${placement}`, result.nanoseconds)
    assert.equal(result.result, model.value(at))
  }

  function edit(step: Step, remaining: number): void {
    const { method, remote } = step
    const placement =
      !remote && method === 'remove'
        ? placements[cycle % placements.length]
        : step.placement
    if (method === 'frame') {
      read(placement)
      return
    }
    const at = model.target(method, placement)
    const present = model.value(at) !== undefined
    if (method === 'insert' ? !model.insertable(at) : !present) return
    const maximumAdded = method === 'replace' ? 2 : 1
    if (maximumAdded > remaining) {
      fill()
      return
    }
    const next = ++serial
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
      if (model.indexed)
        add(metrics, `${method}.${placement}`, result.nanoseconds)
    }
    model.change(method, at, next)
    ++edits
    synchronize(state, peer, observe)
  }

  /** Fixed slots are inserted only when empty, so a single-Frame removal adds one mask. */
  function fill(): void {
    const at = model.target('remove', 'head')
    if (model.value(at) === undefined) {
      edit({ method: 'insert', placement: 'head' }, Number.POSITIVE_INFINITY)
      return
    }
    const result = measure(() => benchmark.remove(state, at))
    add(metrics, 'remove', result.nanoseconds)
    if (model.indexed) add(metrics, 'remove.head', result.nanoseconds)
    model.change('remove', at, ++serial)
    ++edits
    synchronize(state, peer, observe)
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
    targetEntries: number,
    intervalStartEntries: number
  ): Checkpoint {
    assert.equal(getCausalEntryAmount(), targetEntries)
    for (const placement of model.indexed ? placements : (['random'] as const))
      read(placement)
    const beforeFrames = state.length
    const beforeMemory = measureRuntimeMemory(config.mode === 'text')
    const beforeFootage = measure(() => state.footage())
    const beforeAttachments = benchmark.readAttachments
      ? measure(() => state.attachments())
      : null
    const sequence = measure(() => state.sequence())
    assert.equal(getCausalEntryAmount(), targetEntries)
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
    peer = new PeerProjection(configuration(2, sequence.result))
    watch(state)
    watch(peer)
    inspect(afterFootage.result, afterAttachments?.result)
    synchronize(state, peer)
    const point: Checkpoint = {
      run,
      targetEntries,
      intervalStartEntries,
      edits,
      hotpaths: structuredClone(metrics),
      gossip: { ...gossip },
      before: {
        causalEntries: targetEntries,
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
    stepsPerCycle: steps.length,
    step(remaining = Number.POSITIVE_INFINITY) {
      edit(steps[ordinal++ % steps.length], remaining)
      if (ordinal % steps.length === 0) ++cycle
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
  const checkpoints: Checkpoint[] = []
  for (let run = 1; run <= config.runs; ++run) {
    resetRuntime()
    globalThis.gc?.()
    const warmup = workload(benchmark, config, `${config.seed}/warmup/${run}`)
    try {
      for (let i = 0; i < config.warmupCycles * warmup.stepsPerCycle; ++i)
        warmup.step()
    } finally {
      warmup.close()
    }
    const current = workload(benchmark, config, `${config.seed}/run/${run}`)
    try {
      for (const target of config.checkpoints) {
        const start = getCausalEntryAmount()
        assert(start <= target)
        let stalled = 0
        while (getCausalEntryAmount() < target) {
          const before = getCausalEntryAmount()
          current.step(target - before)
          const after = getCausalEntryAmount()
          assert(
            after <= target,
            `Causal checkpoint exceeded: ${after} > ${target}`
          )
          stalled = after > before ? 0 : stalled + 1
          assert(stalled < 1000, 'Workload stopped adding causal entries')
        }
        checkpoints.push(current.checkpoint(run, target, start))
      }
    } finally {
      current.close()
    }
  }
  const environment = `Node.js ${process.versions.node}, V8 ${process.versions.v8}, ${platform()} ${arch()}, ${cpus()[0]?.model ?? 'unknown CPU'}`
  await writeReport(
    {
      ...runSource(),
      schemaVersion: 2,
      suite: 'lifecycle',
      seed: config.seed,
      warmupCycles: config.warmupCycles,
      mode: config.mode,
      scaleUnit: 'causal-entries',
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
    config.output
  )
}
