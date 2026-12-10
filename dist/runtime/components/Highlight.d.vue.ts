import type { Hit } from "instantsearch.js";
import type { RefinementListItem } from "instantsearch.js/es/connectors/refinement-list/connectRefinementList";
type __VLS_Props = {
    hit: Hit | RefinementListItem;
    attribute: string;
    highlightedTagName?: string;
};
declare const __VLS_export: import("vue").DefineComponent<__VLS_Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{}>, {
    highlightedTagName: string;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
