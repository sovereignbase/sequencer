import { afterEach, describe, expect, it } from 'vitest'
import { Projection, type Mode } from '../../../../src/typescript/class.js'
import { insertion, acknowledgement } from '../../../.shared/cues.ts'
import { sequenceMetadata } from '../../../../benchmark/.shared/sequence.ts'

describe.each(['tuple', 'value', 'map'] as const)(
  'Existing version competition in %s mode',
  (mode) => {
    it('chooses the same greatest identity for every delivery order, including uint32 boundaries', () => {
      for (const sessions of [
        [1, 2, 3],
        [0x7fffffff, 0x80000000, 0xffffffff],
      ]) {
        const operations = sessions.map((session, index) =>
          version(mode, session, String(index))
        )
        for (const order of permutations()) {
          const p = project(mode)
          for (const at of order) p.apply([p.id, operations[at]])
          expect(current(p)).toBe('2')
          expect(sequenceMetadata(p.sequence()[1]).insertions).toHaveLength(3)
          const changes: unknown[] = []
          p.addEventListener('change', (event) => changes.push(event.detail))
          for (const operation of operations) p.apply([p.id, operation])
          expect(changes).toEqual([])
        }
      }
    })

    it('breaks same-Session ties by logical start and promotes the surviving candidate', () => {
      const p = project(mode),
        changes: unknown[] = []
      p.addEventListener('change', (event) => changes.push(event.detail))
      p.apply([p.id, version(mode, 100, 'new', 2)])
      expect(current(p)).toBe('new')
      p.apply([p.id, version(mode, 100, 'old')])
      expect(changes).toHaveLength(1)
      p.apply([p.id, mask(mode, 100, 200, 2)])
      expect(current(p)).toBe('old')
      expect(changes).toHaveLength(2)
    })

    it('removes every observed candidate while preserving an unseen concurrent candidate', () => {
      const a = project(mode),
        b = project(mode, a.sequence()),
        packets: unknown[] = []
      for (const p of [a, b])
        p.apply([
          p.id,
          version(mode, 200, 'known'),
          version(mode, 300, 'winner'),
        ])
      b.apply([b.id, version(mode, 100, 'unseen')])
      a.addEventListener('gossip', (event) => packets.push(event.detail))
      remove(a)
      expect(current(a)).toBeUndefined()
      for (const packet of packets) {
        b.apply(packet)
        b.apply(packet)
      }
      a.apply([a.id, version(mode, 100, 'unseen')])
      expect(current(a)).toBe('unseen')
      expect(current(b)).toBe('unseen')
    })

    it('resolves a removal delivered before its target, including after hydration', () => {
      for (const restart of [false, true]) {
        let p = project(mode)
        p.apply([p.id, mask(mode, 100, 200)])
        if (restart) p = project(mode, p.sequence())
        p.apply([p.id, version(mode, 100, 'removed')])
        expect(current(p)).toBeUndefined()
        p.apply([p.id, version(mode, 50, 'concurrent')])
        expect(current(p)).toBe('concurrent')
      }
    })

    it('retains losing candidates through snapshots and idempotent merges', () => {
      const p = project(mode)
      for (let session = 1; session <= 100; ++session)
        p.apply([p.id, version(mode, session, String(session))])
      const snapshot = p.sequence(),
        restored = project(mode, snapshot),
        changes: unknown[] = []
      expect(sequenceMetadata(snapshot[1]).insertions).toHaveLength(100)
      expect(current(restored)).toBe('100')
      restored.addEventListener('change', (event) => changes.push(event.detail))
      restored.merge(snapshot)
      expect(changes).toEqual([])
      restored.apply([restored.id, mask(mode, 100, 201)])
      expect(current(restored)).toBe('99')
      expect(current(p)).toBe('100')
    })

    it('converges across every permutation of candidates and targeted removals', () => {
      const operations = [
        version(mode, 100, 'a'),
        version(mode, 200, 'b'),
        mask(mode, 200, 300),
      ]
      for (const order of permutations()) {
        const p = project(mode),
          violations: unknown[] = []
        p.addEventListener('violation', (event) =>
          violations.push(event.detail)
        )
        for (const at of order) p.apply([p.id, operations[at]])
        expect(violations).toEqual([])
        expect(current(p)).toBe('a')
      }
    })
  }
)

describe('Tuple indices', () => {
  it.each([4, undefined])(
    'promotes surviving candidates with capacity %s',
    (maxLength) => {
      const p = project('tuple', undefined, maxLength)
      for (const session of [400, 100, 300, 200])
        p.apply([p.id, version('tuple', session, String(session))])
      for (const [target, expected] of [
        [400, '300'],
        [200, '300'],
        [300, '100'],
        [100, undefined],
      ] as const) {
        p.apply([p.id, mask('tuple', target, target + 1000)])
        expect(current(p)).toBe(expected)
      }
    }
  )

  it('replays replacements and range removals without shifting indices', () => {
    const a = project('tuple'),
      b = project('tuple', a.sequence()),
      packets: unknown[] = []
    a.addEventListener('gossip', (event) => packets.push(event.detail))
    a.insert({ value: ['a', 'b', 'c'], at: 1 })
    a.replace({ value: ['x'], start: 1, end: 3 })
    for (const packet of packets.splice(0)) b.apply(packet)
    expect(b.footage()).toEqual([undefined, 'x', undefined, 'c'])
    expect(b.footage()).toEqual(a.footage())
    a.remove()
    for (const packet of packets) b.apply(packet)
    expect(b.footage()).toEqual([undefined, undefined, undefined, undefined])
  })

  it('compacts acknowledged masks and deleted versions while preserving stable indices', () => {
    const a = project('tuple'),
      b = project('tuple', a.sequence()),
      packets: unknown[] = [],
      replies: unknown[] = []
    a.addEventListener('gossip', (event) => packets.push(event.detail))
    b.addEventListener('gossip', (event) => replies.push(event.detail))
    a.insert({ value: ['a', 'b', 'c'], at: 1 })
    for (const packet of packets.splice(0)) b.apply(packet)
    a.remove({ start: 2, end: 3 })
    expect(sequenceMetadata(a.sequence()[1]).insertions).toHaveLength(4)
    for (const packet of packets) b.apply(packet)
    for (const reply of replies) a.apply(reply)
    for (const p of [a, b]) {
      const snapshot = p.sequence(),
        metadata = sequenceMetadata(snapshot[1])
      expect(metadata.insertions.map((row) => [row[2], row[5]])).toEqual([
        [1, 1],
        [3, 1],
      ])
      expect(snapshot[2]).toEqual(['a', 'c'])
      expect(metadata.frontiers).toEqual([[1], [2]])
      const restored = project('tuple', snapshot)
      expect(restored.length).toBe(4)
      expect(restored.footage()).toEqual([undefined, 'a', undefined, 'c'])
    }
  })

  it('retains removals until the missing Author retires', () => {
    const p = project('tuple')
    p.apply([p.id, version('tuple', 100, 'a')])
    p.remove({ start: 2, end: 3 })
    expect(sequenceMetadata(p.sequence()[1]).insertions).toHaveLength(2)
    p.retire(2)
    expect(sequenceMetadata(p.sequence()[1]).insertions).toEqual([])
    expect(sequenceMetadata(p.sequence()[1]).frontiers).toEqual([[1]])
  })
})

const instances: Projection<Mode, string>[] = []
afterEach(() => {
  for (const p of instances.splice(0)) p.destroy()
})

function project(
  mode: 'tuple' | 'value' | 'map',
  trustedSequence?: unknown,
  maxLength?: number
) {
  const p = new Projection<Mode, string>({
    mode,
    authorID: trustedSequence ? 2 : 1,
    trustedSequence,
    ...(mode === 'tuple' ? { maxLength } : {}),
  })
  instances.push(p)
  p.apply([p.id, acknowledgement([1]), acknowledgement([2])])
  return p
}
function version(mode: Mode, session: number, value: string, start = 0) {
  const cues = insertion([0, 0, mode === 'tuple' ? 2 : 0, session, start, 1])
  return mode === 'map'
    ? [cues, value, 'key']
    : [cues, mode === 'tuple' ? [value] : value]
}
function mask(mode: Mode, target: number, session: number, targetStart = 0) {
  const cues = insertion([
    target,
    targetStart,
    mode === 'tuple' ? 2 : 0,
    session,
    0,
    -1,
  ])
  return mode === 'map' ? [cues, undefined, 'key'] : [cues]
}
function current(p: Projection<Mode, string>) {
  return p.frame({ at: p.mode === 'map' ? 'key' : p.mode === 'tuple' ? 2 : 0 })
}
function remove(p: Projection<Mode, string>) {
  if (p.mode === 'tuple') p.remove({ start: 2, end: 3 })
  else if (p.mode === 'map') p.remove({ start: 'key' })
  else p.remove()
}
function permutations() {
  return [
    [0, 1, 2],
    [0, 2, 1],
    [1, 0, 2],
    [1, 2, 0],
    [2, 0, 1],
    [2, 1, 0],
  ]
}
