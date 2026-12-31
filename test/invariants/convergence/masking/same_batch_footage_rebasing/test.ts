import {
  emptySequence,
  publish,
  observe,
} from '../../../../.helpers/replica.ts'
import { insertion } from '../../../../.shared/cues.ts'
/** Same-batch masks cannot rebase Footage before consumer Splices read their original spans. */
import { expect, it } from 'vitest'
import { Projection } from '../../../../../src/typescript/class.ts'
it.each(['apply', 'merge'] as const)(
  '%s preserves Splice Footage before same-batch masking rebases its binding',
  async (method) => {
    const origin = new Projection<'list', string>({
      mode: 'list',

      trustedSequence: emptySequence,
    })
    origin.insert({ value: ['root'], at: 0 })
    const snapshot = origin.sequence()
    const author = new Projection<'list', string>({
      mode: 'list',

      trustedSequence: snapshot,
    })
    const receiver = new Projection<'list', string>({
      mode: 'list',

      trustedSequence: snapshot,
    })
    try {
      const delta = [
        author.id,
        ...publish(author, () =>
          author.insert({ value: ['a', 'b', 'c', 'd', 'e'], at: 0 })
        ).slice(1),
        ...publish(author, () => author.remove({ start: 0, end: 3 })).slice(1),
      ]
      const before: Array<string | undefined> = receiver.footage()
      const result =
        method === 'merge'
          ? observe(receiver, () => receiver.merge(author.sequence()))
          : observe(receiver, () => receiver.apply(delta))
      expect(result).toBeDefined()
      for (const [from, to, values] of result.changes)
        before.splice(from, to - from, ...(values ?? []))
      expect(receiver.footage()).toEqual(['d', 'e', 'root'])
      expect(before).toEqual(receiver.footage())
    } finally {
      origin.destroy()
      author.destroy()
      receiver.destroy()
    }
  }
)
