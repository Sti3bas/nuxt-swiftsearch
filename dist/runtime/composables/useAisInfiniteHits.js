import { connectInfiniteHitsWithInsights } from "instantsearch.js/es/connectors/index.js";
import { ref } from "vue";
import { createWidgetIdScope } from "./widgetIdScope.js";
export const useAisInfiniteHits = (widgetParams, widgetId = "") => {
  const stateRef = ref();
  const widgetIdScope = createWidgetIdScope(widgetId);
  const renderInfiniteHits = (renderState, isFirstRender) => {
    stateRef.value = renderState;
    if (isFirstRender) {
      widgetIdScope.provideWidgetState("infiniteHits", stateRef);
    }
    return () => {
    };
  };
  const customInfiniteHits = connectInfiniteHitsWithInsights(renderInfiniteHits);
  const significantParams = {
    ...widgetParams,
    cache: false,
    transformItems: null
  };
  return {
    ...customInfiniteHits(widgetParams),
    $$widgetParams: significantParams,
    $$widgetId: widgetId,
    $$setIndexScope: widgetIdScope.setIndexScope
  };
};
