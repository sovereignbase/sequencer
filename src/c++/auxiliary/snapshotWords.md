# Numeric snapshot words

Numeric Gossip insertion coordinates remain six uint32 words. `Sequence` keeps
`[words, footage]`, and the ordering and meaning of every insertion and ACK.
Footage stays in JavaScript. Packing and reconstruction execute in WASM.
Optional [byte words](../components/Words/README.md) retain the same coordinates.

Snapshots with fewer than 64 retained insertions keep the plain layout:

```text
[frontiersEnd, acknowledgementLength, ...acknowledgement, ..., six-word records...]
```

At the 64th exported insertion, the writer converts the first 63 records and ACK
prefix once, then writes the remaining records directly in compact form. The
complete metadata output is never built and repacked in a second pass. Compacted
histories with few surviving insertions remain plain.

Compact words begin with `[0, frontiersEnd, insertionCount]`. The ACK prefix
retains each original logical word count. Unsigned fields below `0x3fffffff`
occupy one word. Other uint32 values use `[0x3fffffff, low16, high16]`.
All compact words fit V8's signed 31-bit integer elements.

Each insertion begins with a control word. Its high bits carry `anchorStart`
when that value is at most `0xffffff`. Low bits describe explicit fields:

| Bit | Explicit field                       | Otherwise                                                                                     |
| --- | ------------------------------------ | --------------------------------------------------------------------------------------------- |
| 0   | insertion Session, low16 then high16 | Previous insertion Session, initially zero                                                    |
| 1   | anchor Session, low16 then high16    | Current insertion Session                                                                     |
| 2   | insertion start                      | Zero after a Session change; otherwise previous start + abs(previous diff) + 1, modulo uint32 |
| 3   | anchor start                         | Control word shifted right by six                                                             |
| 4   | anchor diff                          | One                                                                                           |
| 5   | insertion diff, zigzag encoded       | One                                                                                           |

Explicit fields follow that order. Start, anchor start, anchor diff and zigzag diff
use the unsigned-field representation above. The reader accepts both snapshot
layouts, checks boundaries and counts, and reconstructs the original coordinates
before hydration or merge. Old readers accept plain snapshots; compact snapshots
require the updated reader. Numeric Gossip remains interoperable.

Positive fragment chains begin with a non-offset arena node. Negative roots can
have consumed prefixes and are recognized by their containment identity. Snapshot
export uses this existing information to emit each insertion once without an
additional visitation hash table. ACK compaction and anchor adjustment keep their
existing rules.

Only positive insertions allocate JavaScript content bindings during hydration or
merge. WASM reports the exact binding count; JS attaches the original Footage after
native dispatch, before consuming spans, copies or appends. No coordinate parsing
is needed in the JavaScript runtime.

Attachment snapshots prepend `[0, 0, inherited, payloadCount, referenceCount,
...references]` to either numeric layout. References are one-based positions in
the snapshot's flat attachment array; zero means absent. A single attachment used
by every positive insertion omits the references and implicitly uses position 1.
An empty payload pool also omits references. The reserved `[0, 0]` prefix preserves
compact words' signed 31-bit representation. Binary snapshots use
`255, 3` followed by the same header fields and references as varuints.

Packed batch byte formats 8 and 9 likewise carry attachment references before
their insertion coordinates. Payloads remain in JavaScript; neither format
introduces separate attachment operations or clocks.
