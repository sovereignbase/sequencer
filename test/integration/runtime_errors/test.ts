/** Public calls identify unexpected failures without replacing their original causes. */
import { expect, it, vi } from 'vitest'
import { Projection, SequencerError } from '../../../src/typescript/class.ts'
import module from '../../../src/typescript/wasm/index.ts'
import { insertion } from '../../.shared/cues.ts'

/** Faults enter at the native call used by a valid public operation. */
it('reports a failed native snapshot through the public sequence call', () => {
  const p = new Projection<'list', string>({ mode: 'list', authorID: 1 })
  const pointer = module._runtime_reserve(15)
  const header = pointer >>> 2
  module.HEAPU32.fill(0, header, header + 15)
  module.HEAPU32[header] = 7
  module.HEAPU32[header + 3] = 2
  const fault = vi
    .spyOn(module, '_runtime_dispatch')
    .mockReturnValueOnce(pointer)
  try {
    expect(() => p.sequence()).toThrowError(
      expect.objectContaining({
        code: 'NATIVE_OPERATION_FAILED',
        message:
          '{@sovereignbase/sequencer} Projection.sequence() failed in the native runtime.',
      })
    )
  } finally {
    fault.mockRestore()
    p.destroy()
  }
})

const operations = [
  [
    'constructor',
    '_runtime_project',
    () => new Projection<'list', string>({ mode: 'list', authorID: 2 }),
  ],
  [
    'apply',
    '_runtime_prepare',
    (p: Projection<'list', string>) => p.apply([p.id, Uint8Array.of(1)]),
  ],
  [
    'group',
    '_runtime_batch_begin',
    (p: Projection<'list', string>) =>
      p.group((edit) => edit.remove({ start: 0, end: 1 })),
  ],
  [
    'insert',
    '_runtime_insert_binary',
    (p: Projection<'list', string>) => p.insert({ value: ['b'], at: 1 }),
  ],
  ['length', '_runtime_length', (p: Projection<'list', string>) => p.length],
  [
    'merge',
    '_runtime_prepare',
    (p: Projection<'list', string>) => p.merge(p.sequence()),
  ],
  [
    'remove',
    '_runtime_dispatch',
    (p: Projection<'list', string>) => p.remove({ start: 0, end: 1 }),
  ],
  [
    'replace',
    '_runtime_dispatch',
    (p: Projection<'list', string>) =>
      p.replace({ value: ['b'], start: 0, end: 1 }),
  ],
  [
    'retire',
    '_runtime_dispatch',
    (p: Projection<'list', string>) => p.retire(2),
  ],
  [
    'sequence',
    '_runtime_dispatch',
    (p: Projection<'list', string>) => p.sequence(),
  ],
  ['frame', '_runtime_value', (p: Projection<'list', string>) => p.frame()],
  [
    'footage',
    '_runtime_values',
    (p: Projection<'list', string>) => p.footage(),
  ],
  [
    'destroy',
    '_runtime_dispatch',
    (p: Projection<'list', string>) => p.destroy(),
  ],
] as const

it.each(operations)(
  '%s names an unexpected platform failure and preserves its cause',
  (name, entry, invoke) => {
    const projection = new Projection<'list', string>({
      mode: 'list',
      authorID: 1,
    })
    projection.insert({ value: ['a'], at: 0 })
    const cause = new WebAssembly.RuntimeError('unreachable')
    const stack = cause.stack
    const fault = vi.spyOn(module, entry).mockImplementationOnce(() => {
      throw cause
    })
    try {
      let failure: unknown
      try {
        invoke(projection)
      } catch (error) {
        failure = error
      }
      expect(failure).toBeInstanceOf(SequencerError)
      expect(failure).toMatchObject({
        name: 'SequencerError',
        code: 'UNKNOWN_ERROR',
        message: `{@sovereignbase/sequencer} Projection.${name === 'group' ? 'remove' : name}() failed.`,
      })
      expect((failure as SequencerError).cause).toBe(cause)
      expect(cause.stack).toBe(stack)
    } finally {
      fault.mockRestore()
      projection.destroy()
    }
  }
)

it.each(operations)(
  '%s passes an existing SequencerError through unchanged',
  (_name, entry, invoke) => {
    const projection = new Projection<'list', string>({
      mode: 'list',
      authorID: 1,
    })
    projection.insert({ value: ['a'], at: 0 })
    const cause = new RangeError('Underlying failure')
    const error = new SequencerError(
      'NATIVE_OPERATION_FAILED',
      'Native operation failed.',
      { cause }
    )
    const fault = vi.spyOn(module, entry).mockImplementationOnce(() => {
      throw error
    })
    try {
      let failure: unknown
      try {
        invoke(projection)
      } catch (caught) {
        failure = caught
      }
      expect(failure).toBe(error)
      expect(error.cause).toBe(cause)
    } finally {
      fault.mockRestore()
      projection.destroy()
    }
  }
)

it.each([undefined, null, 'failure'])(
  'preserves the thrown value %s without coercion',
  (cause) => {
    const projection = new Projection<'list', string>({
      mode: 'list',
      authorID: 1,
    })
    const fault = vi
      .spyOn(module, '_runtime_length')
      .mockImplementationOnce(() => {
        throw cause
      })
    try {
      let failure: unknown
      try {
        projection.length
      } catch (caught) {
        failure = caught
      }
      expect(failure).toBeInstanceOf(SequencerError)
      expect(failure).toHaveProperty('cause', cause)
      expect((failure as SequencerError).code).toBe('UNKNOWN_ERROR')
    } finally {
      fault.mockRestore()
      projection.destroy()
    }
  }
)

it('reports a native range-resolution failure', () => {
  const projection = new Projection<'list', string>({
    mode: 'list',
    authorID: 1,
  })
  const fault = vi.spyOn(module, '_runtime_values').mockReturnValueOnce(0)
  try {
    expect(() => projection.footage()).toThrowError(
      expect.objectContaining({
        code: 'NATIVE_OPERATION_FAILED',
      })
    )
  } finally {
    fault.mockRestore()
    projection.destroy()
  }
})

it('retries failed snapshot copying and preserves the exported Footage during replay', () => {
  const projection = new Projection<'list', string>({
    mode: 'list',
    authorID: 1,
  })
  const footage = ['a', 'b']
  const cause = new RangeError('Snapshot copy failed')
  projection.apply([projection.id, [insertion([0, 0, 0, 100, 0, 2]), footage]])
  const fault = vi.spyOn(footage, 'slice').mockImplementationOnce(() => {
    throw cause
  })
  try {
    expect(() => projection.sequence()).toThrowError(
      expect.objectContaining({ code: 'UNKNOWN_ERROR', cause })
    )
    fault.mockRestore()
    const snapshot = projection.sequence()
    projection.apply([
      projection.id,
      [insertion([100, 0, 2, 100, 2, 1]), ['c']],
    ])
    expect(projection.footage()).toEqual(['a', 'b', 'c'])
    expect(snapshot[2]).toEqual(['a', 'b'])
    expect(footage).toEqual(['a', 'b'])
  } finally {
    fault.mockRestore()
    projection.destroy()
  }
})

it('identifies a JavaScript input-access failure without changing the Projection', () => {
  const projection = new Projection<'list', string>({
    mode: 'list',
    authorID: 1,
  })
  projection.insert({ value: ['a'], at: 0 })
  const cause = new DOMException('Unavailable', 'InvalidStateError')
  const values = new Proxy(['b'], {
    get(target, property, receiver) {
      if (property === 'length') throw cause
      return Reflect.get(target, property, receiver)
    },
  })
  try {
    expect(() => projection.insert({ value: values, at: 1 })).toThrowError(
      expect.objectContaining({
        code: 'UNKNOWN_ERROR',
        message: '{@sovereignbase/sequencer} Projection.insert() failed.',
        cause,
      })
    )
    expect(projection.footage()).toEqual(['a'])
  } finally {
    projection.destroy()
  }
})

it.each([0, 0xffffffff])(
  'reports native collector admission failure %s without an edit',
  (result) => {
    const projection = new Projection({ mode: 'text', authorID: 1 }),
      fault = vi
        .spyOn(module, '_runtime_batch_begin')
        .mockReturnValueOnce(result)
    try {
      expect(() =>
        projection.group((edit) => edit.insert({ value: 'x', at: 0 }))
      ).toThrowError(
        expect.objectContaining({ code: 'NATIVE_OPERATION_FAILED' })
      )
      expect(projection.footage()).toBe('')
    } finally {
      fault.mockRestore()
      projection.destroy()
    }
  }
)

it('reports a failed native grouped edit without creating Footage', () => {
  const projection = new Projection({ mode: 'text', authorID: 1 }),
    fault = vi.spyOn(module, '_runtime_batch_edit').mockReturnValueOnce(0)
  try {
    expect(() =>
      projection.group((edit) => edit.insert({ value: 'x', at: 0 }))
    ).toThrowError(expect.objectContaining({ code: 'NATIVE_OPERATION_FAILED' }))
    expect(projection.footage()).toBe('')
  } finally {
    fault.mockRestore()
    projection.destroy()
  }
})

it('reports failed collector output while preserving completed edits', () => {
  const projection = new Projection({ mode: 'text', authorID: 1 }),
    end = module._runtime_batch_end,
    fault = vi
      .spyOn(module, '_runtime_batch_end')
      .mockImplementationOnce((...args) => {
        end(...args)
        return 0
      })
  try {
    expect(() =>
      projection.group((edit) => edit.insert({ value: 'x', at: 0 }))
    ).toThrowError(expect.objectContaining({ code: 'NATIVE_OPERATION_FAILED' }))
    expect(projection.footage()).toBe('x')
  } finally {
    fault.mockRestore()
    projection.destroy()
  }
})

it('preserves the native destroyed-handle error code', () => {
  const projection = new Projection({ mode: 'text', authorID: 1 }),
    pointer = module._runtime_reserve(15),
    header = pointer >>> 2
  module.HEAPU32.fill(0, header, header + 15)
  module.HEAPU32[header] = 7
  module.HEAPU32[header + 3] = 1
  const fault = vi
    .spyOn(module, '_runtime_dispatch')
    .mockReturnValueOnce(pointer)
  try {
    expect(() => projection.sequence()).toThrowError(
      expect.objectContaining({ code: 'PROJECTION_DESTROYED' })
    )
  } finally {
    fault.mockRestore()
    projection.destroy()
  }
})

it('reports a failed attachment range lookup without reading a null output pointer', () => {
  const projection = new Projection<'text', never, string>({
    mode: 'text',
    authorID: 1,
  })
  projection.insert({ value: 'a', at: 0, attachment: 'bold' })
  const fault = vi.spyOn(module, '_runtime_values').mockReturnValueOnce(0)
  try {
    expect(() => projection.attachments()).toThrowError(
      expect.objectContaining({ code: 'NATIVE_OPERATION_FAILED' })
    )
  } finally {
    fault.mockRestore()
    projection.destroy()
  }
})
