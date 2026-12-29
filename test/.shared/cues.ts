import { sequenceMetadata } from '../../benchmark/.shared/sequence.ts'
import type { Gossip } from '../../src/typescript/types/data.js'
import type { CoordinateInsertion } from './sequence.ts'

/** Canonical coordinate fixtures, independent of the runtime encoder. */
export type Coordinates = readonly [
  number,
  number,
  number,
  number,
  number,
  number,
]

/** Encodes one fixed Insertion without a Session dictionary or compression runs. */
export function insertion(c: readonly number[]): Uint8Array {
  const [anchorSession, anchorStart, anchorDiff, session, start, signedDiff] =
      c,
    diff = signedDiff | 0,
    size = Math.abs(diff),
    zero = anchorSession === 0,
    inline = session !== 0 && anchorSession === session,
    predicted = inline ? (anchorStart + anchorDiff + 1) >>> 0 : 0,
    delta = (start - predicted) >>> 0,
    control = inline
      ? 66 |
        Number(anchorDiff > 1) |
        (Number(delta !== 0) << 2) |
        (Number(anchorStart !== 0) << 3) |
        (Number(anchorDiff === 0) << 4) |
        (Number(size !== 1) << 5) |
        (Number(diff < 0) << 7)
      : Number(session !== 0) |
        (Number(!zero && anchorSession !== session) << 1) |
        (Number(delta !== 0) << 2) |
        (Number(anchorStart !== 0) << 3) |
        (Number(anchorDiff !== (zero ? 0 : 1)) << 4) |
        (Number(size !== 1) << 5) |
        (Number(zero) << 6) |
        (Number(diff < 0) << 7),
    bytes = [control]
  if (inline || control & 1) word(bytes, session)
  if (!inline && control & 2) word(bytes, anchorSession)
  if (control & 8) uint(bytes, anchorStart)
  if (inline ? control & 1 : control & 16) uint(bytes, anchorDiff)
  if (control & 4) uint(bytes, (delta << 1) ^ -(delta >>> 31))
  if (control & 32) uint(bytes, size)
  return Uint8Array.from(bytes)
}

/** Supplies fixed coordinates as an explicit binary Insertion fixture. */
export function insertionFixture<T>([
  coordinates,
  footage,
]: CoordinateInsertion<T>): readonly [
  Uint8Array,
  (readonly (T | undefined)[])?,
] {
  return footage === undefined
    ? [insertion(coordinates)]
    : [insertion(coordinates), footage]
}

/** Encodes one Author's complete removal claims, or membership alone. */
export function acknowledgement([
  author,
  ...claims
]: readonly number[]): Uint8Array {
  const bytes: number[] = []
  uint(bytes, author)
  for (let at = 0; at < claims.length; at += 2) {
    word(bytes, claims[at])
    uint(bytes, claims[at + 1])
  }
  return Uint8Array.from(bytes)
}

/** Inspects authored standalone operations and combined mask packets for coordinate assertions. */
export function gossipInsertions<T>(
  packet: Gossip<T, 'list'>
): CoordinateInsertion<T>[] {
  const result: CoordinateInsertion<T>[] = []
  for (let entry = 1; entry < packet.length; ++entry) {
    const data = packet[entry]
    if (!Array.isArray(data)) continue
    const bytes = data[0] as Uint8Array
    let at = 0
    const number = () => {
      let value = 0
      for (let shift = 0; shift <= 28; shift += 7) {
        const part = bytes[at++]
        if (part === undefined) throw new RangeError('Truncated fixture Cues')
        value |= (part & 127) << shift
        if (!(part & 128)) return value >>> 0
      }
      throw new RangeError('Invalid fixture uint32')
    }
    const session = () => {
      const value =
        (bytes[at] |
          (bytes[at + 1] << 8) |
          (bytes[at + 2] << 16) |
          (bytes[at + 3] << 24)) >>>
        0
      at += 4
      return value
    }
    if (bytes[0] === 255 && bytes[1] === 1) {
      at = 2
      const count = number()
      number()
      const tail: number[] = []
      uint(tail, count)
      const snapshot = Uint8Array.from([
        3,
        0,
        ...bytes.subarray(at),
        ...tail.reverse(),
      ])
      for (const coordinates of sequenceMetadata(snapshot).insertions)
        result.push([coordinates])
      continue
    }
    if (bytes[0] === 255) {
      if (bytes[1] >= 4 && bytes[1] <= 9)
        throw new Error('Use snapshot metadata for a packed group')
      at = 1
    }
    const control = bytes[at++],
      inline = (control & 66) === 66,
      currentSession = inline || control & 1 ? session() : 0,
      anchorSession = inline
        ? currentSession
        : control & 64
          ? 0
          : control & 2
            ? session()
            : currentSession,
      anchorStart = control & 8 ? number() : 0,
      anchorDiff = inline
        ? control & 1
          ? number()
          : control & 16
            ? 0
            : 1
        : control & 16
          ? number()
          : control & 64
            ? 0
            : 1,
      encodedDelta = control & 4 ? number() : 0,
      delta = (encodedDelta >>> 1) ^ -(encodedDelta & 1),
      predicted =
        anchorSession === currentSession &&
        anchorSession | anchorStart | anchorDiff
          ? (anchorStart + anchorDiff + 1) >>> 0
          : 0,
      start = (predicted + delta) >>> 0,
      size = control & 32 ? number() : 1,
      coordinates = [
        anchorSession,
        anchorStart,
        anchorDiff,
        currentSession,
        start,
        control & 128 ? -size : size,
      ]
    result.push(
      (coordinates[5] > 0
        ? [coordinates, data[1]]
        : [coordinates]) as CoordinateInsertion<T>
    )
  }
  return result
}

function uint(bytes: number[], value: number) {
  value >>>= 0
  while (value >= 128) {
    bytes.push((value & 127) | 128)
    value >>>= 7
  }
  bytes.push(value)
}
function word(bytes: number[], value: number) {
  bytes.push(
    value & 255,
    (value >>> 8) & 255,
    (value >>> 16) & 255,
    value >>> 24
  )
}
