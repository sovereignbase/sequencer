/** Constructor options used by a released artifact. */
export type Options = {
  mode: 'array' | 'text' | 'tuple-fixed' | 'tuple-dynamic'
  binary: boolean
  attachments?: { enabled: boolean | 0 | 1; inherited?: boolean | 0 | 1 }
}
export type State = { length: number; values: unknown; attachments?: unknown }
export type Artifact = { file: string; sha256: string }
export type Fixture = {
  name: string
  options: Options
  initial: Artifact
  gossip: Artifact
  expected: State
  replay: { stage: string; end: number; expected: State; retire?: number }[]
  snapshots: (Artifact & {
    stage: string
    stringEncoded: boolean
    binaryEncoded: boolean
    expected: State
  })[]
}
