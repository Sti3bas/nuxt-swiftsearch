import type { BreadcrumbConnectorParamsItem } from "instantsearch.js/es/connectors/breadcrumb/connectBreadcrumb";
import type { TransformItemsTo } from "../types/transformItems.js";
declare const __VLS_export: <TItem extends BreadcrumbConnectorParamsItem = BreadcrumbConnectorParamsItem>(__VLS_props: NonNullable<Awaited<typeof __VLS_setup>>["props"], __VLS_ctx?: __VLS_PrettifyLocal<Pick<NonNullable<Awaited<typeof __VLS_setup>>, "attrs" | "emit" | "slots">>, __VLS_exposed?: NonNullable<Awaited<typeof __VLS_setup>>["expose"], __VLS_setup?: Promise<{
    props: import("vue").PublicProps & __VLS_PrettifyLocal<{
        attributes: string[];
        separator?: string;
        rootPath?: string;
        transformItems?: TransformItemsTo<BreadcrumbConnectorParamsItem, TItem>;
        id?: string;
    }> & (typeof globalThis extends {
        __VLS_PROPS_FALLBACK: infer P;
    } ? P : {});
    expose: (exposed: {}) => void;
    attrs: any;
    slots: {
        default?: (props: {
            items: TItem[];
            canRefine: boolean;
            refine: (value: BreadcrumbConnectorParamsItem["value"]) => void;
            createURL: import("instantsearch.js").CreateURL<string | null>;
        }) => any;
    } & {
        rootLabel?: (props: {}) => any;
    } & {
        separator?: (props: {}) => any;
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
