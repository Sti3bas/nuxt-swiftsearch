type RangeInputProps = {
    id?: string;
    attribute: string;
    min?: number;
    max?: number;
    precision?: number;
};
declare const __VLS_template: () => {
    __VLS_Slots: {
        default?: (props: {
            currentRefinement: {
                min: import("instantsearch.js/es/connectors/range/connectRange").RangeMin;
                max: import("instantsearch.js/es/connectors/range/connectRange").RangeMax;
            };
            refine: (data: {
                min: number | undefined;
                max: number | undefined;
            }) => void;
            canRefine: boolean;
            range: import("instantsearch.js/es/connectors/range/connectRange").Range;
            sendEvent: import("instantsearch.js/es/lib/utils").SendEventForFacet;
        }) => any;
    } & {
        minLabel?: (props: {}) => any;
    } & {
        separator?: (props: {}) => any;
    } & {
        maxLabel?: (props: {}) => any;
    } & {
        submitLabel?: (props: {}) => any;
    };
};
type __VLS_Slots = ReturnType<typeof __VLS_template>['__VLS_Slots'];
declare const __VLS_base: import("vue").DefineComponent<RangeInputProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<RangeInputProps> & Readonly<{}>, {
    id: string;
    precision: number;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
