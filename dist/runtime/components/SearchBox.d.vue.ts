type SearchBoxProps = {
    id?: string;
    placeholder?: string;
    autofocus?: boolean;
    showLoadingIndicator?: boolean;
    shouldShowLoadingIndicator?: boolean;
    ignoreCompositionEvents?: boolean;
    submitTitle?: string;
    resetTitle?: string;
    queryHook?: (...args: any[]) => any;
    value?: string;
    modelValue?: string;
};
type __VLS_Props = SearchBoxProps;
type __VLS_ModelProps = {
    modelValue?: string;
};
type __VLS_PublicProps = __VLS_Props & __VLS_ModelProps;
declare const __VLS_template: () => {
    __VLS_Slots: {
        default?: (props: {
            currentRefinement: string;
            isSearchStalled: boolean;
            refine: (value: string) => void;
        }) => any;
    } & {
        'loading-indicator'?: (props: {}) => any;
    } & {
        'submit-icon'?: (props: {}) => any;
    } & {
        'reset-icon'?: (props: {}) => any;
    };
};
type __VLS_Slots = ReturnType<typeof __VLS_template>['__VLS_Slots'];
declare const __VLS_base: import("vue").DefineComponent<__VLS_PublicProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    "update:modelValue": (value: string | undefined) => any;
}, string, import("vue").PublicProps, Readonly<__VLS_PublicProps> & Readonly<{
    "onUpdate:modelValue"?: ((value: string | undefined) => any) | undefined;
}>, {
    id: string;
    placeholder: string;
    autofocus: boolean;
    showLoadingIndicator: boolean;
    shouldShowLoadingIndicator: boolean;
    ignoreCompositionEvents: boolean;
    submitTitle: string;
    resetTitle: string;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
