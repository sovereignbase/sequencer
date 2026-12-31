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

  it('retains removal identities after replication and snapshot restoration', () => {
    const owner = project(mode),
      peer = project(mode, owner.sequence())
    const edits: unknown[] = [],
      replies: unknown[] = []
    owner.addEventListener('gossip', ({ detail }) => edits.push(detail))
    peer.addEventListener('gossip', ({ detail }) => replies.push(detail))
    try {
      populate(owner, [1, 2, 3])
      owner.remove()
      const snapshot = owner.sequence()
      expect(
        sequenceMetadata(snapshot[1]).insertions.some((row) => row[5] < 0)
      ).toBe(true)
      for (const edit of edits) peer.apply(edit)
      expect(replies).toEqual([])
      expect(owner.sequence()[1]).toEqual(snapshot[1])
      const restored = project(mode, snapshot)
      try {
        expect(restored.footage()).toEqual(owner.footage())
      } finally {
        restored.destroy()
      }
    } finally {
      peer.destroy()
      owner.destroy()
    }
  })
})

describe('Projection.sequence() scalar Footage', () => {
  it('retains an application array directly rather than wrapping it as one tuple element', () => {
    const projection = new Projection<'value', string[]>({
        mode: 'value',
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
