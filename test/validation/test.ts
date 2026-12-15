/** Incoming Cues are decoded once; application predicates inspect their values once. */
import { afterEach, describe, expect, it, vi } from 'vitest'
import fc from 'fast-check'
import {
  Projection,
  isInsertion,
  isAcknowledgement,
  isSequence,
} from '../../src/typescript/class.js'
import module from '../../src/typescript/wasm/index.js'
import { preparation } from '../../src/typescript/validation/preparation.js'

const live: { destroy(): void }[] = []
function track<P extends { destroy(): void }>(projection: P): P {
  live.push(projection)
  return projection
}
afterEach(() => {
  vi.restoreAllMocks()
  for (const projection of live.splice(0)) projection.destroy()
})

/** Independent fixture writer for a root Insertion, including stable tuple indices. */
function root(session = 1, size = 1, index = 0): Uint8Array {
  const bytes = [
    65 | (size === 1 ? 0 : 32) | (index ? 16 : 0),
    session & 255,
    (session >>> 8) & 255,
    (session >>> 16) & 255,
    session >>> 24,
  ]
  if (index) uint(bytes, index)
  if (size !== 1) uint(bytes, size)
  return Uint8Array.from(bytes)
}
function uint(bytes: number[], value: number): void {
  while (value >= 128) {
    bytes.push((value & 127) | 128)
    value >>>= 7
  }
  bytes.push(value)
}

// Every invocation explores a new seed. fast-check reports seed/path on failure.
const seed = Number(
  process.env.SEQUENCER_FUZZ_SEED ??
    crypto.getRandomValues(new Int32Array(1))[0]
)
const random = { seed, numRuns: 300, verbose: true } as const

describe('Incoming validation', () => {
  it('accepts a static Insertion without changing the Projection', () => {
    const p = track(
      new Projection<number, 'array'>({ mode: 'array', actorID: 1 })
    )
    expect(isInsertion([root(), [42]], p)).toBe(true)
    expect(p.values()).toEqual([])
    expect(p.apply([p.id, [root(), [42]]])).toEqual([[[0, 0, [42]]]])
    expect(p.values()).toEqual([42])
  })

  it.each([
    null,
    {},
    [],
    [1],
    [new Uint8Array()],
    [[65, 1, 0, 0, 0]],
    [root(), 'text'],
    [root(), null],
    [root(), [], 1, 2],
  ])('rejects malformed Insertion shape %#', (data) => {
    const p = track(new Projection({ mode: 'array', actorID: 1 }))
    expect(isInsertion(data, p)).toBe(false)
    expect(p.apply([p.id, data])).toBeUndefined()
    expect(p.length()).toBe(0)
  })

  it('accepts missing Footage and skips undefined values in application validation', () => {
    const predicate = {
      accepts: (value: unknown): value is number => typeof value === 'number',
    }
    const check = vi.spyOn(predicate, 'accepts')
    const p = track(
      new Projection<number, 'array'>({
        mode: 'array',
        actorID: 1,
        isValidFootage: predicate.accepts,
      })
    )
    expect(isInsertion([root()], p)).toBe(true)
    expect(isInsertion([root(2, 3), [1, undefined, 2]], p)).toBe(true)
    expect(check.mock.calls.map((call) => call[0])).toEqual([1, 2])
  })

  it.each([false, 0, '', null])(
    'validates a present falsy attachment: %j',
    (attachment) => {
      const predicate = { accepts: (_: unknown): _ is unknown => false }
      const check = vi.spyOn(predicate, 'accepts')
      const p = track(
        new Projection<number, 'array', unknown>({
          mode: 'array',
          actorID: 1,
          attachments: { isValidAttachment: predicate.accepts },
        })
      )
      expect(isInsertion([root(), [1], attachment], p)).toBe(false)
      expect(check).toHaveBeenCalledOnce()
      expect(check.mock.calls[0][0]).toBe(attachment)
    }
  )

  it('requires string Footage in text mode', () => {
    const p = track(
      new Projection<string, 'text'>({ mode: 'text', actorID: 1 })
    )
    expect(isInsertion([root(1, 2), 'ok'], p)).toBe(true)
    expect(isInsertion([root(1, 2), ['o', 'k']], p)).toBe(false)
    p.apply([p.id, [root(1, 2), 'ok']])
    expect(p.values()).toBe('ok')
  })

  it('passes the native stable tuple index to the Footage predicate', () => {
    const predicate = {
      accepts: (index: number, value: unknown): value is number =>
        index === 7 && value === 42,
    }
    const check = vi.spyOn(predicate, 'accepts')
    const p = track(
      new Projection<number, 'tuple'>({
        mode: 'tuple',
        actorID: 1,
        maxLength: 10,
        isValidFootage: predicate.accepts,
      })
    )
    expect(p.apply([p.id, [root(1, 1, 7), [42]]])).toEqual([[[7, 42]]])
    expect(check).toHaveBeenCalledExactlyOnceWith(7, 42, p)
    check.mockClear()
    p.insert([42], 7)
    expect(check).toHaveBeenCalledExactlyOnceWith(7, 42, p)
    expect(() => p.insert([42], 6)).toThrowError(
      expect.objectContaining({ code: 'FOOTAGE_VALIDATION_FAILED' })
    )
    expect(isInsertion([root(2, 2), [1, 2]], p)).toBe(false)
    expect(isInsertion([root(), [42], 'attachment'], p)).toBe(false)
  })

  it('requires complete acknowledgement bytes', () => {
    expect(isAcknowledgement(Uint8Array.of(1))).toBe(true)
    expect(isAcknowledgement(Uint8Array.of(1, 2, 0, 0, 0, 3))).toBe(true)
    for (const data of [
      [],
      [1],
      new Uint32Array([1]),
      new Uint8Array(),
      Uint8Array.of(128),
      Uint8Array.of(1, 2),
    ])
      expect(isAcknowledgement(data)).toBe(false)
  })

  it('checks Session, signed magnitude and stable-index boundaries', () => {
    const array = track(new Projection({ mode: 'array', actorID: 1 }))
    const tuple = track(new Projection({ mode: 'tuple', actorID: 2 }))
    expect(isInsertion([root(0xffffffff, 0x7fffffff)], array)).toBe(true)
    expect(isInsertion([root(1, 0x80000000)], array)).toBe(false)
    expect(isInsertion([root(0)], array)).toBe(false)
    expect(isInsertion([root(1, 0)], array)).toBe(false)
    expect(isInsertion([root(1, 1, 0xffffffff)], tuple)).toBe(false)
    expect(isInsertion([root(), [1, 2]], tuple)).toBe(false)
  })

  it('accepts acknowledgement entries in tuple mode', () => {
    const p = track(new Projection({ mode: 'tuple', actorID: 0 }))
    expect(p.apply([p.id, Uint8Array.of(0)])).toEqual([[]])
  })

  it('stops at malformed Cues before calling application predicates', () => {
    const predicate = { accepts: (_: unknown): _ is number => true }
    const check = vi.spyOn(predicate, 'accepts')
    const p = track(
      new Projection<number, 'array'>({
        mode: 'array',
        actorID: 1,
        isValidFootage: predicate.accepts,
      })
    )
    expect(isInsertion([root().subarray(0, 4), [1]], p)).toBe(false)
    expect(check).not.toHaveBeenCalled()
  })

  it('ignores incoming predicate exceptions and preserves local exception causes', () => {
    const cause = new Error('application predicate')
    const p = track(
      new Projection<number, 'array'>({
        mode: 'array',
        actorID: 1,
        isValidFootage(_: unknown): _ is number {
          throw cause
        },
      })
    )
    expect(isInsertion([root(), [1]], p)).toBe(false)
    expect(p.apply([p.id, [root(), [1]]])).toBeUndefined()
    expect(() => p.insert([1], 0)).toThrowError(
      expect.objectContaining({ cause })
    )
    expect(p.length()).toBe(0)
  })

  it('validates packed attachment values once and preserves their ranges', () => {
    const sender = track(
      new Projection<number, 'array', string>({
        mode: 'array',
        actorID: 1,
        attachments: {},
      })
    )
    const predicate = {
      accepts: (value: unknown): value is string => typeof value === 'string',
    }
    const check = vi.spyOn(predicate, 'accepts')
    const frames: unknown[] = []
    const p = track(
      new Projection<number, 'array', string>({
        mode: 'array',
        actorID: 2,
        trustedSequence: sender.sequence(),
        isValidFootage(value): value is number {
          frames.push(value)
          return typeof value === 'number'
        },
        attachments: { isValidAttachment: predicate.accepts },
      })
    )
    const gossip = sender.batch((editor) => {
      editor.insert([1, 2], 0, 'a')
      editor.insert([3], 2, 'b')
    })
    const cues = (gossip[1] as readonly [Uint8Array])[0]
    module._runtime_reserve(64)
    const copy = vi.spyOn(module.HEAPU8, 'set')
    const decode = vi.spyOn(module, '_runtime_prepare')
    expect(p.apply(gossip)).toBeDefined()
    expect(copy.mock.calls.filter((call) => call[0] === cues)).toHaveLength(1)
    expect(decode).toHaveBeenCalledOnce()
    expect(frames).toEqual([1, 2, 3])
    expect(check.mock.calls.map((call) => call[0])).toEqual(['a', 'b'])
    expect(p.values(undefined, undefined, true)).toEqual([
      [[1, 2], 'a'],
      [[3], 'b'],
    ])
    check.mockClear()
    const snapshot = p.sequence()
    expect(isSequence(snapshot, p)).toBe(true)
    expect(check.mock.calls.map((call) => call[0])).toEqual(['a', 'b'])
  })

  it('keeps an array-valued attachment as one application value', () => {
    const attachment = [1, [2, 3]]
    const predicate = {
      accepts: (value: unknown): value is unknown[] => Array.isArray(value),
    }
    const check = vi.spyOn(predicate, 'accepts')
    const p = track(
      new Projection<number, 'array', unknown[]>({
        mode: 'array',
        actorID: 1,
        attachments: { isValidAttachment: predicate.accepts },
      })
    )
    expect(p.apply([p.id, [root(), [42], attachment]])).toBeDefined()
    expect(check).toHaveBeenCalledExactlyOnceWith(attachment, p)
    expect(p.attachments()).toEqual([0, 1, attachment])
  })

  it('checks Gossip identity inline and keeps independent valid entries', () => {
    const p = track(new Projection({ mode: 'array', actorID: 1 }))
    expect(p.apply(['another-id', [root(), [1]]])).toBeUndefined()
    expect(p.apply([p.id, [Uint8Array.of(0)], [root(), [1]]])).toBeDefined()
    expect(p.values()).toEqual([1])
  })

  it('rejects a packed batch as a whole when one value fails', () => {
    const sender = track(
      new Projection<number, 'array'>({ mode: 'array', actorID: 1 })
    )
    const before = sender.sequence()
    const receiver = track(
      new Projection<number, 'array'>({
        mode: 'array',
        actorID: 2,
        trustedSequence: before,
        isValidFootage: (value): value is number =>
          typeof value === 'number' && value > 0,
      })
    )
    const unchanged = receiver.sequence()
    const gossip = sender.batch((editor) => {
      editor.insert([1], 0)
      editor.insert([-1], 1)
    })
    const drop = vi.spyOn(module, '_runtime_drop')
    const commit = vi.spyOn(module, '_runtime_continue')
    expect(receiver.apply(gossip)).toBeUndefined()
    expect(drop).toHaveBeenCalledOnce()
    expect(commit).not.toHaveBeenCalled()
    expect(receiver.sequence()).toEqual(unchanged)
    expect(receiver.values()).toEqual([])
    expect(receiver.apply([receiver.id, [root(123), [2]]])).toBeDefined()
    expect(receiver.values()).toEqual([2])
  })

  it('rejects a malformed batch tail before changing content or acknowledgements', () => {
    const sender = track(
      new Projection<number, 'array'>({ mode: 'array', actorID: 1 })
    )
    const receiver = track(
      new Projection<number, 'array'>({
        mode: 'array',
        actorID: 2,
        trustedSequence: sender.sequence(),
      })
    )
    const gossip = sender.batch((editor) => {
      editor.insert([1, 2], 0)
      editor.remove(1, 1)
    })
    const entry = gossip[1] as readonly [Uint8Array, readonly number[]]
    const before = receiver.sequence()
    expect(
      receiver.apply([
        receiver.id,
        [Uint8Array.from([...entry[0], 0]), entry[1]],
      ])
    ).toBeUndefined()
    expect(receiver.sequence()).toEqual(before)
  })

  it('validates a snapshot once and rejects the whole snapshot on a bad value', () => {
    const sender = track(
      new Projection<number, 'array'>({ mode: 'array', actorID: 1 })
    )
    const initial = sender.sequence()
    const predicate = {
      accepts: (value: unknown): value is number =>
        typeof value === 'number' && value > 0,
    }
    const check = vi.spyOn(predicate, 'accepts')
    const p = track(
      new Projection<number, 'array'>({
        mode: 'array',
        actorID: 2,
        trustedSequence: initial,
        isValidFootage: predicate.accepts,
      })
    )
    expect(check).not.toHaveBeenCalled()
    sender.insert([1, 2, 3], 0)
    const snapshot = sender.sequence()
    const before = p.sequence()
    expect(isSequence([sender.id, sender.sequence()[1], [1, -2, 3]], p)).toBe(
      false
    )
    expect(p.merge([sender.id, snapshot[1], [1, -2, 3]])).toBeUndefined()
    expect(p.sequence()).toEqual(before)
    check.mockClear()
    module._runtime_reserve(64)
    const copy = vi.spyOn(module.HEAPU8, 'set')
    const prepare = vi.spyOn(module, '_runtime_prepare')
    expect(p.merge(snapshot)).toBeDefined()
    expect(
      copy.mock.calls.filter((call) => call[0] === snapshot[1])
    ).toHaveLength(1)
    expect(prepare).toHaveBeenCalledOnce()
    expect(check.mock.calls.map((call) => call[0])).toEqual([1, 2, 3])
    expect(p.values()).toEqual([1, 2, 3])
    expect(isSequence(['wrong-id', sender.sequence()[1], [1, 2, 3]], p)).toBe(
      false
    )
  })

  it('trusts constructor Footage while applying predicates to incoming and local edits', () => {
    const sender = track(
      new Projection<number, 'array'>({ mode: 'array', actorID: 1 })
    )
    sender.insert([-1], 0)
    let checks = 0
    const p = track(
      new Projection<number, 'array'>({
        mode: 'array',
        actorID: 2,
        trustedSequence: sender.sequence(),
        isValidFootage(value): value is number {
          ++checks
          return typeof value === 'number' && value > 0
        },
      })
    )
    expect(checks).toBe(0)
    expect(p.values()).toEqual([-1])
    expect(p.merge(sender.sequence())).toBeUndefined()
    expect(() => p.insert([-1], 0)).toThrowError(
      expect.objectContaining({ code: 'FOOTAGE_VALIDATION_FAILED' })
    )
    expect(p.values()).toEqual([-1])
  })

  it('copies and decodes Cues once, retaining decoded records across callback calls', () => {
    const cues = root()
    const p = track(
      new Projection<number, 'array'>({
        mode: 'array',
        actorID: 1,
        isValidFootage(value): value is number {
          cues.fill(0)
          const pointer = module._runtime_reserve(32)
          module.HEAPU8.fill(0, pointer, pointer + 128)
          expect(p.length()).toBe(0)
          return typeof value === 'number'
        },
      })
    )
    module._runtime_reserve(32)
    const copy = vi.spyOn(module.HEAPU8, 'set')
    const decode = vi.spyOn(module, '_runtime_prepare')
    const commit = vi.spyOn(module, '_runtime_continue')
    expect(p.apply([p.id, [cues, [42]]])).toBeDefined()
    expect(copy.mock.calls.filter((call) => call[0] === cues)).toHaveLength(1)
    expect(decode).toHaveBeenCalledOnce()
    expect(commit).toHaveBeenCalledOnce()
    expect(p.values()).toEqual([42])
  })

  it('does not continue a preparation replaced inside an application predicate', () => {
    const p = track(
      new Projection<number, 'array'>({
        mode: 'array',
        actorID: 1,
        isValidFootage(value): value is number {
          isAcknowledgement(Uint8Array.of(7))
          return typeof value === 'number'
        },
      })
    )
    expect(p.apply([p.id, [root(), [42]]])).toBeUndefined()
    expect(p.values()).toEqual([])
  })

  it('never applies validated data to a handle reused inside its predicate', () => {
    let replacement: Projection | undefined
    const p = track(
      new Projection<number, 'array'>({
        mode: 'array',
        actorID: 1,
        isValidFootage(value): value is number {
          p.destroy()
          replacement = track(new Projection({ mode: 'array', actorID: 2 }))
          return typeof value === 'number'
        },
      })
    )
    expect(() => p.apply([p.id, [root(), [42]]])).toThrowError(
      expect.objectContaining({ code: 'PROJECTION_DESTROYED' })
    )
    expect(replacement!.length()).toBe(0)
  })

  it('replaces standalone preparations without applying them', () => {
    const p = track(new Projection({ mode: 'array', actorID: 1 }))
    expect(isInsertion([root(), [1]], p)).toBe(true)
    const generation = module.HEAPU32[preparation]
    expect(isInsertion([root(2), [2]], p)).toBe(true)
    expect(module.HEAPU32[preparation]).not.toBe(generation)
    expect(p.length()).toBe(0)
    expect(p.apply([p.id, [root(3), [3]]])).toBeDefined()
    expect(p.values()).toEqual([3])
  })

  it('throws on rejected local values without routing local edits through incoming guards', () => {
    const p = track(
      new Projection<number, 'array'>({
        mode: 'array',
        actorID: 1,
        isValidFootage: (value): value is number =>
          typeof value === 'number' && value > 0,
      })
    )
    const prepare = vi.spyOn(module, '_runtime_prepare')
    expect(() => p.insert([-1], 0)).toThrowError(
      expect.objectContaining({ code: 'FOOTAGE_VALIDATION_FAILED' })
    )
    expect(p.insert([1], 0)).toBeDefined()
    expect(prepare).not.toHaveBeenCalled()
  })
})

describe('Randomized incoming data', () => {
  it('accepts generated valid roots and rejects truncated, trailing and invalid payload variants', () => {
    const p = track(
      new Projection<number, 'array'>({
        mode: 'array',
        actorID: 1,
        isValidFootage: (value): value is number =>
          typeof value === 'number' && Number.isFinite(value),
      })
    )
    fc.assert(
      fc.property(
        fc.integer({ min: 1, max: 0xffffffff }),
        fc.array(fc.integer(), { minLength: 1, maxLength: 64 }),
        fc.jsonValue(),
        (session, values, junk) => {
          const cues = root(session, values.length)
          expect(isInsertion([cues, values], p)).toBe(true)
          expect(
            isInsertion([cues.subarray(0, cues.length - 1), values], p)
          ).toBe(false)
          expect(isInsertion([Uint8Array.from([...cues, 0]), values], p)).toBe(
            false
          )
          expect(isInsertion([cues, [junk, 'invalid']], p)).toBe(false)
          expect(isInsertion([Array.from(cues), values], p)).toBe(false)
        }
      ),
      random
    )
  })

  it('checks arbitrary acknowledgement bytes against an independent grammar', () => {
    // ACK = one uint32 varint, followed by (four Session bytes, one uint32 varint)*.
    function valid(bytes: Uint8Array): boolean {
      let at = 0
      function word(): boolean {
        for (let lane = 0; lane < 5; ++lane) {
          if (at === bytes.length) return false
          const value = bytes[at++]
          if (lane === 4 && value > 15) return false
          if (value < 128) return true
        }
        return false
      }
      if (!word()) return false
      while (at < bytes.length) {
        if (bytes.length - at < 4) return false
        at += 4
        if (!word()) return false
      }
      return true
    }
    fc.assert(
      fc.property(fc.uint8Array({ maxLength: 100 }), (bytes) => {
        expect(isAcknowledgement(bytes)).toBe(valid(bytes))
      }),
      { ...random, numRuns: 2000 }
    )
  })

  it('accepts tuple indices and validates each selected value exactly once', () => {
    const predicate = {
      accepts: (index: number, value: unknown): value is number =>
        typeof value === 'number' && value === index,
    }
    const check = vi.spyOn(predicate, 'accepts')
    const p = track(
      new Projection<number, 'tuple'>({
        mode: 'tuple',
        actorID: 1,
        isValidFootage: predicate.accepts,
      })
    )
    fc.assert(
      fc.property(
        fc.integer({ min: 1, max: 0xffffffff }),
        fc.integer({ min: 0, max: 1000 }),
        (session, index) => {
          check.mockClear()
          expect(isInsertion([root(session, 1, index), [index]], p)).toBe(true)
          expect(check).toHaveBeenCalledExactlyOnceWith(index, index, p)
          expect(isInsertion([root(session, 1, index), [index + 1]], p)).toBe(
            false
          )
        }
      ),
      random
    )
  })

  it('accepts arbitrary application values when no application predicate is configured', () => {
    const p = track(new Projection({ mode: 'array', actorID: 1 }))
    fc.assert(
      fc.property(
        fc.array(fc.jsonValue(), { minLength: 1, maxLength: 30 }),
        (values) => {
          expect(isInsertion([root(1, values.length), values], p)).toBe(true)
        }
      ),
      random
    )
  })

  it('replays generated UTF-16 text and restores text snapshots', () => {
    fc.assert(
      fc.property(fc.uint16Array({ minLength: 1, maxLength: 64 }), (units) => {
        const text = String.fromCharCode(...units)
        const sender = new Projection<string, 'text'>({
          mode: 'text',
          actorID: 1,
        })
        const receiver = new Projection<string, 'text'>({
          mode: 'text',
          actorID: 2,
          trustedSequence: sender.sequence(),
        })
        let restored: Projection<string, 'text'> | undefined
        try {
          expect(receiver.apply(sender.insert(text, 0))).toBeDefined()
          expect(receiver.values()).toBe(text)
          const snapshot = receiver.sequence()
          expect(isSequence(snapshot, receiver)).toBe(true)
          restored = new Projection({
            mode: 'text',
            actorID: 3,
            trustedSequence: snapshot,
          })
          expect(restored.values()).toBe(text)
          expect(
            isSequence([snapshot[0], Array.from(snapshot[1]), text], receiver)
          ).toBe(false)
        } finally {
          sender.destroy()
          receiver.destroy()
          restored?.destroy()
        }
      }),
      random
    )
  })

  it('replays generated insert, remove and replace batches and restores their snapshots', () => {
    const steps = fc.array(
      fc.record({
        operation: fc.integer({ min: 0, max: 2 }),
        position: fc.nat(1000),
        width: fc.integer({ min: 1, max: 5 }),
        values: fc.array(fc.integer(), { minLength: 1, maxLength: 5 }),
      }),
      { minLength: 1, maxLength: 25 }
    )
    fc.assert(
      fc.property(steps, (edits) => {
        const sender = new Projection<number, 'array'>({
          mode: 'array',
          actorID: 1,
        })
        const receiver = new Projection<number, 'array'>({
          mode: 'array',
          actorID: 2,
          trustedSequence: sender.sequence(),
          isValidFootage: (value): value is number => typeof value === 'number',
        })
        let restored: Projection<number, 'array'> | undefined
        try {
          const model: number[] = []
          const gossip = sender.batch((editor) => {
            for (const edit of edits) {
              if (!model.length || edit.operation === 0) {
                const at = edit.position % (model.length + 1)
                editor.insert(edit.values, at)
                model.splice(at, 0, ...edit.values)
              } else {
                const at = edit.position % model.length,
                  count = Math.min(edit.width, model.length - at)
                if (edit.operation === 1) {
                  editor.remove(at, at + count - 1)
                  model.splice(at, count)
                } else {
                  editor.replace(edit.values, at, at + count - 1)
                  model.splice(at, count, ...edit.values)
                }
              }
            }
          })
          expect(receiver.apply(gossip)).toBeDefined()
          expect(sender.values()).toEqual(model)
          expect(receiver.values()).toEqual(model)
          expect(isSequence(receiver.sequence(), receiver)).toBe(true)
          restored = new Projection({
            mode: 'array',
            actorID: 3,
            trustedSequence: receiver.sequence(),
          })
          expect(restored.values()).toEqual(model)
        } finally {
          sender.destroy()
          receiver.destroy()
          restored?.destroy()
        }
      }),
      random
    )
  })
})
