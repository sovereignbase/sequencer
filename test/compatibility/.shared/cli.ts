/** Portable process entry: stdout carries outcomes for the Node compatibility harness. */
import { argv } from 'node:process'
import { cjs, esm } from '../node/index.ts'

console.log(JSON.stringify(argv[2] === 'cjs' ? cjs() : esm()))
