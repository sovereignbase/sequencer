import * as fc from 'fast-check'
import { describe, expect, it } from 'vitest'
import { Projection, type Mode } from '../../src/typescript/class.js'
import { insertion } from '../.shared/cues.ts'

describe.each(modes())('Projection.apply() in %s mode', (mode) => {
  it('rejects arbitrary malformed inputs without throwing and reports the original input', () => {
    fc.assert(
      fc.property(rawInput(), (input) => {
        const p = project(mode),
          violations: unknown[] = []
        p.addEventListener('violation', (event) =>
          violations.push(event.detail)
        )
        try {
          expect(() => p.apply(input)).not.toThrow()
          expect(violations).toHaveLength(1)
          expect(violations[0]).toBe(input)
          expect(p.length).toBe(0)
        } finally {
          p.destroy()
        }
      }),
      { numRuns: 300 }
    )
  })

  it('replays valid random edits in reverse order and ignores duplicate delivery', () => {
    fc.assert(
      fc.property(edits(mode), (edits) => {
        const sender = project(mode)
        const receiver = project(mode, sender.sequence())
        const gossip: unknown[] = [],
          violations: unknown[] = []
        sender.addEventListener('gossip', (event) => gossip.push(event.detail))
        receiver.addEventListener('violation', (event) =>
          violations.push(event.detail)
        )
        try {
          for (const [key, value] of edits)
            sender.insert({
              value: input(mode, value),
              at:
                mode === 'map'
                  ? key
                  : mode === 'value'
                    ? undefined
                    : mode === 'tuple'
                      ? 0
                      : sender.length,
            })
          for (const packet of gossip.slice().reverse()) {
            receiver.apply(packet)
            receiver.apply(packet)
          }
          expect(violations).toEqual([])
          expect(view(receiver)).toEqual(view(sender))
          expect(view(sender)).toEqual(model(mode, edits))
        } finally {
          receiver.destroy()
          sender.destroy()
        }
      }),
      { numRuns: 100 }
    )
  })

  it('rejects malformed Cues without applying the operation', () => {
    fc.assert(
      fc.property(
        mode === 'text' ? fc.string({ minLength: 1 }) : fc.jsonValue(),
        (value) => {
          const sender = project(mode),
            receiver = project(mode, sender.sequence()),
            packets: (readonly unknown[])[] = []
          sender.addEventListener('gossip', (event) =>
            packets.push(event.detail)
          )
          try {
            sender.insert({
              value: input(mode, value),
              at: mode === 'map' ? 'key' : mode === 'value' ? undefined : 0,
            })
            expect(packets).toHaveLength(1)
            const entry = packets[0].find(Array.isArray) as unknown[]
            const bytes = entry[0] as Uint8Array,
              corrupted = [...entry]
            corrupted[0] = Uint8Array.from([...bytes, 0])
            const bad = [sender.id, corrupted],
              violations: unknown[] = []
            receiver.addEventListener('violation', (event) =>
              violations.push(event.detail)
            )
            receiver.apply(bad)
            expect(violations).toEqual([bad])
            expect(receiver.length).toBe(0)
          } finally {
            receiver.destroy()
            sender.destroy()
          }
        }
      ),
      { numRuns: 60 }
    )
  })
})

describe.each(validatedModes())(
  'Projection.apply() application validation in %s mode',
  (mode) => {
    it('checks each supplied value once and rejects the whole packed batch on failure', () => {
      const sender = project(mode),
        packets: unknown[] = []
      let calls = 0
      function scalar(value: unknown): value is unknown {
        ++calls
        return typeof value === 'number'
      }
      function indexed(_at: unknown, value: unknown): value is unknown {
        ++calls
        return typeof value === 'number'
      }
      const receiver = new Projection<Mode, unknown, unknown>({
        mode,
        authorID: 2,
        trustedSequence: sender.sequence(),
        isValidFootage: mode === 'map' || mode === 'tuple' ? indexed : scalar,
      })
      const violations: unknown[] = []
      sender.addEventListener('gossip', (event) => packets.push(event.detail))
      receiver.addEventListener('violation', (event) =>
        violations.push(event.detail)
      )
      try {
        expect(calls).toBe(0)
        sender.group((edit) => {
          edit.insert({
            value: input(mode, 1),
            at: mode === 'map' ? 'a' : mode === 'value' ? undefined : 0,
          })
          edit.insert({
            value: input(mode, 'invalid'),
            at: mode === 'map' ? 'b' : mode === 'value' ? undefined : 1,
          })
        })
        expect(packets).toHaveLength(1)
        receiver.apply(packets[0])
        expect(calls).toBe(2)
        expect(violations).toHaveLength(1)
        expect(violations[0]).toBe(packets[0])
        expect(receiver.length).toBe(0)
      } finally {
        receiver.destroy()
        sender.destroy()
      }
    })
  }
)

describe('Projection.apply() dictionary keys', () => {
  it('replaces all observed competitors when the key is not the first local key', () => {
    const a = new Projection<'map', number>({ mode: 'map', authorID: 1 }),
      b = new Projection<'map', number>({
        mode: 'map',
        authorID: 2,
        trustedSequence: a.sequence(),
      }),
      fromA: unknown[] = [],
      fromB: unknown[] = [],
      violations: unknown[] = []
    a.merge(b.sequence())
    a.addEventListener('gossip', (event) => fromA.push(event.detail))
    b.addEventListener('gossip', (event) => fromB.push(event.detail))
    b.addEventListener('violation', (event) => violations.push(event.detail))
    try {
      a.insert({ value: 0, at: 'left' })
      a.insert({ value: 1, at: 'shared' })
      b.insert({ value: 0, at: 'right' })
      b.insert({ value: 2, at: 'shared' })
      const authoredA = fromA.splice(0),
        authoredB = fromB.splice(0)
      for (const packet of authoredA) b.apply(packet)
      for (const packet of authoredB) a.apply(packet)
      fromA.length = 0
      a.replace({ value: 3, start: 'shared' })
      for (const packet of fromA) b.apply(packet)
      expect(violations).toEqual([])
      expect(a.frame({ at: 'shared' })).toBe(3)
      expect(b.frame({ at: 'shared' })).toBe(3)
      expect(new Map(b.footage({ withAttachments: true }))).toEqual(
        new Map(a.footage({ withAttachments: true }))
      )
    } finally {
      b.destroy()
      a.destroy()
    }
  })

  it('distinguishes an assigned undefined value from an absent key in change events', () => {
    const a = new Projection<'map', unknown>({ mode: 'map', authorID: 1 }),
      b = new Projection<'map', unknown>({
        mode: 'map',
        authorID: 2,
        trustedSequence: a.sequence(),
      }),
      packets: unknown[] = [],
      changes: unknown[] = []
    a.addEventListener('gossip', (event) => packets.push(event.detail))
    b.addEventListener('change', (event) => changes.push(event.detail))
    try {
      a.insert({ value: undefined, at: 'key' })
      for (const packet of packets.splice(0)) b.apply(packet)
      expect(b.length).toBe(1)
      expect(changes).toEqual([[['key', undefined]]])
      a.remove({ start: 'key' })
      for (const packet of packets.splice(0)) b.apply(packet)
      expect(b.length).toBe(0)
      expect(changes).toEqual([[['key', undefined]], [['key']]])
    } finally {
      b.destroy()
      a.destroy()
    }
  })
})

describe.each(['list', 'text'] as const)(
  'Projection.apply() lazy attachments in %s mode',
  (mode) => {
    it.each([false, true])(
      'preserves a received attachment without prior attachment options, grouped=%s',
      (grouped) => {
        const source = new Projection<Mode, unknown, string>({
            mode,
            authorID: 1,
          }),
          receiver = new Projection<Mode, unknown, string>({
            mode,
            authorID: 2,
            trustedSequence: source.sequence(),
          }),
          packets: unknown[] = [],
          changes: unknown[] = []
        source.addEventListener('gossip', ({ detail }) => packets.push(detail))
        receiver.addEventListener('change', ({ detail }) =>
          changes.push(detail)
        )
        try {
          const edit = () =>
            source.insert({
              value: mode === 'text' ? 'ab' : ['a', 'b'],
              at: 0,
              attachment: 'bold',
            })
          if (grouped) source.group(edit)
          else edit()
          for (const packet of packets) receiver.apply(packet)
          expect(receiver.footage()).toEqual(
            mode === 'text' ? 'ab' : ['a', 'b']
          )
          expect(receiver.attachments()).toEqual([0, 2, 'bold'])
          expect(receiver.frame({ withAttachment: true })).toEqual([
            'a',
            'bold',
          ])
          expect(changes).toEqual([
            [[0, 0, mode === 'text' ? 'ab' : ['a', 'b'], 'bold']],
          ])
          receiver.apply(packets[0])
          expect(changes).toHaveLength(1)
          source.remove()
          receiver.apply(packets.at(-1))
          receiver.apply(packets[0])
          expect(receiver.footage()).toEqual(mode === 'text' ? '' : [])
          expect(receiver.attachments()).toEqual([])
          expect(changes).toHaveLength(2)
        } finally {
          receiver.destroy()
          source.destroy()
        }
      }
    )
  }
)

describe('Projection.apply() rejected native targets', () => {
  it('rejects a Dict removal aimed at another key and leaves subsequent entries applicable', () => {
    const projection = new Projection<'map', number>({
        mode: 'map',
        authorID: 1,
      }),
      violations: unknown[] = []
    projection.addEventListener('violation', ({ detail }) =>
      violations.push(detail)
    )
    try {
      projection.apply([
        projection.id,
        [insertion([0, 0, 0, 100, 0, 1]), 1, 'known'],
      ])
      const packet = [
        projection.id,
        [insertion([100, 0, 0, 200, 0, -1]), undefined, 'unknown'],
        null,
        [insertion([0, 0, 0, 300, 0, 1]), 2, 'other'],
      ]
      projection.apply(packet)
      expect(violations).toHaveLength(1)
      expect(violations[0]).toBe(packet)
      expect(new Map(projection.footage({ withAttachments: true }))).toEqual(
        new Map([
          ['known', 1],
          ['other', 2],
        ])
      )
      expect(new Set(projection.sequence()[3] as readonly unknown[])).toEqual(
        new Set(['known', 'other'])
      )
    } finally {
      projection.destroy()
    }
  })

  it('drops hostile envelope getters and continues after an unreadable entry', () => {
    const projection = project('list'),
      violations: unknown[] = [],
      cause = new TypeError('Unreadable')
    projection.addEventListener('violation', ({ detail }) =>
      violations.push(detail)
    )
    const envelope = new Proxy([], {
        get() {
          throw cause
        },
      }),
      entries = new Proxy(
        [projection.id, null, [insertion([0, 0, 0, 100, 0, 1]), ['x']]],
        {
          get(target, key, receiver) {
            if (key === '1') throw cause
            return Reflect.get(target, key, receiver)
          },
        }
      )
    try {
      expect(() => projection.apply(envelope)).not.toThrow()
      expect(() => projection.apply(entries)).not.toThrow()
      expect(violations).toHaveLength(2)
      expect(violations[0]).toBe(envelope)
      expect(violations[1]).toBe(entries)
      expect(projection.footage()).toEqual(['x'])
    } finally {
      projection.destroy()
    }
  })
})

function modes() {
  return ['map', 'list', 'text', 'tuple', 'value'] as const
}
function validatedModes() {
  return ['map', 'list', 'tuple', 'value'] as const
}
function project(mode: Mode, trustedSequence?: unknown) {
  return new Projection<Mode, unknown, unknown>({
    mode,
    authorID: trustedSequence ? 2 : 1,
    trustedSequence,
  })
}
function rawInput(): fc.Arbitrary<unknown> {
  return fc
    .oneof(
      fc.anything(),
      fc.bigInt(),
      fc.constantFrom(undefined, null, Symbol(), () => {})
    )
    .filter(
      (value) =>
        !Array.isArray(value) ||
        typeof value[0] !== 'string' ||
        value[0].length !== 32
    )
}
function edits(mode: Mode) {
  return fc.array(
    fc.tuple(
      fc.oneof(fc.string({ maxLength: 8 }), fc.integer()),
      mode === 'text'
        ? fc.string({ minLength: 1, maxLength: 8 })
        : fc.jsonValue()
    ),
    { minLength: 1, maxLength: 12 }
  )
}
function input(mode: Mode, value: unknown): unknown {
  return mode === 'list' || mode === 'tuple' ? [value] : value
}
function view(p: ReturnType<typeof project>): unknown {
  return p.mode === 'map'
    ? new Map(
        p.footage({ withAttachments: true }) as [string | number, unknown][]
      )
    : p.footage()
}
function model(mode: Mode, edits: [string | number, unknown][]): unknown {
  if (mode === 'map') return new Map(edits)
  if (mode === 'text') return edits.map((row) => row[1]).join('')
  if (mode === 'list') return edits.map((row) => row[1])
  if (mode === 'tuple') return [edits[edits.length - 1][1]]
  return edits[edits.length - 1][1]
}
