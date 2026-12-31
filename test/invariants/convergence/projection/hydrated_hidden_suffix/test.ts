import type { CoordinateInsertion } from '../../../../.shared/sequence.ts'
import {
  emptySequence,
  publish,
  observe,
} from '../../../../.helpers/replica.ts'
import { insertion } from '../../../../.shared/cues.ts'
/** Hidden structural suffixes must not become visible-tail lookup endpoints. */
import {
  makeSequence,
  sequenceInsertions,
} from '../../../../.shared/sequence.ts'
import { expect, it } from 'vitest'
import { Projection } from '../../../../../src/typescript/class.ts'
it('retains its visible tail across concurrent removals of the same suffix', () => {
  const insertions: Array<CoordinateInsertion<number>> = []
  for (let index = 0; index < 18; ++index)
    insertions.push([
      [0, 0, 0, 1000 - index, 0, index === 17 ? 4 : 1],
      index === 17 ? [17, 18, 19, 20] : [index],
    ])
  // Concurrent masks share one original suffix; repeated removal cannot move visible tail into hidden history.
  for (let index = 0; index < 46; ++index)
    insertions.push([[983, 0, 1, 2000 - index, 0, 4294967293]])
  const projection = new Projection<'list', number>({
    mode: 'list',

    trustedSequence: makeSequence(insertions),
  })
  const expected = Array.from({ length: 18 }, (_, index) => index)
  expect(projection.footage()).toEqual(expected)
  const hydrated = new Projection<'list', number>({
    mode: 'list',

    trustedSequence: projection.sequence(),
  })
  expect(hydrated.footage()).toEqual(expected)
  expect(hydrated.frame({ at: 17 })).toBe(17)
  projection.apply(
    publish(hydrated, () => hydrated.insert({ value: [64], at: 18 }))
  )
  expect(projection.footage()).toEqual([...expected, 64])
  expect(hydrated.footage()).toEqual(projection.footage())
})
it('retains visible root boundaries across an hidden suffix', () => {
  const insertions: Array<CoordinateInsertion<number>> = []
  for (let index = 0; index < 64; ++index) {
    const session = 1000 - index
    insertions.push([[0, 0, 0, session, 0, 1], [index]])
    if (index >= 17)
      insertions.push([[session, 0, 0, 2000, (index - 17) * 2, 0xffffffff]])
  }
  const projection = new Projection<'list', number>({
    mode: 'list',

    trustedSequence: makeSequence(insertions),
  })
  const expected = Array.from({ length: 17 }, (_, index) => index)
  expect(projection.footage()).toEqual(expected)
  const hydrated = new Projection<'list', number>({
    mode: 'list',

    trustedSequence: projection.sequence(),
  })
  expect(hydrated.footage()).toEqual(expected)
  expect(hydrated.frame({ at: 16 })).toBe(16)
  projection.apply(
    publish(hydrated, () => hydrated.insert({ value: [64], at: 17 }))
  )
  expect(projection.footage()).toEqual([...expected, 64])
  expect(hydrated.footage()).toEqual(projection.footage())
})
it.each([17, 28, 31])(
  'retains %i visible Frames while hydrating an hidden suffix',
  (visibleCount) => {
    const source = new Projection<'list', number>({
      mode: 'list',

      trustedSequence: emptySequence,
    })
    for (let index = 0; index < 64; ++index)
      source.insert({ value: [index], at: source.length })
    source.remove({ start: visibleCount })
    const snapshot = source.sequence()
    expect(
      sequenceInsertions(snapshot).some(
        (entry) => ((entry[0] as ReadonlyArray<number>)[5] | 0) < 0
      )
    ).toBe(true)
    const hydrated = new Projection<'list', number>({
      mode: 'list',

      trustedSequence: snapshot,
    })
    expect(hydrated.footage()).toEqual(
      Array.from({ length: visibleCount }, (_, index) => index)
    )
    expect(hydrated.frame({ at: visibleCount - 1 })).toBe(visibleCount - 1)
    const gossip = publish(hydrated, () =>
      hydrated.insert({ value: [64], at: hydrated.length })
    )
    source.apply(gossip)
    expect(source.footage()).toEqual(hydrated.footage())
    expect(hydrated.footage()).toEqual([
      ...Array.from({ length: visibleCount }, (_, index) => index),
      64,
    ])
  }
)
