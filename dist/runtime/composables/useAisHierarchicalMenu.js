import { connectHierarchicalMenu } from "instantsearch.js/es/connectors/index.js";
import { useState } from "nuxt/app";
import { ref } from "vue";
import { createWidgetIdScope } from "./widgetIdScope.js";
export const useAisHierarchicalMenuRenderState = (key = "") => useState(
  `ais_hierarchical_menu_render_state${key}`,
  () => ({})
);
export const useAisHierarchicalMenu = (widgetParams, widgetId = "") => {
  const stateRef = ref();
  const hierarchicalRenderState = useAisHierarchicalMenuRenderState(widgetId);
  const widgetIdScope = createWidgetIdScope(widgetId);
  const renderHierarchicalMenu = (renderState, isFirstRender) => {
    stateRef.value = renderState;
    if (import.meta.client) {
      hierarchicalRenderState.value[widgetParams.attributes[0]] = renderState;
    }
    if (isFirstRender) {
      widgetIdScope.provideWidgetState("hierarchicalMenu", stateRef);
    }
    return () => null;
  };
  const customHierarchicalMenu = connectHierarchicalMenu(renderHierarchicalMenu);
  return {
    ...customHierarchicalMenu(widgetParams),
    $$widgetParams: widgetParams,
    $$widgetId: widgetId,
    $$setIndexScope: widgetIdScope.setIndexScope
  };
};
