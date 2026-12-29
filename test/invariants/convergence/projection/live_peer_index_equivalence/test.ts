import {
  emptySequence,
  publish,
  observe,
} from '../../../../.helpers/replica.ts'
import { insertion, acknowledgement } from '../../../../.shared/cues.ts'
/** Every indexed read must agree after each live Gossip exchange despite independent traversal caches. */
import { describe, expect, it } from 'vitest'
import { Projection } from '../../../../../src/typescript/class.ts'
import type { Gossip } from '../../../../../src/typescript/types/data.ts'
/**
 * Verifies that two live peers expose exactly the same visible Projection.
 *
 * The comparison is intentionally performed through public Projection
 * positions rather than internal Strip or jump state. Local traversal caches
 * may differ between peers, but every visible position must resolve to the same
 * Footage.
 */
const expect_same_projection = <T>(
  left: Projection<'list', T>,
  right: Projection<'list', T>
): void => {
  expect(right.length).toBe(left.length)
  for (let index = 0; index < left.length; ++index)
    expect(right.frame({ at: index })).toBe(left.frame({ at: index }))
}
/**
 * Delivers one locally authored Gossip update immediately to the other peer,
 * returns any acknowledgement to the author, and verifies convergence after
 * that delivery.
 *
 * This keeps both peers synchronized while allowing their local traversal and
 * jump state to evolve independently.
 */
const gossip = <T>(
  author: Projection<'list', T>,
  receiver: Projection<'list', T>,
  delta: Gossip<T, 'list'>
): void => {
  const acknowledgements = observe(receiver, () => receiver.apply(delta)).gossip
  if (acknowledgements) author.apply(acknowledgements)
  expect_same_projection(author, receiver)
}
describe('live peer projection-position equivalence through jumps', () => {
  /**
   * Verifies projection-position lookup equivalence after a long sequence of
   * inserts, replacements, and removals that repeatedly create positive and
   * negative Strips and fragment the same structural regions.
   */
  it('returns the same Footage from every projection position', () => {
    const state = new Projection<'list', number>({
      mode: 'list',
      authorID: 1,
      trustedSequence: emptySequence,
    })
    const peer = new Projection<'list', number>({
      mode: 'list',
      authorID: 2,
      trustedSequence: emptySequence,
    })
    gossip(
      state,
      peer,
      publish(state, () => state.insert({ value: [1, 1], at: 0 }))
    )
    gossip(
      state,
      peer,
      publish(state, () => state.replace({ value: [2, 2], start: 0, end: 2 }))
    )
    gossip(
      state,
      peer,
      publish(state, () => state.remove({ start: 0, end: 2 }))
    )
    gossip(
      state,
      peer,
      publish(state, () => state.insert({ value: [3, 3], at: 0 }))
    )
    gossip(
      peer,
      state,
      publish(peer, () => peer.replace({ value: [4, 4], start: 0, end: 2 }))
    )
    gossip(
      state,
      peer,
      publish(state, () => state.insert({ value: [5, 5], at: 0 }))
    )
    gossip(
      state,
      peer,
      publish(state, () => state.replace({ value: [6, 6], start: 0, end: 2 }))
    )
    gossip(
      state,
      peer,
      publish(state, () => state.remove({ start: 0, end: 2 }))
    )
    gossip(
      state,
      peer,
      publish(state, () => state.insert({ value: [7, 7], at: 2 }))
    )
    gossip(
      peer,
      state,
      publish(peer, () => peer.replace({ value: [8, 8], start: 0, end: 2 }))
    )
    gossip(
      state,
      peer,
      publish(state, () => state.insert({ value: [9, 9], at: 4 }))
    )
    gossip(
      state,
      peer,
      publish(state, () => state.replace({ value: [10, 10], start: 2, end: 4 }))
    )
    gossip(
      state,
      peer,
      publish(state, () => state.remove({ start: 4, end: 6 }))
    )
    gossip(
      state,
      peer,
      publish(state, () => state.insert({ value: [11, 11], at: 2 }))
    )
    gossip(
      peer,
      state,
      publish(peer, () => peer.replace({ value: [12, 12], start: 2, end: 4 }))
    )
    gossip(
      state,
      peer,
      publish(state, () => state.insert({ value: [13, 13], at: 0 }))
    )
    gossip(
      state,
      peer,
      publish(state, () => state.replace({ value: [14, 14], start: 2, end: 4 }))
    )
    expect(state.length).toBe(8)
    expect(
      Array.from({ length: state.length }, (_, index) =>
        state.frame({ at: index })
      )
    ).toEqual([13, 13, 14, 14, 12, 12, 10, 10])
  })
})
