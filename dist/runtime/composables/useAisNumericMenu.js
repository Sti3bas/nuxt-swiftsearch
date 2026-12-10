import { connectNumericMenu } from "instantsearch.js/es/connectors/index.js";
import { useState } from "nuxt/app";
import { ref } from "vue";
import { createWidgetIdScope } from "./widgetIdScope.js";
export const useAisNumericMenuRenderState = (key = "") => useState(
  `ais_numeric_menu_render_state${key}`,
  () => ({})
);
export const useAisNumericMenu = (widgetParams, widgetId = "") => {
  const stateRef = ref();
  const numericMenuRenderState = useAisNumericMenuRenderState(widgetId);
  const widgetIdScope = createWidgetIdScope(widgetId);
  const renderNumericMenu = (renderState, isFirstRender) => {
    stateRef.value = renderState;
    if (import.meta.client) {
      numericMenuRenderState.value[widgetParams.attribute] = renderState;
    }
    if (isFirstRender) {
      widgetIdScope.provideWidgetState("numericMenu", stateRef);
    }
    return () => {
    };
  };
  const customConfigure = connectNumericMenu(renderNumericMenu);
  return {
    ...customConfigure(widgetParams),
    $$widgetParams: widgetParams,
    $$widgetId: widgetId,
    $$setIndexScope: widgetIdScope.setIndexScope
  };
};
