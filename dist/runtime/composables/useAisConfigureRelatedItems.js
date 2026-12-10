import { EXPERIMENTAL_connectConfigureRelatedItems } from "instantsearch.js/es/connectors/index.js";
import { createWidgetIdScope } from "./widgetIdScope.js";
export const useAisConfigureRelatedItems = (widgetParams, widgetId = "") => {
  const widgetIdScope = createWidgetIdScope(widgetId);
  const renderConfigureRelatedItems = () => {
    return () => {
    };
  };
  const customConfigureRelatedItems = EXPERIMENTAL_connectConfigureRelatedItems(
    renderConfigureRelatedItems
  );
  return {
    ...customConfigureRelatedItems(widgetParams),
    $$widgetParams: widgetParams,
    $$widgetId: widgetId,
    $$setIndexScope: widgetIdScope.setIndexScope
  };
};
