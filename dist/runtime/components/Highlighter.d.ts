declare namespace _default {
    let name: string;
    namespace props {
        namespace hit {
            let type: ObjectConstructor;
            let required: boolean;
        }
        namespace attribute {
            let type_1: StringConstructor;
            export { type_1 as type };
            let required_1: boolean;
            export { required_1 as required };
        }
        namespace highlightedTagName {
            let type_2: StringConstructor;
            export { type_2 as type };
            let _default: string;
            export { _default as default };
        }
        namespace suit {
            let type_3: FunctionConstructor;
            export { type_3 as type };
            let required_2: boolean;
            export { required_2 as required };
        }
        namespace highlightProperty {
            let type_4: StringConstructor;
            export { type_4 as type };
            let required_3: boolean;
            export { required_3 as required };
        }
        namespace preTag {
            let type_5: StringConstructor;
            export { type_5 as type };
            let required_4: boolean;
            export { required_4 as required };
        }
        namespace postTag {
            let type_6: StringConstructor;
            export { type_6 as type };
            let required_5: boolean;
            export { required_5 as required };
        }
    }
    function render(): import("vue").VNode<import("vue").RendererNode, import("vue").RendererElement, {
        [key: string]: any;
    }>;
}
export default _default;
