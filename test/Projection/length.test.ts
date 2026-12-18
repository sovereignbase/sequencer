import fc from 'fast-check'
import { describe, expect, it } from 'vitest'
import { Projection } from '../../src/typescript/class.js'

describe('Projection.length', () => {
  it('counts UTF-16 code units in text mode', () => {
    fc.assert(
      fc.property(fc.string(), (text) => {
        const projection = new Projection({ mode: 'text', actorID: 1 })
        try {
          projection.insert(text, 0)
          expect(projection.length).toBe(text.length)
        } finally {
          projection.destroy()
        }
      }),
      { numRuns: 100 }
    )
  })
  it('counts list entries, including undefined values', () => {
    fc.assert(
      fc.property(fc.array(fc.anything(), { maxLength: 30 }), (values) => {
        const projection = new Projection({ mode: 'list', actorID: 1 })
        try {
          projection.insert(values, 0)
          expect(projection.length).toBe(values.length)
        } finally {
          projection.destroy()
        }
      }),
      { numRuns: 100 }
    )
  })
  it('counts dictionary keys independently of their values', () => {
    const projection = new Projection({ mode: 'dict', actorID: 1 })
    try {
      projection.insert(undefined, 'a')
      projection.insert([], 'b')
      projection.insert('replacement', 'a')
      expect(projection.length).toBe(2)
      projection.remove('a')
      expect(projection.length).toBe(1)
    } finally {
      projection.destroy()
    }
  })
  it('preserves fixed capacity and dynamic tuple extent after removal', () => {
    fc.assert(
      fc.property(fc.integer({ min: 1, max: 100 }), (size) => {
        const fixed = new Projection({
            mode: 'tuple',
            actorID: 1,
            maxLength: size,
          }),
          dynamic = new Projection({ mode: 'tuple', actorID: 2 })
        try {
          fixed.insert([1], size - 1)
          dynamic.insert([1], size - 1)
          fixed.remove()
          dynamic.remove()
          expect(fixed.length).toBe(size)
          expect(dynamic.length).toBe(size)
        } finally {
          fixed.destroy()
          dynamic.destroy()
        }
      }),
      { numRuns: 100 }
    )
  })
  it('counts a scalar array or object as one value and undefined as empty', () => {
    fc.assert(
      fc.property(fc.anything(), (value) => {
        const projection = new Projection({ mode: 'value', actorID: 1 })
        try {
          projection.insert(value)
          expect(projection.length).toBe(value === undefined ? 0 : 1)
          projection.insert(undefined)
          expect(projection.length).toBe(0)
        } finally {
          projection.destroy()
        }
      }),
      { numRuns: 100 }
    )
  })
})
