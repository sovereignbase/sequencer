import {
  emptySequence,
  publish,
  observe,
} from '../../../../.helpers/replica.ts'
import { insertion, gossipInsertions } from '../../../../.shared/cues.ts'

import { describe, expect, it } from 'vitest'
import { Projection } from '../../../../../src/typescript/class.ts'
import type {
  Gossip,
  Sequence,
} from '../../../../../src/typescript/types/data.ts'
/**
 * Materializes every visible Frame for exact Projection comparison.
 */
/** Reads visible Frames independently of snapshot compaction and internal cache shape. */
const project = <T>(sequence: Projection<'list', T>): Array<T | undefined> =>
  Array.from({ length: sequence.length }, (_, index) =>
    sequence.frame({ at: index })
  )
/**
 * Verifies that every supplied replica exposes the same visible Projection as
 * the expected replica.
 */
/** Compares all complete receivers with one expected visible Projection. */
const expectConverged = <T>(
  expected: Projection<'list', T>,
  replicas: Array<Projection<'list', T>>
): void => {
  for (const replica of replicas) {
    expect(replica.length).toBe(expected.length)
    expect(project(replica)).toEqual(project(expected))
  }
}

const gossip = <T>(
  receiver: Projection<'list', T>,
  update: Gossip<T, 'list'>
): void => {
  receiver.apply(update)
}
describe('independent replica Sessions', () => {
  it('keeps per-instance Clocks independent across concurrent tabs', () => {
    // Establish the common retained document.
    const seed = new Projection<'list', string>({
      mode: 'list',

      trustedSequence: emptySequence,
    })
    seed.insert({ value: ['a', 'b', 'c', 'd'], at: 0 })
    const sequence: Sequence<string, 'list'> = seed.sequence()
    // Simulate two concurrently active tabs.
    const left = new Projection<'list', string>({
      mode: 'list',

      trustedSequence: sequence,
    })
    const right = new Projection<'list', string>({
      mode: 'list',

      trustedSequence: sequence,
    })
    // Independent instances use independent increase and decrease Session Clocks.
    // Both tabs independently mutate the same retained origin.
    const leftInsert = publish(left, () =>
      left.insert({ value: ['left-0', 'left-1'], at: 1 })
    )
    const leftReplace = publish(left, () =>
      left.replace({ value: ['left-r0', 'left-r1'], start: 2, end: 4 })
    )
    const rightInsert = publish(right, () =>
      right.insert({ value: ['right-0', 'right-1'], at: 3 })
    )
    const rightRemove = publish(right, () => right.remove({ start: 1, end: 3 }))
    expect(gossipInsertions(leftInsert)[0][0][3]).not.toBe(
      gossipInsertions(rightInsert)[0][0][3]
    )
    expect(gossipInsertions(leftReplace)[0][0][3]).not.toBe(
      gossipInsertions(rightRemove)[0][0][3]
    )
    // Exchange the independently authored mutations.
    gossip(right, leftInsert)
    gossip(right, leftReplace)
    gossip(left, rightRemove)
    gossip(left, rightInsert)
    expectConverged(left, [right])
    // Continue editing from the converged live state on both tabs.
    const leftTail = publish(left, () =>
      left.insert({ value: ['left-tail'], at: left.length })
    )
    const rightHead = publish(right, () =>
      right.replace({ value: ['right-head'], start: 0, end: 1 })
    )
    gossip(left, rightHead)
    gossip(right, leftTail)

    const replay = new Projection<'list', string>({
      mode: 'list',

      trustedSequence: sequence,
    })
    for (const update of [
      rightHead,
      leftTail,
      rightRemove,
      rightInsert,
      leftReplace,
      leftInsert,
    ])
      replay.apply(update)
    // Live exchange and reordered replay must resolve to the same Projection.
    expectConverged(left, [right, replay])
  })
})
