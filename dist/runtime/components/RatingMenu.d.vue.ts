type RatingMenuProps = {
    id?: string;
    attribute: string;
    max?: number;
};
declare const __VLS_template: () => {
    __VLS_Slots: {
        default?: (props: {
            items: {
                name: string;
                label: string;
                value: string;
                count: number;
                stars: boolean[];
                isRefined: boolean;
            }[];
            canRefine: boolean;
            refine: (value: string) => void;
            createURL: import("instantsearch.js").CreateURL<string>;
            sendEvent: (...args: [import("instantsearch.js/es/middlewares").InsightsEvent] | [string, string, string?]) => void;
        }) => any;
    } & {
        andUp?: (props: {}) => any;
    };
};
type __VLS_Slots = ReturnType<typeof __VLS_template>['__VLS_Slots'];
declare const __VLS_base: import("vue").DefineComponent<RatingMenuProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<RatingMenuProps> & Readonly<{}>, {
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
