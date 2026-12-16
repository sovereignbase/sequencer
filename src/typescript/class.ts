import type {
  ArrayFootageValidator,
  TupleFootageValidator,
  Configuration,
  Gossip,
  Result,
  Sequence,
  Footage,
  Batch,
  Frame,
  Strip,
  ProjectionEventMap,
  ProjectionEventListenerFor,
  Mode,
  Attachments,
} from './types/type.js'
import {
  apply,
  merge,
  batch,
  call,
  create,
  destroy,
  insert,
  length,
  sequence,
  value,
  values,
  attachments,
} from './runtime/client.js'
import { Operation } from './runtime/protocol.js'
import { SequencerError, unknownError } from './errors/class.js'
import {
  generateIdentifier,
  isIdentifier,
  type Identifier,
} from './runtime/identifier.js'

/** Visible Projection of a replicated Sequence. */
export class Projection<F extends unknown, M extends Mode = Mode, A = never> {
  /** Persistent identifier stored at index 0 of Gossip and Sequence. */
  public readonly id: Identifier

  /**  */
  public readonly mode: M

  public readonly batchFor?: number

  /** */
  private wasmRef: number

  /** */
  private eventTarget?: EventTarget

  /** */
  public readonly attachmentConfig?: Exclude<
    Configuration<F, A>,
    { mode: 'tuple' }
  >['attachments']

  /** Validates application values in array mode, or stable indices and values in tuple mode. */
  public readonly isValidFootage?:
    ArrayFootageValidator<F, A> | TupleFootageValidator<F>

  /** Initializes a Projection, optionally hydrating trusted retained state. */
  constructor(config: Configuration<F, A> & { mode: M }) {
    let wasmRef: number | undefined
    try {
      const { mode, actorID, batchFor, trustedSequence } = config
      if (
        (mode !== 'array' && mode !== 'text' && mode !== 'tuple') ||
        !Number.isInteger(actorID) ||
        actorID < 0 ||
        actorID > 0xffffffff
      )
        throw new SequencerError(
          'INVALID_CONFIGURATION',
          '`mode` must be "array", "text" or "tuple" and `actorID` must be a uint32.'
        )
      this.mode = mode

      if (batchFor && Number.isSafeInteger(batchFor) && batchFor > 0)
        this.batchFor = batchFor

      this.id =
        Array.isArray(trustedSequence) && isIdentifier(trustedSequence[0])
          ? trustedSequence[0]
          : generateIdentifier()

      if (
        'isValidFootage' in config &&
        typeof config.isValidFootage === 'function'
      )
        this.isValidFootage = config.isValidFootage

      if ('attachments' in config) this.attachmentConfig = config.attachments

      this.wasmRef = wasmRef = create(this, actorID, trustedSequence)
    } catch (cause) {
      if (wasmRef !== undefined) destroy(this, wasmRef)
      throw unknownError(cause, 'constructor')
    }
  }

  /** Authors synchronous edits as one packed Gossip. Completed edits survive callback failure. */
  batch(edit: (editor: Batch<F, A>) => void): Gossip<F, M, A> {
    try {
      return [
        this.id,
        ...batch(
          () => this.wasmRef,
          edit as (editor: Batch<F, unknown>) => void
        ),
      ] as Gossip<F, M, A>
    } catch (cause) {
      throw unknownError(cause, 'batch')
    }
  }

  /** Inserts Footage at a visible boundary, or writes values at stable tuple indices. */
  insert(
    footage: Footage<F, M>,
    at: number,
    attachment?: M extends 'tuple' ? never : A
  ): Gossip<F, M, A> {
    try {
      return [
        this.id,
        ...(insert(
          this.wasmRef,
          footage as F[] | string,
          at,
          attachment,
          false
        ) as unknown[]),
      ] as Gossip<F, M, A>
    } catch (cause) {
      throw unknownError(cause, 'insert')
    }
  }

  /** Returns the visible length; tuple indices retain their extent after removal. */
  length(): number {
    try {
      return length(this.wasmRef)
    } catch (cause) {
      throw unknownError(cause, 'length')
    }
  }

  /** Merges a whole Sequence, or returns undefined without changes when validation fails. */
  merge(snapshot: unknown): Result<F, M, A> | undefined {
    try {
      return merge(this, this.wasmRef, snapshot) as Result<F, M, A> | undefined
    } catch (cause) {
      throw unknownError(cause, 'merge')
    }
  }

  /** Removes an inclusive range. Omitted bounds select the whole Projection. */
  remove(inclusiveStart?: number, exclusiveEnd?: number): Gossip<F, M, A> {
    try {
      return [
        this.id,
        ...call<unknown[]>(
          Operation.Remove,
          this.wasmRef,
          inclusiveStart,
          exclusiveEnd,
          undefined,
          undefined
        ),
      ] as Gossip<F, M, A>
    } catch (cause) {
      throw unknownError(cause, 'remove')
    }
  }

  /** Replaces an inclusive range. Omitted bounds select the whole Projection. */
  replace(
    footage: Footage<F, M>,
    inclusiveStart?: number,
    exclusiveEnd?: number,
    attachment?: M extends 'tuple' ? never : A
  ): Gossip<F, M, A> {
    try {
      return [
        this.id,
        ...call<unknown[]>(
          Operation.Replace,
          this.wasmRef,
          footage,
          inclusiveStart,
          exclusiveEnd,
          undefined,
          attachment
        ),
      ] as Gossip<F, M, A>
    } catch (cause) {
      throw unknownError(cause, 'replace')
    }
  }

  /** Reads attachments that fall in an half-open range and returns [inclusiveStart, exclusiveEnd, attachment inclusiveStart, exclusiveEnd, attachment, ...] */
  attachments(inclusiveStart?: number, exclusiveEnd?: number): Attachments<A> {
    return attachments(
      this.wasmRef,
      inclusiveStart,
      exclusiveEnd
    ) as Attachments<A>
  }

  /** Reads a frame, optionally paired with its attachment. */
  frame<WithAttachment extends boolean = false>(
    at: number,
    withAttachment?: WithAttachment
  ): Frame<F, A, WithAttachment> {
    try {
      return frame(this.wasmRef, at, withAttachment) as Frame<
        F,
        A,
        WithAttachment
      >
    } catch (cause) {
      throw unknownError(cause, 'frame')
    }
  }

  /** Reads an half-open range, optionally grouped into consecutive attachment segments. */
  strip<WithAttachments extends boolean = false>(
    inclusiveStart?: number,
    exclusiveEnd?: number,
    withAttachments?: WithAttachments
  ): Strip<F, M extends 'text' ? true : false, A, WithAttachments> {
    try {
      return strip(
        this.wasmRef,
        inclusiveStart,
        exclusiveEnd,
        withAttachments
      ) as Strip<F, M extends 'text' ? true : false, A, WithAttachments>
    } catch (cause) {
      throw unknownError(cause, 'strip')
    }
  }

  /** Exports retained state, compacting fully acknowledged removals in the snapshot. */
  sequence(): Sequence<F, M, A> {
    try {
      return [
        this.id,
        ...sequence<unknown[]>(this.wasmRef, this.mode === 'text'),
      ] as unknown as Sequence<F, M, A>
    } catch (cause) {
      throw unknownError(cause, 'sequence')
    }
  }

  /**
   * ██████╗ ███████╗██████╗ ██╗     ██╗ ██████╗ █████╗ ████████╗██╗ ██████╗ ███╗   ██╗
   * ██╔══██╗██╔════╝██╔══██╗██║     ██║██╔════╝██╔══██╗╚══██╔══╝██║██╔═══██╗████╗  ██║
   * ██████╔╝█████╗  ██████╔╝██║     ██║██║     ███████║   ██║   ██║██║   ██║██╔██╗ ██║
   * ██╔══██╗██╔══╝  ██╔═══╝ ██║     ██║██║     ██╔══██║   ██║   ██║██║   ██║██║╚██╗██║
   * ██║  ██║███████╗██║     ███████╗██║╚██████╗██║  ██║   ██║   ██║╚██████╔╝██║ ╚████║
   * ╚═╝  ╚═╝╚══════╝╚═╝     ╚══════╝╚═╝ ╚═════╝╚═╝  ╚═╝   ╚═╝   ╚═╝ ╚═════╝ ╚═╝  ╚═══╝
   */

  /** Applies valid Gossip entries, rejects malformed or invalid entries without applying them. */
  public apply(gossip: unknown): Result<F, M, A> | undefined {
    try {
      return apply(this, this.wasmRef, gossip) as Result<F, M, A> | undefined
    } catch (cause) {
      throw unknownError(cause, 'apply')
    }
  }

  /**
   * ██╗     ██╗███████╗███████╗ ██████╗██╗   ██╗ ██████╗██╗     ███████╗
   * ██║     ██║██╔════╝██╔════╝██╔════╝╚██╗ ██╔╝██╔════╝██║     ██╔════╝
   * ██║     ██║█████╗  █████╗  ██║      ╚████╔╝ ██║     ██║     █████╗
   * ██║     ██║██╔══╝  ██╔══╝  ██║       ╚██╔╝  ██║     ██║     ██╔══╝
   * ███████╗██║██║     ███████╗╚██████╗   ██║   ╚██████╗███████╗███████╗
   * ╚══════╝╚═╝╚═╝     ╚══════╝ ╚═════╝   ╚═╝    ╚═════╝╚══════╝╚══════╝
   */

  /** Releases this Projection. Repeated calls have no effect. */
  public destroy(): void {
    try {
      if (this.wasmRef < 0) return
      void destroy(this, this.wasmRef)
      this.wasmRef = -1
      delete this.eventTarget
    } catch (cause) {
      throw unknownError(cause, 'destroy')
    }
  }

  /** Retires an Actor from future compaction requirements. */
  public retire(actorID: number): void {
    try {
      return void call(Operation.Retire, this.wasmRef, actorID)
    } catch (cause) {
      throw unknownError(cause, 'retire')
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
export * from './runtime/validation.js'
export * from './runtime/identifier.js'
export { SequencerError, type SequencerErrorCode } from './errors/class.js'
