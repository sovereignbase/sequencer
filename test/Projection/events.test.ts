import * as fc from 'fast-check'
import { describe, expect, it, vi } from 'vitest'
import { Projection, type Mode } from '../../src/typescript/class.js'

describe.each(modes())('Projection events in %s mode', (mode) => {
  it('dispatches change synchronously after the edit becomes readable', () => {
    fc.assert(
      fc.property(fc.integer(), (value) => {
        const projection = project(mode),
          observations: unknown[] = []
        projection.addEventListener('change', (event) =>
          observations.push([event.type, event.detail, projection.frame()])
        )
        try {
          write(projection, value)
          expect(observations).toHaveLength(1)
          expect(observations[0]).toEqual([
            'change',
            change(mode, value),
            frame(mode, value),
          ])
        } finally {
          projection.destroy()
        }
      })
    )
  })

  it('removes callback and object listeners using their original identity', () => {
    const projection = project(mode),
      callback = vi.fn(),
      listener = { handleEvent: vi.fn() }
    try {
      projection.addEventListener('change', callback)
      projection.addEventListener('change', listener)
      write(projection, 1)
      expect(callback).toHaveBeenCalledOnce()
      expect(listener.handleEvent).toHaveBeenCalledOnce()
      projection.removeEventListener('change', callback)
      projection.removeEventListener('change', listener)
      write(projection, 2)
      expect(callback).toHaveBeenCalledOnce()
      expect(listener.handleEvent).toHaveBeenCalledOnce()
    } finally {
      projection.destroy()
    }
  })

  it('supports once, AbortSignal, and null listeners', () => {
    const projection = project(mode),
      once = vi.fn(),
      aborted = vi.fn(),
      controller = new AbortController()
    try {
      projection.addEventListener('change', null)
      projection.removeEventListener('change', null)
      projection.addEventListener('change', once, { once: true })
      projection.addEventListener('change', aborted, {
        signal: controller.signal,
      })
      controller.abort()
      write(projection, 1)
      write(projection, 2)
      expect(once).toHaveBeenCalledOnce()
      expect(aborted).not.toHaveBeenCalled()
    } finally {
      projection.destroy()
    }
  })

  it('preserves the original detail when dispatching an explicit event', () => {
    const projection = project(mode),
      payload = { source: 'application' },
      received: unknown[] = []
    projection.addEventListener('violation', (event) =>
      received.push(event.detail)
    )
    try {
      expect(projection.dispatchEvent('violation', payload)).toBeUndefined()
      expect(received).toHaveLength(1)
      expect(received[0]).toBe(payload)
    } finally {
      projection.destroy()
    }
  })
})

describe('Projection event platform failures', () => {
  it.each([
    'addEventListener',
    'removeEventListener',
    'dispatchEvent',
  ] as const)('identifies %s and preserves its original cause', (method) => {
    const projection = project('text'),
      target = new EventTarget(),
      cause = new DOMException('Unavailable', 'InvalidStateError'),
      callback = () => {}
    projection.eventTarget = target
    const fault = vi.spyOn(target, method).mockImplementationOnce(() => {
      throw cause
    })
    try {
      const invoke = () => {
        if (method === 'addEventListener')
          projection.addEventListener('change', callback)
        else if (method === 'removeEventListener')
          projection.removeEventListener('change', callback)
        else projection.dispatchEvent('violation', cause)
      }
      expect(invoke).toThrowError(
        expect.objectContaining({
          code: 'UNKNOWN_ERROR',
          cause,
          message: `{@sovereignbase/sequencer} Projection.${method}() failed.`,
        })
      )
    } finally {
      fault.mockRestore()
      projection.destroy()
    }
  })
})

function modes() {
  return ['map', 'list', 'text', 'tuple', 'value'] as const
}
function project(mode: Mode) {
  return new Projection<Mode, number, unknown>({ mode, authorID: 1 })
}
function write(projection: ReturnType<typeof project>, value: number) {
  projection.replace({
    value:
      projection.mode === 'text'
        ? String(value)
        : projection.mode === 'list' || projection.mode === 'tuple'
          ? [value]
          : value,
    start: projection.mode === 'map' ? 0 : undefined,
  })
}
function frame(mode: Mode, value: number) {
  return mode === 'text' ? String(value)[0] : value
}
function change(mode: Mode, value: number) {
  return mode === 'value'
    ? value
    : mode === 'map' || mode === 'tuple'
      ? [[0, value]]
      : [[0, 0, mode === 'text' ? String(value) : [value]]]
}
