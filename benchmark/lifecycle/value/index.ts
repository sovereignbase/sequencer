import assert from 'node:assert/strict'
import type { Benchmark } from '../.shared/types.ts'

/** Scalar Value: writes causally replace the current value; remove clears it. */
export const benchmark: Benchmark = {
  mode: 'value',
  fixed: true,
  maxCompactedEntries: 1,
  readAttachments: false,
  createModel() {
    let value: number | undefined
    return {
      indexed: false,
      get count() {
        return value === undefined ? 0 : 1
      },
      get retainedCount() {
        return value === undefined ? 0 : 1
      },
      insertionValue(_at, serial) {
        return serial
      },
      target() {
        return undefined
      },
      value() {
        return value
      },
      change(method, _at, next) {
        value = method === 'remove' ? undefined : next
      },
      verify(_projection, footage) {
        assert.equal(footage, value)
      },
    }
  },
  insert: (projection, _at, value) => projection.insert({ value }),
  remove: (projection) => projection.remove(),
  replace: (projection, _at, value) => projection.replace({ value }),
  frame: (projection) => projection.frame(),
}
