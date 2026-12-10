import { connectRange } from "instantsearch.js/es/connectors/index.js";
import { useState } from "nuxt/app";
import { ref } from "vue";
import { createWidgetIdScope } from "./widgetIdScope.js";
export const useAisRangeInputRenderState = (key = "") => useState(`ais_range_render_state${key}`, () => ({}));
export const useAisRangeInput = (widgetParams, widgetId = "") => {
  const stateRef = ref();
  const rangeRenderState = useAisRangeInputRenderState(widgetId);
  const widgetIdScope = createWidgetIdScope(widgetId);
  const renderRange = (renderState, isFirstRender) => {
    stateRef.value = renderState;
    if (import.meta.client) {
      rangeRenderState.value[widgetParams.attribute] = renderState;
    }
    if (isFirstRender) {
      widgetIdScope.provideWidgetState("range", stateRef);
    }
    return () => null;
  };
  const customRange = connectRange(renderRange);
  return {
    ...customRange(widgetParams),
    $$widgetParams: widgetParams,
    $$widgetId: widgetId,
    $$setIndexScope: widgetIdScope.setIndexScope
  };
};
