import {
  emptySequence,
  publish,
  observe,
} from '../../../../.helpers/replica.ts'
import { insertion, acknowledgement } from '../../../../.shared/cues.ts'
/** Remote edits must maintain valid lookup state without intermediate reads repairing the local gate. */
import { describe, expect, it } from 'vitest'
import { Projection } from '../../../../../src/typescript/class.ts'
import type { Gossip } from '../../../../../src/typescript/types/data.ts'
/**
 * Delivers one locally authored mutation to the live peer and returns any
 * acknowledgement to its author.
 *
 * The peers stay synchronized after every edit, but no `value()` lookup is
 * performed while the mutation history is being built.
 */
const gossip = <T>(
  author: Projection<'list', T>,
  receiver: Projection<'list', T>,
  delta: Gossip<T, 'list'>
): void => {
  const acknowledgements = observe(receiver, () => receiver.apply(delta)).gossip
  if (acknowledgements) author.apply(acknowledgements)
}
describe('unobserved live peer lookup', () => {
  /**
   * Verifies that Projection lookup remains correct after a long live edit history
   * even when no intermediate Frames have been read.
   */
  it('resolves every Frame after several edits without intermediate reads', () => {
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
    // Build and repeatedly replace/remove the first visible region.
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
    // Rebuild the head again and introduce additional Footage after it.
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
    // Extend and mutate the middle/tail of the increasingly fragmented state.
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
    // Finish with further head and middle mutations, still without reading any
    // individual Projection Frame.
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
    gossip(
      state,
      peer,
      publish(state, () => state.remove({ start: 4, end: 6 }))
    )
    gossip(
      state,
      peer,
      publish(state, () => state.insert({ value: [15, 15], at: 0 }))
    )
    const finalReplacement = publish(peer, () =>
      peer.replace({ value: [16, 16], start: 2, end: 4 })
    )
    gossip(peer, state, finalReplacement)
    expect(peer.length).toBe(state.length)
    expect(state.length).toBe(8)
    // Read every Frame only after the complete mutation history has settled.
    const stateValues = Array.from({ length: state.length }, (_, index) =>
      state.frame({ at: index })
    )
    const peerValues = Array.from({ length: peer.length }, (_, index) =>
      peer.frame({ at: index })
    )
    expect(peerValues).toEqual(stateValues)
    expect(stateValues).toEqual([15, 15, 16, 16, 14, 14, 10, 10])
  })
})
