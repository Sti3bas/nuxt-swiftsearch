import { shallowReactive, toRaw } from "vue";
const registries = /* @__PURE__ */ new WeakMap();
export const getWidgetStateRegistry = (instance) => {
  const key = toRaw(instance);
  let registry = registries.get(key);
  if (!registry) {
    registry = shallowReactive({});
    registries.set(key, registry);
  }
  return registry;
};
export const widgetStateKey = (widgetName, indexScope, widgetId) => indexScope ? `${widgetName}-${indexScope}-${widgetId}` : `${widgetName}-${widgetId}`;
