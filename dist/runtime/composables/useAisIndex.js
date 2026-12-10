import { index } from "instantsearch.js/es/widgets/index.js";
export const useAisIndex = (widgetParams) => {
  const widget = index(widgetParams);
  const indexScope = widgetParams.indexId ?? widgetParams.indexName ?? "";
  const addWidgets = widget.addWidgets.bind(widget);
  const updateWidget = widget.updateWidget.bind(widget);
  const scopeWidget = (childWidget) => {
    if (Array.isArray(childWidget)) {
      childWidget.forEach(scopeWidget);
      return;
    }
    childWidget.$$setIndexScope?.(indexScope);
  };
  widget.addWidgets = (widgets) => {
    widgets.forEach((childWidget) => {
      scopeWidget(childWidget);
    });
    return addWidgets(widgets);
  };
  widget.updateWidget = (previousWidget, nextWidget) => {
    scopeWidget(nextWidget);
    return updateWidget(previousWidget, nextWidget);
  };
  return widget;
};
