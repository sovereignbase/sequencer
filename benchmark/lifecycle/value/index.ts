import assert from 'node:assert/strict'
import type { Benchmark } from '../.shared/types.ts'

/** Scalar Value: writes causally replace the current value; remove clears it. */
export const benchmark: Benchmark = {
  mode: 'value',
  fixed: true,
  readAttachments: false,
  createModel() {
    let value: number | undefined
    let versions = 0
    return {
      indexed: false,
      get count() {
        return value === undefined ? 0 : 1
      },
      get retainedCount() {
        return versions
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
      change(method, _at, next, _extended, concurrent = false) {
        value = method === 'remove' ? undefined : next
        versions = method === 'remove' ? 0 : concurrent ? versions + 1 : 1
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
