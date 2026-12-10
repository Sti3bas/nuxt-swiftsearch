import type { RefinementListConnectorParams, RefinementListItem } from "instantsearch.js/es/connectors/refinement-list/connectRefinementList";
import type { TransformItemsTo } from "../types/transformItems.js";
declare const __VLS_export: <TItem extends RefinementListItem = RefinementListItem>(__VLS_props: NonNullable<Awaited<typeof __VLS_setup>>["props"], __VLS_ctx?: __VLS_PrettifyLocal<Pick<NonNullable<Awaited<typeof __VLS_setup>>, "attrs" | "emit" | "slots">>, __VLS_exposed?: NonNullable<Awaited<typeof __VLS_setup>>["expose"], __VLS_setup?: Promise<{
    props: import("vue").PublicProps & __VLS_PrettifyLocal<{
        attribute: string;
        id?: string;
        searchable?: boolean;
        searchablePlaceholder?: string;
        operator?: "and" | "or";
        limit?: number;
        showMoreLimit?: number;
        showMore?: boolean;
        sortBy?: RefinementListConnectorParams["sortBy"];
        transformItems?: TransformItemsTo<RefinementListItem, TItem>;
    }> & (typeof globalThis extends {
        __VLS_PROPS_FALLBACK: infer P;
    } ? P : {});
    expose: (exposed: {}) => void;
    attrs: any;
    slots: {
        default?: (props: {
            items: (TItem & {
                _highlightResult: {
                    item: {
                        value: string | undefined;
                    };
                };
            })[];
            refine: (value: string) => void;
            searchForItems: (query: string) => void;
            searchForItemsQuery: string;
            toggleShowMore: () => void;
            canToggleShowMore: boolean;
            isShowingMore: boolean;
            createURL: import("instantsearch.js").CreateURL<string>;
            isFromSearch: boolean;
            canRefine: boolean;
            sendEvent: import("instantsearch.js/es/lib/utils").SendEventForFacet;
        }) => any;
    } & {
        noResults?: (props: {
            query: string;
        }) => any;
    } & {
        item?: (props: {
            item: TItem & {
                _highlightResult: {
                    item: {
                        value: string | undefined;
                    };
                };
            };
            refine: (value: string) => void;
            createURL: import("instantsearch.js").CreateURL<string>;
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
