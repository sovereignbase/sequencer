import { Projection, SequencerError, type Mode } from '../../../dist/index.js'
import { checkSanitizers } from '../../.runWith/check.ts'

/** A portable check's name and failure, collected independently of the host runner. */
export type Outcome = { name: string; error: string | null }

/** Runs identical public contracts against ESM and CommonJS package exports. */
export function runSuite(
  Constructor: typeof Projection = Projection,
  ErrorConstructor: typeof SequencerError = SequencerError
): Outcome[] {
  type Peer = Projection<Mode, unknown, unknown>
  const owned: Peer[] = []
  function project(mode: Mode, authorID = 1, trustedSequence?: unknown) {
    const projection = new Constructor<Mode, unknown, unknown>({
      mode,
      authorID,
      trustedSequence,
    })
    owned.push(projection)
    return projection
  }
  const cases: [string, () => void][] = modes().flatMap(
    (mode): [string, () => void][] => [
      [
        `${mode}: editing and indexed reads`,
        () => {
          const projection = project(mode)
          write(projection, 1)
          equal(projection.frame(), mode === 'text' ? '1' : 1)
          write(projection, 2)
          equal(projection.frame(), mode === 'text' ? '2' : 2)
          projection.remove()
          equal(projection.frame(), undefined)
          equal(projection.length, mode === 'tuple' ? 1 : 0)
        },
      ],
      [
        `${mode}: reverse delivery, duplicate apply and snapshot hydration`,
        () => {
          const source = project(mode),
            snapshot = source.sequence(),
            receiver = project(mode, 2, snapshot),
            packets: unknown[] = [],
            changes: unknown[] = [],
            violations: unknown[] = []
          source.merge(receiver.sequence())
          source.addEventListener('gossip', (event) =>
            packets.push(event.detail)
          )
          receiver.addEventListener('violation', (event) =>
            violations.push(event.detail)
          )
          write(source, 1)
          write(source, 2)
          source.remove()
          write(source, 3)
          for (const packet of packets.slice().reverse()) receiver.apply(packet)
          same(view(receiver), view(source))
          receiver.addEventListener('change', (event) =>
            changes.push(event.detail)
          )
          for (const packet of packets) receiver.apply(packet)
          same(changes, [])
          same(violations, [])
          const checkpoint = receiver.sequence(),
            restored = project(mode, 3, checkpoint)
          same(view(restored), view(source))
          restored.merge(checkpoint)
          same(view(restored), view(source))
        },
      ],
      [
        `${mode}: group changes are immediate and Gossip is packed once`,
        () => {
          const source = project(mode),
            receiver = project(mode, 2, source.sequence()),
            packets: unknown[] = [],
            changes: unknown[] = []
          source.addEventListener('gossip', (event) =>
            packets.push(event.detail)
          )
          source.addEventListener('change', (event) =>
            changes.push(event.detail)
          )
          source.group(() => {
            write(source, 1)
            equal(changes.length, 1)
            write(source, 2)
            equal(changes.length, 2)
            equal(packets.length, 0)
          })
          equal(packets.length, 1)
          receiver.apply(packets[0])
          same(view(receiver), view(source))
        },
      ],
      [
        `${mode}: invalid remote data reports its original reference`,
        () => {
          const projection = project(mode),
            input = { malformed: true },
            violations: unknown[] = []
          projection.addEventListener('violation', (event) =>
            violations.push(event.detail)
          )
          projection.apply(input)
          projection.merge(input)
          equal(violations.length, 2)
          equal(violations[0], input)
          equal(violations[1], input)
          equal(projection.length, 0)
        },
      ],
      [
        `${mode}: acknowledged removal, Author retirement and checkpoint`,
        () => {
          const source = project(mode),
            receiver = project(mode, 2, source.sequence()),
            packets: unknown[] = [],
            replies: unknown[] = []
          source.merge(receiver.sequence())
          source.addEventListener('gossip', (event) =>
            packets.push(event.detail)
          )
          receiver.addEventListener('gossip', (event) =>
            replies.push(event.detail)
          )
          write(source, 1)
          for (const packet of packets.splice(0)) receiver.apply(packet)
          source.remove()
          for (const packet of packets.splice(0)) receiver.apply(packet)
          for (const reply of replies) source.apply(reply)
          source.retire(2)
          const restored = project(mode, 3, source.sequence())
          same(view(restored), view(source))
          equal(restored.frame(), undefined)
        },
      ],
      [
        `${mode}: event dispatch, listener removal and idempotent destruction`,
        () => {
          const projection = project(mode),
            received: unknown[] = [],
            detail = { rejected: mode }
          const listener = (event: Event & { detail: unknown }) =>
            received.push(event.detail)
          projection.addEventListener('violation', listener)
          projection.dispatchEvent('violation', detail)
          projection.removeEventListener('violation', listener)
          projection.dispatchEvent('violation', detail)
          equal(received.length, 1)
          equal(received[0], detail)
          projection.destroy()
          projection.destroy()
          let failure: unknown
          try {
            projection.sequence()
          } catch (error) {
            failure = error
          }
          equal(failure instanceof ErrorConstructor, true)
          equal((failure as SequencerError).code, 'PROJECTION_DESTROYED')
        },
      ],
    ]
  )
  for (const mode of ['list', 'text'] as const)
    cases.push([
      `${mode}: attachments and inheritance`,
      () => {
        const p = new Constructor<Mode, string, string>({
          mode,
          authorID: 1,
          attachments: { inheritance: true },
        })
        owned.push(p)
        p.insert({
          value: mode === 'text' ? 'ab' : ['a', 'b'],
          at: 0,
          attachment: 'bold',
        })
        p.insert({ value: mode === 'text' ? 'c' : ['c'], at: 2 })
        same(p.attachments(), [0, 3, 'bold'])
        same(p.frame({ at: 1, withAttachment: true }), ['b', 'bold'])
        same(p.footage({ withAttachments: true }), [
          [mode === 'text' ? 'abc' : ['a', 'b', 'c'], 'bold'],
        ])
        const restored = project(mode, 2, p.sequence())
        same(restored.attachments(), p.attachments())
      },
    ])
  for (const mode of ['map', 'value'] as const)
    cases.push([
      `${mode}: scalar array identity`,
      () => {
        const p = project(mode),
          value = ['file-part-1', 'file-part-2']
        p.insert({ value, at: mode === 'map' ? 0 : undefined })
        equal(p.frame(), value)
        const restored = project(mode, 2, p.sequence())
        equal(restored.frame(), value)
        equal(restored.length, 1)
      },
    ])
  cases.push([
    'unexpected platform errors retain their cause and public call',
    () => {
      const p = project('list'),
        cause = new Error('application getter'),
        input = new Proxy([], {
          get(target, key, receiver) {
            if (key === 'length') throw cause
            return Reflect.get(target, key, receiver)
          },
        })
      let failure: unknown
      try {
        p.insert({ value: input, at: 0 })
      } catch (error) {
        failure = error
      }
      equal(failure instanceof ErrorConstructor, true)
      equal((failure as SequencerError).code, 'UNKNOWN_ERROR')
      equal((failure as SequencerError).cause, cause)
      equal(
        (failure as SequencerError).message.includes('Projection.insert()'),
        true
      )
    },
  ])
  cases.push([
    'large UTF-16 text snapshots retain NUL and surrogate code units',
    () => {
      const text = 'a\0😀\ud800'.repeat(20_000),
        p = project('text')
      p.insert({ value: text, at: 0 })
      const restored = project('text', 2, p.sequence())
      equal(restored.footage(), text)
      equal(restored.length, text.length)
      equal(restored.frame({ at: text.length - 1 }), text[text.length - 1])
    },
  ])
  cases.push([
    'large list snapshots and indexed traversal',
    () => {
      const p = project('list'),
        expected = Array.from({ length: 17_000 }, (_, at) => at)
      p.insert({ value: expected, at: 0 })
      const restored = project('list', 2, p.sequence())
      same(restored.footage(), expected)
      for (let at = 0; at < expected.length; at += 37)
        equal(restored.frame({ at }), at)
      restored.insert({ value: [-1], at: 63 })
      expected.splice(63, 0, -1)
      same(restored.footage(), expected)
    },
  ])
  return cases.map(([name, run]) => {
    try {
      run()
      return { name, error: null }
    } catch (error) {
      return {
        name,
        error:
          error instanceof Error
            ? `${error.message}\n${error.stack ?? ''}`
            : String(error),
      }
    } finally {
      for (const p of owned.splice(0)) p.destroy()
      checkSanitizers()
    }
  })
}

function modes() {
  return ['map', 'list', 'text', 'tuple', 'value'] as const
}
function equal(actual: unknown, expected: unknown) {
  if (!Object.is(actual, expected))
    throw new Error(`Expected ${String(expected)}, received ${String(actual)}`)
}
function same(actual: unknown, expected: unknown) {
  equal(JSON.stringify(actual), JSON.stringify(expected))
}
function view(projection: Projection<Mode, unknown, unknown>) {
  return projection.mode === 'map'
    ? projection.footage({ withAttachments: true })
    : projection.footage()
}
function write(projection: Projection<Mode, unknown, unknown>, value: number) {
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
