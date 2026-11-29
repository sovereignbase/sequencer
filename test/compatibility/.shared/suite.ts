import { sequenceInsertions } from '../../.shared/sequence.ts'
import { Projection, SequencerError } from '../../../dist/index.js'
import type { Sequence } from '../../../dist/index.js'
/** Portable named check result; null error means the public-API expectation passed. */
export type Outcome = {
  name: string
  error: string | null
}
/** Passes retained state through JSON, exercising the ordinary transport representation. */
function snapshot<T>(projection: Projection<T>): Sequence<T> {
  return JSON.parse(JSON.stringify(projection.sequence()))
}
/** Uses value identity, preserving NaN, bigint and generic Footage object semantics. */
function equal(actual: unknown, expected: unknown): void {
  if (!Object.is(actual, expected))
    throw new Error(`Expected ${String(expected)}, received ${String(actual)}`)
}
/** Checks maintained length, bulk Footage, indexed reads and an inclusive inner range together. */
function check<T>(projection: Projection<T>, expected: T[]): void {
  equal(projection.length(), expected.length)
  const values = projection.values()
  equal(values.length, expected.length)
  for (let index = 0; index < expected.length; ++index) {
    equal(values[index], expected[index])
    equal(projection.value(index), expected[index])
  }
  if (expected.length > 2) {
    const range = projection.values(1, expected.length - 2)
    equal(range.length, expected.length - 2)
    for (let index = 0; index < range.length; ++index)
      equal(range[index], expected[index + 1])
  }
}
/**
 * Executes the same public contracts inside every target runtime.
 * @param Constructor Packaged ESM Projection by default, or the target's imported constructor.
 * @param ErrorConstructor Error class exported by the same package format as Constructor.
 * @returns Named outcomes retaining every failure instead of stopping at the first case.
 */
export function runSuite(
  Constructor: typeof Projection = Projection,
  ErrorConstructor: typeof SequencerError = SequencerError
): Outcome[] {
  const cases: Array<[string, () => void]> = [
    ...([false, true] as const).map((binary): [string, () => void] => [
      `range attachments with ${binary ? 'binary' : 'numeric'} words`,
      () => {
        const author = new Constructor<string, string>(
            1,
            undefined,
            undefined,
            true,
            { enabled: true, inherited: true }
          ),
          peer = new Constructor<string, string>(
            2,
            undefined,
            undefined,
            true,
            { enabled: true }
          )
        let restored: Projection<string, string> | undefined
        try {
          author.apply([[1], [2]])
          peer.apply([[1], [2]])
          peer.apply(author.insert('ab', 0, binary, 'A'))
          peer.apply(author.insert('c', 2, binary))
          peer.apply(author.replace('b', 1, 1, binary, 'B'))
          const acknowledgement = peer.apply(author.remove(0, 0, binary))![1]
          if (acknowledgement) author.apply(acknowledgement)
          const expected = JSON.stringify([
            [0, 1, 'B'],
            [1, 2, 'A'],
          ])
          equal(JSON.stringify(author.attachments()), expected)
          equal(JSON.stringify(peer.attachments()), expected)
          equal(JSON.stringify(peer.value(0, true)), '["b","B"]')
          equal(
            JSON.stringify(peer.values(0, 1, true, true)),
            '[["b","B"],["c","A"]]'
          )
          const sequence = author.sequence(true, binary)
          restored = new Constructor<string, string>(
            3,
            binary ? sequence : JSON.parse(JSON.stringify(sequence)),
            undefined,
            true
          )
          equal(restored.values(undefined, undefined, true), 'bc')
          equal(JSON.stringify(restored.attachments()), expected)
          restored.batch((edit) => {
            edit.replace('x', 0, 0, 'C')
            edit.replace('c', 1, 1, 'D')
          })
          equal(restored.values(undefined, undefined, true), 'xc')
          equal(
            JSON.stringify(restored.attachments()),
            JSON.stringify([
              [0, 1, 'C'],
              [1, 2, 'D'],
            ])
          )
        } finally {
          restored?.destroy()
          peer.destroy()
          author.destroy()
        }
      },
    ]),
    [
      'structured errors and destruction',
      () => {
        const cause = new Error('Underlying failure')
        const error = new ErrorConstructor(
          'NATIVE_OPERATION_FAILED',
          'Operation failed.',
          { cause }
        )
        equal(error instanceof Error, true)
        equal(error.name, 'SequencerError')
        equal(error.code, 'NATIVE_OPERATION_FAILED')
        equal(error.message, '{@sovereignbase/sequencer} Operation failed.')
        equal(error.cause, cause)
        equal(
          new ErrorConstructor('PROJECTION_DESTROYED').message,
          '{@sovereignbase/sequencer} PROJECTION_DESTROYED'
        )
        const projection = new Constructor<number>(1)
        projection.insert([1], 0)
        projection.destroy()
        projection.destroy()
        let failure: unknown
        try {
          projection.length()
        } catch (error) {
          failure = error
        }
        equal(failure instanceof ErrorConstructor, true)
        const destroyed = failure as SequencerError
        equal(destroyed.code, 'PROJECTION_DESTROYED')
        equal(
          destroyed.message,
          '{@sovereignbase/sequencer} Projection has been destroyed.'
        )
        const active = new Constructor<number>(1)
        const input = new Proxy([1], {
          get(target, property, receiver) {
            if (property === 'length') throw cause
            return Reflect.get(target, property, receiver)
          },
        })
        try {
          try {
            active.insert(input, 0)
          } catch (error) {
            failure = error
          }
          equal(failure instanceof ErrorConstructor, true)
          const unexpected = failure as SequencerError
          equal(unexpected.code, 'UNKNOWN_ERROR')
          equal(
            unexpected.message,
            '{@sovereignbase/sequencer} Projection.insert() failed.'
          )
          equal(unexpected.cause, cause)
        } finally {
          active.destroy()
        }
      },
    ],
    [
      'local editing lifecycle',
      () => {
        const projection = new Constructor<string>(1)
        check(projection, [])
        projection.insert(['a', 'b', 'c'], 0)
        check(projection, ['a', 'b', 'c'])
        projection.insert(['head'], 0)
        projection.insert(['tail'], projection.length())
        projection.insert(['middle'], 2)
        check(projection, ['head', 'a', 'middle', 'b', 'c', 'tail'])
        projection.replace(['B', 'C'], 3, 4)
        check(projection, ['head', 'a', 'middle', 'B', 'C', 'tail'])
        projection.remove(2, 2)
        projection.remove(0, 0)
        projection.remove(projection.length() - 1)
        check(projection, ['a', 'B', 'C'])
        projection.remove()
        check(projection, [])
        projection.insert(['again'], 0)
        check(projection, ['again'])
      },
    ],
    [
      'Footage identity and value types',
      () => {
        // These values cannot all pass through JSON; Footage must remain JavaScript-owned.
        const values = ['ää😀', 42, false, null, undefined, NaN, 3n]
        const projection = new Constructor<(typeof values)[number]>(1)
        const inserted = projection.insert(values, 0)
        equal(
          (
            inserted[0] as import('../../../dist/index.js').Insertion<unknown>
          )[1],
          values
        )
        check(projection, values)
        check(new Constructor(2, projection.sequence()), values)
      },
    ],
    ...(['ordered', 'shuffled', 'reverse'] as const).map(
      (order): [string, () => void] => [
        `${order} delivery and duplicate apply`,
        () => {
          const author = new Constructor<string>(1)
          const updates = [
            author.insert(['a', 'b', 'c'], 0),
            author.insert(['X'], 1),
            author.remove(2, 2),
            author.replace(['Z'], 2, 2),
          ].flat()
          check(author, ['a', 'X', 'Z'])
          const indices = updates.map((_, index) => index)
          if (order === 'reverse') indices.reverse()
          if (order === 'shuffled') {
            let seed = 42
            for (let index = indices.length - 1; index > 0; --index) {
              seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
              const other = seed % (index + 1)
              ;[indices[index], indices[other]] = [
                indices[other],
                indices[index],
              ]
            }
          }
          const receiver = new Constructor<string>(2)
          // Duplicate each delivery, including unresolved dependencies, to test idempotent replay.
          for (const index of indices) {
            equal(receiver.apply([updates[index]]) !== undefined, true)
            receiver.apply([updates[index]])
          }
          check(receiver, ['a', 'X', 'Z'])
        },
      ]
    ),
    [
      'concurrent insertion tie-break',
      () => {
        const root = [
          [0, 0, 0, 100, 0, 2],
          ['a', 'b'],
        ]
        const lower = [[100, 0, 1, 200, 0, 1], ['L']]
        const higher = [[100, 0, 1, 300, 0, 1], ['H']]
        for (const updates of [
          [root, lower, higher],
          [higher, lower, root],
        ]) {
          const projection = new Constructor<string>(1)
          for (const update of updates) projection.apply([update])
          check(projection, ['a', 'H', 'L', 'b'])
        }
      },
    ],
    [
      'merge and duplicate merge over JSON',
      () => {
        const source = new Constructor<string>(1)
        source.insert(['a', 'b', 'c'], 0)
        const initial = snapshot(source)
        const receiver = new Constructor<string>(2)
        equal(receiver.merge(initial) !== undefined, true)
        // Register the receiver before removal so its missing masks cannot compact.
        source.apply([[receiver.actorID]])
        check(receiver, ['a', 'b', 'c'])
        equal(receiver.merge(initial) !== undefined, true)
        check(receiver, ['a', 'b', 'c'])
        source.replace(['X'], 1, 1)
        equal(receiver.merge(snapshot(source)) !== undefined, true)
        check(receiver, ['a', 'X', 'c'])
      },
    ],
    ...([false, true] as const).map((compact): [string, () => void] => [
      `snapshot/hydration with compaction ${compact}`,
      () => {
        const projection = new Constructor<string>(1)
        projection.insert(['a', 'b', 'c'], 0)
        // A silent active Actor blocks history compaction while visible behavior remains identical.
        if (!compact) projection.apply([[2]])
        projection.remove(1, 1)
        projection.insert(['X'], 1)
        check(projection, ['a', 'X', 'c'])
        const retained = snapshot(projection)
        equal(
          sequenceInsertions(retained).some(
            (entry) => ((entry[0] as ReadonlyArray<number>)[5] | 0) < 0
          ),
          !compact
        )
        equal(retained[1].length, compact ? 3 : 4)
        let hydrated = new Constructor<string>(1, retained)
        for (let cycle = 0; cycle < 3; ++cycle) {
          check(hydrated, ['a', 'X', 'c'])
          hydrated = new Constructor(1, snapshot(hydrated))
        }
        check(projection, ['a', 'X', 'c'])
        hydrated.insert(['tail'], hydrated.length())
        check(hydrated, ['a', 'X', 'c', 'tail'])
      },
    ]),
    [
      'string snapshot Footage, hydration and merge',
      () => {
        const source = new Constructor<string>(1)
        const text = 'a😀b\0é'
        source.insert(text.split(''), 0)
        const encoded = source.sequence(true)
        equal(encoded[1], text)
        const restored = new Constructor<string>(
          2,
          JSON.parse(JSON.stringify(encoded))
        )
        const receiver = new Constructor<string>(3)
        try {
          check(restored, text.split(''))
          const view: Array<string | undefined> = []
          for (const [from, to, footage] of receiver.merge(encoded)![0])
            view.splice(from, to - from, ...(footage ?? []))
          equal(view.join(''), text)
          check(receiver, text.split(''))
          restored.insert(['!'], restored.length())
          check(restored, (text + '!').split(''))
        } finally {
          source.destroy()
          restored.destroy()
          receiver.destroy()
        }
      },
    ],
    [
      'string Footage replay and retained hydration',
      () => {
        const source = new Constructor<string>(1)
        const receiver = new Constructor<string>(2)
        let restored: Projection<string> | undefined
        const text = 'a😀\0\ud800'.repeat(1024)
        try {
          const gossip = source.insert(text, 0)
          equal(receiver.apply(gossip, true)![0][0][2], text)
          restored = new Constructor<string>(
            3,
            JSON.parse(JSON.stringify(receiver.sequence(true))),
            undefined,
            true
          )
          equal(restored.values(undefined, undefined, true), text)
          check(restored, text.split(''))
          restored.replace('X', 1, 2)
          equal(
            restored.values(undefined, undefined, true),
            'aX' + text.slice(3)
          )
        } finally {
          source.destroy()
          receiver.destroy()
          restored?.destroy()
        }
      },
    ],
    [
      'packed words replay and hydration',
      () => {
        const source = new Constructor<string>(1)
        const receiver = new Constructor<string>(2)
        let restored: Projection<string> | undefined
        try {
          source.apply([[1], [2]])
          receiver.apply([[1], [2]])
          const gossip = source.insert('ab😀', 0, true)
          equal(gossip[0][0] instanceof Uint8Array, true)
          equal(receiver.apply(gossip, true, true)![0][0][2], 'ab😀')
          const result = receiver.apply(source.remove(1, 1, true), true, true)!
          equal(result[1]![0] instanceof Uint8Array, true)
          source.apply(result[1]!)
          const snapshot = receiver.sequence(true, true)
          equal(snapshot[0] instanceof Uint8Array, true)
          restored = new Constructor<string>(
            2,
            [snapshot[0].slice(), snapshot[1]],
            undefined,
            true
          )
          equal(restored.values(undefined, undefined, true), 'a😀')
          check(restored, source.values())
        } finally {
          source.destroy()
          receiver.destroy()
          restored?.destroy()
        }
      },
    ],
    [
      'batched editing replay',
      () => {
        const source = new Constructor<string>(1),
          receiver = new Constructor<string>(2)
        try {
          source.apply([[1], [2]])
          receiver.apply([[1], [2]])
          const gossip = source.batch((edit) => {
            edit.insert('a😀b', 0)
            edit.replace('X', 1, 2)
            edit.remove(2, 2)
            edit.insert('!', source.length())
            edit.insert('?', source.length())
          })
          equal(gossip.length, 1)
          equal(gossip[0][0] instanceof Uint8Array, true)
          const result = receiver.apply(gossip, true, true)
          equal(result !== undefined, true)
          source.apply(result?.[1] ?? [])
          equal(receiver.values(undefined, undefined, true), 'aX!?')
          check(receiver, source.values())
          equal(receiver.apply(gossip)![0].length, 0)
        } finally {
          source.destroy()
          receiver.destroy()
        }
      },
    ],
    [
      'large snapshot Footage and hydration',
      () => {
        const source = new Constructor<number>(1)
        let restored: Projection<number> | undefined
        const count = 17_000
        const expected = Array.from(
          { length: count },
          (_, index) => count - index - 1
        )
        try {
          for (let value = 0; value < count; ++value) source.insert([value], 0)
          restored = new Constructor<number>(2, snapshot(source))
          check(source, expected)
          check(restored, expected)
        } finally {
          source.destroy()
          restored?.destroy()
        }
      },
    ],
    [
      'indexed reads across hydrated jumps',
      () => {
        const source = new Constructor<number>(1)
        const expected = Array.from({ length: 128 }, (_, index) => index)
        for (const value of expected) source.insert([value], source.length())
        const hydrated = new Constructor<number>(2, source.sequence())
        for (let index = 0; index < expected.length; ++index) {
          const at = (index * 37) % expected.length
          equal(hydrated.value(at), expected[at])
        }
        hydrated.insert([-1], 63)
        expected.splice(63, 0, -1)
        check(hydrated, expected)
      },
    ],
  ]
  const outcomes: Outcome[] = []
  for (const [name, run] of cases) {
    try {
      run()
      outcomes.push({ name, error: null })
    } catch (error) {
      outcomes.push({
        name,
        error:
          error instanceof Error
            ? `${error.message}\n${error.stack ?? ''}`
            : String(error),
      })
    }
  }
  return outcomes
}
