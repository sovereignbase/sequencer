import * as fc from 'fast-check'
import { describe, expect, it } from 'vitest'
import { Projection, type Mode } from '../../src/typescript/class.js'

describe('Projection.merge() before any incoming preparation', () => {
  it('rejects malformed state without requiring an earlier native input', () => {
    const projection = project('list'),
      violations: unknown[] = []
    projection.addEventListener('violation', ({ detail }) =>
      violations.push(detail)
    )
    try {
      projection.merge(null)
      expect(violations).toEqual([null])
      expect(projection.footage()).toEqual([])
    } finally {
      projection.destroy()
    }
  })
})

describe.each(modes())('Projection.merge() in %s mode', (mode) => {
  it('merges valid random snapshots and ignores duplicate snapshots', () => {
    fc.assert(
      fc.property(
        fc.array(fc.jsonValue(), { minLength: 1, maxLength: 10 }),
        (values) => {
          const source = project(mode),
            target = project(mode, source.sequence()),
            violations: unknown[] = []
          target.addEventListener('violation', (event) =>
            violations.push(event.detail)
          )
          try {
            for (const [index, value] of values.entries())
              source.insert({
                value: input(mode, value),
                at:
                  mode === 'map'
                    ? index
                    : mode === 'value'
                      ? undefined
                      : mode === 'tuple'
                        ? 0
                        : source.length,
              })
            const state = source.sequence()
            target.merge(state)
            target.merge(state)
            expect(violations).toEqual([])
            expect(view(target)).toEqual(view(source))
          } finally {
            target.destroy()
            source.destroy()
          }
        }
      ),
      { numRuns: 100 }
    )
  })

  it('rejects random malformed snapshots without changing state', () => {
    fc.assert(
      fc.property(
        fc
          .anything()
          .filter(
            (value) =>
              !Array.isArray(value) ||
              typeof value[0] !== 'string' ||
              value[0].length !== 32
          ),
        (invalid) => {
          const projection = project(mode),
            violations: unknown[] = []
          projection.addEventListener('violation', (event) =>
            violations.push(event.detail)
          )
          try {
            projection.insert({
              value: input(mode, 1),
              at: mode === 'map' ? 'key' : mode === 'value' ? undefined : 0,
            })
            const before = projection.footage()
            expect(() => projection.merge(invalid)).not.toThrow()
            expect(violations).toHaveLength(1)
            expect(violations[0]).toBe(invalid)
            expect(projection.footage()).toEqual(before)
          } finally {
            projection.destroy()
          }
        }
      ),
      { numRuns: 200 }
    )
  })
})

describe.each(['list', 'text'] as const)(
  'Projection.merge() lazy attachments in %s mode',
  (mode) => {
    it('preserves snapshot attachments without requiring local attachment options', () => {
      const source = new Projection<Mode, unknown, string>({
          mode,
          authorID: 1,
        }),
        receiver = new Projection<Mode, unknown, string>({
          mode,
          authorID: 2,
          trustedSequence: source.sequence(),
        })
      try {
        source.insert({
          value: mode === 'text' ? 'ab' : ['a', 'b'],
          at: 0,
          attachment: 'bold',
        })
        receiver.merge(source.sequence())
        expect(receiver.attachments()).toEqual([0, 2, 'bold'])
        expect(receiver.footage({ withAttachments: true })).toEqual([
          [mode === 'text' ? 'ab' : ['a', 'b'], 'bold'],
        ])
      } finally {
        receiver.destroy()
        source.destroy()
      }
    })
  }
)

describe('Projection.merge() fixed capacity', () => {
  it('rejects a mismatched Tuple capacity without replacing its current content', () => {
    const source = new Projection({ mode: 'tuple', authorID: 1, maxLength: 4 }),
      target = new Projection({ mode: 'tuple', authorID: 2, maxLength: 2 }),
      violations: unknown[] = []
    target.addEventListener('violation', ({ detail }) =>
      violations.push(detail)
    )
    try {
      target.insert({ value: ['original'], at: 0 })
      source.insert({ value: ['outside'], at: 3 })
      const snapshot = [target.id, ...source.sequence().slice(1)]
      target.merge(snapshot)
      expect(violations).toHaveLength(1)
      expect(violations[0]).toBe(snapshot)
      expect(target.footage()).toEqual(['original', undefined])
    } finally {
      target.destroy()
      source.destroy()
    }
  })
})

describe('Projection.merge() validator lifetime', () => {
  it('does not continue into a handle destroyed by the application predicate', () => {
    const source = new Projection<'list', number>({
        mode: 'list',
        authorID: 1,
      }),
      target = new Projection<'list', number>({
        mode: 'list',
        authorID: 2,
        trustedSequence: source.sequence(),
        isValidFootage(value, owner): value is number {
          owner.destroy()
          return typeof value === 'number'
        },
      })
    try {
      source.insert({ value: [1], at: 0 })
      expect(() => target.merge(source.sequence())).not.toThrow()
      expect(() => target.length).toThrowError(
        expect.objectContaining({ code: 'PROJECTION_DESTROYED' })
      )
    } finally {
      target.destroy()
      source.destroy()
    }
  })
})

function modes() {
  return ['map', 'list', 'text', 'tuple', 'value'] as const
}
function project(mode: Mode, trustedSequence?: unknown) {
  return new Projection<Mode, unknown, unknown>({
    mode,
    authorID: trustedSequence ? 2 : 1,
    trustedSequence,
  })
}
function input(mode: Mode, value: unknown): unknown {
  return mode === 'text'
    ? JSON.stringify(value)
    : mode === 'list' || mode === 'tuple'
      ? [value]
      : value
}
function view(p: ReturnType<typeof project>): unknown {
  return p.mode === 'map'
    ? new Map(
        p.footage({ withAttachments: true }) as [string | number, unknown][]
      )
    : p.footage()
}
