import * as fc from 'fast-check'
import { describe, expect, it } from 'vitest'
import { Projection } from '../../src/typescript/class.js'

describe('Projection.length', () => {
  it('counts UTF-16 code units in text mode', () => {
    fc.assert(
      fc.property(fc.string(), (text) => {
        const projection = new Projection({ mode: 'text', authorID: 1 })
        try {
          projection.insert({ value: text, at: 0 })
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
        const projection = new Projection({ mode: 'list', authorID: 1 })
        try {
          projection.insert({ value: values, at: 0 })
          expect(projection.length).toBe(values.length)
        } finally {
          projection.destroy()
        }
      }),
      { numRuns: 100 }
    )
  })
  it('counts dictionary keys independently of their values', () => {
    const projection = new Projection({ mode: 'map', authorID: 1 })
    try {
      projection.insert({ value: undefined, at: 'a' })
      projection.insert({ value: [], at: 'b' })
      projection.insert({ value: 'replacement', at: 'a' })
      expect(projection.length).toBe(2)
      projection.remove({ start: 'a' })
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
            authorID: 1,
            maxLength: size,
          }),
          dynamic = new Projection({ mode: 'tuple', authorID: 2 })
        try {
          fixed.insert({ value: [1], at: size - 1 })
          dynamic.insert({ value: [1], at: size - 1 })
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
        const projection = new Projection({ mode: 'value', authorID: 1 })
        try {
          projection.insert({ value })
          expect(projection.length).toBe(value === undefined ? 0 : 1)
          projection.insert({ value: undefined })
          expect(projection.length).toBe(0)
        } finally {
          projection.destroy()
        }
      }),
      { numRuns: 100 }
    )
  })
})
