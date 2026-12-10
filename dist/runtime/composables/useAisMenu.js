import { connectMenu } from "instantsearch.js/es/connectors/index.js";
import { useState } from "nuxt/app";
import { ref } from "vue";
import { createWidgetIdScope } from "./widgetIdScope.js";
export const useAisMenuRenderState = (key = "") => useState(`ais_menu_render_state${key}`, () => ({}));
export const useAisMenu = (widgetParams, widgetId = "") => {
  const stateRef = ref();
  const menuRenderState = useAisMenuRenderState(widgetId);
  const widgetIdScope = createWidgetIdScope(widgetId);
  const renderMenu = (renderState, isFirstRender) => {
    stateRef.value = renderState;
    if (import.meta.client) {
      menuRenderState.value[widgetParams.attribute] = renderState;
    }
    if (isFirstRender) {
      widgetIdScope.provideWidgetState("menu", stateRef);
    }
    return () => {
    };
  };
  const customConfigure = connectMenu(renderMenu);
  return {
    ...customConfigure(widgetParams),
    $$widgetParams: widgetParams,
    $$widgetId: widgetId,
    $$setIndexScope: widgetIdScope.setIndexScope
  };
};
