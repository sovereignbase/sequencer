/** String Footage preserves retained Frame coordinates and splits into UTF-16 code units. */
import { expect, expectTypeOf, it } from 'vitest'
import { Projection, SequencerError } from '../../../src/typescript/class.ts'
import type { Sequence } from '../../../src/typescript/class.ts'
import { sequenceInsertions } from '../../.shared/sequence.ts'

it('keeps array Footage by default and narrows the optional string result', () => {
  const projection = new Projection<string>(1)
  try {
    projection.insert(['a', 'b'], 0)
    const plain = projection.sequence()
    const explicit = projection.sequence(false)
    const encoded = projection.sequence(true)
    const flag: boolean = Boolean(projection.length())
    const optional = projection.sequence(flag)
    expectTypeOf(plain).toEqualTypeOf<Sequence<string>>()
    expectTypeOf(encoded).toEqualTypeOf<Sequence<string, true>>()
    expectTypeOf(optional[1]).toEqualTypeOf<
      string | ReadonlyArray<string | undefined>
    >()
    expect(explicit).toEqual(plain)
    expect(encoded).toEqual([plain[0], 'ab'])
    expect(projection.values()).toEqual(['a', 'b'])
  } finally {
    projection.destroy()
  }
})

it('hydrates and merges an empty string snapshot', () => {
  const source = new Projection<string>(1)
  const restored = new Projection<string>(2, [[], ''])
  try {
    expect(source.sequence(true)).toEqual([[], ''])
    expect(restored.values()).toEqual([])
    expect(restored.merge(source.sequence(true))).toBeDefined()
    restored.insert(['a'], 0)
    expect(restored.sequence(true)[1]).toBe('a')
  } finally {
    source.destroy()
    restored.destroy()
  }
})

it.each([false, true])(
  'roundtrips UTF-16 text and edits after hydration, JSON %s',
  (json) => {
    const source = new Projection<string>(1)
    const text = 'a\u0000😀ée\u0301\ud800z'
    source.insert(text.split(''), 0)
    const snapshot = source.sequence(true)
    const restored = new Projection<string>(
      2,
      json ? JSON.parse(JSON.stringify(snapshot)) : snapshot
    )
    try {
      expect(snapshot[1]).toBe(text)
      expect(restored.values()).toEqual(text.split(''))
      expect(restored.length()).toBe(text.length)
      const expected = text.split('')
      restored.replace(['!'], 1, 2)
      expected.splice(1, 2, '!')
      restored.insert(['?'], restored.length())
      expected.push('?')
      expect(restored.values()).toEqual(expected)
      const exported = restored.sequence(true)
      expect(exported[1]).toBe(restored.sequence()[1].join(''))
      const roundtrip = new Projection<string>(3, exported)
      try {
        expect(roundtrip.values()).toEqual(expected)
      } finally {
        roundtrip.destroy()
      }
      expect(snapshot[1]).toBe(text)
    } finally {
      source.destroy()
      restored.destroy()
    }
  }
)

it('retains missing masked slots until the offline Actor acknowledges', () => {
  const source = new Projection<string>(1)
  source.apply([[1], [2]])
  source.insert(['a', 'b', 'c'], 0)
  const offline = new Projection<string>(2, source.sequence())
  const child = offline.insert(['X'], 2)
  const removal = source.remove(1, 1)
  const snapshot = source.sequence(true)
  const restored = new Projection<string>(1, snapshot)
  try {
    expect(snapshot[0]).toEqual(source.sequence()[0])
    expect(snapshot[1]).toBe('a\0c')
    expect(restored.values()).toEqual(['a', 'c'])
    restored.apply(child)
    expect(restored.values()).toEqual(['a', 'X', 'c'])
    restored.apply(offline.apply(removal)![1])
    const compacted = restored.sequence(true)
    // Footage follows canonical Insertion order; metadata places X between a and c.
    expect(compacted[1]).toBe('acX')
    expect(
      sequenceInsertions(restored.sequence()).every(
        ([words]) => (words[5] | 0) > 0
      )
    ).toBe(true)
  } finally {
    source.destroy()
    offline.destroy()
    restored.destroy()
  }
})

it('merges JSON string Footage with compact metadata and replays the returned Splices', () => {
  const source = new Projection<string>(1)
  const receiver = new Projection<string>(2)
  try {
    for (let i = 0; i < 100; ++i)
      source.insert([String.fromCharCode(65 + (i % 26))], 0)
    source.remove(10, 19)
    const plain = source.sequence()
    const snapshot = source.sequence(true)
    expect(snapshot[0]).toEqual(plain[0])
    expect(snapshot[0][0]).toBe(0)
    expect(snapshot[0][1]).toBeGreaterThan(2)
    const values: Array<string | undefined> = []
    for (const [from, to, footage] of receiver.merge(
      JSON.parse(JSON.stringify(snapshot))
    )![0])
      values.splice(from, to - from, ...(footage ?? []))
    expect(values).toEqual(source.values())
    expect(receiver.values()).toEqual(values)
    expect(receiver.merge(snapshot)?.[0]).toEqual([])
  } finally {
    source.destroy()
    receiver.destroy()
  }
})

it('keeps missing bindings and short Footage at their original coordinates', () => {
  const projection = new Projection<string>(1)
  try {
    projection.apply([[[0, 0, 0, 100, 0, 2]], [[100, 0, 2, 200, 0, 2], ['a']]])
    expect(projection.sequence(true)[1]).toBe('\0\0a\0')
  } finally {
    projection.destroy()
  }
})

it.each(
  [false, true].flatMap((tuple) =>
    [false, true].map((binary) => ({ tuple, binary }))
  )
)(
  'preserves captured Footage when coercion edits the Projection, tuple $tuple, binary $binary',
  ({ tuple, binary }) => {
    const projection = new Projection<unknown>(
      1,
      undefined,
      tuple ? { enabled: true, maxLength: 4 } : undefined
    )
    let edited = false
    const first = {
      toString() {
        if (!edited) {
          edited = true
          projection.remove(1, 1)
        }
        return 'a'
      },
    }
    try {
      projection.insert([first, 'b', 'c', 'd'], 0)
      if (tuple) projection.remove(3, 3)
      else projection.insert(['e'], 4)
      const snapshot = projection.sequence(true, binary)
      expect(snapshot[1]).toBe(tuple ? 'abc' : 'abcde')
      expect(projection.values()).toEqual(
        tuple ? [first, undefined, 'c', undefined] : [first, 'c', 'd', 'e']
      )
      const restored = new Projection<unknown>(2, snapshot)
      try {
        expect(restored.values()).toEqual(
          tuple ? ['a', 'b', 'c', undefined] : ['a', 'b', 'c', 'd', 'e']
        )
      } finally {
        restored.destroy()
      }
    } finally {
      projection.destroy()
    }
  }
)

it.each([1048577, 1049578])(
  'reads and coerces %i array values once in order',
  (length) => {
    const projection = new Projection<unknown>(1)
    const values = new Array<unknown>(length).fill('x')
    const hints: string[] = []
    let reads = 0
    values[1000] = 'A'.repeat(128)
    values[1001] = 'B'.repeat(128)
    values[4094] = undefined
    Object.defineProperty(values, 4095, {
      get() {
        ++reads
        return {
          [Symbol.toPrimitive](hint: string) {
            hints.push(hint)
            values[4096] = null
            return 42
          },
        }
      },
    })
    values[4097] = '😀\ud800'
    try {
      projection.insert(values, 0)
      reads = 0
      hints.length = 0
      expect(projection.sequence(true)[1]).toBe(
        'x'.repeat(1000) +
          'A'.repeat(128) +
          'B'.repeat(128) +
          'x'.repeat(3092) +
          '\0' +
          '42null😀\ud800' +
          'x'.repeat(length - 4098)
      )
      expect(reads).toBe(1)
      expect(hints).toEqual(['default'])
    } finally {
      projection.destroy()
    }
  }
)

it.each(
  (['symbol', 'coercion'] as const).flatMap((kind) =>
    [1, 1048577].map((length) => ({ kind, length }))
  )
)(
  'reports a $kind concatenation failure with its original cause, length $length',
  ({ kind, length }) => {
    const cause = new RangeError('String conversion failed')
    const value =
      kind === 'symbol'
        ? Symbol('text')
        : {
            [Symbol.toPrimitive]() {
              throw cause
            },
          }
    const projection = new Projection<unknown>(1)
    try {
      const values = new Array<unknown>(length).fill('x')
      values[length - 1] = value
      projection.insert(values, 0)
      let failure: unknown
      try {
        projection.sequence(true)
      } catch (error) {
        failure = error
      }
      expect(failure).toBeInstanceOf(SequencerError)
      expect(failure).toMatchObject({
        code: 'STRING_ENCODING_FAILED',
        message:
          '{@sovereignbase/sequencer} Sequence Footage could not be encoded as a string.',
      })
      if (kind === 'coercion')
        expect((failure as SequencerError).cause).toBe(cause)
      else expect((failure as SequencerError).cause).toBeInstanceOf(TypeError)
      expect(projection.value(length - 1)).toBe(value)
      expect(projection.sequence()[1][length - 1]).toBe(value)
    } finally {
      projection.destroy()
    }
  }
)
