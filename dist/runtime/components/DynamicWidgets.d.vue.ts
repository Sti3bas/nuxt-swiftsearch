import type { DynamicWidgetsConnectorParams } from "instantsearch.js/es/connectors/dynamic-widgets/connectDynamicWidgets";
type DynamicWidgetsProps = {
    transformItems?: DynamicWidgetsConnectorParams["transformItems"];
    facets?: ["*"] | string[];
    maxValuesPerFacet?: number;
    id?: string;
};
declare const __VLS_export: import("vue").DefineComponent<DynamicWidgetsProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<DynamicWidgetsProps> & Readonly<{}>, {
    id: string;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
