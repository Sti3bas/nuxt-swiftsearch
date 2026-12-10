import { connectRatingMenu } from "instantsearch.js/es/connectors/index.js";
import { useState } from "nuxt/app";
import { ref } from "vue";
import { createWidgetIdScope } from "./widgetIdScope.js";
export const useAisRatingMenuRenderState = (key = "") => useState(`ais_rating_menu_render_state${key}`, () => ({}));
export const useAisRatingMenu = (widgetParams, widgetId = "") => {
  const stateRef = ref();
  const ratingMenuRenderState = useAisRatingMenuRenderState(widgetId);
  const widgetIdScope = createWidgetIdScope(widgetId);
  const renderRatingMenu = (renderState, isFirstRender) => {
    stateRef.value = renderState;
    if (import.meta.client) {
      ratingMenuRenderState.value[widgetParams.attribute] = renderState;
    }
    if (isFirstRender) {
      widgetIdScope.provideWidgetState("ratingMenu", stateRef);
    }
    return () => {
    };
  };
  const customConfigure = connectRatingMenu(renderRatingMenu);
  return {
    ...customConfigure(widgetParams),
    $$widgetParams: widgetParams,
    $$widgetId: widgetId,
    $$setIndexScope: widgetIdScope.setIndexScope
  };
};
