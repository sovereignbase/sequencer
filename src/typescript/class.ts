import type {
  ArrayFootageValidator,
  TupleFootageValidator,
  AttachmentValidator,
  Configuration,
  Gossip,
  Result,
  Sequence,
  Batch,
  ProjectionEventMap,
  ProjectionEventListenerFor,
  Mode,
} from './types/type.js'
import {
  apply,
  attachments,
  batch,
  call,
  create,
  destroy,
  insert,
  length,
  sequence,
  value,
  values,
} from './runtime/client.js'
import { Operation } from './runtime/protocol.js'
import { SequencerError, unknownError } from './errors/class.js'
import { configureValidation, type Validators } from './runtime/validation.js'
import { Bytes } from '@sovereignbase/bytecodec'

/** Visible Projection of a replicated Sequence. */
export class Projection<F, M extends Mode, A = never> {
  /** Persistent identifier stored at index 0 of Gossip and Sequence. */
  public readonly id: Base64URLString

  public readonly mode: Mode

  /** Native instance handle. A negative value marks explicit destruction. */
  private wasmRef: number

  /** EventTarget initialized when the first listener is registered. */
  private eventTarget?: EventTarget

  /** Validates incoming Footage shape. */
  private isValidFootage?:
    ArrayFootageValidator<F, A> | TupleFootageValidator<F>

  /** Validates incoming Attachment shape. */
  private isValidAttachment?:
    AttachmentValidator<F, A> | AttachmentValidator<string, A>

  /**
   * Prepares to sequence a projection, optionally hydrating from a trusted sequence stored by the application.
   *
   * @param config Actor identifier used in acknowledgements.
   * @throws {@link SequencerError} if native initialization fails.
   */
  constructor(config: Configuration<F, A> & { mode: M }) {
    let wasmRef: number | undefined
    try {
      const { mode, actorID, trustedSequence } = config

      if (!['array', 'text', 'tuple'].includes(mode))
        throw new SequencerError(
          'INVALID_CONFIGURATION',
          '`config.mode` must be one of: "array", "text" or "tuple"'
        )
      this.mode = mode

      if (
        Array.isArray(trustedSequence) &&
        typeof trustedSequence[0] === 'string' &&
        trustedSequence[0].length === 22
      )
        this.id = trustedSequence[0]
      else this.id = Bytes.base64url.encode(Bytes.generate(16))

      this.wasmRef = wasmRef = create(this, actorID, trustedSequence)
    } catch (cause) {
      if (wasmRef !== undefined) destroy(this, wasmRef)
      throw unknownError(cause, 'constructor')
    }
  }

  /**
   * Applies gossiped Insertions and Acknowledgements.
   *
   * @param gossip Batch of Insertion and Acknowledgement tuples.
   * @param stringEncode Whether inserted Splice Footage is returned as strings. Defaults to `false`.
   * @param binaryEncode Whether returned Gossip words use `Uint8Array`. Defaults to `false`.
   * @returns Visible changes and optional acknowledgement Gossip, or
   * `undefined` for invalid input. Earlier entries may already have been applied.
   * Operations rejected by application predicates are skipped in full, including packed batches.
   * @throws {@link SequencerError} with code `PROJECTION_DESTROYED` after destruction.
   * @throws {@link SequencerError} with code `STRING_ENCODING_FAILED` if requested text concatenation fails.
   */
  apply<
    StringEncoded extends boolean = false,
    BinaryEncoded extends boolean = false,
  >(
    gossip: unknown,
    stringEncode?: StringEncoded,
    binaryEncode: BinaryEncoded = false as BinaryEncoded
  ): Result<T, StringEncoded, BinaryEncoded, A> | undefined {
    try {
      return apply(this.id, gossip, stringEncode, binaryEncode, this.validation)
    } catch (cause) {
      throw unknownError(cause, 'apply')
    }
  }

  /**
   * Authors synchronous local edits as one packed Gossip.
   *
   * @param edit Receives local mutators; changes are immediately visible in this Projection.
   * @returns Byte metadata and combined Footage; string-only edits retain a string.
   * @remarks Completed edits remain applied if the callback throws.
   * @throws {@link SequencerError} if Footage or attachment validation fails.
   * @throws {@link SequencerError} if destroyed, the editor has closed, or a native operation fails.
   */
  batch(edit: (batch: Batch<T, A>) => void): Gossip<T, boolean, true, A> {
    try {
      return batch<T>(
        () => this.id,
        edit as (batch: Batch<T>) => void,
        this.validation
      ) as Gossip<T, boolean, true, A>
    } catch (cause) {
      throw unknownError(cause, 'batch')
    }
  }

  /**
   * Inserts values at a Projection position.
   *
   * @param values Nonempty array of values, or a string of UTF-16 code units.
   * @param at Insertion position in `0..length()`, inclusive. In tuple mode, the first stable index to write; each value creates a competing version.
   * @param binaryEncode Whether Gossip words use `Uint8Array`. Defaults to `false`.
   * @param attachment Attachment for the inserted Footage; omitted values may inherit.
   * @returns Gossip retaining the supplied array or string Footage.
   * @throws {@link SequencerError} if Footage or attachment validation fails.
   * @throws {@link SequencerError} with code `PROJECTION_DESTROYED` after destruction.
   */
  insert<
    Values extends Array<T> | (string extends T ? string : never),
    BinaryEncoded extends boolean = false,
  >(
    values: Values,
    at: number,
    binaryEncode: BinaryEncoded = false as BinaryEncoded,
    attachment?: A
  ): Gossip<T, Values extends string ? true : false, BinaryEncoded, A> {
    try {
      return insert(
        this.id,
        values,
        at,
        binaryEncode,
        attachment,
        false,
        this.validation
      ) as Gossip<T, Values extends string ? true : false, BinaryEncoded, A>
    } catch (cause) {
      throw unknownError(cause, 'insert')
    }
  }

  /**
   * Returns the length, A.K.A. amount of entries of this projection.
   *
   * @returns Current Projection length. Tuples retain their fixed length or highest written boundary, including empty registers.
   * @throws {@link SequencerError} with code `PROJECTION_DESTROYED` after destruction.
   */
  length(): number {
    try {
      return length(this.id)
    } catch (cause) {
      throw unknownError(cause, 'length')
    }
  }

  /**
   * Applies relevant acknowledgements and nonduplicate insertions from a replica of the sequence.
   *
   * @param sequence Sequence to merge.
   * @param stringEncode Whether to retain string Footage and return string Splices. Defaults to `false`.
   * @param binaryEncode Whether returned Gossip words use `Uint8Array`. Defaults to `false`.
   * @returns Visible changes and optional acknowledgement Gossip, or
   * `undefined` if the Sequence has an invalid runtime shape.
   * Application predicate rejection leaves the Projection unchanged and returns an empty Change.
   * @throws {@link SequencerError} with code `PROJECTION_DESTROYED` after destruction.
   * @throws {@link SequencerError} with code `STRING_ENCODING_FAILED` if requested text concatenation fails.
   */
  merge<
    StringEncoded extends boolean = false,
    BinaryEncoded extends boolean = false,
  >(
    sequence: unknown,
    stringEncode?: StringEncoded,
    binaryEncode: BinaryEncoded = false as BinaryEncoded
  ): Result<T, StringEncoded, BinaryEncoded, A> | undefined {
    try {
      return call(
        Operation.Merge,
        this.id,
        sequence,
        undefined,
        undefined,
        stringEncode,
        binaryEncode,
        undefined,
        this.validation
      )
    } catch (cause) {
      throw unknownError(cause, 'merge')
    }
  }

  /**
   * Removes an inclusive range of Projection positions.
   *
   * @param startAt First position to remove; defaults to 0.
   * @param endWith Last position to remove; defaults to `length() - 1`.
   * @param binaryEncode Whether Gossip words use `Uint8Array`. Defaults to `false`.
   * @returns Reducing Insertions and their acknowledgement as Gossip. Tuple removal targets all known active versions without shifting indices.
   * @throws {@link SequencerError} if destroyed or the native runtime reports an operation failure.
   */
  remove<BinaryEncoded extends boolean = false>(
    startAt?: number,
    endWith?: number,
    binaryEncode: BinaryEncoded = false as BinaryEncoded
  ): Gossip<T, false, BinaryEncoded, A> {
    try {
      return call(
        Operation.Remove,
        this.id,
        startAt,
        endWith,
        undefined,
        undefined,
        binaryEncode
      )
    } catch (cause) {
      throw unknownError(cause, 'remove')
    }
  }

  /**
   * Replaces an inclusive range of Projection positions.
   *
   * @param withValues Replacement values or UTF-16 text; an empty input only removes the range.
   * @param startAt First position to replace; defaults to 0.
   * @param endWith Last position to replace; defaults to `length() - 1`.
   * @param binaryEncode Whether Gossip words use `Uint8Array`. Defaults to `false`.
   * @param attachment Attachment for the replacement Footage; omitted values may inherit.
   * @returns Removal and insertion Gossip, in that order. Tuple replacement removes known versions and writes consecutive stable indices.
   * @throws {@link SequencerError} if Footage or attachment validation fails.
   * @throws {@link SequencerError} if destroyed or the native runtime reports an operation failure.
   */
  replace<
    Values extends Array<T> | (string extends T ? string : never),
    BinaryEncoded extends boolean = false,
  >(
    withValues: Values,
    startAt?: number,
    endWith?: number,
    binaryEncode: BinaryEncoded = false as BinaryEncoded,
    attachment?: A
  ): Gossip<T, Values extends string ? true : false, BinaryEncoded, A> {
    try {
      return call(
        Operation.Replace,
        this.id,
        withValues,
        startAt,
        endWith,
        undefined,
        binaryEncode,
        attachment,
        this.validation
      )
    } catch (cause) {
      throw unknownError(cause, 'replace')
    }
  }

  /**
   * Retires an Actor from future compaction requirements.
   *
   * @remarks
   * The application is responsible for deciding which Actors are retired and
   * for propagating that decision to the relevant replicas.
   *
   * @param actorID Actor whose Acknowledgements are no longer required for compaction.
   * @throws {@link SequencerError} if destroyed or the native runtime reports an operation failure.
   */
  retire(actorID: number): void {
    try {
      return call(Operation.Retire, this.id, actorID)
    } catch (cause) {
      throw unknownError(cause, 'retire')
    }
  }

  /**
   * Sequences state into a compact serializable format.
   *
   * @remarks
   * Register active Actors before removal. Equal complete Session frontiers
   * permit masks and deleted Footage to be omitted from the retained checkpoint.
   * Compaction may translate retained anchors without rewriting this instance.
   *
   * @param stringEncode Whether to concatenate Footage into a string; each text Frame must be one UTF-16 code unit. Defaults to `false`.
   * @param binaryEncode Whether Sequence words use `Uint8Array`. Defaults to `false`.
   * @returns A Sequence with acknowledged removals compacted in the exported state.
   * @throws {@link SequencerError} if destroyed or the native runtime reports an operation failure.
   * @throws {@link SequencerError} with code `STRING_ENCODING_FAILED` if Footage concatenation fails.
   */
  sequence<
    StringEncoded extends boolean = false,
    BinaryEncoded extends boolean = false,
  >(
    stringEncode?: StringEncoded,
    binaryEncode: BinaryEncoded = false as BinaryEncoded
  ): Sequence<T, StringEncoded, BinaryEncoded, A> {
    try {
      return sequence(this.id, stringEncode, binaryEncode)
    } catch (cause) {
      throw unknownError(cause, 'sequence')
    }
  }

  /**
   * Returns the value at a Projection position.
   *
   * @param at Valid visible position in `0..length() - 1`.
   * @param withAttachments Whether to return `[value, attachment?]`. Defaults to `false`.
   * @returns The Footage value, optionally paired with its attachment.
   * @throws {@link SequencerError} with code `PROJECTION_DESTROYED` after destruction.
   */
  value<WithAttachments extends boolean = false>(
    at: number,
    withAttachments?: WithAttachments
  ): ValueResult<T, A, WithAttachments> {
    try {
      return value(this.id, at, withAttachments) as ValueResult<
        T,
        A,
        WithAttachments
      >
    } catch (cause) {
      throw unknownError(cause, 'value')
    }
  }

  /**
   * Returns values from an inclusive range of Projection positions.
   *
   * @param startAt First included position; defaults to 0.
   * @param endWith Last included position; defaults to `length() - 1`.
   * @param stringEncode Whether to return UTF-16 text instead of an array. Defaults to `false`.
   * @param withAttachments Whether to return consecutive `[values, attachment?]` segments. Defaults to `false`.
   * @returns Values or UTF-16 text, grouped by attachment when requested.
   * @throws {@link SequencerError} if destroyed or the native runtime reports an operation failure.
   * @throws {@link SequencerError} with code `STRING_ENCODING_FAILED` if requested text concatenation fails.
   */
  values<
    StringEncoded extends boolean = false,
    WithAttachments extends boolean = false,
  >(
    startAt?: number,
    endWith?: number,
    stringEncode?: StringEncoded,
    withAttachments?: WithAttachments
  ): ValuesResult<T, StringEncoded, A, WithAttachments> {
    try {
      return values(
        this.id,
        startAt,
        endWith,
        stringEncode,
        withAttachments
      ) as ValuesResult<T, StringEncoded, A, WithAttachments>
    } catch (cause) {
      throw unknownError(cause, 'values')
    }
  }

  /** Returns attachments as half-open visible ranges. */
  attachments(
    startAt?: number,
    endWith?: number
  ): ReadonlyArray<AttachmentRange<A>> {
    try {
      return attachments(this.wasmRef, startAt, endWith) as ReadonlyArray<
        AttachmentRange<A>
      >
    } catch (cause) {
      throw unknownError(cause, 'attachments')
    }
  }

  /** Destroys the Projection. Repeated calls have no effect. */
  destroy(): void {
    try {
      if (this.wasmRef < 0) return
      void destroy(this, this.wasmRef)
      this.wasmRef = -1
      delete this.eventTarget
      delete this.isValidFootage
      delete this.isValidAttachment
    } catch (cause) {
      throw unknownError(cause, 'destroy')
    }
  }

  /**
   * ███████╗██╗   ██╗███████╗███╗   ██╗████████╗   ████████╗ █████╗ ██████╗  ██████╗ ███████╗████████╗
   * ██╔════╝██║   ██║██╔════╝████╗  ██║╚══██╔══╝   ╚══██╔══╝██╔══██╗██╔══██╗██╔════╝ ██╔════╝╚══██╔══╝
   * █████╗  ██║   ██║█████╗  ██╔██╗ ██║   ██║         ██║   ███████║██████╔╝██║  ███╗█████╗     ██║
   * ██╔══╝  ╚██╗ ██╔╝██╔══╝  ██║╚██╗██║   ██║         ██║   ██╔══██║██╔══██╗██║   ██║██╔══╝     ██║
   * ███████╗ ╚████╔╝ ███████╗██║ ╚████║   ██║         ██║   ██║  ██║██║  ██║╚██████╔╝███████╗   ██║
   * ╚══════╝  ╚═══╝  ╚══════╝╚═╝  ╚═══╝   ╚═╝         ╚═╝   ╚═╝  ╚═╝╚═╝  ╚═╝ ╚═════╝ ╚══════╝   ╚═╝
   */

  /**
   * Registers a listener for a Projection event.
   *
   * @param type Event name.
   * @param listener Callback or listener object. Null is ignored.
   * @param options Event listener options or capture flag.
   */
  public addEventListener<K extends keyof ProjectionEventMap<F, M, A>>(
    type: K,
    listener: ProjectionEventListenerFor<F, M, A, K> | null,
    options?: boolean | AddEventListenerOptions
  ): void {
    if (!listener) return

    void (this.eventTarget ??= new EventTarget()).addEventListener(
      type,
      listener as EventListenerOrEventListenerObject,
      options
    )
  }

  /**
   * Removes a registered Projection event listener.
   *
   * @param type Event name.
   * @param listener Previously registered callback or listener object.
   * @param options Matching capture flag or event listener options.
   */
  public removeEventListener<K extends keyof ProjectionEventMap<F, M, A>>(
    type: K,
    listener: ProjectionEventListenerFor<F, M, A, K> | null,
    options?: boolean | EventListenerOptions
  ): void {
    void this.eventTarget?.removeEventListener(
      type,
      listener as EventListenerOrEventListenerObject | null,
      options
    )
  }

  /**
   * Synchronously dispatches a Projection event to registered listeners.
   *
   * @param type Event name.
   * @param detail Event payload exposed through event.detail.
   */
  public dispatchEvent<K extends keyof ProjectionEventMap<F, M, A>>(
    type: K,
    detail: ProjectionEventMap<F, M, A>[K]
  ): void {
    if (!this.eventTarget) return

    const event = new Event(type) as Event & {
      detail: ProjectionEventMap<F, M, A>[K]
    }

    event.detail = detail
    void this.eventTarget.dispatchEvent(event)
  }
}

export type * from './types/type.js'
export { SequencerError, type SequencerErrorCode } from './errors/class.js'
