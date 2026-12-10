type PaginationProps = {
    id?: string;
    padding?: number;
    totalPages?: number;
    showFirst?: boolean;
    showLast?: boolean;
    showNext?: boolean;
    showPrevious?: boolean;
};
declare const __VLS_template: () => {
    __VLS_Slots: {
        default?: (props: {
            refine: (page: number) => void;
            createURL: import("instantsearch.js").CreateURL<number>;
            currentRefinement: number;
            nbHits: number;
            nbPages: number;
            pages: number[];
            isFirstPage: boolean;
            isLastPage: boolean;
        }) => any;
    } & {
        first?: (props: {
            createURL: () => string;
            isFirstPage: boolean;
            refine: () => void;
        }) => any;
    } & {
        previous?: (props: {
            createURL: () => string;
            isFirstPage: boolean;
            refine: () => void;
        }) => any;
    } & {
        item?: (props: {
            page: number;
            createURL: () => string;
            isFirstPage: boolean;
            isLastPage: boolean;
            refine: () => void;
        }) => any;
    } & {
        next?: (props: {
            createURL: () => string;
            isLastPage: boolean;
            refine: () => void;
        }) => any;
    } & {
        last?: (props: {
            createURL: () => string;
            isLastPage: boolean;
            refine: () => void;
        }) => any;
    };
};
type __VLS_Slots = ReturnType<typeof __VLS_template>['__VLS_Slots'];
declare const __VLS_base: import("vue").DefineComponent<PaginationProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {} & {
    "page-change": (page: number) => any;
}, string, import("vue").PublicProps, Readonly<PaginationProps> & Readonly<{
    "onPage-change"?: ((page: number) => any) | undefined;
}>, {
    id: string;
    showPrevious: boolean;
    showFirst: boolean;
    showLast: boolean;
    showNext: boolean;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
