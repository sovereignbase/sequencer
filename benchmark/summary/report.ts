import type { Report as LifecycleReport } from '../lifecycle/.shared/types.ts'
import { formatBytes, formatSeconds } from '../.shared/units.ts'
import { parseEditing } from '../lifecycle/.shared/editing.ts'

export type Point = {
  phase: 'up' | 'down'
  causalEntries: number
  modes: string[]
  samples: number
  projectSeconds: number
  sequenceSeconds: number
  mergeSeconds: number
  addedMemoryBytes: number
  addedSizeBytes: number
}

export type EditingPoint = {
  phase: 'up' | 'down'
  causalEntries: number
  editSeconds: number | null
  readSeconds: number | null
  gossipBytes: number | null
  editCalls: number
  readCalls: number
  gossipMessages: number
  applySeconds: number | null
  applyCalls: number
}

/** Fixed-width log-space groups keep visual detail consistent across decades. */
export function averageEditing(points: EditingPoint[], perDecade = 10) {
  const groups = new Map<
    string,
    {
      phase: 'up' | 'down'
      firstRetained: number
      lastRetained: number
      totals: number[]
    }
  >()
  for (const point of points) {
    const bucket = Math.round(Math.log10(point.causalEntries) * perDecade)
    const key = `${point.phase}:${bucket}`
    let group = groups.get(key)
    if (!group) {
      group = {
        phase: point.phase,
        firstRetained: point.causalEntries,
        lastRetained: point.causalEntries,
        totals: [0, 0, 0, 0, 0, 0, 0, 0],
      }
      groups.set(key, group)
    }
    group.firstRetained = Math.min(group.firstRetained, point.causalEntries)
    group.lastRetained = Math.max(group.lastRetained, point.causalEntries)
    const values = [
      (point.editSeconds ?? 0) * point.editCalls,
      point.editCalls,
      (point.readSeconds ?? 0) * point.readCalls,
      point.readCalls,
      (point.gossipBytes ?? 0) * point.gossipMessages,
      point.gossipMessages,
      (point.applySeconds ?? 0) * point.applyCalls,
      point.applyCalls,
    ]
    for (let i = 0; i < 8; ++i) group.totals[i] += values[i]
  }
  return [...groups.values()]
    .map(
      ({
        phase,
        firstRetained,
        lastRetained,
        totals: [edit, edits, read, reads, gossip, messages, apply, applies],
      }) => ({
        phase,
        firstRetained,
        lastRetained,
        causalEntries: Math.sqrt(firstRetained * lastRetained),
        editSeconds: edits ? edit / edits : null,
        readSeconds: reads ? read / reads : null,
        gossipBytes: messages ? gossip / messages : null,
        editCalls: edits,
        readCalls: reads,
        gossipMessages: messages,
        applySeconds: applies ? apply / applies : null,
        applyCalls: applies,
      })
    )
    .sort((a, b) =>
      a.phase === b.phase
        ? (a.causalEntries - b.causalEntries) * (a.phase === 'up' ? 1 : -1)
        : a.phase === 'up'
          ? -1
          : 1
    )
}

/** Local edits and reads are call-weighted; Gossip uses Cues bytes per delivered message. */
function editingSummary(
  reports: LifecycleReport[],
  traces?: string[]
): EditingPoint[] {
  const groups = new Map<
    string,
    { phase: 'up' | 'down'; causalEntries: number; totals: number[] }
  >()
  const add = (
    phase: 'up' | 'down',
    retained: number,
    values: readonly number[]
  ) => {
    const key = `${phase}:${retained}`
    let group = groups.get(key)
    if (!group) {
      group = {
        phase,
        causalEntries: retained,
        totals: [0, 0, 0, 0, 0, 0, 0, 0],
      }
      groups.set(key, group)
    }
    for (let i = 0; i < 8; ++i) group.totals[i] += values[i]
  }
  for (const [index, report] of reports.entries()) {
    if (traces) {
      for (const [phase, retained, ...totals] of parseEditing(
        traces[index],
        report.generatedAt
      )) {
        if (report.scaleUnit === 'live-causal-entries' && retained !== 1)
          continue
        add(phase, retained, totals)
      }
    } else {
      for (const point of report.checkpoints) {
        if ('unavailable' in point) continue
        if (report.scaleUnit === 'live-causal-entries' && !point.baseline)
          continue
        const edits = ['insert', 'remove', 'replace'].map(
          (name) => point.hotpaths[name]!
        )
        const read = point.hotpaths.frame!
        const apply = point.hotpaths['apply.average']!
        add(point.phase, point.targetEntries, [
          edits.reduce((sum, metric) => sum + metric.totalNanoseconds, 0),
          edits.reduce((sum, metric) => sum + metric.count, 0),
          read.totalNanoseconds,
          read.count,
          point.gossip.cuesBytes,
          point.gossip.messages,
          apply.totalNanoseconds,
          apply.count,
        ])
      }
    }
  }
  return [...groups.values()]
    .map(
      ({
        phase,
        causalEntries,
        totals: [edit, edits, read, reads, bytes, messages, apply, applies],
      }) => ({
        phase,
        causalEntries,
        editSeconds: edits ? edit / edits / 1e9 : null,
        readSeconds: reads ? read / reads / 1e9 : null,
        gossipBytes: messages ? bytes / messages : null,
        editCalls: edits,
        readCalls: reads,
        gossipMessages: messages,
        applySeconds: applies ? apply / applies / 1e9 : null,
        applyCalls: applies,
      })
    )
    .sort((a, b) =>
      a.phase === b.phase
        ? (a.causalEntries - b.causalEntries) * (a.phase === 'up' ? 1 : -1)
        : a.phase === 'up'
          ? -1
          : 1
    )
}

/** Averages available mode/run samples without replacing N/A with zero. */
export function aggregate(reports: LifecycleReport[], traces?: string[]) {
  const groups = new Map<string, Point>()
  for (const report of reports) {
    if (
      report.schemaVersion !== 3 ||
      !(
        report.scaleUnit === 'compacted-causal-entries' ||
        (report.mode === 'value' && report.scaleUnit === 'live-causal-entries')
      )
    )
      throw new Error(`Unsupported lifecycle format: ${report.mode}`)
    const seen = new Set<string>()
    for (const point of report.checkpoints) {
      const key = `${point.phase}:${point.targetEntries}`
      const sample = `${point.run}:${key}`
      if (seen.has(sample))
        throw new Error(`Duplicate lifecycle sample: ${report.mode}/${sample}`)
      seen.add(sample)
      if ('unavailable' in point) continue
      // Value's initial entry is comparable. Its growing uncompacted history is not.
      if (report.scaleUnit === 'live-causal-entries' && !point.baseline)
        continue
      if (
        point.after.causalEntries !== point.snapshot.causalEntries ||
        (report.settings.acknowledgedCompaction
          ? point.after.causalEntries !== point.targetEntries
          : point.after.causalEntries < point.targetEntries)
      )
        throw new Error(
          `Checkpoint does not match compacted history: ${report.mode}/${sample}`
        )
      const memory = point.after.memory
      // These compact Text snapshots retain one flat UTF-16 Footage string.
      // Keep native allocations and JS slots, excluding its two-byte code units.
      const textBytes =
        memory.measurement === 'wasm-live-allocation-plus-js-slots-and-text'
          ? point.after.visibleFrames * 2
          : 0
      if (textBytes > memory.javascriptBytes)
        throw new Error('Text Footage exceeds its recorded JS estimate')
      const values = {
        projectSeconds:
          point.after.project.totalNanoseconds /
          point.after.project.count /
          1e9,
        sequenceSeconds:
          point.before.sequence.totalNanoseconds /
          point.before.sequence.count /
          1e9,
        mergeSeconds:
          point.after.merge!.totalNanoseconds / point.after.merge!.count / 1e9,
        addedMemoryBytes: memory.bytes - textBytes,
        addedSizeBytes: point.snapshot.cuesBytes,
      }
      if (
        Object.values(values).some(
          (value) => !Number.isFinite(value) || value <= 0
        )
      )
        throw new Error(`Invalid logarithmic sample: ${report.mode}/${sample}`)
      let group = groups.get(key)
      if (!group) {
        group = {
          phase: point.phase,
          causalEntries: point.targetEntries,
          modes: [],
          samples: 0,
          projectSeconds: 0,
          sequenceSeconds: 0,
          mergeSeconds: 0,
          addedMemoryBytes: 0,
          addedSizeBytes: 0,
        }
        groups.set(key, group)
      }
      if (!group.modes.includes(report.mode)) group.modes.push(report.mode)
      ++group.samples
      for (const field of Object.keys(values) as (keyof typeof values)[])
        group[field] += values[field]
    }
  }
  const points = [...groups.values()].sort((a, b) =>
    a.phase === b.phase
      ? a.phase === 'up'
        ? a.causalEntries - b.causalEntries
        : b.causalEntries - a.causalEntries
      : a.phase === 'up'
        ? -1
        : 1
  )
  if (!points.length) throw new Error('No lifecycle measurements to summarize')
  for (const point of points) {
    point.projectSeconds /= point.samples
    point.sequenceSeconds /= point.samples
    point.mergeSeconds /= point.samples
    point.addedMemoryBytes /= point.samples
    point.addedSizeBytes /= point.samples
  }
  const editing = editingSummary(reports, traces)
  return {
    schemaVersion: 1,
    suite: 'summary',
    acknowledgedCompaction: reports[0].settings.acknowledgedCompaction,
    scaleUnit: 'compacted-causal-entries',
    sources: reports.map(({ mode, generatedAt, run, runs }) => ({
      mode,
      generatedAt,
      run,
      runs,
    })),
    points,
    editing,
    editingAverages: traces ? averageEditing(editing) : editing,
    editingBinsPerDecade: traces ? 10 : null,
    editingGranularity: traces ? 'causal-entry' : 'checkpoint-interval',
  }
}

/** Checkpoint curves and editing dots share logarithmic time and byte axes. */
export function render(
  points: Point[],
  editing: EditingPoint[] = [],
  exact = false,
  comparison = { points, editing }
): string {
  const padding = 8
  const width = 960 + padding * 2,
    height = 650 + padding
  const left = 92,
    right = 868,
    top = 60,
    bottom = 470
  let peak = Math.max(
    ...comparison.points.map((point) => Math.log10(point.causalEntries))
  )
  for (const point of comparison.editing)
    peak = Math.max(peak, Math.log10(point.causalEntries))
  const spansBothPhases = comparison.points.some(
    (point) => point.phase === 'down'
  )
  const extent = Math.max(peak * (spansBothPhases ? 2 : 1), 1)
  const x = (point: Pick<Point, 'phase' | 'causalEntries'>) =>
    left +
    ((point.phase === 'down'
      ? 2 * peak - Math.log10(point.causalEntries)
      : Math.log10(point.causalEntries)) /
      extent) *
      (right - left)
  const bounds = (values: (number | null)[]) => {
    let minimum = Infinity,
      maximum = 0
    for (const value of values)
      if (value !== null && value > 0) {
        minimum = Math.min(minimum, value)
        maximum = Math.max(maximum, value)
      }
    const low = Math.floor(Math.log10(minimum))
    const high = Math.ceil(Math.log10(maximum))
    return [low, Math.max(low + 1, high)] as const
  }
  const measuredTime = bounds(
    (
      comparison.points.flatMap((point) => [
        point.projectSeconds,
        point.sequenceSeconds,
        point.mergeSeconds,
      ]) as (number | null)[]
    ).concat(
      comparison.editing.flatMap((point) => [
        point.editSeconds,
        point.readSeconds,
        point.applySeconds,
      ])
    )
  )
  const time = [Math.min(measuredTime[0], -8), measuredTime[1]] as const
  const bytes = bounds(
    (
      comparison.points.flatMap((point) => [
        point.addedMemoryBytes,
        point.addedSizeBytes,
      ]) as (number | null)[]
    ).concat(comparison.editing.map((point) => point.gossipBytes))
  )
  const y = (value: number, [low, high]: readonly number[]) =>
    bottom - ((Math.log10(value) - low) / (high - low)) * (bottom - top)
  const power = (exponent: number) =>
    `10<tspan dy="-5" font-size="10">${exponent}</tspan>`
  const number = (value: number) => value.toFixed(2)
  const escape = (text: string) =>
    text
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('"', '&quot;')
  const light =
    '--project:#0969da;--sequence:#bc4c00;--merge:#59636e;--memory:#1a7f37;--storage:#8250df;--gossip:#bf3989;--edit:#0e7490;--read:#9a6700;--apply:#cf222e;--text:#1f2328;--axis:#59636e;--grid:#d1d9e0'
  const dark =
    '--project:#3985ff;--sequence:#f59e0b;--merge:#cbd5e1;--memory:#13ac68;--storage:#a855f7;--gossip:#ec4899;--edit:#22d3ee;--read:#fde047;--apply:#fb7185;--text:#f0f6fc;--axis:#9198a1;--grid:#3d444d'
  const parts = [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="Lifecycle times and added memory and size">`,
    '<desc>Arithmetic means across available modes and runs. Both vertical axes and the rising and falling causal-entry axis use base-ten logarithms. Left: seconds. Right: bytes.</desc>',
    `<style>svg{${light}}text{font-family:system-ui,-apple-system,Segoe UI,sans-serif;fill:var(--text);font-size:13px}.axis{stroke:var(--axis)}.grid{stroke:var(--grid);stroke-dasharray:4 5;opacity:.7}@media(prefers-color-scheme:dark){svg{${dark}}}#gh-light-mode-only:target~g{${light}}#gh-dark-mode-only:target~g{${dark}}</style>`,
    `<view id="gh-light-mode-only" viewBox="0 0 ${width} ${height}"/>`,
    `<view id="gh-dark-mode-only" viewBox="0 0 ${width} ${height}"/>`,
    `<g transform="translate(${padding} ${padding})">`,
    '<text x="480" y="30" text-anchor="middle">↓ Lower is better ↓</text>',
  ]
  for (let exponent = time[0]; exponent <= time[1]; ++exponent) {
    const at = y(10 ** exponent, time)
    parts.push(
      `<path class="grid" d="M${left},${number(at)}H${right}"/>`,
      `<text x="${left - 15}" y="${number(at + 4)}" text-anchor="end">${power(exponent)}</text>`
    )
  }
  for (let exponent = bytes[0]; exponent <= bytes[1]; ++exponent) {
    const at = y(10 ** exponent, bytes)
    parts.push(
      `<text x="${right + 15}" y="${number(at + 4)}">${power(exponent)}</text>`
    )
  }
  for (const point of points) {
    const at = x(point)
    parts.push(
      `<path class="grid" d="M${number(at)},${top}V${bottom}"/>`,
      `<text x="${number(at)}" y="${bottom + 25}" text-anchor="middle">${power(Math.log10(point.causalEntries))}</text>`
    )
  }
  parts.push(
    `<path class="axis" fill="none" d="M${left},${top}V${bottom}H${right}V${top}"/>`,
    `<text transform="translate(24 ${(top + bottom) / 2}) rotate(-90)" text-anchor="middle" style="font-size:16px">Time (s)</text>`,
    `<text transform="translate(940 ${(top + bottom) / 2}) rotate(90)" text-anchor="middle" style="font-size:16px">Overhead (B)</text>`,
    `<text x="480" y="532" text-anchor="middle" style="font-size:16px">Causal entries after acknowledged compaction</text>`
  )
  const series = [
    [
      'Project time (s)',
      'projectSeconds',
      'var(--project)',
      time,
      formatSeconds,
    ],
    [
      'Sequence time (s)',
      'sequenceSeconds',
      'var(--sequence)',
      time,
      formatSeconds,
    ],
    ['Merge time (s)', 'mergeSeconds', 'var(--merge)', time, formatSeconds],
    [
      'Memory overhead (B)',
      'addedMemoryBytes',
      'var(--memory)',
      bytes,
      formatBytes,
    ],
    [
      'Storage overhead (B)',
      'addedSizeBytes',
      'var(--storage)',
      bytes,
      formatBytes,
    ],
  ] as const
  const legend = [60, 235, 425, 595, 795]
  for (const [
    index,
    [label, field, color, range, format],
  ] of series.entries()) {
    const path = points
      .map(
        (point, index) =>
          `${index ? 'L' : 'M'}${number(x(point))},${number(y(point[field], range))}`
      )
      .join(' ')
    parts.push(
      `<path d="${path}" fill="none" stroke="${color}" stroke-width="2.5" stroke-dasharray="${range === bytes ? '8 5' : 'none'}" stroke-linejoin="round"/>`
    )
    for (const point of points) {
      const title = `${label}: ${format(point[field])} · ${point.phase}, ${point.causalEntries} causal entries · ${point.samples} samples from ${point.modes.join(', ')}`
      parts.push(
        `<circle cx="${number(x(point))}" cy="${number(y(point[field], range))}" r="3.5" fill="${color}"><title>${escape(title)}</title></circle>`
      )
    }
    parts.push(
      `<path d="M${legend[index] - 30},574h24" stroke="${color}" stroke-width="2.5" stroke-dasharray="${range === bytes ? '8 5' : 'none'}"/><circle cx="${legend[index] - 6}" cy="574" r="3.5" fill="${color}"/><text x="${legend[index]}" y="579">${label}</text>`
    )
  }
  const editingSeries = [
    ['Gossip overhead (B)', 'gossipBytes', 'var(--gossip)', bytes, formatBytes],
    ['Edit time (s)', 'editSeconds', 'var(--edit)', time, formatSeconds],
    ['Read time (s)', 'readSeconds', 'var(--read)', time, formatSeconds],
    ['Apply time (s)', 'applySeconds', 'var(--apply)', time, formatSeconds],
  ] as const
  const editingLegend = [100, 320, 550, 790]
  for (const [index, [label, field, color, range]] of editingSeries.entries()) {
    const path = editing
      .filter((point) => point[field] !== null && point[field]! > 0)
      .map(
        (point, index) =>
          `${index ? 'L' : 'M'}${number(x(point))},${number(y(point[field]!, range))}`
      )
      .join(' ')
    const detail = exact
      ? 'Weighted averages between powers of ten'
      : 'Checkpoint-interval means'
    parts.push(
      `<path d="${path}" fill="none" stroke="${color}" stroke-width="2.5" stroke-dasharray="${range === bytes ? '8 5' : 'none'}" stroke-linecap="round" stroke-linejoin="round"><title>${label}: ${detail}</title></path>`,
      `<path d="M${editingLegend[index] - 30},616h24" stroke="${color}" stroke-width="2.5" stroke-dasharray="${range === bytes ? '8 5' : 'none'}"/><text x="${editingLegend[index]}" y="621">${label}</text>`
    )
  }
  parts.push('</g>', '</svg>', '')
  return parts.join('\n')
}
