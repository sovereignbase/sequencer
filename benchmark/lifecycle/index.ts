import {
  observeSnapshot,
  GossipAccumulator,
} from '../.shared/lifecycle-report.ts'
import { createFootage } from '../.shared/footage.ts'
/** Public-API lifecycle with acknowledged two-peer edits, growth and complete scale-down. */
import { arch, cpus, platform } from 'node:os'
import {
  Projection,
  PeerProjection,
  measureRuntimeMemory,
  measureSnapshotMemory,
  resetRuntime,
} from '../.shared/runtime.ts'
import { caseColumns } from '../.shared/report.ts'
import { runSource } from '../.shared/readme.ts'
import { memoryUnit } from '../.shared/units.ts'
import { measureProcessMemory, measureSpace } from '../.shared/space.ts'
import { measureEncodedSequence } from './space.ts'
import { watch, synchronize, assertAccepted } from '../.shared/transport.ts'
import { sequenceCounts } from '../.shared/sequence.ts'
import {
  deriveSeed,
  formatSeed,
  measure,
  MetricAccumulator,
  OperationAccumulator,
  Random,
  seedFromString,
  SpaceAccumulator,
  StripIndex,
} from '../.shared/support.ts'
import {
  aggregate_names,
  operation_names,
  type BenchmarkConfig,
  type BenchmarkReport,
  type CheckpointResult,
  type Direction,
  type ManagementName,
  type MetricResult,
  type MetricScope,
  type OperationName,
  type ReplicaCheckpoint,
  type ReplicaName,
  type ReplicaRunResult,
  type RunResult,
} from '../.shared/types.ts'
/** Measured replica, synchronized peer and independent workload-Strip model. */
type Runtime = {
  name: ReplicaName
  actorId: number
  peerActorId: number
  state: Projection<'list' | 'text', number>
  peer: Projection<'list' | 'text', number>
  strips: StripIndex
  random: Random
  nextStripId: number
  metrics: OperationAccumulator
  gossip: GossipAccumulator
  lastCheckpointEdits: number
  space: Record<MetricScope, SpaceAccumulator>
}
let resultSink: unknown
/** Creates a fresh runtime Projection; Actor reuse does not reuse authoring Session identities. */
const createReplica = (
  actorId: number,
  data?: unknown,
  mode: 'list' | 'text' = 'list'
): Projection<'list' | 'text', number> =>
  new Projection<'list' | 'text', number>({
    mode,
    actorID: actorId,
    trustedSequence: data,
  })
/** Keeps empty-scale ratios absent instead of reporting misleading zero bytes per unit. */
const ratio = (bytes: number, units: number): number | null =>
  units === 0 ? null : bytes / units
/** Times the public call; model updates, peer fanout and assertions happen afterwards. */
const timeOperation = <T>(
  runtime: Runtime,
  direction: Direction,
  name: OperationName,
  operation: () => T
): T => {
  const timed = measure(operation)
  runtime.metrics.add(name, direction, timed.nanoseconds)
  resultSink = timed.result
  return timed.result
}
/** Creates a workload Strip, A.K.A. one visible group of equal-valued Frames. */
const createStrip = (
  runtime: Runtime,
  config: BenchmarkConfig
): {
  id: number
  length: number
  values: Array<number> | string
} => {
  const id = runtime.nextStripId++
  const length = runtime.random.inclusive(
    config.minimumStripFrameLength,
    config.maximumStripFrameLength
  )
  return { id, length, values: createFootage(runtime.state.mode, id, length) }
}
/** Preserves group length while changing content identity for divergence checks. */
const createReplacementStrip = (
  runtime: Runtime,
  length: number
): {
  id: number
  length: number
  values: Array<number> | string
} => {
  const id = runtime.nextStripId++
  return { id, length, values: createFootage(runtime.state.mode, id, length) }
}
/** Converts a workload-group boundary to a visible Frame boundary before timed insertion. */
const insertAt = (
  runtime: Runtime,
  config: BenchmarkConfig,
  direction: Direction,
  operationName: 'insert.tail' | 'insert.head' | 'insert.random',
  stripIndex: number
): void => {
  const frameIndex = runtime.strips.frameOffsetAt(stripIndex)
  const strip = createStrip(runtime, config)
  timeOperation(runtime, direction, operationName, () =>
    runtime.state.insert({ value: strip.values, at: frameIndex })
  )
  synchronize(runtime.state, runtime.peer, runtime.gossip.observe)
  runtime.strips.insert(stripIndex, strip)
}
/** Removes one whole workload Strip using half-open public range bounds. */
const removeAt = (
  runtime: Runtime,
  config: BenchmarkConfig,
  direction: Direction,
  operationName: 'remove.head' | 'remove.tail' | 'remove.random',
  stripIndex: number
): void => {
  const frameIndex = runtime.strips.frameOffsetAt(stripIndex)
  const strip = runtime.strips.at(stripIndex)
  timeOperation(runtime, direction, operationName, () =>
    runtime.state.remove({ start: frameIndex, end: frameIndex + strip.length })
  )
  synchronize(runtime.state, runtime.peer, runtime.gossip.observe)
  runtime.strips.remove(stripIndex)
}
/** Times one visible read, then verifies that the generated Frame has Footage. */
const valueAt = (
  runtime: Runtime,
  direction: Direction,
  operationName: 'frame.head' | 'frame.random' | 'frame.tail',
  frameIndex: number
): void => {
  const value = timeOperation(runtime, direction, operationName, () =>
    runtime.state.frame({ at: frameIndex })
  )
  if (value === undefined)
    throw new TypeError(`${operationName} did not resolve a projected Frame.`)
}
/** Replaces a workload Strip without changing its Frame count or the model scale. */
const replaceAt = (
  runtime: Runtime,
  direction: Direction,
  operationName: 'replace.head' | 'replace.random' | 'replace.tail',
  stripIndex: number
): void => {
  const frameIndex = runtime.strips.frameOffsetAt(stripIndex)
  const replaced = runtime.strips.at(stripIndex)
  // Replacing the complete selected range preserves Strip boundaries and scale.
  const strip = createReplacementStrip(runtime, replaced.length)
  timeOperation(runtime, direction, operationName, () =>
    runtime.state.replace({
      value: strip.values,
      start: frameIndex,
      end: frameIndex + replaced.length,
    })
  )
  synchronize(runtime.state, runtime.peer, runtime.gossip.observe)
  runtime.strips.replace(stripIndex, strip)
}
/** Times peer-authored replacement application; authoring and Acknowledgement exchange remain untimed. */
const randomApply = (runtime: Runtime, direction: Direction): void => {
  const stripIndex = runtime.random.integer(runtime.strips.count)
  const frameIndex = runtime.strips.frameOffsetAt(stripIndex)
  const replaced = runtime.strips.at(stripIndex)
  const strip = createReplacementStrip(runtime, replaced.length)
  runtime.peer.replace({
    value: strip.values,
    start: frameIndex,
    end: frameIndex + replaced.length,
  })
  const packets = watch(runtime.peer).outgoing.splice(0)
  if (packets.length !== 1) throw new Error('Expected one authored Gossip')
  runtime.gossip.observe(packets[0])
  timeOperation(runtime, direction, 'apply.random', () =>
    runtime.state.apply(packets[0])
  )
  assertAccepted(runtime.state)
  synchronize(runtime.state, runtime.peer, runtime.gossip.observe)
  runtime.strips.replace(stripIndex, strip)
}
/** Exercises positional reads and mutations without changing net workload scale. */
const runPrimaryWorkload = (
  runtime: Runtime,
  config: BenchmarkConfig,
  direction: Direction
): void => {
  valueAt(runtime, direction, 'frame.head', 0)
  valueAt(
    runtime,
    direction,
    'frame.random',
    runtime.random.integer(runtime.strips.frameCount)
  )
  valueAt(runtime, direction, 'frame.tail', runtime.strips.frameCount - 1)
  replaceAt(runtime, direction, 'replace.head', 0)
  replaceAt(
    runtime,
    direction,
    'replace.random',
    runtime.random.integer(runtime.strips.count)
  )
  replaceAt(runtime, direction, 'replace.tail', runtime.strips.count - 1)
  removeAt(
    runtime,
    config,
    direction,
    'remove.random',
    runtime.random.integer(runtime.strips.count)
  )
  insertAt(
    runtime,
    config,
    direction,
    'insert.random',
    runtime.random.integer(runtime.strips.count + 1)
  )
}
/** Adds one workload Strip and exercises local and remote edits on the growing document. */
const runScaleUpStep = (runtime: Runtime, config: BenchmarkConfig): void => {
  const tail = runtime.strips.count % 2 === 0
  insertAt(
    runtime,
    config,
    'up',
    tail ? 'insert.tail' : 'insert.head',
    tail ? runtime.strips.count : 0
  )
  runPrimaryWorkload(runtime, config, 'up')
  randomApply(runtime, 'up')
}
/** Exercises the document, then removes one workload Strip toward an empty Projection. */
const runScaleDownStep = (runtime: Runtime, config: BenchmarkConfig): void => {
  runPrimaryWorkload(runtime, config, 'down')
  const head = runtime.strips.count % 2 === 0
  removeAt(
    runtime,
    config,
    'down',
    head ? 'remove.head' : 'remove.tail',
    head ? 0 : runtime.strips.count - 1
  )
  if (runtime.strips.count > 0) randomApply(runtime, 'down')
}
/** Times one checkpoint management call independently of continuous operation totals. */
const managementMetric = <T>(operation: () => T): [MetricResult, T] => {
  const accumulator = new MetricAccumulator()
  const timed = measure(operation)
  accumulator.add(timed.nanoseconds)
  resultSink = timed.result
  return [accumulator.snapshot(), timed.result]
}
/** Verifies convergence and restarts both peers from one compacted checkpoint. */
const observeReplica = (
  runtime: Runtime,
  direction: Direction
): ReplicaCheckpoint => {
  const publicFrameCount = runtime.state.length
  if (publicFrameCount !== runtime.strips.frameCount)
    throw new TypeError(
      `Replica ${runtime.name} model has ${runtime.strips.frameCount} Frames but Sequencer reports ${publicFrameCount}.`
    )
  if (runtime.peer.length !== publicFrameCount)
    throw new TypeError(`Replica ${runtime.name} peers did not converge.`)
  for (let index = 0; index < publicFrameCount; ++index)
    if (
      runtime.peer.frame({ at: index }) !== runtime.state.frame({ at: index })
    )
      throw new TypeError(
        `Replica ${runtime.name} peers diverged at projection position ${index}.`
      )
  const [valuesMetric, expected] = managementMetric(() =>
    runtime.state.footage()
  )
  const [sequenceResult, checkpointSequence] = managementMetric(() =>
    runtime.state.sequence()
  )
  const sequenceObservation = observeSnapshot(checkpointSequence, (decoded) =>
    createReplica(runtime.actorId, decoded, runtime.state.mode)
  )
  const edits = Object.entries(runtime.metrics.snapshot())
    .filter(([name]) => !name.startsWith('frame.'))
    .reduce((sum, [, metric]) => sum + metric.count, 0)
  const editsSinceRestart = edits - runtime.lastCheckpointEdits
  runtime.lastCheckpointEdits = edits
  runtime.state.destroy()
  runtime.peer.destroy()
  const [createMetric, recreated] = managementMetric(() => {
    const projection = createReplica(
      runtime.actorId,
      checkpointSequence,
      runtime.state.mode
    )
    return projection
  })
  runtime.state = recreated
  watch(runtime.state)
  runtime.peer = new PeerProjection<'list' | 'text', number>({
    mode: runtime.state.mode,
    actorID: runtime.peerActorId,
    trustedSequence: checkpointSequence,
  })
  watch(runtime.peer)
  if (
    runtime.state.length !== publicFrameCount ||
    runtime.peer.length !== publicFrameCount
  )
    throw new TypeError('Checkpoint hydration changed the Frame count.')
  for (let index = 0; index < publicFrameCount; ++index)
    if (
      runtime.state.frame({ at: index }) !== expected[index] ||
      runtime.peer.frame({ at: index }) !== expected[index]
    )
      throw new TypeError('Checkpoint hydration changed the projected values.')
  // Workload group count is distinct from native Strip fragments or canonical roots.
  const stripCount = runtime.strips.count
  const frameCount = runtime.strips.frameCount
  const { memory, storage } = measureSpace(
    checkpointSequence,
    stripCount,
    frameCount
  )
  const checkpoint: ReplicaCheckpoint = {
    runtimeMemory: measureSnapshotMemory(
      runtime.state.mode,
      checkpointSequence
    ),
    sequence: sequenceObservation,
    gossip: runtime.gossip.snapshot(),
    editsSinceRestart,
    operations: runtime.metrics.snapshot(),
    management: {
      create: createMetric,
      sequence: sequenceResult,
      footage: valuesMetric,
    },
    memory,
    storage: { ...storage, ...measureEncodedSequence(checkpointSequence) },
    strips: {
      stripCount,
      frameCount,
      averageStripLength: ratio(frameCount, stripCount),
      minimumStripLength: runtime.strips.minimumLength,
      maximumStripLength: runtime.strips.maximumLength,
      retainedDeltaCount: sequenceCounts(checkpointSequence[1])
        .retainedInsertionCount,
    },
  }
  const scope = direction === 'up' ? 'scaleUp' : 'scaleDown'
  for (const selectedScope of [scope, 'fullLifecycle'] as const)
    runtime.space[selectedScope].add(
      memory.bytes,
      storage.sequenceBytes,
      stripCount,
      frameCount
    )
  return checkpoint
}
/** Allows optional collections around observations, outside public-call timing. */
const collectGarbage = async (): Promise<void> => {
  const collect = (
    globalThis as typeof globalThis & {
      gc?: () => void
    }
  ).gc
  collect?.()
  await new Promise<void>((resolve) => setImmediate(resolve))
  collect?.()
}
/** Captures one instance's library memory and document observations at an exact workload scale. */
const takeCheckpoint = async (
  run: number,
  direction: Direction,
  runtime: Runtime
): Promise<CheckpointResult> => {
  await collectGarbage()
  const replicas = {
    A: observeReplica(runtime, direction),
  }
  await collectGarbage()
  return {
    run,
    direction,
    stripCount: replicas.A.strips.stripCount,
    frameCount: replicas.A.strips.frameCount,
    runtimeMemory: replicas.A.runtimeMemory,
    processMemory: measureProcessMemory(),
    replicas,
  }
}
/** Formats measured latency without turning absent calls into zero-time results. */
const checkpointMicroseconds = (nanoseconds: number | null): string =>
  nanoseconds === null ? '—' : (nanoseconds / 1000).toFixed(3)
/** Renders cumulative operation metrics and one checkpoint's management and space samples. */
const printCheckpoint = (checkpoint: CheckpointResult): void => {
  const replicaNames: Array<ReplicaName> = ['A']
  console.log(
    `\nRun ${checkpoint.run + 1} | ${checkpoint.direction} | ${checkpoint.stripCount.toLocaleString('en-US')} Strips | ${checkpoint.frameCount.toLocaleString('en-US')} Frames`
  )
  console.table(
    replicaNames.flatMap((replica) =>
      operation_names.map((operation) => {
        const metric = checkpoint.replicas[replica].operations[operation]
        return {
          replica,
          ...caseColumns(operation),
          calls: metric.count,
          'ops/sec':
            metric.operationsPerSecond === null
              ? '—'
              : Math.round(metric.operationsPerSecond).toLocaleString('en-US'),
          'avg µs': checkpointMicroseconds(metric.averageNanoseconds),
          'min µs': checkpointMicroseconds(metric.minimumNanoseconds),
          'max µs': checkpointMicroseconds(metric.maximumNanoseconds),
        }
      })
    )
  )
  console.table(
    replicaNames.flatMap((replica) =>
      Object.entries(checkpoint.replicas[replica].management).map(
        ([operation, metric]) => ({
          replica,
          ...caseColumns(operation),
          calls: metric.count,
          'ops/sec':
            metric.operationsPerSecond === null
              ? '—'
              : Math.round(metric.operationsPerSecond).toLocaleString('en-US'),
          'avg µs': checkpointMicroseconds(metric.averageNanoseconds),
        })
      )
    )
  )
  console.log('Sequencer memory usage')
  const memory = memoryUnit([checkpoint.runtimeMemory.bytes])
  console.table([
    {
      [`estimated memory ${memory.label}`]: memory.format(
        checkpoint.runtimeMemory.bytes
      ),
    },
  ])
  console.log('Exported Sequence representation')
  console.table(
    replicaNames.map((replica) => {
      const observed = checkpoint.replicas[replica]
      return {
        replica,
        'projected Strips': observed.strips.stripCount,
        'retained insertions': observed.strips.retainedDeltaCount,
        Frames: observed.strips.frameCount,
        'avg Strip Frames':
          observed.strips.averageStripLength?.toFixed(3) ?? '—',
        'min Strip Frames': observed.strips.minimumStripLength ?? '—',
        'max Strip Frames': observed.strips.maximumStripLength ?? '—',
        'estimated memory bytes': observed.memory.bytes,
        'memory B/Strip': observed.memory.bytesPerStrip?.toFixed(3) ?? '—',
        'memory B/Frame': observed.memory.bytesPerFrame?.toFixed(3) ?? '—',
      }
    })
  )
  console.log('Disk usage (serialized Sequence)')
  console.table(
    replicaNames.map((replica) => ({
      replica,
      'sequence bytes': checkpoint.replicas[replica].storage.sequenceBytes,
      'disk B/Strip':
        checkpoint.replicas[replica].storage.bytesPerStrip?.toFixed(3) ?? '—',
      'disk B/Frame':
        checkpoint.replicas[replica].storage.bytesPerFrame?.toFixed(3) ?? '—',
    }))
  )
}
/** Initializes the two-peer workload, independent model and metric accumulators. */
const makeRuntime = (
  name: ReplicaName,
  state: Projection<'list' | 'text', number>,
  workloadSeed: number,
  actorId: number,
  peerActorId: number
): Runtime => ({
  name,
  actorId,
  peerActorId,
  state,
  peer: new PeerProjection<'list' | 'text', number>({
    mode: state.mode,
    actorID: peerActorId,
    trustedSequence: state.sequence(),
  }),
  strips: new StripIndex(),
  random: new Random(workloadSeed),
  nextStripId: 1,
  metrics: new OperationAccumulator(),
  gossip: new GossipAccumulator(),
  lastCheckpointEdits: 0,
  space: {
    scaleUp: new SpaceAccumulator(),
    scaleDown: new SpaceAccumulator(),
    fullLifecycle: new SpaceAccumulator(),
  },
})
/** Captures per-direction and whole-lifecycle totals before native handles are released. */
const finishRuntime = (runtime: Runtime): ReplicaRunResult => ({
  operations: {
    scaleUp: runtime.metrics.snapshot('scaleUp'),
    scaleDown: runtime.metrics.snapshot('scaleDown'),
    fullLifecycle: runtime.metrics.snapshot('fullLifecycle'),
  },
  spaceAverages: {
    scaleUp: runtime.space.scaleUp.snapshot(),
    scaleDown: runtime.space.scaleDown.snapshot(),
    fullLifecycle: runtime.space.fullLifecycle.snapshot(),
  },
})
/** Runs one seeded growth/shrink history and records the requested exact scales. */
async function runOneLifecycle(
  run: number,
  runSeed: number,
  config: BenchmarkConfig,
  reportProgress: boolean
): Promise<RunResult> {
  const [initializationA, stateA] = managementMetric(() => {
    const projection = createReplica(1, undefined, config.mode)
    return projection
  })
  const workloadSeed = deriveSeed(runSeed, 'shared-replica-workload')
  const runtime = makeRuntime('A', stateA, workloadSeed, 1, 2)
  watch(runtime.state)
  watch(runtime.peer)
  runtime.state.merge(runtime.peer.sequence())
  synchronize(runtime.state, runtime.peer, runtime.gossip.observe)
  const checkpoints: Array<CheckpointResult> = []
  const checkpointSet = new Set(config.checkpoints)
  const record = async (direction: Direction): Promise<void> => {
    const checkpoint = await takeCheckpoint(run, direction, runtime)
    checkpoints.push(checkpoint)
    if (reportProgress) printCheckpoint(checkpoint)
  }
  while (runtime.strips.count < config.maximumStripCount) {
    runScaleUpStep(runtime, config)
    if (checkpointSet.has(runtime.strips.count)) await record('up')
  }
  while (runtime.strips.count > 0) {
    runScaleDownStep(runtime, config)
    if (checkpointSet.has(runtime.strips.count)) await record('down')
  }
  resultSink = undefined
  ;[runtime.state.destroy(), runtime.peer.destroy()]
  return {
    run,
    seed: formatSeed(runSeed),
    initialization: {
      A: initializationA,
    },
    checkpoints,
    replicas: {
      A: finishRuntime(runtime),
    },
  }
}
/** Warms the package, Projection methods, JIT paths, arrays, and timer code. */
export async function warmUp(config: BenchmarkConfig): Promise<void> {
  if (config.warmupCycles === 0) return
  const state = createReplica(3, undefined, config.mode)
  const runtime = makeRuntime(
    'A',
    state,
    deriveSeed(seedFromString(config.baseSeed), 'warmup'),
    3,
    4
  )
  watch(runtime.state)
  watch(runtime.peer)
  runtime.state.merge(runtime.peer.sequence())
  synchronize(runtime.state, runtime.peer, runtime.gossip.observe)
  // Warm only the continuously measured operation paths. Running a hidden
  // lifecycle here also performs checkpoint sequences, restarts,
  // serialization, and forced JS process garbage collection, which is not warmup work.
  for (let cycle = 0; cycle < config.warmupCycles; cycle++)
    runScaleUpStep(runtime, config)
  for (let cycle = 0; cycle < config.warmupCycles; cycle++)
    runScaleDownStep(runtime, config)
  resultSink = undefined
  ;[runtime.state.destroy(), runtime.peer.destroy()]
}
/** Runs one measured Replica and its continuously synchronized peer. */
export async function runLifecycles(
  config: BenchmarkConfig
): Promise<Array<RunResult>> {
  const results: Array<RunResult> = []
  const baseSeed = seedFromString(config.baseSeed)
  for (let run = 0; run < config.runs; run++) {
    resetRuntime()
    await warmUp(config)
    results.push(
      await runOneLifecycle(
        run,
        deriveSeed(baseSeed, `run:${run}`),
        config,
        true
      )
    )
  }
  return results
}
/** Pools actual call counts while retaining independent run means and dispersion. */
export function aggregateRuns(
  runs: Array<RunResult>
): BenchmarkReport['aggregates'] {
  const replicaNames: Array<ReplicaName> = ['A']
  const scopes: Array<MetricScope> = ['scaleUp', 'scaleDown', 'fullLifecycle']
  return Object.fromEntries(
    replicaNames.map((replicaName) => [
      replicaName,
      Object.fromEntries(
        scopes.map((scope) => [
          scope,
          Object.fromEntries(
            aggregate_names.map((operationName) => {
              const samples = runs
                .map((run) => {
                  if (operationName.includes('.'))
                    return {
                      run: run.run,
                      metric:
                        run.replicas[replicaName].operations[scope][
                          operationName as OperationName
                        ],
                    }
                  const metric = new MetricAccumulator()
                  for (const checkpoint of run.checkpoints)
                    if (
                      scope === 'fullLifecycle' ||
                      checkpoint.direction ===
                        (scope === 'scaleUp' ? 'up' : 'down')
                    )
                      metric.add(
                        checkpoint.replicas[replicaName].management[
                          operationName as ManagementName
                        ].totalNanoseconds
                      )
                  if (operationName === 'create' && scope !== 'scaleDown')
                    metric.add(run.initialization[replicaName].totalNanoseconds)
                  return { run: run.run, metric: metric.snapshot() }
                })
                .filter((sample) => sample.metric.averageNanoseconds !== null)
              const ordered = samples
                .map((sample) => ({
                  run: sample.run,
                  averageNanoseconds: sample.metric.averageNanoseconds!,
                }))
                .sort(
                  (left, right) =>
                    left.averageNanoseconds - right.averageNanoseconds
                )
              const count = ordered.length
              const mean =
                count === 0
                  ? null
                  : ordered.reduce(
                      (sum, sample) => sum + sample.averageNanoseconds,
                      0
                    ) / count
              const median =
                count === 0
                  ? null
                  : count % 2 === 1
                    ? ordered[(count - 1) / 2].averageNanoseconds
                    : (ordered[count / 2 - 1].averageNanoseconds +
                        ordered[count / 2].averageNanoseconds) /
                      2
              // Management is sampled at checkpoints; continuous operations retain all calls.
              const totalSampleCount = samples.reduce(
                (sum, sample) => sum + sample.metric.count,
                0
              )
              const totalNanoseconds = samples.reduce(
                (sum, sample) => sum + sample.metric.totalNanoseconds,
                0
              )
              return [
                operationName,
                {
                  runCount: count,
                  totalSampleCount,
                  totalNanoseconds,
                  sampleWeightedAverageNanoseconds:
                    totalSampleCount === 0
                      ? null
                      : totalNanoseconds / totalSampleCount,
                  sampleWeightedOperationsPerSecond:
                    totalNanoseconds === 0
                      ? null
                      : (1000000000 * totalSampleCount) / totalNanoseconds,
                  meanRunAverageNanoseconds: mean,
                  medianRunAverageNanoseconds: median,
                  standardDeviationNanoseconds:
                    mean === null
                      ? null
                      : Math.sqrt(
                          ordered.reduce(
                            (sum, sample) =>
                              sum + (sample.averageNanoseconds - mean) ** 2,
                            0
                          ) / count
                        ),
                  minimumRun: ordered[0] ?? null,
                  maximumRun: ordered[count - 1] ?? null,
                },
              ]
            })
          ),
        ])
      ),
    ])
  ) as BenchmarkReport['aggregates']
}
/** Runs warmed lifecycles and records how every timing and footprint metric is interpreted. */
export async function runBenchmark(
  config: BenchmarkConfig
): Promise<BenchmarkReport> {
  console.log(
    'Warming TypeScript API (' +
      config.warmupCycles.toLocaleString('en-US') +
      ' cycles)...'
  )
  const runs = await runLifecycles(config)
  return {
    schemaVersion: 5,
    ...runSource(),
    environment: {
      node: process.versions.node,
      v8: process.versions.v8,
      platform: platform(),
      architecture: arch(),
      cpu: cpus()[0]?.model ?? 'Unknown CPU',
    },
    config,
    methodology: {
      implementation: 'TypeScript Projection class public API',
      timer: 'process.hrtime.bigint',
      stripCount:
        'Scale is the number of visible logical Strips maintained by the benchmark model. Every mutation targets a complete Strip boundary.',
      ingest:
        'The workload has two peers editing the same document. Every local Gossip is applied by the receiver and every acknowledgement returned by apply is gossiped back to the sender. apply.random times only the measured peer applying the remote replacement Gossip.',
      average:
        'Operation averages are calculated directly from count and total measured nanoseconds; checkpoint averages are never averaged together.',
      memory:
        "At each checkpoint the measured Projection exports one compacted Sequence, both peers are destroyed, and both resume from that same Sequence. Memory is sampled after hydration in the measured peer's isolated runtime, excluding its peer. Each run starts fresh and warms independently. Memory includes live native allocations and eight bytes per JS array slot, including Footage arrays, counted once each. Referenced application data, unused WASM capacity, JS array headers, hidden backing capacity, compiled code and JS engine bookkeeping are excluded. Observation occurs outside API timings after optional JS process garbage collection. Exported representation estimates and process observations remain separate.",
      storage:
        'Sequence sizes include V8 serialization, JSON, MessagePack, and level-nine gzip of each transport encoding. MessagePack preserves binary Cues; JSON serializes typed arrays directly. Encoding is outside API timings.',
    },
    runs,
    aggregates: aggregateRuns(runs),
    spaceAggregates: {
      A: Object.fromEntries(
        (['scaleUp', 'scaleDown', 'fullLifecycle'] as const).map((scope) => {
          const space = new SpaceAccumulator()
          for (const run of runs)
            for (const checkpoint of run.checkpoints)
              if (
                scope === 'fullLifecycle' ||
                checkpoint.direction === (scope === 'scaleUp' ? 'up' : 'down')
              ) {
                const observed = checkpoint.replicas.A
                space.add(
                  observed.memory.bytes,
                  observed.storage.sequenceBytes,
                  observed.strips.stripCount,
                  observed.strips.frameCount
                )
              }
          return [scope, space.snapshot()]
        })
      ) as BenchmarkReport['spaceAggregates']['A'],
    },
  }
}
void resultSink
