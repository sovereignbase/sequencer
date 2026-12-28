import { watch, assertAccepted } from '../../../.shared/transport.ts'
/** Optional range metadata through the same public editing and persistence API. */
import { strict as assert } from 'node:assert'
import { arch, cpus, platform } from 'node:os'
import { gzipSync } from 'node:zlib'
import { encode } from '@msgpack/msgpack'
import {
  Projection,
  resetRuntime,
  measureRuntimeMemory,
} from '../../../.shared/runtime.ts'
import { render } from './report.ts'
import { writeReportFiles } from '../../../.shared/report.ts'
import {
  runSource,
  updateReadme,
  reportLink,
  type RunSource,
} from '../../../.shared/readme.ts'
type Mode = 'disabled' | 'enabled' | 'single.range' | 'ranges'
type Operation =
  | 'insert'
  | 'replace'
  | 'remove'
  | 'apply'
  | 'sequence'
  | 'project'
  | 'project.empty'
  | 'attachments'
  | 'frame.attached'
  | 'footage.attached'
export type Report = RunSource & {
  settings: {
    applicationValidation: false
    attachments: 'per-case'
    batchFor: null
  }
  environment: string
  runs: number
  samples: {
    run: number
    size: number
    mode: Mode
    operation: Operation
    calls: number
    milliseconds: number
  }[]
  space: {
    run: number
    size: number
    mode: Mode
    estimatedBytes: number
    snapshotBytes: number
    snapshotGzipBytes: number
    updateBytes: number
  }[]
}
let observed: unknown
/** One contiguous text payload; metadata varies independently of its values. */
function fixture(size: number, mode: Mode) {
  const p = new Projection<'text', string, number>({
    mode: 'text',
    actorID: 1,
    trustedSequence: undefined,
    ...(mode === 'disabled' ? {} : { attachments: { inheritance: false } }),
  })
  for (let start = 0; start < size; start += 32)
    p.insert({
      value: 'x'.repeat(Math.min(32, size - start)),
      at: start,
      attachment:
        mode === 'single.range' || (mode === 'ranges' && start % 64 === 0)
          ? 1
          : undefined,
    })
  return p
}
/** Preparation and destruction stay outside API timing for every mode. */
function measure(
  size: number,
  mode: Mode,
  operation: Operation,
  minimum: number
) {
  const source = fixture(size, mode),
    snapshot = source.sequence()
  let update: unknown
  if (operation === 'apply') {
    const channel = watch(source)
    source.insert({
      value: 'y',
      at: size,
      attachment: mode === 'single.range' || mode === 'ranges' ? 2 : undefined,
    })
    update = channel.outgoing.splice(0)[0]
  }
  let calls = 0,
    milliseconds = 0
  const readonly =
    operation === 'sequence' ||
    operation === 'attachments' ||
    operation === 'frame.attached' ||
    operation.startsWith('footage.attached')
  do {
    const p = readonly
      ? source
      : new Projection<'text', string, number>({
          mode: 'text',
          actorID: 2,
          trustedSequence: snapshot,
          ...(mode === 'disabled'
            ? {}
            : { attachments: { inheritance: true } }),
        })
    watch(p)
    const start = performance.now()
    switch (operation) {
      case 'insert':
        observed = p.insert({
          value: 'z',
          at: size,
          attachment:
            mode === 'single.range' || mode === 'ranges' ? 3 : undefined,
        })
        break
      case 'replace':
        observed = p.replace({
          value: 'z',
          start: size >>> 1,
          end: (size >>> 1) + 1,
          attachment:
            mode === 'single.range' || mode === 'ranges' ? 3 : undefined,
        })
        break
      case 'remove':
        observed = p.remove({ start: size >>> 1, end: (size >>> 1) + 1 })
        break
      case 'apply':
        observed = p.apply(update)
        break
      case 'sequence':
        observed = p.sequence()
        break
      case 'project':
        observed = new Projection<'text', string, number>({
          mode: 'text',
          actorID: 3,
          trustedSequence: snapshot,
        })
        break
      case 'project.empty':
        observed = new Projection<'text', string, number>({
          mode: 'text',
          actorID: 3,
          trustedSequence: undefined,
          ...(mode === 'disabled'
            ? {}
            : { attachments: { inheritance: true } }),
        })
        break
      case 'attachments':
        observed = p.attachments()
        break
      case 'frame.attached':
        observed = p.frame({ at: size >>> 1, withAttachment: true })
        break
      case 'footage.attached':
        observed = p.footage({ withAttachments: true })
        break
    }
    milliseconds += performance.now() - start
    ++calls
    assertAccepted(p)
    if (operation === 'apply' || operation === 'insert')
      assert.equal(p.length, size + 1)
    if (operation === 'remove') assert.equal(p.length, size - 1)
    if (operation === 'replace') assert.equal(p.frame({ at: size >>> 1 }), 'z')
    if (operation === 'project' || operation === 'project.empty')
      (observed as InstanceType<typeof Projection>).destroy()
    if (!readonly) p.destroy()
  } while (milliseconds < minimum && calls < 8192)
  source.destroy()
  return { calls, milliseconds }
}
let runs = 3,
  sizes = [100, 6000],
  output: string | null = 'benchmark/.results/additional/text/attachments.json'
const args = process.argv.slice(2)
for (let i = 0; i < args.length; ++i) {
  if (args[i] === '--runs') runs = Number(args[++i])
  else if (args[i] === '--sizes') sizes = args[++i].split(',').map(Number)
  else if (args[i] === '--output') output = args[++i]
  else if (args[i] === '--no-output') output = null
  else throw new TypeError(`Unknown attachment benchmark option: ${args[i]}`)
}
if (
  !Number.isInteger(runs) ||
  runs < 1 ||
  !sizes.length ||
  sizes.some((n) => !Number.isInteger(n) || n < 2 || n > 1000000)
)
  throw new RangeError(
    'Runs must be positive; sizes must be integers in 2..1000000.'
  )
const report: Report = {
  ...runSource(),
  settings: {
    applicationValidation: false,
    attachments: 'per-case',
    batchFor: null,
  },
  runs,
  environment: `Node ${process.versions.node}, V8 ${process.versions.v8}, ${platform()} ${arch()}, ${cpus()[0]?.model ?? 'unknown CPU'}`,
  samples: [],
  space: [],
}
for (let run = 1; run <= runs; ++run)
  for (const size of sizes) {
    const modes: Mode[] = ['disabled', 'enabled', 'single.range', 'ranges']
    if (!(run & 1)) modes.reverse()
    for (const mode of modes) {
      resetRuntime()
      const before = measureRuntimeMemory().bytes,
        p = fixture(size, mode)
      const estimatedBytes = measureRuntimeMemory().bytes - before
      const snapshot = p.sequence(),
        bytes = encode(snapshot)
      const copy = new Projection<'text', string, number>({
        mode: 'text',
        actorID: 2,
        trustedSequence: snapshot,
      })
      assert.deepEqual(copy.footage(), p.footage())
      assert.deepEqual(copy.attachments(), p.attachments())
      copy.destroy()
      const channel = watch(p)
      p.insert({
        value: 'y',
        at: size,
        attachment:
          mode === 'single.range' || mode === 'ranges' ? 2 : undefined,
      })
      const update = channel.outgoing.splice(0)[0]
      report.space.push({
        run,
        size,
        mode,
        estimatedBytes,
        snapshotBytes: bytes.length,
        snapshotGzipBytes: gzipSync(bytes, { level: 9 }).length,
        updateBytes: encode(update).length,
      })
      p.destroy()
      for (const operation of [
        'insert',
        'replace',
        'remove',
        'apply',
        'sequence',
        'project',
        'project.empty',
        'attachments',
        'frame.attached',
        'footage.attached',
      ] as const) {
        globalThis.gc?.()
        measure(size, mode, operation, 5)
        globalThis.gc?.()
        report.samples.push({
          run,
          size,
          mode,
          operation,
          ...measure(size, mode, operation, 15),
        })
      }
      console.log(`Attachments: run ${run}/${runs}, ${size} Frames, ${mode}`)
    }
  }
const paths = await writeReportFiles(output, report, render(report))
if (paths) {
  await updateReadme(
    'attachments:benchmarks',
    render(report, true) +
      `\n[Full attachment results](${reportLink(paths.markdownPath)}).\n`
  )
  console.log(paths.markdownPath)
}
