import * as fc from 'fast-check'
import { insertion } from '../.shared/cues.ts'
import { describe, expect, it } from 'vitest'
import {
  Projection,
  SequencerError,
  type Mode,
} from '../../src/typescript/class.js'

describe.each(modes())('Projection.frame() in %s mode', (mode) => {
  it('reads index zero when parameters are omitted', () => {
    const projection = project(mode)
    try {
      projection.insert({
        value:
          mode === 'text'
            ? 'xy'
            : mode === 'list' || mode === 'tuple'
              ? ['x', 'y']
              : 'x',
        at: mode === 'value' ? undefined : 0,
      })
      expect(projection.frame()).toBe('x')
      expect(projection.frame({ at: 0 })).toBe('x')
    } finally {
      projection.destroy()
    }
  })

  it('accepts valid random positions and rejects invalid positions', () => {
    fc.assert(
      fc.property(anyValue(), (at) => {
        const projection = project(mode)
        try {
          projection.insert({
            value:
              mode === 'text'
                ? 'xy'
                : mode === 'list' || mode === 'tuple'
                  ? ['x', 'y']
                  : 'x',
            at: mode === 'value' ? undefined : 0,
          })
          const valid =
            at === undefined ||
            (mode === 'map'
              ? typeof at === 'string' ||
                (typeof at === 'number' && Number.isFinite(at))
              : typeof at === 'number' &&
                Number.isInteger(at) &&
                at >= 0 &&
                at < (mode === 'value' ? 1 : 2))
          const read = () => projection.frame({ at: at as never })
          if (valid) expect(read).not.toThrow()
          else expect(read).toThrow(SequencerError)
        } finally {
          projection.destroy()
        }
      }),
      { numRuns: 300 }
    )
  })

  it('returns an attachment only when requested and supported', () => {
    const projection = project(mode, true)
    try {
      projection.insert({
        value:
          mode === 'text'
            ? 'x'
            : mode === 'list' || mode === 'tuple'
              ? ['x']
              : 'x',
        at: mode === 'value' ? undefined : 0,
        attachment: mode === 'list' || mode === 'text' ? 'bold' : undefined,
      })
      expect(projection.frame()).toBe('x')
      if (mode === 'tuple' || mode === 'value')
        expect(() => projection.frame({ withAttachment: true })).toThrow(
          SequencerError
        )
      else
        expect(projection.frame({ withAttachment: true })).toEqual(
          mode === 'map' ? [0, 'x'] : ['x', 'bold']
        )
    } finally {
      projection.destroy()
    }
  })
})

describe('Projection.frame() attachment flags', () => {
  it.each(['list', 'text', 'map'] as const)(
    'rejects non-boolean flags in %s mode',
    (mode) => {
      const projection = project(mode)
      try {
        fc.assert(
          fc.property(
            anyValue().filter(
              (value) => value !== undefined && typeof value !== 'boolean'
            ),
            (flag) => {
              expect(() =>
                projection.frame({ withAttachment: flag as never })
              ).toThrowError(expect.objectContaining({ code: 'CALLER_ERROR' }))
            }
          )
        )
      } finally {
        projection.destroy()
      }
    }
  )
})

describe('Projection.frame() absent Dict entries', () => {
  it('returns the requested key with an absent value only when attachments are requested', () => {
    const projection = project('map')
    try {
      expect(projection.frame({ at: 'missing', withAttachment: true })).toEqual(
        ['missing', undefined]
      )
    } finally {
      projection.destroy()
    }
  })
})

describe('Projection.frame() missing Text Footage', () => {
  it.each([undefined, '', 'x'])(
    'reads NUL placeholders consistently before and after snapshot hydration, source=%s',
    (value) => {
      const projection = new Projection<'text', never, string>({
          mode: 'text',
          authorID: 1,
        }),
        changes: unknown[] = []
      let restored: Projection<'text', never, string> | undefined
      projection.addEventListener('change', ({ detail }) =>
        changes.push(detail)
      )
      try {
        projection.apply([
          projection.id,
          [insertion([0, 0, 0, 100, 0, 4]), value, 'bold'],
        ])
        const expected = (value ?? '').padEnd(4, '\0')
        expect(projection.footage()).toBe(expected)
        expect(projection.footage({ withAttachments: true })).toEqual([
          [expected, 'bold'],
        ])
        expect(changes).toEqual([[[0, 0, expected, 'bold']]])
        for (let at = 0; at < 4; ++at)
          expect(projection.frame({ at })).toBe(expected[at])
        restored = new Projection({
          mode: 'text',
          authorID: 2,
          trustedSequence: projection.sequence(),
        })
        for (let at = 0; at < 4; ++at)
          expect(restored.frame({ at })).toBe(projection.frame({ at }))
      } finally {
        restored?.destroy()
        projection.destroy()
      }
    }
  )
})

function modes() {
  return ['map', 'list', 'text', 'tuple', 'value'] as const
}
function anyValue(): fc.Arbitrary<unknown> {
  return fc.oneof(
    fc.anything(),
    fc.double(),
    fc.integer({ min: -5, max: 5 }),
    fc.constantFrom(undefined, null, Symbol(), () => {})
  )
}
function project(mode: Mode, attachments = false) {
  return new Projection<Mode, unknown, unknown>({
    mode,
    authorID: 1,
    ...(attachments && (mode === 'list' || mode === 'text')
      ? { attachments: {} }
      : {}),
  })
}
