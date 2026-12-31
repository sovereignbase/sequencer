import type { Mode } from '../../../dist/index.js'
import type { RuntimeMemoryResult } from '../../.shared/types.ts'
import type { RunSource } from '../../.shared/readme.ts'
import type { Projection } from '../../.shared/runtime.ts'
import type { Random } from '../../.shared/support.ts'

export const placements = ['head', 'middle', 'tail', 'random'] as const
export const methods = ['insert', 'remove', 'replace', 'frame'] as const
export const hotpaths = [
  'apply.average',
  'apply.concurrent',
  ...(['insert', 'remove', 'replace'] as const).flatMap((method) => [
    `apply.${method}`,
    `apply.${method}.concurrent`,
    ...placements.flatMap((placement) => [
      `apply.${method}.${placement}`,
      `apply.${method}.concurrent.${placement}`,
    ]),
  ]),
  ...methods.flatMap((method) => [
    method,
    ...placements.map((placement) => `${method}.${placement}`),
  ]),
] as const

export type Placement = (typeof placements)[number]
export type Method = (typeof methods)[number]
export type Timing = { count: number; totalNanoseconds: number }
export type Hotpaths = Record<string, Timing | null>

export type Owner = Projection<Mode, unknown, unknown>
export type Model = {
  indexed: boolean
  readonly count: number
  readonly retainedCount: number
  insertionValue(at: number | undefined, serial: number): number
  target(
    method: Method,
    placement: Placement,
    phase?: 'up' | 'down'
  ): number | undefined
  value(at: number | undefined): unknown
  change(
    method: Exclude<Method, 'frame'>,
    at: number | undefined,
    value: number,
    extended: boolean,
    concurrent?: boolean
  ): void
  verify(owner: Owner, footage: unknown, attachments: unknown): void
}

/** Each mode declares its public calls and independent expected state. */
export type Benchmark = {
  mode: Mode
  maxLength?: number
  fixed: boolean
  readAttachments: boolean
  createModel(random: Random): Model
  insert(owner: Owner, at: number | undefined, value: number): void
  remove(owner: Owner, at: number | undefined): void
  replace(owner: Owner, at: number | undefined, value: number): void
  frame(owner: Owner, at: number | undefined): unknown
}

export type Config = {
  mode: Mode
  acknowledgements: 'all' | 'none'
  runs: number
  checkpoints: number[]
  warmupCycles: number
  seed: string
  output: string | null
}

export type Reading = {
  causalEntries: number
  visibleFrames: number
  memory: RuntimeMemoryResult
  footage: Timing
  attachments: Timing | null
}

export type Checkpoint = {
  run: number
  baseline?: true
  phase: 'up' | 'down'
  targetEntries: number
  intervalStartEntries: number
  edits: number
  hotpaths: Hotpaths
  before: Reading & { sequence: Timing }
  after: Reading & { project: Timing; merge?: Timing }
  snapshot: {
    causalEntries: number
    cuesBytes: number
    messagePackBytes: number
    gzipBytes: number
  }
  gossip: {
    messages: number
    cuesBytes: number
    messagePackBytes: number
    gzipBytes: number
  }
}

export type UnavailableCheckpoint = Pick<
  Checkpoint,
  'run' | 'phase' | 'targetEntries'
> & {
  unavailable: string
}

export type Report = RunSource & {
  schemaVersion: 3
  suite: 'lifecycle'
  seed: string
  warmupCycles: number
  mode: Mode
  scaleUnit: 'compacted-causal-entries' | 'live-causal-entries'
  runs: number
  environment: string
  editing?: { format: 'csv'; file: string }
  settings: {
    applicationValidation: false
    attachments: false
    batchFor: null
    acknowledgedCompaction: boolean
    checkpointRecreation: true
    tupleCapacity: number | null
  }
  checkpoints: (Checkpoint | UnavailableCheckpoint)[]
}
