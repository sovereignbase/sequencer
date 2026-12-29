import {
  emptySequence,
  publish,
  observe,
} from '../../../../.helpers/replica.ts'
import {
  insertion,
  acknowledgement,
  gossipInsertions,
} from '../../../../.shared/cues.ts'
/** Author identifier used in Acknowledgements is shared across tabs; authoring Session clocks and Insertion identities remain per-instance. */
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
/**
 * Delivers one Gossip update between two live replicas and returns any generated
 * acknowledgements to the author.
 *
 * Both replicas use Author 42 in this regression, so every acknowledgement must
 * still identify that shared Author even though the two Projection instances
 * maintain independent increase and decrease Clocks.
 */
/** Returns Acknowledgements under the shared Author identity while preserving distinct authoring Sessions. */
const gossip = <T>(
  author: Projection<'list', T>,
  receiver: Projection<'list', T>,
  update: Gossip<T, 'list'>
): void => {
  const acknowledgements = observe(receiver, () =>
    receiver.apply(update)
  ).gossip
  if (acknowledgements) {
    for (const acknowledgement of acknowledgements.slice(1))
      expect(acknowledgement[0]).toBe(42)
    author.apply(acknowledgements)
  }
}
describe('same author in multiple replicas', () => {
  /**
   * Verifies that two simultaneously active Projection instances may share the
   * same Author identity without sharing their local Session Clocks.
   */
  it('keeps per-instance Clocks independent across concurrent tabs', () => {
    // Establish the common retained document.
    const seed = new Projection<'list', string>({
      mode: 'list',
      authorID: 1,
      trustedSequence: emptySequence,
    })
    seed.insert({ value: ['a', 'b', 'c', 'd'], at: 0 })
    const sequence: Sequence<string, 'list'> = seed.sequence()
    // Simulate two concurrently active tabs belonging to the same Author.
    const left = new Projection<'list', string>({
      mode: 'list',
      authorID: 42,
      trustedSequence: sequence,
    })
    const right = new Projection<'list', string>({
      mode: 'list',
      authorID: 42,
      trustedSequence: sequence,
    })
    // Sharing an Author must not make independent instances reuse the same
    // increase or decrease Session Clock.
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
    // Exchange the independently authored mutations and acknowledgements.
    gossip(left, right, leftInsert)
    gossip(left, right, leftReplace)
    gossip(right, left, rightRemove)
    gossip(right, left, rightInsert)
    expectConverged(left, [right])
    // Continue editing from the converged live state on both tabs.
    const leftTail = publish(left, () =>
      left.insert({ value: ['left-tail'], at: left.length })
    )
    const rightHead = publish(right, () =>
      right.replace({ value: ['right-head'], start: 0, end: 1 })
    )
    gossip(right, left, rightHead)
    gossip(left, right, leftTail)
    /**
     * Reconstruct the complete operation set from the original retained
     * Sequence using a different delivery order.
     *
     * The replay uses the same Author identity again but receives only the
     * already-authored Gossip, so its locally generated Clocks are irrelevant to
     * the deterministic result.
     */
    const replay = new Projection<'list', string>({
      mode: 'list',
      authorID: 42,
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
