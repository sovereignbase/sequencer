import {
  emptySequence,
  publish,
  observe,
} from '../../../../.helpers/replica.ts'
import { insertion, acknowledgement } from '../../../../.shared/cues.ts'
/** Gate content must remain correctly indexed as remote edits split, shift or remove its materialization. */
import { describe, expect, it } from 'vitest'
import { Projection } from '../../../../../src/typescript/class.ts'
/** Checks observable lookup against bulk content without exposing native gate internals. */
const expectGate = (
  projection: Projection<'list', string>,
  position: number
) => {
  const value = projection.frame({ at: position })
  expect(value).toEqual(projection.footage()[position])
}
describe('projection gate stability', () => {
  it('retains the local Strip while remote edits shift its visible index', () => {
    const author = new Projection<'list', string>({
      mode: 'list',
      authorID: 1,
      trustedSequence: emptySequence,
    })
    author.insert({ value: ['a', 'b'], at: 0 })
    author.insert({ value: ['c', 'd'], at: 2 })
    author.insert({ value: ['e', 'f'], at: 4 })
    const receiver = new Projection<'list', string>({
      mode: 'list',
      authorID: 2,
      trustedSequence: author.sequence(),
    })
    // Position the receiver's gate on content that subsequent remote edits may shift or split.
    receiver.frame({ at: 2 })
    receiver.apply(
      publish(author, () => author.insert({ value: ['head'], at: 0 }))
    )
    expectGate(receiver, 3)
    receiver.apply(publish(author, () => author.remove({ start: 0, end: 1 })))
    expectGate(receiver, 2)
    receiver.apply(
      publish(author, () =>
        author.insert({ value: ['tail'], at: author.length })
      )
    )
    expectGate(receiver, 2)
    receiver.apply(
      publish(author, () =>
        author.remove({ start: author.length - 1, end: author.length })
      )
    )
    expectGate(receiver, 2)
    receiver.apply(
      publish(author, () => author.insert({ value: ['between'], at: 3 }))
    )
    expectGate(receiver, 2)
    author.apply(
      publish(receiver, () => receiver.insert({ value: ['local'], at: 3 }))
    )
    expect(receiver.footage()).toEqual([
      'a',
      'b',
      'c',
      'local',
      'between',
      'd',
      'e',
      'f',
    ])
    expect(receiver.footage()).toEqual(author.footage())
  })
  it('follows the original content when insertion splits the gate at its start', () => {
    const author = new Projection<'list', string>({
      mode: 'list',
      authorID: 1,
      trustedSequence: emptySequence,
    })
    author.insert({ value: ['a', 'b'], at: 0 })
    author.insert({ value: ['c', 'd'], at: 2 })
    const receiver = new Projection<'list', string>({
      mode: 'list',
      authorID: 2,
      trustedSequence: author.sequence(),
    })
    // Position the receiver's gate on content that subsequent remote edits may shift or split.
    receiver.frame({ at: 2 })
    receiver.apply(
      publish(author, () => author.insert({ value: ['remote'], at: 2 }))
    )
    expectGate(receiver, 3)
    expect(receiver.frame({ at: 3 })).toBe('c')
    expect(receiver.footage()).toEqual(author.footage())
  })
  it('moves to surviving neighbouring content when the local Strip is removed', () => {
    const author = new Projection<'list', string>({
      mode: 'list',
      authorID: 1,
      trustedSequence: emptySequence,
    })
    author.insert({ value: ['a', 'b'], at: 0 })
    author.insert({ value: ['c', 'd'], at: 2 })
    author.insert({ value: ['e', 'f'], at: 4 })
    const receiver = new Projection<'list', string>({
      mode: 'list',
      authorID: 2,
      trustedSequence: author.sequence(),
    })
    // Position the receiver's gate on content that subsequent remote edits may shift or split.
    receiver.frame({ at: 2 })
    receiver.apply(publish(author, () => author.remove({ start: 2, end: 4 })))
    expectGate(receiver, 2)
    receiver.apply(publish(author, () => author.remove({ start: 2, end: 4 })))
    expectGate(receiver, 0)
    expect(receiver.footage()).toEqual(author.footage())
  })
  it('keeps lookups correct after splitting the gate, another remote, and a local removal', () => {
    const author = new Projection<'list', string>({
      mode: 'list',
      authorID: 1,
      trustedSequence: emptySequence,
    })
    for (let index = 0; index < 100; ++index)
      author.insert({ value: [String(index)], at: author.length })
    const receiver = new Projection<'list', string>({
      mode: 'list',
      authorID: 2,
      trustedSequence: author.sequence(),
    })
    receiver.frame({ at: 55 })
    receiver.apply(
      publish(author, () => author.insert({ value: ['at-gate'], at: 55 }))
    )
    receiver.apply(
      publish(author, () => author.insert({ value: ['head'], at: 0 }))
    )
    expectGate(receiver, 57)
    author.apply(
      publish(receiver, () => receiver.remove({ start: 57, end: 58 }))
    )
    const expected = [
      'head',
      ...Array.from({ length: 55 }, (_, index) => String(index)),
      'at-gate',
      ...Array.from({ length: 44 }, (_, index) => String(index + 56)),
    ]
    for (const position of [75, 25, 65, 45, 61, 30, 59, 80, 52, 64, 57])
      expect(receiver.frame({ at: position })).toBe(expected[position])
    expect(receiver.footage()).toEqual(expected)
    expect(receiver.footage()).toEqual(author.footage())
  })
  it.each([
    [5, 1],
    [6, 2],
  ])(
    'counts only the fragmented mask before local position %i',
    (position, expected) => {
      const author = new Projection<'list', string>({
        mode: 'list',
        authorID: 1,
        trustedSequence: emptySequence,
      })
      const receiver = new Projection<'list', string>({
        mode: 'list',
        authorID: 2,
        trustedSequence: emptySequence,
      })
      const branch = new Projection<'list', string>({
        mode: 'list',
        authorID: 3,
        trustedSequence: emptySequence,
      })
      const root = publish(author, () =>
        author.insert({ value: ['a', 'b', 'c', 'd', 'e', 'f'], at: 0 })
      )
      receiver.apply(root)
      branch.apply(root)
      const children = [
        publish(branch, () => branch.insert({ value: ['x'], at: 2 })),
        publish(branch, () => branch.insert({ value: ['y0', 'y1'], at: 5 })),
        publish(branch, () => branch.insert({ value: ['z'], at: 6 })),
      ]
      for (const update of children) receiver.apply(update)
      // Gate lies in surviving child content; only removed original Frames before it shift the index.
      receiver.frame({ at: position })
      const removal = publish(author, () => author.remove({ start: 0, end: 6 }))
      receiver.apply(removal)
      expectGate(receiver, expected)
      expect(receiver.footage()).toEqual(['x', 'y0', 'z', 'y1'])
      branch.apply(removal)
      expect(branch.footage()).toEqual(receiver.footage())
      for (const update of children) author.apply(update)
      expect(receiver.footage()).toEqual(author.footage())
    }
  )
  it('clears the gate when remote removal empties the projection', () => {
    const author = new Projection<'list', string>({
      mode: 'list',
      authorID: 1,
      trustedSequence: emptySequence,
    })
    const receiver = new Projection<'list', string>({
      mode: 'list',
      authorID: 2,
      trustedSequence: emptySequence,
    })
    receiver.apply(
      publish(author, () => author.insert({ value: ['a'], at: 0 }))
    )
    receiver.apply(publish(author, () => author.remove()))
    receiver.apply(
      publish(author, () => author.insert({ value: ['b'], at: 0 }))
    )
    expectGate(receiver, 0)
    expect(receiver.footage()).toEqual(['b'])
  })
  it.each([50, 150])(
    'starts at the visible head after local emptying and a new remote root %i',
    (session) => {
      const receiver = new Projection<'list', string>({
        mode: 'list',
        authorID: 1,
        trustedSequence: emptySequence,
      })
      receiver.insert({ value: ['old'], at: 0 })
      receiver.remove()
      const author = new Projection<'list', string>({
        mode: 'list',
        authorID: 2,
        trustedSequence: emptySequence,
      })
      receiver.apply(
        publish(author, () => author.insert({ value: ['x', 'y', 'z'], at: 0 }))
      )
      expectGate(receiver, 0)
      expect(receiver.footage()).toEqual(['x', 'y', 'z'])
    }
  )
})
