import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { WebSocket as RelaySocket, WebSocketServer } from 'ws'
import { browserRuntime, preparePeers } from '../../.helpers/browser.ts'

describe.each(['dict', 'list', 'text', 'tuple', 'value'] as const)(
  'WebSocket fanout in %s mode',
  (mode) => {
    it('converges through a stateless binary relay and independent editor timers', async () => {
      const relay = new WebSocketServer({ host: '127.0.0.1', port: 0 })
      relay.on('connection', (client) =>
        client.on('message', (message, binary) => {
          for (const peer of relay.clients)
            if (peer !== client && peer.readyState === RelaySocket.OPEN)
              peer.send(message, { binary })
        })
      )
      await new Promise<void>((resolve) => relay.once('listening', resolve))
      const context = await runtime.browser.newContext()
      try {
        const address = relay.address()
        if (!address || typeof address === 'string')
          throw new Error('Missing relay port')
        const pages = await Promise.all([0, 1, 2].map(() => context.newPage()))
        await preparePeers(pages, runtime.source, mode)
        await Promise.all(
          pages.map((page) =>
            page.evaluate(
              (url) =>
                new Promise<void>((resolve, reject) => {
                  const peer = window.peer,
                    socket = (peer.socket = new WebSocket(url))
                  socket.binaryType = 'arraybuffer'
                  peer.state.addEventListener('gossip', (event) => {
                    if (!peer.authoring) return
                    socket.send(window.sequencerTransport.encode(event.detail))
                    ++peer.sent
                  })
                  socket.onmessage = (event) => {
                    try {
                      peer.state.apply(
                        window.sequencerTransport.decode(
                          new Uint8Array(event.data)
                        )
                      )
                    } catch (cause) {
                      peer.violations.push(cause)
                    } finally {
                      ++peer.received
                    }
                  }
                  socket.onerror = () => reject(new Error('WebSocket failed'))
                  socket.onopen = () => resolve()
                }),
              `ws://127.0.0.1:${address.port}`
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
        for (const client of relay.clients) client.terminate()
        await new Promise<void>((resolve, reject) =>
          relay.close((error) => (error ? reject(error) : resolve()))
        )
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
