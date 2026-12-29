import {
  emptySequence,
  publish,
  observe,
} from '../../../../.helpers/replica.ts'
import { insertion, acknowledgement } from '../../../../.shared/cues.ts'
/** Missing canonical dependencies stay invisible until their parent extent becomes available. */
import { describe, expect, it } from 'vitest'
import { Projection } from '../../../../../src/typescript/class.ts'
describe('causal staging', () => {
  /**
   * Verifies that an operation whose causal parent has not arrived yet is retained
   * instead of discarded, and becomes visible once that dependency is later
   * delivered.
   */
  it('retains a child and resolves it when its missing parent arrives', () => {
    const source = new Projection<'list', string>({
      mode: 'list',
      authorID: 21,
      trustedSequence: emptySequence,
    })
    // Author the parent first.
    const parent = publish(source, () =>
      source.insert({ value: ['parent'], at: 0 })
    )
    // Author the child after it, making the child causally dependent on parent.
    const child = publish(source, () =>
      source.insert({ value: ['child'], at: 1 })
    )
    const target = new Projection<'list', string>({
      mode: 'list',
      authorID: 22,
      trustedSequence: emptySequence,
    })
    // Deliver the child before its parent. The update is accepted and retained,
    // but cannot yet produce visible Footage.
    expect(observe(target, () => target.apply(child)).violations).toEqual([])
    expect(target.footage()).toEqual([])
    // Once the missing parent arrives, the staged child can resolve against its
    // authored anchor and the complete causal chain becomes visible.
    expect(observe(target, () => target.apply(parent)).violations).toEqual([])
    expect(target.footage()).toEqual(source.footage())
  })
})
