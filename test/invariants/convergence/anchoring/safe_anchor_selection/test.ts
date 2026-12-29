import {
  emptySequence,
  publish,
  observe,
} from '../../../../.helpers/replica.ts'
import {
  insertion,
  acknowledgement,
  gossipInsertions,
} from '../../../../.shared/cues.ts'
/** Visible insertion boundaries must resolve to historical endpoints that survive removal, replay and hydration. */
import { describe, expect, it } from 'vitest'
import { Projection } from '../../../../../src/typescript/class.ts'
import type { Gossip } from '../../../../../src/typescript/types/data.ts'
describe('safe local anchor selection', () => {
  it.each([
    [1000, 1001],
    [1001, 1000],
  ])(
    'replaces the first Frame of an appended insertion at the requested index (%i, %i)',
    (authorSession, editorSession) => {
      const author = new Projection<'list', string>({
        mode: 'list',
        authorID: 1,
        trustedSequence: emptySequence,
      })
      const editor = new Projection<'list', string>({
        mode: 'list',
        authorID: 2,
        trustedSequence: emptySequence,
      })
      /** Exchanges canonical operations and Acknowledgements before the next local boundary selection. */
      const deliver = (
        sender: Projection<'list', string>,
        receiver: Projection<'list', string>,
        update: Gossip<string, 'list'>
      ) => {
        const result = observe(receiver, () =>
          receiver.apply(structuredClone(update))
        )!
        if (result.gossip) sender.apply(result.gossip)
        return result.changes
      }
      deliver(
        author,
        editor,
        publish(author, () => author.insert({ value: ['a'], at: 0 }))
      )
      const appended = publish(editor, () =>
        editor.insert({ value: ['b', 'c', 'd', 'e'], at: 1 })
      )
      deliver(editor, author, appended)
      const update = publish(author, () =>
        author.replace({ value: ['x'], start: 1, end: 2 })
      )
      expect(gossipInsertions(update).at(-1)![0].slice(0, 3)).toEqual([
        gossipInsertions(appended)[0][0][3],
        gossipInsertions(appended)[0][0][4],
        0,
      ])
      expect(deliver(author, editor, update)).toEqual([
        [1, 2],
        [1, 1, ['x']],
      ])
      // No reads between edits: looking up a value also moves the cached gate.
      deliver(
        author,
        editor,
        publish(author, () => author.insert({ value: ['head'], at: 0 }))
      )
      for (const peer of [author, editor]) {
        expect(peer.footage()).toEqual(['head', 'a', 'x', 'c', 'd', 'e'])
        expect(peer.frame({ at: 2 })).toBe('x')
      }
    }
  )
  it('uses the preceding mask end at the visible head after leaving the cached gate', () => {
    const projection = new Projection<'list', string>({
      mode: 'list',
      authorID: 1,
      trustedSequence: emptySequence,
    })
    // Keep a silent active Author so mask boundaries remain available in exported history.
    projection.apply([projection.id, acknowledgement([2])])
    projection.insert({ value: ['a'], at: 0 })
    projection.insert({ value: ['b', 'c', 'd', 'e', 'f', 'g'], at: 0 })
    const removal = publish(projection, () =>
      projection.remove({ start: 0, end: 6 })
    )
    projection.insert({ value: ['tail'], at: 1 })
    const update = publish(projection, () =>
      projection.insert({ value: ['head'], at: 0 })
    )
    expect(gossipInsertions(update)[0][0].slice(0, 3)).toEqual([
      gossipInsertions(removal)[0][0][3],
      gossipInsertions(removal)[0][0][4],
      -(gossipInsertions(removal)[0][0][5] | 0)!,
    ])
    const hydrated = new Projection<'list', string>({
      mode: 'list',
      authorID: 1,
      trustedSequence: structuredClone(projection.sequence()),
    })
    hydrated.insert({ value: ['new'], at: 0 })
    expect(hydrated.footage()).toEqual(['new', 'head', 'a', 'tail'])
  })
  it('uses the preceding mask end before a nonzero head fragment on a synchronized peer', () => {
    const author = new Projection<'list', string>({
      mode: 'list',
      authorID: 1,
      trustedSequence: emptySequence,
    })
    const editor = new Projection<'list', string>({
      mode: 'list',
      authorID: 2,
      trustedSequence: emptySequence,
    })
    for (const peer of [author, editor])
      peer.apply([
        peer.id,
        acknowledgement([1]),
        acknowledgement([2]),
        acknowledgement([3]),
      ])
    /** Exchanges canonical operations and Acknowledgements before the next local boundary selection. */
    const deliver = (
      sender: Projection<'list', string>,
      receiver: Projection<'list', string>,
      update: Gossip<string, 'list'>
    ) => {
      const result = observe(receiver, () =>
        receiver.apply(structuredClone(update))
      )!
      if (result.gossip) sender.apply(result.gossip)
    }
    deliver(
      author,
      editor,
      publish(author, () =>
        author.insert({ value: ['a', 'b', 'c', 'd', 'e', 'f'], at: 0 })
      )
    )
    deliver(
      author,
      editor,
      publish(author, () =>
        author.insert({ value: ['p', 'q', 'r', 's'], at: 3 })
      )
    )
    const removal = publish(author, () => author.remove({ start: 0, end: 7 }))
    deliver(author, editor, removal)
    const update = publish(editor, () =>
      editor.insert({ value: ['head'], at: 0 })
    )
    const mask = gossipInsertions(removal)
      .filter(([coordinates]) => coordinates[5] < 0)
      .at(-1)!
    expect(gossipInsertions(update)[0][0].slice(0, 3)).toEqual([
      mask[0][3],
      mask[0][4],
      -(mask[0][5] | 0)!,
    ])
    deliver(editor, author, update)
    for (const peer of [author, editor]) {
      const hydrated = new Projection<'list', string>({
        mode: 'list',
        authorID: peer === author ? 1 : 2,
        trustedSequence: structuredClone(peer.sequence()),
      })
      hydrated.insert({ value: ['new'], at: 0 })
      expect(hydrated.footage()).toEqual(['new', 'head', 'd', 'e', 'f'])
    }
  })
  it.each([
    [1001, 1002],
    [1002, 1001],
  ])(
    "uses a removed child's free mask end after leaving the cached gate (%i, %i)",
    (authorSession, editorSession) => {
      const author = new Projection<'list', string>({
        mode: 'list',
        authorID: 1,
        trustedSequence: emptySequence,
      })
      const editor = new Projection<'list', string>({
        mode: 'list',
        authorID: 2,
        trustedSequence: emptySequence,
      })
      const updates: Array<Gossip<string, 'list'>> = []
      /** Exchanges canonical operations and Acknowledgements before the next local boundary selection. */
      const deliver = (
        sender: Projection<'list', string>,
        receiver: Projection<'list', string>,
        update: Gossip<string, 'list'>
      ) => {
        updates.push(update)
        const result = observe(receiver, () => receiver.apply(update))!
        if (result.gossip) sender.apply(result.gossip)
      }
      const frames = (value: string, count: number) =>
        new Array<string>(count).fill(value)
      const prefix = frames('a', 8)
      const retained = frames('d', 24)
      const suffix = frames('f', 78)
      deliver(
        author,
        editor,
        publish(author, () => author.insert({ value: prefix, at: 0 }))
      )
      deliver(
        editor,
        author,
        publish(editor, () => editor.insert({ value: frames('b', 11), at: 8 }))
      )
      deliver(
        author,
        editor,
        publish(author, () => author.insert({ value: frames('c', 24), at: 8 }))
      )
      deliver(
        editor,
        author,
        publish(editor, () =>
          editor.replace({ value: retained, start: 8, end: 32 })
        )
      )
      deliver(
        author,
        editor,
        publish(author, () => author.insert({ value: frames('e', 30), at: 8 }))
      )
      const removal = publish(author, () =>
        author.remove({ start: 8, end: 38 })
      )
      deliver(author, editor, removal)
      deliver(
        author,
        editor,
        publish(author, () => author.insert({ value: suffix, at: 32 }))
      )
      deliver(
        author,
        editor,
        publish(author, () => author.remove({ start: 110, end: 121 }))
      )
      expect(author.footage()).toEqual([...prefix, ...retained, ...suffix])
      author.frame({ at: 0 })
      const inserted = frames('x', 65)
      const update = publish(author, () =>
        author.insert({ value: inserted, at: 8 })
      )
      expect(gossipInsertions(update)[0][0].slice(0, 3)).toEqual([
        gossipInsertions(removal)[0][0][3],
        gossipInsertions(removal)[0][0][4],
        -(gossipInsertions(removal)[0][0][5] | 0)!,
      ])
      deliver(author, editor, update)
      const expected = [...prefix, ...inserted, ...retained, ...suffix]
      expect(author.frame({ at: 8 })).toBe('x')
      expect(editor.frame({ at: 8 })).toBe('x')
      expect(author.footage()).toEqual(expected)
      expect(editor.footage()).toEqual(expected)
      for (const order of [
        updates,
        [...updates].reverse(),
        [8, 2, 6, 0, 5, 1, 7, 3, 4].map((index) => updates[index]),
      ]) {
        const receiver = new Projection<'list', string>({
          mode: 'list',
          authorID: 3,
          trustedSequence: emptySequence,
        })
        for (const update of order) receiver.apply(update)
        expect(receiver.footage()).toEqual(expected)
        expect(
          Array.from({ length: receiver.length }, (_, index) =>
            receiver.frame({ at: index })
          )
        ).toEqual(expected)
      }
    }
  )
  it('uses the fresh mask end before a fully removed whole successor', () => {
    const author = new Projection<'list', string>({
      mode: 'list',
      authorID: 1,
      trustedSequence: emptySequence,
    })
    const editor = new Projection<'list', string>({
      mode: 'list',
      authorID: 2,
      trustedSequence: emptySequence,
    })
    /** Exchanges canonical operations and Acknowledgements before the next local boundary selection. */
    const deliver = (
      sender: Projection<'list', string>,
      receiver: Projection<'list', string>,
      update: Gossip<string, 'list'>
    ) => {
      const result = observe(receiver, () => receiver.apply(update))!
      if (result.gossip) sender.apply(result.gossip)
    }
    deliver(
      author,
      editor,
      publish(author, () => author.insert({ value: ['p', 'q'], at: 0 }))
    )
    const left = publish(editor, () => editor.insert({ value: ['k'], at: 1 }))
    const right = publish(author, () => author.insert({ value: ['j'], at: 1 }))
    deliver(editor, author, left)
    deliver(author, editor, right)
    deliver(
      editor,
      author,
      publish(editor, () => editor.remove({ start: 2, end: 3 }))
    )
    const surviving =
      gossipInsertions(right)[0][0][3] > gossipInsertions(left)[0][0][3]
        ? 'j'
        : 'k'
    expect(author.footage()).toEqual(['p', surviving, 'q'])
    const update = publish(author, () =>
      author.replace({ value: ['x'], start: 1, end: 2 })
    )
    expect(gossipInsertions(update).at(-1)![0].slice(0, 3)).toEqual([
      gossipInsertions(update)[0][0][3],
      gossipInsertions(update)[0][0][4],
      -(gossipInsertions(update)[0][0][5] | 0)!,
    ])
    deliver(author, editor, update)
    expect(author.footage()).toEqual(['p', 'x', 'q'])
    expect(editor.footage()).toEqual(['p', 'x', 'q'])
  })
  it.each([
    [1001, 1002],
    [1002, 1001],
  ])(
    'preserves a head replacement before the next insertion (%i, %i)',
    (authorSession, editorSession) => {
      const author = new Projection<'list', string>({
        mode: 'list',
        authorID: 1,
        trustedSequence: emptySequence,
      })
      const editor = new Projection<'list', string>({
        mode: 'list',
        authorID: 2,
        trustedSequence: emptySequence,
      })
      /** Exchanges canonical operations and Acknowledgements before the next local boundary selection. */
      const deliver = (
        sender: Projection<'list', string>,
        receiver: Projection<'list', string>,
        update: Gossip<string, 'list'>
      ) => {
        const result = observe(receiver, () => receiver.apply(update))!
        if (result.gossip) sender.apply(result.gossip)
      }
      deliver(
        author,
        editor,
        publish(author, () => author.insert({ value: ['a', 'b'], at: 0 }))
      )
      deliver(
        author,
        editor,
        publish(author, () => author.insert({ value: ['c'], at: 0 }))
      )
      const update = publish(editor, () =>
        editor.replace({ value: ['x'], start: 0, end: 1 })
      )
      expect(gossipInsertions(update).at(-1)![0].slice(0, 3)).toEqual([
        gossipInsertions(update)[0][0][3],
        gossipInsertions(update)[0][0][4],
        -(gossipInsertions(update)[0][0][5] | 0)!,
      ])
      deliver(editor, author, update)
      expect(author.footage()).toEqual(['x', 'a', 'b'])
      expect(editor.footage()).toEqual(['x', 'a', 'b'])
      deliver(
        author,
        editor,
        publish(author, () => author.insert({ value: ['y'], at: 1 }))
      )
      expect(author.footage()).toEqual(['x', 'y', 'a', 'b'])
      expect(editor.footage()).toEqual(['x', 'y', 'a', 'b'])
    }
  )
  it('uses a free mask boundary before a zero-offset fragment of another insertion', () => {
    const author = new Projection<'list', string>({
      mode: 'list',
      authorID: 1,
      trustedSequence: emptySequence,
    })
    const editor = new Projection<'list', string>({
      mode: 'list',
      authorID: 2,
      trustedSequence: emptySequence,
    })
    /** Exchanges canonical operations and Acknowledgements before the next local boundary selection. */
    const deliver = (
      sender: Projection<'list', string>,
      receiver: Projection<'list', string>,
      update: Gossip<string, 'list'>
    ) => {
      const result = observe(receiver, () => receiver.apply(update))!
      if (result.gossip) sender.apply(result.gossip)
    }
    deliver(
      author,
      editor,
      publish(author, () => author.insert({ value: ['a'], at: 0 }))
    )
    deliver(
      author,
      editor,
      publish(author, () => author.insert({ value: ['b'], at: 0 }))
    )
    deliver(
      author,
      editor,
      publish(author, () => author.insert({ value: ['c'], at: 0 }))
    )
    deliver(
      editor,
      author,
      publish(editor, () => editor.insert({ value: ['x'], at: 2 }))
    )
    deliver(
      author,
      editor,
      publish(author, () => author.remove({ start: 0, end: 1 }))
    )
    expect(editor.footage()).toEqual(['b', 'x', 'a'])
    const update = publish(editor, () =>
      editor.replace({ value: ['y'], start: 1, end: 2 })
    )
    const removal = gossipInsertions(update)[0]
    expect(gossipInsertions(update).at(-1)![0].slice(0, 3)).toEqual([
      removal[0][3],
      removal[0][4],
      -(removal[0][5] | 0)!,
    ])
    expect(editor.footage()).toEqual(['b', 'y', 'a'])
    deliver(editor, author, update)
    expect(author.footage()).toEqual(['b', 'y', 'a'])
  })
  it('uses the anchored insertion end when a boundary is already reserved', () => {
    const projection = new Projection<'list', string>({
      mode: 'list',
      authorID: 1,
      trustedSequence: emptySequence,
    })
    projection.insert({ value: ['a', 'c'], at: 0 })
    const inserted = gossipInsertions(
      publish(projection, () => projection.insert({ value: ['x'], at: 1 }))
    )[0]
    const update = publish(projection, () =>
      projection.insert({ value: ['y'], at: 2 })
    )
    expect(gossipInsertions(update)[0][0].slice(0, 3)).toEqual([
      inserted[0][3],
      inserted[0][4],
      1,
    ])
    expect(projection.frame({ at: 2 })).toBe('y')
    expect(projection.footage()).toEqual(['a', 'x', 'y', 'c'])
  })
  it('uses a free mask boundary after the occupying insertion is removed', () => {
    const projection = new Projection<'list', string>({
      mode: 'list',
      authorID: 1,
      trustedSequence: emptySequence,
    })
    projection.insert({ value: ['a'], at: 0 })
    projection.insert({ value: ['b'], at: 1 })
    projection.insert({ value: ['c'], at: 2 })
    projection.insert({ value: ['x'], at: 2 })
    projection.remove({ start: 1, end: 2 })
    const update = publish(projection, () =>
      projection.replace({ value: ['y'], start: 1, end: 2 })
    )
    const removal = gossipInsertions(update)[0]
    expect(gossipInsertions(update).at(-1)![0].slice(0, 3)).toEqual([
      removal[0][3],
      removal[0][4],
      -(removal[0][5] | 0)!,
    ])
    expect(projection.frame({ at: 1 })).toBe('y')
    expect(projection.footage()).toEqual(['a', 'y', 'c'])
  })
  it.each([
    [1001, 1002],
    [1002, 1001],
  ])(
    'preserves a replacement boundary across authors (%i, %i)',
    (authorSession, editorSession) => {
      const author = new Projection<'list', string>({
        mode: 'list',
        authorID: 1,
        trustedSequence: emptySequence,
      })
      const editor = new Projection<'list', string>({
        mode: 'list',
        authorID: 2,
        trustedSequence: emptySequence,
      })
      /** Exchanges canonical operations and Acknowledgements before the next local boundary selection. */
      const deliver = (
        sender: Projection<'list', string>,
        receiver: Projection<'list', string>,
        update: Gossip<string, 'list'>
      ) => {
        const result = observe(receiver, () => receiver.apply(update))
        expect(result).toBeDefined()
        if (result.gossip) sender.apply(result.gossip)
      }
      deliver(
        author,
        editor,
        publish(author, () => author.insert({ value: ['a'], at: 0 }))
      )
      deliver(
        author,
        editor,
        publish(author, () => author.insert({ value: ['b'], at: 1 }))
      )
      deliver(
        author,
        editor,
        publish(author, () => author.insert({ value: ['c'], at: 2 }))
      )
      deliver(
        author,
        editor,
        publish(author, () => author.insert({ value: ['x'], at: 2 }))
      )
      deliver(
        author,
        editor,
        publish(author, () => author.remove({ start: 1, end: 2 }))
      )
      const update = publish(editor, () =>
        editor.replace({ value: ['y'], start: 1, end: 2 })
      )
      expect(gossipInsertions(update).at(-1)![0].slice(0, 3)).toEqual([
        gossipInsertions(update)[0][0][3],
        gossipInsertions(update)[0][0][4],
        -(gossipInsertions(update)[0][0][5] | 0)!,
      ])
      expect(editor.frame({ at: 1 })).toBe('y')
      deliver(editor, author, update)
      expect(author.frame({ at: 1 })).toBe('y')
      expect(author.footage()).toEqual(['a', 'y', 'c'])
      expect(editor.footage()).toEqual(['a', 'y', 'c'])
    }
  )
})
