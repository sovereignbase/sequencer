import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'
import { entry, runProcess } from '../.shared/process.ts'

/** Executes the portable suite in Deno without importing repository config or lock behavior. */
export const run = (format: 'esm' | 'cjs') =>
  runProcess(process.execPath, [
    createRequire(import.meta.url).resolve('deno/bin.cjs'),
    'run',
    '--no-config',
    '--no-lock',
    '--node-modules-dir=manual',
    ...(format === 'cjs'
      ? [`--allow-read=${fileURLToPath(new URL('../../../', import.meta.url))}`]
      : []),
    entry,
    format,
  ])
