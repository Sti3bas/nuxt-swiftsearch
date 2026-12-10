import { connectDynamicWidgets } from "instantsearch.js/es/connectors/index.js";
import { ref } from "vue";
import { createWidgetIdScope } from "./widgetIdScope.js";
export const useAisDynamicWidgets = (widgetParams = {}, widgetId = "") => {
  const stateRef = ref();
  const widgetIdScope = createWidgetIdScope(widgetId);
  const renderDynamicWidgets = (renderState, isFirstRender) => {
    stateRef.value = renderState;
    if (isFirstRender) {
      widgetIdScope.provideWidgetState("dynamicWidgets", stateRef);
    }
    return () => {
    };
  };
  const customDynamicWidgets = connectDynamicWidgets(renderDynamicWidgets);
  const resolvedWidgetParams = {
    widgets: [],
    ...widgetParams
  };
  return {
    ...customDynamicWidgets(resolvedWidgetParams),
    $$widgetParams: resolvedWidgetParams,
    $$widgetId: widgetId,
    $$setIndexScope: widgetIdScope.setIndexScope
  };
};
