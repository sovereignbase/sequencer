import { createHash } from 'node:crypto'
import { readFileSync, readdirSync } from 'node:fs'
import { encode, decode } from '@msgpack/msgpack'
import { describe, expect, it } from 'vitest'
import { Projection as Baseline } from 'sequencer-1x-baseline'
import { Projection } from '../../../dist/index.js'
import { project, state } from '../.shared/projection.ts'
import type { Artifact, Fixture } from '../.shared/fixture.ts'

const fixtures: Fixture[] = []
for (const name of readdirSync(new URL('./', import.meta.url)).sort())
  if (/^\d+\.\d+\.\d+\.ts$/.test(name))
    fixtures.push(
      ...(await import(/* @vite-ignore */ new URL(name, import.meta.url).href))
        .fixtures
    )

describe('1.x MessagePack artifacts', () => {
  it('keeps every captured file and SHA-256 unchanged', () => {
    const expected = new Set<string>()
    for (const fixture of fixtures)
      for (const artifact of [
        fixture.initial,
        fixture.gossip,
        ...fixture.snapshots,
      ]) {
        expected.add(artifact.file)
        load(artifact)
      }
    const files = readdirSync(root, { recursive: true })
      .filter((name) => String(name).endsWith('.msgpack'))
      .map((name) => String(name).replaceAll('\\', '/'))
    expect(new Set(files)).toEqual(expected)
  })

  for (const fixture of fixtures)
    describe(fixture.name, () => {
      it('applies the captured Gossip, including acknowledgements and redelivery', () => {
        const replica = project(fixture.options, load(fixture.initial))
        try {
          const entries = load(fixture.gossip) as unknown[]
          let start = 0
          for (const checkpoint of fixture.replay) {
            replica.apply(
              entries.slice(start, checkpoint.end),
              fixture.options.mode === 'text',
              fixture.options.binary
            )
            if (checkpoint.retire !== undefined)
              replica.retire(checkpoint.retire)
            expect(state(replica, fixture.options), checkpoint.stage).toEqual(
              checkpoint.expected
            )
            start = checkpoint.end
          }
          expect(start).toBe(entries.length)
          expect(state(replica, fixture.options)).toEqual(fixture.expected)
        } finally {
          replica.destroy()
        }
      })

      for (const snapshot of fixture.snapshots)
        it(`restores, merges and re-exports ${snapshot.file.split('/').at(-1)}`, () => {
          const packet = load(snapshot)
          const restored = project(
            fixture.options,
            packet,
            snapshot.stringEncoded
          )
          const merged = project(fixture.options)
          try {
            expect(state(restored, fixture.options)).toEqual(snapshot.expected)
            expect(
              merged.merge(
                packet,
                fixture.options.mode === 'text',
                snapshot.binaryEncoded
              )
            ).toBeDefined()
            expect(state(merged, fixture.options)).toEqual(snapshot.expected)
            const currentPacket = decode(
              encode(
                restored.sequence(
                  snapshot.stringEncoded,
                  snapshot.binaryEncoded
                )
              )
            )
            const oldReader = project(
              fixture.options,
              currentPacket,
              snapshot.stringEncoded,
              Baseline as unknown as typeof Projection
            )
            try {
              expect(state(oldReader, fixture.options)).toEqual(
                snapshot.expected
              )
            } finally {
              oldReader.destroy()
            }
          } finally {
            restored.destroy()
            merged.destroy()
          }
        })
    })
})

const root = new URL('../../../artifacts/1.x/', import.meta.url)

/** Checks integrity before decoding any disk or network payload. */
function load(artifact: Artifact): unknown {
  const bytes = readFileSync(new URL(artifact.file, root))
  expect(createHash('sha256').update(bytes).digest('hex'), artifact.file).toBe(
    artifact.sha256
  )
  return decode(bytes)
}
