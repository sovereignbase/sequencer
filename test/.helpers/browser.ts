import { fileURLToPath } from 'node:url'
import { createServer } from 'node:http'
import { chromium } from 'playwright'
import type { Browser, BrowserContext, Page } from 'playwright'
import { build } from 'tsdown'
import type { Projection, Mode } from '../../src/typescript/class.ts'
import type { encode, decode } from '@msgpack/msgpack'
import type * as fixture from './browser-entry.ts'
import { markSanitizerFailure } from '../.runWith/check.ts'

declare global {
  interface Window {
    Projection: typeof Projection
    sequencerTransport: { encode: typeof encode; decode: typeof decode }
    peer: fixture.TestPeer
    sequencerFixture: Pick<typeof fixture, 'seed' | 'project' | 'edit' | 'view'>
  }
}
/** Browser-scoped test origins permit BroadcastChannel peers to share one origin. */
const origins = new WeakMap<Browser, string>()
const auditedContexts = new WeakSet<BrowserContext>()

/** Bundles current source and provides a real browser with a disposable local origin. */
export async function browserRuntime() {
  const built = await build({
    config: false,
    entry: fileURLToPath(new URL('./browser-entry.ts', import.meta.url)),
    format: 'esm',
    platform: 'browser',
    deps: { alwaysBundle: [/.*/] },
    dts: false,
    write: false,
    clean: false,
    logLevel: 'silent',
  })
  const chunk = built.bundles[0].chunks.find(
    (chunk) => chunk.type === 'chunk' && chunk.isEntry
  )
  if (!chunk || chunk.type !== 'chunk')
    throw new Error('Missing browser bundle')
  const server = createServer((_request, response) => {
    response.writeHead(200, {
      'Content-Type': 'text/html',
    })
    response.end('<!doctype html>')
  })
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve))
  const address = server.address()
  if (!address || typeof address === 'string')
    throw new Error('Missing browser origin')
  const browser = await chromium.launch()
  // Audit each page before its independent WASM instance is released.
  const close = browser.close.bind(browser)
  browser.close = async (options) => {
    try {
      for (const context of browser.contexts())
        for (const page of context.pages()) await auditPage(page)
    } finally {
      await close(options)
    }
  }
  // Browser lifetime owns the origin server, preventing integration fixtures from leaking listeners.
  browser.once('disconnected', () => server.close())
  origins.set(browser, `http://127.0.0.1:${address.port}`)
  return { browser, source: chunk.code }
}

/** Installs the same public bundle in an independent page; runtime state remains page-local. */
export async function loadProjection(page: Page, source: string) {
  const context = page.context()
  if (!auditedContexts.has(context)) {
    auditedContexts.add(context)
    const close = context.close.bind(context)
    context.close = async (options) => {
      try {
        for (const page of context.pages()) await auditPage(page)
      } finally {
        await close(options)
      }
    }
  }
  const close = page.close.bind(page)
  page.close = async (options) => {
    try {
      await auditPage(page)
    } finally {
      await close(options)
    }
  }
  page.on('console', (message) => {
    if (message.text() === 'SEQUENCER_SANITIZER_FAILURE') markSanitizerFailure()
  })
  if (page.url() === 'about:blank') {
    await page.goto(origins.get(page.context().browser()!)!)
  }
  await page.evaluate(async (source) => {
    const url = URL.createObjectURL(
      new Blob([source], { type: 'text/javascript' })
    )
    try {
      const library = await new Function('url', 'return import(url)')(url)
      window.Projection = library.Projection
      window.sequencerTransport = {
        encode: library.encode,
        decode: library.decode,
      }
      window.sequencerFixture = {
        seed: library.seed,
        project: library.project,
        edit: library.edit,
        view: library.view,
      }
    } finally {
      // The imported module remains available after its temporary source URL is revoked.
      URL.revokeObjectURL(url)
    }
  }, source)
}

/** Releases the page's peer before its WASM memory becomes unreachable. */
async function auditPage(page: Page): Promise<void> {
  if (page.isClosed()) return
  await page.evaluate(() => {
    window.peer?.channel?.close()
    window.peer?.socket?.close()
    window.peer?.state.destroy()
    globalThis.__sequencerSanitizers?.check?.()
  })
}

/** Forks registered browser peers from one binary snapshot. */
export async function preparePeers(
  pages: Page[],
  source: string,
  mode: Mode,
  empty = false
) {
  await Promise.all(pages.map((page) => loadProjection(page, source)))
  const seed = await pages[0].evaluate(
    ({ mode, empty }) =>
      Array.from(
        window.sequencerTransport.encode(
          window.sequencerFixture.seed(mode, empty)
        )
      ),
    { mode, empty }
  )
  await Promise.all(
    pages.map((page, editor) =>
      page.evaluate(
        ({ mode, authorID, seed }) => {
          window.peer = window.sequencerFixture.project(
            mode,
            authorID,
            window.sequencerTransport.decode(Uint8Array.from(seed))
          )
        },
        { mode, authorID: 100 + editor, seed }
      )
    )
  )
}
