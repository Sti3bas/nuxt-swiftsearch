import type { PlainSearchParameters } from "algoliasearch-helper";
type VoiceSearchProps = {
    searchAsYouSpeak?: boolean;
    language?: string;
    additionalQueryParameters?: (params: {
        query: string;
    }) => PlainSearchParameters | void;
    buttonTitle?: string;
    disabledButtonTitle?: string;
    id?: string;
};
declare const __VLS_template: () => {
    __VLS_Slots: {
        default?: (props: {
            isBrowserSupported: boolean;
            isListening: boolean;
            toggleListening: () => void;
            voiceListeningState: import("instantsearch.js/es/lib/voiceSearchHelper/types").VoiceListeningState;
        }) => any;
    } & {
        buttonText?: (props: {
            status: import("instantsearch.js/es/lib/voiceSearchHelper/types").Status;
            errorCode: string | undefined;
            isListening: boolean;
            transcript: string;
            isSpeechFinal: boolean;
            isBrowserSupported: boolean;
        }) => any;
    } & {
        status?: (props: {
            status: import("instantsearch.js/es/lib/voiceSearchHelper/types").Status;
            errorCode: string | undefined;
            isListening: boolean;
            transcript: string;
            isSpeechFinal: boolean;
            isBrowserSupported: boolean;
        }) => any;
    };
};
type __VLS_Slots = ReturnType<typeof __VLS_template>['__VLS_Slots'];
declare const __VLS_base: import("vue").DefineComponent<VoiceSearchProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<VoiceSearchProps> & Readonly<{}>, {
    id: string;
    searchAsYouSpeak: boolean;
    language: string;
    additionalQueryParameters: (params: {
        query: string;
    }) => PlainSearchParameters | void;
    buttonTitle: string;
    disabledButtonTitle: string;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
