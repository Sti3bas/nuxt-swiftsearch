import { connectSortBy } from "instantsearch.js/es/connectors/index.js";
import { ref } from "vue";
import { createWidgetIdScope } from "./widgetIdScope.js";
export const useAisSortBy = (widgetParams, widgetId = "") => {
  const stateRef = ref();
  const widgetIdScope = createWidgetIdScope(widgetId);
  const renderSortBy = (renderState, isFirstRender) => {
    stateRef.value = renderState;
    if (isFirstRender) {
      widgetIdScope.provideWidgetState("sortBy", stateRef);
    }
    return () => {
    };
  };
  const customSortBy = connectSortBy(renderSortBy);
  return {
    ...customSortBy(widgetParams),
    $$widgetParams: widgetParams,
    $$widgetId: widgetId,
    $$setIndexScope: widgetIdScope.setIndexScope
  };
};
