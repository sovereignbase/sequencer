import { createFootage } from '../.shared/footage.ts'
import { watch, assertAccepted } from '../.shared/transport.ts'
/** Isolated public-API bursts; fixture generation, serialization and observation are untimed. */
import { caseColumns } from '../.shared/report.ts'
import { runSource } from '../.shared/readme.ts'
import { memoryUnit } from '../.shared/units.ts'
import { arch, cpus, platform } from 'node:os'
import type { Gossip, Sequence } from '../../dist/index.js'
import {
  Projection,
  PeerProjection,
  measureRuntimeMemory,
  resetRuntime,
} from '../.shared/runtime.ts'
import { deriveSeed, Random, seedFromString } from '../.shared/support.ts'
import { measureProcessMemory, measureSpace } from '../.shared/space.ts'
import { sequenceCounts, sequenceMetadata } from '../.shared/sequence.ts'
import type {
  BenchmarkConfig,
  BenchmarkReport,
  MetricResult,
  RuntimeMemoryResult,
} from '../.shared/types.ts'
/** Positional reads/writes and distinct fresh or duplicate remote operations. */
export const throughputCases = [
  'apply.duplicate',
  'apply.duplicateRemove',
  'apply.duplicateReplace',
  'apply.insert',
  'apply.remove',
  'apply.replace',
  'create.empty',
  'create.sequence',
  'insert.head',
  'insert.middle',
  'insert.random',
  'insert.sameIndex',
  'insert.tail',
  'length',
  'merge.duplicate',
  'merge.insert',
  'remove.head',
  'remove.middle',
  'remove.random',
  'remove.sameIndex',
  'remove.tail',
  'replace.head',
  'replace.middle',
  'replace.random',
  'replace.sameIndex',
  'replace.tail',
  'retire',
  'sequence',
  'frame.head',
  'frame.middle',
  'frame.random',
  'frame.sameIndex',
  'frame.tail',
  'footage',
  'footage.head',
  'footage.middle',
  'footage.random',
  'footage.sameIndex',
  'footage.tail',
] as const
/** Method and fixture variant selecting one independent burst. */
export type ThroughputCase = (typeof throughputCases)[number]
/** Isolated library memory, exported representation, and shared-process observations. */
type Observation = ReturnType<typeof measureSpace> & {
  runtimeMemory: RuntimeMemoryResult
  stripCount: number
  frameCount: number
  retainedInsertionCount: number
  processMemory: ReturnType<typeof measureProcessMemory>
}
/** One measured burst with untimed state observations on either side. */
export type ThroughputSample = {
  run: number
  initialStripCount: number
  operation: ThroughputCase
  metric: MetricResult
  before: Observation
  after: Observation
}
/** Reproducible fixture configuration, raw samples and call-weighted timings. */
export type ThroughputReport = {
  schemaVersion: 4
  settings: { applicationValidation: false; attachments: false; batchFor: null }
  suite: 'throughput'
  generatedAt: string
  run?: string
  environment: BenchmarkReport['environment']
  config: BenchmarkConfig
  samples: Array<ThroughputSample>
  aggregates: Array<{
    initialStripCount: number
    operation: ThroughputCase
    metric: MetricResult
  }>
}
/** Retains the last API result so measured work remains observable. */
const lastPackets = new WeakMap<object, unknown>()
let resultSink: unknown
/** Builds workload Strips; consecutive appends may coalesce into fewer native roots. */
function initialSequence(
  count: number,
  random: Random,
  config: BenchmarkConfig
): Sequence<number, 'list' | 'text'> {
  const state = new PeerProjection<'list' | 'text', number>({
    mode: config.mode,
    actorID: 1,
  })
  let last: unknown
  state.addEventListener('gossip', (event) => {
    last = event.detail
  })
  for (let index = 0; index < count; ++index) {
    const length = random.inclusive(
      config.minimumStripFrameLength,
      config.maximumStripFrameLength
    )
    state.insert({
      value: createFootage(config.mode, index, length),
      at: state.length,
    })
  }
  const sequence = state.sequence()
  lastPackets.set(sequence, last)
  state.destroy()
  return sequence
}
/** Prepares independent Footage and pre-authored remote inputs outside timing. */
function prepare(
  operation: ThroughputCase,
  initial: Sequence<number, 'list' | 'text'>,
  random: Random,
  config: BenchmarkConfig
) {
  const snapshot = structuredClone(initial)
  const state = new Projection<'list' | 'text', number>({
    mode: config.mode,
    actorID: 1,
    trustedSequence: snapshot,
  })
  watch(state)
  const fixedIndex = Math.floor(state.length / 2)
  const inserting =
    operation.startsWith('insert.') ||
    operation === 'apply.insert' ||
    operation === 'merge.insert'
  const replacing =
    operation.startsWith('replace.') ||
    operation === 'apply.replace' ||
    operation === 'apply.duplicateReplace'
  const removing =
    operation.startsWith('remove.') || operation === 'apply.remove'
  // Removal consumes the fixture; a fixed midpoint runs out before head or tail does.
  const limit = removing
    ? Math.min(
        config.maximumCalls,
        state.length - (operation === 'remove.sameIndex' ? fixedIndex : 0)
      )
    : config.maximumCalls
  const rangeLength = Math.min(config.maximumStripFrameLength, state.length)
  const fixedRangeStart = Math.floor((state.length - rangeLength) / 2)
  const payloads =
    inserting || replacing
      ? Array.from({ length: config.maximumCalls }, (_, index) =>
          createFootage(
            config.mode,
            index,
            replacing
              ? 1
              : random.inclusive(
                  config.minimumStripFrameLength,
                  config.maximumStripFrameLength
                )
          )
        )
      : []
  // Prepare entropy outside timing; mutations map fractions to the live length.
  const positions = operation.endsWith('.random')
    ? Array.from({ length: config.maximumCalls }, () =>
        operation === 'frame.random'
          ? random.integer(state.length)
          : random.nextUint32() / 4294967296
      )
    : []
  const updates: unknown[] = [],
    merges: Sequence<number, 'list' | 'text'>[] = []
  const empty: Sequence<number, 'list' | 'text'> = [
    snapshot[0],
    Uint8Array.of(3, 0, 0),
    config.mode === 'text' ? '' : [],
  ]
  if (operation === 'merge.insert') {
    for (const payload of payloads) {
      const sender = new PeerProjection<'list' | 'text', number>({
        mode: config.mode,
        actorID: 2,
        trustedSequence: empty,
      })
      sender.insert({ value: payload, at: 0 })
      merges.push(sender.sequence())
      sender.destroy()
    }
  } else if (
    [
      'apply.insert',
      'apply.remove',
      'apply.replace',
      'apply.duplicateRemove',
      'apply.duplicateReplace',
    ].includes(operation)
  ) {
    const sender = new PeerProjection<'list' | 'text', number>({
        mode: config.mode,
        actorID: 2,
        trustedSequence: snapshot,
      }),
      channel = watch(sender)
    const count = operation.startsWith('apply.duplicate') ? 1 : limit
    for (let index = 0; index < count; ++index) {
      const at = sender.length - 1
      if (operation === 'apply.remove' || operation === 'apply.duplicateRemove')
        sender.remove({ start: at, end: at + 1 })
      else if (
        operation === 'apply.replace' ||
        operation === 'apply.duplicateReplace'
      )
        sender.replace({ value: payloads[index], start: at, end: at + 1 })
      else sender.insert({ value: payloads[index], at: sender.length })
      updates.push(...channel.outgoing.splice(0))
    }
    sender.destroy()
    if (operation.startsWith('apply.duplicate')) state.apply(updates[0])
  } else if (operation === 'apply.duplicate')
    updates.push(lastPackets.get(initial))
  else if (operation === 'merge.duplicate') merges.push(snapshot)
  if (operation === 'retire') {
    for (let index = 0; index < config.maximumCalls; ++index) {
      const actor = new PeerProjection<'list' | 'text', number>({
        mode: config.mode,
        actorID: index + 2,
        trustedSequence: empty,
      })
      state.merge(actor.sequence())
      actor.destroy()
    }
  }
  assertAccepted(state)
  watch(state).outgoing.length = 0
  /** Resolves a positional variant against the current visible length. */
  const position = (kind: string, index: number, insertion = false) =>
    kind.endsWith('.head')
      ? 0
      : kind.endsWith('.tail')
        ? state.length - (insertion ? 0 : 1)
        : kind.endsWith('.sameIndex')
          ? fixedIndex
          : kind.endsWith('.random')
            ? kind === 'frame.random'
              ? positions[index]
              : Math.floor(
                  positions[index] * (state.length + (insertion ? 1 : 0))
                )
            : Math.floor(state.length / 2)
  /** Executes the selected public method using inputs already prepared for this index. */
  const call = (index: number): unknown => {
    switch (operation) {
      case 'insert.head':
      case 'insert.tail':
      case 'insert.middle':
      case 'insert.random':
      case 'insert.sameIndex':
        return state.insert({
          value: payloads[index],
          at: position(operation, index, true),
        })
      case 'remove.head':
      case 'remove.tail':
      case 'remove.middle':
      case 'remove.random':
      case 'remove.sameIndex': {
        const at = position(operation, index)
        return state.remove({ start: at, end: at + 1 })
      }
      case 'replace.head':
      case 'replace.tail':
      case 'replace.middle':
      case 'replace.random':
      case 'replace.sameIndex': {
        const at = position(operation, index)
        return state.replace({ value: payloads[index], start: at, end: at + 1 })
      }
      case 'frame.head':
      case 'frame.tail':
      case 'frame.middle':
      case 'frame.random':
      case 'frame.sameIndex':
        return state.frame({ at: position(operation, index) })
      case 'footage.head':
      case 'footage.tail':
      case 'footage.middle':
      case 'footage.random':
      case 'footage.sameIndex': {
        const lastStart = state.length - rangeLength
        const at =
          operation === 'footage.head'
            ? 0
            : operation === 'footage.tail'
              ? lastStart
              : operation === 'footage.random'
                ? Math.floor(positions[index] * (lastStart + 1))
                : fixedRangeStart
        return state.footage({
          inclusiveStart: at,
          exclusiveEnd: at + rangeLength,
        })
      }
      case 'footage':
        return state.footage()
      case 'length':
        return state.length
      case 'sequence':
        return state.sequence()
      case 'create.sequence': {
        const created = new PeerProjection<'list' | 'text', number>({
          mode: config.mode,
          actorID: 1,
          trustedSequence: snapshot,
        })
        return created
      }
      case 'create.empty': {
        const created = new PeerProjection<'list' | 'text', number>({
          mode: config.mode,
          actorID: 1,
        })
        return created
      }
      case 'apply.insert':
      case 'apply.remove':
      case 'apply.replace':
        return state.apply(updates[index])
      case 'merge.insert':
        return state.merge(merges[index])
      case 'apply.duplicate':
      case 'apply.duplicateRemove':
      case 'apply.duplicateReplace':
        return state.apply(updates[0])
      case 'merge.duplicate':
        return state.merge(merges[0])
      case 'retire':
        return state.retire(index + 2)
    }
  }
  return { state, call, payloads, limit, inserting, removing, rangeLength }
}
/** Collects fixture garbage when --expose-gc is available, outside measured bursts. */
async function collectGarbage(): Promise<void> {
  const gc = (
    globalThis as typeof globalThis & {
      gc?: () => void
    }
  ).gc
  gc?.()
  await new Promise<void>((resolve) => setImmediate(resolve))
  gc?.()
}
/** Measures exported state without charging the API burst for serialization or metadata inspection. */
function observe(state: Projection<'list' | 'text', number>): Observation {
  const sequence = state.sequence()
  const words = sequence[1]
  const { stripCount, retainedInsertionCount } = sequenceCounts(words)
  return {
    stripCount,
    frameCount: state.length,
    retainedInsertionCount,
    ...measureSpace(sequence, stripCount, state.length),
    runtimeMemory: measureRuntimeMemory(state.mode === 'text'),
    processMemory: measureProcessMemory(),
  }
}
/** Time the entire API-call loop; setup, snapshots, serialization and reporting are outside it. */
function burst(
  work: ReturnType<typeof prepare>,
  config: BenchmarkConfig
): MetricResult {
  let count = 0
  const limit = work.limit
  const start = process.hrtime.bigint()
  const duration = BigInt(config.burstMilliseconds) * 1000000n
  while (count < limit) {
    resultSink = work.call(count++)
    // Amortize clock overhead across 64 calls; a slow final batch may exceed the requested duration.
    if (count % 64 === 0 && process.hrtime.bigint() - start >= duration) break
  }
  const totalNanoseconds = Number(process.hrtime.bigint() - start)
  const averageNanoseconds = totalNanoseconds / count
  return {
    count,
    totalNanoseconds,
    averageNanoseconds,
    operationsPerSecond: 1000000000 / averageNanoseconds,
    // Batch timing does not measure individual-call extrema.
    minimumNanoseconds: null,
    maximumNanoseconds: null,
  }
}
/** Runs independent warmed fixtures and pools elapsed time over actual call counts. */
export async function runThroughput(
  config: BenchmarkConfig
): Promise<ThroughputReport> {
  const samples: Array<ThroughputSample> = []
  const seed = seedFromString(config.baseSeed)
  for (let run = 0; run < config.runs; ++run) {
    for (const size of config.checkpoints) {
      const initial = initialSequence(
        size,
        new Random(deriveSeed(seed, `run:${run}:size:${size}`)),
        config
      )
      console.log(
        `\nRun ${run + 1} | throughput | ${size.toLocaleString('en-US')} initial Strips`
      )
      for (const operation of throughputCases) {
        resetRuntime()
        const caseSeed = deriveSeed(
          seed,
          `run:${run}:size:${size}:${operation}`
        )
        if (config.warmupCycles > 0) {
          const warmup = {
            ...config,
            maximumCalls: Math.min(config.maximumCalls, config.warmupCycles),
          }
          const work = prepare(operation, initial, new Random(caseSeed), warmup)
          burst(work, warmup)
          resultSink = undefined
          work.state.destroy()
        }
        // Rebuild measured state after warmup so its mutations cannot change starting scale.
        const work = prepare(operation, initial, new Random(caseSeed), config)
        await collectGarbage()
        const before = observe(work.state)
        const metric = burst(work, config)
        assertAccepted(work.state)
        // Validate visible effects after timing, distinguishing fresh and duplicate operations.
        const expected =
          before.frameCount +
          (work.inserting
            ? work.payloads
                .slice(0, metric.count)
                .reduce((sum, payload) => sum + payload.length, 0)
            : work.removing
              ? -metric.count
              : 0)
        if (work.state.length !== expected)
          throw new TypeError(
            `Throughput ${operation} changed the expected Frame count.`
          )
        if (
          operation === 'apply.replace' &&
          work.state.frame({ at: before.frameCount - 1 }) !==
            (config.mode === 'text'
              ? String.fromCharCode(33 + ((metric.count - 1) % 60000))
              : metric.count - 1)
        )
          throw new TypeError('Throughput replacement was not materialized.')
        if (
          operation.startsWith('footage.') &&
          (resultSink as number[]).length !== work.rangeLength
        )
          throw new TypeError(
            'Throughput range returned the wrong Frame count.'
          )
        resultSink = undefined
        await collectGarbage()
        samples.push({
          run,
          initialStripCount: size,
          operation,
          metric,
          before,
          after: observe(work.state),
        })
        work.state.destroy()
      }
      printCheckpoint(
        samples.filter(
          (sample) => sample.run === run && sample.initialStripCount === size
        )
      )
    }
  }
  samples.sort(
    (left, right) =>
      left.operation.localeCompare(right.operation) ||
      left.initialStripCount - right.initialStripCount ||
      left.run - right.run
  )
  // Bursts can stop at different counts; pool elapsed time and calls rather than rates.
  const aggregates = throughputCases.flatMap((operation) =>
    config.checkpoints.map((initialStripCount) => {
      const metrics = samples
        .filter(
          (sample) =>
            sample.initialStripCount === initialStripCount &&
            sample.operation === operation
        )
        .map((sample) => sample.metric)
      const count = metrics.reduce((sum, metric) => sum + metric.count, 0)
      const totalNanoseconds = metrics.reduce(
        (sum, metric) => sum + metric.totalNanoseconds,
        0
      )
      return {
        initialStripCount,
        operation,
        metric: {
          count,
          totalNanoseconds,
          averageNanoseconds: totalNanoseconds / count,
          operationsPerSecond: (1000000000 * count) / totalNanoseconds,
          minimumNanoseconds: null,
          maximumNanoseconds: null,
        },
      }
    })
  )
  console.log('\nAggregate throughput (all runs, weighted by call count)')
  console.table(
    aggregates.map(({ initialStripCount, operation, metric }) => ({
      'initial Strips': initialStripCount,
      ...caseColumns(operation),
      calls: metric.count,
      'ops/sec': Math.round(metric.operationsPerSecond!).toLocaleString(
        'en-US'
      ),
      'avg µs': (metric.averageNanoseconds! / 1000).toFixed(3),
    }))
  )
  return {
    schemaVersion: 4,
    settings: {
      applicationValidation: false,
      attachments: false,
      batchFor: null,
    },
    suite: 'throughput',
    ...runSource(),
    config,
    environment: {
      node: process.versions.node,
      v8: process.versions.v8,
      platform: platform(),
      architecture: arch(),
      cpu: cpus()[0]?.model ?? 'Unknown CPU',
    },
    samples,
    aggregates,
  }
}
/** Separates per-burst timing, representation estimates and shared-process memory. */
function printCheckpoint(samples: Array<ThroughputSample>): void {
  console.table(
    samples.map(({ operation, metric, before, after }) => ({
      ...caseColumns(operation),
      calls: metric.count,
      'ops/sec': Math.round(metric.operationsPerSecond!).toLocaleString(
        'en-US'
      ),
      'avg µs': (metric.averageNanoseconds! / 1000).toFixed(3),
      'initial Frames': before.frameCount,
      'final Frames': after.frameCount,
    }))
  )
  console.log('Memory usage')
  const memory = memoryUnit(
    samples.flatMap(({ before, after }) => [
      before.runtimeMemory.bytes,
      after.runtimeMemory.bytes,
    ])
  )
  console.table(
    samples.map(({ operation, before, after }) => ({
      ...caseColumns(operation),
      'visible Strips': after.stripCount,
      [`initial Sequencer ${memory.label}`]: memory.format(
        before.runtimeMemory.bytes
      ),
      [`final Sequencer ${memory.label}`]: memory.format(
        after.runtimeMemory.bytes
      ),
    }))
  )
  console.log('Disk usage (serialized Sequence)')
  console.table(
    samples.map(({ operation, before, after }) => ({
      ...caseColumns(operation),
      'retained insertions': after.retainedInsertionCount,
      'initial sequence bytes': before.storage.sequenceBytes,
      'final sequence bytes': after.storage.sequenceBytes,
      'disk B/Frame': after.storage.bytesPerFrame?.toFixed(3) ?? '—',
    }))
  )
}
