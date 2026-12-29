import {
  emptySequence,
  publish,
  observe,
} from '../../../../.helpers/replica.ts'
import { insertion, acknowledgement } from '../../../../.shared/cues.ts'
/** Repeated live replacement and removal must have identical visible effects through local and remote paths. */
import { describe, expect, it } from 'vitest'
import { Projection } from '../../../../../src/typescript/class.ts'
import type { Gossip } from '../../../../../src/typescript/types/data.ts'
/**
 * Creates a repeated Footage range whose value identifies the operation that
 * produced it.
 */
const frames = (value: number, length: number): Array<number> =>
  new Array<number>(length).fill(value)
/**
 * Verifies that two continuously running peers expose exactly the same
 * Projection.
 *
 * Their internal Structural Order, fragmentation, gate position, and jump
 * caches may differ locally. Only the visible Projection is required to remain
 * equivalent.
 */
const expectLivePeers = (
  left: Projection<'list', number>,
  right: Projection<'list', number>
): void => {
  expect(right.length).toBe(left.length)
  expect(
    Array.from({ length: right.length }, (_, index) =>
      right.frame({ at: index })
    )
  ).toEqual(
    Array.from({ length: left.length }, (_, index) => left.frame({ at: index }))
  )
}
/**
 * Delivers one locally authored Gossip update immediately to the other peer,
 * returns any acknowledgement to its author, and verifies live Projection
 * equivalence before the next mutation is created.
 */
const gossip = (
  author: Projection<'list', number>,
  receiver: Projection<'list', number>,
  delta: Gossip<number, 'list'>
): void => {
  const acknowledgements = observe(receiver, () => receiver.apply(delta)).gossip
  if (acknowledgements) author.apply(acknowledgements)
  expectLivePeers(author, receiver)
}
describe('live replace then remove', () => {
  /**
   * Verifies that repeated replacement followed by removal produces the same
   * visible Projection through both the local mutation path and remote apply path.
   */
  it('keeps the local and remotely applied structures equivalent', () => {
    const primary = new Projection<'list', number>({
      mode: 'list',
      authorID: 3,
      trustedSequence: emptySequence,
    })
    const peer = new Projection<'list', number>({
      mode: 'list',
      authorID: 4,
      trustedSequence: emptySequence,
    })
    // Give reducing operations authored by each peer distinct clock identities.
    // Establish, replace, remove, and rebuild the initial range.
    gossip(
      primary,
      peer,
      publish(primary, () => primary.insert({ value: frames(1, 86), at: 0 }))
    )
    gossip(
      primary,
      peer,
      publish(primary, () =>
        primary.replace({ value: frames(2, 86), start: 0, end: 86 })
      )
    )
    gossip(
      primary,
      peer,
      publish(primary, () => primary.remove({ start: 0, end: 86 }))
    )
    gossip(
      primary,
      peer,
      publish(primary, () => primary.insert({ value: frames(3, 90), at: 0 }))
    )
    gossip(
      peer,
      primary,
      publish(peer, () =>
        peer.replace({ value: frames(4, 90), start: 0, end: 90 })
      )
    )
    // Add a new head range, replace across the existing boundary, remove that
    // head again, and rebuild through a remote replacement.
    gossip(
      primary,
      peer,
      publish(primary, () => primary.insert({ value: frames(5, 77), at: 0 }))
    )
    gossip(
      primary,
      peer,
      publish(primary, () =>
        primary.replace({ value: frames(6, 90), start: 77, end: 167 })
      )
    )
    gossip(
      primary,
      peer,
      publish(primary, () => primary.remove({ start: 0, end: 77 }))
    )
    gossip(
      primary,
      peer,
      publish(primary, () => primary.insert({ value: frames(7, 28), at: 0 }))
    )
    gossip(
      peer,
      primary,
      publish(peer, () =>
        peer.replace({ value: frames(8, 90), start: 28, end: 118 })
      )
    )
    // Continue editing through the fragmented middle of the Projection.
    gossip(
      primary,
      peer,
      publish(primary, () => primary.insert({ value: frames(9, 3), at: 118 }))
    )
    gossip(
      primary,
      peer,
      publish(primary, () =>
        primary.replace({ value: frames(10, 28), start: 0, end: 28 })
      )
    )
    gossip(
      primary,
      peer,
      publish(primary, () => primary.remove({ start: 28, end: 118 }))
    )
    gossip(
      primary,
      peer,
      publish(primary, () => primary.insert({ value: frames(11, 88), at: 31 }))
    )
    gossip(
      peer,
      primary,
      publish(peer, () =>
        peer.replace({ value: frames(12, 28), start: 0, end: 28 })
      )
    )
    // Exercise another replacement/remove cycle spanning previously split
    // ranges before rebuilding the head again.
    gossip(
      primary,
      peer,
      publish(primary, () => primary.insert({ value: frames(13, 42), at: 0 }))
    )
    gossip(
      primary,
      peer,
      publish(primary, () =>
        primary.replace({ value: frames(14, 3), start: 70, end: 73 })
      )
    )
    gossip(
      primary,
      peer,
      publish(primary, () => primary.remove({ start: 73, end: 161 }))
    )
    gossip(
      primary,
      peer,
      publish(primary, () => primary.insert({ value: frames(15, 96), at: 0 }))
    )
    gossip(
      peer,
      primary,
      publish(peer, () =>
        peer.replace({ value: frames(16, 96), start: 0, end: 96 })
      )
    )
    // Finish by extending the tail, replacing the head, and removing a later
    // fragmented range. Live equivalence is checked after every step.
    gossip(
      primary,
      peer,
      publish(primary, () => primary.insert({ value: frames(17, 66), at: 169 }))
    )
    gossip(
      primary,
      peer,
      publish(primary, () =>
        primary.replace({ value: frames(18, 96), start: 0, end: 96 })
      )
    )
    gossip(
      primary,
      peer,
      publish(primary, () => primary.remove({ start: 138, end: 166 }))
    )
  })
})
