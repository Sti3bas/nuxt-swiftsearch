import type { CurrentRefinementsConnectorParamsItem, CurrentRefinementsConnectorParamsRefinement } from "instantsearch.js/es/connectors/current-refinements/connectCurrentRefinements";
import type { TransformItemsTo } from "../types/transformItems.js";
declare const __VLS_export: <TItem extends CurrentRefinementsConnectorParamsItem = CurrentRefinementsConnectorParamsItem>(__VLS_props: NonNullable<Awaited<typeof __VLS_setup>>["props"], __VLS_ctx?: __VLS_PrettifyLocal<Pick<NonNullable<Awaited<typeof __VLS_setup>>, "attrs" | "emit" | "slots">>, __VLS_exposed?: NonNullable<Awaited<typeof __VLS_setup>>["expose"], __VLS_setup?: Promise<{
    props: import("vue").PublicProps & __VLS_PrettifyLocal<{
        includedAttributes?: string[];
        excludedAttributes?: string[];
        transformItems?: TransformItemsTo<CurrentRefinementsConnectorParamsItem, TItem>;
        id?: string;
    }> & (typeof globalThis extends {
        __VLS_PROPS_FALLBACK: infer P;
    } ? P : {});
    expose: (exposed: {}) => void;
    attrs: any;
    slots: {
        default?: (props: {
            refine: (refinement: CurrentRefinementsConnectorParamsRefinement) => void;
            items: TItem[];
            createURL: import("instantsearch.js").CreateURL<CurrentRefinementsConnectorParamsRefinement>;
        }) => any;
    } & {
        item?: (props: {
            refine: (refinement: CurrentRefinementsConnectorParamsRefinement) => void;
            item: TItem;
            createURL: import("instantsearch.js").CreateURL<CurrentRefinementsConnectorParamsRefinement>;
        }) => any;
    } & {
        refinement?: (props: {
            refine: (refinement: CurrentRefinementsConnectorParamsRefinement) => void;
            refinement: CurrentRefinementsConnectorParamsRefinement;
            createURL: import("instantsearch.js").CreateURL<CurrentRefinementsConnectorParamsRefinement>;
        }) => any;
    };
    emit: {};
}>) => import("vue").VNode & {
    __ctx?: NonNullable<Awaited<typeof __VLS_setup>>;
};
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_PrettifyLocal<T> = (T extends any ? {
    [K in keyof T]: T[K];
} : {
    [K in keyof T as K]: T[K];
}) & {};
