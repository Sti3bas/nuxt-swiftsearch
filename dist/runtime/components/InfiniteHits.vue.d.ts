import type { BaseHit, Hit } from "instantsearch.js/es/types";
import type { InfiniteHitsConnectorParams } from "instantsearch.js/es/connectors/infinite-hits/connectInfiniteHits";
import type { TransformItemsTo } from "../types/transformItems.js";
declare const __VLS_export: <THit extends NonNullable<object> = BaseHit>(__VLS_props: NonNullable<Awaited<typeof __VLS_setup>>["props"], __VLS_ctx?: __VLS_PrettifyLocal<Pick<NonNullable<Awaited<typeof __VLS_setup>>, "attrs" | "emit" | "slots">>, __VLS_exposed?: NonNullable<Awaited<typeof __VLS_setup>>["expose"], __VLS_setup?: Promise<{
    props: import("vue").PublicProps & __VLS_PrettifyLocal<{
        id?: string;
        showBanner?: boolean;
        showPrevious?: boolean;
        escapeHTML?: boolean;
        transformItems?: TransformItemsTo<Hit<BaseHit>, Hit<THit>>;
        cache?: InfiniteHitsConnectorParams<THit>["cache"];
    }> & (typeof globalThis extends {
        __VLS_PROPS_FALLBACK: infer P;
    } ? P : {});
    expose: (exposed: {}) => void;
    attrs: any;
    slots: {
        loadPrevious?: (props: {
            refinePrevious: () => void;
            page: number;
            isFirstPage: boolean;
        }) => any;
    } & {
        default?: (props: {
            items: Hit<THit>[];
            results: import("algoliasearch-helper").SearchResults<Hit<BaseHit>>;
            isLastPage: boolean;
            refinePrevious: () => void;
            refineNext: () => void;
            refine: () => void;
            sendEvent: import("instantsearch.js/es/lib/utils").SendEventForHits;
        }) => any;
    } & {
        item?: (props: {
            item: Hit<THit>;
            index: number;
            sendEvent: import("instantsearch.js/es/lib/utils").SendEventForHits;
        }) => any;
    } & {
        loadMore?: (props: {
            refineNext: () => void;
            refine: () => void;
            page: number;
            isLastPage: boolean;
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
