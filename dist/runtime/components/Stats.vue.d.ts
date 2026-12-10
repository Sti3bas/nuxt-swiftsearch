type __VLS_Props = {
    id?: string;
};
declare const __VLS_template: () => {
    __VLS_Slots: {
        default?: (props: {
            results: import("algoliasearch-helper").SearchResults<any> | null | undefined;
            hitsPerPage?: number;
            nbHits: number;
            nbSortedHits?: number;
            areHitsSorted: boolean;
            nbPages: number;
            page: number;
            processingTimeMS: number;
            query: string;
            widgetParams: import("instantsearch.js/es/connectors/stats/connectStats").StatsConnectorParams;
        }) => any;
    };
};
type __VLS_Slots = ReturnType<typeof __VLS_template>['__VLS_Slots'];
declare const __VLS_base: import("vue").DefineComponent<__VLS_Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{}>, {
    id: string;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
