import type { RenderState } from "instantsearch.js";
type __VLS_Props = {
    component?: keyof RenderState["string"];
    attribute: string;
};
type __VLS_Slots = {
    default(props: {
        hasRefinements: boolean;
    }): unknown;
    header(props: {
        hasRefinements: boolean;
    }): unknown;
    footer(props: {
        hasRefinements: boolean;
    }): unknown;
};
declare const __VLS_base: import("vue").DefineComponent<__VLS_Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{}>, {
    component: "menu" | "configure" | "geoSearch" | "hierarchicalMenu" | "hitsPerPage" | "numericMenu" | "range" | "ratingMenu" | "refinementList" | "relevantSort" | "sortBy" | "places" | "answers" | "autocomplete" | "breadcrumb" | "chat" | "clearRefinements" | "compare" | "currentRefinements" | "feeds" | "hits" | "infiniteHits" | "pagination" | "poweredBy" | "queryRules" | "searchBox" | "stats" | "toggleRefinement" | "voiceSearch" | "analytics";
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
