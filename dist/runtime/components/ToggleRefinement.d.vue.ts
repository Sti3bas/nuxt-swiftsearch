type ToggleRefinementProps = {
    id?: string;
    attribute: string;
    on?: string | number | boolean | unknown[];
    off?: string | number | boolean | unknown[];
    label?: string;
};
declare const __VLS_template: () => {
    __VLS_Slots: {
        default?: (props: {
            value: {
                name: string;
                isRefined: boolean;
                count: number | null;
                onFacetValue: import("instantsearch.js/es/connectors/toggle-refinement/connectToggleRefinement").ToggleRefinementValue;
                offFacetValue: import("instantsearch.js/es/connectors/toggle-refinement/connectToggleRefinement").ToggleRefinementValue;
            };
            canRefine: boolean;
            refine: (value?: {
                isRefined: boolean;
            }) => void;
            createURL: import("instantsearch.js").CreateURL<void>;
            sendEvent: import("instantsearch.js/es/connectors/toggle-refinement/connectToggleRefinement").SendEventForToggle;
        }) => any;
    };
};
type __VLS_Slots = ReturnType<typeof __VLS_template>['__VLS_Slots'];
declare const __VLS_base: import("vue").DefineComponent<ToggleRefinementProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<ToggleRefinementProps> & Readonly<{}>, {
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
