import { describe, expect, it } from 'vitest'
import { Projection as Baseline } from 'sequencer-1x-baseline'
import { Projection, SequencerError } from '../../../dist/index.js'
import { runSuite } from '../../compatibility/.shared/suite.ts'
import { project, state } from '../.shared/projection.ts'
import type { Options } from '../.shared/fixture.ts'

describe('1.x public API', () => {
  it('retains the released public methods', () => {
    for (const key of Object.getOwnPropertyNames(Baseline.prototype))
      expect(typeof Reflect.get(Projection.prototype, key), key).toBe(
        'function'
      )
  })

  for (const outcome of runSuite(Projection, SequencerError))
    it(outcome.name, () => {
      expect(outcome.error).toBeNull()
    })

  for (const mode of ['array', 'text', 'tuple-fixed', 'tuple-dynamic'] as const)
    for (const binary of [false, true])
      it(`sends current ${mode} ${binary ? 'binary' : 'numeric'} operations to 1.4.1`, () => {
        const options: Options = {
          mode,
          binary,
          ...(!mode.startsWith('tuple')
            ? { attachments: { enabled: true, inherited: true } }
            : {}),
        }
        const writer = project(options)
        const peer = new Baseline<unknown, string>(
          5,
          undefined,
          mode.startsWith('tuple')
            ? {
                enabled: true,
                ...(mode === 'tuple-fixed' ? { maxLength: 8 } : {}),
              }
            : undefined,
          mode === 'text',
          options.attachments
        )
        try {
          writer.merge(peer.sequence(), mode === 'text', binary)
          peer.merge(writer.sequence(), mode === 'text', binary)
          const content = mode === 'text' ? 'abc' : [1, 2, 3]
          const edits = [
            () => writer.insert(content, 0, binary, 'A'),
            () =>
              writer.replace(mode === 'text' ? 'x' : [4], 1, 1, binary, 'B'),
            () =>
              writer.batch((editor) => {
                editor.insert(mode === 'text' ? 'y' : [5], 0, 'C')
                editor.remove(2, 2)
              }),
            () => writer.remove(0, 0, binary),
          ]
          for (const edit of edits) {
            const result = peer.apply(edit(), mode === 'text', binary)
            expect(result).toBeDefined()
            if (result?.[1]) writer.apply(result[1], mode === 'text', binary)
            expect(
              state(peer as unknown as Projection<unknown, string>, options)
            ).toEqual(state(writer, options))
          }
        } finally {
          writer.destroy()
          peer.destroy()
        }
      })
})
