import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest'

describe('Runtime lifetime', () => {
  it('keeps interleaved modes and exported Footage independent', () => {
    const list = new Projection({ mode: 'list', authorID: 1 }),
      tuple = new Projection({ mode: 'tuple', authorID: 2, maxLength: 3 })
    try {
      list.insert({ value: ['a', 'b'], at: 0 })
      tuple.insert({ value: ['x', 'y', 'z'], at: 0 })
      const listSnapshot = list.sequence(),
        tupleSnapshot = tuple.sequence()
      list.insert({ value: ['c'], at: 2 })
      tuple.replace({ value: ['Y'], start: 1, end: 2 })
      list.remove({ start: 1, end: 2 })
      tuple.replace({ value: ['Q'], start: 0, end: 1 })
      expect(list.footage()).toEqual(['a', 'c'])
      expect(tuple.footage()).toEqual(['Q', 'Y', 'z'])
      expect(listSnapshot[2]).toEqual(['a', 'b'])
      expect(tupleSnapshot[2]).toEqual(['x', 'y', 'z'])
    } finally {
      list.destroy()
      tuple.destroy()
    }
  })

  it('cleans up failed native construction before reusing the handle', () => {
    const owners = Collector.instance.owners.size,
      cause = new WebAssembly.RuntimeError('unreachable'),
      fault = vi
        .spyOn(module, '_runtime_project')
        .mockImplementationOnce(() => {
          throw cause
        })
    try {
      expect(
        () => new Projection({ mode: 'tuple', authorID: 1, maxLength: 2 })
      ).toThrowError(expect.objectContaining({ code: 'UNKNOWN_ERROR', cause }))
      expect(Collector.instance.owners.size).toBe(owners)
      const recovered = new Projection({ mode: 'list', authorID: 2 })
      try {
        recovered.insert({ value: ['recovered'], at: 0 })
        expect(recovered.footage()).toEqual(['recovered'])
        expect(Collector.instance.owners.size).toBe(owners + 1)
      } finally {
        recovered.destroy()
      }
      expect(Collector.instance.owners.size).toBe(owners)
    } finally {
      fault.mockRestore()
    }
  })

  it('cleans up a rejected trusted snapshot without registering a collected owner', () => {
    const source = new Projection({ mode: 'list', authorID: 1 })
    source.insert({ value: [1], at: 0 })
    const owners = Collector.instance.owners.size,
      snapshot = source.sequence(),
      invalid = [snapshot[0], Uint8Array.of(255), snapshot[2]]
    try {
      expect(
        () =>
          new Projection({
            mode: 'list',
            authorID: 2,
            trustedSequence: invalid,
          })
      ).toThrow()
      expect(Collector.instance.owners.size).toBe(owners)
      expect(source.footage()).toEqual([1])
    } finally {
      source.destroy()
    }
  })

  it('releases collected owners once and reuses their handles without sharing history', () => {
    const collected = new Projection({ mode: 'list', authorID: 1 }),
      survivor = new Projection({ mode: 'value', authorID: 2 }),
      collector = Collector.instance
    collected.insert({ value: ['collected'], at: 0 })
    survivor.insert({ value: 'survivor' })
    const handle = collector.owners.get(collected)!
    collector.owners.delete(collected)
    collector.cleanup(handle)
    collector.cleanup(handle)
    const replacement = new Projection({ mode: 'map', authorID: 3 }),
      independent = new Projection({ mode: 'text', authorID: 4 })
    try {
      expect(collector.owners.get(replacement)).toBe(handle)
      expect(collector.owners.get(independent)).not.toBe(handle)
      replacement.insert({ value: 'replacement', at: 'key' })
      independent.insert({ value: 'independent', at: 0 })
      expect(replacement.frame({ at: 'key' })).toBe('replacement')
      expect(independent.footage()).toBe('independent')
      expect(survivor.frame()).toBe('survivor')
    } finally {
      replacement.destroy()
      independent.destroy()
      survivor.destroy()
    }
    expect(collector.owners.size).toBe(0)
  })

  it('releases attachment bindings through the existing owner collector', async () => {
    const { getMemoryEstimate } =
        await import('../../../src/typescript/runtime/client.js'),
      collector = Collector.instance,
      projection = new Projection<'text', string, object>({
        mode: 'text',
        authorID: 1,
        attachments: {},
      })
    const before = getMemoryEstimate().javascriptBytes
    projection.insert({ value: 'a', at: 0, attachment: { owner: projection } })
    const withContent = getMemoryEstimate().javascriptBytes,
      handle = collector.owners.get(projection)!
    collector.owners.delete(projection)
    collector.cleanup(handle)
    expect(getMemoryEstimate().javascriptBytes).toBeLessThan(withContent)
    expect(getMemoryEstimate().javascriptBytes).toBeLessThanOrEqual(before)
    expect(collector.owners.size).toBe(0)
  })
})

describe('Collected batch ownership', () => {
  it.each([undefined, 10])(
    'discards native batch buffers and clears an active timer on owner cleanup, batchFor=%s',
    (batchFor) => {
      vi.useFakeTimers()
      const projection = new Projection({
          mode: 'text',
          authorID: 1,
          batchFor,
        }),
        collector = Collector.instance,
        handle = collector.owners.get(projection)!
      try {
        if (batchFor === undefined)
          projection.group(() => {
            collector.owners.delete(projection)
            collector.cleanup(handle)
          })
        else {
          projection.insert({ value: 'a', at: 0 })
          expect(vi.getTimerCount()).toBe(1)
          collector.owners.delete(projection)
          collector.cleanup(handle)
        }
        expect(vi.getTimerCount()).toBe(0)
        const replacement = new Projection({ mode: 'text', authorID: 2 })
        try {
          expect(collector.owners.get(replacement)).toBe(handle)
          replacement.insert({ value: 'replacement', at: 0 })
          expect(replacement.footage()).toBe('replacement')
        } finally {
          replacement.destroy()
        }
        expect(collector.owners.size).toBe(0)
      } finally {
        vi.useRealTimers()
      }
    }
  )
})

let Projection: typeof import('../../../src/typescript/class.js').Projection
let module: typeof import('../../../src/typescript/wasm/index.js').default

/** Makes owner cleanup deterministic without depending on JS process garbage collection. */
class Collector {
  static instance: Collector
  readonly owners = new Map<object, number>()
  constructor(readonly cleanup: (handle: number) => void) {
    Collector.instance = this
  }
  register(_owner: object, handle: number, token: object) {
    this.owners.set(token, handle)
  }
  unregister(token: object) {
    return this.owners.delete(token)
  }
}
beforeAll(async () => {
  vi.stubGlobal('FinalizationRegistry', Collector)
  vi.resetModules()
  ;({ Projection } = await import('../../../src/typescript/class.js'))
  ;({ default: module } = await import('../../../src/typescript/wasm/index.js'))
})
afterAll(() => {
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})
