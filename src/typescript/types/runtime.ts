import type { Projection } from '../class.js'
import type { Mode } from './parameters.js'
import type { Footage, Gossip, Sequence } from './data.js'
import type { DeepReadonly, Autonymous } from '@sovereignbase/utils'

/**
 * ██████╗ ███████╗ █████╗ ██████╗
 * ██╔══██╗██╔════╝██╔══██╗██╔══██╗
 * ██████╔╝█████╗  ███████║██║  ██║
 * ██╔══██╗██╔══╝  ██╔══██║██║  ██║
 * ██║  ██║███████╗██║  ██║██████╔╝
 * ╚═╝  ╚═╝╚══════╝╚═╝  ╚═╝╚═════╝
 */

/** Scalar read, the tuple is returned only when attachments are requested. */
export type FrameResult<
  T,
  A = never,
  WithAttachments extends boolean = false,
  M extends Mode = 'list',
  K extends Autonymous = Autonymous,
> = WithAttachments extends true
  ? M extends 'map'
    ? readonly [key: K, value: T | undefined]
    : readonly [
        value: M extends 'text' ? string | undefined : T | undefined,
        attachment?: A,
      ]
  : M extends 'text'
    ? string | undefined
    : T | undefined
//

/** Range read; requested segments pair consecutive values with their shared attachment. */
export type FootageResult<
  T,
  M extends Mode = 'list',
  A = never,
  WithAttachments extends boolean = false,
  K extends Autonymous = Autonymous,
> = M extends 'value'
  ? T | undefined
  : M extends 'map'
    ? WithAttachments extends true
      ? ReadonlyArray<readonly [key: K, value: T]>
      : Array<T>
    : WithAttachments extends true
      ? ReadonlyArray<
          readonly [
            values: M extends 'text' ? string : Array<T | undefined>,
            attachment?: A,
          ]
        >
      : M extends 'text'
        ? string
        : Array<T | undefined>
//

/** Attachments covering a half-open range of frames. [inclusiveStart, exclusiveEnd, attachment inclusiveStart, exclusiveEnd, attachment, ...]*/
export type Attachments<
  A,
  M extends Mode = 'list',
  K extends Autonymous = Autonymous,
> = M extends 'map'
  ? ReadonlyArray<K>
  : M extends 'tuple' | 'value'
    ? never
    : ReadonlyArray<number | A>

/**
 * ███████╗██████╗ ██╗████████╗
 * ██╔════╝██╔══██╗██║╚══██╔══╝
 * █████╗  ██║  ██║██║   ██║
 * ██╔══╝  ██║  ██║██║   ██║
 * ███████╗██████╔╝██║   ██║
 * ╚══════╝╚═════╝ ╚═╝   ╚═╝
 */

/**
 * Changes applied in order to reproduce the visible effect on a Projection.
 *
 * In list and text modes, each entry removes the range from
 * inclusiveStart to exclusiveEnd and inserts Footage at inclusiveStart.
 * Attachments apply to the inserted Footage.
 *
 * In tuple mode, each entry assigns a value at a stable index.
 * Removed values become undefined without shifting other indices.
 *
 * In map mode, [key, value] writes a key and [key] removes it.
 * In value mode, Change is the resolved value; undefined clears it.
 */
export type Change<
  F,
  M extends Mode,
  A = never,
  K extends Autonymous = Autonymous,
> = M extends 'value'
  ? F | undefined
  : ReadonlyArray<
      M extends 'map'
        ? DeepReadonly<
            [
              /** Stable key of the affected value. */
              key: K,

              /** Resolved value, or undefined if no value remains. */
              value?: F,
            ]
          >
        : M extends 'tuple'
          ? DeepReadonly<
              [
                /** Stable index of the affected value. */
                index: number,

                /** Resolved value, or undefined if no value remains. */
                value?: F,
              ]
            >
          : DeepReadonly<
              [
                /** First affected position. */
                inclusiveStart: number,

                /** Exclusive removal boundary. Equal to inclusiveStart for pure insertions. */
                exclusiveEnd: number,

                /** Inserted Footage. Omitted for pure removals. */
                footage?: Footage<F, M>,

                /** Attachment associated with the inserted Footage. */
                ...attachment: [A] extends [never] ? [] : [attachment?: A],
              ]
            >
    >
//

/** Local edits collected by `Projection.group()`. */
export type Editor<
  T,
  M extends Mode,
  A = never,
  K extends Autonymous = Autonymous,
> = Pick<Projection<M, T, A, K>, 'insert' | 'remove' | 'replace'>

/**
 * ███████╗██╗   ██╗███████╗███╗   ██╗████████╗   ████████╗ █████╗ ██████╗  ██████╗ ███████╗████████╗
 * ██╔════╝██║   ██║██╔════╝████╗  ██║╚══██╔══╝   ╚══██╔══╝██╔══██╗██╔══██╗██╔════╝ ██╔════╝╚══██╔══╝
 * █████╗  ██║   ██║█████╗  ██╔██╗ ██║   ██║         ██║   ███████║██████╔╝██║  ███╗█████╗     ██║
 * ██╔══╝  ╚██╗ ██╔╝██╔══╝  ██║╚██╗██║   ██║         ██║   ██╔══██║██╔══██╗██║   ██║██╔══╝     ██║
 * ███████╗ ╚████╔╝ ███████╗██║ ╚████║   ██║         ██║   ██║  ██║██║  ██║╚██████╔╝███████╗   ██║
 * ╚══════╝  ╚═══╝  ╚══════╝╚═╝  ╚═══╝   ╚═╝         ╚═╝   ╚═╝  ╚═╝╚═╝  ╚═╝ ╚═════╝ ╚══════╝   ╚═╝
 */

/** Maps Projection event names to their detail payloads. */
export type ProjectionEventMap<
  F,
  M extends Mode,
  A = never,
  K extends Autonymous = Autonymous,
> = {
  /** Changes to the visible Projection. */
  change: Change<F, M, A, K>

  /** Insertions and Acknowledgements to be shared with replicas. */
  gossip: Gossip<F, M, A, K>

  /** Exported state of the Projection. */
  sequence: Sequence<F, M, A, K>

  /** Reference to an object that failed validation. Compare it against sender objects with a known sender identity and take appropriate action. */
  violation: unknown
}
//

/** A Projection event carrying a typed detail payload. */
export type ProjectionEvent<T> = Event & {
  readonly detail: T
}
//

/** A callback or listener object for a Projection event. */
export type ProjectionEventListener<
  F,
  M extends Mode,
  A,
  K extends keyof ProjectionEventMap<F, M, A>,
  Key extends Autonymous = Autonymous,
> =
  | ((event: ProjectionEvent<ProjectionEventMap<F, M, A, Key>[K]>) => void)
  | {
      handleEvent(
        event: ProjectionEvent<ProjectionEventMap<F, M, A, Key>[K]>
      ): void
    }
//

/** Resolves an event name to its typed listener, with a DOM listener fallback. */
export type ProjectionEventListenerFor<
  F,
  M extends Mode,
  A,
  K extends string,
  Key extends Autonymous = Autonymous,
> = K extends keyof ProjectionEventMap<F, M, A>
  ? ProjectionEventListener<F, M, A, K, Key>
  : EventListenerOrEventListenerObject
