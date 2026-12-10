import { type Ref } from "vue";
export type ScopedWidget = {
    $$setIndexScope?: (scope: string) => void;
};
export declare const createWidgetIdScope: (widgetId: string) => {
    setIndexScope: (scope: string) => void;
    provideWidgetState: (widgetName: string, stateRef: Ref<unknown>) => void;
};
