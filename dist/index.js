// src/index.ts
function forward(from, to, eventNames, opts = {}) {
  const list = Array.isArray(eventNames) ? eventNames : [eventNames];
  const { emit = to.emit.bind(to), shouldAttach = () => true } = opts;
  const listeners = list.map(
    (name) => (...args) => emit(name, ...args)
  );
  function onNewListener(name) {
    const i = list.indexOf(name);
    if (i !== -1 && to.listenerCount(name) === 0 && shouldAttach(name)) {
      from.on(name, listeners[i]);
    }
  }
  function onRemoveListener(name) {
    const i = list.indexOf(name);
    if (i !== -1 && to.listenerCount(name) === 0) {
      from.off(name, listeners[i]);
    }
  }
  to.on("newListener", onNewListener);
  to.on("removeListener", onRemoveListener);
  return () => {
    to.off("newListener", onNewListener);
    to.off("removeListener", onRemoveListener);
    list.forEach((name, i) => from.off(name, listeners[i]));
  };
}
var index_default = forward;
export {
  index_default as default,
  forward
};
//# sourceMappingURL=index.js.map