import * as fc from 'fast-check'
import { describe, expect, it } from 'vitest'
import {
  Projection,
  SequencerError,
  type Mode,
} from '../../src/typescript/class.js'

describe.each(modes())('Projection.remove() in %s mode', (mode) => {
  it('removes exactly the selected range, key or scalar value', () => {
    fc.assert(
      fc.property(
        fc.array(fc.integer({ min: 0, max: 25 }), {
          minLength: 1,
          maxLength: 12,
        }),
        fc.nat(12),
        fc.nat(12),
        (values, a, b) => {
          const projection = project(mode),
            start = Math.min(a, b, values.length),
            end = Math.min(Math.max(a, b), values.length)
          try {
            populate(projection, values)
            if (mode === 'map') {
              projection.remove({ start })
              const expected = new Map(values.map((value, key) => [key, value]))
              expected.delete(start)
              expect(
                new Map(
                  projection.footage({ withAttachments: true }) as [
                    number,
                    number,
                  ][]
                )
              ).toEqual(expected)
            } else if (mode === 'value') {
              projection.remove()
              expect(projection.footage()).toBeUndefined()
              expect(projection.length).toBe(0)
            } else {
              projection.remove({ start, end })
              const expected =
                mode === 'tuple'
                  ? values.map((value, index) =>
                      index >= start && index < end ? undefined : value
                    )
                  : [...values.slice(0, start), ...values.slice(end)]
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

  it('clears the whole Projection when no selector is supplied', () => {
    const projection = project(mode)
    try {
      populate(projection, [1, 2, 3])
      projection.remove()
      expect(projection.footage()).toEqual(
        mode === 'text'
          ? ''
          : mode === 'value'
            ? undefined
            : mode === 'tuple'
              ? [undefined, undefined, undefined]
              : []
      )
    } finally {
      projection.destroy()
    }
  })

  it('rejects invalid selectors before changing content', () => {
    const projection = project(mode)
    try {
      populate(projection, [1, 2, 3])
      const before = projection.footage()
      fc.assert(
        fc.property(
          fc.oneof(
            fc.anything(),
            fc.double(),
            fc.constantFrom(NaN, Infinity, Symbol())
          ),
          (selector) => {
            const valid =
              selector === undefined ||
              (mode === 'map'
                ? typeof selector === 'string' ||
                  (typeof selector === 'number' && Number.isFinite(selector))
                : mode === 'value'
                  ? false
                  : typeof selector === 'number' &&
                    Number.isInteger(selector) &&
                    selector >= 0 &&
                    selector <= 3)
            if (!valid) {
              expect(() =>
                projection.remove({ start: selector as never })
              ).toThrow(SequencerError)
              expect(projection.footage()).toEqual(before)
            }
          }
        ),
        { numRuns: 200 }
      )
    } finally {
      projection.destroy()
    }
  })
})

describe('Projection.remove() Dict range restrictions', () => {
  it('rejects a range end instead of treating a dictionary key as a position', () => {
    const projection = project('map')
    try {
      projection.insert({ value: 'x', at: 'key' })
      expect(() =>
        projection.remove({ start: 'key', end: 1 as never })
      ).toThrowError(expect.objectContaining({ code: 'CALLER_ERROR' }))
      expect(projection.frame({ at: 'key' })).toBe('x')
    } finally {
      projection.destroy()
    }
  })
})

function modes() {
  return ['map', 'list', 'text', 'tuple', 'value'] as const
}
function project(mode: Mode) {
  return new Projection<Mode, unknown, unknown>({ mode, authorID: 1 })
}
function text(values: readonly number[]) {
  return values.map((value) => String.fromCharCode(65 + value)).join('')
}
function populate(p: ReturnType<typeof project>, values: number[]) {
  if (p.mode === 'map')
    for (const [key, value] of values.entries()) p.insert({ value, at: key })
  else
    p.insert({
      value: p.mode === 'text' ? text(values) : values,
      at: p.mode === 'value' ? undefined : 0,
    })
}
