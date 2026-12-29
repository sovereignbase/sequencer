import * as fc from 'fast-check'
import { describe, expect, it } from 'vitest'
import { Projection, type Mode } from '../../src/typescript/class.js'
import { sequenceMetadata } from '../../benchmark/.shared/sequence.ts'

describe.each(modes())('Projection.sequence() in %s mode', (mode) => {
  it('keeps snapshots independent from later edits and emits the returned snapshot', () => {
    fc.assert(
      fc.property(
        fc.array(fc.integer(), { minLength: 1, maxLength: 10 }),
        (values) => {
          const projection = project(mode),
            events: unknown[] = []
          let restored: ReturnType<typeof project> | undefined
          projection.addEventListener('sequence', (event) =>
            events.push(event.detail)
          )
          try {
            populate(projection, values)
            const view = projection.footage(),
              snapshot = projection.sequence(),
              copy = structuredClone(snapshot)
            expect(events[0]).toBe(snapshot)
            projection.remove()
            expect(snapshot).toEqual(copy)
            restored = project(mode, snapshot)
            expect(restored.footage()).toEqual(view)
          } finally {
            restored?.destroy()
            projection.destroy()
          }
        }
      ),
      { numRuns: 100 }
    )
  })

  it('retains unacknowledged masks and discards all masks after every active Author acknowledges', () => {
    const author = project(mode),
      peer = project(mode, author.sequence())
    const edits: unknown[] = [],
      replies: unknown[] = []
    author.merge(peer.sequence())
    author.addEventListener('gossip', (event) => edits.push(event.detail))
    peer.addEventListener('gossip', (event) => replies.push(event.detail))
    try {
      populate(author, [1, 2, 3])
      for (const edit of edits.splice(0)) peer.apply(edit)
      author.remove()
      const blocked = author.sequence()
      expect(
        sequenceMetadata(blocked[1]).insertions.some((row) => row[5] < 0)
      ).toBe(true)
      for (const edit of edits.splice(0)) peer.apply(edit)
      for (const reply of replies.splice(0)) author.apply(reply)
      const compacted = author.sequence(),
        metadata = sequenceMetadata(compacted[1])
      expect(metadata.insertions).toEqual([])
      expect(metadata.frontiers.map((row) => row[0]).sort()).toEqual([1, 2])
      expect(metadata.frontiers.every((row) => row.length === 1)).toBe(true)
      expect(compacted[2]).toEqual(
        mode === 'text' ? '' : mode === 'value' ? undefined : []
      )
      if (mode === 'map') expect(compacted[3]).toEqual([])
      const restored = project(mode, compacted)
      try {
        expect(restored.footage()).toEqual(author.footage())
      } finally {
        restored.destroy()
      }
    } finally {
      peer.destroy()
      author.destroy()
    }
  })
})

describe('Projection.sequence() scalar Footage', () => {
  it('retains an application array directly rather than wrapping it as one tuple element', () => {
    const projection = new Projection<'value', string[]>({
        mode: 'value',
        authorID: 1,
      }),
      value = ['part-a', 'part-b']
    try {
      let packet: readonly unknown[] | undefined
      projection.addEventListener('gossip', (event) => (packet = event.detail))
      projection.insert({ value })
      expect(projection.frame()).toBe(value)
      expect(projection.sequence()[2]).toBe(value)
      expect((packet!.find(Array.isArray) as unknown[])[1]).toBe(value)
      projection.replace({ value: undefined })
      expect(projection.length).toBe(0)
    } finally {
      projection.destroy()
    }
  })
})

function modes() {
  return ['map', 'list', 'text', 'tuple', 'value'] as const
}
function project(mode: Mode, trustedSequence?: unknown) {
  return new Projection<Mode, unknown, unknown>({
    mode,
    authorID: trustedSequence ? 2 : 1,
    trustedSequence,
  })
}
function populate(p: ReturnType<typeof project>, values: number[]) {
  if (p.mode === 'map')
    for (const [key, value] of values.entries()) p.insert({ value, at: key })
  else
    p.insert({
      value:
        p.mode === 'text'
          ? values
              .map((value) => String.fromCharCode(65 + (value & 15)))
              .join('')
          : values,
      at: p.mode === 'value' ? undefined : 0,
    })
}
