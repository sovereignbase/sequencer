import fc from 'fast-check'
import { describe, expect, it } from 'vitest'
import {
  Projection,
  SequencerError,
  type Mode,
} from '../../src/typescript/class.js'

describe.each(modes())('Projection.replace() in %s mode', (mode) => {
  it('matches an independent model for random replacements', () => {
    fc.assert(
      fc.property(
        values(),
        values(),
        fc.nat(12),
        fc.nat(12),
        (initial, inserted, a, b) => {
          const projection = create(mode),
            start = Math.min(a, b, initial.length),
            end = Math.min(Math.max(a, b), initial.length)
          try {
            if (mode === 'dict') {
              for (const [key, value] of initial.entries())
                projection.insert(value, key)
              projection.replace(inserted, start)
              const expected = new Map<number, unknown>(
                initial.map((value, key) => [key, value])
              )
              expected.set(start, inserted)
              expect(
                new Map(
                  projection.footage(undefined, undefined, true) as [
                    number,
                    unknown,
                  ][]
                )
              ).toEqual(expected)
            } else if (mode === 'value') {
              projection.insert(initial)
              projection.replace(inserted)
              expect(projection.frame()).toBe(inserted)
              expect(projection.length).toBe(1)
            } else {
              projection.insert(mode === 'text' ? text(initial) : initial, 0)
              projection.replace(
                mode === 'text' ? text(inserted) : inserted,
                start,
                end
              )
              const expected: (number | undefined)[] = initial.slice()
              if (mode === 'tuple') {
                for (let i = start; i < end; ++i) expected[i] = undefined
                for (let i = 0; i < inserted.length; ++i)
                  expected[start + i] = inserted[i]
              } else expected.splice(start, end - start, ...inserted)
              expect(projection.footage()).toEqual(
                mode === 'text' ? text(expected as number[]) : expected
              )
            }
          } finally {
            projection.destroy()
          }
        }
      ),
      { numRuns: 120 }
    )
  })

  it('validates application data before removing any existing content', () => {
    if (mode === 'text') {
      const projection = create(mode)
      try {
        projection.insert('original', 0)
        expect(() => projection.replace(null)).toThrow(SequencerError)
        expect(projection.footage()).toBe('original')
      } finally {
        projection.destroy()
      }
      return
    }
    function scalar(value: unknown): value is number {
      return typeof value === 'number'
    }
    function indexed(_at: unknown, value: unknown): value is number {
      return typeof value === 'number'
    }
    const projection = new Projection<Mode, unknown, unknown>({
      mode,
      actorID: 1,
      isValidFootage: mode === 'dict' || mode === 'tuple' ? indexed : scalar,
    })
    try {
      projection.insert(
        mode === 'list' || mode === 'tuple' ? [1] : 1,
        mode === 'dict' ? 'key' : mode === 'value' ? undefined : 0
      )
      const before = projection.footage()
      expect(() =>
        projection.replace(
          mode === 'list' || mode === 'tuple' ? ['bad'] : 'bad',
          mode === 'dict' ? 'key' : undefined
        )
      ).toThrow(SequencerError)
      expect(projection.footage()).toEqual(before)
    } finally {
      projection.destroy()
    }
  })
})

describe('Projection.replace() unsupported ranges', () => {
  it.each(['dict', 'value'] as const)(
    'rejects an end position in %s mode',
    (mode) => {
      const projection = create(mode)
      try {
        projection.insert('before', mode === 'dict' ? 'key' : undefined)
        expect(() =>
          projection.replace(
            'after',
            mode === 'dict' ? 'key' : undefined,
            1 as never
          )
        ).toThrowError(expect.objectContaining({ code: 'CALLER_ERROR' }))
        expect(projection.footage()).toEqual(
          mode === 'dict' ? ['before'] : 'before'
        )
      } finally {
        projection.destroy()
      }
    }
  )

  it('rejects a Value start position', () => {
    const projection = create('value')
    try {
      expect(() => projection.replace('after', 0 as never)).toThrowError(
        expect.objectContaining({ code: 'CALLER_ERROR' })
      )
      expect(projection.footage()).toBeUndefined()
    } finally {
      projection.destroy()
    }
  })

  it('preserves fixed Tuple content when replacement would exceed capacity', () => {
    const projection = new Projection({
      mode: 'tuple',
      actorID: 1,
      maxLength: 2,
    })
    try {
      projection.insert([1, 2], 0)
      expect(() => projection.replace([3, 4], 1, 2)).toThrowError(
        expect.objectContaining({ code: 'CALLER_ERROR' })
      )
      expect(projection.footage()).toEqual([1, 2])
    } finally {
      projection.destroy()
    }
  })
})

describe('Projection.replace() fixed Tuple default range', () => {
  it('uses zero and the fixed extent when both range endpoints are omitted', () => {
    const projection = new Projection({
      mode: 'tuple',
      actorID: 1,
      maxLength: 2,
    })
    try {
      projection.insert([1, 2], 0)
      projection.replace([3])
      expect(projection.footage()).toEqual([3, undefined])
    } finally {
      projection.destroy()
    }
  })
})

function modes() {
  return ['dict', 'list', 'text', 'tuple', 'value'] as const
}
function values() {
  return fc.array(fc.integer({ min: 0, max: 25 }), { maxLength: 12 })
}
function text(values: readonly number[]) {
  return values.map((value) => String.fromCharCode(65 + value)).join('')
}
function create(mode: Mode) {
  return new Projection<Mode, unknown, unknown>({ mode, actorID: 1 })
}
