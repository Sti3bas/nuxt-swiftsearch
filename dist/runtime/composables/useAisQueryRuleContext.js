import { connectQueryRules } from "instantsearch.js/es/connectors/index.js";
import { createWidgetIdScope } from "./widgetIdScope.js";
export const useAisQueryRuleContext = (widgetParams, widgetId = "") => {
  const widgetIdScope = createWidgetIdScope(widgetId);
  const renderQueryRules = () => {
    return () => {
    };
  };
  const customQueryRules = connectQueryRules(renderQueryRules);
  return {
    ...customQueryRules(widgetParams),
    $$widgetParams: widgetParams,
    $$widgetId: widgetId,
    $$setIndexScope: widgetIdScope.setIndexScope
  };
};
