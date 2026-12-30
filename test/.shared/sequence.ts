import type { Sequence } from '../../src/typescript/types/data.js'
import { sequenceMetadata } from '../../benchmark/.shared/sequence.ts'
import type { Coordinates } from './cues.ts'

export type CoordinateInsertion<T> = readonly [
  coordinates: readonly number[],
  footage?: readonly (T | undefined)[],
]
/** Shared document identity for fixed-coordinate fixtures; generated tests use fresh public snapshots. */
export const fixtureID = 'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA'
export const emptySequence = makeSequence<never>([], [])

/** Writes fixed canonical snapshot records independently, without compression or runtime export. */
export function makeSequence<T>(
  frontiers: readonly (readonly number[])[],
  insertions: readonly CoordinateInsertion<T>[]
): Sequence<T, 'list'> {
  const bytes = [3],
    footage: (T | undefined)[] = [],
    sessions = new Map<number, number>()
  function uint(value: number) {
    value >>>= 0
    while (value >= 128) {
      bytes.push((value & 127) | 128)
      value >>>= 7
    }
    bytes.push(value)
  }
  function session(value: number) {
    if (!value) {
      uint(0)
      return
    }
    const known = sessions.get(value)
    uint(known === undefined ? 1 : known + 1)
    if (known !== undefined) return
    sessions.set(value, sessions.size + 1)
    bytes.push(
      value & 255,
      (value >>> 8) & 255,
      (value >>> 16) & 255,
      value >>> 24
    )
  }
  function signed(value: number) {
    uint((value << 1) ^ -(value >>> 31))
  }
  uint(frontiers.length)
  for (const [author, ...claims] of frontiers) {
    uint(claims.length + 1)
    uint(author)
    for (let at = 0; at < claims.length; at += 2) {
      session(claims[at])
      uint(claims[at + 1])
    }
  }
  let previousSession = 0,
    previousStart = 0,
    previousSize = 0
  for (const [coordinates, values] of insertions) {
    const [
        anchorSession,
        anchorStart,
        anchorDiff,
        currentSession,
        start,
        signedDiff,
      ] = coordinates as unknown as Coordinates,
      diff = signedDiff | 0,
      size = Math.abs(diff),
      zero = anchorSession === 0 && anchorDiff === 0,
      predicted =
        currentSession === previousSession
          ? (previousStart + previousSize + 1) >>> 0
          : 0,
      anchor = anchorSession === previousSession ? previousStart : 0,
      anchorDelta = (anchorStart - anchor) >>> 0,
      delta = (start - predicted) >>> 0,
      control =
        Number(currentSession !== previousSession) |
        (Number(!zero && anchorSession !== currentSession) << 1) |
        (Number(delta !== 0) << 2) |
        (Number(anchorDelta !== 0) << 3) |
        (Number(anchorDiff === 0) << 4) |
        (Number(size !== 1) << 5) |
        (Number(anchorDiff > 1 || zero) << 6) |
        (Number(diff < 0) << 7)
    bytes.push(control)
    if (control & 1) session(currentSession)
    if (control & 2) session(anchorSession)
    if (control & 8) signed(anchorDelta)
    if (control & 64 && !(control & 16)) uint(anchorDiff)
    if (control & 4) signed(delta)
    if (control & 32) uint(size)
    previousSession = currentSession
    previousStart = start
    previousSize = size
    if (diff > 0)
      for (let index = 0; index < diff; ++index) footage.push(values?.[index])
  }
  const footer = bytes.length
  uint(insertions.length)
  const reversed = bytes.splice(footer).reverse()
  bytes.push(...reversed)
  return [fixtureID, Uint8Array.from(bytes), footage]
}

/** Returns canonical records and their retained positive Footage spans for assertions. */
export function sequenceInsertions<T>(
  sequence: Sequence<T, 'list'>
): CoordinateInsertion<T>[] {
  const result: CoordinateInsertion<T>[] = []
  const metadata = sequenceMetadata(sequence[1])
  const omitted = new Set(metadata.omittedFootage)
  let offset = 0
  for (const [index, coordinates] of metadata.insertions.entries()) {
    const count = coordinates[5] | 0
    result.push(
      count > 0 && !omitted.has(index)
        ? [coordinates, sequence[2].slice(offset, offset + count)]
        : [coordinates]
    )
    if (count > 0 && !omitted.has(index)) offset += count
  }
  return result
}

/** Reads Author membership and retained removal claims. */
export function sequenceFrontiers(
  sequence: Sequence<unknown, 'list'>
): number[][] {
  return sequenceMetadata(sequence[1]).frontiers
}
