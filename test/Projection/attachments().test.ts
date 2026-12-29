import * as fc from 'fast-check'
import { insertion } from '../.shared/cues.ts'
import { describe, expect, it } from 'vitest'
import {
  Projection,
  SequencerError,
  type Mode,
} from '../../src/typescript/class.js'

describe.each(['tuple', 'value'] as const)(
  'Projection.attachments() in %s mode',
  (mode) => {
    it('rejects every input because the mode has no attachments', () => {
      const projection = project(mode)
      try {
        fc.assert(
          fc.property(anyValue(), (params) => {
            expect(() => projection.attachments(params as never)).toThrow(
              SequencerError
            )
          }),
          { numRuns: 300 }
        )
      } finally {
        projection.destroy()
      }
    })
  }
)

describe.each(['list', 'text'] as const)(
  'Projection.attachments() in %s mode',
  (mode) => {
    it('returns the independently expected attachment ranges for random edits', () => {
      fc.assert(
        fc.property(segments(), (segments) => {
          const projection = project(mode, false),
            expected: unknown[] = []
          let position = 0
          try {
            for (const [size, attachment] of segments) {
              projection.insert({
                value:
                  mode === 'text' ? 'x'.repeat(size) : Array(size).fill('x'),
                at: position,
                attachment,
              })
              const last = expected.length - 3
              if (attachment !== undefined) {
                if (
                  last >= 0 &&
                  expected[last + 1] === position &&
                  Object.is(expected[last + 2], attachment)
                )
                  expected[last + 1] = position + size
                else expected.push(position, position + size, attachment)
              }
              position += size
            }
            expect(projection.attachments()).toEqual(expected)
            projection.remove()
            expect(projection.attachments()).toEqual([])
            expect(projection.sequence()).toHaveLength(3)
          } finally {
            projection.destroy()
          }
        }),
        { numRuns: 100 }
      )
    })

    it('inherits from the preceding Frame and from the first Frame at index zero', () => {
      const projection = project(mode, true)
      let restored: ReturnType<typeof project> | undefined
      try {
        projection.insert({
          value: mode === 'text' ? 'x' : ['x'],
          at: 0,
          attachment: 'bold',
        })
        projection.insert({ value: mode === 'text' ? 'a' : ['a'], at: 0 })
        projection.insert({
          value: mode === 'text' ? 'b' : ['b'],
          at: projection.length,
        })
        expect(projection.attachments()).toEqual([0, 3, 'bold'])
        restored = new Projection({
          mode,
          authorID: 2,
          trustedSequence: projection.sequence(),
        })
        restored.insert({
          value: mode === 'text' ? 'c' : ['c'],
          at: restored.length,
        })
        expect(restored.attachments()).toEqual([0, 4, 'bold'])
      } finally {
        restored?.destroy()
        projection.destroy()
      }
    })

    it('accepts precisely valid half-open ranges and ignores unrecognized parameter fields', () => {
      fc.assert(
        fc.property(
          fc.oneof(
            anyValue(),
            fc.record(
              {
                inclusiveStart: fc.oneof(
                  fc.integer({ min: -2, max: 6 }),
                  anyValue()
                ),
                exclusiveEnd: fc.oneof(
                  fc.integer({ min: -2, max: 6 }),
                  anyValue()
                ),
              },
              { requiredKeys: [] }
            )
          ),
          (params) => {
            const projection = project(mode, false)
            try {
              projection.insert({
                value: mode === 'text' ? 'xxxx' : ['x', 'x', 'x', 'x'],
                at: 0,
                attachment: 'a',
              })
              const { inclusiveStart, exclusiveEnd } = (params ?? {}) as {
                inclusiveStart?: unknown
                exclusiveEnd?: unknown
              }
              const valid =
                endpoint(inclusiveStart) &&
                endpoint(exclusiveEnd) &&
                ((inclusiveStart as number | undefined) ?? 0) <=
                  ((exclusiveEnd as number | undefined) ?? 4)
              const read = () => projection.attachments(params as never)
              if (valid)
                expect(read()).toEqual(
                  (inclusiveStart ?? 0) === (exclusiveEnd ?? 4)
                    ? []
                    : [inclusiveStart ?? 0, exclusiveEnd ?? 4, 'a']
                )
              else expect(read).toThrow(SequencerError)
            } finally {
              projection.destroy()
            }
          }
        ),
        { numRuns: 300 }
      )
    })
  }
)

describe('Projection.attachments() in dict mode', () => {
  it('returns only the current keys, without range metadata', () => {
    fc.assert(
      fc.property(
        fc.array(
          fc.tuple(fc.oneof(fc.string(), fc.integer()), fc.jsonValue()),
          { maxLength: 20 }
        ),
        (entries) => {
          const projection = project('map'),
            model = new Map(entries)
          try {
            for (const [key, value] of entries)
              projection.insert({ value, at: key })
            expect(new Set(projection.attachments())).toEqual(
              new Set(model.keys())
            )
            expect(
              new Map(
                projection.footage({ withAttachments: true }) as [
                  string | number,
                  unknown,
                ][]
              )
            ).toEqual(model)
          } finally {
            projection.destroy()
          }
        }
      ),
      { numRuns: 100 }
    )
  })
})

describe('Projection.attachments() validation', () => {
  it('rejects Dict positional range arguments', () => {
    const projection = project('map')
    try {
      expect(() =>
        projection.attachments({ inclusiveStart: 0 } as never)
      ).toThrowError(expect.objectContaining({ code: 'CALLER_ERROR' }))
      expect(() =>
        projection.attachments({ exclusiveEnd: 0 } as never)
      ).toThrowError(expect.objectContaining({ code: 'CALLER_ERROR' }))
    } finally {
      projection.destroy()
    }
  })

  it.each(['tuple', 'map', 'value'] as const)(
    'rejects an explicit attachment on %s edits',
    (mode) => {
      const projection = project(mode)
      try {
        expect(() =>
          projection.insert({
            value: mode === 'tuple' ? ['x'] : 'x',
            at: mode === 'value' ? undefined : 0,
            attachment: 'bold' as never,
          })
        ).toThrowError(expect.objectContaining({ code: 'CALLER_ERROR' }))
        expect(projection.length).toBe(0)
      } finally {
        projection.destroy()
      }
    }
  )

  it.each(['list', 'text'] as const)(
    'rejects a local attachment before mutating %s content',
    (mode) => {
      const projection = new Projection<Mode, unknown, unknown>({
        mode,
        authorID: 1,
        attachments: {
          validator: (value): value is string => typeof value === 'string',
        },
      })
      try {
        projection.insert({
          value: mode === 'text' ? 'x' : ['x'],
          at: 0,
          attachment: 'bold',
        })
        expect(() =>
          projection.replace({
            value: mode === 'text' ? 'y' : ['y'],
            start: 0,
            end: 1,
            attachment: 42,
          })
        ).toThrowError(
          expect.objectContaining({ code: 'ATTACHMENT_VALIDATION_FAILED' })
        )
        expect(projection.frame({ withAttachment: true })).toEqual([
          'x',
          'bold',
        ])
      } finally {
        projection.destroy()
      }
    }
  )

  it('rejects a Dict key through its application validator', () => {
    const projection = new Projection<'map', number>({
      mode: 'map',
      authorID: 1,
      attachments: {
        validator: (key): key is string => typeof key === 'string',
      },
    })
    try {
      expect(() => projection.insert({ value: 1, at: 42 })).toThrowError(
        expect.objectContaining({ code: 'ATTACHMENT_VALIDATION_FAILED' })
      )
      expect(projection.length).toBe(0)
    } finally {
      projection.destroy()
    }
  })
})

describe.each(['list', 'text'] as const)(
  'Projection attachment lifecycle in %s mode',
  (mode) => {
    it('keeps independently modeled attachments through partial edits, remote replay and snapshot copies', () => {
      fc.assert(
        fc.property(attachmentEdits(), fc.boolean(), (edits, inheritance) => {
          const source = new Projection<Mode, unknown, string>({
              mode,
              authorID: 1,
              attachments: { inheritance },
            }),
            receiver = new Projection<Mode, unknown, string>({
              mode,
              authorID: 2,
              trustedSequence: source.sequence(),
            }),
            packets: unknown[] = [],
            model: { value: string; attachment?: string }[] = []
          source.addEventListener('gossip', ({ detail }) =>
            packets.push(detail)
          )
          try {
            for (const edit of edits) {
              const at = edit.index % (model.length + 1),
                end = Math.min(model.length, at + edit.width),
                attachment =
                  edit.attachment ??
                  (inheritance
                    ? model[at ? at - 1 : 0]?.attachment
                    : undefined),
                values = edit.text.split(''),
                input = mode === 'text' ? edit.text : values,
                before = structuredClone(source.sequence())
              if (edit.kind === 0) {
                source.insert({ value: input, at, attachment: edit.attachment })
                model.splice(
                  at,
                  0,
                  ...values.map((value) => ({ value, attachment }))
                )
              } else if (edit.kind === 1) {
                source.replace({
                  value: input,
                  start: at,
                  end,
                  attachment: edit.attachment,
                })
                model.splice(
                  at,
                  end - at,
                  ...values.map((value) => ({ value, attachment }))
                )
              } else {
                source.remove({ start: at, end })
                model.splice(at, end - at)
              }
              for (const packet of packets.splice(0)) receiver.apply(packet)
              const expected =
                mode === 'text'
                  ? model.map((frame) => frame.value).join('')
                  : model.map((frame) => frame.value)
              expect(source.footage()).toEqual(expected)
              expect(receiver.footage()).toEqual(expected)
              for (let at = 0; at < model.length; ++at) {
                const { value, attachment } = model[at],
                  frame =
                    attachment === undefined ? [value] : [value, attachment]
                expect(source.frame({ at, withAttachment: true })).toEqual(
                  frame
                )
                expect(receiver.frame({ at, withAttachment: true })).toEqual(
                  frame
                )
              }
              expect(receiver.attachments()).toEqual(source.attachments())
              const restored = new Projection<Mode, unknown, string>({
                  mode,
                  authorID: 3,
                  trustedSequence: source.sequence(),
                }),
                previous = new Projection<Mode, unknown, string>({
                  mode,
                  authorID: 4,
                  trustedSequence: before,
                })
              try {
                expect(restored.footage({ withAttachments: true })).toEqual(
                  source.footage({ withAttachments: true })
                )
                expect(previous.sequence()[2]).toEqual(before[2])
              } finally {
                restored.destroy()
                previous.destroy()
              }
            }
          } finally {
            receiver.destroy()
            source.destroy()
          }
        }),
        { numRuns: 100 }
      )
    })
  }
)

describe('Projection attachment payload identity', () => {
  it('distinguishes negative and positive zero in grouped attachment pools', () => {
    const source = new Projection<'text', never, number>({
        mode: 'text',
        authorID: 1,
      }),
      target = new Projection<'text', never, number>({
        mode: 'text',
        authorID: 2,
        trustedSequence: source.sequence(),
      })
    source.addEventListener('gossip', ({ detail }) => target.apply(detail))
    try {
      source.group((edit) => {
        edit.insert({ value: 'a', at: 0, attachment: -0 })
        edit.insert({ value: 'b', at: 1, attachment: 0 })
      })
      expect(target.footage({ withAttachments: true })).toEqual([
        ['a', -0],
        ['b', 0],
      ])
      expect(
        Object.is(target.frame({ at: 0, withAttachment: true })[1], -0)
      ).toBe(true)
      expect(
        Object.is(target.frame({ at: 1, withAttachment: true })[1], 0)
      ).toBe(true)
    } finally {
      target.destroy()
      source.destroy()
    }
  })

  it('does not inherit from pending Footage when no Frame is visible', () => {
    const projection = new Projection<'text', never, string>({
      mode: 'text',
      authorID: 1,
      attachments: { inheritance: true },
    })
    try {
      projection.apply([
        projection.id,
        [insertion([999, 0, 1, 100, 0, 1]), 'pending', 'bold'],
      ])
      expect(projection.length).toBe(0)
      projection.insert({ value: 'x', at: 0 })
      expect(projection.frame({ withAttachment: true })).toEqual(['x'])
      expect(projection.attachments()).toEqual([])
    } finally {
      projection.destroy()
    }
  })
})

function anyValue(): fc.Arbitrary<unknown> {
  return fc.oneof(
    fc.anything(),
    fc.bigInt(),
    fc.constantFrom(undefined, null, Symbol(), () => {})
  )
}
function project(mode: Mode, inheritance?: boolean) {
  if (mode === 'list' || mode === 'text')
    return new Projection<Mode, unknown, unknown>({
      mode,
      authorID: 1,
      attachments: { inheritance },
    })
  return new Projection<Mode, unknown, unknown>({
    mode,
    authorID: 1,
  })
}
function segments() {
  return fc.array(
    fc.tuple(
      fc.integer({ min: 1, max: 5 }),
      fc.constantFrom(undefined, 0, 1, 'b', 'i')
    ),
    { maxLength: 12 }
  )
}
function endpoint(value: unknown): boolean {
  return (
    value === undefined ||
    (typeof value === 'number' &&
      Number.isInteger(value) &&
      value >= 0 &&
      value <= 4)
  )
}

function attachmentEdits() {
  return fc.array(
    fc.record({
      kind: fc.integer({ min: 0, max: 2 }),
      index: fc.nat(1000),
      width: fc.nat(6),
      text: fc
        .array(fc.constantFrom('a', 'b', 'c'), { minLength: 1, maxLength: 6 })
        .map((values) => values.join('')),
      attachment: fc.option(fc.constantFrom('bold', 'italic'), {
        nil: undefined,
      }),
    }),
    { minLength: 5, maxLength: 30 }
  )
}
