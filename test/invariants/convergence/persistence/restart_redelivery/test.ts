import {
  emptySequence,
  publish,
  observe,
} from '../../../../.helpers/replica.ts'
import { insertion, acknowledgement } from '../../../../.shared/cues.ts'
/** Arrival reordering, hydration and duplicate prefix replay must preserve the same visible Projection. */
import { expect, describe, it } from 'vitest'
import { Projection } from '../../../../../src/typescript/class.ts'
import type {
  Gossip,
  Sequence,
} from '../../../../../src/typescript/types/data.ts'
import { deliver, shuffle_mutations } from '../../../../.helpers/replica.ts'
describe('restart and redelivery', () => {
  /**
   * Verifies that convergence survives hostile delivery order, reconstruction from
   * a retained Sequence, and later redelivery of already integrated Gossip.
   */
  it('converges through hostile delivery, project, and stale redelivery', () => {
    // Begin from an empty retained Sequence.
    const retained: Sequence<string, 'list'> = emptySequence
    // Five independent authors each create one concurrent root insertion.
    const mutations: Array<Gossip<string, 'list'>> = [41, 42, 43, 44, 45].map(
      (author) => {
        const projection = new Projection<'list', string>({
          mode: 'list',
          authorID: author,
          trustedSequence: emptySequence,
        })
        try {
          return publish(projection, () =>
            projection.insert({ value: [`author-${author}`], at: 0 })
          )
        } finally {
          projection.destroy()
        }
      }
    )
    // Reference reconstruction in collection order.
    const ordered = deliver(retained, mutations)
    /**
     * Reconstruct the same operation set in a deterministic hostile order and
     * restart the receiver halfway through delivery.
     */
    const restarted = deliver(
      retained,
      shuffle_mutations(mutations, 0xc0ffee),
      Math.ceil(mutations.length / 2)
    )
    /**
     * Redeliver every original mutation after the restarted receiver has
     * already integrated the complete operation set.
     *
     * Duplicate Gossip must be ignored semantically.
     */
    for (const mutation of mutations) restarted.apply(mutation)
    // Recreate one author directly from the final retained Sequence.
    const compacted_on_project = new Projection<'list', string>({
      mode: 'list',
      authorID: 43,
      trustedSequence: restarted.sequence(),
    })
    // Arrival order, restart, redelivery, and projection-time normalization must all
    // preserve the exact same visible Projection.
    expect(restarted.footage()).toEqual(ordered.footage())
    expect(compacted_on_project.footage()).toEqual(ordered.footage())
    expect(new Set(ordered.footage())).toEqual(
      new Set([41, 42, 43, 44, 45].map((author) => `author-${author}`))
    )
    ordered.destroy()
    restarted.destroy()
    compacted_on_project.destroy()
  })
})
