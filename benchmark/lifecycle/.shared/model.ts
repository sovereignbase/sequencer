import assert from 'node:assert/strict'
import type { Random } from '../../.shared/support.ts'
import type { Method, Model, Placement } from './types.ts'

/** Expected ordered content contains no Sequencer state or replication history. */
export function orderedModel(
  mode: 'list' | 'text' | 'tuple',
  random: Random,
  capacity = 0
): Model {
  const values: (number | string | undefined)[] =
    Array(capacity).fill(undefined)
  return {
    indexed: true,
    get count() {
      return values.length
    },
    target(method: Method, placement: Placement) {
      const extent =
        values.length + (method === 'insert' && mode !== 'tuple' ? 1 : 0)
      if (!extent || placement === 'head') return 0
      if (placement === 'tail') return extent - 1
      if (placement === 'middle') return Math.floor(extent / 2)
      if (placement === 'sameIndex') return Math.min(7, extent - 1)
      return random.integer(extent)
    },
    insertable(at) {
      return mode !== 'tuple' || values[at!] === undefined
    },
    value(at) {
      return values[at!]
    },
    change(method, at, serial) {
      const value = mode === 'text' ? character(serial) : serial
      if (mode === 'tuple')
        values[at!] = method === 'remove' ? undefined : value
      else if (method === 'remove') values.splice(at!, 1)
      else values.splice(at!, method === 'insert' ? 0 : 1, value)
    },
    verify(_owner, footage, attachments) {
      assert.deepEqual(footage, mode === 'text' ? values.join('') : values)
      if (mode !== 'tuple') assert.deepEqual(attachments, [])
    },
  }
}

export function character(serial: number): string {
  return String.fromCharCode(97 + (serial % 26))
}
