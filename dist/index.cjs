"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var index_exports = {};
__export(index_exports, {
  default: () => index_default,
  forward: () => forward
});
module.exports = __toCommonJS(index_exports);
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
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  forward
});
//# sourceMappingURL=index.cjs.map