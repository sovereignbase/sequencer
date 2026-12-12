/** Native failures and collector callbacks must release handles without affecting other Projections. */
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest'

/** Controlled collector delivery avoids depending on when the JS process collects an owner. */
class Collector {
  static instance: Collector
  readonly owners = new Map<object, unknown>()
  constructor(readonly cleanup: (handle: unknown) => void) {
    Collector.instance = this
  }
  register(owner: object, handle: unknown, token: object): void {
    expect(token).toBe(owner)
    this.owners.set(token, handle)
  }
  unregister(token: object): boolean {
    return this.owners.delete(token)
  }
}

let Projection: typeof import('../../../src/typescript/class.ts').Projection
let SequencerError: typeof import('../../../src/typescript/class.ts').SequencerError
let module: typeof import('../../../src/typescript/wasm/index.ts').default

beforeAll(async () => {
  vi.stubGlobal('FinalizationRegistry', Collector)
  vi.resetModules()
  ;({ Projection, SequencerError } =
    await import('../../../src/typescript/class.ts'))
  ;({ default: module } = await import('../../../src/typescript/wasm/index.ts'))
})
afterAll(() => {
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

describe('runtime lifetime', () => {
  it.each([false, true])(
    'finishes snapshot coercion after its owner is destroyed (binary: %s)',
    (binary) => {
      const projection = new Projection<unknown>(1)
      let destroyed = false
      const value = {
        [Symbol.toPrimitive]() {
          if (!destroyed) {
            destroyed = true
            projection.destroy()
          }
          return 'x'
        },
      }
      for (let i = 0; i < 100; ++i) projection.insert([value], 0)
      expect(projection.sequence(true, binary)[1]).toBe('x'.repeat(100))
    }
  )

  it('keeps Footage independent across interleaved sequence and tuple edits', () => {
    const sequence = new Projection<string>(1)
    const tuple = new Projection<string>(2, undefined, {
      enabled: 1,
      maxLength: 3,
    })
    try {
      sequence.insert(['a', 'b'], 0)
      tuple.insert(['x', 'y', 'z'], 0)
      const sequenceSnapshot = sequence.sequence()
      const tupleSnapshot = tuple.sequence()
      sequence.insert(['c'], 2)
      tuple.replace(['Y'], 1, 1)
      sequence.remove(1, 1)
      tuple.insert(['Q'], 0)
      expect(sequence.values()).toEqual(['a', 'c'])
      expect(tuple.values()).toEqual(['Q', 'Y', 'z'])
      expect(sequenceSnapshot[1]).toEqual(['a', 'b'])
      expect(tupleSnapshot[1]).toEqual(['x', 'y', 'z'])
      const restored = new Projection<string>(3, sequence.sequence())
      try {
        tuple.remove(2, 2)
        expect(restored.values()).toEqual(['a', 'c'])
        expect(sequence.values()).toEqual(['a', 'c'])
        expect(tuple.values()).toEqual(['Q', 'Y', undefined])
      } finally {
        restored.destroy()
      }
    } finally {
      sequence.destroy()
      tuple.destroy()
    }
  })

  it('recovers both modes after tuple allocation fails', () => {
    const collector = Collector.instance
    const owners = collector.owners.size
    // This fixed tuple cannot fit in the wasm32 address space.
    expect(
      () =>
        new Projection<string>(1, undefined, {
          enabled: 1,
          maxLength: 0xfffffffe,
        })
    ).toThrowError(
      expect.objectContaining({
        name: 'SequencerError',
        code: 'UNKNOWN_ERROR',
        cause: expect.anything(),
      })
    )
    expect(collector.owners.size).toBe(owners)
    const sequence = new Projection<string>(2)
    const tuple = new Projection<string>(3, undefined, {
      enabled: 1,
      maxLength: 2,
    })
    try {
      sequence.insert(['a'], 0)
      tuple.insert(['b'], 1)
      expect(sequence.values()).toEqual(['a'])
      expect(tuple.values()).toEqual([undefined, 'b'])
    } finally {
      sequence.destroy()
      tuple.destroy()
    }
    expect(collector.owners.size).toBe(owners)
  })

  it.each([
    [
      'missing native handle',
      'PROJECTION_DESTROYED',
      'Projection has been destroyed.',
    ],
    [
      'rejected native initialization',
      'NATIVE_OPERATION_FAILED',
      'Projection initialization failed.',
    ],
  ] as const)('releases bindings after %s', (failure, code, message) => {
    const collector = Collector.instance
    const owners = collector.owners.size
    const dispatch = module._runtime_dispatch
    // Retained-state initialization reports native error headers; construction owns cleanup.
    const fault = vi
      .spyOn(module, '_runtime_dispatch')
      .mockImplementationOnce((_operation, id, actor) =>
        failure === 'missing native handle'
          ? dispatch(7, 0xffffffff, 0, 0, 0, 0, 0)
          : dispatch(0, id, actor, 0, 0, 0, 0)
      )
    try {
      expect(() => new Projection<string>(1, [[], []])).toThrowError(
        expect.objectContaining({
          name: 'SequencerError',
          code,
          message: `{@sovereignbase/sequencer} ${message}`,
        })
      )
      expect(collector.owners.size).toBe(owners)
      const recovered = new Projection<string>(2)
      try {
        recovered.insert(['recovered'], 0)
        expect(recovered.values()).toEqual(['recovered'])
        expect(collector.owners.size).toBe(owners + 1)
      } finally {
        recovered.destroy()
      }
      expect(collector.owners.size).toBe(owners)
    } finally {
      fault.mockRestore()
    }
  })

  it('identifies a failed operation without changing the live Projection', () => {
    const projection = new Projection<string>(1)
    projection.insert(['a', 'b', 'c'], 0)
    const dispatch = module._runtime_dispatch
    // An unsupported native opcode returns an operation failure without editing history.
    const fault = vi
      .spyOn(module, '_runtime_dispatch')
      .mockImplementationOnce((_operation, id) =>
        dispatch(12, id, 0, 0, 0, 0, 0)
      )
    try {
      let failure: unknown
      try {
        projection.remove(1, 1)
      } catch (error) {
        failure = error
      }
      expect(failure).toBeInstanceOf(SequencerError)
      expect(failure).toMatchObject({
        code: 'NATIVE_OPERATION_FAILED',
        message:
          '{@sovereignbase/sequencer} Projection.remove() failed in the native runtime.',
      })
      expect(projection.values()).toEqual(['a', 'b', 'c'])
      projection.remove(1, 1)
      expect(projection.values()).toEqual(['a', 'c'])
    } finally {
      fault.mockRestore()
      projection.destroy()
    }
  })

  it('releases collected owners once and reuses their handles without shared history', () => {
    const collected = new Projection<string>(1)
    const survivor = new Projection<string>(2)
    collected.insert(['collected'], 0)
    survivor.insert(['survivor'], 0)
    const collector = Collector.instance
    const handle = collector.owners.get(collected)!
    collector.owners.delete(collected)
    collector.cleanup(handle)
    // A late cleanup for an already empty slot must not add another free handle.
    collector.cleanup(handle)
    const replacement = new Projection<string>(3)
    const independent = new Projection<string>(4)
    try {
      expect(collector.owners.get(replacement)).toBe(handle)
      expect(collector.owners.get(independent)).not.toBe(handle)
      replacement.insert(['replacement'], 0)
      independent.insert(['independent'], 0)
      expect(replacement.values()).toEqual(['replacement'])
      expect(independent.values()).toEqual(['independent'])
      expect(survivor.values()).toEqual(['survivor'])
    } finally {
      replacement.destroy()
      independent.destroy()
      survivor.destroy()
    }
    expect(collector.owners.size).toBe(0)
  })

  it('releases attachment bindings through the existing owner collector', async () => {
    const core = Collector.instance
    const { runtime } =
      await import('../../../src/typescript/runtime/client.ts')
    const before = runtime.memory().javascriptBytes
    const collected = new Projection<string, object>(
      1,
      undefined,
      undefined,
      true,
      { enabled: true }
    )
    collected.insert('a', 0, true, { owner: collected })
    const history = core.owners.get(collected)
    core.owners.delete(collected)
    core.cleanup(history)
    expect(runtime.memory().javascriptBytes).toBe(before)
    expect(core.owners.size).toBe(0)
  })
})
