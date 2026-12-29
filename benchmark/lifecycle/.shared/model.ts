import assert from 'node:assert/strict'
import type { Random } from '../../.shared/support.ts'
import type { Method, Model, Placement } from './types.ts'

/** Expected content and positive roots; acknowledged masks have no surviving Footage. */
export function orderedModel(
  mode: 'list' | 'text' | 'tuple',
  random: Random,
  capacity = 0
): Model {
  const values: (number | string | undefined)[] =
    Array(capacity).fill(undefined)
  const roots: number[] = []
  const references = new Map<number, number>()
  const versions = Array<number>(capacity).fill(0)
  let nextRoot = 0
  let retained = 0
  const release = (root: number) => {
    const count = references.get(root)! - 1
    if (count) references.set(root, count)
    else references.delete(root)
  }
  return {
    indexed: true,
    get count() {
      return values.length
    },
    get retainedCount() {
      return mode === 'tuple' ? retained : references.size
    },
    insertionValue(at, serial) {
      return mode === 'tuple'
        ? ((values[at!] as number | undefined) ?? serial)
        : serial
    },
    target(method: Method, placement: Placement, phase) {
      if (
        mode === 'tuple' &&
        method === 'remove' &&
        (phase === 'down' || placement === 'random')
      ) {
        const occupied: number[] = []
        for (let at = 0; at < capacity; ++at)
          if (values[at] !== undefined) occupied.push(at)
        if (!occupied.length) return 0
        if (placement === 'head') return occupied[0]
        if (placement === 'tail') return occupied.at(-1)!
        if (placement === 'middle')
          return occupied[Math.floor(occupied.length / 2)]
        if (placement === 'sameIndex') return Math.min(7, capacity - 1)
        return occupied[random.integer(occupied.length)]
      }
      const extent =
        values.length + (method === 'insert' && mode !== 'tuple' ? 1 : 0)
      if (!extent || placement === 'head') return 0
      if (placement === 'tail') return extent - 1
      if (placement === 'middle') return Math.floor(extent / 2)
      if (placement === 'sameIndex') return Math.min(7, extent - 1)
      return random.integer(extent)
    },
    value(at) {
      return values[at!]
    },
    change(method, at, serial, extended) {
      const value = mode === 'text' ? character(serial) : serial
      if (mode === 'tuple') {
        retained -= versions[at!]
        versions[at!] =
          method === 'remove' ? 0 : method === 'replace' ? 1 : versions[at!] + 1
        retained += versions[at!]
        values[at!] = method === 'remove' ? undefined : value
      } else {
        if (method !== 'insert') release(roots.splice(at!, 1)[0])
        if (method !== 'remove') {
          const root = extended ? roots[at! - 1] : ++nextRoot
          assert(root !== undefined, 'Extension has no preceding positive root')
          roots.splice(at!, 0, root)
          references.set(root, (references.get(root) ?? 0) + 1)
        }
        if (method === 'remove') values.splice(at!, 1)
        else values.splice(at!, method === 'insert' ? 0 : 1, value)
      }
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
