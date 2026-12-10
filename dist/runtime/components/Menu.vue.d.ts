import type { MenuConnectorParams, MenuItem } from "instantsearch.js/es/connectors/menu/connectMenu";
import type { TransformItemsTo } from "../types/transformItems.js";
declare const __VLS_export: <TItem extends MenuItem = MenuItem>(__VLS_props: NonNullable<Awaited<typeof __VLS_setup>>["props"], __VLS_ctx?: __VLS_PrettifyLocal<Pick<NonNullable<Awaited<typeof __VLS_setup>>, "attrs" | "emit" | "slots">>, __VLS_exposed?: NonNullable<Awaited<typeof __VLS_setup>>["expose"], __VLS_setup?: Promise<{
    props: import("vue").PublicProps & __VLS_PrettifyLocal<{
        id?: string;
        attribute: string;
        limit?: number;
        showMoreLimit?: number;
        showMore?: boolean;
        sortBy?: MenuConnectorParams["sortBy"];
        transformItems?: TransformItemsTo<MenuItem, TItem>;
    }> & (typeof globalThis extends {
        __VLS_PROPS_FALLBACK: infer P;
    } ? P : {});
    expose: (exposed: {}) => void;
    attrs: any;
    slots: {
        default?: (props: {
            items: TItem[];
            canRefine: boolean;
            canToggleShowMore: boolean;
            isShowingMore: boolean;
            refine: (value: string) => void;
            createURL: import("instantsearch.js").CreateURL<string>;
            toggleShowMore: () => void;
            sendEvent: import("instantsearch.js/es/lib/utils").SendEventForFacet;
        }) => any;
    } & {
        showMoreLabel?: (props: {
            isShowingMore: boolean;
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
