import { connectAutocomplete } from "instantsearch.js/es/connectors/index.js";
import { ref } from "vue";
import { createWidgetIdScope } from "./widgetIdScope.js";
export const useAisAutocomplete = (widgetParams, widgetId = "") => {
  const stateRef = ref();
  const widgetIdScope = createWidgetIdScope(widgetId);
  const renderAutocomplete = (renderState, isFirstRender) => {
    stateRef.value = renderState;
    if (isFirstRender) {
      widgetIdScope.provideWidgetState("autocomplete", stateRef);
    }
    return () => null;
  };
  const customAutocomplete = connectAutocomplete(renderAutocomplete);
  return {
    ...customAutocomplete(widgetParams),
    $$widgetParams: widgetParams,
    $$widgetId: widgetId,
    $$setIndexScope: widgetIdScope.setIndexScope
  };
};
