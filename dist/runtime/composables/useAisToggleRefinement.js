import { connectToggleRefinement } from "instantsearch.js/es/connectors/index.js";
import { ref } from "vue";
import { createWidgetIdScope } from "./widgetIdScope.js";
export const useAisToggleRefinement = (widgetParams, widgetId = "") => {
  const stateRef = ref();
  const widgetIdScope = createWidgetIdScope(widgetId);
  const renderToggleRefinement = (renderState, isFirstRender) => {
    stateRef.value = renderState;
    if (isFirstRender) {
      widgetIdScope.provideWidgetState("toggleRefinement", stateRef);
    }
    return () => {
    };
  };
  const customToggleRefinement = connectToggleRefinement(renderToggleRefinement);
  return {
    ...customToggleRefinement(widgetParams),
    $$widgetParams: widgetParams,
    $$widgetId: widgetId,
    $$setIndexScope: widgetIdScope.setIndexScope
  };
};
