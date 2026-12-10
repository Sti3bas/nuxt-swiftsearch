import * as _nuxt_schema from '@nuxt/schema';

interface ModuleOptions {
    /**
     * Opt-in: discover Ais widgets rendered inside child components. Child SFCs
     * are compiled into exported widget factories that the file containing
     * `<AisInstantSearch>` imports and registers automatically.
     */
    childWidgetDiscovery?: boolean;
}
declare const _default: _nuxt_schema.NuxtModule<ModuleOptions, ModuleOptions, false>;

export { _default as default };
export type { ModuleOptions };
