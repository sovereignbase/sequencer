/** Large UTF-16 strings and equivalent lists, measured through their native public APIs. */
import { strict as assert } from 'node:assert'
import { arch, cpus, platform } from 'node:os'
import { encode } from '@msgpack/msgpack'
import { gzipSync } from 'node:zlib'
import type { Sequence } from '../../../../dist/index.js'
import {
  Projection,
  PeerProjection,
  resetRuntime,
  measureRuntimeMemory,
} from '../../../.shared/runtime.ts'
import { watch, assertAccepted } from '../../../.shared/transport.ts'
import { writeReportFiles } from '../../../.shared/report.ts'
import { render } from './report.ts'
import { runSource, type RunSource } from '../../../.shared/readme.ts'
import { updateTextReadme } from './readme.ts'

export type Representation = 'list' | 'text'
export type Sample = {
  run: number
  size: number
  representation: Representation
  operation: string
  calls: number
  milliseconds: number
}
export type Report = RunSource & {
  settings: { applicationValidation: false; attachments: false; batchFor: null }
  environment: string
  runs: number
  samples: Sample[]
  space: {
    run: number
    size: number
    representation: Representation
    estimatedBytes: number
    messagePackBytes: number
    gzipBytes: number
    updateMessagePackBytes: number
    updateGzipBytes: number
  }[]
}
const operations = [
  'insert',
  'insert.append',
  'replace',
  'remove',
  'remove.middle',
  'replace.middle',
  'apply',
  'concurrent.apply',
  'merge',
  'project',
  'frame.random',
  'footage.range',
  'footage',
  'sequence',
  'sequence.edited',
  'sequence.masked',
] as const
type Operation = (typeof operations)[number]
type Snapshot = Sequence<string, Representation>
let retained: unknown

/** Payload preparation, transport and verification stay outside the measured interval. */
function prepare(
  operation: Operation,
  mode: Representation,
  text: string,
  input: string | string[],
  snapshot: Snapshot,
  updates: unknown[]
) {
  const empty: Snapshot = [
      snapshot[0],
      Uint8Array.of(3, 0, 0),
      mode === 'text' ? '' : [],
    ],
    state = new Projection<Representation, string>({
      mode,
      actorID: 1,
      trustedSequence: empty,
    }),
    middle = Math.floor(text.length / 2),
    parts = Array.from({ length: 16 }, (_, index) =>
      input.slice(
        index * Math.ceil(text.length / 16),
        (index + 1) * Math.ceil(text.length / 16)
      )
    ),
    positions = Array.from({ length: 256 }, (_, index) => ({
      at: (Math.imul(index, 2654435761) >>> 0) % text.length,
    }))
  let created: Projection<Representation, string> | undefined,
    cursor = 0,
    expectedLength = text.length
  watch(state)
  if (
    ![
      'insert',
      'insert.append',
      'apply',
      'concurrent.apply',
      'merge',
      'project',
    ].includes(operation)
  )
    state.insert({ value: input, at: 0 })
  if (operation === 'sequence.edited') {
    state.remove({ start: middle, end: middle + 1 })
    --expectedLength
  } else if (operation === 'sequence.masked') {
    const silent = new PeerProjection<Representation, string>({
      mode,
      actorID: 2,
      trustedSequence: state.sequence(),
    })
    state.merge(silent.sequence())
    silent.destroy()
    for (let index = 31; index >= 0; --index) {
      const at = index * Math.floor(text.length / 32)
      state.remove({ start: at, end: at + 1 })
    }
    expectedLength -= 32
  }
  watch(state).outgoing.length = 0
  return {
    invoke() {
      switch (operation) {
        case 'insert':
          return state.insert({ value: input, at: 0 })
        case 'insert.append':
          for (const part of parts)
            state.insert({ value: part, at: state.length })
          return
        case 'replace':
          return state.replace({ value: input })
        case 'remove':
          expectedLength = 0
          return state.remove()
        case 'remove.middle':
          expectedLength = text.length - 1
          return state.remove({ start: middle, end: middle + 1 })
        case 'replace.middle':
          return state.replace({
            value: mode === 'text' ? 'y' : ['y'],
            start: middle,
            end: middle + 1,
          })
        case 'apply':
          return state.apply(updates[0])
        case 'concurrent.apply':
          expectedLength = text.length * updates.length
          for (const update of updates) state.apply(update)
          return
        case 'merge':
          return state.merge(snapshot)
        case 'project':
          return (created = new Projection<Representation, string>({
            mode,
            actorID: 3,
            trustedSequence: snapshot,
          }))
        case 'frame.random':
          return state.frame(positions[cursor++ & 255])
        case 'footage.range':
          return state.footage({
            inclusiveStart: middle,
            exclusiveEnd: middle + 32,
          })
        case 'footage':
          return state.footage()
        default:
          return state.sequence()
      }
    },
    finish() {
      assertAccepted(state)
      const visible = created ?? state
      assert.equal(visible.length, expectedLength)
      if (expectedLength) {
        assert.equal(visible.frame(), 'x')
        assert.equal(visible.frame({ at: expectedLength - 1 }), 'x')
      }
      if (operation === 'replace.middle')
        assert.equal(visible.frame({ at: middle }), 'y')
      if (operation === 'footage') assert.deepEqual(retained, input)
      if (operation === 'sequence')
        assert.deepEqual((retained as Snapshot)[2], input)
      if (operation === 'sequence.edited')
        assert.equal((retained as Snapshot)[2].length, text.length - 1)
      if (operation === 'sequence.masked') {
        const footage = (retained as Snapshot)[2]
        assert.equal(footage.length, text.length)
        for (let index = 0; index < 32; ++index)
          assert.equal(
            footage[index * Math.floor(text.length / 32)],
            mode === 'text' ? '\0' : undefined
          )
      }
      created?.destroy()
      state.destroy()
    },
  }
}

/** Repeats read-only calls on one instance; mutating cases receive a fresh fixture each time. */
function measure(
  operation: Operation,
  mode: Representation,
  text: string,
  snapshot: Snapshot,
  empty: Snapshot,
  minimum: number
) {
  const input = mode === 'text' ? text : text.split(''),
    updates: unknown[] = []
  if (operation === 'apply' || operation === 'concurrent.apply')
    for (
      let actorID = 2;
      actorID < (operation === 'apply' ? 3 : 6);
      ++actorID
    ) {
      const source = new PeerProjection<Representation, string>({
          mode,
          actorID,
          trustedSequence: empty,
        }),
        channel = watch(source)
      source.insert({ value: input, at: 0 })
      updates.push(...channel.outgoing.splice(0))
      source.destroy()
    }
  let calls = 0,
    milliseconds = 0
  const readonly =
    operation.startsWith('frame') ||
    operation.startsWith('footage') ||
    operation.startsWith('sequence')
  if (readonly) {
    const work = prepare(operation, mode, text, input, snapshot, updates),
      batch =
        operation === 'frame.random' ||
        operation === 'footage.range' ||
        mode === 'text'
          ? 128
          : 1
    do {
      const start = performance.now()
      for (let i = 0; i < batch; ++i) retained = work.invoke()
      milliseconds += performance.now() - start
      calls += batch
    } while (calls < 131072 && milliseconds < minimum)
    work.finish()
  } else
    do {
      const work = prepare(operation, mode, text, input, snapshot, updates),
        start = performance.now()
      retained = work.invoke()
      milliseconds += performance.now() - start
      ++calls
      work.finish()
    } while (calls < 8192 && milliseconds < minimum)
  return { calls, milliseconds }
}

async function main() {
  let runs = 3,
    sizes = [1024, 65536, 1048576],
    representations: Representation[] = ['list', 'text'],
    output: string | null = 'benchmark/.results/additional/text/large-text.json'
  const args = process.argv.slice(2)
  for (let i = 0; i < args.length; ++i) {
    if (args[i] === '--runs') runs = Number(args[++i])
    else if (args[i] === '--sizes') sizes = args[++i].split(',').map(Number)
    else if (args[i] === '--representations')
      representations = args[++i].split(',') as Representation[]
    else if (args[i] === '--output') output = args[++i]
    else if (args[i] === '--no-output') output = null
    else throw new TypeError(`Unknown text benchmark option: ${args[i]}`)
  }
  if (
    !Number.isInteger(runs) ||
    runs < 1 ||
    !sizes.length ||
    sizes.some(
      (size) => !Number.isInteger(size) || size < 64 || size > 16777216
    ) ||
    !representations.length ||
    representations.some((mode) => mode !== 'list' && mode !== 'text')
  )
    throw new RangeError(
      'Runs must be positive; sizes 64..16777216; modes list or text.'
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
    samples: [],
    space: [],
  }
  for (let run = 1; run <= runs; ++run)
    for (const size of sizes)
      for (const mode of run % 2
        ? representations
        : representations.toReversed()) {
        resetRuntime()
        const text = 'x'.repeat(size),
          input = mode === 'text' ? text : text.split(''),
          source = new PeerProjection<Representation, string>({
            mode,
            actorID: 1,
          })
        const empty = source.sequence()
        source.insert({ value: input, at: 0 })
        const snapshot = source.sequence()
        source.destroy()
        const before = measureRuntimeMemory(true).bytes,
          instance = new Projection<Representation, string>({
            mode,
            actorID: 1,
          }),
          channel = watch(instance)
        instance.insert({ value: input, at: 0 })
        const estimatedBytes = measureRuntimeMemory(true).bytes - before,
          encoded = encode(instance.sequence()),
          encodedUpdate = encode(channel.outgoing[0])
        report.space.push({
          run,
          size,
          representation: mode,
          estimatedBytes,
          messagePackBytes: encoded.byteLength,
          gzipBytes: gzipSync(encoded, { level: 9 }).byteLength,
          updateMessagePackBytes: encodedUpdate.byteLength,
          updateGzipBytes: gzipSync(encodedUpdate, { level: 9 }).byteLength,
        })
        instance.destroy()
        for (const operation of operations) {
          globalThis.gc?.()
          measure(operation, mode, text, snapshot, empty, 10)
          globalThis.gc?.()
          report.samples.push({
            run,
            size,
            representation: mode,
            operation,
            ...measure(operation, mode, text, snapshot, empty, 25),
          })
        }
        console.log(
          `Text benchmark: run ${run}/${runs}, ${size} code units, ${mode}`
        )
      }
  const paths = await writeReportFiles(output, report, render(report))
  if (paths) {
    await updateTextReadme(report, paths.markdownPath)
    console.log(paths.markdownPath)
  }
}
await main()
