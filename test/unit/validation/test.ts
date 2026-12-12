/** Application predicates reject local edits and ignore complete external operations. */
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import {
  Projection,
  SequencerError,
  type Validation,
  type TupleValidation,
} from '../../../src/typescript/class.ts'

const instances: Projection<any, any>[] = []
function projection(
  validation?: TupleValidation<string, string>,
  tuple = false,
  snapshot?: unknown,
  inherited = false,
  enabled = true
) {
  const p = new Projection<string, string>(
    instances.length + 1,
    snapshot,
    { enabled: tuple, maxLength: tuple ? 8 : undefined },
    true,
    { enabled, inherited },
    validation as Validation<string, string>
  )
  instances.push(p)
  return p
}
afterEach(() => {
  for (const p of instances.splice(0)) p.destroy()
})

describe('Application validation', () => {
  it('preserves edits authored inside a Footage predicate', () => {
    let nested = false
    const p = projection(
      {
        footage() {
          if (!nested) {
            nested = true
            p.insert(['nested'], 0)
          }
          return true
        },
      },
      false,
      undefined,
      false,
      false
    )
    p.insert(['outer'], 0)
    expect(p.values()).toEqual(['outer', 'nested'])
  })

  it('types ordinary predicates by value and tuple predicates by stable index', () => {
    instances.push(
      new Projection<string, string>(
        1,
        undefined,
        undefined,
        undefined,
        undefined,
        {
          footage(value) {
            expectTypeOf(value).toEqualTypeOf<string>()
            return true
          },
          attachment(value) {
            expectTypeOf(value).toEqualTypeOf<string>()
            return true
          },
        }
      )
    )
    instances.push(
      new Projection<string, string>(
        2,
        undefined,
        { enabled: true },
        undefined,
        undefined,
        {
          footage(value, index) {
            expectTypeOf(value).toEqualTypeOf<string>()
            expectTypeOf(index).toEqualTypeOf<number>()
            return true
          },
          attachment(value, index) {
            expectTypeOf(value).toEqualTypeOf<string>()
            expectTypeOf(index).toEqualTypeOf<number>()
            return true
          },
        }
      )
    )
  })

  for (const tuple of [false, true])
    for (const binary of [false, true]) {
      const mode = `${tuple ? 'tuple' : 'sequence'}, ${binary ? 'byte' : 'numeric'} words`
      it(`rejects complete local edits before mutation (${mode})`, () => {
        const p = projection(
          {
            footage: (value) => value !== '!',
            attachment: (value) => value !== 'bad',
          },
          tuple
        )
        p.insert('abc', 0, binary, 'A')
        const before = p.sequence()
        expect(() => p.insert('x!', 0, binary)).toThrowError(
          expect.objectContaining({ code: 'FOOTAGE_VALIDATION_FAILED' })
        )
        expect(() => p.replace('!', 0, 1, binary)).toThrowError(
          expect.objectContaining({ code: 'FOOTAGE_VALIDATION_FAILED' })
        )
        expect(() => p.replace('x', 0, 0, binary, 'bad')).toThrowError(
          expect.objectContaining({ code: 'ATTACHMENT_VALIDATION_FAILED' })
        )
        expect(p.sequence()).toEqual(before)
        expect(() =>
          p.batch((edit) => {
            edit.insert('d', 3, 'A')
            edit.replace('!', 0, 1)
          })
        ).toThrow(SequencerError)
        expect(p.values(0, 3, true)).toBe('abcd')
      })

      it(`ignores a rejected Insertion and accepts other Gossip (${mode})`, () => {
        const source = projection(undefined, tuple),
          target = projection({ footage: (value) => value !== '!' }, tuple)
        const invalid = source.insert('!', 0, binary)
        const writer = projection(undefined, tuple)
        const valid = writer.insert('a', tuple ? 4 : 0, binary)
        target.apply([...invalid, ...valid])
        expect(target.value(tuple ? 4 : 0)).toBe('a')
        expect(target.values()).not.toContain('!')
        expect(target.apply(invalid)).toEqual([[]])
      })

      it(`rejects external snapshots atomically while trusting constructor input (${mode})`, () => {
        const source = projection(undefined, tuple)
        source.insert('a!', tuple ? 2 : 0, binary, 'A')
        const snapshot = source.sequence(true, binary)
        const predicate = vi.fn((value: string) => value !== '!')
        const trusted = projection({ footage: predicate }, tuple, snapshot)
        expect(predicate).not.toHaveBeenCalled()
        expect(trusted.value(tuple ? 3 : 1)).toBe('!')
        const target = projection({ footage: predicate }, tuple)
        const before = target.sequence()
        expect(target.merge(snapshot)).toEqual([[]])
        expect(target.sequence()).toEqual(before)
      })
    }

  for (const tuple of [false, true]) {
    it(`ignores an entire packed batch, including its removals (${tuple ? 'tuple' : 'sequence'})`, () => {
      const source = projection(undefined, tuple),
        target = projection({ footage: (value) => value !== '!' }, tuple)
      target.apply(source.insert('abc', 0, true, 'A'))
      const before = target.sequence()
      const packet = source.batch((edit) => {
        edit.remove(0, 0)
        edit.insert('x!', tuple ? 4 : 0, 'A')
      })
      expect(target.apply(packet)).toEqual([[]])
      expect(target.sequence()).toEqual(before)
    })
  }

  it('checks tuple indices in packed edits and snapshots, including empty registers', () => {
    const calls: Array<[string, number]> = []
    const validation: TupleValidation<string, string> = {
      footage(value, index) {
        calls.push([value, index])
        return index !== 6
      },
      attachment: (value, index) => value === `A${index}`,
    }
    const source = projection(undefined, true),
      target = projection(validation, true)
    const packet = source.batch((edit) => {
      edit.insert('a', 4, 'A4')
      edit.insert('b', 1, 'A1')
    })
    target.apply(packet)
    expect(calls).toEqual([
      ['a', 4],
      ['b', 1],
    ])
    expect(target.value(4)).toBe('a')
    expect(target.value(1)).toBe('b')
    calls.length = 0
    const other = projection(validation, true)
    other.merge(source.sequence(true, true))
    expect(calls).toEqual(
      expect.arrayContaining([
        ['a', 4],
        ['b', 1],
      ])
    )
    expect(other.value(4)).toBe('a')
    expect(() => target.insert('x', 6)).toThrow(SequencerError)
    expect(target.apply(source.insert('x', 6, true, 'A6'))).toEqual([[]])
  })

  it('skips absent Footage and attachments, including retained snapshot gaps', () => {
    for (const tuple of [false, true])
      for (const binary of [false, true]) {
        const footage = vi.fn(() => true),
          attachment = vi.fn(() => true),
          source = projection(undefined, tuple)
        source.insert('abc', 0)
        const snapshot = source.sequence(false, binary),
          sparse = [snapshot[0], ['a', undefined, 'c']],
          local = projection({ footage, attachment }, tuple)
        local.insert([undefined as unknown as string], 0)
        expect(footage).not.toHaveBeenCalled()
        const target = projection({ footage, attachment }, tuple)
        target.merge(sparse)
        expect(footage.mock.calls).toEqual(
          tuple
            ? [
                ['a', 0],
                ['c', 2],
              ]
            : [['a'], ['c']]
        )
        expect(attachment).not.toHaveBeenCalled()
        expect(target.value(0)).toBe('a')
        expect(target.value(1)).toBeUndefined()
        expect(target.value(2)).toBe('c')
      }
  })

  it('validates inherited attachments and passes ordinary predicates one argument', () => {
    let allowed = true
    const footage = vi.fn(() => true),
      attachment = vi.fn(() => allowed)
    const p = projection({ footage, attachment }, false, undefined, true)
    p.insert('ab', 0, false, 'A')
    expect(footage.mock.calls).toEqual([['a'], ['b']])
    expect(attachment.mock.calls).toEqual([['A']])
    p.replace('ab')
    allowed = false
    expect(() => p.insert('c', 2)).toThrowError(
      expect.objectContaining({ code: 'ATTACHMENT_VALIDATION_FAILED' })
    )
    expect(() => p.insert('c', 0)).toThrow(SequencerError)
    expect(p.values(undefined, undefined, true)).toBe('ab')
  })

  it('scopes unexpected local predicate errors and ignores them remotely', () => {
    const cause = new Error('predicate')
    const target = projection({
      footage() {
        throw cause
      },
    })
    expect(() => target.insert('x', 0)).toThrowError(
      expect.objectContaining({
        code: 'UNKNOWN_ERROR',
        cause,
        message: expect.stringContaining('Projection.insert()'),
      })
    )
    const source = projection()
    expect(target.apply(source.insert('a', 0, true))).toEqual([[]])
    expect(target.merge(source.sequence(true, true))).toEqual([[]])
  })

  it('rejects attachment payloads in individual edits, packed batches and snapshots', () => {
    for (const tuple of [false, true])
      for (const binary of [false, true]) {
        const source = projection(undefined, tuple)
        const target = projection(
          { attachment: (value) => value !== 'bad' },
          tuple
        )
        expect(target.apply(source.insert('a', 0, binary, 'bad'))).toEqual([[]])
        const packet = source.batch((edit) => {
          edit.insert('b', 1, 'A')
          edit.insert('c', 2, 'bad')
        })
        expect(target.apply(packet)).toEqual([[]])
        expect(target.merge(source.sequence(true, binary))).toEqual([[]])
        expect(target.value(0)).toBeUndefined()
        expect(target.value(1)).toBeUndefined()
      }
  })

  it('retains indexed validation when tuple configuration comes from a trusted Sequence', () => {
    const source = projection(undefined, true)
    source.insert('a', 4, true)
    const indices: number[] = []
    const target = new Projection<string, string>(
      99,
      source.sequence(true, true),
      undefined,
      true,
      { enabled: true },
      {
        footage: (_value: string, index?: number) => {
          indices.push(index!)
          return index !== 6
        },
      }
    )
    instances.push(target)
    target.insert('b', 5)
    expect(() => target.insert('c', 6)).toThrow(SequencerError)
    expect(indices).toEqual([5, 6])
  })

  it('rejects an edit when its predicate destroys and replaces the native handle', () => {
    let replacement: Projection<string, string> | undefined
    const target = projection({
      footage: () => {
        target.destroy()
        replacement = projection()
        return true
      },
    })
    expect(() => target.insert('a', 0)).toThrowError(
      expect.objectContaining({ code: 'PROJECTION_DESTROYED' })
    )
    expect(replacement!.length()).toBe(0)
  })

  it('allows predicates to read another Projection without corrupting staged input', () => {
    const source = projection(undefined, true),
      other = projection()
    other.insert('other', 0)
    const target = projection(
      {
        footage: () => {
          other.sequence(true, true)
          return true
        },
      },
      true
    )
    target.apply(
      source.batch((edit) => {
        edit.insert('a', 4)
        edit.insert('b', 1)
      })
    )
    expect(target.value(4)).toBe('a')
    expect(target.value(1)).toBe('b')
  })

  it('validates array edits without enabling attachments and accepts typed numeric metadata', () => {
    const target = new Projection<number>(
      101,
      undefined,
      undefined,
      undefined,
      undefined,
      {
        footage: (value) => typeof value === 'number' && value >= 0,
      }
    )
    const source = new Projection<number>(102)
    instances.push(target, source)
    target.insert([1], 0)
    target.replace([2])
    target.batch((edit) => {
      edit.replace([3])
      edit.insert([4], 1)
      edit.replace([], 0, 0)
    })
    expect(target.values()).toEqual([4])
    target.replace([], 0, 0)
    expect(target.values()).toEqual([])
    expect(() => target.batch((edit) => edit.insert([-1], 0))).toThrow(
      SequencerError
    )
    const gossip = source.insert([5], 0)
    expect(
      target.apply([
        [new Uint32Array(gossip[0][0] as ReadonlyArray<number>), [5]],
      ])
    ).toBeDefined()
    const snapshot = source.sequence()
    expect(
      target.merge([new Uint32Array(snapshot[0]), snapshot[1]])
    ).toBeDefined()
  })

  it('leaves malformed transport data to structural validation without invoking predicates', () => {
    for (const tuple of [false, true]) {
      const p = projection(
        { footage: () => true, attachment: () => true },
        tuple
      )
      for (const data of [
        undefined,
        null,
        {},
        'gossip',
        [[null]],
        [[[0, 0, 0, 1, 0, 1], {}]],
        [[new Uint8Array([255, 9])]],
        [[new Uint32Array(5)]],
        [[new Uint32Array(5), ['!']]],
        [[[], []]],
        [[[], ['!']]],
        [[[0, 0, 0, 1, 0, 0xffffffff]]],
      ]) {
        p.apply(data)
        expect(p.value(0)).toBeUndefined()
      }
      for (const snapshot of [
        undefined,
        [],
        [null, []],
        [[], {}],
        [new Uint8Array([255, 3]), []],
      ]) {
        p.merge(snapshot)
        expect(p.value(0)).toBeUndefined()
      }
    }
  })

  it('releases native initialization when reading predicate options throws', () => {
    const cause = new Error('options')
    expect(() =>
      projection({
        get footage(): (value: string, index: number) => boolean {
          throw cause
        },
      })
    ).toThrowError(
      expect.objectContaining({
        cause,
        message: expect.stringContaining('Projection.constructor()'),
      })
    )
    const p = projection({})
    p.insert('a', 0)
    expect(p.value(0)).toBe('a')
  })

  it('rejects batch and external work if a predicate replaces the native handle', () => {
    for (const enabled of [false, true])
      for (const operation of ['batch', 'apply', 'merge'] as const) {
        const source = projection(undefined, false, undefined, false, enabled)
        const gossip = source.insert('a', 0, true)
        const snapshot = source.sequence(true, true)
        let replacement: Projection<string, string> | undefined
        const p = projection(
          {
            footage: () => {
              p.destroy()
              replacement = projection(
                undefined,
                false,
                undefined,
                false,
                enabled
              )
              return true
            },
          },
          false,
          undefined,
          false,
          enabled
        )
        expect(() =>
          operation === 'batch'
            ? p.batch((edit) => edit.insert('a', 0))
            : operation === 'apply'
              ? p.apply(gossip)
              : p.merge(snapshot)
        ).toThrowError(
          expect.objectContaining({ code: 'PROJECTION_DESTROYED' })
        )
        expect(replacement!.length()).toBe(0)
      }
  })

  it('accepts omitted remote Footage and tuple snapshot gaps without checking undefined', () => {
    for (const tuple of [false, true])
      for (const binary of [false, true]) {
        const source = projection(undefined, tuple)
        const check = vi.fn(() => false)
        const target = projection({ footage: check, attachment: check }, tuple)
        const at = tuple ? 3 : 0
        const gossip = source.insert('a', at, binary)
        const words = gossip[0][0]
        expect(target.apply([[words]])?.[0]).toEqual([
          [at, tuple ? at + 1 : at, [undefined]],
        ])
        const snapshot = source.sequence(false, binary)
        expect(target.merge([snapshot[0], [undefined]])).toBeDefined()
        expect(check).not.toHaveBeenCalled()
      }
  })

  it('does not validate payloads on removals, which own no Footage or attachment', () => {
    for (const tuple of [false, true]) {
      const source = projection(undefined, tuple)
      source.insert('a', 0)
      const check = vi.fn(() => false)
      const target = projection(
        { footage: check, attachment: check },
        tuple,
        source.sequence()
      )
      const gossip = source.remove(0, 0)
      const removal = [gossip[0][0], ['!'], 'bad']
      expect(target.apply([removal, ...gossip.slice(1)])).toBeDefined()
      expect(target.value(0)).toBeUndefined()
      expect(check).not.toHaveBeenCalled()
    }
  })

  it('accepts predicate properties inherited from the options prototype', () => {
    const options = Object.create({
      footage: (value: string) => value !== '!',
      attachment: (value: string) => value !== 'bad',
    })
    const p = projection(options)
    expect(() => p.insert('!', 0)).toThrowError(
      expect.objectContaining({ code: 'FOOTAGE_VALIDATION_FAILED' })
    )
    expect(() => p.insert('a', 0, false, 'bad')).toThrowError(
      expect.objectContaining({ code: 'ATTACHMENT_VALIDATION_FAILED' })
    )
    p.insert('a', 0, false, 'A')
    expect(p.value(0)).toBe('a')
  })

  it('skips attachment validation for unassigned tuple Frames', () => {
    for (const binary of [false, true]) {
      const source = projection(undefined, true)
      const packet = source.batch((edit) => {
        edit.insert('a', 0)
        edit.insert('b', 1, 'A')
      })
      ;(packet[0] as readonly [Uint8Array, unknown, string[]])[2][-1] = 'bad'
      const target = projection({ attachment: (value) => value === 'A' }, true)
      target.apply(packet)
      expect(target.values(0, 1, true)).toBe('ab')
      const snapshot = source.sequence(true, binary)
      ;(snapshot[2] as string[])[-1] = 'bad'
      const restored = projection(
        { attachment: (value) => value === 'A' },
        true
      )
      restored.merge(snapshot)
      expect(restored.values(0, 1, true)).toBe('ab')
      expect(restored.attachments()).toEqual([[1, 2, 'A']])
    }
  })
})
