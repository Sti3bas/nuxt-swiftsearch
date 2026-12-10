import { connectHitsPerPage } from "instantsearch.js/es/connectors/index.js";
import { ref } from "vue";
import { createWidgetIdScope } from "./widgetIdScope.js";
export const useAisHitsPerPage = (widgetParams, widgetId = "") => {
  const stateRef = ref();
  const widgetIdScope = createWidgetIdScope(widgetId);
  const renderHitsPerPage = (renderState, isFirstRender) => {
    stateRef.value = renderState;
    if (isFirstRender) {
      widgetIdScope.provideWidgetState("hitsPerPage", stateRef);
    }
    return () => {
    };
  };
  const customHitsPerPage = connectHitsPerPage(renderHitsPerPage);
  return {
    ...customHitsPerPage(widgetParams),
    $$widgetParams: widgetParams,
    $$widgetId: widgetId,
    $$setIndexScope: widgetIdScope.setIndexScope
  };
};
