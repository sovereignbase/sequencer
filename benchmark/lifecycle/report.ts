import { caseColumns, writeReportFiles } from '../.shared/report.ts'
import { measureBundles } from '../.shared/bundle.ts'
import { updateLifecycleReadme } from './readme.ts'
import { sourceLine } from '../.shared/readme.ts'
import { memoryUnit } from '../.shared/units.ts'
import {
  aggregate_names,
  management_names,
  operation_names,
  type BenchmarkReport,
  type ManagementResult,
  type MetricScope,
  type ReplicaName,
} from '../.shared/types.ts'

const replicas: Array<ReplicaName> = ['A']
const scopes: Array<MetricScope> = ['scaleUp', 'scaleDown', 'fullLifecycle']

const microseconds = (nanoseconds: number | null): string =>
  nanoseconds === null ? '—' : (nanoseconds / 1_000).toFixed(3)

const decimal = (value: number | null): string =>
  value === null ? '—' : value.toFixed(3)

const metricAverage = (metric: ManagementResult): string =>
  microseconds(metric.averageNanoseconds)

const metricCount = (metric: ManagementResult): string =>
  metric.count.toLocaleString('en-US')

const row = (cells: Array<string | number>): string =>
  '| ' + cells.join(' | ') + ' |'

/** Uses unit-weighted footprint ratios rather than averaging checkpoint ratios. */
const spaceRows = (report: BenchmarkReport, kind: 'memory' | 'storage') =>
  replicas.flatMap((replica) =>
    scopes.map((scope) => {
      const space = report.spaceAggregates[replica][scope]
      const strips =
        kind === 'memory'
          ? space.memoryBytesPerStrip
          : space.storageBytesPerStrip
      const frames =
        kind === 'memory'
          ? space.memoryBytesPerFrame
          : space.storageBytesPerFrame
      return {
        replica,
        scope,
        observations: strips.observationCount,
        'avg bytes': decimal(
          strips.observationCount === 0
            ? null
            : strips.totalBytes / strips.observationCount
        ),
        'B/Strip': decimal(strips.averageBytesPerUnit),
        'B/Frame': decimal(frames.averageBytesPerUnit),
      }
    })
  )

/** Renders methodology, individual checkpoints and independent per-run aggregates. */
const makeMarkdown = (report: BenchmarkReport): string => {
  const checkpoints = report.runs.flatMap((run) => run.checkpoints)
  const runtimeUnit = memoryUnit(
    checkpoints.map((point) => point.runtimeMemory.bytes)
  )
  const sequenceUnit = memoryUnit(
    checkpoints.flatMap((point) =>
      replicas.map((replica) => point.replicas[replica].memory.bytes)
    )
  )
  const lines: Array<string> = [
    '# Sequencer dynamic lifecycle benchmark',
    '',
    sourceLine(report),
    '',
    'Node ' +
      report.environment.node +
      '; V8 ' +
      report.environment.v8 +
      '; ' +
      report.environment.platform +
      ' ' +
      report.environment.architecture +
      '; ' +
      report.environment.cpu +
      '.',
    '',
    'Runs: ' +
      report.config.runs +
      '; lifecycle: 0 → ' +
      report.config.maximumStripCount.toLocaleString('en-US') +
      ' → 0 visible Strips; Strip length: ' +
      report.config.minimumStripFrameLength +
      '…' +
      report.config.maximumStripFrameLength +
      ' Frames.',
    '',
    'Latencies use the authoritative sample-weighted arithmetic average. All latency columns are µs/op.',
    ...(report.bundles
      ? [
          '',
          '## Bundle size',
          '',
          'Both bundles include WASM. Terser uses three compression passes; gzip uses level 9.',
          '',
          '| Format | Raw KiB | Minified KiB | Minified + gzip KiB |',
          '| --- | ---: | ---: | ---: |',
          ...(['ESM', 'CommonJS'] as const).map((format) =>
            row([
              format,
              (report.bundles![format].rawBytes / 1024).toFixed(2),
              (report.bundles![format].minifiedBytes / 1024).toFixed(2),
              (report.bundles![format].gzipBytes / 1024).toFixed(2),
            ])
          ),
        ]
      : []),
    '',
    '## Aggregate operation latency',
    '',
    '| Method | case | Replica | scope | calls | ops/sec | weighted avg | mean run avg | median run avg | std. dev. | minimum run | maximum run |',
    '| --- | --- | --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | --- | --- |',
  ]

  for (const replica of replicas)
    for (const operation of aggregate_names)
      for (const scope of scopes) {
        const aggregate = report.aggregates[replica][scope][operation]
        lines.push(
          row([
            ...Object.values(caseColumns(operation)),
            replica,
            scope,
            aggregate.totalSampleCount.toLocaleString('en-US'),
            aggregate.sampleWeightedOperationsPerSecond === null
              ? '—'
              : Math.round(
                  aggregate.sampleWeightedOperationsPerSecond
                ).toLocaleString('en-US'),
            microseconds(aggregate.sampleWeightedAverageNanoseconds),
            microseconds(aggregate.meanRunAverageNanoseconds),
            microseconds(aggregate.medianRunAverageNanoseconds),
            microseconds(aggregate.standardDeviationNanoseconds),
            aggregate.minimumRun
              ? aggregate.minimumRun.run +
                ': ' +
                microseconds(aggregate.minimumRun.averageNanoseconds)
              : '—',
            aggregate.maximumRun
              ? aggregate.maximumRun.run +
                ': ' +
                microseconds(aggregate.maximumRun.averageNanoseconds)
              : '—',
          ])
        )
      }

  for (const kind of ['memory', 'storage'] as const) {
    lines.push(
      '',
      '## Aggregate ' +
        (kind === 'memory' ? 'exported Sequence estimate' : 'disk usage'),
      '',
      'Nonempty checkpoint observations across all runs. Bytes per unit use total bytes divided by total units.',
      '',
      '| Replica | scope | observations | avg bytes | B/Strip | B/Frame |',
      '| --- | --- | ---: | ---: | ---: | ---: |',
      ...spaceRows(report, kind).map((space) => row(Object.values(space)))
    )
  }

  lines.push(
    '',
    '## Scaling performance',
    '',
    'Checkpoint values are cumulative full-lifecycle averages at that point and are never reset.',
    '',
    '| Method | case | Run | direction | Strips | Frames | Replica | calls | ops/sec | avg | min | max |',
    '| --- | --- | ---: | --- | ---: | ---: | --- | ---: | ---: | ---: | ---: | ---: |'
  )
  for (const operation of operation_names)
    for (const run of report.runs)
      for (const checkpoint of run.checkpoints)
        for (const replica of replicas) {
          const metric = checkpoint.replicas[replica].operations[operation]
          lines.push(
            row([
              ...Object.values(caseColumns(operation)),
              run.run,
              checkpoint.direction,
              checkpoint.stripCount.toLocaleString('en-US'),
              checkpoint.frameCount.toLocaleString('en-US'),
              replica,
              metric.count.toLocaleString('en-US'),
              metric.operationsPerSecond === null
                ? '—'
                : Math.round(metric.operationsPerSecond).toLocaleString(
                    'en-US'
                  ),
              microseconds(metric.averageNanoseconds),
              microseconds(metric.minimumNanoseconds),
              microseconds(metric.maximumNanoseconds),
            ])
          )
        }

  lines.push(
    '',
    '## Management performance',
    '',
    '| Method | case | Run | direction | Strips | Replica | calls | ops/sec | avg |',
    '| --- | --- | ---: | --- | ---: | --- | ---: | ---: | ---: |'
  )
  for (const operation of management_names)
    for (const run of report.runs)
      for (const checkpoint of run.checkpoints)
        for (const replica of replicas) {
          const metric = checkpoint.replicas[replica].management[operation]
          lines.push(
            row([
              ...Object.values(caseColumns(operation)),
              run.run,
              checkpoint.direction,
              checkpoint.stripCount.toLocaleString('en-US'),
              replica,
              metricCount(metric),
              metric.operationsPerSecond === null
                ? '—'
                : Math.round(metric.operationsPerSecond).toLocaleString(
                    'en-US'
                  ),
              metricAverage(metric),
            ])
          )
        }

  lines.push(
    '',
    '## Memory usage',
    '',
    'One instance after both peers restart from the same compacted checkpoint. Memory includes live native allocations and JS array slots, including Footage arrays. The peer, referenced application data and unused WASM capacity are excluded.',
    '',
    `| Run | direction | visible Strips | estimated ${runtimeUnit.label} | WASM ${runtimeUnit.label} | JS ${runtimeUnit.label} |`,
    '| ---: | --- | ---: | ---: | ---: | ---: |'
  )
  for (const run of report.runs)
    for (const checkpoint of run.checkpoints) {
      const memory = checkpoint.runtimeMemory
      lines.push(
        row([
          String(run.run),
          checkpoint.direction,
          String(checkpoint.stripCount),
          runtimeUnit.format(memory.bytes),
          runtimeUnit.format(memory.wasmBytes),
          runtimeUnit.format(memory.javascriptBytes),
        ])
      )
    }
  lines.push(
    '',
    '## Exported Sequence representation',
    '',
    'The representation estimate includes exported metadata and Footage array slots, excluding referenced application data and the live runtime.',
    '',
    `| Run | direction | Replica | visible Strips | retained insertions | Frames | estimated memory ${sequenceUnit.label} | memory B/Strip | memory B/Frame |`,
    '| ---: | --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |'
  )
  for (const run of report.runs)
    for (const checkpoint of run.checkpoints)
      for (const replica of replicas) {
        const observed = checkpoint.replicas[replica]
        lines.push(
          row([
            run.run,
            checkpoint.direction,
            replica,
            observed.strips.stripCount.toLocaleString('en-US'),
            observed.strips.retainedDeltaCount.toLocaleString('en-US'),
            observed.strips.frameCount.toLocaleString('en-US'),
            sequenceUnit.format(observed.memory.bytes),
            decimal(observed.memory.bytesPerStrip),
            decimal(observed.memory.bytesPerFrame),
          ])
        )
      }

  lines.push(
    '',
    '## Disk usage',
    '',
    'Sequence sizes exclude filesystem metadata. MessagePack preserves binary Cues; JSON serializes typed arrays directly. gzip uses level 9. Encoding and disk I/O are outside API timings.',
    '',
    '| Run | direction | Replica | visible Strips | Frames | V8 bytes | disk B/Strip | disk B/Frame | JSON KiB | JSON + gzip KiB | MessagePack KiB | MessagePack + gzip KiB |',
    '| ---: | --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |'
  )
  for (const run of report.runs)
    for (const checkpoint of run.checkpoints)
      for (const replica of replicas) {
        const observed = checkpoint.replicas[replica]
        lines.push(
          row([
            run.run,
            checkpoint.direction,
            replica,
            observed.strips.stripCount,
            observed.strips.frameCount,
            observed.storage.sequenceBytes,
            decimal(observed.storage.bytesPerStrip),
            decimal(observed.storage.bytesPerFrame),
            (observed.storage.jsonBytes / 1024).toFixed(2),
            (observed.storage.jsonGzipBytes / 1024).toFixed(2),
            (observed.storage.messagePackBytes / 1024).toFixed(2),
            (observed.storage.messagePackGzipBytes / 1024).toFixed(2),
          ])
        )
      }

  lines.push(
    '',
    '## Lifecycle space averages',
    '',
    '| Run | Replica | scope | memory B/Strip | memory B/Frame | storage B/Strip | storage B/Frame |',
    '| ---: | --- | --- | ---: | ---: | ---: | ---: |'
  )
  for (const run of report.runs)
    for (const replica of replicas)
      for (const scope of scopes) {
        const space = run.replicas[replica].spaceAverages[scope]
        lines.push(
          row([
            run.run,
            replica,
            scope,
            decimal(space.memoryBytesPerStrip.averageBytesPerUnit),
            decimal(space.memoryBytesPerFrame.averageBytesPerUnit),
            decimal(space.storageBytesPerStrip.averageBytesPerUnit),
            decimal(space.storageBytesPerFrame.averageBytesPerUnit),
          ])
        )
      }

  lines.push(
    '',
    '## Measurement notes',
    '',
    '- ' + report.methodology.stripCount,
    '- ' + report.methodology.ingest,
    '- ' + report.methodology.memory,
    '- ' + report.methodology.storage,
    '- Every checkpoint destroys both old peers and replaces them from the same compacted Sequence. Memory is sampled after recreation; subsequent editing uses the new peers.',
    ''
  )
  return lines.join('\n')
}

/** Prints summary timings and space estimates while preserving absent-sample markers. */
export function printSummary(report: BenchmarkReport): void {
  console.log('\nFull-lifecycle aggregate (µs/op)')
  console.table(
    replicas.flatMap((replica) =>
      aggregate_names.map((operation) => {
        const metric = report.aggregates[replica].fullLifecycle[operation]
        return {
          replica,
          ...caseColumns(operation),
          calls: metric.totalSampleCount,
          'ops/sec':
            metric.sampleWeightedOperationsPerSecond === null
              ? '—'
              : Math.round(
                  metric.sampleWeightedOperationsPerSecond
                ).toLocaleString('en-US'),
          'weighted avg': microseconds(metric.sampleWeightedAverageNanoseconds),
          'mean run': microseconds(metric.meanRunAverageNanoseconds),
          'min run': metric.minimumRun?.run ?? '—',
          'max run': metric.maximumRun?.run ?? '—',
        }
      })
    )
  )
  console.log('Full-lifecycle exported Sequence estimate')
  console.table(
    spaceRows(report, 'memory').filter(
      (space) => space.scope === 'fullLifecycle'
    )
  )
  console.log('Full-lifecycle disk usage (serialized Sequence)')
  console.table(
    spaceRows(report, 'storage').filter(
      (space) => space.scope === 'fullLifecycle'
    )
  )
}

/** Persists lifecycle observations and refreshes the README's bundle and checkpoint tables. */
export async function writeReports(
  report: BenchmarkReport
): Promise<{ jsonPath: string; markdownPath: string } | null> {
  if (report.config.outputPath === null) return null
  report.bundles = await measureBundles()
  const paths = await writeReportFiles(
    report.config.outputPath,
    report,
    makeMarkdown(report)
  )
  if (paths) await updateLifecycleReadme(report, paths.markdownPath)
  return paths
}
