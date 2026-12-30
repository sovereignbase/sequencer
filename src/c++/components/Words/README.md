# Byte words

Cues encode the six Insertion coordinates and acknowledgement frontiers as bytes.
Footage remains outside Wasm. Version-one byte snapshots and standalone Gossip
remain readable; numeric metadata arrays are not accepted.

## Snapshot coordinates

Version three retains the Session dictionary, preceding-record start predictions,
zigzag start deltas and reversed insertion-count footer. Session token zero means
Session zero; token one introduces a four-byte little-endian literal; tokens
`2..count + 1` select previous literals. ACKs and coordinates share that dictionary.
Version one retains its original dictionary and control-bit meanings.

The coordinate control byte uses the following version-three fields:

| Bit | Meaning                                            |
| --- | -------------------------------------------------- |
| 0   | Insertion Session differs from the previous record |
| 1   | Explicit anchor Session                            |
| 2   | Explicit zigzag insertion-start delta              |
| 3   | Explicit zigzag anchor-start delta                 |
| 4   | Anchor diff is zero                                |
| 5   | Insertion magnitude differs from one               |
| 6   | Explicit anchor diff greater than one              |
| 7   | Negative insertion diff                            |

Bits 4 and 6 together encode anchor Session zero and anchor diff zero, with no
Session token. Bit 1 must then be clear. Otherwise the omitted anchor Session is
the current insertion Session, and omitted anchor diff is one. Field order is
Session, anchor Session, anchor-start delta, anchor diff, start delta, magnitude.
All predictions use modular uint32 arithmetic; zero and `INT32_MIN` effects are
invalid. Tuple mode and capacity remain in the snapshot header's upper bits.

Control `0xff` followed by a positive varuint repeats the preceding encoded
coordinate fields. Each repetition advances the normal predictions, reconstructing
a distinct canonical Insertion. Session references are never repeated this way,
so dictionary admission remains explicit. The footer counts expanded records;
a run cannot exceed the remaining declared count. A single repeated one-byte
record stays literal to avoid expanding short runs.

## Snapshots without acknowledgements

Fully removed positive content can be omitted without discarding its identity
or any removal. Delayed operations still use their original coordinates. These
representations use the version-three coordinate control bytes and Session
dictionary.

- Version four stores only masks targeting one fully removed birth root. Its
  Session and start come from their shared target. Its extent is the greatest
  original endpoint covered by those masks. The footer counts the stored masks,
  and the reader restores the positive identity before applying them. No Footage
  is retained.
- Version five retains the ordinary coordinates. Header bit 6 means that every
  positive root has no Footage. Otherwise, a bitmap follows the Author reports,
  with one bit per expanded coordinate record, least-significant bit first.
  Set bits omit that positive root's Footage and attachment binding. Bits for
  negative records and unused trailing bits must be zero.

Footage offsets advance only for roots whose payload is retained. The bitmap
is used only when omitted slots save more bytes than its storage costs.
Tuple, map and value snapshots do not use these representations.
Whole-Session acknowledgement rules still govern removal of masks and identity
translation. These encodings do not claim that an unreachable Author has
received a deletion.

## Standalone coordinates

Standalone records retain raw four-byte Session IDs and the version-one control
layout. When the anchor Session equals the insertion Session, the otherwise
invalid flag combination `0x42` identifies an inline anchor. Its insertion Session
is explicit, its anchor Session is implied, bit 0 supplies an anchor diff greater
than one, and bit 4 supplies zero. With neither bit set the anchor diff is one.
Bits 0 and 4 cannot both be set. Start, anchor-start, magnitude and sign flags
keep their existing meanings. No cross-packet dictionary or retained decoding
state is needed.

## Removal packets and ACKs

A mask immediately followed by its matching author ACK can carry that ACK in
its metadata: `0xff`, standalone coordinates, then the Author varuint. The Session
and endpoint are reconstructed from the mask. The effect must be negative.

Several consecutive masks from one removal use `0xff, 1`, the record count and
Author, followed by version-three coordinates sharing one Session dictionary.
Their matching author frontier follows the last mask's Session and endpoint.
The complete packet is decoded before its masks or acknowledgement are applied.
Malformed packets are rejected in full. Footage is never included in a removal packet.

A standalone ACK contains its Author varuint and raw Session/end pairs. Consecutive
ACKs for the same Author can share a packet. Consecutive nonzero claims for one
Session retain the last report, including a lower one. Zero reports remain in
order because their handling depends on Author/Session identity. Claims are never
replaced with their maximum. Author-only ACKs still establish membership.

Readers bound fields, uint32 values, references, record counts, repetitions,
tuple configuration and trailing bytes. Byte output requires a receiver supporting
these packet forms; older stored version-one data remains readable. JavaScript
copies buffers and binds Footage; coordinate packing and replay execute in Wasm.
