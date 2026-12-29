import * as fc from 'fast-check'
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
          const projection = project(mode),
            start = Math.min(a, b, initial.length),
            end = Math.min(Math.max(a, b), initial.length)
          try {
            if (mode === 'map') {
              for (const [key, value] of initial.entries())
                projection.insert({ value, at: key })
              projection.replace({ value: inserted, start })
              const expected = new Map<number, unknown>(
                initial.map((value, key) => [key, value])
              )
              expected.set(start, inserted)
              expect(
                new Map(
                  projection.footage({ withAttachments: true }) as [
                    number,
                    unknown,
                  ][]
                )
              ).toEqual(expected)
            } else if (mode === 'value') {
              projection.insert({ value: initial })
              projection.replace({ value: inserted })
              expect(projection.frame()).toBe(inserted)
              expect(projection.length).toBe(1)
            } else {
              projection.insert({
                value: mode === 'text' ? text(initial) : initial,
                at: 0,
              })
              projection.replace({
                value: mode === 'text' ? text(inserted) : inserted,
                start,
                end,
              })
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
      const projection = project(mode)
      try {
        projection.insert({ value: 'original', at: 0 })
        expect(() => projection.replace({ value: null })).toThrow(
          SequencerError
        )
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
      authorID: 1,
      isValidFootage: mode === 'map' || mode === 'tuple' ? indexed : scalar,
    })
    try {
      projection.insert({
        value: mode === 'list' || mode === 'tuple' ? [1] : 1,
        at: mode === 'map' ? 'key' : mode === 'value' ? undefined : 0,
      })
      const before = projection.footage()
      expect(() =>
        projection.replace({
          value: mode === 'list' || mode === 'tuple' ? ['bad'] : 'bad',
          start: mode === 'map' ? 'key' : undefined,
        })
      ).toThrow(SequencerError)
      expect(projection.footage()).toEqual(before)
    } finally {
      projection.destroy()
    }
  })
})

describe('Projection.replace() unsupported ranges', () => {
  it.each(['map', 'value'] as const)(
    'rejects an end position in %s mode',
    (mode) => {
      const projection = project(mode)
      try {
        projection.insert({
          value: 'before',
          at: mode === 'map' ? 'key' : undefined,
        })
        expect(() =>
          projection.replace({
            value: 'after',
            start: mode === 'map' ? 'key' : undefined,
            end: 1 as never,
          })
        ).toThrowError(expect.objectContaining({ code: 'CALLER_ERROR' }))
        expect(projection.footage()).toEqual(
          mode === 'map' ? ['before'] : 'before'
        )
      } finally {
        projection.destroy()
      }
    }
  )

  it('rejects a Value start position', () => {
    const projection = project('value')
    try {
      expect(() =>
        projection.replace({ value: 'after', start: 0 as never })
      ).toThrowError(expect.objectContaining({ code: 'CALLER_ERROR' }))
      expect(projection.footage()).toBeUndefined()
    } finally {
      projection.destroy()
    }
  })

  it('preserves fixed Tuple content when replacement would exceed capacity', () => {
    const projection = new Projection({
      mode: 'tuple',
      authorID: 1,
      maxLength: 2,
    })
    try {
      projection.insert({ value: [1, 2], at: 0 })
      expect(() =>
        projection.replace({ value: [3, 4], start: 1, end: 2 })
      ).toThrowError(expect.objectContaining({ code: 'CALLER_ERROR' }))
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
      authorID: 1,
      maxLength: 2,
    })
    try {
      projection.insert({ value: [1, 2], at: 0 })
      projection.replace({ value: [3] })
      expect(projection.footage()).toEqual([3, undefined])
    } finally {
      projection.destroy()
    }
  })
})

function modes() {
  return ['map', 'list', 'text', 'tuple', 'value'] as const
}
function values() {
  return fc.array(fc.integer({ min: 0, max: 25 }), { maxLength: 12 })
}
function text(values: readonly number[]) {
  return values.map((value) => String.fromCharCode(65 + value)).join('')
}
function project(mode: Mode) {
  return new Projection<Mode, unknown, unknown>({ mode, authorID: 1 })
}
