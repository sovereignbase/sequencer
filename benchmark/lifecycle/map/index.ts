import assert from 'node:assert/strict'
import type { Benchmark, Model } from '../.shared/types.ts'
import type { Random } from '../../.shared/support.ts'

/** Map: fresh-key insertion, existing-key replacement/removal, unordered reads. */
export const benchmark: Benchmark = {
  mode: 'map',
  fixed: false,
  readAttachments: true,
  createModel,
  insert: (projection, at, value) => projection.insert({ at, value }),
  remove: (projection, at) => projection.remove({ start: at }),
  replace: (projection, at, value) => projection.replace({ start: at, value }),
  frame: (projection, at) => projection.frame({ at }),
}

function createModel(random: Random): Model {
  const values = new Map<number, number>()
  const keys: number[] = []
  const positions = new Map<number, number>()
  const versions = new Map<number, number>()
  let retained = 0
  let nextKey = 0
  return {
    indexed: false,
    get count() {
      return keys.length
    },
    get retainedCount() {
      return retained
    },
    insertionValue(_at, serial) {
      return serial
    },
    target(method) {
      return method === 'insert' || !keys.length
        ? nextKey++
        : keys[random.integer(keys.length)]
    },
    value(at) {
      return values.get(at!)
    },
    change(method, at, value, _extended, concurrent = false) {
      const previous = versions.get(at!) ?? 0
      if (method === 'remove') {
        retained -= previous
        versions.delete(at!)
        const index = positions.get(at!)!
        const last = keys.pop()!
        if (index < keys.length) {
          keys[index] = last
          positions.set(last, index)
        }
        positions.delete(at!)
        values.delete(at!)
      } else {
        const next = concurrent ? previous + 1 : 1
        retained += next - previous
        versions.set(at!, next)
        if (!values.has(at!)) {
          positions.set(at!, keys.length)
          keys.push(at!)
        }
        values.set(at!, value)
      }
    },
    verify(projection, footage, attachments) {
      assert.deepEqual(
        (footage as number[]).toSorted((a, b) => a - b),
        [...values.values()].sort((a, b) => a - b)
      )
      assert.deepEqual(
        (attachments as number[]).toSorted((a, b) => a - b),
        keys.toSorted((a, b) => a - b)
      )
      for (const [at, expected] of values)
        assert.equal(projection.frame({ at }), expected)
    },
  }
}
