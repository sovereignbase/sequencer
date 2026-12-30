/** Inspects trusted Cues outside API timings. No Footage values are read. */
export function sequenceMetadata(input: Uint8Array): {
  frontiers: number[][]
  insertions: number[][]
  mode: number
  capacity?: number
  extent: number
  omittedFootage: number[]
} {
  let bytes = input,
    at = 0
  const uint = () => {
    let value = 0
    for (let shift = 0; shift <= 28; shift += 7) {
      const part = bytes[at++]
      if (part === undefined) throw new RangeError('Truncated Cues')
      value |= (part & 127) << shift
      if (!(part & 128)) return value >>> 0
    }
    throw new RangeError('Invalid uint32')
  }
  if (bytes[0] === 255 && bytes[1] === 3) {
    at = 2
    uint()
    uint()
    const count = uint()
    for (let i = 0; i < count; ++i) uint()
    bytes = bytes.subarray(at)
    at = 0
  }
  const frontiers: number[][] = [],
    insertions: number[][] = [],
    omittedFootage: number[] = []
  if (!bytes.length)
    return { frontiers, insertions, mode: 0, extent: 0, omittedFootage }
  let count = 0,
    end = bytes.length
  for (let shift = 0; shift <= 28; shift += 7) {
    const part = bytes[--end]
    count |= (part & 127) << shift
    if (!(part & 128)) break
  }
  bytes = bytes.subarray(0, end)
  const header = bytes[at++]
  if (![3, 4, 5].includes(header & 15))
    throw new RangeError('Unsupported snapshot format')
  const mode = header & 32 ? 3 : header & 16 ? 4 : header & 128 ? 2 : 0
  const extent = header & 128 ? uint() : 0,
    capacity = header & 128 && header & 64 ? extent : undefined
  const sessions: number[] = []
  const session = () => {
    const index = uint()
    if (!index) return 0
    if (index > 1) return sessions[index - 2]
    const value =
      (bytes[at] |
        (bytes[at + 1] << 8) |
        (bytes[at + 2] << 16) |
        (bytes[at + 3] << 24)) >>>
      0
    at += 4
    sessions.push(value)
    return value
  }
  for (let i = 0, authors = uint(); i < authors; ++i) {
    const size = uint(),
      row = [uint()]
    for (let n = 1; n < size; n += 2) row.push(session(), uint())
    frontiers.push(row)
  }
  const allMasked = (header & 15) === 5 && !!(header & 64)
  const bitmapSize =
    (header & 15) === 5 && !allMasked ? Math.ceil(count / 8) : 0
  const masked = bytes.subarray(at, at + bitmapSize)
  at += bitmapSize
  const append = (row: number[], index: number) => {
    if ((header & 15) === 4) {
      if (!index) {
        omittedFootage.push(0)
        insertions.push([0, 0, 0, row[0], row[1], row[2] - row[5]])
      } else insertions[0][5] = Math.max(insertions[0][5], row[2] - row[5])
    }
    if (row[5] > 0 && (allMasked || masked[index >>> 3] & (1 << (index & 7))))
      omittedFootage.push(insertions.length)
    insertions.push(row)
  }
  let previousSession = 0,
    previousStart = 0,
    previousSize = 0,
    repetitions = 0
  let repeat: number[] = [],
    anchorDelta = 0,
    startDelta = 0
  const signed = (value: number) => (value >>> 1) ^ -(value & 1)
  for (let i = 0; i < count; ++i) {
    if (!repetitions && bytes[at] === 255) {
      ++at
      repetitions = uint()
    }
    if (repetitions) {
      --repetitions
      const row = repeat.slice()
      row[1] =
        ((row[0] === previousSession ? previousStart : 0) + anchorDelta) >>> 0
      row[4] = (previousStart + previousSize + 1 + startDelta) >>> 0
      append(row, i)
      previousStart = row[4]
      continue
    }
    const control = bytes[at++],
      insertionSession = control & 1 ? session() : previousSession
    const anchorSession =
      (control & 80) === 80 ? 0 : control & 2 ? session() : insertionSession
    anchorDelta = control & 8 ? signed(uint()) : 0
    const anchorStart =
      ((anchorSession === previousSession ? previousStart : 0) +
        anchorDelta) >>>
      0
    const anchorDiff = control & 16 ? 0 : control & 64 ? uint() : 1
    startDelta = control & 4 ? signed(uint()) : 0
    const start =
      ((insertionSession === previousSession
        ? previousStart + previousSize + 1
        : 0) +
        startDelta) >>>
      0
    const size = control & 32 ? uint() : 1
    repeat = [
      anchorSession,
      anchorStart,
      anchorDiff,
      insertionSession,
      start,
      (control & 128 ? -size : size) | 0,
    ]
    append(repeat, i)
    previousSession = insertionSession
    previousStart = start
    previousSize = size
  }
  if (at !== bytes.length) throw new RangeError('Unexpected trailing Cues')
  return { frontiers, insertions, mode, capacity, extent, omittedFootage }
}
/** Counts retained roots, rather than runtime fragments or visible values. */
export function sequenceCounts(cues: Uint8Array): {
  stripCount: number
  retainedInsertionCount: number
} {
  const { insertions } = sequenceMetadata(cues)
  return {
    stripCount: insertions.filter((row) => row[5] > 0).length,
    retainedInsertionCount: insertions.length,
  }
}
