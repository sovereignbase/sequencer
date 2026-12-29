import {
  emptySequence,
  publish,
  observe,
} from '../../../../.helpers/replica.ts'
import { insertion, acknowledgement } from '../../../../.shared/cues.ts'
/** Restart must not let a replacement mask consume an unobserved independent root. */
import { describe, expect, it } from 'vitest'
import { Projection } from '../../../../../src/typescript/class.ts'
import type {
  Gossip,
  Sequence,
} from '../../../../../src/typescript/types/data.ts'
import { deliver } from '../../../../.helpers/replica.ts'
describe('concurrent replace remove restart', () => {
  /**
   * Verifies that a concurrent root insertion remains outside a causally authored
   * replacement, including when the receiving replica is restarted partway through
   * delivery.
   */
  it('keeps a concurrent root outside the causal replace remove', () => {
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
      publish(primary, () => primary.insert({ value: ['root'], at: 0 })),
      publish(
        // Primary virtual-root competitor.
        primary,
        () =>
          primary.insert({
            value: ['branch-0', 'branch-1', 'branch-2', 'branch-3'],
            at: 0,
          })
      ),
      publish(concurrent, () =>
        concurrent.insert({ value: ['concurrent'], at: 0 })
      ),
      publish(
        // Unobserved by the replacement author.
        primary,
        () => primary.insert({ value: ['replaced-head'], at: 0 })
      ),
      publish(
        // The mask names original Frames, so it cannot target the unobserved concurrent root.
        primary,
        () =>
          // The mask names original Frames, so it cannot target the unobserved concurrent root.
          primary.replace({
            value: ['replacement-0', 'replacement-1'],
            start: 0,
            end: 2,
          })
      ),
      publish(primary, () => primary.insert({ value: ['final-head'], at: 0 })),
    ]
    const empty = emptySequence
    // Reconstruct the complete Gossip history without interruption.
    const ordered = deliver(empty, mutations)
    // Reconstruct the same history while restarting during delivery.
    const restarted = deliver(empty, mutations, 3)
    // Restarting must not alter causal ownership or the resulting Projection.
    expect(restarted.footage()).toEqual(ordered.footage())
    // The replaced primary values are gone, while the independently authored
    // concurrent root survives outside the replacement Mask.
    expect(new Set(ordered.footage())).toEqual(
      new Set([
        'concurrent',
        'final-head',
        'replacement-0',
        'replacement-1',
        'branch-1',
        'branch-2',
        'branch-3',
        'root',
      ])
    )
  })
})
