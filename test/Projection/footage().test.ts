import fc from 'fast-check'
import { describe, expect, it } from 'vitest'
import { Projection, type Mode } from '../../src/typescript/class.js'

describe.each(modes())('Projection.footage() in %s mode', (mode) => {
  it('returns the visible Footage after insertion and trusted hydration', () => {
    fc.assert(
      fc.property(contents(mode), (value) => {
        const projection = create(mode)
        let restored: ReturnType<typeof create> | undefined
        try {
          projection.insert(
            value,
            mode === 'dict' ? 'key' : mode === 'value' ? undefined : 0
          )
          expect(projection.footage()).toEqual(expected(mode, value))
          restored = new Projection({
            mode,
            actorID: 2,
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
        const projection = create(mode)
        try {
          projection.insert(
            first,
            mode === 'dict' ? 'key' : mode === 'value' ? undefined : 0
          )
          projection.replace(second, mode === 'dict' ? 'key' : undefined)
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

describe('Projection.footage() mode restrictions', () => {
  it.each(['tuple', 'value'] as const)(
    'rejects an attachment flag in %s mode',
    (mode) => {
      const projection = create(mode)
      try {
        expect(() =>
          projection.footage(undefined, undefined, true as never)
        ).toThrowError(expect.objectContaining({ code: 'CALLER_ERROR' }))
      } finally {
        projection.destroy()
      }
    }
  )

  it.each(['dict', 'value'] as const)(
    'rejects positional ranges in %s mode',
    (mode) => {
      const projection = create(mode)
      try {
        expect(() => projection.footage(0 as never)).toThrowError(
          expect.objectContaining({ code: 'CALLER_ERROR' })
        )
        expect(() => projection.footage(undefined, 0 as never)).toThrowError(
          expect.objectContaining({ code: 'CALLER_ERROR' })
        )
      } finally {
        projection.destroy()
      }
    }
  )

  it.each(['list', 'text'] as const)(
    'returns unattached content as a single segment in %s mode',
    (mode) => {
      const projection = create(mode)
      const value = mode === 'text' ? 'abc' : ['a', 'b', 'c']
      try {
        projection.insert(value, 0)
        expect(projection.footage(undefined, undefined, true)).toEqual([
          [value],
        ])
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
        actorID: 1,
      }),
      text = 'x'.repeat(10000)
    try {
      projection.insert(text, 0, 'a')
      projection.insert('y', text.length, 'b')
      projection.remove(1, text.length)
      expect(projection.footage(undefined, undefined, true)).toEqual([
        ['x', 'a'],
        ['y', 'b'],
      ])
      expect(projection.footage(0, 1, true)).toEqual([['x', 'a']])
    } finally {
      projection.destroy()
    }
  })
})

describe.each(['list', 'text', 'tuple'] as const)(
  'Projection.footage() empty ranges in %s mode',
  (mode) => {
    it('returns an empty result without reading Frames', () => {
      const projection = create(mode)
      try {
        projection.insert(mode === 'text' ? 'ab' : ['a', 'b'], 0)
        expect(projection.footage(1, 1)).toEqual(mode === 'text' ? '' : [])
        if (mode !== 'tuple') expect(projection.footage(1, 1, true)).toEqual([])
      } finally {
        projection.destroy()
      }
    })
  }
)

function modes() {
  return ['dict', 'list', 'text', 'tuple', 'value'] as const
}
function contents(mode: Mode): fc.Arbitrary<unknown> {
  return mode === 'text'
    ? fc.string({ maxLength: 40 })
    : mode === 'list' || mode === 'tuple'
      ? fc.array(fc.jsonValue(), { minLength: 1, maxLength: 8 })
      : fc.jsonValue()
}
function create(mode: Mode) {
  return new Projection<Mode, unknown, unknown>({ mode, actorID: 1 })
}
function expected(mode: Mode, value: unknown): unknown {
  return mode === 'dict' ? [value] : value
}
