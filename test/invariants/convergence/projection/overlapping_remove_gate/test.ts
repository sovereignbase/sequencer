import {
  emptySequence,
  publish,
  observe,
} from '../../../../.helpers/replica.ts'
import { insertion, acknowledgement } from '../../../../.shared/cues.ts'
/** Overlapping masks must shift the gate only by newly consumed original Frames. */
import { describe, expect, it } from 'vitest'
import { Projection } from '../../../../../src/typescript/class.ts'
import type { Gossip } from '../../../../../src/typescript/types/data.ts'
import { deliver } from '../../../../.helpers/replica.ts'
describe('overlapping remove gate', () => {
  /**
   * Verifies that remote overlapping reducing operations keep the receiver's gate
   * on surviving content with the correct visible index.
   */
  it('keeps the gate index correct across overlapping removals', () => {
    // Establish the retained two-Frame origin shared by all replicas.
    const seed = new Projection<'list', string>({
      mode: 'list',
      authorID: 1,
      trustedSequence: emptySequence,
    })
    seed.insert({ value: ['base-0', 'base-1'], at: 0 })
    const sequence = seed.sequence()
    // Fork three independent authors from the same retained Sequence.
    const replicas = [0, 1, 2].map(
      (index) =>
        new Projection<'list', string>({
          mode: 'list',
          authorID: 100 + index,
          trustedSequence: sequence,
        })
    )
    const mutations: Array<Gossip<string, 'list'>> = [
      publish(replicas[2], () => replicas[2].remove({ start: 0, end: 2 })),
      publish(
        // Mask owns the original base Frames.
        replicas[0],
        () => replicas[0].insert({ value: ['middle-0', 'middle-1'], at: 1 })
      ),
      publish(
        // Concurrent content survives that mask.
        replicas[2],
        () =>
          replicas[2].insert({ value: ['tail-0', 'tail-1', 'tail-2'], at: 0 })
      ),
      publish(replicas[1], () =>
        replicas[1].replace({
          value: ['replacement-0', 'replacement-1'],
          start: 0,
          end: 2,
        })
      ),
      publish(replicas[1], () => replicas[1].remove({ start: 0, end: 2 })),
      publish(
        // A later mask owns replacement content, not the earlier base.
        replicas[2],
        () => replicas[2].remove({ start: 2, end: 3 })
      ),
    ]
    // Baseline reconstruction in collection order.
    const ordered = deliver(sequence, mutations)
    // Reconstruct the same operation set in a unordered order where later
    // reducing operations arrive before the historical edits they depend on.
    const unordered = deliver(sequence, [
      mutations[5],
      mutations[4],
      mutations[2],
      mutations[0],
      mutations[3],
      mutations[1],
    ])
    // Delivery order must not change the visible Projection.
    expect(unordered.footage()).toEqual(ordered.footage())
  })
})
