/** Attachments belong to authored Footage and follow its existing replication coordinates. */
import { afterEach, describe, expect, it, vi } from 'vitest'
import { encode, decode } from '@msgpack/msgpack'
import {
  Projection,
  SequencerError,
  type Batch,
} from '../../../src/typescript/class.ts'
import { runtime } from '../../../src/typescript/runtime/client.ts'
import module from '../../../src/typescript/wasm/index.ts'

const instances: Projection<any, any>[] = []
function projection<A = string>(
  actor = 1,
  inherited = false,
  snapshot?: unknown,
  tuple = false
) {
  const p = new Projection<string, A>(
    actor,
    snapshot,
    tuple ? { enabled: true, maxLength: 8 } : undefined,
    true,
    { enabled: true, inherited }
  )
  instances.push(p)
  return p
}
afterEach(() => {
  for (const p of instances.splice(0)) p.destroy()
})

describe('Footage attachments', () => {
  for (const binary of [false, true])
    describe(binary ? 'binary words' : 'numeric words', () => {
      it('returns exactly the removal, insertion and attached insertion Splice shapes', () => {
        const a = projection(),
          b = projection(2)
        expect(b.apply(a.insert('ab', 0, binary), true, binary)![0]).toEqual([
          [0, 0, 'ab'],
        ])
        const gossip = a.insert('cd', 2, binary, 'A')
        expect(gossip[0]![2]).toBe('A')
        expect(b.apply(gossip, true, binary)![0]).toEqual([[2, 2, 'cd', 'A']])
        expect(b.apply(a.remove(0, 0, binary), true, binary)![0]).toEqual([
          [0, 1],
        ])
        expect(b.attachments()).toEqual([[1, 3, 'A']])
      })

      it('preserves inherited and explicit assignments without modifying older Footage', () => {
        const a = projection(1, true),
          b = projection(2)
        b.apply(a.insert('ab', 0, binary, 'A'))
        b.apply(a.insert('c', 2, binary))
        b.apply(a.insert('d', 3, binary, 'B'))
        b.apply(a.replace('e', 3, 3, binary))
        expect(a.values(undefined, undefined, true)).toBe('abce')
        expect(a.attachments()).toEqual([[0, 4, 'A']])
        expect(b.attachments()).toEqual(a.attachments())
        b.apply(a.insert('x', 0, binary))
        expect(a.value(0, true)).toEqual(['x', 'A'])
        expect(b.value(1, true)).toEqual(['a', 'A'])
        expect(b.attachments()).toEqual([[0, 5, 'A']])
      })

      it.each([false, true])(
        'preserves attachments through shared hydration and partial deletion (text: %s)',
        (stringEncode) => {
          const a = projection()
          for (let i = 0; i < 100; ++i) a.insert('ab', 0, binary, 'A')
          const b = projection(2, false, a.sequence(stringEncode, binary))
          expect(b.values(0, 199, true, true)).toEqual([
            ['ab'.repeat(100), 'A'],
          ])
          b.remove(25, 174, binary)
          b.insert('x', 25, binary, 'B')
          const c = projection(3, false, b.sequence(stringEncode, binary))
          expect(c.values()).toEqual(b.values())
          expect(c.attachments()).toEqual([
            [0, 25, 'A'],
            [25, 26, 'B'],
            [26, 51, 'A'],
          ])
          c.remove(0, 50, binary)
          expect(c.attachments()).toEqual([])
          expect(c.sequence()[2]).toBeUndefined()
        }
      )

      it.each([false, true])(
        'releases a shared root once before replaying its delayed extension (text: %s)',
        (stringEncode) => {
          const a = projection()
          for (let i = 0; i < 100; ++i) a.insert('ab', 0, binary, 'A')
          const b = projection(2, false, a.sequence(stringEncode, binary))
          const extension = a.insert('z', 2, binary, 'A')
          b.remove(0, 1, binary)
          b.apply(extension)
          expect(b.values(0, 2, true, true)).toEqual([['zab', 'A']])
          b.remove(1, 196, binary)
          expect(b.values(undefined, undefined, true, true)).toEqual([
            ['zab', 'A'],
          ])
          b.remove(1, 2, binary)
          expect(b.values(undefined, undefined, true, true)).toEqual([
            ['z', 'A'],
          ])
          b.remove(0, 0, binary)
          expect(b.sequence()[2]).toBeUndefined()
        }
      )

      it('keeps differing insertion attachments separate while equal suffixes extend', () => {
        const a = projection()
        const first = a.insert('a', 0, binary, 'A')
        a.insert('b', 1, binary, 'A')
        a.insert('c', 2, binary, 'B')
        expect(a.attachments()).toEqual([
          [0, 2, 'A'],
          [2, 3, 'B'],
        ])
        expect(a.sequence(true, binary)[2]).toEqual(['A', 'B'])
        expect(first[0]![2]).toBe('A')
      })

      it('does not inherit unless configured and leaves absent fields out', () => {
        const a = projection()
        a.insert('a', 0, binary, 'A')
        const plain = a.insert('b', 1, binary)
        expect(plain[0]).toHaveLength(2)
        expect(a.attachments()).toEqual([[0, 1, 'A']])
        expect(a.attachments(1, 1)).toEqual([])
      })

      it('replays an extension through remotely fragmented Footage', () => {
        const a = projection(),
          b = projection(2)
        b.apply(a.insert('ab', 0, binary, 'A'))
        b.insert('X', 1, binary, 'B')
        b.apply(a.insert('c', 2, binary, 'A'))
        expect(b.values(undefined, undefined, true)).toBe('aXbc')
        expect(b.attachments()).toEqual([
          [0, 1, 'A'],
          [1, 2, 'B'],
          [2, 4, 'A'],
        ])
      })

      it('retains annotations with the existing pending insertion queue', () => {
        const a = projection(),
          b = projection(2)
        const first = a.insert('ab', 0, binary, 'A')
        const second = a.insert('c', 2, binary, 'A')
        b.apply(second)
        b.apply(second)
        expect(b.attachments()).toEqual([])
        expect(b.sequence()).toHaveLength(2)
        b.apply(first)
        b.apply(first)
        expect(b.values(undefined, undefined, true)).toBe('abc')
        expect(b.attachments()).toEqual([[0, 3, 'A']])
      })

      it('converges under concurrent insertions and reversed duplicate delivery', () => {
        const a = projection(),
          b = projection(2),
          c = projection(3)
        const seed = a.insert('ab', 0, binary, 'seed')
        b.apply(seed)
        c.apply(seed)
        const one = a.insert('X', 1, binary, 'A'),
          two = b.insert('Y', 1, binary, 'B')
        a.apply(two)
        b.apply(one)
        c.apply(two)
        c.apply(one)
        c.apply(two)
        expect(a.values()).toEqual(b.values())
        expect(c.values()).toEqual(a.values())
        expect(a.attachments()).toEqual(b.attachments())
        expect(c.attachments()).toEqual(a.attachments())
      })

      it('preserves partial deletions and compacted snapshot bindings', () => {
        const a = projection(),
          b = projection(2)
        a.apply([[1], [2]])
        b.apply([[1], [2]])
        b.apply(a.insert('abcdef', 0, binary, 'A'))
        b.apply(a.insert('XY', 3, binary, 'B'))
        const ack = b.apply(a.remove(1, 4, binary))![1]
        if (ack) a.apply(ack)
        expect(a.values(undefined, undefined, true)).toBe('adef')
        expect(a.attachments()).toEqual([[0, 4, 'A']])
        const snapshot = a.sequence(true, binary)
        expect(snapshot[2]).toEqual(['A'])
        const transported = binary
          ? decode(encode(snapshot))
          : JSON.parse(JSON.stringify(snapshot))
        const restored = projection(3, false, transported)
        expect(restored.values()).toEqual(a.values())
        expect(restored.attachments()).toEqual(a.attachments())
      })

      it('merges flat snapshots and keeps payload arrays opaque', () => {
        const a = projection<unknown>(),
          b = projection<unknown>(2)
        const first = { bold: true },
          second = ['arbitrary', 1]
        a.insert('ab', 0, binary, first)
        a.insert('cd', 2, binary, second)
        const snapshot = a.sequence(true, binary)
        expect(snapshot[2]).toEqual([first, second])
        const result = b.merge(snapshot, true, binary)!
        expect(result).toHaveLength(1)
        expect(result[0].map((change) => change[3])).toEqual([first, second])
        expect(b.attachments()).toEqual([
          [0, 2, first],
          [2, 4, second],
        ])
      })

      it('supports null attachments and missing Footage values', () => {
        const a = projection<null>(),
          b = projection<null>(2)
        const g = a.insert(
          ['a', undefined as unknown as string],
          0,
          binary,
          null
        )
        expect(b.apply(g)![0][0]![3]).toBeNull()
        expect(b.attachments()).toEqual([[0, 2, null]])
        const restored = projection<null>(3, false, a.sequence(false, binary))
        expect(restored.values()).toEqual(['a', undefined])
        expect(restored.attachments()).toEqual([[0, 2, null]])
      })

      it('restores inheritance from words even without an attachment array', () => {
        const a = projection(1, true)
        const snapshot = a.sequence(true, binary)
        expect(snapshot).toHaveLength(2)
        const b = new Projection<string, string>(2, snapshot, undefined, true)
        instances.push(b)
        b.insert('a', 0, binary, 'A')
        b.insert('b', 1, binary)
        expect(b.attachments()).toEqual([[0, 2, 'A']])
        const c = projection(3, false, snapshot)
        c.insert('a', 0, binary, 'A')
        c.insert('b', 1, binary)
        expect(c.attachments()).toEqual([[0, 1, 'A']])
      })

      it('keeps tuple attachments with active candidates', () => {
        const a = projection(1, true, undefined, true),
          b = projection(2, false, undefined, true)
        b.apply(a.insert('ab', 0, binary, 'A'))
        b.apply(a.replace('c', 1, 1, binary, 'B'))
        expect(a.attachments()).toEqual([
          [0, 1, 'A'],
          [1, 2, 'B'],
        ])
        const c = projection(3, false, a.sequence(true, binary), true)
        expect(c.attachments()).toEqual(a.attachments())
        expect(b.attachments()).toEqual(a.attachments())
      })
    })

  it('binds packed batch payloads without nested metadata arrays', () => {
    const a = projection(1, true),
      b = projection(2)
    const gossip = a.batch((edit) => {
      edit.insert('ab', 0, 'A')
      edit.insert('c', 2, 'B')
      edit.insert('d', 3)
    })
    expect(gossip).toHaveLength(1)
    expect(gossip[0]![2]).toEqual(['A', 'B'])
    expect(b.apply(decode(encode(gossip)), true)![0]).toEqual([
      [0, 0, 'ab', 'A'],
      [2, 2, 'cd', 'B'],
    ])
    expect(b.attachments()).toEqual(a.attachments())
  })

  it('retains outbound attachment values when binding positions are reused', () => {
    const a = projection(),
      b = projection(2)
    const gossip = a.batch((edit) => {
      edit.insert('a', 0, 'A')
      edit.remove(0, 0)
      edit.insert('b', 0, 'B')
    })
    expect(b.apply(gossip, true)![0]).toEqual([
      [0, 0, 'a', 'A'],
      [0, 1],
      [0, 0, 'b', 'B'],
    ])
    expect(a.attachments()).toEqual([[0, 1, 'B']])
    expect(b.attachments()).toEqual(a.attachments())
  })

  it('releases the attachment after the last surviving Frame is removed', () => {
    const a = projection<object>()
    const before = runtime.memory().javascriptBytes
    a.insert('abc', 0, true, { owner: a })
    expect(runtime.memory().javascriptBytes).toBeGreaterThan(before)
    a.remove(1, 1)
    a.remove(0, 0)
    a.remove(0, 0)
    expect(a.attachments()).toEqual([])
    expect(a.sequence(true, true)).toHaveLength(2)
    expect(runtime.memory().javascriptBytes).toBe(before)
  })

  it('keeps closed editors inert and releases their attachment scope', () => {
    const a = projection()
    let escaped: Batch<string, string> | undefined
    const failure = new Error('callback')
    expect(() =>
      a.batch((edit) => {
        escaped = edit
        edit.insert('a', 0, 'A')
        throw failure
      })
    ).toThrowError(
      expect.objectContaining({ code: 'UNKNOWN_ERROR', cause: failure })
    )
    expect(a.attachments()).toEqual([[0, 1, 'A']])
    expect(() => escaped!.insert('b', 1, 'B')).toThrowError(SequencerError)
    expect(a.attachments()).toEqual([[0, 1, 'A']])
  })

  it('preserves a nested snapshot during string conversion', () => {
    const plain = new Projection<unknown>(2)
    const a = new Projection<unknown, string>(1, undefined, undefined, true, {
      enabled: true,
    })
    instances.push(plain, a)
    a.insert(
      [
        {
          toString() {
            plain.sequence()
            return 'x'
          },
        },
      ],
      0,
      true,
      'A'
    )
    const restored = new Projection<unknown, string>(
      3,
      a.sequence(true, true),
      undefined,
      true
    )
    instances.push(restored)
    expect(restored.attachments()).toEqual([[0, 1, 'A']])
    expect(restored.values(undefined, undefined, true)).toBe('x')
  })

  it('rejects malformed snapshot attachment positions', () => {
    const a = projection(),
      b = projection(2)
    a.insert('x', 0, false, 'A')
    const snapshot = a.sequence()
    const invalid: unknown[] = [[...snapshot[0]], snapshot[1], snapshot[2]]
    ;(invalid[0] as number[])[3] = 2
    expect(b.merge(invalid)).toBeUndefined()
    expect(b.length()).toBe(0)
  })

  it('leaves ordinary wire shapes unchanged and rejects reads after destruction', () => {
    const plain = new Projection<string>(1)
    instances.push(plain)
    expect(plain.insert('x', 0)[0]).toHaveLength(2)
    expect(plain.sequence()).toHaveLength(2)
    expect(plain.attachments()).toEqual([])
    plain.destroy()
    expect(() => plain.attachments()).toThrowError(SequencerError)
  })

  it('does not inherit across an unwritten dynamic tuple gap', () => {
    const p = new Projection<string, string>(
      1,
      undefined,
      { enabled: true },
      true,
      { enabled: true, inherited: true }
    )
    instances.push(p)
    p.insert('a', 0, true, 'A')
    p.insert('b', 3, true)
    expect(p.attachments()).toEqual([[0, 1, 'A']])
  })

  it('supports omitted replacement bounds with and without a packed batch', () => {
    const a = projection(),
      b = projection(2)
    b.apply(a.insert('ab', 0, true, 'A'))
    b.apply(a.replace('c'))
    expect(a.attachments()).toEqual([])
    const g = a.batch((edit) => {
      edit.replace('d')
      edit.insert('e', 1, 'B')
    })
    b.apply(g)
    expect(g.length).toBeGreaterThan(0)
    expect(a.values(undefined, undefined, true)).toBe('de')
    expect(b.values()).toEqual(a.values())
    expect(a.attachments()).toEqual([[1, 2, 'B']])
  })

  it('packs array Footage and preserves its attachment positions', () => {
    const a = projection(),
      b = projection(2)
    const g = a.batch((edit) => {
      edit.insert(['a'], 0, 'A')
      edit.insert(['b'], 1, 'B')
    })
    expect(g[0]![2]).toEqual(['A', 'B'])
    expect(b.apply(g)![0]).toEqual([
      [0, 0, ['a'], 'A'],
      [1, 1, ['b'], 'B'],
    ])
  })

  it('retains a delayed suffix after its original Footage binding was released', () => {
    const a = projection(),
      b = projection(2)
    const original = a.insert('ab', 0, true, 'A')
    b.apply(original)
    const suffix = a.insert('c', 2, true, 'A')
    b.remove(0, 1)
    b.apply(original)
    expect(b.attachments()).toEqual([])
    b.apply(suffix)
    expect(b.values(undefined, undefined, true)).toBe('c')
    expect(b.attachments()).toEqual([[0, 1, 'A']])
  })

  it('stores shared payloads once and omits positions without an attachment', () => {
    const a = projection()
    a.insert('a', 0, true, 'A')
    a.insert('b', 0, true, 'A')
    a.insert('c', 2, true)
    const snapshot = a.sequence(true, true)
    expect(snapshot[2]).toEqual(['A'])
    const b = projection(2, false, snapshot)
    expect(b.attachments()).toEqual([[0, 2, 'A']])
    expect(
      () => new Projection(3, snapshot, undefined, true, { enabled: false })
    ).toThrowError(expect.objectContaining({ code: 'INVALID_ATTACHMENTS' }))
  })

  it('reports a failed native attachment read through the public error API', () => {
    const a = projection()
    const fault = vi.spyOn(module, '_runtime_values').mockReturnValueOnce(0)
    try {
      expect(() => a.attachments()).toThrowError(
        expect.objectContaining({ code: 'NATIVE_OPERATION_FAILED' })
      )
    } finally {
      fault.mockRestore()
    }
  })

  it('retains attachments when transported Footage is omitted', () => {
    const a = projection(),
      b = projection(2),
      c = projection(3)
    const single = a.insert('a', 0, false, 'A')[0]!
    b.apply(JSON.parse(JSON.stringify([[single[0], undefined, 'A']])))
    expect(b.values()).toEqual([undefined])
    expect(b.attachments()).toEqual([[0, 1, 'A']])
    const batch = a.batch((edit) => {
      edit.insert('b', 1, 'B')
      edit.insert('c', 2, 'C')
    })[0]!
    c.apply([single])
    c.apply(decode(encode([[batch[0], undefined, batch[2]]])))
    expect(c.values()).toEqual(['a', undefined, undefined])
    expect(c.attachments()).toEqual([
      [0, 1, 'A'],
      [1, 2, 'B'],
      [2, 3, 'C'],
    ])
  })

  it('returns read tuples only when explicitly requested, using one native read', () => {
    const p = projection()
    p.insert('ab', 0, true, 'A')
    p.insert('c', 2, true)
    expect(p.value(0)).toBe('a')
    expect(p.value(0, true)).toEqual(['a', 'A'])
    expect(p.value(2, true)).toEqual(['c'])
    expect(p.value(9, true)).toEqual([undefined])
    expect(p.values()).toEqual(['a', 'b', 'c'])
    const read = vi.spyOn(module, '_runtime_values')
    try {
      expect(p.values(undefined, undefined, false, true)).toEqual([
        [['a', 'b'], 'A'],
        [['c']],
      ])
      expect(read).toHaveBeenCalledTimes(1)
      read.mockClear()
      expect(p.values(1, 2, true, true)).toEqual([['b', 'A'], ['c']])
      expect(read).toHaveBeenCalledTimes(1)
      read.mockClear()
      p.insert('X', 1, true, 'A')
      expect(p.values(undefined, undefined, true, true)).toEqual([
        ['aXb', 'A'],
        ['c'],
      ])
      expect(read).toHaveBeenCalledTimes(1)
    } finally {
      read.mockRestore()
    }
  })

  it('omits absent attachment fields and returns no segments for an empty range', () => {
    const p = projection()
    expect(p.values(undefined, undefined, false, true)).toEqual([])
    expect(p.values(undefined, undefined, true, true)).toEqual([])
    p.insert('a', 0)
    expect(p.values(undefined, undefined, false, true)).toEqual([[['a']]])
    expect(p.values(undefined, undefined, true, true)).toEqual([['a']])
    p.insert('b', 1, true, 'B')
    expect(p.values(0, 0, true, true)).toEqual([['a']])
    p.remove(1, 1)
    expect(p.sequence()[2]).toBeUndefined()
  })

  it('reads array Footage and string encoding errors through the same tuple path', () => {
    const p = new Projection<unknown, string>(1, undefined, undefined, false, {
      enabled: true,
    })
    instances.push(p)
    p.insert(['a', undefined], 0, true, 'A')
    expect(p.values(undefined, undefined, false, true)).toEqual([
      [['a', undefined], 'A'],
    ])
    expect(p.values(undefined, undefined, true, true)).toEqual([['a\0', 'A']])
    p.insert([Symbol('text')], 2, true, 'B')
    expect(() => p.values(undefined, undefined, true, true)).toThrowError(
      expect.objectContaining({ code: 'STRING_ENCODING_FAILED' })
    )
  })

  it('pads missing text and detaches a short requested text range', () => {
    const a = projection(),
      b = projection(2)
    const insertion = a.insert('abcdefghij', 0, true, 'A')[0]!
    expect(a.values(3, 4, true, true)).toEqual([['de', 'A']])
    expect(a.values(3, 4, false, true)).toEqual([[['d', 'e'], 'A']])
    a.insert('X', 5, true, 'B')
    expect(a.values(3, 6, true, true)).toEqual([
      ['de', 'A'],
      ['X', 'B'],
      ['f', 'A'],
    ])
    b.apply([[insertion[0], 'x', 'A']])
    expect(b.values(0, 2, true, true)).toEqual([['x\0\0', 'A']])
    expect(b.values(0, 2, false, true)).toEqual([
      [['x', undefined, undefined], 'A'],
    ])
  })

  it('retains the original cause when an attached array read fails', () => {
    const p = projection(),
      failure = new Error('array read')
    const input: string[] = []
    Object.defineProperty(input, 0, {
      get() {
        throw failure
      },
      enumerable: true,
    })
    p.insert(input, 0, true, 'A')
    expect(() => p.values(undefined, undefined, false, true)).toThrowError(
      expect.objectContaining({ code: 'UNKNOWN_ERROR', cause: failure })
    )
  })

  it('preserves attached Footage and Gossip after a snapshot accessor fails', () => {
    const p = projection(),
      failure = new Error('snapshot metadata'),
      gossip = p.insert('a', 0, true, 'A')
    const input: unknown[] = [[], [], ['B']]
    Object.defineProperty(input, 0, {
      get() {
        throw failure
      },
    })
    expect(() => p.merge(input, true, true)).toThrowError(
      expect.objectContaining({ code: 'UNKNOWN_ERROR', cause: failure })
    )
    expect(p.values(undefined, undefined, true, true)).toEqual([['a', 'A']])
    p.destroy()
    const restored = projection(2)
    restored.apply(gossip, true, true)
    expect(restored.values(undefined, undefined, true, true)).toEqual([
      ['a', 'A'],
    ])
  })

  it('preserves signed-zero payloads and shares repeated batch payloads', () => {
    const a = projection<number>(),
      b = projection<number>(2)
    const g = a.batch((edit) => {
      edit.insert('a', 0, 0)
      edit.insert('b', 1, -0)
      edit.insert('c', 2, 0)
    })
    expect(g[0]![2]).toHaveLength(2)
    b.apply(g)
    const snapshot = b.sequence()
    expect(snapshot[2]).toHaveLength(2)
    const c = projection<number>(3, false, snapshot)
    expect(Object.is(c.value(0, true)[1], 0)).toBe(true)
    expect(Object.is(c.value(1, true)[1], -0)).toBe(true)
    expect(Object.is(c.value(2, true)[1], 0)).toBe(true)
    expect(c.values(undefined, undefined, true, true)).toEqual([
      ['a', 0],
      ['b', -0],
      ['c', 0],
    ])
  })
})
