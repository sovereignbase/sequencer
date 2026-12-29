import * as fc from 'fast-check'
import { describe, expect, it } from 'vitest'
import {
  Projection,
  SequencerError,
  type Mode,
} from '../../src/typescript/class.js'

describe.each(modes())('Projection.insert() in %s mode', (mode) => {
  it('accepts exactly the generated Footage shapes supported by the mode', () => {
    fc.assert(
      fc.property(anyValue(), (value) => {
        const projection = project(mode)
        try {
          const edit = () =>
            projection.insert({
              value,
              at: mode === 'map' ? 'key' : mode === 'value' ? undefined : 0,
            })
          if (
            mode === 'text'
              ? typeof value === 'string'
              : mode === 'list' || mode === 'tuple'
                ? Array.isArray(value)
                : true
          ) {
            expect(edit).not.toThrow()
            expect(projection.footage()).toEqual(
              mode === 'map' ? [value] : value
            )
          } else {
            expect(edit).toThrow(SequencerError)
            expect(projection.length).toBe(0)
          }
        } finally {
          projection.destroy()
        }
      }),
      { numRuns: 300 }
    )
  })

  it('preserves application objects by reference', () => {
    if (mode === 'text') {
      const projection = project(mode)
      try {
        projection.insert({ value: '😀\0', at: 0 })
        expect(projection.footage()).toBe('😀\0')
      } finally {
        projection.destroy()
      }
      return
    }
    const projection = project(mode),
      value = {
        file: ['a', 'b'],
        toString() {
          throw new Error('opaque')
        },
      }
    try {
      projection.insert({
        value: mode === 'list' || mode === 'tuple' ? [value] : value,
        at: mode === 'map' ? 'key' : mode === 'value' ? undefined : 0,
      })
      expect(projection.frame(mode === 'map' ? { at: 'key' } : undefined)).toBe(
        value
      )
    } finally {
      projection.destroy()
    }
  })
})

describe('Projection.insert() dictionary keys', () => {
  it('keeps numeric and string keys distinct and normalizes negative zero', () => {
    const projection = new Projection<'map', number>({
      mode: 'map',
      authorID: 1,
    })
    try {
      projection.insert({ value: 10, at: 1 })
      projection.insert({ value: 20, at: '1' })
      projection.insert({ value: 30, at: -0 })
      expect(projection.length).toBe(3)
      expect(projection.frame({ at: 1 })).toBe(10)
      expect(projection.frame({ at: '1' })).toBe(20)
      expect(projection.frame({ at: 0, withAttachment: true })).toEqual([0, 30])
      expect(projection.attachments().some((key) => Object.is(key, -0))).toBe(
        false
      )
    } finally {
      projection.destroy()
    }
  })
})

describe('Projection.insert() invalid positions', () => {
  it.each(['list', 'text', 'tuple'] as const)(
    'rejects invalid insertion boundaries in %s mode',
    (mode) => {
      const projection = project(mode)
      try {
        fc.assert(
          fc.property(
            fc.oneof(
              fc.integer({ min: -100, max: -1 }),
              fc.integer({ min: 1, max: 100 }),
              fc.constantFrom(NaN, Infinity, 0x100000000, 0.5, '0', undefined)
            ),
            (at) => {
              if (
                mode === 'tuple' &&
                typeof at === 'number' &&
                Number.isInteger(at) &&
                at >= 0 &&
                at < 0xffffffff
              )
                return
              expect(() =>
                projection.insert({
                  value: mode === 'text' ? 'x' : ['x'],
                  at: at as never,
                })
              ).toThrowError(expect.objectContaining({ code: 'CALLER_ERROR' }))
              expect(projection.length).toBe(0)
            }
          )
        )
      } finally {
        projection.destroy()
      }
    }
  )

  it('rejects writes beyond fixed Tuple capacity without growing the extent', () => {
    const projection = new Projection({
      mode: 'tuple',
      authorID: 1,
      maxLength: 2,
    })
    try {
      expect(() => projection.insert({ value: [1, 2], at: 1 })).toThrowError(
        expect.objectContaining({ code: 'CALLER_ERROR' })
      )
      expect(projection.footage()).toEqual([undefined, undefined])
    } finally {
      projection.destroy()
    }
  })

  it('rejects an insertion position in Value mode', () => {
    const projection = project('value')
    try {
      expect(() =>
        projection.insert({ value: 'x', at: 0 as never })
      ).toThrowError(expect.objectContaining({ code: 'CALLER_ERROR' }))
      expect(projection.length).toBe(0)
    } finally {
      projection.destroy()
    }
  })
})

describe('Projection.insert() validation side effects', () => {
  it('rejects a non-array input in a fixed Tuple', () => {
    const projection = new Projection({
      mode: 'tuple',
      authorID: 1,
      maxLength: 2,
    })
    try {
      expect(() =>
        projection.insert({ value: 'bad' as never, at: 0 })
      ).toThrowError(expect.objectContaining({ code: 'CALLER_ERROR' }))
      expect(projection.footage()).toEqual([undefined, undefined])
    } finally {
      projection.destroy()
    }
  })

  it('does not author through a handle destroyed by the application predicate', () => {
    const projection = new Projection<'list', number>({
      mode: 'list',
      authorID: 1,
      isValidFootage(value, owner): value is number {
        owner.destroy()
        return typeof value === 'number'
      },
    })
    expect(() => projection.insert({ value: [1], at: 0 })).toThrowError(
      expect.objectContaining({ code: 'PROJECTION_DESTROYED' })
    )
    expect(() => projection.length).toThrowError(
      expect.objectContaining({ code: 'PROJECTION_DESTROYED' })
    )
    expect(() => projection.destroy()).not.toThrow()
  })
})

function modes() {
  return ['map', 'list', 'text', 'tuple', 'value'] as const
}
function anyValue(): fc.Arbitrary<unknown> {
  return fc.oneof(
    fc.anything(),
    fc.bigInt(),
    fc.constantFrom(undefined, null, Symbol(), () => {})
  )
}
function project(mode: Mode) {
  return new Projection<Mode, unknown, unknown>({ mode, authorID: 1 })
}
