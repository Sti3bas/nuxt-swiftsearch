import { computed, inject, shallowRef, watchEffect } from "vue";
import { useInstantSearch } from "./useInstantSearch.js";
import { getWidgetStateRegistry, widgetStateKey } from "./widgetStateRegistry.js";
export const useAisWidget = (widgetName, widgetId) => {
  const { getInstance } = useInstantSearch();
  const instance = getInstance();
  const injectedIndexScope = inject("indexId", void 0) ?? inject("index", void 0);
  const indexScope = injectedIndexScope ?? instance.value.indexName;
  let state;
  if (widgetId) {
    const registry = getWidgetStateRegistry(instance.value);
    state = computed(
      () => (registry[widgetStateKey(widgetName, injectedIndexScope ?? "", widgetId)] ?? registry[widgetStateKey(widgetName, "", widgetId)])?.value
    );
  } else {
    const unkeyedState = shallowRef();
    watchEffect(() => {
      const indexRenderState = instance.value.renderState[indexScope];
      unkeyedState.value = indexRenderState?.[widgetName];
    });
    state = unkeyedState;
  }
  if (!state.value) {
    throw new Error(
      `Connector for component ${widgetName} not found, did you forget to add the proper widget? Common causes: the widget lives in a child component (enable the swiftsearch.childWidgetDiscovery module option, or declare the widget in the file containing <AisInstantSearch>), the component could not be resolved to a file, or the build logged a "[nuxt-swiftsearch]" warning for this element. See the declarative transform docs.`
    );
  }
  const widgetParams = computed(
    () => state.value?.widgetParams
  );
  return {
    instance,
    state,
    widgetParams
  };
};
