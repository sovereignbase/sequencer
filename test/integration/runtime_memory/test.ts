import { describe, expect, it, vi } from 'vitest'
import { Projection, type Mode } from '../../../src/typescript/class.js'
import { runtime } from '../../../src/typescript/runtime/client.js'
import module from '../../../src/typescript/wasm/index.js'
import { insertion } from '../../.shared/cues.ts'

describe('Runtime memory estimates', () => {
  it.each(['map', 'list', 'tuple', 'value'] as const)(
    'excludes application value contents in %s mode',
    (mode) => {
      const projection = new Projection<Mode, unknown>({ mode, actorID: 1 }),
        value = { payload: 'small', array: [1, 2, 3] }
      try {
        projection.insert({
          value: mode === 'list' || mode === 'tuple' ? [value] : value,
          at: mode === 'value' ? undefined : 0,
        })
        const before = runtime.memory()
        value.payload = 'large'.repeat(100_000)
        value.array.push(...Array(1000).fill(0))
        expect(runtime.memory()).toEqual(before)
        expect(projection.frame()).toBe(value)
        expect(before.wasmBytes).toBe(module._runtime_allocated())
        expect(before.bytes).toBe(before.wasmBytes + before.javascriptBytes)
      } finally {
        projection.destroy()
      }
    }
  )

  it('counts shared Footage containers once across restored list instances', () => {
    const source = new Projection<'list', object>({ mode: 'list', actorID: 1 }),
      values = Array.from({ length: 1000 }, () => ({}))
    let left: Projection<'list', object> | undefined,
      right: Projection<'list', object> | undefined
    try {
      source.insert({ value: values, at: 0 })
      const snapshot = source.sequence()
      source.destroy()
      const before = runtime.memory().javascriptBytes
      left = new Projection({
        mode: 'list',
        actorID: 2,
        trustedSequence: snapshot,
      })
      const first = runtime.memory().javascriptBytes
      right = new Projection({
        mode: 'list',
        actorID: 3,
        trustedSequence: snapshot,
      })
      const second = runtime.memory().javascriptBytes
      expect(first - before).toBeGreaterThanOrEqual(values.length * 8)
      expect(first - before).toBeLessThan(values.length * 8 + 128)
      expect(second - first).toBeLessThan(128)
      left.destroy()
      expect(runtime.memory().javascriptBytes).toBeGreaterThanOrEqual(
        values.length * 8
      )
      expect(right.footage()).toEqual(values)
      right.destroy()
      expect(runtime.memory().javascriptBytes).toBeLessThan(
        second - values.length * 8
      )
    } finally {
      source.destroy()
      left?.destroy()
      right?.destroy()
    }
  })

  it('counts shared text once when text contents are requested', () => {
    const source = new Projection({ mode: 'text', actorID: 1 }),
      text = 'x'.repeat(1024)
    let left: Projection | undefined, right: Projection | undefined
    try {
      source.insert({ value: text, at: 0 })
      const snapshot = source.sequence()
      source.destroy()
      const before = runtime.memory(true).javascriptBytes
      left = new Projection({
        mode: 'text',
        actorID: 2,
        trustedSequence: snapshot,
      })
      const first = runtime.memory(true).javascriptBytes
      right = new Projection({
        mode: 'text',
        actorID: 3,
        trustedSequence: snapshot,
      })
      expect(first - before).toBeGreaterThanOrEqual(text.length * 2)
      expect(runtime.memory(true).javascriptBytes - first).toBeLessThan(128)
      expect(
        runtime.memory(true).javascriptBytes -
          runtime.memory(false).javascriptBytes
      ).toBe(text.length * 2)
      expect(right.footage()).toBe(text)
    } finally {
      source.destroy()
      left?.destroy()
      right?.destroy()
    }
  })

  it('keeps scalar application arrays outside the container estimate', () => {
    const projection = new Projection({ mode: 'value', actorID: 1 }),
      values: unknown[] = []
    try {
      projection.insert({ value: values })
      const before = runtime.memory()
      values.push(...Array(10_000).fill('application data'))
      expect(runtime.memory()).toEqual(before)
      expect(projection.frame()).toBe(values)
    } finally {
      projection.destroy()
    }
  })

  it('does not materialize missing Footage when removing an omitted Frame', () => {
    const projection = new Projection({ mode: 'list', actorID: 1 })
    try {
      projection.apply([
        projection.id,
        [insertion([0, 0, 0, 100, 0, 4]), ['a']],
      ])
      const before = runtime.memory().javascriptBytes
      projection.remove({ start: 3, end: 4 })
      expect(runtime.memory().javascriptBytes).toBeLessThanOrEqual(before)
      expect(projection.footage()).toEqual(['a', undefined, undefined])
    } finally {
      projection.destroy()
    }
  })

  it('keeps earlier snapshots independent of later extensions and replacements', () => {
    const source = new Projection({ mode: 'list', actorID: 1 })
    let restored: Projection | undefined
    try {
      source.insert({ value: ['a', 'b'], at: 0 })
      const snapshot = source.sequence()
      source.insert({ value: ['c'], at: source.length })
      source.replace({ value: ['B'], start: 1, end: 2 })
      restored = new Projection({
        mode: 'list',
        actorID: 2,
        trustedSequence: snapshot,
      })
      expect(restored.footage()).toEqual(['a', 'b'])
      expect(source.footage()).toEqual(['a', 'B', 'c'])
      expect(snapshot[2]).toEqual(['a', 'b'])
    } finally {
      source.destroy()
      restored?.destroy()
    }
  })
})

describe.each(['map', 'list', 'text', 'tuple', 'value'] as const)(
  'Pending batch memory in %s mode',
  (mode) => {
    it('includes queued library containers and releases them on flush and destruction', () => {
      vi.useFakeTimers()
      const projection = new Projection<Mode, unknown, string>({
          mode,
          actorID: 1,
          batchFor: 10,
        }),
        value = { application: 'x'.repeat(10000) }
      try {
        const before = runtime.memory(true).bytes
        projection.insert({
          value:
            mode === 'text'
              ? 'abc'
              : mode === 'list' || mode === 'tuple'
                ? [value]
                : value,
          at: mode === 'value' ? undefined : 0,
          attachment: mode === 'list' || mode === 'text' ? 'bold' : undefined,
        })
        const during = runtime.memory(true)
        expect(during.bytes).toBeGreaterThan(before)
        const afterInput = runtime.memory(false).javascriptBytes
        value.application += 'y'.repeat(10000)
        expect(runtime.memory(false).javascriptBytes).toBe(afterInput)
        vi.advanceTimersByTime(10)
        expect(runtime.memory(true).javascriptBytes).toBeLessThan(
          during.javascriptBytes
        )
        projection.destroy()
        expect(runtime.memory(true).bytes).toBeLessThan(during.bytes)
        expect(vi.getTimerCount()).toBe(0)
      } finally {
        projection.destroy()
        vi.useRealTimers()
      }
    })
  }
)
