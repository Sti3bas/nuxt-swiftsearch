import { toRaw } from "vue";
import { getWidgetStateRegistry, widgetStateKey } from "./widgetStateRegistry.js";
export const createWidgetIdScope = (widgetId) => {
  let indexScope = "";
  const setIndexScope = (scope) => {
    indexScope = scope;
  };
  const provideWidgetState = (widgetName, stateRef) => {
    if (!widgetId) return;
    const renderState = toRaw(stateRef.value);
    const instance = renderState?.instantSearchInstance;
    if (!instance) return;
    getWidgetStateRegistry(instance)[widgetStateKey(widgetName, indexScope, widgetId)] = stateRef;
  };
  return {
    setIndexScope,
    provideWidgetState
  };
};
