import { encode, decode } from '@msgpack/msgpack'
import { gzipSync } from 'node:zlib'
import { measure } from './support.ts'
import { memoryUnit } from './units.ts'
import { sourceLine, reportLink, type RunSource } from './readme.ts'
import type { Mode } from '../../dist/index.js'
import type { RuntimeMemoryResult } from './types.ts'
import { writeReportFiles } from './report.ts'
import { updateReadme } from './readme.ts'
import { measureBundles } from './bundle.ts'

/** Raw counters remain additive; rates are derived only when presenting results. */
export type Timing = { count: number; totalNanoseconds: number }
export type GossipObservation = {
  messages: number
  cuesBytes: number
  messagePackBytes: number
  gzipBytes: number
  encode: Timing
  decode: Timing
}
export type SnapshotObservation = {
  cuesBytes: number
  messagePackBytes: number
  gzipBytes: number
  encode: Timing
  decode: Timing
  load: Timing
}
/** A checkpoint separates workload scale, visible values and exported history. */
export type LifecyclePoint = {
  run: number
  phase: 'up' | 'down' | 'history'
  scale: number
  capacity: number | null
  frameCount: number
  retainedInsertions: number
  editsSinceRestart: number
  editing: Record<string, Timing>
  management: Record<string, Timing>
  memory: RuntimeMemoryResult
  sequence: SnapshotObservation
  gossip: GossipObservation
}
/** Shared graph input and table source for all five modes. */
export type LifecycleReport = RunSource & {
  schemaVersion: 1
  suite: 'lifecycle'
  mode: Mode
  scaleUnit: 'visible-strips' | 'visible-entries' | 'edits'
  runs: number
  environment: string
  settings: {
    applicationValidation: false
    attachments: false
    batchFor: null
    acknowledgedCompaction: true
    checkpointRecreation: true
  }
  checkpoints: LifecyclePoint[]
}

export const lifecycleSettings: LifecycleReport['settings'] = {
  applicationValidation: false,
  attachments: false,
  batchFor: null,
  acknowledgedCompaction: true,
  checkpointRecreation: true,
}
const timing = (nanoseconds: number): Timing => ({
  count: 1,
  totalNanoseconds: nanoseconds,
})

/** Codec probes and temporary loaded owners are outside editing API timings. */
export function observeSnapshot(
  snapshot: readonly unknown[],
  create: (decoded: unknown) => { destroy(): void }
): SnapshotObservation {
  const encoded = measure(() => encode(snapshot)),
    decoded = measure(() => decode(encoded.result)),
    loaded = measure(() => create(decode(encoded.result)))
  loaded.result.destroy()
  return {
    cuesBytes: (snapshot[1] as Uint8Array).byteLength,
    messagePackBytes: encoded.result.byteLength,
    gzipBytes: gzipSync(encoded.result, { level: 9 }).byteLength,
    encode: timing(encoded.nanoseconds),
    decode: timing(decoded.nanoseconds),
    load: timing(loaded.nanoseconds),
  }
}

/** Measures actual transport messages after the public call has finished. */
export class GossipAccumulator {
  readonly value: GossipObservation = {
    messages: 0,
    cuesBytes: 0,
    messagePackBytes: 0,
    gzipBytes: 0,
    encode: { count: 0, totalNanoseconds: 0 },
    decode: { count: 0, totalNanoseconds: 0 },
  }
  readonly observe = (packet: unknown): void => {
    const encoded = measure(() => encode(packet)),
      decoded = measure(() => decode(encoded.result))
    this.value.messages++
    for (const entry of (packet as unknown[]).slice(1))
      this.value.cuesBytes +=
        entry instanceof Uint8Array
          ? entry.byteLength
          : ((entry as unknown[])[0] as Uint8Array).byteLength
    this.value.messagePackBytes += encoded.result.byteLength
    this.value.gzipBytes += gzipSync(encoded.result, { level: 9 }).byteLength
    this.value.encode.count++
    this.value.encode.totalNanoseconds += encoded.nanoseconds
    this.value.decode.count++
    this.value.decode.totalNanoseconds += decoded.nanoseconds
  }
  snapshot(): GossipObservation {
    return structuredClone(this.value)
  }
}

/** All modes use the same units, tables and checkpoint-axis layout. */
export function renderLifecycle(report: LifecycleReport, path: string): string {
  const mean = (values: (number | null)[]) => {
    const present = values.filter((x): x is number => x !== null)
    return present.length
      ? present.reduce((a, b) => a + b, 0) / present.length
      : null
  }
  const number = (value: number | null) =>
    value === null
      ? '—'
      : value.toLocaleString('en-US', { maximumFractionDigits: 0 })
  const kib = (value: number | null) =>
    value === null ? '—' : (value / 1024).toFixed(2)
  const rate = (metric: Timing | undefined) =>
    metric?.count && metric.totalNanoseconds > 0
      ? (metric.count * 1e9) / metric.totalNanoseconds
      : null
  const row = (cells: string[]) => `| ${cells.join(' | ')} |`
  const unit = memoryUnit(report.checkpoints.map((point) => point.memory.bytes))
  const lines = [
    sourceLine(report),
    '',
    `Application validation: **disabled**. Attachments: **disabled**. batchFor: **disabled**.`,
    `Acknowledged compaction and checkpoint recreation: **enabled**. ${report.runs} runs; arithmetic means.`,
    '',
    report.scaleUnit === 'edits'
      ? 'The axis counts edits. Tuple capacity and Value capacity stay fixed; history grows between checkpoint recreations. Frames mean Projection.length, including empty fixed Tuple indices.'
      : 'The axis counts visible workload Strips or Map entries. Headers also show visible Frames and retained snapshot Insertions.',
    '',
  ]
  for (const capacity of new Set(
    report.checkpoints.map((point) => point.capacity)
  )) {
    const group = report.checkpoints.filter(
      (point) => point.capacity === capacity
    )
    if (capacity !== null) lines.push(`#### Capacity: ${capacity}`, '')
    for (const phase of new Set(group.map((point) => point.phase))) {
      const points = group.filter((point) => point.phase === phase)
      const scales = [...new Set(points.map((point) => point.scale))]
      const columns = scales.map((scale) =>
        points.filter((point) => point.scale === scale)
      )
      lines.push(
        `**${phase === 'up' ? '↑ Scale up' : phase === 'down' ? '↓ Scale down' : 'Editing history'}**`,
        ''
      )
      const table = (
        title: string,
        rows: [
          string,
          (point: LifecyclePoint) => number | null,
          ((n: number | null) => string)?,
        ][]
      ) => {
        lines.push(
          `#### ${title}`,
          '',
          row([
            'Method / measurement',
            ...columns.map(
              (values, i) =>
                `${number(scales[i])} ${report.scaleUnit === 'edits' ? 'edits' : report.scaleUnit === 'visible-entries' ? 'entries' : 'Strips'}<br>${number(mean(values.map((p) => p.frameCount)))} Frames<br>${number(mean(values.map((p) => p.retainedInsertions)))} retained Insertions<br>${number(mean(values.map((p) => p.editsSinceRestart)))} edits since recreation`
            ),
          ]),
          row(['---', ...columns.map(() => '---:')]),
          ...rows.map(([name, select, format = number]) =>
            row([
              name,
              ...columns.map((values) => format(mean(values.map(select)))),
            ])
          ),
          ''
        )
      }
      const operations = [
        ...new Set(points.flatMap((point) => Object.keys(point.editing))),
      ].sort()
      table(
        'Average throughput during editing to checkpoint (ops/s)',
        operations.map((name) => [name, (point) => rate(point.editing[name])])
      )
      table(
        'API throughput at checkpoint (ops/s)',
        ['create', 'sequence', 'footage'].map((name) => [
          name,
          (point) => rate(point.management[name]),
        ])
      )
      table(
        'Codec throughput at checkpoint (ops/s)',
        ['encode', 'decode', 'load'].map((name) => [
          `Sequence ${name}`,
          (point) => rate(point.sequence[name as 'encode' | 'decode' | 'load']),
        ])
      )
      table('Gossip and Sequence size (KiB)', [
        ['Sequence Cues', (point) => point.sequence.cuesBytes, kib],
        [
          'Sequence MessagePack',
          (point) => point.sequence.messagePackBytes,
          kib,
        ],
        [
          'Sequence MessagePack + gzip',
          (point) => point.sequence.gzipBytes,
          kib,
        ],
        [
          'Mean Gossip Cues',
          (point) =>
            point.gossip.messages
              ? point.gossip.cuesBytes / point.gossip.messages
              : null,
          kib,
        ],
        [
          'Mean Gossip MessagePack',
          (point) =>
            point.gossip.messages
              ? point.gossip.messagePackBytes / point.gossip.messages
              : null,
          kib,
        ],
        [
          'Mean Gossip MessagePack + gzip',
          (point) =>
            point.gossip.messages
              ? point.gossip.gzipBytes / point.gossip.messages
              : null,
          kib,
        ],
      ])
      table(`Estimated library memory (${unit.label})`, [
        [
          'One instance',
          (point) => point.memory.bytes,
          (value) => (value === null ? '—' : unit.format(value)),
        ],
      ])
    }
  }
  lines.push(
    `Measured on ${report.environment}.`,
    'API timings use a persistent Wasm singleton and exclude peer synchronization, codec probes and explicit JS process garbage collection. Memory is sampled from one separately hydrated owner in a fresh isolated runtime. Load includes MessagePack decoding and construction. Gossip sizes include actual messages and acknowledgements, encoded individually. Memory includes native allocations and JS containers, including Footage array slots; referenced application data is excluded, while Text includes its UTF-16 content.',
    `[Full lifecycle results](${reportLink(path)}) · [Throughput results](benchmark/.results/${report.mode}-throughput.md).`,
    ''
  )
  return lines.join('\n')
}

/** Publishes a single data source to JSON, Markdown and its mode's README block. */
export async function writeLifecycleReport(
  report: LifecycleReport,
  path: string,
  marker: string
) {
  const markdown = renderLifecycle(report, path.replace(/\.json$/i, '.md'))
  const paths = await writeReportFiles(path, report, markdown)
  if (!paths) return null
  await updateReadme(marker, markdown)
  const bundles = await measureBundles()
  await updateReadme(
    'bundle:benchmarks',
    [
      '### Moderate bundle size',
      '',
      '| Format | Raw KiB | Minified KiB | Minified + gzip KiB |',
      '| --- | ---: | ---: | ---: |',
      ...(['ESM', 'CommonJS'] as const).map(
        (format) =>
          `| ${format} | ${[bundles[format].rawBytes, bundles[format].minifiedBytes, bundles[format].gzipBytes].map((bytes) => (bytes / 1024).toFixed(2)).join(' | ')} |`
      ),
      '',
      'Both bundles include WASM. Terser uses three compression passes; gzip uses level 9.',
    ].join('\n')
  )
  return paths
}
