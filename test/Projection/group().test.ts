import * as fc from 'fast-check'
import { decode, encode } from '@msgpack/msgpack'
import { afterEach, describe, expect, it, vi } from 'vitest'
import {
  Projection,
  SequencerError,
  type Mode,
} from '../../src/typescript/class.js'

describe.each(modes())('Projection.group() in %s mode', (mode) => {
  it('replicates removal-only Gossip after MessagePack encoding', () => {
    fc.assert(
      fc.property(fc.integer(), (value) => {
        const sender = project(mode)
        write(sender, value)
        const receiver = project(mode, sender.sequence()),
          gossip: unknown[] = [],
          violations: unknown[] = []
        sender.addEventListener('gossip', (event) => gossip.push(event.detail))
        receiver.addEventListener('violation', (event) =>
          violations.push(event.detail)
        )
        try {
          sender.group(() =>
            sender.remove({ start: mode === 'map' ? 'key' : undefined })
          )
          expect(gossip).toHaveLength(1)
          receiver.apply(decode(encode(gossip[0])))
          expect(violations).toEqual([])
          expect(receiver.footage()).toEqual(sender.footage())
          expect(
            receiver.frame(mode === 'map' ? { at: 'key' } : undefined)
          ).toBeUndefined()
        } finally {
          receiver.destroy()
          sender.destroy()
        }
      }),
      { numRuns: 30 }
    )
  })

  it('applies random edits immediately and emits one packed Gossip', () => {
    fc.assert(
      fc.property(
        fc.array(fc.integer(), { minLength: 2, maxLength: 12 }),
        (values) => {
          const sender = project(mode),
            receiver = project(mode, sender.sequence())
          const gossip: unknown[] = []
          sender.addEventListener('gossip', (event) =>
            gossip.push(event.detail)
          )
          try {
            sender.group(() => {
              for (const value of values) {
                write(sender, value)
                expect(
                  sender.frame(
                    mode === 'map'
                      ? { at: 'key' }
                      : mode === 'tuple' || mode === 'value'
                        ? undefined
                        : { at: sender.length - 1 }
                  )
                ).toBe(mode === 'text' ? String(value).slice(-1) : value)
              }
              expect(gossip).toHaveLength(0)
            })
            expect(gossip).toHaveLength(1)
            receiver.apply(gossip[0])
            expect(receiver.footage()).toEqual(sender.footage())
          } finally {
            receiver.destroy()
            sender.destroy()
          }
        }
      ),
      { numRuns: 80 }
    )
  })

  it('keeps completed edits and emits their Gossip when the callback throws', () => {
    const sender = project(mode),
      receiver = project(mode, sender.sequence())
    const gossip: unknown[] = [],
      cause = new Error('callback')
    sender.addEventListener('gossip', (event) => gossip.push(event.detail))
    try {
      expect(() =>
        sender.group(() => {
          write(sender, 1)
          throw cause
        })
      ).toThrow(SequencerError)
      expect(gossip).toHaveLength(1)
      receiver.apply(gossip[0])
      expect(receiver.footage()).toEqual(sender.footage())
    } finally {
      receiver.destroy()
      sender.destroy()
    }
  })

  it('starts batchFor at the first edit, keeps change synchronous and includes group edits', () => {
    vi.useFakeTimers()
    const sender = project(mode, undefined, 10),
      receiver = project(mode, sender.sequence())
    const gossip: unknown[] = [],
      changes: unknown[] = []
    sender.addEventListener('gossip', (event) => gossip.push(event.detail))
    sender.addEventListener('change', (event) => changes.push(event.detail))
    try {
      sender.group(() => {})
      expect(vi.getTimerCount()).toBe(0)
      write(sender, 1)
      expect(changes).toHaveLength(1)
      expect(gossip).toHaveLength(0)
      vi.advanceTimersByTime(6)
      sender.group(() => {
        write(sender, 2)
        write(sender, 3)
      })
      expect(changes).toHaveLength(3)
      expect(gossip).toHaveLength(0)
      vi.advanceTimersByTime(4)
      expect(gossip).toHaveLength(1)
      receiver.apply(gossip[0])
      expect(receiver.footage()).toEqual(sender.footage())
      write(sender, 4)
      vi.advanceTimersByTime(10)
      expect(gossip).toHaveLength(2)
      receiver.apply(gossip[1])
      expect(receiver.footage()).toEqual(sender.footage())
    } finally {
      receiver.destroy()
      sender.destroy()
    }
  })

  it('flushes pending Gossip synchronously before destruction', () => {
    vi.useFakeTimers()
    const sender = project(mode, undefined, 10),
      receiver = project(mode, sender.sequence())
    const gossip: unknown[] = []
    sender.addEventListener('gossip', (event) => {
      gossip.push(event.detail)
      receiver.apply(event.detail)
    })
    try {
      write(sender, 1)
      const expected = sender.footage()
      sender.destroy()
      expect(gossip).toHaveLength(1)
      expect(receiver.footage()).toEqual(expected)
      expect(vi.getTimerCount()).toBe(0)
      vi.advanceTimersByTime(20)
      expect(gossip).toHaveLength(1)
    } finally {
      receiver.destroy()
      sender.destroy()
    }
  })
})

afterEach(() => vi.useRealTimers())

describe('Projection.group() callback validation', () => {
  it.each([undefined, null, 0, 'edit', {}])(
    'rejects a non-function callback %s',
    (callback) => {
      const projection = new Projection({ mode: 'text', authorID: 1 })
      try {
        expect(() => projection.group(callback as never)).toThrowError(
          expect.objectContaining({ code: 'CALLER_ERROR' })
        )
        expect(projection.footage()).toBe('')
      } finally {
        projection.destroy()
      }
    }
  )
})

describe.each(['list', 'text'] as const)(
  'Projection.group() attachment extensions in %s mode',
  (mode) => {
    it.each([false, true])(
      'extends unattached content without inheriting a different range, attached prefix=%s',
      (attachedPrefix) => {
        const source = new Projection<Mode, unknown, string>({
            mode,
            authorID: 1,
            attachments: { inheritance: false },
          }),
          packets: unknown[] = []
        let receiver: typeof source | undefined
        try {
          if (attachedPrefix)
            source.insert({
              value: mode === 'text' ? 'z' : ['z'],
              at: 0,
              attachment: 'bold',
            })
          receiver = new Projection<Mode, unknown, string>({
            mode,
            authorID: 2,
            trustedSequence: source.sequence(),
          })
          source.addEventListener('gossip', ({ detail }) =>
            packets.push(detail)
          )
          source.group((edit) => {
            edit.insert({
              value: mode === 'text' ? 'ab' : ['a', 'b'],
              at: source.length,
            })
            edit.insert({
              value: mode === 'text' ? 'cd' : ['c', 'd'],
              at: source.length,
            })
          })
          for (const packet of packets) receiver.apply(packet)
          const segments = [
            ...(attachedPrefix
              ? [[mode === 'text' ? 'z' : ['z'], 'bold']]
              : []),
            [mode === 'text' ? 'abcd' : ['a', 'b', 'c', 'd']],
          ]
          expect(source.footage({ withAttachments: true })).toEqual(segments)
          expect(receiver.footage({ withAttachments: true })).toEqual(segments)
          expect(source.attachments()).toEqual(
            attachedPrefix ? [0, 1, 'bold'] : []
          )
          expect(receiver.attachments()).toEqual(source.attachments())
        } finally {
          receiver?.destroy()
          source.destroy()
        }
      }
    )

    it('keeps one inherited attachment through repeated suffixes and exported snapshots', () => {
      const projection = new Projection<Mode, unknown, string>({
        mode,
        authorID: 1,
        attachments: { inheritance: true },
      })
      try {
        projection.group((edit) => {
          edit.insert({
            value: mode === 'text' ? 'a' : ['a'],
            at: 0,
            attachment: 'bold',
          })
          projection.sequence()
          edit.insert({ value: mode === 'text' ? 'b' : ['b'], at: 1 })
          edit.insert({ value: mode === 'text' ? 'c' : ['c'], at: 2 })
        })
        expect(projection.footage()).toEqual(
          mode === 'text' ? 'abc' : ['a', 'b', 'c']
        )
        expect(projection.attachments()).toEqual([0, 3, 'bold'])
      } finally {
        projection.destroy()
      }
    })
  }
)

function modes() {
  return ['map', 'list', 'text', 'tuple', 'value'] as const
}
function project(mode: Mode, trustedSequence?: unknown, batchFor?: number) {
  return new Projection<Mode, unknown, unknown>({
    mode,
    authorID: trustedSequence ? 2 : 1,
    trustedSequence,
    batchFor,
  })
}
function write(p: ReturnType<typeof project>, value: number): void {
  p.insert({
    value:
      p.mode === 'text'
        ? String(value)
        : p.mode === 'list' || p.mode === 'tuple'
          ? [value]
          : value,
    at:
      p.mode === 'map'
        ? 'key'
        : p.mode === 'value'
          ? undefined
          : p.mode === 'tuple'
            ? 0
            : p.length,
  })
}
