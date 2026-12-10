import { connectRefinementList } from "instantsearch.js/es/connectors/index.js";
import { useState } from "nuxt/app";
import { ref } from "vue";
import { createWidgetIdScope } from "./widgetIdScope.js";
export const useAisRefinementListRenderState = (key = "") => useState(
  `ais_refinement_render_state${key}`,
  () => ({})
);
export const useAisRefinementList = (widgetParams, widgetId = "") => {
  const stateRef = ref();
  const refinementRenderState = useAisRefinementListRenderState(widgetId);
  const widgetIdScope = createWidgetIdScope(widgetId);
  const renderRefinementList = (renderState, isFirstRender) => {
    stateRef.value = renderState;
    if (import.meta.client) {
      refinementRenderState.value[widgetParams.attribute] = renderState;
    }
    if (isFirstRender) {
      widgetIdScope.provideWidgetState("refinementList", stateRef);
    }
    return () => null;
  };
  const customRefinementList = connectRefinementList(renderRefinementList);
  return {
    ...customRefinementList(widgetParams),
    $$widgetParams: widgetParams,
    $$widgetId: widgetId,
    $$setIndexScope: widgetIdScope.setIndexScope
  };
};
