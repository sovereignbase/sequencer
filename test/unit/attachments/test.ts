/** Range metadata follows original Footage through edits, delivery and acknowledged compaction. */
import { afterEach, describe, expect, it, vi } from 'vitest'
import {
  Projection,
  SequencerError,
  type Batch,
} from '../../../src/typescript/class.ts'
import { encode, decode } from '@msgpack/msgpack'
import module from '../../../src/typescript/wasm/index.ts'
import { runtime } from '../../../src/typescript/runtime/client.ts'
import { sequenceFrontiers } from '../../.shared/sequence.ts'

const instances: Projection<string, string>[] = []
function projection(
  actor = 1,
  inherited = false,
  snapshot?: unknown,
  tuple = false
) {
  const p = new Projection<string, string>(
    actor,
    snapshot,
    tuple ? { enabled: true, maxLength: 4 } : undefined,
    true,
    { enabled: true, inherited }
  )
  instances.push(p)
  return p
}
afterEach(() => {
  for (const p of instances.splice(0)) p.destroy()
})

describe('Attachments', () => {
  it('keeps snapshot assignments separate from an ordinary nested snapshot', () => {
    const plain = new Projection<unknown>(2)
    const a = new Projection<unknown, string>(1, undefined, undefined, true, {
      enabled: true,
    })
    let restored: Projection<unknown, string> | undefined
    try {
      const seed = a.insert(
        [
          {
            toString() {
              plain.sequence()
              return 'x'
            },
          },
        ],
        0
      )
      plain.apply(seed)
      a.attach(0, 0, 'A')
      restored = new Projection<unknown, string>(
        3,
        a.sequence(true, true),
        undefined,
        true
      )
      expect(restored.values(undefined, undefined, true)).toBe('x')
      expect(restored.attachments()).toEqual([[0, 1, 'A']])
    } finally {
      restored?.destroy()
      a.destroy()
      plain.destroy()
    }
  })

  it('keeps the ordinary wire shape and rejects assignments when disabled', () => {
    expect(runtime.memory().javascriptBytes).toBeGreaterThanOrEqual(0)
    const p = new Projection<string>(1)
    try {
      expect(p.insert('abc', 0)[0]).toHaveLength(2)
      expect(p.sequence()).toHaveLength(2)
      expect(p.attachments()).toEqual([])
      expect(() => p.attach(0, 1, undefined as never)).toThrowError(
        SequencerError
      )
      p.destroy()
      expect(() => p.attachments()).toThrowError(SequencerError)
      expect(() => p.attach(0, 0, undefined as never)).toThrowError(
        SequencerError
      )
    } finally {
      p.destroy()
    }
  })

  for (const binary of [false, true])
    describe(binary ? 'binary words' : 'numeric words', () => {
      it('assigns ranges without changing values and keeps inserts independent', () => {
        const a = projection(),
          b = projection(2)
        b.apply(a.insert('abcd', 0, binary, 'first'))
        expect(b.merge([[], []])).toBeDefined()
        b.apply(a.attach(1, 2, 'second', binary))
        b.apply(a.insert('X', 2, binary))
        expect(a.values(0, undefined, true)).toBe('abXcd')
        expect(a.attachments()).toEqual([
          [0, 1, 'first'],
          [1, 2, 'second'],
          [3, 4, 'second'],
          [4, 5, 'first'],
        ])
        expect(b.attachments()).toEqual(a.attachments())
        expect(a.attachments(1, 3)).toEqual([
          [1, 2, 'second'],
          [3, 4, 'second'],
        ])
      })

      it('inherits the predecessor only when enabled and permits an explicit override', () => {
        const a = projection(1, true),
          b = projection(2)
        b.apply(a.insert('ab', 0, binary, 'A'))
        b.apply(a.insert('c', 2, binary))
        b.apply(a.insert('d', 3, binary, 'B'))
        b.apply(a.replace('e', 3, 3, binary))
        expect(a.attachments()).toEqual([[0, 4, 'A']])
        expect(b.attachments()).toEqual(a.attachments())
        b.insert('f', 4, binary)
        expect(b.attachments()).toEqual([[0, 4, 'A']])
      })

      it('replays assignments before their Footage, including later extensions and duplicates', () => {
        const a = projection(),
          b = projection(2)
        const first = a.insert('ab', 0, binary, 'A')
        const second = a.insert('cd', 2, binary, 'B')
        const setting = a.attach(1, 3, 'C', binary)
        b.apply(setting)
        b.apply(setting)
        b.apply(second)
        b.apply(second)
        b.apply(first)
        b.apply(first)
        expect(b.values()).toEqual(a.values())
        expect(b.attachments()).toEqual([
          [0, 1, 'A'],
          [1, 4, 'C'],
        ])
        expect(b.attachments()).toEqual(a.attachments())
      })

      it('resolves concurrent assignments identically and lets a causal successor win', () => {
        const a = projection(),
          b = projection(2),
          c = projection(3)
        const seed = a.insert('abcd', 0, binary)
        b.apply(seed)
        c.apply(seed)
        const one = a.attach(0, 2, 'A', binary),
          two = b.attach(1, 3, 'B', binary)
        a.apply(two)
        b.apply(one)
        c.apply(two)
        c.apply(one)
        expect(a.attachments()).toEqual(b.attachments())
        expect(c.attachments()).toEqual(a.attachments())
        const newer = c.attach(0, 3, 'C', binary)
        a.apply(newer)
        b.apply(newer)
        expect(a.attachments()).toEqual([[0, 4, 'C']])
        expect(b.attachments()).toEqual(a.attachments())
      })

      it('drops deleted assignments and rebases survivors in a compacted snapshot', () => {
        const a = projection(),
          b = projection(2)
        a.apply([[1], [2]])
        b.apply([[1], [2]])
        b.apply(a.insert('abcdef', 0, binary, 'A'))
        b.apply(a.attach(2, 4, 'B', binary))
        const ack = b.apply(a.remove(1, 3, binary))![1]
        if (ack) a.apply(ack)
        expect(a.attachments()).toEqual([
          [0, 1, 'A'],
          [1, 2, 'B'],
          [2, 3, 'A'],
        ])
        const sequence = a.sequence(true, binary)
        const transported = binary
          ? decode(encode(sequence))
          : JSON.parse(JSON.stringify(sequence))
        const c = projection(3, false, transported)
        expect(c.values(0, undefined, true)).toBe('aef')
        expect(c.attachments()).toEqual(a.attachments())
        const d = projection(4)
        expect(d.merge(transported)).toBeDefined()
        expect(d.attachments()).toEqual(a.attachments())
        const removed = c.remove()
        expect(c.attachments()).toEqual([])
        expect(c.sequence(true, binary)[2]![1]).toEqual([])
        expect(removed.length).toBeGreaterThan(0)
      })

      it('preserves pending masks and attachments until all registered Actors acknowledge', () => {
        const a = projection(),
          b = projection(2)
        a.apply([[1], [2]])
        b.apply([[1], [2]])
        b.apply(a.insert('abc', 0, binary, 'A'))
        const removal = a.remove(1, 1, binary)
        const waiting = projection(3, false, a.sequence(true, binary))
        expect(waiting.values(0, undefined, true)).toBe('ac')
        expect(waiting.attachments()).toEqual([[0, 2, 'A']])
        const ack = b.apply(removal)![1]
        if (ack) a.apply(ack)
        expect(
          projection(4, false, a.sequence(true, binary)).attachments()
        ).toEqual([[0, 2, 'A']])
      })

      it('merges compacted assignments into live roots with additional local deletions', () => {
        const a = projection(),
          b = projection(2)
        a.apply([[1], [2]])
        b.apply([[1], [2]])
        b.apply(a.insert('abcdef', 0, binary, 'A'))
        const ack = b.apply(a.remove(1, 3, binary))![1]
        if (ack) a.apply(ack)
        a.attach(1, 1, 'D', binary)
        const snapshot = a.sequence(true, binary)
        expect(b.merge(snapshot)).toBeDefined()
        expect(b.attachments()).toEqual(a.attachments())
        b.remove(1, 1, binary)
        expect(b.merge(snapshot)).toBeDefined()
        expect(b.values(0, undefined, true)).toBe('af')
        expect(b.attachments()).toEqual([[0, 2, 'A']])
        expect(projection(3, false, snapshot).attachments()).toEqual(
          a.attachments()
        )
      })

      it('batches content and assignments and reports changes at final visible positions', () => {
        const a = projection(),
          b = projection(2)
        const batch = a.batch((edit) => {
          edit.insert('abcd', 0, 'A')
          edit.attach(1, 2, 'B')
          edit.replace('x', 3, 3, 'C')
        })
        expect(batch).toHaveLength(1)
        b.apply(batch)
        expect(b.attachments()).toEqual(a.attachments())
        const setting = a.attach(1, 1, 'D', binary)
        const insertion = a.insert('z', 0, binary)
        const result = b.apply([...setting, ...insertion])!
        expect(result[2]).toEqual([[2, 3, 'D']])
        expect(b.attachments()).toEqual(a.attachments())
      })

      it('tracks competing tuple versions and removes only the selected original Footage', () => {
        const a = projection(1, false, undefined, true),
          b = projection(2, false, undefined, true)
        const one = a.insert('ab', 1, binary, 'A'),
          two = b.insert('xy', 1, binary, 'B')
        a.apply(two)
        b.apply(one)
        expect(a.values()).toEqual(b.values())
        expect(a.attachments()).toEqual(b.attachments())
        b.apply(a.attach(1, 1, 'C', binary))
        expect(b.attachments()).toEqual(a.attachments())
        b.apply(a.remove(1, 1, binary))
        expect(b.attachments()).toEqual(a.attachments())
        expect(
          projection(3, false, a.sequence(false, binary), true).attachments()
        ).toEqual(a.attachments())
      })
    })

  it('retains edits after a throwing callback and closes its editor', () => {
    const a = projection()
    let editor: Batch<string, string>
    const cause = new Error('stop')
    try {
      a.batch((e) => {
        editor = e
        e.insert('ab', 0, 'A')
        throw cause
      })
    } catch (error) {
      expect(error).toBeInstanceOf(SequencerError)
      expect((error as Error).cause).toBe(cause)
    }
    expect(a.attachments()).toEqual([[0, 2, 'A']])
    expect(() => editor!.attach(0, 0, 'B')).toThrowError(SequencerError)
    a.destroy()
    a.destroy()
    expect(() => a.attach(0, 0, 'B')).toThrowError(SequencerError)
    expect(() => a.sequence()).toThrowError(SequencerError)
  })

  it('rejects malformed external metadata and preserves an already applied valid prefix', () => {
    const a = projection(),
      b = projection(2)
    const valid = a.insert('ab', 0, false, 'A')
    expect(b.apply([...valid, [[], undefined, [[1, 0], []]]])).toBeUndefined()
    expect(b.attachments()).toEqual([[0, 2, 'A']])
    expect(b.merge([[], [], [[99], []]])).toBeUndefined()
  })

  it('preserves inheritance on hydration while respecting an explicit override', () => {
    const a = projection(1, true)
    a.insert('a', 0, false, 'A')
    const snapshot = a.sequence(true, true)
    const b = new Projection<string, string>(2, snapshot, undefined, true)
    instances.push(b)
    b.insert('b', 1)
    expect(b.attachments()).toEqual([[0, 2, 'A']])
    const c = projection(3, false, snapshot)
    c.insert('c', 1)
    expect(c.attachments()).toEqual([[0, 1, 'A']])
    expect(
      () => new Projection(4, snapshot, undefined, true, { enabled: 0 })
    ).toThrowError(SequencerError)
  })

  it('retains an observed clock after the associated Footage is removed', () => {
    const a = projection(),
      b = projection(2)
    b.apply(a.insert('a', 0))
    for (let i = 0; i < 4; ++i) b.apply(a.attach(0, 0, String(i)))
    b.apply(a.remove())
    const c = projection(3, false, b.sequence())
    const update = c.insert('b', 0, false, 'new')
    const packet = (update[0] as readonly unknown[])[2] as readonly [
      number[],
      string[],
    ]
    expect(packet[0][2]).toBe(5)
    expect(c.attachments()).toEqual([[0, 1, 'new']])
  })

  it('keeps the full attachment clock across the uint32 boundary', () => {
    const a = projection(),
      b = projection(2)
    const update = JSON.parse(JSON.stringify(a.insert('a', 0, false, 'A')))
    const words = update[0][2][0]
    words[2] = words[5] = 0
    words[3] = words[6] = 1
    b.apply(update)
    const newer = b.attach(0, 0, 'B')
    const packet = (newer[0] as readonly unknown[])[2] as readonly [
      number[],
      string[],
    ]
    expect(packet[0].slice(2, 4)).toEqual([1, 1])
    expect(b.attachments()).toEqual([[0, 1, 'B']])
  })

  it('keeps distinct clocks through lookup collisions and value reclamation', () => {
    const a = projection(),
      b = projection(2),
      c = projection(3)
    const seed = a.insert('abc', 0, false, 'A')
    const update = JSON.parse(JSON.stringify(a.attach(1, 1, 'B')))
    const words = update[0][2][0]
    words[2] = words[5] = 8193
    words[3] = words[6] = 1
    for (const p of [b, c]) {
      p.apply(seed)
      p.apply(update)
      expect(p.attachments()).toEqual([
        [0, 1, 'A'],
        [1, 2, 'B'],
        [2, 3, 'A'],
      ])
    }
    b.remove(1, 1)
    expect(b.attachments()).toEqual([[0, 2, 'A']])
    c.batch((edit) => {
      edit.remove(0, 0)
      edit.remove(1, 1)
    })
    expect(c.attachments()).toEqual([[0, 1, 'B']])
    for (const p of [b, c]) {
      p.remove()
      expect(p.attachments()).toEqual([])
      expect(p.sequence()[2]![1]).toEqual([])
    }
  })

  it('supports generic values, including an explicitly assigned undefined', () => {
    const a = new Projection<string, unknown>(1, undefined, undefined, true, {
      enabled: true,
    })
    const b = new Projection<string, unknown>(2, undefined, undefined, true, {
      enabled: true,
    })
    try {
      const value = { data: [1, true], label: 'A' }
      b.apply(a.insert('ab', 0, false, value))
      b.apply(a.attach(1, 1, undefined))
      expect(a.attachments()).toEqual([
        [0, 1, value],
        [1, 2, undefined],
      ])
      expect(b.attachments()).toEqual(a.attachments())
    } finally {
      a.destroy()
      b.destroy()
    }
  })

  it('matches a plain range model through mixed edits and repeated checkpoints', () => {
    let seed = 0x13579bdf
    const random = (limit: number) => {
      seed ^= seed << 13
      seed ^= seed >>> 17
      seed ^= seed << 5
      return (seed >>> 0) % limit
    }
    for (const inherited of [false, true]) {
      const a = projection(1, inherited),
        b = projection(2)
      const values: string[] = [],
        metadata: (string | undefined)[] = []
      for (let step = 0; step < 300; ++step) {
        const op = values.length ? random(4) : 0,
          at = random(values.length + (op === 0 ? 1 : 0))
        const end = at + random(Math.min(5, values.length - at) || 1)
        const attachment = random(3) ? String(random(4)) : undefined
        const inserted = Array.from({ length: 1 + random(4) }, () =>
          String.fromCharCode(97 + random(26))
        )
        let gossip: unknown
        if (op === 0) {
          const actual =
            attachment ?? (inherited ? metadata[at - 1] : undefined)
          gossip = a.insert(inserted, at, !!(step & 1), attachment)
          values.splice(at, 0, ...inserted)
          metadata.splice(at, 0, ...inserted.map(() => actual))
        } else if (op === 1) {
          gossip = a.remove(at, end, !!(step & 1))
          values.splice(at, end - at + 1)
          metadata.splice(at, end - at + 1)
        } else if (op === 2) {
          const actual =
            attachment ?? (inherited ? metadata[at - 1] : undefined)
          gossip = a.replace(inserted, at, end, !!(step & 1), attachment)
          values.splice(at, end - at + 1, ...inserted)
          metadata.splice(at, end - at + 1, ...inserted.map(() => actual))
        } else {
          const actual = attachment ?? 'assigned'
          gossip = a.attach(at, end, actual, !!(step & 1))
          metadata.fill(actual, at, end + 1)
        }
        b.apply(gossip)
        expect(a.values()).toEqual(values)
        expect(b.values()).toEqual(values)
        const expand = (p: Projection<string, string>) => {
          const items = new Array<string | undefined>(values.length).fill(
            undefined
          )
          for (const [start, end, value] of p.attachments())
            items.fill(value, start, end)
          return items
        }
        expect(expand(a)).toEqual(metadata)
        expect(expand(b)).toEqual(metadata)
        if (!(step % 23)) {
          const c = projection(3, inherited, a.sequence(false, !!(step & 1)))
          expect(c.values()).toEqual(values)
          expect(expand(c)).toEqual(metadata)
          c.destroy()
        }
      }
    }
  })

  it('supports attachment-only and removal batches, omitted bounds and plain incoming data', () => {
    const a = projection(),
      b = projection(2)
    b.apply(a.insert('abc', 0))
    const plain = new Projection<string>(3)
    try {
      expect(b.merge(plain.sequence())).toBeDefined()
      const update = a.batch((e) => {
        e.attach(0, 2, 'A')
        e.remove()
        e.replace('d', undefined, undefined, 'B')
      })
      expect(a.attachments()).toEqual([[0, 1, 'B']])
      expect(b.apply(update)).toBeDefined()
      b.apply(a.batch((e) => e.attach(0, 0, 'C')))
      expect(a.attachments()).toEqual([[0, 1, 'C']])
      expect(b.apply(null)).toBeUndefined()
      expect(b.apply([[['invalid']]])).toBeUndefined()
      expect(b.merge(null)).toBeUndefined()
      const next = a.replace('e', undefined, undefined, false, 'D')
      expect(b.apply(next)).toBeDefined()
      expect(a.attachments()).toEqual([[0, 1, 'D']])
    } finally {
      plain.destroy()
    }
  })

  it('releases the optional state when destroyed inside a batch callback', () => {
    const a = projection()
    a.batch((e) => {
      e.insert('a', 0, 'A')
      a.destroy()
      expect(() => e.insert('b', 0, 'B')).toThrowError(SequencerError)
    })
    expect(() => a.insert('b', 0, false, 'B')).toThrowError(SequencerError)
  })

  it('finishes a snapshot when Footage coercion destroys its Projection', () => {
    const a = new Projection<unknown, string>(1, undefined, undefined, false, {
      enabled: true,
    })
    const value = {
      toString() {
        a.destroy()
        return 'a'
      },
    }
    try {
      a.insert([value], 0, false, 'A')
      const snapshot = a.sequence(true, true)
      const b = projection(2, false, snapshot)
      expect(b.values()).toEqual(['a'])
      expect(b.attachments()).toEqual([[0, 1, 'A']])
    } finally {
      a.destroy()
    }
  })

  it('keeps nested inherited edits independently replayable from a mid-batch snapshot', () => {
    const a = projection(1, true)
    a.insert('a', 0, true, 'A')
    let b: Projection<string, string>, update: unknown
    a.batch((edit) => {
      edit.insert('b', 1)
      b = projection(2, false, a.sequence(true, true))
      update = a.insert('c', 2, true)
    })
    expect(b!.apply(update)).toBeDefined()
    expect(b!.values()).toEqual(['a', 'b', 'c'])
    expect(b!.attachments()).toEqual([[0, 3, 'A']])
  })

  it('retains outer snapshot coordinates during nested Footage coercion', () => {
    const a = new Projection<unknown, string>(1, undefined, undefined, false, {
      enabled: true,
    })
    let nested = false,
      inner: unknown
    const value = {
      toString() {
        if (!nested) {
          nested = true
          inner = a.sequence(true, true)
        }
        return 'a'
      },
    }
    try {
      a.insert([value], 0, false, 'A')
      const outer = a.sequence(true, true)
      for (const snapshot of [inner, outer]) {
        const b = projection(2, false, snapshot)
        expect(b.values()).toEqual(['a'])
        expect(b.attachments()).toEqual([[0, 1, 'A']])
      }
    } finally {
      a.destroy()
    }
  })

  it('rejects malformed packet shapes and invalid snapshot attachments', () => {
    const a = projection()
    for (const packet of [null, [], [[], {}], [null, []], [['bad'], []]])
      expect(a.apply([[[], undefined, packet]])).toBeUndefined()
    expect(
      () =>
        new Projection<string, string>(1, [[], '', [[99], []]], undefined, true)
    ).toThrowError(SequencerError)
    expect(() => a.merge([[], '', [[99], []]])).not.toThrow()
    const valid = a.insert('a', 0, false, 'A')
    const packet = (valid[0] as readonly unknown[])[2]
    expect(a.apply([[[0, 0, 0, 1, 0, 0], undefined, packet]])).toBeUndefined()
  })

  it('reports native initialization and operation failures without losing the public scope', () => {
    const a = projection()
    a.insert('a', 0)
    const fault = vi.spyOn(module, '_runtime_attachment').mockReturnValueOnce(0)
    try {
      expect(() => a.attach(0, 0, 'A')).toThrowError(
        expect.objectContaining({ code: 'NATIVE_OPERATION_FAILED' })
      )
    } finally {
      fault.mockRestore()
    }
    a.attach(0, 0, 'A')
    const operation = vi
      .spyOn(module, '_runtime_attachment')
      .mockReturnValueOnce(0)
    try {
      expect(() => a.attachments()).toThrowError(
        expect.objectContaining({ code: 'NATIVE_OPERATION_FAILED' })
      )
    } finally {
      operation.mockRestore()
    }
    const snapshot = a.sequence()
    const creation = vi
      .spyOn(module, '_runtime_attachment')
      .mockReturnValueOnce(0)
    try {
      expect(() => projection(3, false, snapshot)).toThrowError(
        expect.objectContaining({ code: 'NATIVE_OPERATION_FAILED' })
      )
    } finally {
      creation.mockRestore()
    }
    expect(a.attachments()).toEqual([[0, 1, 'A']])
  })

  it.each([false, true])(
    'keeps plain edits on the content path (snapshot: %s)',
    (serialized) => {
      const source = new Projection<string>(8)
      const update = source.insert('ab', 0),
        snapshot = source.sequence()
      const a = projection()
      if (serialized) a.sequence()
      const native = vi.spyOn(module, '_runtime_attachment')
      try {
        a.apply(update)
        expect(a.merge(snapshot)).toBeDefined()
        a.insert('c', 2)
        a.replace('d', 0, 0)
        a.remove(2, 2)
        a.batch((edit) => {
          edit.insert('e', 2)
          edit.remove(0, 0)
        })
        expect(a.attachments()).toEqual([])
        expect(a.values()).toEqual(['b', 'e'])
        if (!serialized) a.destroy()
        expect(native).not.toHaveBeenCalled()
      } finally {
        native.mockRestore()
        a.destroy()
        source.destroy()
      }
    }
  )

  it('reuses released value bindings during repeated local and remote assignments', () => {
    const a = projection(),
      b = projection(2)
    b.apply(a.insert('ab', 0, false, 'initial'))
    const before = runtime.memory().javascriptBytes
    for (let i = 0; i < 1000; ++i) b.apply(a.attach(0, 1, String(i), true))
    expect(b.attachments()).toEqual([[0, 2, '999']])
    expect(runtime.memory().javascriptBytes - before).toBeLessThan(128)
  })

  it('reuses bindings across multi-value batches and duplicate snapshot delivery', () => {
    const a = projection(),
      b = projection(2)
    b.apply(a.insert('ab', 0, true, 'initial'))
    for (let i = 0; i < 100; ++i) {
      const update = a.batch((edit) => {
        edit.replace('x', 0, 0, `first${i}`)
        edit.replace('y', 1, 1, `second${i}`)
        edit.attach(0, 0, `third${i}`)
      })
      expect(b.apply(update)).toBeDefined()
      expect(b.merge(a.sequence(true, true))).toBeDefined()
      expect(b.attachments()).toEqual(a.attachments())
      expect(b.values()).toEqual(['x', 'y'])
    }
  })

  it('replays a partial range assignment before its complete duplicate and later batches', () => {
    const a = projection(),
      b = projection(2)
    b.apply(a.insert('abcd', 0, false, 'A'))
    const c = a.attach(2, 2, 'C'),
      d = a.attach(3, 3, 'D')
    const complete = a.attach(0, 3, 'B')
    const partial = structuredClone(complete) as unknown as [
      number[],
      undefined,
      [number[], string[]],
    ][]
    const words = partial[0][2][0]
    // Deliver one selected Frame first, retaining the same authored assignment.
    words[words.length - 3] = 1
    words[words.length - 2] = 1
    b.apply(partial)
    b.apply(c)
    b.apply(d)
    b.apply(complete)
    b.apply(
      a.batch((edit) => {
        edit.attach(0, 0, 'E')
        edit.attach(1, 1, 'F')
      })
    )
    expect(b.attachments()).toEqual(a.attachments())
    expect(b.values()).toEqual(['a', 'b', 'c', 'd'])
  })

  it('keeps attachment-only updates JSON-compatible and rejects unexpected Footage', () => {
    const a = projection(),
      b = projection(2)
    b.apply(a.insert('a', 0))
    expect(
      b.apply(JSON.parse(JSON.stringify(a.attach(0, 0, 'A'))))
    ).toBeDefined()
    expect(b.attachments()).toEqual([[0, 1, 'A']])
    const update = a.attach(0, 0, 'B', true)
    expect(update[0][0]).toBeInstanceOf(Uint8Array)
    const packet = (update[0] as readonly unknown[])[2]
    expect(b.apply([[[], 'ignored', packet]])).toBeUndefined()
    expect(b.apply(update)).toBeDefined()
    expect(b.attachments()).toEqual(a.attachments())
  })

  it('converges three independently edited histories before and after acknowledged checkpoints', () => {
    const peers = [
      projection(1, true),
      projection(2, true),
      projection(3, true),
    ]
    for (const p of peers) p.apply([[1], [2], [3]])
    const initial = peers[0].insert('abcdefghij', 0, true, 'initial')
    peers[1].apply(initial)
    peers[2].apply(initial)
    const updates: unknown[][] = []
    let seed = 0x2468ace1
    const random = (limit: number) => {
      seed ^= seed << 13
      seed ^= seed >>> 17
      seed ^= seed << 5
      return (seed >>> 0) % limit
    }
    for (let step = 0; step < 120; ++step) {
      const p = peers[step % 3],
        size = p.length(),
        operation = size ? random(4) : 0
      const at = random(size + (operation ? 0 : 1)),
        value = `${step % 5}`
      const update =
        operation === 0
          ? p.insert('x', at, true, value)
          : operation === 1
            ? p.remove(at, at, true)
            : operation === 2
              ? p.replace('y', at, at, true, value)
              : p.attach(at, at, value, true)
      updates.push([...update])
    }
    for (let index = 0; index < peers.length; ++index) {
      const order = updates.map((_, i) => i)
      for (let i = order.length - 1; i > 0; --i) {
        const j = random(i + 1)
        ;[order[i], order[j]] = [order[j], order[i]]
      }
      for (const i of order)
        expect(peers[index].apply(updates[i])).toBeDefined()
    }
    for (const p of peers) {
      expect(p.values()).toEqual(peers[0].values())
      expect(p.attachments()).toEqual(peers[0].attachments())
    }
    // Only acknowledge complete history after every authored operation has arrived.
    const ends = new Map<number, number>()
    for (const p of peers)
      for (const frontier of sequenceFrontiers([p.sequence()[0], []]))
        for (let i = 1; i < frontier.length; i += 2)
          ends.set(
            frontier[i],
            Math.max(ends.get(frontier[i]) ?? 0, frontier[i + 1])
          )
    const acknowledgements = peers.map((p) => [p.actorID, ...[...ends].flat()])
    for (const p of peers) {
      p.apply(acknowledgements)
      const c = projection(4, true, p.sequence(true, true))
      expect(c.values()).toEqual(peers[0].values())
      expect(c.attachments()).toEqual(peers[0].attachments())
    }
  })

  it('addresses retained Footage from Session zero without treating it as the virtual root', () => {
    const snapshot = [[1, 0, 0, 0, 0, 17, 3], 'abc']
    const a = projection(1, false, snapshot),
      b = projection(2, false, snapshot)
    expect(b.apply(a.attach(1, 2, 'A', true))).toBeDefined()
    expect(b.attachments()).toEqual([[1, 3, 'A']])
    expect(projection(3, false, a.sequence(true, true)).attachments()).toEqual(
      a.attachments()
    )
  })
})
