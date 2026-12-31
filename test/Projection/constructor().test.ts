import * as fc from 'fast-check'
import { describe, expect, it } from 'vitest'
import { Projection, SequencerError } from '../../src/typescript/class.js'

describe.each(modes())('Projection.constructor() in %s mode', (mode) => {
  it('initializes an empty Projection using only its mode', () => {
    const projection = new Projection({ mode })
    try {
      expect(projection.mode).toBe(mode)
      expect(projection.id).toMatch(/^[\w-]{32}$/)
      expect(projection.length).toBe(0)
      expect(projection.frame()).toBeUndefined()
    } finally {
      projection.destroy()
    }
  })

  it('does not execute application validators when loading trusted state', () => {
    const source = new Projection({ mode })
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
          expect(() => new Projection({ mode: value as never })).toThrow(
            SequencerError
          )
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

                maxLength: value as never,
              })
          ).toThrow(SequencerError)
      }),
      { numRuns: 200 }
    )
  })
})

describe('Projection.constructor() invalid options', () => {
  it.each([null, undefined, {}, {}])(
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
        () => new Projection({ mode, isValidFootage: 1 as never })
      ).toThrowError(expect.objectContaining({ code: 'CALLER_ERROR' }))
    }
  )

  it('accepts a custom Text Footage validator', () => {
    const projection = new Projection({
      mode: 'text',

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
        () => new Projection({ mode, attachments: {} } as never)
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

            attachments: attachments as never,
          })
      ).toThrowError(expect.objectContaining({ code: 'CALLER_ERROR' }))
    }
  )
})

function modes() {
  return ['map', 'list', 'text', 'tuple', 'value'] as const
}
