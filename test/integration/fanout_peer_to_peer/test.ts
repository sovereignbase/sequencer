import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { browserRuntime, preparePeers } from '../../.helpers/browser.ts'
import type { Page } from 'playwright'

it('releases a child after its delayed parent reaches the third browser', async () => {
  const context = await runtime.browser.newContext(),
    pages = await Promise.all([0, 1, 2].map(() => context.newPage()))
  try {
    await preparePeers(pages, runtime.source, 'list', true)
    const [a, b, c] = pages,
      parent = await publish(a, 'A:parent', 0)
    await deliver(b, parent)
    const child = await publish(b, 'B:child', 1)
    await deliver(c, child)
    expect(await c.evaluate(() => window.peer.state.footage())).toEqual([])
    await deliver(c, parent)
    await deliver(a, child)
    const results = await Promise.all(
      pages.map((page) =>
        page.evaluate(() => ({
          values: window.peer.state.footage(),
          violations: window.peer.violations,
        }))
      )
    )
    for (const result of results) {
      expect(result.violations).toEqual([])
      expect(result.values).toEqual(['A:parent', 'B:child'])
    }
  } finally {
    await context.close()
  }
})

describe.each(['map', 'list', 'text', 'tuple', 'value'] as const)(
  'BroadcastChannel fanout in %s mode',
  (mode) => {
    it('converges with independent editor timers and different receiver delays', async () => {
      const context = await runtime.browser.newContext(),
        pages = await Promise.all([0, 1, 2].map(() => context.newPage()))
      try {
        await preparePeers(pages, runtime.source, mode)
        const name = `sequencer-${mode}-${Date.now()}`
        await Promise.all(
          pages.map((page, editor) =>
            page.evaluate(
              ({ name, editor }) => {
                const peer = window.peer,
                  channel = (peer.channel = new BroadcastChannel(name))
                peer.state.addEventListener('gossip', (event) => {
                  if (!peer.authoring) return
                  channel.postMessage({
                    source: editor,
                    ordinal: peer.sent++,
                    packet: event.detail,
                  })
                })
                channel.onmessage = (event) => {
                  const { source, ordinal, packet } = event.data
                  setTimeout(
                    () => {
                      peer.state.apply(packet)
                      ++peer.received
                    },
                    (editor * 11 + source * 7 + ordinal * 3) % 19
                  )
                }
              },
              { name, editor }
            )
          )
        )
        await Promise.all(
          pages.map((page, editor) =>
            page.evaluate(
              (editor) =>
                new Promise<void>((resolve) => {
                  let remaining = 4
                  for (let ordinal = editor; ordinal < 12; ordinal += 3)
                    setTimeout(() => {
                      window.sequencerFixture.edit(window.peer, editor, ordinal)
                      if (--remaining === 0) resolve()
                    }, ordinal * 15)
                }),
              editor
            )
          )
        )
        await Promise.all(
          pages.map((page) =>
            page.waitForFunction(() => window.peer.received === 8)
          )
        )
        const results = await Promise.all(
          pages.map((page) =>
            page.evaluate(() => ({
              values: window.sequencerFixture.view(window.peer),
              violations: window.peer.violations,
              sent: window.peer.sent,
              received: window.peer.received,
            }))
          )
        )
        for (const result of results) {
          expect(result.violations).toEqual([])
          expect(result.sent).toBe(4)
          expect(result.received).toBe(8)
          expect(result.values).toEqual(results[0].values)
        }
      } finally {
        await context.close()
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
async function publish(page: Page, value: string, at: number) {
  return page.evaluate(
    ({ value, at }) => {
      const peer = window.peer
      peer.authoring = true
      try {
        peer.state.insert({ value: [value], at })
      } finally {
        peer.authoring = false
      }
      return Array.from(window.sequencerTransport.encode(peer.outgoing.shift()))
    },
    { value, at }
  )
}
async function deliver(page: Page, packet: number[]) {
  await page.evaluate(
    (packet) =>
      window.peer.state.apply(
        window.sequencerTransport.decode(Uint8Array.from(packet))
      ),
    packet
  )
}
