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

- Version four reconstructs removed positive identities from masks. In tuple,
  map and value modes the mask already identifies the positive Session, start
  and index, and its length is one. Active candidates remain ordinary records,
  including candidates that currently lose a concurrent conflict.
- In list and text modes, version four normally describes one fully removed
  birth root. Its extent is the greatest endpoint covered by its masks. Header
  bit 6 additionally permits a completely removed same-Session chain. Sort its
  inferred roots by start, retaining the zero reservation between roots. Each
  later start must equal the preceding start plus its extent plus one. Its
  parent is that preceding root. Header bit 5 selects tail anchors at the
  parent's extent, otherwise the anchor is zero. Masks must cover every inferred
  root completely. These flags never replace an arbitrary branching history.
- Version five retains the ordinary coordinates. Header bit 6 means that every
  positive root has no Footage. Otherwise, a bitmap follows the Author reports,
  with one bit per expanded coordinate record, least-significant bit first.
  Set bits omit that positive root's Footage and attachment binding. Bits for
  negative records and unused trailing bits must be zero.
- Version six uses a bitmap with the same bit order. In tuple, map and value
  modes, a set bit marks a mask whose positive target can be reconstructed.
  A clear bit preserves a pending mask without inventing its missing target or
  increasing the tuple extent. Map extent counts exported keys, including keys
  referenced only by pending removals.
- In list and text modes, version six pairs a fully removed root with one of
  its masks at the root's original position. A set bitmap bit introduces that
  implicit positive root. The mask retains the target identity and removed
  extent. Its following parent reference retains the original anchor. The
  low two bits encode anchor diff zero, one, or an explicit following varuint,
  while value three is invalid. The remaining reference is
  `((record + 1) << 3) | (implicitPositive ? 4 : 0)`. It selects the referenced
  stored record, or its implicit positive root. Zero means the virtual root.
  Forward references are resolved before hydration. Self references and invalid
  indices are rejected. The writer compares this representation with version
  five during the same traversal and retains the smaller Cues.

Extended version-four forms and version six also predict consecutive mask
targets. An omitted negative anchor Session reuses the preceding anchor Session
when nonzero. An anchor-start delta uses the preceding anchor start when the
anchor Session matches, otherwise the ordinary preceding-record prediction.
Only stored coordinate records update these predictions, not implicit roots.
This permits repeated masks to share one encoded run while preserving every
mask's identity. The original single-root version-four form keeps its original
predictions.

Footage offsets advance only for roots whose payload is retained. The version-five
bitmap is used only when omitted slots save more bytes than its storage costs.
The footer counts stored coordinate records after repetition expansion, excluding
implicit positive roots. Footage and attachments are never allocated for them.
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
