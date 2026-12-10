import { type Ref } from "vue";
export type WidgetStateRegistry = Record<string, Ref<unknown>>;
export declare const getWidgetStateRegistry: (instance: object) => WidgetStateRegistry;
export declare const widgetStateKey: (widgetName: string, indexScope: string, widgetId: string) => string;
