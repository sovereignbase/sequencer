/** Builds and installs the synchronous WASM module and its TypeScript declarations. */
import { spawnSync } from 'node:child_process'
import { readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

/** Repository directory against which CMake resolves its build and install paths. */
const root = fileURLToPath(new URL('../', import.meta.url))
const preset = process.argv[2] ?? 'wasm-release'
if (!['wasm-release', 'wasm-sanitizers'].includes(preset))
  throw new Error(`Unknown WASM build preset: ${preset}`)

// Complete compilation before installing the generated module into the source tree.
for (const args of [
  ['--build', '--preset', preset],
  ['--install', `temp/build/${preset}`, '--prefix', 'src/typescript/wasm/raw'],
]) {
  const result = spawnSync('cmake', args, { cwd: root, stdio: 'inherit' })
  // A failed command must stop the build and preserve CMake's exit status.
  if (result.error) throw result.error
  if (result.status !== 0) process.exit(result.status ?? 1)
}
/** Installed JavaScript factory used by the TypeScript runtime. */
const modulePath = join(
  root,
  'src',
  'typescript',
  'wasm',
  'raw',
  'sequencer_wasm.mjs'
)
/** Emscripten output before synchronous initialization is restored. */
const code = await readFile(modulePath, 'utf8')
// Synchronous compilation and no incoming hooks make initialization synchronous.
// Emscripten still marks the factory and initialization IIFE as asynchronous.
await writeFile(
  modulePath,
  code
    .replace(/^async function Module\b/m, 'function Module')
    .replace('await async function(){', 'void function(){')
    .replace(/\basync function run\(\)/, 'function run()')
    .replace(/\bawait run\(\);/, 'run();')
)
