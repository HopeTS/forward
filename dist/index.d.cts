import { EventEmitter } from 'events';

type EventName = string | symbol;
type EmitFn = (event: EventName, ...args: unknown[]) => boolean;
type ShouldAttachFn = (event: EventName) => boolean;
interface ForwardOptions {
    /** Custom emit function; defaults to `to.emit.bind(to)` */
    emit?: EmitFn;
    /** Decide whether a listener should be attached for a given event */
    shouldAttach?: ShouldAttachFn;
}
/**
 * Forward events from one emitter to another.
 *
 * @param from - Source emitter
 * @param to - Target emitter
 * @param eventNames - Event name or list of event names to forward
 * @param opts - Options
 * @returns Cleanup function to remove all forwarded listeners
 */
declare function forward(from: EventEmitter, to: EventEmitter, eventNames: EventName | EventName[], opts?: ForwardOptions): () => void;

export { type EmitFn, type EventName, type ForwardOptions, type ShouldAttachFn, forward as default, forward };
