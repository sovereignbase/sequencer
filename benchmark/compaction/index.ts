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
const modes = ['list', 'text'] as const
const cases = [
  'untouched',
  'whole',
  'partial-root',
  'separate-removals',
  'many-roots',
  'surviving-root',
] as const
const samples = []

for (let run = 0; run < runs; ++run)
  for (const mode of modes)
    for (const workload of cases) {
      globalThis.gc?.()
      resetRuntime()
      const owner = new Projection<typeof mode, string>({ mode, authorID: 1 })
      let restored: Projection<typeof mode, string> | undefined
      try {
        const roots =
          workload === 'many-roots' ? 16 : workload === 'surviving-root' ? 2 : 1
        const width = Math.ceil(frames / roots)
        for (let root = 0; root < roots; ++root)
          owner.insert({
            value:
              mode === 'text'
                ? 'x'.repeat(width)
                : Array<string>(width).fill('x'),
            at: 0,
          })
        const peer = new PeerProjection<typeof mode, string>({
          mode,
          authorID: 2,
          trustedSequence: owner.sequence(),
        })
        owner.merge(peer.sequence())
        peer.destroy()
        // The Author remains admitted after the peer goes offline. No ACK arrives.
        if (workload === 'separate-removals' || workload === 'partial-root') {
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
          frames: width * roots,
          visibleFrames: owner.length,
          positiveRecords: metadata.insertions.filter((row) => row[5] > 0)
            .length,
          negativeRecords: metadata.insertions.filter((row) => row[5] < 0)
            .length,
          cuesBytes: snapshot[1].byteLength,
          footageSlots: snapshot[2].length,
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
  '| Mode | Workload | Visible frames | Footage slots | Cues | MessagePack | Projection memory | sequence() | project |',
  '| :--- | :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |',
]
for (const mode of modes)
  for (const workload of cases) {
    const rows = samples.filter(
      (row) => row.mode === mode && row.workload === workload
    )
    const mean = (key: keyof (typeof rows)[number]) =>
      rows.reduce((sum, row) => sum + Number(row[key]), 0) / rows.length
    lines.push(
      `| ${mode} | ${workload} | ${mean('visibleFrames')} | ${mean('footageSlots')} | ${formatBytes(mean('cuesBytes'))} | ${formatBytes(mean('sequenceBytes'))} | ${formatBytes(mean('projectionMemoryBytes'))} | ${formatSeconds(mean('sequenceSeconds'))} | ${formatSeconds(mean('projectSeconds'))} |`
    )
  }
lines.push(
  '',
  `Means of ${runs} runs with ${frames} initial Frames. Both Authors are registered before disconnection. No peer acknowledgement is delivered.`,
  '',
  'Application validation, attachments and batchFor are disabled. Projection memory estimates include native allocation and array slots. Referenced list values are excluded, retained text code units are included. Timings exclude setup, codecs, assertions and destruction.',
  '',
  sourceLine(report),
  ''
)
const markdown = lines.join('\n')
await writeReportFiles(values.output, report, markdown)
console.log(markdown)
