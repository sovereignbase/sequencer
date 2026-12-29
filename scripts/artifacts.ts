/** Captures the 1.x wire formats and verifies their replay and hydration. */
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { existsSync } from 'node:fs'
import { encode, decode } from '@msgpack/msgpack'
import type { Options, State } from '../test/1.x/.shared/fixture.ts'
import { execFileSync } from 'node:child_process'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { format } from 'prettier'
import { Projection, type Gossip, type TupleParams } from '../dist/index.js'

const root = new URL('../', import.meta.url)
const pkg = JSON.parse(await readFile(new URL('package.json', root), 'utf8'))
assert.match(pkg.version, /^1\./, 'Generate 1.x artifacts from a 1.x checkout')

const output = new URL(`artifacts/1.x/${pkg.version}/`, root)
const catalog = new URL(`test/1.x/data-model/${pkg.version}.ts`, root)
assert(
  !existsSync(catalog),
  'Released artifacts are frozen; add a new version instead of replacing a baseline'
)

type Fixture = {
  name: string
  options: Options
  initialSequence: unknown
  steps: (
    { gossip: unknown; expected: State } | { retire: number; expected: State }
  )[]
  replay: { stage: string; end: number; expected: State; retire?: number }[]
  snapshots: {
    stage: string
    stringEncoded: boolean
    binaryEncoded: boolean
    sequence: unknown
    expected: State
  }[]
}
const fixtures: Fixture[] = []

function project(
  actor: number,
  options: Options,
  sequence?: unknown,
  strings = options.mode === 'text'
) {
  const tuple: TupleParams | undefined = options.mode.startsWith('tuple')
    ? {
        enabled: true,
        ...(options.mode === 'tuple-fixed' ? { maxLength: 8 } : {}),
      }
    : undefined
  return new Projection<unknown, string>(
    actor,
    sequence,
    tuple,
    strings,
    options.attachments
  )
}

function state(owner: Projection<unknown, string>, options: Options): State {
  return structuredClone({
    length: owner.length(),
    values: owner.values(undefined, undefined, options.mode === 'text'),
    ...(options.attachments ? { attachments: owner.attachments() } : {}),
  })
}

function scenario(
  options: Options,
  variant: 'edits' | 'large' | 'missing' | 'reverse'
) {
  let a = project(1, options),
    b = project(2, options),
    observer = project(3, options)
  a.merge(b.sequence(), options.mode === 'text', options.binary)
  a.merge(observer.sequence(), options.mode === 'text', options.binary)
  const initialSequence = a.sequence(options.mode === 'text', options.binary)
  b.destroy()
  observer.destroy()
  b = project(2, options, initialSequence)
  observer = project(3, options, initialSequence)
  const fixture: Fixture = {
    name: `${options.mode}-${options.binary ? 'binary' : 'numeric'}-${options.attachments ? (options.attachments.inherited ? 'inherited' : 'attachments') : 'plain'}-${variant}`,
    options,
    initialSequence: structuredClone(initialSequence),
    steps: [],
    snapshots: [],
    replay: [],
  }
  const text = options.mode === 'text',
    tuple = options.mode.startsWith('tuple')
  const attachment = (value: string) =>
    options.attachments ? value : undefined
  const values = (value: number) =>
    text ? String.fromCharCode(97 + (value % 26)) : [value]
  function deliver(gossip: unknown) {
    const payload = structuredClone(gossip)
    const result = observer.apply(gossip, text, options.binary)
    fixture.steps.push({ gossip: payload, expected: state(observer, options) })
    return result?.[1]
  }
  function acknowledge(
    acks: (Gossip<unknown, false, boolean, string> | undefined)[]
  ) {
    for (const ack of acks)
      if (ack?.length) {
        a.apply(ack, text, options.binary)
        b.apply(ack, text, options.binary)
        deliver(ack)
      }
  }
  function send(gossip: unknown) {
    const result = b.apply(gossip, text, options.binary)
    acknowledge([result?.[1], deliver(gossip)])
  }
  function capture(stage: string) {
    fixture.replay.push({
      stage,
      end: fixture.steps.reduce(
        (sum, step) =>
          sum + ('gossip' in step ? (step.gossip as unknown[]).length : 0),
        0
      ),
      expected: state(observer, options),
      ...(stage === 'retirement' ? { retire: 2 } : {}),
    })
    const expected = state(a, options)
    for (const stringEncoded of text ? [false, true] : [false])
      for (const binaryEncoded of [false, true])
        fixture.snapshots.push({
          stage,
          stringEncoded,
          binaryEncoded,
          sequence: structuredClone(a.sequence(stringEncoded, binaryEncoded)),
          expected,
        })
  }
  function concurrent(method: 'insert' | 'replace' | 'remove') {
    let left: unknown, right: unknown
    if (method === 'insert') {
      left = a.insert(values(31), 0, options.binary, attachment('left'))
      right = b.insert(values(32), 0, options.binary, attachment('right'))
    } else if (method === 'replace') {
      left = a.replace(values(41), 1, 1, options.binary, attachment('left'))
      right = b.replace(values(42), 1, 1, options.binary, attachment('right'))
    } else {
      left = a.remove(0, 0, options.binary)
      right = b.remove(0, 0, options.binary)
    }
    const fromRight = a.apply(right, text, options.binary)
    const fromLeft = b.apply(left, text, options.binary)
    acknowledge([fromRight?.[1], fromLeft?.[1], deliver(right), deliver(left)])
    deliver(left)
    assert.deepEqual(state(observer, options), state(a, options))
    assert.deepEqual(state(b, options), state(a, options))
  }
  try {
    capture('empty')
    if (variant === 'missing') {
      const gossip = a.insert(text ? 'abc' : [1, 2, 3], 0, options.binary)
      deliver(
        gossip.map((entry) =>
          Array.isArray(entry) &&
          (Array.isArray(entry[0]) || entry[0] instanceof Uint8Array)
            ? [entry[0]]
            : entry
        )
      )
      a.destroy()
      a = project(1, options, observer.sequence(text, options.binary))
      capture('missing-footage')
    } else if (variant === 'reverse') {
      const updates = [
        a.insert(text ? 'abc' : [1, 2, 3], 0, options.binary),
        a.insert(values(4), 1, options.binary),
        a.replace(values(5), 2, 2, options.binary),
      ]
      for (const gossip of updates.reverse()) {
        deliver(gossip)
        deliver(gossip)
      }
      assert.deepEqual(state(observer, options), state(a, options))
      capture('reordered-and-duplicated')
    } else if (variant === 'large') {
      for (let i = 0; i < 128; ++i) send(a.insert(values(i), 0, options.binary))
      send(
        a.insert(
          text ? 'x'.repeat(1024) : Array.from({ length: 257 }, (_, i) => i),
          a.length(),
          options.binary
        )
      )
      capture('large-snapshot')
    } else {
      send(
        a.insert(
          text
            ? 'ab😀\0'
            : tuple
              ? [1, 2, 3]
              : [0, false, null, 2.5, 'text', { part: 1 }, ['nested']],
          0,
          options.binary,
          attachment('A')
        )
      )
      capture('insert')
      send(a.insert(text ? 'cd' : [9], tuple ? 3 : a.length(), options.binary))
      capture('extension')
      send(a.replace(values(11), 1, 1, options.binary, attachment('B')))
      const removal = a.remove(0, 0, options.binary)
      capture('unacknowledged-removal')
      send(removal)
      capture('acknowledged-compaction')
      send(
        a.batch((editor) => {
          editor.insert(text ? 'xy' : [21, 22], tuple ? 3 : 0, attachment('C'))
          editor.replace(values(23), 1, 1, attachment('D'))
          editor.remove(tuple ? 4 : 0, tuple ? 4 : 0)
        })
      )
      capture('packed-batch')
      for (const method of ['insert', 'replace', 'remove'] as const) {
        concurrent(method)
        capture(`concurrent-${method}`)
      }
      for (const owner of [a, b, observer]) owner.retire(2)
      fixture.steps.push({ retire: 2, expected: state(observer, options) })
      capture('retirement')
      send(a.remove(undefined, undefined, options.binary))
      capture('removed-content')
    }
    fixtures.push(fixture)
  } finally {
    a.destroy()
    b.destroy()
    observer.destroy()
  }
}

for (const mode of ['array', 'text', 'tuple-fixed', 'tuple-dynamic'] as const)
  for (const binary of [false, true]) {
    scenario({ mode, binary }, 'edits')
    scenario({ mode, binary }, 'missing')
    if (!mode.startsWith('tuple')) {
      scenario({ mode, binary }, 'large')
      scenario({ mode, binary }, 'reverse')
      for (const inherited of [false, true])
        scenario(
          { mode, binary, attachments: { enabled: true, inherited } },
          'edits'
        )
    }
  }

/** Keeps absent tuple slots explicit in test expectations, outside the wire files. */
function literal(value: unknown): string {
  if (Array.isArray(value)) return `[${Array.from(value, literal).join(',')}]`
  if (value && typeof value === 'object')
    return `{${Object.entries(value)
      .map(([key, item]) => `${JSON.stringify(key)}:${literal(item)}`)
      .join(',')}}`
  return value === undefined ? 'undefined' : JSON.stringify(value)
}

await mkdir(output, { recursive: true })
const cases = []
for (const fixture of fixtures) {
  const directory = new URL(`${fixture.name}/`, output)
  await mkdir(directory, { recursive: true })
  async function save(name: string, payload: unknown) {
    const bytes = encode(payload)
    await writeFile(new URL(name, directory), bytes)
    return {
      file: `${pkg.version}/${fixture.name}/${name}`,
      sha256: createHash('sha256').update(bytes).digest('hex'),
    }
  }
  const initial = await save(
    'initial.sequence.msgpack',
    fixture.initialSequence
  )
  const entries = fixture.steps.flatMap((step) =>
    'gossip' in step ? (step.gossip as unknown[]) : []
  )
  const gossip = await save('updates.gossip.msgpack', entries)
  const replica = project(3, fixture.options, fixture.initialSequence)
  try {
    replica.apply(
      decode(encode(entries)),
      fixture.options.mode === 'text',
      fixture.options.binary
    )
    assert.deepEqual(
      state(replica, fixture.options),
      fixture.steps.at(-1)?.expected ?? state(replica, fixture.options)
    )
  } finally {
    replica.destroy()
  }
  const snapshots = []
  for (const snapshot of fixture.snapshots) {
    // Missing generic Footage is undefined, which MessagePack cannot represent.
    // Its Gossip (with the Footage omitted) is still captured and tested.
    if (
      fixture.name.endsWith('-missing') &&
      fixture.options.mode !== 'text' &&
      snapshot.stage !== 'empty'
    )
      continue
    const name = `${snapshot.stage}-${snapshot.stringEncoded ? 'string' : 'array'}-${snapshot.binaryEncoded ? 'binary' : 'numeric'}.sequence.msgpack`
    const packet = await save(name, snapshot.sequence)
    const restored = project(
      4,
      fixture.options,
      decode(encode(snapshot.sequence)),
      snapshot.stringEncoded
    )
    try {
      assert.deepEqual(
        state(restored, fixture.options),
        snapshot.expected,
        `${fixture.name}/${name}`
      )
    } finally {
      restored.destroy()
    }
    snapshots.push({
      ...packet,
      stage: snapshot.stage,
      stringEncoded: snapshot.stringEncoded,
      binaryEncoded: snapshot.binaryEncoded,
      expected: snapshot.expected,
    })
  }
  cases.push({
    name: fixture.name,
    options: fixture.options,
    initial,
    gossip,
    expected: fixture.steps.at(-1)?.expected,
    replay: fixture.replay,
    snapshots,
  })
}
await writeFile(
  catalog,
  await format(
    `// Captured from ${pkg.name}@${pkg.version}, commit ${execFileSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf8' }).trim()}.\n// Existing hashes and expectations are immutable throughout 1.x.\nimport type { Fixture } from '../.shared/fixture.ts'\nexport const fixtures: Fixture[] = ${literal(cases)}\n`,
    { parser: 'typescript', semi: false, singleQuote: true }
  )
)
console.log(
  `Saved ${cases.length} verified MessagePack scenarios in artifacts/1.x/${pkg.version}/`
)
