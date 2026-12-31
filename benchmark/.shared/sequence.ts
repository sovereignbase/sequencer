/** Inspects trusted Cues outside API timings. Header-only reads skip coordinate allocation. */
export function sequenceMetadata(
  input: Uint8Array,
  includeInsertions = true
): {
  frontiers: number[][]
  insertions: number[][]
  mode: number
  capacity?: number
  extent: number
  omittedFootage: number[]
  encodedRecords: number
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
    return {
      frontiers,
      insertions,
      mode: 0,
      extent: 0,
      omittedFootage,
      encodedRecords: 0,
    }
  let count = 0,
    end = bytes.length
  for (let shift = 0; shift <= 28; shift += 7) {
    const part = bytes[--end]
    count |= (part & 127) << shift
    if (!(part & 128)) break
  }
  bytes = bytes.subarray(0, end)
  const header = bytes[at++]
  if (![3, 4, 5, 6].includes(header & 15))
    throw new RangeError('Unsupported snapshot format')
  const mode = header & 128 ? (header & 32 ? 3 : header & 16 ? 4 : 2) : 0
  const chain = (header & 15) === 4 && !(header & 128) && !!(header & 64)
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
  if (!includeInsertions)
    return {
      frontiers,
      insertions,
      mode,
      capacity,
      extent,
      omittedFootage,
      encodedRecords: count,
    }
  const allMasked = (header & 15) === 5 && !!(header & 64)
  const linked = (header & 15) === 6 && !(header & 128)
  const selective = (header & 15) === 6 && !!(header & 128)
  const deltaAnchors =
    linked || chain || (((header & 15) === 4 || selective) && !!(header & 128))
  const bitmapSize =
    linked || selective || ((header & 15) === 5 && !allMasked)
      ? Math.ceil(count / 8)
      : 0
  const masked = bytes.subarray(at, at + bitmapSize)
  at += bitmapSize
  const roots = new Map<string, number>()
  const physical: number[] = [],
    parents: [number, number, number][] = []
  const append = (row: number[], index: number) => {
    if (linked) {
      physical.push(insertions.length)
      if (masked[index >>> 3] & (1 << (index & 7))) {
        const reference = uint(),
          kind = reference & 3
        const point = kind === 2 ? uint() : kind
        parents.push([insertions.length, reference, point])
        omittedFootage.push(insertions.length)
        roots.set(`${row[0]}:${row[1]}`, insertions.length)
        insertions.push([0, 0, 0, row[0], row[1], row[2] - row[5]])
      }
    }
    if (
      (((header & 15) === 4 && (header & 128 || chain)) ||
        (selective && masked[index >>> 3] & (1 << (index & 7)))) &&
      row[5] < 0
    ) {
      const key = `${row[0]}:${row[1]}`
      if (!roots.has(key)) {
        omittedFootage.push(insertions.length)
        roots.set(key, insertions.length)
        insertions.push([
          0,
          0,
          chain ? 0 : row[2],
          row[0],
          row[1],
          chain ? row[2] - row[5] : 1,
        ])
      } else if (chain) {
        const root = insertions[roots.get(key)!]
        root[5] = Math.max(root[5], row[2] - row[5])
      }
    } else if ((header & 15) === 4 && !(header & 128)) {
      if (!index) {
        omittedFootage.push(0)
        insertions.push([0, 0, 0, row[0], row[1], row[2] - row[5]])
      } else insertions[0][5] = Math.max(insertions[0][5], row[2] - row[5])
    }
    if (
      row[5] > 0 &&
      !linked &&
      !selective &&
      (allMasked || masked[index >>> 3] & (1 << (index & 7)))
    )
      omittedFootage.push(insertions.length)
    if (row[5] > 0) roots.set(`${row[3]}:${row[4]}`, insertions.length)
    insertions.push(row)
  }
  let previousSession = 0,
    previousStart = 0,
    previousSize = 0,
    previousAnchorSession = 0,
    previousAnchorStart = 0,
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
        ((deltaAnchors && row[0] === previousAnchorSession
          ? previousAnchorStart
          : row[0] === previousSession
            ? previousStart
            : 0) +
          anchorDelta) >>>
        0
      row[4] = (previousStart + previousSize + 1 + startDelta) >>> 0
      append(row, i)
      previousStart = row[4]
      previousAnchorSession = row[0]
      previousAnchorStart = row[1]
      continue
    }
    const control = bytes[at++],
      insertionSession = control & 1 ? session() : previousSession
    const anchorSession =
      (control & 80) === 80
        ? 0
        : control & 2
          ? session()
          : deltaAnchors && control & 128 && previousAnchorSession
            ? previousAnchorSession
            : insertionSession
    anchorDelta = control & 8 ? signed(uint()) : 0
    const anchorStart =
      ((deltaAnchors && anchorSession === previousAnchorSession
        ? previousAnchorStart
        : anchorSession === previousSession
          ? previousStart
          : 0) +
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
    previousAnchorSession = anchorSession
    previousAnchorStart = anchorStart
  }
  for (const [root, reference, point] of parents) {
    if (!(reference >>> 3)) continue
    const body = (reference >>> 3) - 1
    const paired = !!(masked[body >>> 3] & (1 << (body & 7)))
    const anchor =
      insertions[physical[body] + (paired && !(reference & 4) ? 1 : 0)]
    insertions[root].splice(0, 3, anchor[3], anchor[4], point)
  }
  if (linked) {
    const omitted = new Set(omittedFootage)
    for (const c of insertions)
      if (c[5] < 0) {
        const root = roots.get(`${c[0]}:${c[1]}`)
        if (root !== undefined && omitted.has(root))
          insertions[root][5] = Math.max(insertions[root][5], c[2] - c[5])
      }
  }
  if (chain) {
    const ordered = insertions
      .filter((c) => c[5] > 0)
      .sort((a, b) => a[4] - b[4])
    for (let i = 1; i < ordered.length; ++i)
      ordered[i].splice(
        0,
        3,
        ordered[i - 1][3],
        ordered[i - 1][4],
        header & 32 ? ordered[i - 1][5] : 0
      )
  }
  if (at !== bytes.length) throw new RangeError('Unexpected trailing Cues')
  return {
    frontiers,
    insertions,
    mode,
    capacity,
    extent,
    omittedFootage,
    encodedRecords: count,
  }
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
