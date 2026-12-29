import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { browserRuntime, loadProjection } from '../../.helpers/browser.ts'

describe.each(['map', 'list', 'text', 'tuple', 'value'] as const)(
  'Browser convergence in %s mode',
  (mode) => {
    it('converges after opposite Gossip delivery orders', async () => {
      const page = await runtime.browser.newPage()
      try {
        await loadProjection(page, runtime.source)
        const result = await page.evaluate((mode) => {
          const { Projection } = window,
            base = new Projection({ mode, authorID: 1 })
          base.insert({
            value: mode === 'list' || mode === 'tuple' ? ['base'] : 'base',
            at: mode === 'value' ? undefined : 0,
          })
          const retained = base.sequence(),
            left = new Projection({
              mode,
              authorID: 2,
              trustedSequence: retained,
            }),
            right = new Projection({
              mode,
              authorID: 3,
              trustedSequence: retained,
            }),
            forward = new Projection({
              mode,
              authorID: 4,
              trustedSequence: retained,
            }),
            reverse = new Projection({
              mode,
              authorID: 5,
              trustedSequence: retained,
            }),
            fromLeft: unknown[] = [],
            fromRight: unknown[] = [],
            violations: unknown[] = []
          left.addEventListener('gossip', (event) =>
            fromLeft.push(event.detail)
          )
          right.addEventListener('gossip', (event) =>
            fromRight.push(event.detail)
          )
          for (const p of [forward, reverse])
            p.addEventListener('violation', (event) =>
              violations.push(event.detail)
            )
          try {
            left.replace({
              value: mode === 'list' || mode === 'tuple' ? ['left'] : 'left',
              start: mode === 'value' ? undefined : 0,
            })
            right.replace({
              value: mode === 'list' || mode === 'tuple' ? ['right'] : 'right',
              start: mode === 'value' ? undefined : 0,
            })
            for (const packet of [...fromLeft, ...fromRight])
              forward.apply(packet)
            for (const packet of [...fromRight, ...fromLeft])
              reverse.apply(packet)
            return {
              forward: forward.footage(),
              reverse: reverse.footage(),
              length: forward.length,
              violations,
            }
          } finally {
            for (const p of [base, left, right, forward, reverse]) p.destroy()
          }
        }, mode)
        expect(result.violations).toEqual([])
        expect(result.forward).toEqual(result.reverse)
        expect(result.length).toBeGreaterThan(0)
      } finally {
        await page.close()
      }
    })
  }
)

let runtime: Awaited<ReturnType<typeof browserRuntime>>
beforeAll(async () => {
  runtime = await browserRuntime()
})
afterAll(async () => {
  await runtime?.browser.close()
})
