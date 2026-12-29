import {
  emptySequence,
  publish,
  observe,
} from '../../../../.helpers/replica.ts'
import { insertion, acknowledgement } from '../../../../.shared/cues.ts'
/** Hydration and stale redelivery must retain complete causal subtrees of independent roots. */
import { describe, expect, it } from 'vitest'
import { Projection } from '../../../../../src/typescript/class.ts'
import type {
  Gossip,
  Sequence,
} from '../../../../../src/typescript/types/data.ts'
import { deliver } from '../../../../.helpers/replica.ts'
describe('concurrent root restart', () => {
  /**
   * Verifies that a concurrent root and the complete causal subtree of another
   * root survive restart and stale redelivery without becoming interleaved,
   * duplicated, or lost.
   */
  it('preserves complete root subtrees through restart and redelivery', () => {
    const primary = new Projection<'list', string>({
      mode: 'list',
      authorID: 1,
      trustedSequence: emptySequence,
    })
    const concurrent = new Projection<'list', string>({
      mode: 'list',
      authorID: 2,
      trustedSequence: emptySequence,
    })
    const mutations: Array<Gossip<string, 'list'>> = [
      publish(primary, () =>
        primary.insert({ value: ['root-0', 'root-1'], at: 0 })
      ),
      publish(
        // First virtual-root competitor.
        primary,
        () => primary.insert({ value: ['first'], at: 0 })
      ),
      publish(
        // Child anchored to the primary root's zero boundary.
        concurrent,
        () => concurrent.insert({ value: ['concurrent'], at: 0 })
      ),
      publish(
        // Independent virtual-root competitor.
        // Primary descendants remain causal children without observing the competing root.
        primary,
        () =>
          // Primary descendants remain causal children without observing the competing root.
          primary.insert({ value: ['third'], at: 0 })
      ),
      publish(primary, () => primary.insert({ value: ['fourth'], at: 0 })),
      publish(primary, () => primary.insert({ value: ['fifth'], at: 0 })),
    ]
    const empty = emptySequence
    // Reconstruct the complete history without interruption.
    const ordered = deliver(empty, mutations)
    // Reconstruct the same history with a restart after the third delivery,
    // exercising retained state and subsequent redelivery.
    const restarted = deliver(empty, mutations, 3)
    // Restart and redelivery must not change subtree ownership or ordering.
    expect(restarted.footage()).toEqual(ordered.footage())
    // Every authored Frame must remain present exactly once.
    expect(ordered.length).toBe(7)
    expect(new Set(ordered.footage())).toEqual(
      new Set([
        'concurrent',
        'fifth',
        'fourth',
        'third',
        'first',
        'root-0',
        'root-1',
      ])
    )
  })
})
