import { mkdir, open } from 'node:fs/promises'
import { dirname } from 'node:path'

export type EditingRow = readonly [
  phase: 'up' | 'down',
  retained: number,
  editNanoseconds: number,
  editCalls: number,
  readNanoseconds: number,
  readCalls: number,
  gossipCuesBytes: number,
  gossipMessages: number,
  applyNanoseconds: number,
  applyCalls: number,
]
const columns =
  'phase,retained,editNanoseconds,editCalls,readNanoseconds,readCalls,gossipCuesBytes,gossipMessages,applyNanoseconds,applyCalls'

/** Numeric counters avoid allocating a sample object around every measured call. */
export class EditingTrace {
  private readonly data = { up: new Float64Array(0), down: new Float64Array(0) }
  private readonly last = { up: 0, down: 0 }

  private add(
    phase: 'up' | 'down',
    retained: number,
    offset: number,
    total: number,
    count: number
  ): void {
    if (retained < 1 || !count) return
    const at = retained * 8 + offset
    let data = this.data[phase]
    if (at + 1 >= data.length) {
      const grown = new Float64Array(
        Math.max(data.length * 2, (retained + 1) * 8)
      )
      grown.set(data)
      this.data[phase] = data = grown
    }
    data[at] += total
    data[at + 1] += count
    this.last[phase] = Math.max(this.last[phase], retained)
  }

  edit(phase: 'up' | 'down', retained: number, nanoseconds: number): void {
    this.add(phase, retained, 0, nanoseconds, 1)
  }
  read(phase: 'up' | 'down', retained: number, nanoseconds: number): void {
    this.add(phase, retained, 2, nanoseconds, 1)
  }
  apply(
    phase: 'up' | 'down',
    retained: number,
    nanoseconds: number,
    calls: number
  ): void {
    this.add(phase, retained, 6, nanoseconds, calls)
  }
  gossip(
    phase: 'up' | 'down',
    retained: number,
    bytes: number,
    messages: number
  ): void {
    this.add(phase, retained, 4, bytes, messages)
  }

  /** Writes after measurement; buffers and file I/O never enter API timings. */
  async write(path: string, generatedAt: string): Promise<void> {
    await mkdir(dirname(path), { recursive: true })
    const file = await open(path, 'w')
    try {
      let chunk = `# ${generatedAt}\n${columns}\n`
      for (const phase of ['up', 'down'] as const) {
        const data = this.data[phase]
        for (let retained = 1; retained <= this.last[phase]; ++retained) {
          const at = retained * 8
          if (!data[at + 1] && !data[at + 3] && !data[at + 5] && !data[at + 7])
            continue
          chunk += `${phase},${retained},${Array.from(data.subarray(at, at + 8)).join(',')}\n`
          if (chunk.length >= 65536) {
            await file.write(chunk)
            chunk = ''
          }
        }
      }
      if (chunk) await file.write(chunk)
    } finally {
      await file.close()
    }
  }
}

/** A timestamp match prevents combining current checkpoints with an older trace. */
export function* parseEditing(
  csv: string,
  generatedAt: string
): Generator<EditingRow> {
  const lines = csv.trimEnd().split(/\r?\n/)
  if (lines.shift() !== `# ${generatedAt}` || lines.shift() !== columns)
    throw new Error('Editing trace does not match its lifecycle report')
  for (const line of lines) {
    const [phase, ...fields] = line.split(',')
    const values = fields.map(Number)
    if (
      (phase !== 'up' && phase !== 'down') ||
      values.length !== 9 ||
      values.some((value) => !Number.isFinite(value) || value < 0)
    )
      throw new Error('Invalid editing trace row')
    yield [phase, ...values] as unknown as EditingRow
  }
}
