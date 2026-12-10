import type { IndexWidget, InstantSearch, InstantSearchStatus, Widget } from "instantsearch.js/es/types";
import { type Ref } from "vue";
export declare const useInstantSearch: (instance?: Ref<InstantSearch> | null) => {
    getInstance: () => Ref<InstantSearch>;
    parentIndex: import("vue").ComputedRef<IndexWidget>;
    setup: (widgets: Array<Widget | IndexWidget>, instanceKey?: string) => Promise<void>;
    status: Ref<InstantSearchStatus, InstantSearchStatus>;
    error: Ref<Error | undefined, Error | undefined>;
    retry: () => void;
};
