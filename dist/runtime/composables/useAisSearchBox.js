import { connectSearchBox } from "instantsearch.js/es/connectors/index.js";
import { ref } from "vue";
import { createWidgetIdScope } from "./widgetIdScope.js";
export const useAisSearchBox = (widgetParams, widgetId = "") => {
  const stateRef = ref();
  const widgetIdScope = createWidgetIdScope(widgetId);
  const renderSearchBox = (renderState, isFirstRender) => {
    stateRef.value = renderState;
    if (isFirstRender) {
      widgetIdScope.provideWidgetState("searchBox", stateRef);
    }
    return () => null;
  };
  const customSearchBox = connectSearchBox(renderSearchBox);
  return {
    ...customSearchBox(widgetParams),
    $$widgetParams: widgetParams,
    $$widgetId: widgetId,
    $$setIndexScope: widgetIdScope.setIndexScope
  };
};
