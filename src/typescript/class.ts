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
  Values,
  ProjectionEventMap,
  ProjectionEventListenerFor,
  Mode,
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
} from './runtime/client.js'
import { Operation } from './runtime/protocol.js'
import { SequencerError, unknownError } from './errors/class.js'
import {
  generateIdentifier,
  isIdentifier,
  type Identifier,
} from './identifier/index.js'

/** Visible Projection of a replicated Sequence. */
export class Projection<F extends unknown, M extends Mode = Mode, A = never> {
  /** Persistent identifier stored at index 0 of Gossip and Sequence. */
  public readonly id: Identifier

  /**  */
  public readonly mode: M

  /** */
  private wasmRef: number

  /** */
  private eventTarget?: EventTarget

  /** */
  public attachments?: Exclude<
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
      const { mode, actorID, trustedSequence } = config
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

      this.id =
        Array.isArray(trustedSequence) && isIdentifier(trustedSequence[0])
          ? trustedSequence[0]
          : generateIdentifier()

      this.isValidFootage =
        'isValidFootage' in config ? config.isValidFootage : undefined
      this.attachments =
        'attachments' in config ? config.attachments : undefined

      this.wasmRef = wasmRef = create(this, actorID, trustedSequence)
    } catch (cause) {
      if (wasmRef !== undefined) destroy(this, wasmRef)
      throw unknownError(cause, 'constructor')
    }
  }

  /** Applies valid Gossip entries; rejects malformed or invalid entries without applying them. */
  apply(gossip: unknown): Result<F, M, A> | undefined {
    try {
      return apply(this, this.wasmRef, gossip) as Result<F, M, A> | undefined
    } catch (cause) {
      throw unknownError(cause, 'apply')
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
  remove(startAt?: number, endWith?: number): Gossip<F, M, A> {
    try {
      return [
        this.id,
        ...call<unknown[]>(
          Operation.Remove,
          this.wasmRef,
          startAt,
          endWith,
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
    startAt?: number,
    endWith?: number,
    attachment?: M extends 'tuple' ? never : A
  ): Gossip<F, M, A> {
    try {
      return [
        this.id,
        ...call<unknown[]>(
          Operation.Replace,
          this.wasmRef,
          footage,
          startAt,
          endWith,
          undefined,
          attachment
        ),
      ] as Gossip<F, M, A>
    } catch (cause) {
      throw unknownError(cause, 'replace')
    }
  }

  /** Retires an Actor from future compaction requirements. */
  retire(actorID: number): void {
    try {
      return call(Operation.Retire, this.wasmRef, actorID)
    } catch (cause) {
      throw unknownError(cause, 'retire')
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

  /** Reads a value, optionally paired with its attachment. */
  value<WithAttachments extends boolean = false>(
    at: number,
    withAttachments?: WithAttachments
  ): Frame<F, A, WithAttachments> {
    try {
      return value(this.wasmRef, at, withAttachments) as Frame<
        F,
        A,
        WithAttachments
      >
    } catch (cause) {
      throw unknownError(cause, 'value')
    }
  }

  /** Reads an inclusive range, optionally grouped into consecutive attachment segments. */
  values<WithAttachments extends boolean = false>(
    startAt?: number,
    endWith?: number,
    withAttachments?: WithAttachments
  ): Values<F, M extends 'text' ? true : false, A, WithAttachments> {
    try {
      return values(
        this.wasmRef,
        startAt,
        endWith,
        this.mode === 'text',
        withAttachments
      ) as Values<F, M extends 'text' ? true : false, A, WithAttachments>
    } catch (cause) {
      throw unknownError(cause, 'values')
    }
  }

  /** Releases this Projection. Repeated calls have no effect. */
  destroy(): void {
    try {
      if (this.wasmRef < 0) return
      destroy(this, this.wasmRef)
      this.wasmRef = -1
      delete this.eventTarget
    } catch (cause) {
      throw unknownError(cause, 'destroy')
    }
  }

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
export * from './identifier/index.js'
export { SequencerError, type SequencerErrorCode } from './errors/class.js'
