import {
  emptySequence,
  publish,
  observe,
} from '../../../../.helpers/replica.ts'
import { insertion, acknowledgement } from '../../../../.shared/cues.ts'
/** Visible head resolution must agree across local masking, remote application and hydration. */
import { describe, expect, it } from 'vitest'
import { Projection } from '../../../../../src/typescript/class.ts'
describe('head projection boundary', () => {
  /**
   * `head`, `gate`, and `tail` are Projection cursors. They identify Strips
   * containing visible projected Frames, not Structural Order boundaries.
   * Therefore `head` must contain Projection position 0 even when zero-length
   * fragments or reducing Strips structurally precede that Frame.
   */
  it('keeps head on the left-most projected Frame after a head removal', () => {
    const author = new Projection<'list', string>({
      mode: 'list',
      authorID: 1,
      trustedSequence: emptySequence,
    })
    const insertion = publish(author, () =>
      author.insert({ value: ['a', 'b', 'c'], at: 0 })
    )
    const removal = publish(author, () => author.remove({ start: 0, end: 1 }))
    const applied = new Projection<'list', string>({
      mode: 'list',
      authorID: 2,
      trustedSequence: emptySequence,
    })
    applied.apply(insertion)
    applied.apply(removal)
    const hydrated = new Projection<'list', string>({
      mode: 'list',
      authorID: 3,
      trustedSequence: author.sequence(),
    })
    for (const projection of [author, applied, hydrated]) {
      expect(projection.footage()).toEqual(['b', 'c'])
      expect(projection.frame({ at: 0 })).toBe('b')
    }
    expect(applied.footage()).toEqual(author.footage())
    expect(hydrated.footage()).toEqual(author.footage())
  })
})
