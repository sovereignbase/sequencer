/** Measures snapshot compaction while an admitted peer remains unreachable. */
import assert from 'node:assert/strict'
import { parseArgs } from 'node:util'
import { cpus } from 'node:os'
import { encode } from '@msgpack/msgpack'
import {
  Projection,
  PeerProjection,
  resetRuntime,
  measureSnapshotMemory,
} from '../.shared/runtime.ts'
import { sequenceMetadata } from '../.shared/sequence.ts'
import { writeReportFiles } from '../.shared/report.ts'
import { runSource, sourceLine } from '../.shared/readme.ts'
import { formatBytes, formatSeconds } from '../.shared/units.ts'

const { values } = parseArgs({
  options: {
    frames: { type: 'string', default: '10000' },
    runs: { type: 'string', default: '3' },
    output: { type: 'string', default: 'benchmark/.results/compaction.json' },
  },
})
const frames = Number(values.frames),
  runs = Number(values.runs)
assert(Number.isSafeInteger(frames) && frames >= 16 && frames <= 1_000_000)
assert(Number.isSafeInteger(runs) && runs >= 1 && runs <= 100)
const modes = ['list', 'text', 'tuple', 'map', 'value'] as const
const cases = [
  'untouched',
  'whole',
  'partial-root',
  'separate-removals',
  'many-roots',
  'branching-roots',
  'surviving-root',
] as const
const registerCases = [
  'untouched',
  'deleted-history',
  'surviving-history',
] as const
const casesFor = (mode: (typeof modes)[number]) =>
  mode === 'list' || mode === 'text' ? cases : registerCases
const samples = []

for (let run = 0; run < runs; ++run)
  for (const mode of modes)
    for (const workload of casesFor(mode)) {
      globalThis.gc?.()
      resetRuntime()
      const owner = new Projection<typeof mode, string>({ mode, authorID: 1 })
      let restored: Projection<typeof mode, string> | undefined
      try {
        const register = mode !== 'list' && mode !== 'text'
        const slots = mode === 'value' ? 1 : Math.min(frames, 100)
        const roots =
          workload === 'branching-roots'
            ? Math.min(frames, 1000)
            : workload === 'many-roots'
              ? 16
              : workload === 'surviving-root'
                ? 2
                : 1
        const width = Math.ceil(frames / roots)
        if (register) {
          if (mode === 'map')
            for (let at = 0; at < slots; ++at)
              owner.insert({ value: 'x', at: `key:${at}` })
          else
            owner.insert({
              value: mode === 'tuple' ? Array<string>(slots).fill('x') : 'x',
              at: mode === 'value' ? undefined : 0,
            })
        } else
          for (let root = 0; root < roots; ++root)
            owner.insert({
              value:
                mode === 'text'
                  ? 'x'.repeat(width)
                  : Array<string>(width).fill('x'),
              at:
                workload === 'branching-roots'
                  ? (Math.imul(root + 1, 2654435761) >>> 0) % (owner.length + 1)
                  : 0,
            })
        const peer = new PeerProjection<typeof mode, string>({
          mode,
          authorID: 2,
          trustedSequence: owner.sequence(),
        })
        owner.merge(peer.sequence())
        peer.destroy()
        // The Author remains admitted after the peer goes offline. No ACK arrives.
        if (register) {
          if (workload !== 'untouched')
            for (let edit = 0; edit < frames; ++edit)
              owner.replace({
                value: mode === 'tuple' ? ['x'] : 'x',
                end: mode === 'tuple' ? (edit % slots) + 1 : undefined,
                start:
                  mode === 'value'
                    ? undefined
                    : mode === 'map'
                      ? `key:${edit % slots}`
                      : edit % slots,
              })
          if (workload === 'deleted-history') owner.remove()
        } else if (
          workload === 'separate-removals' ||
          workload === 'partial-root'
        ) {
          owner.remove({
            start: Math.floor(owner.length / 4),
            end: Math.floor((owner.length * 3) / 4),
          })
          if (workload === 'separate-removals') owner.remove()
        } else if (workload === 'surviving-root')
          owner.remove({ start: 0, end: width })
        else if (workload !== 'untouched') owner.remove()
        const expected = owner.footage()
        let calls = 0,
          duration = 0
        let snapshot = owner.sequence()
        do {
          const start = performance.now()
          snapshot = owner.sequence()
          duration += performance.now() - start
          ++calls
        } while (duration < 20)
        const metadata = sequenceMetadata(snapshot[1])
        const omitted = new Set(metadata.omittedFootage)
        let projectCalls = 0,
          projectDuration = 0
        do {
          restored?.destroy()
          const start = performance.now()
          restored = new Projection<typeof mode, string>({
            mode,
            authorID: 1,
            trustedSequence: snapshot,
          })
          projectDuration += performance.now() - start
          ++projectCalls
        } while (projectDuration < 20)
        const projectSeconds = projectDuration / projectCalls / 1000
        assert.deepEqual(restored.footage(), expected)
        assert.equal(
          metadata.insertions.some((row) => row[5] < 0),
          workload !== 'untouched',
          'Removal history must remain until the unreachable peer acknowledges it'
        )
        assert(metadata.frontiers.some((row) => row[0] === 2))
        const sample = {
          run,
          mode,
          workload,
          frames: register ? slots : width * roots,
          edits: register && workload !== 'untouched' ? frames : 0,
          projectionLength: owner.length,
          encodedRecords: metadata.encodedRecords,
          positiveRecords: metadata.insertions.filter((row) => row[5] > 0)
            .length,
          negativeRecords: metadata.insertions.filter((row) => row[5] < 0)
            .length,
          cuesBytes: snapshot[1].byteLength,
          footageSlots: metadata.insertions.reduce(
            (count, c, index) =>
              count + (c[5] > 0 && !omitted.has(index) ? c[5] : 0),
            0
          ),
          sequenceBytes: encode(snapshot).byteLength,
          sequenceSeconds: duration / calls / 1000,
          projectSeconds,
          projectionMemoryBytes: measureSnapshotMemory(mode, snapshot).bytes,
        }
        samples.push(sample)
      } finally {
        restored?.destroy()
        owner.destroy()
      }
    }

const report = {
  ...runSource(),
  frames,
  runs,
  applicationValidation: false,
  attachments: false,
  batchFor: null,
  environment: `${process.version}, ${process.platform} ${process.arch}, ${cpus()[0]?.model}`,
  samples,
}
const lines = [
  '# Acknowledgement-free compaction',
  '',
  '| Mode | Workload | Projection length | Footage slots | Cues | MessagePack | Projection memory | sequence() | project |',
  '| :--- | :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |',
]
for (const mode of modes)
  for (const workload of casesFor(mode)) {
    const rows = samples.filter(
      (row) => row.mode === mode && row.workload === workload
    )
    const mean = (key: keyof (typeof rows)[number]) =>
      rows.reduce((sum, row) => sum + Number(row[key]), 0) / rows.length
    lines.push(
      `| ${mode} | ${workload} | ${mean('projectionLength')} | ${mean('footageSlots')} | ${formatBytes(mean('cuesBytes'))} | ${formatBytes(mean('sequenceBytes'))} | ${formatBytes(mean('projectionMemoryBytes'))} | ${formatSeconds(mean('sequenceSeconds'))} | ${formatSeconds(mean('projectSeconds'))} |`
    )
  }
lines.push(
  '',
  `Means of ${runs} runs. List and text start with ${frames} Frames. Tuple and map use at most 100 slots, value uses one, with ${frames} replacements in history cases. Both Authors are registered before disconnection. No peer acknowledgement is delivered.`,
  '',
  'Application validation, attachments and batchFor are disabled. Projection memory estimates include native allocation and array slots. Referenced list values are excluded, retained text code units are included. Timings exclude setup, codecs, assertions and destruction.',
  '',
  sourceLine(report),
  ''
)
const markdown = lines.join('\n')
await writeReportFiles(values.output, report, markdown)
console.log(markdown)
