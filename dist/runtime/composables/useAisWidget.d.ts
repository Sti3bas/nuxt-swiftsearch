import type { DynamicWidgetsConnectorParams, DynamicWidgetsRenderState } from "instantsearch.js/es/connectors/dynamic-widgets/connectDynamicWidgets";
import type { IndexRenderState, WidgetRenderState } from "instantsearch.js/es/types";
import { type Ref } from "vue";
export type AisIndexRenderState = IndexRenderState & {
    dynamicWidgets?: WidgetRenderState<DynamicWidgetsRenderState, DynamicWidgetsConnectorParams>;
};
export declare const useAisWidget: <const TWidget extends keyof AisIndexRenderState>(widgetName: TWidget, widgetId?: string) => {
    instance: Ref<import("instantsearch.js").InstantSearch<import("instantsearch.js").UiState, import("instantsearch.js").UiState>, import("instantsearch.js").InstantSearch<import("instantsearch.js").UiState, import("instantsearch.js").UiState>>;
    state: Ref<NonNullable<AisIndexRenderState[TWidget]>>;
    widgetParams: import("vue").ComputedRef<(NonNullable<AisIndexRenderState[TWidget]> extends {
        widgetParams: infer P;
    } ? P : unknown) | undefined>;
};
