import * as fc from 'fast-check'
import { describe, expect, expectTypeOf, it } from 'vitest'
import { Projection, type Mode } from '../../src/typescript/class.js'

describe.each(modes())('Projection.footage() in %s mode', (mode) => {
  it('returns the visible Footage after insertion and trusted hydration', () => {
    fc.assert(
      fc.property(contents(mode), (value) => {
        const projection = project(mode)
        let restored: ReturnType<typeof project> | undefined
        try {
          projection.insert({
            value,
            at: mode === 'map' ? 'key' : mode === 'value' ? undefined : 0,
          })
          expect(projection.footage()).toEqual(expected(mode, value))
          restored = new Projection({
            mode,
            authorID: 2,
            trustedSequence: projection.sequence(),
          })
          expect(restored.footage()).toEqual(expected(mode, value))
        } finally {
          restored?.destroy()
          projection.destroy()
        }
      }),
      { numRuns: 100 }
    )
  })

  it('returns the new value after replacement and an empty view after removal', () => {
    fc.assert(
      fc.property(contents(mode), contents(mode), (first, second) => {
        const projection = project(mode)
        try {
          projection.insert({
            value: first,
            at: mode === 'map' ? 'key' : mode === 'value' ? undefined : 0,
          })
          projection.replace({
            value: second,
            start: mode === 'map' ? 'key' : undefined,
          })
          expect(projection.footage()).toEqual(
            mode === 'tuple'
              ? [
                  ...(second as unknown[]),
                  ...Array(
                    Math.max(
                      0,
                      (first as unknown[]).length - (second as unknown[]).length
                    )
                  ).fill(undefined),
                ]
              : expected(mode, second)
          )
          projection.remove()
          expect(projection.footage()).toEqual(
            mode === 'text'
              ? ''
              : mode === 'value'
                ? undefined
                : mode === 'tuple'
                  ? Array(projection.length).fill(undefined)
                  : []
          )
        } finally {
          projection.destroy()
        }
      }),
      { numRuns: 100 }
    )
  })
})

describe('Projection.footage() List values', () => {
  it('reads Array elements when concat spreading is disabled', () => {
    const projection = new Projection<'list', number>({
      mode: 'list',
      authorID: 1,
    })
    const value = Object.assign([1, 2], { [Symbol.isConcatSpreadable]: false })
    try {
      projection.insert({ value, at: 0 })
      projection.insert({ value: [3, 4], at: 0 })
      expect(projection.footage()).toEqual([3, 4, 1, 2])
    } finally {
      projection.destroy()
    }
  })
})

describe('Projection.footage() mode restrictions', () => {
  it.each(['tuple', 'value'] as const)(
    'rejects an attachment flag in %s mode',
    (mode) => {
      const projection = project(mode)
      try {
        expect(() =>
          projection.footage({ withAttachments: true as never })
        ).toThrowError(expect.objectContaining({ code: 'CALLER_ERROR' }))
      } finally {
        projection.destroy()
      }
    }
  )

  it.each(['map', 'value'] as const)('rejects ranges in %s mode', (mode) => {
    const projection = project(mode)
    try {
      expect(() =>
        projection.footage({ inclusiveStart: 0 as never })
      ).toThrowError(expect.objectContaining({ code: 'CALLER_ERROR' }))
      expect(() =>
        projection.footage({ exclusiveEnd: 0 as never })
      ).toThrowError(expect.objectContaining({ code: 'CALLER_ERROR' }))
    } finally {
      projection.destroy()
    }
  })

  it.each(['list', 'text'] as const)(
    'returns unattached content as a single segment in %s mode',
    (mode) => {
      const projection = project(mode)
      const value = mode === 'text' ? 'abc' : ['a', 'b', 'c']
      try {
        projection.insert({ value, at: 0 })
        expect(projection.footage({ withAttachments: true })).toEqual([[value]])
      } finally {
        projection.destroy()
      }
    }
  )
})

describe('Projection.footage() attachment segments', () => {
  it('joins surviving Text fragments in attachment order', () => {
    const projection = new Projection<'text', never, string>({
        mode: 'text',
        authorID: 1,
      }),
      text = 'x'.repeat(10000)
    try {
      projection.insert({ value: text, at: 0, attachment: 'a' })
      projection.insert({ value: 'y', at: text.length, attachment: 'b' })
      projection.remove({ start: 1, end: text.length })
      expect(projection.footage({ withAttachments: true })).toEqual([
        ['x', 'a'],
        ['y', 'b'],
      ])
      const plain = projection.footage({ inclusiveStart: 0, exclusiveEnd: 1 })
      const attached = projection.footage({
        inclusiveStart: 0,
        exclusiveEnd: 1,
        withAttachments: true,
      })
      expectTypeOf(plain).toEqualTypeOf<string>()
      expectTypeOf(attached).toEqualTypeOf<
        ReadonlyArray<readonly [string, string?]>
      >()
      expect(plain).toBe('x')
      expect(attached).toEqual([['x', 'a']])
    } finally {
      projection.destroy()
    }
  })
})

describe.each(['list', 'text', 'tuple'] as const)(
  'Projection.footage() ranges in %s mode',
  (mode) => {
    it('reads named ranges, defaults omitted bounds and rejects bounds outside Footage', () => {
      fc.assert(
        fc.property(
          contents(mode),
          fc.nat(),
          fc.nat(),
          (value, first, second) => {
            const projection = project(mode)
            const input = value as string | unknown[]
            const start = first % (input.length + 1)
            const end = start + (second % (input.length - start + 1))
            try {
              projection.insert({ value: input, at: 0 })
              expect(
                projection.footage({ inclusiveStart: start, exclusiveEnd: end })
              ).toEqual(input.slice(start, end))
              expect(projection.footage({ exclusiveEnd: end })).toEqual(
                input.slice(0, end)
              )
              expect(projection.footage({ inclusiveStart: start })).toEqual(
                input.slice(start)
              )
              expect(() =>
                projection.footage({ exclusiveEnd: input.length + 1 })
              ).toThrowError(expect.objectContaining({ code: 'CALLER_ERROR' }))
            } finally {
              projection.destroy()
            }
          }
        ),
        { numRuns: 100 }
      )
    })

    it('returns an empty result without reading Frames', () => {
      const projection = project(mode)
      try {
        projection.insert({ value: mode === 'text' ? 'ab' : ['a', 'b'], at: 0 })
        expect(
          projection.footage({ inclusiveStart: 1, exclusiveEnd: 1 })
        ).toEqual(mode === 'text' ? '' : [])
        if (mode !== 'tuple')
          expect(
            projection.footage({
              inclusiveStart: 1,
              exclusiveEnd: 1,
              withAttachments: true,
            })
          ).toEqual([])
      } finally {
        projection.destroy()
      }
    })
  }
)

function modes() {
  return ['map', 'list', 'text', 'tuple', 'value'] as const
}
function contents(mode: Mode): fc.Arbitrary<unknown> {
  return mode === 'text'
    ? fc.string({ maxLength: 40 })
    : mode === 'list' || mode === 'tuple'
      ? fc.array(fc.jsonValue(), { minLength: 1, maxLength: 8 })
      : fc.jsonValue()
}
function project(mode: Mode) {
  return new Projection<Mode, unknown, unknown>({ mode, authorID: 1 })
}
function expected(mode: Mode, value: unknown): unknown {
  return mode === 'map' ? [value] : value
}
