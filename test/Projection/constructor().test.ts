import * as fc from 'fast-check'
import { describe, expect, it } from 'vitest'
import { Projection, SequencerError } from '../../src/typescript/class.js'

describe.each(modes())('Projection.constructor() in %s mode', (mode) => {
  it('accepts random uint32 author identifiers and initializes an empty Projection', () => {
    fc.assert(
      fc.property(fc.integer({ min: 0, max: 0xffffffff }), (authorID) => {
        const projection = new Projection({ mode, authorID })
        try {
          expect(projection.mode).toBe(mode)
          expect(projection.id).toMatch(/^[\w-]{32}$/)
          expect(projection.length).toBe(0)
          expect(projection.frame()).toBeUndefined()
        } finally {
          projection.destroy()
        }
      }),
      { numRuns: 100 }
    )
  })

  it('rejects every generated author identifier outside uint32', () => {
    fc.assert(
      fc.property(invalidAuthor(), (authorID) => {
        expect(
          () => new Projection({ mode, authorID: authorID as never })
        ).toThrow(SequencerError)
      }),
      { numRuns: 200 }
    )
  })

  it('does not execute application validators when loading trusted state', () => {
    const source = new Projection({ mode, authorID: 1 })
    let restored: Projection | undefined
    function reject(): never {
      throw new Error('trusted data was revalidated')
    }
    try {
      source.insert({
        value:
          mode === 'list' || mode === 'tuple' ? [1] : mode === 'text' ? '1' : 1,
        at: mode === 'map' ? 'key' : mode === 'value' ? undefined : 0,
      })
      restored = new Projection({
        mode,
        authorID: 2,
        trustedSequence: source.sequence(),
        isValidFootage: reject,
      })
      expect(restored.id).toBe(source.id)
      expect(restored.footage()).toEqual(source.footage())
    } finally {
      restored?.destroy()
      source.destroy()
    }
  })
})

describe('Projection.constructor() configuration', () => {
  it('rejects unsupported modes and invalid timeout or capacity values', () => {
    fc.assert(
      fc.property(fc.anything(), (value) => {
        if (!modes().includes(value as never))
          expect(
            () => new Projection({ mode: value as never, authorID: 1 })
          ).toThrow(SequencerError)
        if (
          value !== undefined &&
          (typeof value !== 'number' ||
            !Number.isSafeInteger(value) ||
            value <= 0)
        )
          expect(
            () =>
              new Projection({
                mode: 'list',
                authorID: 1,
                batchFor: value as never,
              })
          ).toThrow(SequencerError)
        if (
          value !== undefined &&
          (typeof value !== 'number' ||
            !Number.isInteger(value) ||
            value < 0 ||
            value >= 0xffffffff)
        )
          expect(
            () =>
              new Projection({
                mode: 'tuple',
                authorID: 1,
                maxLength: value as never,
              })
          ).toThrow(SequencerError)
      }),
      { numRuns: 200 }
    )
  })
})

describe('Projection.constructor() invalid options', () => {
  it.each([null, undefined, {}, { authorID: 1 }])(
    'rejects incomplete configuration %s',
    (config) => {
      expect(() => new Projection(config as never)).toThrowError(
        expect.objectContaining({ code: 'CALLER_ERROR' })
      )
    }
  )

  it.each(modes())(
    'rejects a non-function Footage validator in %s mode',
    (mode) => {
      expect(
        () => new Projection({ mode, authorID: 1, isValidFootage: 1 as never })
      ).toThrowError(expect.objectContaining({ code: 'CALLER_ERROR' }))
    }
  )

  it('accepts a custom Text Footage validator', () => {
    const projection = new Projection({
      mode: 'text',
      authorID: 1,
      isValidFootage: (value) => /^[a-z]*$/.test(value),
    })
    try {
      projection.insert({ value: 'abc', at: 0 })
      expect(projection.footage()).toBe('abc')
    } finally {
      projection.destroy()
    }
  })

  it.each(['tuple', 'value'] as const)(
    'rejects attachment options in %s mode',
    (mode) => {
      expect(
        () => new Projection({ mode, authorID: 1, attachments: {} } as never)
      ).toThrowError(expect.objectContaining({ code: 'CALLER_ERROR' }))
    }
  )

  it.each([null, 1, { validator: 1 }, { inheritance: 1 }])(
    'rejects malformed attachment options %s',
    (attachments) => {
      expect(
        () =>
          new Projection({
            mode: 'list',
            authorID: 1,
            attachments: attachments as never,
          })
      ).toThrowError(expect.objectContaining({ code: 'CALLER_ERROR' }))
    }
  )
})

function modes() {
  return ['map', 'list', 'text', 'tuple', 'value'] as const
}
function invalidAuthor(): fc.Arbitrary<unknown> {
  return fc
    .oneof(
      fc.anything(),
      fc.bigInt(),
      fc.constantFrom(
        NaN,
        Infinity,
        -Infinity,
        -1,
        0x100000000,
        0.1,
        null,
        undefined
      )
    )
    .filter(
      (value) =>
        typeof value !== 'number' ||
        !Number.isInteger(value) ||
        value < 0 ||
        value > 0xffffffff
    )
}
