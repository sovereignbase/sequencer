import assert from 'node:assert/strict'
import { gossipInsertions, insertion } from '../../../test/.shared/cues.ts'

/** Drops ACKs, including those carried with removals. Preparation is never timed. */
export function withoutAcknowledgements(packet: unknown): unknown | undefined {
  const [id, ...entries] = packet as readonly unknown[]
  assert(typeof id === 'string')
  const result: unknown[] = [id]
  for (const entry of entries) {
    if (!Array.isArray(entry)) continue
    const cues = entry[0] as Uint8Array
    if (cues[0] !== 255) {
      result.push(entry)
      continue
    }
    // The lifecycle does not batch edits. These are native combined mask/ACK
    // packets, whose masks must still reach the peer with their original IDs.
    for (const [coordinates] of gossipInsertions([id, [cues]])) {
      assert(
        coordinates[5] < 0,
        'Unexpected packed edit in lifecycle transport'
      )
      result.push([insertion(coordinates), ...entry.slice(1)])
    }
  }
  return result.length > 1 ? result : undefined
}
