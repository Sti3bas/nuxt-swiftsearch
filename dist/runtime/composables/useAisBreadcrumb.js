import { connectBreadcrumb } from "instantsearch.js/es/connectors/index.js";
import { useState } from "nuxt/app";
import { ref } from "vue";
import { createWidgetIdScope } from "./widgetIdScope.js";
const getBreadcrumbAttribute = (widgetParams) => {
  return widgetParams.attributes[0] || "";
};
export const useAisBreadcrumbRenderState = (key = "") => useState(`ais_breadcrumb_render_state${key}`, () => ({}));
export const useAisBreadcrumb = (widgetParams, widgetId = "") => {
  const stateRef = ref();
  const breadcrumbRenderState = useAisBreadcrumbRenderState(widgetId);
  const widgetIdScope = createWidgetIdScope(widgetId);
  const renderBreadcrumb = (renderState, isFirstRender) => {
    stateRef.value = renderState;
    if (import.meta.client) {
      breadcrumbRenderState.value[getBreadcrumbAttribute(widgetParams)] = renderState;
    }
    if (isFirstRender) {
      widgetIdScope.provideWidgetState("breadcrumb", stateRef);
    }
    return () => {
    };
  };
  const customBreadcrumb = connectBreadcrumb(renderBreadcrumb);
  return {
    ...customBreadcrumb(widgetParams),
    $$widgetParams: widgetParams,
    $$widgetId: widgetId,
    $$setIndexScope: widgetIdScope.setIndexScope
  };
};
