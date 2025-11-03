import { EventEmitter } from "events";

export type EventName = string | symbol;

export type EmitFn = (event: EventName, ...args: unknown[]) => boolean;
export type ShouldAttachFn = (event: EventName) => boolean;

export interface ForwardOptions {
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
export function forward(
  from: EventEmitter,
  to: EventEmitter,
  eventNames: EventName | EventName[],
  opts: ForwardOptions = {}
): () => void {
  const list: EventName[] = Array.isArray(eventNames)
    ? eventNames
    : [eventNames];
  const { emit = to.emit.bind(to), shouldAttach = () => true } = opts;

  // Pre-build listener functions to keep stable references for add/remove
  const listeners = list.map(
    (name) =>
      (...args: unknown[]) =>
        emit(name, ...args)
  );

  function onNewListener(name: EventName) {
    const i = list.indexOf(name);
    if (i !== -1 && to.listenerCount(name) === 0 && shouldAttach(name)) {
      from.on(name, listeners[i]);
    }
  }

  function onRemoveListener(name: EventName) {
    const i = list.indexOf(name);
    if (i !== -1 && to.listenerCount(name) === 0) {
      from.off(name, listeners[i]);
    }
  }

  to.on("newListener", onNewListener);
  to.on("removeListener", onRemoveListener);

  // Return disposer
  return () => {
    to.off("newListener", onNewListener);
    to.off("removeListener", onRemoveListener);
    list.forEach((name, i) => from.off(name, listeners[i]));
  };
}

export default forward;
