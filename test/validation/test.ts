/** Incoming Cues are decoded once; application predicates inspect their values once. */
import { afterEach, describe, expect, it, vi } from 'vitest'
import * as fc from 'fast-check'
import { Bytes } from '@sovereignbase/bytecodec'
import { Projection } from '../../src/typescript/class.js'
import {
  isInsertion,
  isAcknowledgement,
  isSequence,
  preparation,
} from '../../src/typescript/runtime/validation.js'
import module from '../../src/typescript/wasm/index.js'
import { isIdentifier } from '../../src/typescript/runtime/identifier.js'
import { insertion } from '../.shared/cues.ts'

describe('Incoming validation', () => {
  it.each(['detached', 'proxy', 'hostile proxy'] as const)(
    'rejects %s Cues without applying data or throwing a platform error',
    (kind) => {
      const projection = track(new Projection({ mode: 'list', authorID: 1 })),
        invalidInsertion = unreadableCues(root(), kind),
        invalidAck = unreadableCues(Uint8Array.of(1), kind),
        invalidSequence = unreadableCues(projection.sequence()[1], kind),
        violations: unknown[] = []
      projection.addEventListener('violation', ({ detail }) =>
        violations.push(detail)
      )
      expect(isInsertion([invalidInsertion, [42]], projection)).toBe(false)
      expect(isAcknowledgement(invalidAck)).toBe(false)
      expect(isSequence([projection.id, invalidSequence, []], projection)).toBe(
        false
      )
      const packets = [
        [projection.id, [invalidInsertion, [42]]],
        [projection.id, invalidAck],
        [projection.id, invalidSequence, []],
      ]
      expect(() => projection.apply(packets[0])).not.toThrow()
      expect(() => projection.apply(packets[1])).not.toThrow()
      expect(() => projection.merge(packets[2])).not.toThrow()
      expect(violations).toHaveLength(3)
      for (let at = 0; at < packets.length; ++at)
        expect(violations[at]).toBe(packets[at])
      expect(projection.footage()).toEqual([])
      projection.apply([projection.id, [root(), [42]]])
      expect(projection.footage()).toEqual([42])
    }
  )

  it('uses the actual Cues size without reading application length properties', () => {
    const projection = track(new Projection({ mode: 'list', authorID: 1 })),
      cues = root(),
      getter = vi.fn(() => {
        throw new Error('application property')
      })
    Object.defineProperties(cues, {
      length: { get: getter },
      byteLength: { get: getter },
    })
    projection.apply([projection.id, [cues, [42]]])
    expect(projection.footage()).toEqual([42])
    expect(getter).not.toHaveBeenCalled()
    expect(isAcknowledgement(new Uint16Array([1]))).toBe(false)
    expect(isAcknowledgement(new DataView(new ArrayBuffer(1)))).toBe(false)
  })

  it('accepts a static Insertion without changing the Projection', () => {
    const p = track(
      new Projection<'list', number>({ mode: 'list', authorID: 1 })
    )
    expect(isInsertion([root(), [42]], p)).toBe(true)
    expect(p.footage()).toEqual([])
    p.apply([p.id, [root(), [42]]])
    expect(p.footage()).toEqual([42])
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
    const p = track(new Projection({ mode: 'list', authorID: 1 }))
    expect(isInsertion(data, p)).toBe(false)
    expect(p.apply([p.id, data])).toBeUndefined()
    expect(p.length).toBe(0)
  })

  it('accepts missing Footage and skips undefined values in application validation', () => {
    const predicate = {
      accepts: (value: unknown): value is number => typeof value === 'number',
    }
    const check = vi.spyOn(predicate, 'accepts')
    const p = track(
      new Projection<'list', number>({
        mode: 'list',
        authorID: 1,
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
        new Projection<'list', number, unknown>({
          mode: 'list',
          authorID: 1,
          attachments: { validator: predicate.accepts },
        })
      )
      expect(isInsertion([root(), [1], attachment], p)).toBe(false)
      expect(check).toHaveBeenCalledOnce()
      expect(check.mock.calls[0][0]).toBe(attachment)
    }
  )

  it('requires string Footage in text mode', () => {
    const p = track(
      new Projection<'text', string>({ mode: 'text', authorID: 1 })
    )
    expect(isInsertion([root(1, 2), 'ok'], p)).toBe(true)
    expect(isInsertion([root(1, 2), ['o', 'k']], p)).toBe(false)
    p.apply([p.id, [root(1, 2), 'ok']])
    expect(p.footage()).toBe('ok')
  })

  it('passes the native stable tuple index to the Footage predicate', () => {
    const predicate = {
      accepts: (index: number, value: unknown): value is number =>
        index === 7 && value === 42,
    }
    const check = vi.spyOn(predicate, 'accepts')
    const p = track(
      new Projection<'tuple', number>({
        mode: 'tuple',
        authorID: 1,
        maxLength: 10,
        isValidFootage: predicate.accepts,
      })
    )
    p.apply([p.id, [root(1, 1, 7), [42]]])
    expect(p.frame({ at: 7 })).toBe(42)
    expect(check).toHaveBeenCalledExactlyOnceWith(7, 42, p)
    check.mockClear()
    p.insert({ value: [42], at: 7 })
    expect(check).toHaveBeenCalledExactlyOnceWith(7, 42, p)
    expect(() => p.insert({ value: [42], at: 6 })).toThrowError(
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
    const array = track(new Projection({ mode: 'list', authorID: 1 }))
    const tuple = track(new Projection({ mode: 'tuple', authorID: 2 }))
    expect(isInsertion([root(0xffffffff, 0x7fffffff)], array)).toBe(true)
    expect(isInsertion([root(1, 0x80000000)], array)).toBe(false)
    expect(isInsertion([root(0)], array)).toBe(false)
    expect(isInsertion([root(1, 0)], array)).toBe(false)
    expect(isInsertion([root(1, 1, 0xffffffff)], tuple)).toBe(false)
    expect(isInsertion([root(), [1, 2]], tuple)).toBe(false)
  })

  it('accepts acknowledgement entries in tuple mode', () => {
    const p = track(new Projection({ mode: 'tuple', authorID: 0 }))
    expect(() => p.apply([p.id, Uint8Array.of(0)])).not.toThrow()
  })

  it('stops at malformed Cues before calling application predicates', () => {
    const predicate = { accepts: (_: unknown): _ is number => true }
    const check = vi.spyOn(predicate, 'accepts')
    const p = track(
      new Projection<'list', number>({
        mode: 'list',
        authorID: 1,
        isValidFootage: predicate.accepts,
      })
    )
    expect(isInsertion([root().subarray(0, 4), [1]], p)).toBe(false)
    expect(check).not.toHaveBeenCalled()
  })

  it('ignores incoming predicate exceptions and preserves local exception causes', () => {
    const cause = new Error('application predicate')
    const p = track(
      new Projection<'list', number>({
        mode: 'list',
        authorID: 1,
        isValidFootage(_: unknown): _ is number {
          throw cause
        },
      })
    )
    expect(isInsertion([root(), [1]], p)).toBe(false)
    expect(p.apply([p.id, [root(), [1]]])).toBeUndefined()
    expect(() => p.insert({ value: [1], at: 0 })).toThrowError(
      expect.objectContaining({ cause })
    )
    expect(p.length).toBe(0)
  })

  it('validates packed attachment values once and preserves their ranges', () => {
    const sender = track(
      new Projection<'list', number, string>({
        mode: 'list',
        authorID: 1,
        attachments: {},
      })
    )
    const predicate = {
      accepts: (value: unknown): value is string => typeof value === 'string',
    }
    const check = vi.spyOn(predicate, 'accepts')
    const frames: unknown[] = []
    const p = track(
      new Projection<'list', number, string>({
        mode: 'list',
        authorID: 2,
        trustedSequence: sender.sequence(),
        isValidFootage(value): value is number {
          frames.push(value)
          return typeof value === 'number'
        },
        attachments: { validator: predicate.accepts },
      })
    )
    let gossip: unknown
    sender.addEventListener('gossip', (event) => {
      gossip = event.detail
    })
    sender.group((editor) => {
      editor.insert({ value: [1, 2], at: 0, attachment: 'a' })
      editor.insert({ value: [3], at: 2, attachment: 'b' })
    })
    const cues = ((gossip as unknown[])[1] as readonly [Uint8Array])[0]
    module._runtime_reserve(64)
    const copy = vi.spyOn(module.HEAPU8, 'set')
    const decode = vi.spyOn(module, '_runtime_prepare')
    p.apply(gossip)
    expect(copy.mock.calls.filter((call) => call[0] === cues)).toHaveLength(1)
    expect(decode).toHaveBeenCalledOnce()
    expect(frames).toEqual([1, 2, 3])
    expect(check.mock.calls.map((call) => call[0])).toEqual(['a', 'b'])
    expect(p.footage({ withAttachments: true })).toEqual([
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
      new Projection<'list', number, unknown[]>({
        mode: 'list',
        authorID: 1,
        attachments: { validator: predicate.accepts },
      })
    )
    p.apply([p.id, [root(), [42], attachment]])
    expect(check).toHaveBeenCalledExactlyOnceWith(attachment, p)
    expect(p.attachments()).toEqual([0, 1, attachment])
  })

  it('checks Gossip identity inline and keeps independent valid entries', () => {
    const p = track(new Projection({ mode: 'list', authorID: 1 }))
    expect(p.apply(['another-id', [root(), [1]]])).toBeUndefined()
    p.apply([p.id, [Uint8Array.of(0)], [root(), [1]]])
    expect(p.footage()).toEqual([1])
  })

  it('rejects a packed batch as a whole when one value fails', () => {
    const sender = track(
      new Projection<'list', number>({ mode: 'list', authorID: 1 })
    )
    const before = sender.sequence()
    const receiver = track(
      new Projection<'list', number>({
        mode: 'list',
        authorID: 2,
        trustedSequence: before,
        isValidFootage: (value): value is number =>
          typeof value === 'number' && value > 0,
      })
    )
    const unchanged = receiver.sequence()
    let gossip: unknown
    sender.addEventListener('gossip', (event) => {
      gossip = event.detail
    })
    sender.group((editor) => {
      editor.insert({ value: [1], at: 0 })
      editor.insert({ value: [-1], at: 1 })
    })
    const drop = vi.spyOn(module, '_runtime_drop')
    const commit = vi.spyOn(module, '_runtime_continue')
    expect(receiver.apply(gossip)).toBeUndefined()
    expect(drop).toHaveBeenCalledOnce()
    expect(commit).not.toHaveBeenCalled()
    expect(receiver.sequence()).toEqual(unchanged)
    expect(receiver.footage()).toEqual([])
    receiver.apply([receiver.id, [root(123), [2]]])
    expect(receiver.footage()).toEqual([2])
  })

  it('rejects a malformed batch tail before changing content or acknowledgements', () => {
    const sender = track(
      new Projection<'list', number>({ mode: 'list', authorID: 1 })
    )
    const receiver = track(
      new Projection<'list', number>({
        mode: 'list',
        authorID: 2,
        trustedSequence: sender.sequence(),
      })
    )
    let gossip: unknown
    sender.addEventListener('gossip', (event) => {
      gossip = event.detail
    })
    sender.group((editor) => {
      editor.insert({ value: [1, 2], at: 0 })
      editor.remove({ start: 1, end: 2 })
    })
    const entry = (gossip as unknown[])[1] as readonly [
      Uint8Array,
      readonly number[],
    ]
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
      new Projection<'list', number>({ mode: 'list', authorID: 1 })
    )
    const initial = sender.sequence()
    const predicate = {
      accepts: (value: unknown): value is number =>
        typeof value === 'number' && value > 0,
    }
    const check = vi.spyOn(predicate, 'accepts')
    const p = track(
      new Projection<'list', number>({
        mode: 'list',
        authorID: 2,
        trustedSequence: initial,
        isValidFootage: predicate.accepts,
      })
    )
    expect(check).not.toHaveBeenCalled()
    sender.insert({ value: [1, 2, 3], at: 0 })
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
    p.merge(snapshot)
    expect(
      copy.mock.calls.filter((call) => call[0] === snapshot[1])
    ).toHaveLength(1)
    expect(prepare).toHaveBeenCalledOnce()
    expect(check.mock.calls.map((call) => call[0])).toEqual([1, 2, 3])
    expect(p.footage()).toEqual([1, 2, 3])
    expect(isSequence(['wrong-id', sender.sequence()[1], [1, 2, 3]], p)).toBe(
      false
    )
  })

  it('trusts constructor Footage while applying predicates to incoming and local edits', () => {
    const sender = track(
      new Projection<'list', number>({ mode: 'list', authorID: 1 })
    )
    sender.insert({ value: [-1], at: 0 })
    let checks = 0
    const p = track(
      new Projection<'list', number>({
        mode: 'list',
        authorID: 2,
        trustedSequence: sender.sequence(),
        isValidFootage(value): value is number {
          ++checks
          return typeof value === 'number' && value > 0
        },
      })
    )
    expect(checks).toBe(0)
    expect(p.footage()).toEqual([-1])
    expect(p.merge(sender.sequence())).toBeUndefined()
    expect(() => p.insert({ value: [-1], at: 0 })).toThrowError(
      expect.objectContaining({ code: 'FOOTAGE_VALIDATION_FAILED' })
    )
    expect(p.footage()).toEqual([-1])
  })

  it('copies and decodes Cues once, retaining decoded records across callback calls', () => {
    const cues = root()
    const p = track(
      new Projection<'list', number>({
        mode: 'list',
        authorID: 1,
        isValidFootage(value): value is number {
          cues.fill(0)
          const pointer = module._runtime_reserve(32)
          module.HEAPU8.fill(0, pointer, pointer + 128)
          expect(p.length).toBe(0)
          return typeof value === 'number'
        },
      })
    )
    module._runtime_reserve(32)
    const copy = vi.spyOn(module.HEAPU8, 'set')
    const decode = vi.spyOn(module, '_runtime_prepare')
    const commit = vi.spyOn(module, '_runtime_continue')
    p.apply([p.id, [cues, [42]]])
    expect(copy.mock.calls.filter((call) => call[0] === cues)).toHaveLength(1)
    expect(decode).toHaveBeenCalledOnce()
    expect(commit).toHaveBeenCalledOnce()
    expect(p.footage()).toEqual([42])
  })

  it('does not continue a preparation replaced inside an application predicate', () => {
    const p = track(
      new Projection<'list', number>({
        mode: 'list',
        authorID: 1,
        isValidFootage(value): value is number {
          isAcknowledgement(Uint8Array.of(7))
          return typeof value === 'number'
        },
      })
    )
    expect(p.apply([p.id, [root(), [42]]])).toBeUndefined()
    expect(p.footage()).toEqual([])
  })

  it('never applies validated data to a handle reused inside its predicate', () => {
    let replacement: Projection | undefined
    const p = track(
      new Projection<'list', number>({
        mode: 'list',
        authorID: 1,
        isValidFootage(value): value is number {
          p.destroy()
          replacement = track(new Projection({ mode: 'list', authorID: 2 }))
          return typeof value === 'number'
        },
      })
    )
    expect(() => p.apply([p.id, [root(), [42]]])).not.toThrow()
    expect(replacement!.length).toBe(0)
  })

  it('replaces standalone preparations without applying them', () => {
    const p = track(new Projection({ mode: 'list', authorID: 1 }))
    expect(isInsertion([root(), [1]], p)).toBe(true)
    const generation = module.HEAPU32[preparation]
    expect(isInsertion([root(2), [2]], p)).toBe(true)
    expect(module.HEAPU32[preparation]).not.toBe(generation)
    expect(p.length).toBe(0)
    p.apply([p.id, [root(3), [3]]])
    expect(p.footage()).toEqual([3])
  })

  it('throws on rejected local values without routing local edits through incoming guards', () => {
    const p = track(
      new Projection<'list', number>({
        mode: 'list',
        authorID: 1,
        isValidFootage: (value): value is number =>
          typeof value === 'number' && value > 0,
      })
    )
    const prepare = vi.spyOn(module, '_runtime_prepare')
    expect(() => p.insert({ value: [-1], at: 0 })).toThrowError(
      expect.objectContaining({ code: 'FOOTAGE_VALIDATION_FAILED' })
    )
    p.insert({ value: [1], at: 0 })
    expect(p.footage()).toEqual([1])
    expect(prepare).not.toHaveBeenCalled()
  })
})

describe('Randomized incoming data', () => {
  it('accepts generated valid roots and rejects truncated, trailing and invalid payload variants', () => {
    const p = track(
      new Projection<'list', number>({
        mode: 'list',
        authorID: 1,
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
      new Projection<'tuple', number>({
        mode: 'tuple',
        authorID: 1,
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
    const p = track(new Projection({ mode: 'list', authorID: 1 }))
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
        const sender = new Projection<'text', string>({
          mode: 'text',
          authorID: 1,
        })
        const receiver = new Projection<'text', string>({
          mode: 'text',
          authorID: 2,
          trustedSequence: sender.sequence(),
        })
        let restored: Projection<'text', string> | undefined
        try {
          let gossip: unknown
          sender.addEventListener('gossip', (event) => {
            gossip = event.detail
          })
          sender.insert({ value: text, at: 0 })
          receiver.apply(gossip)
          expect(receiver.footage()).toBe(text)
          const snapshot = receiver.sequence()
          expect(isSequence(snapshot, receiver)).toBe(true)
          restored = new Projection({
            mode: 'text',
            authorID: 3,
            trustedSequence: snapshot,
          })
          expect(restored.footage()).toBe(text)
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
        const sender = new Projection<'list', number>({
          mode: 'list',
          authorID: 1,
        })
        const receiver = new Projection<'list', number>({
          mode: 'list',
          authorID: 2,
          trustedSequence: sender.sequence(),
          isValidFootage: (value): value is number => typeof value === 'number',
        })
        let restored: Projection<'list', number> | undefined
        try {
          const model: number[] = []
          let gossip: unknown
          sender.addEventListener('gossip', (event) => {
            gossip = event.detail
          })
          sender.group((editor) => {
            for (const edit of edits) {
              if (!model.length || edit.operation === 0) {
                const at = edit.position % (model.length + 1)
                editor.insert({ value: edit.values, at })
                model.splice(at, 0, ...edit.values)
              } else {
                const at = edit.position % model.length,
                  count = Math.min(edit.width, model.length - at)
                if (edit.operation === 1) {
                  editor.remove({ start: at, end: at + count })
                  model.splice(at, count)
                } else {
                  editor.replace({
                    value: edit.values,
                    start: at,
                    end: at + count,
                  })
                  model.splice(at, count, ...edit.values)
                }
              }
            }
          })
          receiver.apply(gossip)
          expect(sender.footage()).toEqual(model)
          expect(receiver.footage()).toEqual(model)
          expect(isSequence(receiver.sequence(), receiver)).toBe(true)
          restored = new Projection({
            mode: 'list',
            authorID: 3,
            trustedSequence: receiver.sequence(),
          })
          expect(restored.footage()).toEqual(model)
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

describe('Mode-specific incoming shapes', () => {
  it('rejects a Dict snapshot without parallel value and key pools', () => {
    const source = track(
      new Projection<'map', number>({ mode: 'map', authorID: 1 })
    )
    source.insert({ value: 1, at: 'key' })
    const snapshot = source.sequence()
    expect(isSequence([snapshot[0], snapshot[1], 1, ['key']], source)).toBe(
      false
    )
    expect(isSequence([snapshot[0], snapshot[1], [1]], source)).toBe(false)
    expect(isSequence([snapshot[0], snapshot[1], [1], []], source)).toBe(false)
    expect(
      isSequence([snapshot[0], snapshot[1], [1, 2], ['key']], source)
    ).toBe(false)
    expect(source.footage()).toEqual([1])
  })

  it.each([NaN, Infinity, -Infinity, {}, [], null, undefined])(
    'rejects invalid Dict key %s',
    (key) => {
      const projection = track(new Projection({ mode: 'map', authorID: 1 }))
      expect(isInsertion([root(), 1, key], projection)).toBe(false)
      expect(projection.length).toBe(0)
    }
  )

  it('rejects a malformed attachment pool before invoking its predicate', () => {
    const source = track(
      new Projection<'list', number, string>({ mode: 'list', authorID: 1 })
    )
    source.insert({ value: [1], at: 0, attachment: 'a' })
    const snapshot = source.sequence(),
      validate = vi.fn((_value: unknown): _value is string => true),
      receiver = track(
        new Projection<'list', number, string>({
          mode: 'list',
          authorID: 2,
          trustedSequence: snapshot,
          attachments: {
            validator: (value): value is string => validate(value),
          },
        })
      )
    expect(
      isSequence([snapshot[0], snapshot[1], snapshot[2], 'a'], receiver)
    ).toBe(false)
    expect(validate).not.toHaveBeenCalled()
    expect(receiver.frame({ withAttachment: true })).toEqual([1, 'a'])
  })

  it('rejects an undefined positive Value rather than creating an occupied empty value', () => {
    const projection = track(new Projection({ mode: 'value', authorID: 1 }))
    expect(isInsertion([root()], projection)).toBe(false)
    expect(projection.length).toBe(0)
  })

  it.each(['map', 'value'] as const)(
    'rejects malformed or oversized packed value pools in %s mode',
    (mode) => {
      const source = track(new Projection({ mode, authorID: 1 })),
        receiver = track(
          new Projection({
            mode,
            authorID: 2,
            trustedSequence: source.sequence(),
          })
        )
      let packet: unknown[] = []
      source.addEventListener('gossip', ({ detail }) => {
        packet = detail.slice()
      })
      source.group((edit) => {
        edit.insert({ value: 1, at: mode === 'map' ? 'a' : undefined })
        edit.replace({ value: 2, start: mode === 'map' ? 'b' : undefined })
      })
      const entry = packet[1] as unknown[]
      expect(
        isInsertion([entry[0], { bad: true }, ...entry.slice(2)], receiver)
      ).toBe(false)
      expect(
        isInsertion(
          [entry[0], [...(entry[1] as unknown[]), 3], ...entry.slice(2)],
          receiver
        )
      ).toBe(false)
      expect(receiver.length).toBe(0)
    }
  )

  it('stops Dict validation if the key predicate replaces the preparation', () => {
    const projection = track(
      new Projection<'map', number>({
        mode: 'map',
        authorID: 1,
        attachments: {
          validator: (key): key is string => {
            isAcknowledgement(Uint8Array.of(1))
            return typeof key === 'string'
          },
        },
      })
    )
    expect(isInsertion([root(), 1, 'key'], projection)).toBe(false)
    expect(projection.length).toBe(0)
  })

  it('rejects a pooled attachment predicate failure atomically', () => {
    const source = track(
        new Projection<'text', never, string>({ mode: 'text', authorID: 1 })
      ),
      receiver = track(
        new Projection<'text', never, string>({
          mode: 'text',
          authorID: 2,
          trustedSequence: source.sequence(),
          attachments: { validator: (_value): _value is string => false },
        })
      )
    let packet: unknown
    source.addEventListener('gossip', ({ detail }) => {
      packet = detail
    })
    source.group((edit) => {
      edit.insert({ value: 'a', at: 0, attachment: 'first' })
      edit.insert({ value: 'b', at: 1, attachment: 'second' })
    })
    receiver.apply(packet)
    expect(receiver.footage()).toBe('')
    expect(receiver.attachments()).toEqual([])
  })
})

describe('Missing Footage and validation reentrancy', () => {
  it('accepts only canonical 24-byte identifiers', () => {
    const projection = track(new Projection({ mode: 'list', authorID: 1 }))
    expect(isIdentifier(projection.id)).toBe(true)
    for (const invalid of [
      undefined,
      null,
      1,
      {},
      '',
      '!',
      'A'.repeat(22),
      'A'.repeat(31),
      'A'.repeat(33),
    ])
      expect(isIdentifier(invalid)).toBe(false)
  })

  it.each(['list', 'text'] as const)(
    'extends absent and short %s Footage without inventing application values',
    (mode) => {
      const projection = track(new Projection({ mode, authorID: 1 }))
      projection.addEventListener('change', () => {})
      projection.apply([projection.id, [insertion([0, 0, 0, 100, 0, 2])]])
      projection.apply([projection.id, [insertion([100, 0, 2, 100, 2, 2])]])
      expect(projection.footage()).toEqual(
        mode === 'text' ? '\0'.repeat(4) : Array(4).fill(undefined)
      )
      projection.apply([
        projection.id,
        [insertion([100, 0, 4, 100, 4, 2]), mode === 'text' ? 'x' : ['x']],
      ])
      expect(projection.footage()).toEqual(
        mode === 'text'
          ? '\0'.repeat(4) + 'x\0'
          : [undefined, undefined, undefined, undefined, 'x', undefined]
      )
      projection.remove({ start: 0, end: 1 })
      expect(projection.footage()).toEqual(
        mode === 'text'
          ? '\0'.repeat(3) + 'x\0'
          : [undefined, undefined, undefined, 'x', undefined]
      )
    }
  )

  it('pads a short retained Text prefix and suffix when replaying an extension', () => {
    const projection = track(new Projection({ mode: 'text', authorID: 1 }))
    projection.apply([projection.id, [insertion([0, 0, 0, 100, 0, 4]), 'abc']])
    projection.apply([projection.id, [insertion([100, 0, 4, 100, 4, 2]), 'x']])
    expect(projection.footage()).toBe('abc\0x\0')
  })

  it.each(['list', 'text'] as const)(
    'accepts omitted Footage in a packed %s group',
    (mode) => {
      const source = track(new Projection({ mode, authorID: 1 })),
        receiver = track(
          new Projection({
            mode,
            authorID: 2,
            trustedSequence: source.sequence(),
          })
        )
      let packet: readonly unknown[] = []
      source.addEventListener('gossip', ({ detail }) => {
        packet = detail
      })
      source.group((edit) => {
        edit.insert({ value: mode === 'text' ? 'a' : ['a'], at: 0 })
        edit.insert({ value: mode === 'text' ? 'b' : ['b'], at: 0 })
      })
      const entry = packet[1] as unknown[]
      receiver.apply([receiver.id, [entry[0]]])
      expect(receiver.length).toBe(2)
      expect(receiver.footage()).toEqual(
        mode === 'text' ? '\0\0' : [undefined, undefined]
      )
    }
  )

  it('rejects a malformed Dict key pool and applies key predicates to standalone values', () => {
    const projection = track(
      new Projection<'map', number>({
        mode: 'map',
        authorID: 1,
        isValidFootage: (key, value): value is number =>
          key === 'allowed' && typeof value === 'number',
        attachments: { validator: (key): key is string => key === 'allowed' },
      })
    )
    expect(isInsertion([root(), 42, 'allowed'], projection)).toBe(true)
    expect(isInsertion([root(), 42, 'blocked'], projection)).toBe(false)
    const source = track(
      new Projection({
        mode: 'map',
        authorID: 2,
        trustedSequence: projection.sequence(),
      })
    )
    let packet: readonly unknown[] = []
    source.addEventListener('gossip', ({ detail }) => {
      packet = detail
    })
    source.group((edit) => {
      edit.insert({ value: 1, at: 'a' })
      edit.insert({ value: 2, at: 'b' })
    })
    const entry = packet[1] as unknown[]
    expect(
      isInsertion([entry[0], entry[1], 'not a key pool'], projection)
    ).toBe(false)
    expect(isInsertion([entry[0], undefined, entry[2]], source)).toBe(true)
  })

  it.each(['tuple', 'value'] as const)(
    'rejects %s input when its Footage predicate replaces preparation',
    (mode) => {
      const scalar = (_value: unknown): _value is number => {
          isAcknowledgement(Uint8Array.of(1))
          return true
        },
        indexed = (_at: number, value: unknown): value is number =>
          scalar(value),
        projection = track(
          new Projection<typeof mode, number>({
            mode,
            authorID: 1,
            isValidFootage: (mode === 'tuple' ? indexed : scalar) as never,
          })
        )
      expect(
        isInsertion([root(), mode === 'tuple' ? [1] : 1], projection)
      ).toBe(false)
      expect(projection.length).toBe(0)
    }
  )

  it.each([false, true])(
    'rejects replaced attachment preparation, grouped=%s',
    (grouped) => {
      const source = track(
          new Projection<'text', never, string>({ mode: 'text', authorID: 1 })
        ),
        receiver = track(
          new Projection<'text', never, string>({
            mode: 'text',
            authorID: 2,
            trustedSequence: source.sequence(),
            attachments: {
              validator: (_value): _value is string => {
                isAcknowledgement(Uint8Array.of(1))
                return true
              },
            },
          })
        )
      let packet: readonly unknown[] = []
      source.addEventListener('gossip', ({ detail }) => {
        packet = detail
      })
      if (grouped)
        source.group((edit) => {
          edit.insert({ value: 'a', at: 0, attachment: 'a' })
          edit.insert({ value: 'b', at: 1, attachment: 'b' })
        })
      else source.insert({ value: 'a', at: 0, attachment: 'a' })
      expect(isInsertion(packet[1], receiver)).toBe(false)
      expect(receiver.footage()).toBe('')
    }
  )
})

describe('Omitted incoming Footage ownership', () => {
  it('partially removes an absent List binding without materializing it', () => {
    const projection = track(new Projection({ mode: 'list', authorID: 1 }))
    projection.apply([projection.id, [insertion([0, 0, 0, 100, 0, 4])]])
    projection.remove({ start: 1, end: 2 })
    expect(projection.footage()).toEqual([undefined, undefined, undefined])
  })

  it('pads an omitted Text suffix behind present Footage', () => {
    const projection = track(new Projection({ mode: 'text', authorID: 1 }))
    projection.apply([projection.id, [insertion([0, 0, 0, 100, 0, 2]), 'ab']])
    projection.apply([projection.id, [insertion([100, 0, 2, 100, 2, 2])]])
    expect(projection.footage()).toBe('ab\0\0')
  })

  it('retains pooled attachments when packed Text Footage is omitted', () => {
    const source = track(
        new Projection<'text', never, string>({ mode: 'text', authorID: 1 })
      ),
      target = track(
        new Projection<'text', never, string>({
          mode: 'text',
          authorID: 2,
          trustedSequence: source.sequence(),
        })
      )
    let packet: readonly unknown[] = []
    source.addEventListener('gossip', ({ detail }) => {
      packet = detail
    })
    source.group((edit) => {
      edit.insert({ value: 'a', at: 0, attachment: 'a' })
      edit.insert({ value: 'b', at: 1, attachment: 'b' })
    })
    const entry = packet[1] as unknown[]
    target.apply([target.id, [entry[0], undefined, entry[2]]])
    expect(target.footage({ withAttachments: true })).toEqual([
      ['\0', 'a'],
      ['\0', 'b'],
    ])
  })
})

describe('Text application validation', () => {
  it('passes each complete local string once and rejects before mutation', () => {
    const validate = vi.fn((text: string) => /^[a-z😀]*$/u.test(text))
    const projection = track(
      new Projection({ mode: 'text', authorID: 1, isValidFootage: validate })
    )
    projection.insert({ value: 'abc😀', at: 0 })
    expect(validate).toHaveBeenCalledExactlyOnceWith('abc😀', projection)
    validate.mockClear()
    projection.replace({ value: 'def' })
    expect(validate).toHaveBeenCalledExactlyOnceWith('def', projection)
    validate.mockClear()
    expect(() =>
      projection.insert({ value: ['a'] as never, at: 0 })
    ).toThrowError(expect.objectContaining({ code: 'CALLER_ERROR' }))
    expect(validate).not.toHaveBeenCalled()
    expect(() => projection.replace({ value: 'ABC' })).toThrowError(
      expect.objectContaining({ code: 'FOOTAGE_VALIDATION_FAILED' })
    )
    expect(validate).toHaveBeenCalledExactlyOnceWith('ABC', projection)
    expect(projection.footage()).toBe('def')
  })

  it.each(['apply', 'merge'] as const)(
    'validates a complete remote string once through %s',
    (method) => {
      const source = track(new Projection({ mode: 'text', authorID: 1 }))
      const validate = vi.fn((text: string) => /^[a-z😀]*$/u.test(text))
      const target = track(
        new Projection({
          mode: 'text',
          authorID: 2,
          trustedSequence: source.sequence(),
          isValidFootage: validate,
        })
      )
      const packets: unknown[] = []
      source.addEventListener('gossip', ({ detail }) => packets.push(detail))
      source.insert({ value: 'abc😀', at: 0 })
      const data = method === 'apply' ? packets.at(-1) : source.sequence()
      target[method](data)
      expect(validate).toHaveBeenCalledExactlyOnceWith('abc😀', target)
      expect(target.footage()).toBe('abc😀')
      validate.mockClear()
      source.insert({ value: 'ABC', at: source.length })
      const rejected = method === 'apply' ? packets.at(-1) : source.sequence()
      const violations: unknown[] = []
      target.addEventListener('violation', ({ detail }) =>
        violations.push(detail)
      )
      expect(target[method](rejected)).toBeUndefined()
      expect(validate).toHaveBeenCalledExactlyOnceWith(
        method === 'apply' ? 'ABC' : 'abc😀ABC',
        target
      )
      expect(violations).toEqual([rejected])
      expect(violations[0]).toBe(rejected)
      expect(target.footage()).toBe('abc😀')
    }
  )

  it('rejects a packed batch as a whole when its Text Footage fails validation', () => {
    const source = track(new Projection({ mode: 'text', authorID: 1 }))
    const validate = vi.fn((text: string) => /^[a-z]*$/.test(text))
    const target = track(
      new Projection({
        mode: 'text',
        authorID: 2,
        trustedSequence: source.sequence(),
        isValidFootage: validate,
      })
    )
    let packet: unknown
    source.addEventListener('gossip', ({ detail }) => {
      packet = detail
    })
    source.group((editor) => {
      editor.insert({ value: 'abc', at: 0 })
      editor.insert({ value: 'XYZ', at: 3 })
    })
    const violations: unknown[] = []
    target.addEventListener('violation', ({ detail }) =>
      violations.push(detail)
    )
    target.apply(packet)
    expect(validate).toHaveBeenCalledExactlyOnceWith('abcXYZ', target)
    expect(target.footage()).toBe('')
    expect(violations[0]).toBe(packet)
  })

  it('skips missing remote Text Footage', () => {
    const validate = vi.fn(() => false)
    const projection = track(
      new Projection({ mode: 'text', authorID: 1, isValidFootage: validate })
    )
    expect(isInsertion([root(1, 2)], projection)).toBe(true)
    expect(validate).not.toHaveBeenCalled()
  })

  it('accepts and rejects generated strings according to the application alphabet', async () => {
    await fc.assert(
      fc.property(
        fc.oneof(
          fc
            .array(fc.constantFrom('a', 'b', 'c', '😀'), {
              minLength: 1,
              maxLength: 12,
            })
            .map((parts) => parts.join('')),
          fc.string({ minLength: 1, maxLength: 24 })
        ),
        (text) => {
          const valid = /^[abc😀]*$/u.test(text)
          const projection = new Projection({
            mode: 'text',
            authorID: 1,
            isValidFootage: (value) => /^[abc😀]*$/u.test(value),
          })
          try {
            if (valid) {
              projection.insert({ value: text, at: 0 })
              expect(projection.footage()).toBe(text)
            } else {
              expect(() =>
                projection.insert({ value: text, at: 0 })
              ).toThrowError(
                expect.objectContaining({ code: 'FOOTAGE_VALIDATION_FAILED' })
              )
              expect(projection.footage()).toBe('')
            }
          } finally {
            projection.destroy()
          }
        }
      ),
      random
    )
  })
})

describe('Canonical identifiers', () => {
  it('accepts fresh 24-byte encodings and rejects strings outside the canonical grammar', () => {
    fc.assert(
      fc.property(
        fc.uint8Array({ minLength: 24, maxLength: 24 }),
        fc.integer({ min: 0, max: 31 }),
        fc.string({ maxLength: 34 }),
        fc.anything(),
        (bytes, at, replacement, arbitrary) => {
          const valid = Bytes.base64url.encode(bytes)
          expect(isIdentifier(valid)).toBe(true)
          const mutated = valid.slice(0, at) + replacement + valid.slice(at + 1)
          for (const candidate of [
            mutated,
            arbitrary,
            valid + '=',
            valid + '\n',
          ]) {
            const canonical =
              typeof candidate === 'string' &&
              /^[A-Za-z0-9_-]{32}$/.test(candidate)
            expect(isIdentifier(candidate)).toBe(canonical)
          }
        }
      ),
      { numRuns: 2000 }
    )
  })
})

const live: { destroy(): void }[] = []
function track<P extends { destroy(): void }>(projection: P): P {
  live.push(projection)
  return projection
}
function unreadableCues(
  input: Uint8Array,
  kind: 'detached' | 'proxy' | 'hostile proxy'
): Uint8Array {
  const cues = Uint8Array.from(input)
  if (kind === 'detached') {
    structuredClone(cues.buffer, { transfer: [cues.buffer] })
    return cues
  }
  return new Proxy(
    cues,
    kind === 'proxy'
      ? {}
      : {
          get() {
            throw new Error('unreadable Cues')
          },
          getPrototypeOf() {
            throw new Error('unreadable prototype')
          },
        }
  )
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
