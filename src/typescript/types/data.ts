import type { Mode } from './parameters.js'
import type { Identifier } from '../runtime/identifier.js'
import type { Autonymous } from '@sovereignbase/utils'

/**
 * Binary-encoded instructions for projecting Footage and Attachments.
 *
 * Each Insertion is described by six 32-bit coordinates:
 *
 * [anchorSession, anchorStart, anchorDiff,
 *  insertionSession, insertionStart, insertionDiff]
 *
 * Anchor:
 * - session and start identify an existing Insertion.
 * - diff identifies a logical point within that Insertion.
 *
 * Insertion:
 * - session and start identify this Insertion.
 * - positive diff adds Frames.
 * - negative diff masks original Frames.
 *
 * In tuple mode, anchorDiff represents the stable index
 * and insertionDiff is either 1 or -1.
 */
export type Cues = Uint8Array

//

/**
 * Footage representation determined by the projection mode.
 *
 * - Text: UTF-16 code units represented as a string.
 * - List and tuple: application-defined values.
 * - Map and Value: a single application-defined value.
 *
 * Missing values are represented by NUL in text mode
 * and undefined in list and tuple modes.
 */
export type Footage<F, M extends Mode> = M extends 'value'
  ? F | undefined
  : M extends 'map'
    ? F
    : M extends 'text'
      ? string
      : ReadonlyArray<F | undefined>
//

/**
 * An entry in the Sequence that adds or hides Frames.
 *
 * An Insertion consists of Cues and optional Footage and Attachment data.
 *
 * Positive Insertions add Frames. If Footage is omitted, the added
 * Frames represent undefined values (NUL in text mode).
 *
 * Negative Insertions mask existing Frames without adding Footage.
 *
 * List and text Insertions may carry attachments; Map Insertions carry keys.
 */
export type Insertion<
  F,
  M extends Mode,
  A = never,
  K extends Autonymous = Autonymous,
> = Readonly<
  [
    /** Anchor, insertion identity and signed Frame effect. */
    cues: Cues,

    /** Footage in original Frame order. */
    footage?: M extends 'map' | 'value' ? F | ReadonlyArray<F> : Footage<F, M>,

    ...attachments: M extends 'map'
      ? [key?: K | ReadonlyArray<K>]
      : M extends 'tuple' | 'value'
        ? []
        : [A] extends [never]
          ? []
          : [attachment?: A],
  ]
>
//

/**
 * Describes an Author's acknowledgement frontier.
 *
 * [authorID, sessionID, sessionEnd, ...]
 *
 * Each sessionID and sessionEnd pair describes a removal frontier.
 * Compaction requires matching complete Session frontiers across all active Authors.
 * The application should deliver pending history before acknowledging a frontier.
 */
export type Acknowledgement = Uint8Array
//

/**
 * Insertions and Acknowledgements exchanged between replicas.
 * Multiple Insertions may be packed into a single entry.
 * Entries may be delivered more than once or out of causal order.
 */
export type Gossip<
  F,
  M extends Mode,
  A = never,
  K extends Autonymous = Autonymous,
> = Readonly<
  [
    /** Identifier. (24 cryptographically random bytes encoded as unpadded Base64URL.) */
    id: Identifier,

    ...entries: Array<Acknowledgement | Insertion<F, M, A, K>>,
  ]
>
//

/**
 * Serializable state used to initialize or synchronize a Projection.
 *
 * Cues describe how to project Footage and Attachments and what
 * can be compacted based on Acknowledgements.
 *
 * Footage is stored in the same order as its projection cues,
 * not in visible Projection order.
 * Each positive Insertion references a consecutive span of Footage
 * according to its insertionDiff.
 *
 * Attachments are stored separately and associated with Footage
 * through Cues.
 *
 * Compaction discards fully acknowledged removals, the Footage
 * they hide and redundant metadata while preserving Author membership.
 * Insertion coordinates may be adjusted to preserve the Projection.
 *
 * Compaction affects only the exported Sequence and does not
 * modify the runtime Projection.
 *
 * In tuple mode, Cues also retain the tuple configuration
 * and length. Indices remain unchanged during compaction.
 *
 * @typeParam F - Footage value type.
 * @typeParam M - Projection mode.
 * @typeParam A - Attachment value type.
 */
export type Sequence<
  F,
  M extends Mode,
  A = never,
  K extends Autonymous = Autonymous,
> = Readonly<
  [
    /** Identifier. (24 cryptographically random bytes encoded as unpadded Base64URL.) */
    id: Identifier,

    /** Instructions for projecting Footage and Attachments. */
    cues: Cues,

    /** Retained Footage in Cue order. */
    footage: M extends 'map'
      ? ReadonlyArray<F>
      : M extends 'value'
        ? F | ReadonlyArray<F> | undefined
        : Footage<F, M>,

    ...attachments: M extends 'map'
      ? [keys: ReadonlyArray<K>]
      : M extends 'tuple' | 'value'
        ? []
        : [A] extends [never]
          ? []
          : [attachments?: ReadonlyArray<A>],
  ]
>
