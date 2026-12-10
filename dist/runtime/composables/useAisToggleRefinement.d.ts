import type { ToggleRefinementConnectorParams, ToggleRefinementRenderState } from "instantsearch.js/es/connectors/toggle-refinement/connectToggleRefinement";
import type { WidgetRenderState } from "instantsearch.js/es/types";
export type ToggleRefinementWidgetState = WidgetRenderState<ToggleRefinementRenderState, ToggleRefinementConnectorParams>;
export declare const useAisToggleRefinement: (widgetParams: ToggleRefinementConnectorParams, widgetId?: string) => {
    $$widgetParams: ToggleRefinementConnectorParams;
    $$widgetId: string;
    $$setIndexScope: (scope: string) => void;
    parent?: import("instantsearch.js").IndexWidget | undefined;
    $$type: "ais.toggleRefinement";
    init?: ((options: import("instantsearch.js").InitOptions) => void) | undefined;
    shouldRender?: ((options: import("instantsearch.js").ShouldRenderOptions) => boolean) | undefined;
    render?: ((options: import("instantsearch.js").RenderOptions) => void) | undefined;
    dispose?: ((options: import("instantsearch.js").DisposeOptions) => import("algoliasearch-helper").SearchParameters | import("algoliasearch-helper").RecommendParameters | void) | undefined;
    $$widgetType?: string | undefined;
    getWidgetUiState: (uiState: {
        toggle?: {
            [attribute: string]: boolean;
        } | undefined;
        query?: string | undefined;
        configure?: import("algoliasearch-helper").PlainSearchParameters | undefined;
        geoSearch?: {
            boundingBox: string;
        } | undefined;
        hierarchicalMenu?: {
            [rootAttribute: string]: string[];
        } | undefined;
        hitsPerPage?: number | undefined;
        page?: number | undefined;
        menu?: {
            [attribute: string]: string;
        } | undefined;
        numericMenu?: {
            [attribute: string]: string;
        } | undefined;
        range?: {
            [attribute: string]: string;
        } | undefined;
        ratingMenu?: {
            [attribute: string]: number | undefined;
        } | undefined;
        refinementList?: {
            [attribute: string]: string[];
        } | undefined;
        relevantSort?: number | undefined;
        sortBy?: string | undefined;
        places?: {
            query: string;
            position: string;
        } | undefined;
    }, widgetUiStateOptions: {
        searchParameters: import("algoliasearch-helper").SearchParameters;
        helper: import("algoliasearch-helper").AlgoliaSearchHelper;
    }) => Partial<Partial<{
        query: string;
    } & {
        configure: import("algoliasearch-helper").PlainSearchParameters;
    } & {
        geoSearch: {
            boundingBox: string;
        };
    } & {
        hierarchicalMenu: {
            [rootAttribute: string]: string[];
        };
    } & {
        hitsPerPage: number;
    } & {
        page: number;
    } & {
        menu: {
            [attribute: string]: string;
        };
    } & {
        numericMenu: {
            [attribute: string]: string;
        };
    } & {
        page: number;
    } & {
        range: {
            [attribute: string]: string;
        };
    } & {
        ratingMenu: {
            [attribute: string]: number | undefined;
        };
    } & {
        refinementList: {
            [attribute: string]: string[];
        };
    } & {
        relevantSort: number;
    } & {
        query: string;
    } & {
        sortBy: string;
    } & {
        toggle: {
            [attribute: string]: boolean;
        };
    } & {
        query: string;
    } & {
        places: {
            query: string;
            position: string;
        };
    }> & {
        toggle: {
            [attribute: string]: boolean;
        };
    }>;
    getWidgetState?: ((uiState: {
        toggle?: {
            [attribute: string]: boolean;
        } | undefined;
        query?: string | undefined;
        configure?: import("algoliasearch-helper").PlainSearchParameters | undefined;
        geoSearch?: {
            boundingBox: string;
        } | undefined;
        hierarchicalMenu?: {
            [rootAttribute: string]: string[];
        } | undefined;
        hitsPerPage?: number | undefined;
        page?: number | undefined;
        menu?: {
            [attribute: string]: string;
        } | undefined;
        numericMenu?: {
            [attribute: string]: string;
        } | undefined;
        range?: {
            [attribute: string]: string;
        } | undefined;
        ratingMenu?: {
            [attribute: string]: number | undefined;
        } | undefined;
        refinementList?: {
            [attribute: string]: string[];
        } | undefined;
        relevantSort?: number | undefined;
        sortBy?: string | undefined;
        places?: {
            query: string;
            position: string;
        } | undefined;
    }, widgetUiStateOptions: {
        searchParameters: import("algoliasearch-helper").SearchParameters;
        helper: import("algoliasearch-helper").AlgoliaSearchHelper;
    }) => Partial<Partial<{
        query: string;
    } & {
        configure: import("algoliasearch-helper").PlainSearchParameters;
    } & {
        geoSearch: {
            boundingBox: string;
        };
    } & {
        hierarchicalMenu: {
            [rootAttribute: string]: string[];
        };
    } & {
        hitsPerPage: number;
    } & {
        page: number;
    } & {
        menu: {
            [attribute: string]: string;
        };
    } & {
        numericMenu: {
            [attribute: string]: string;
        };
    } & {
        page: number;
    } & {
        range: {
            [attribute: string]: string;
        };
    } & {
        ratingMenu: {
            [attribute: string]: number | undefined;
        };
    } & {
        refinementList: {
            [attribute: string]: string[];
        };
    } & {
        relevantSort: number;
    } & {
        query: string;
    } & {
        sortBy: string;
    } & {
        toggle: {
            [attribute: string]: boolean;
        };
    } & {
        query: string;
    } & {
        places: {
            query: string;
            position: string;
        };
    }> & {
        toggle: {
            [attribute: string]: boolean;
        };
    }>) | undefined;
    getWidgetSearchParameters: (state: import("algoliasearch-helper").SearchParameters, widgetSearchParametersOptions: {
        uiState: {
            toggle?: {
                [attribute: string]: boolean;
            } | undefined;
            query?: string | undefined;
            configure?: import("algoliasearch-helper").PlainSearchParameters | undefined;
            geoSearch?: {
                boundingBox: string;
            } | undefined;
            hierarchicalMenu?: {
                [rootAttribute: string]: string[];
            } | undefined;
            hitsPerPage?: number | undefined;
            page?: number | undefined;
            menu?: {
                [attribute: string]: string;
            } | undefined;
            numericMenu?: {
                [attribute: string]: string;
            } | undefined;
            range?: {
                [attribute: string]: string;
            } | undefined;
            ratingMenu?: {
                [attribute: string]: number | undefined;
            } | undefined;
            refinementList?: {
                [attribute: string]: string[];
            } | undefined;
            relevantSort?: number | undefined;
            sortBy?: string | undefined;
            places?: {
                query: string;
                position: string;
            } | undefined;
        };
    }) => import("algoliasearch-helper").SearchParameters;
    getWidgetRenderState: (renderOptions: import("instantsearch.js").InitOptions | import("instantsearch.js").RenderOptions) => {
        value: {
            name: string;
            isRefined: boolean;
            count: number | null;
            onFacetValue: import("instantsearch.js/es/connectors/toggle-refinement/connectToggleRefinement").ToggleRefinementValue;
            offFacetValue: import("instantsearch.js/es/connectors/toggle-refinement/connectToggleRefinement").ToggleRefinementValue;
        };
        createURL: import("instantsearch.js").CreateURL<void>;
        sendEvent: import("instantsearch.js/es/connectors/toggle-refinement/connectToggleRefinement").SendEventForToggle;
        canRefine: boolean;
        refine: (value?: {
            isRefined: boolean;
        }) => void;
        widgetParams: ToggleRefinementConnectorParams & object;
    };
    getRenderState: (renderState: {
        answers?: WidgetRenderState<import("instantsearch.js/es/connectors/answers/connectAnswers").AnswersRenderState, import("instantsearch.js/es/connectors/answers/connectAnswers").AnswersConnectorParams> | undefined;
        autocomplete?: WidgetRenderState<import("instantsearch.js/es/connectors/autocomplete/connectAutocomplete").AutocompleteRenderState, import("instantsearch.js/es/connectors/autocomplete/connectAutocomplete").AutocompleteConnectorParams> | undefined;
        breadcrumb?: {
            [rootAttribute: string]: WidgetRenderState<import("instantsearch.js/es/connectors/breadcrumb/connectBreadcrumb").BreadcrumbRenderState, import("instantsearch.js/es/connectors/breadcrumb/connectBreadcrumb").BreadcrumbConnectorParams>;
        } | undefined;
        chat?: WidgetRenderState<import("instantsearch.js/es/connectors/chat/connectChat").ChatRenderState<import("instantsearch.js/es/lib/ai-lite").UIMessage<unknown, import("instantsearch.js/es/lib/ai-lite").UIDataTypes, import("instantsearch.js/es/lib/ai-lite").UITools>>, import("instantsearch.js/es/connectors/chat/connectChat").ChatConnectorParams<import("instantsearch.js/es/lib/ai-lite").UIMessage<unknown, import("instantsearch.js/es/lib/ai-lite").UIDataTypes, import("instantsearch.js/es/lib/ai-lite").UITools>>> | undefined;
        clearRefinements?: WidgetRenderState<import("instantsearch.js/es/connectors/clear-refinements/connectClearRefinements").ClearRefinementsRenderState, import("instantsearch.js/es/connectors/clear-refinements/connectClearRefinements").ClearRefinementsConnectorParams> | undefined;
        compare?: WidgetRenderState<import("instantsearch.js/es/connectors/compare/connectCompare").CompareRenderState, import("instantsearch.js/es/connectors/compare/connectCompare").CompareConnectorParams> | undefined;
        configure?: WidgetRenderState<import("instantsearch.js/es/connectors/configure/connectConfigure").ConfigureRenderState, import("instantsearch.js/es/connectors/configure/connectConfigure").ConfigureConnectorParams> | undefined;
        currentRefinements?: WidgetRenderState<import("instantsearch.js/es/connectors/current-refinements/connectCurrentRefinements").CurrentRefinementsRenderState, import("instantsearch.js/es/connectors/current-refinements/connectCurrentRefinements").CurrentRefinementsConnectorParams> | undefined;
        feeds?: import("instantsearch.js/es/connectors/feeds/connectFeeds").FeedsRenderState | undefined;
        geoSearch?: WidgetRenderState<import("instantsearch.js/es/connectors/geo-search/connectGeoSearch").GeoSearchRenderState<import("instantsearch.js").GeoHit>, import("instantsearch.js/es/connectors/geo-search/connectGeoSearch").GeoSearchConnectorParams<import("instantsearch.js").GeoHit>> | undefined;
        hierarchicalMenu?: {
            [rootAttribute: string]: WidgetRenderState<import("instantsearch.js/es/connectors/hierarchical-menu/connectHierarchicalMenu").HierarchicalMenuRenderState, import("instantsearch.js/es/connectors/hierarchical-menu/connectHierarchicalMenu").HierarchicalMenuConnectorParams>;
        } | undefined;
        hits?: WidgetRenderState<import("instantsearch.js/es/connectors/hits/connectHits").HitsRenderState<import("instantsearch.js").BaseHit>, import("instantsearch.js/es/connectors/hits/connectHits").HitsConnectorParams<import("instantsearch.js").BaseHit>> | undefined;
        hitsPerPage?: WidgetRenderState<import("instantsearch.js/es/connectors/hits-per-page/connectHitsPerPage").HitsPerPageRenderState, import("instantsearch.js/es/connectors/hits-per-page/connectHitsPerPage").HitsPerPageConnectorParams> | undefined;
        infiniteHits?: WidgetRenderState<import("instantsearch.js/es/connectors/infinite-hits/connectInfiniteHits").InfiniteHitsRenderState<import("instantsearch.js").BaseHit>, import("instantsearch.js/es/connectors/infinite-hits/connectInfiniteHits").InfiniteHitsConnectorParams<import("instantsearch.js").BaseHit>> | undefined;
        menu?: {
            [attribute: string]: WidgetRenderState<import("instantsearch.js/es/connectors/menu/connectMenu").MenuRenderState, import("instantsearch.js/es/connectors/menu/connectMenu").MenuConnectorParams>;
        } | undefined;
        numericMenu?: {
            [attribute: string]: WidgetRenderState<import("instantsearch.js/es/connectors/numeric-menu/connectNumericMenu").NumericMenuRenderState, import("instantsearch.js/es/connectors/numeric-menu/connectNumericMenu").NumericMenuConnectorParams>;
        } | undefined;
        pagination?: WidgetRenderState<import("instantsearch.js/es/connectors/pagination/connectPagination").PaginationRenderState, import("instantsearch.js/es/connectors/pagination/connectPagination").PaginationConnectorParams> | undefined;
        poweredBy?: WidgetRenderState<import("instantsearch.js/es/connectors/powered-by/connectPoweredBy").PoweredByRenderState, import("instantsearch.js/es/connectors/powered-by/connectPoweredBy").PoweredByConnectorParams> | undefined;
        queryRules?: WidgetRenderState<import("instantsearch.js/es/connectors/query-rules/connectQueryRules").QueryRulesRenderState, import("instantsearch.js/es/connectors/query-rules/connectQueryRules").QueryRulesConnectorParams> | undefined;
        range?: {
            [attribute: string]: WidgetRenderState<import("instantsearch.js/es/connectors/range/connectRange").RangeRenderState, import("instantsearch.js/es/connectors/range/connectRange").RangeConnectorParams>;
        } | undefined;
        ratingMenu?: {
            [attribute: string]: WidgetRenderState<import("instantsearch.js/es/connectors/rating-menu/connectRatingMenu").RatingMenuRenderState, import("instantsearch.js/es/connectors/rating-menu/connectRatingMenu").RatingMenuConnectorParams>;
        } | undefined;
        refinementList?: {
            [attribute: string]: WidgetRenderState<import("instantsearch.js/es/connectors/refinement-list/connectRefinementList").RefinementListRenderState, import("instantsearch.js/es/connectors/refinement-list/connectRefinementList").RefinementListConnectorParams>;
        } | undefined;
        relevantSort?: WidgetRenderState<import("instantsearch.js/es/connectors/relevant-sort/connectRelevantSort").RelevantSortRenderState, import("instantsearch.js/es/connectors/relevant-sort/connectRelevantSort").RelevantSortConnectorParams> | undefined;
        searchBox?: WidgetRenderState<import("instantsearch.js/es/connectors/search-box/connectSearchBox").SearchBoxRenderState, import("instantsearch.js/es/connectors/search-box/connectSearchBox").SearchBoxConnectorParams> | undefined;
        sortBy?: WidgetRenderState<import("instantsearch.js/es/connectors/sort-by/connectSortBy").SortByRenderState, import("instantsearch.js/es/connectors/sort-by/connectSortBy").SortByConnectorParams> | undefined;
        stats?: WidgetRenderState<import("instantsearch.js/es/connectors/stats/connectStats").StatsRenderState, import("instantsearch.js/es/connectors/stats/connectStats").StatsConnectorParams> | undefined;
        toggleRefinement?: {
            [attribute: string]: WidgetRenderState<ToggleRefinementRenderState, ToggleRefinementConnectorParams>;
        } | undefined;
        voiceSearch?: WidgetRenderState<import("instantsearch.js/es/connectors/voice-search/connectVoiceSearch").VoiceSearchRenderState, import("instantsearch.js/es/connectors/voice-search/connectVoiceSearch").VoiceSearchConnectorParams> | undefined;
        analytics?: WidgetRenderState<Record<string, unknown>, import("instantsearch.js/es/widgets/analytics/analytics").AnalyticsWidgetParams> | undefined;
        places?: WidgetRenderState<Record<string, unknown>, any> | undefined;
    }, renderOptions: import("instantsearch.js").InitOptions | import("instantsearch.js").RenderOptions) => Partial<{
        answers: WidgetRenderState<import("instantsearch.js/es/connectors/answers/connectAnswers").AnswersRenderState, import("instantsearch.js/es/connectors/answers/connectAnswers").AnswersConnectorParams>;
    } & {
        autocomplete: WidgetRenderState<import("instantsearch.js/es/connectors/autocomplete/connectAutocomplete").AutocompleteRenderState, import("instantsearch.js/es/connectors/autocomplete/connectAutocomplete").AutocompleteConnectorParams>;
    } & {
        breadcrumb: {
            [rootAttribute: string]: WidgetRenderState<import("instantsearch.js/es/connectors/breadcrumb/connectBreadcrumb").BreadcrumbRenderState, import("instantsearch.js/es/connectors/breadcrumb/connectBreadcrumb").BreadcrumbConnectorParams>;
        };
    } & {
        chat: WidgetRenderState<import("instantsearch.js/es/connectors/chat/connectChat").ChatRenderState<import("instantsearch.js/es/lib/ai-lite").UIMessage<unknown, import("instantsearch.js/es/lib/ai-lite").UIDataTypes, import("instantsearch.js/es/lib/ai-lite").UITools>>, import("instantsearch.js/es/connectors/chat/connectChat").ChatConnectorParams<import("instantsearch.js/es/lib/ai-lite").UIMessage<unknown, import("instantsearch.js/es/lib/ai-lite").UIDataTypes, import("instantsearch.js/es/lib/ai-lite").UITools>>>;
    } & {
        clearRefinements: WidgetRenderState<import("instantsearch.js/es/connectors/clear-refinements/connectClearRefinements").ClearRefinementsRenderState, import("instantsearch.js/es/connectors/clear-refinements/connectClearRefinements").ClearRefinementsConnectorParams>;
    } & {
        compare: WidgetRenderState<import("instantsearch.js/es/connectors/compare/connectCompare").CompareRenderState, import("instantsearch.js/es/connectors/compare/connectCompare").CompareConnectorParams>;
    } & {
        configure: WidgetRenderState<import("instantsearch.js/es/connectors/configure/connectConfigure").ConfigureRenderState, import("instantsearch.js/es/connectors/configure/connectConfigure").ConfigureConnectorParams>;
    } & {
        currentRefinements: WidgetRenderState<import("instantsearch.js/es/connectors/current-refinements/connectCurrentRefinements").CurrentRefinementsRenderState, import("instantsearch.js/es/connectors/current-refinements/connectCurrentRefinements").CurrentRefinementsConnectorParams>;
    } & {
        feeds: import("instantsearch.js/es/connectors/feeds/connectFeeds").FeedsRenderState;
    } & {
        geoSearch: WidgetRenderState<import("instantsearch.js/es/connectors/geo-search/connectGeoSearch").GeoSearchRenderState<import("instantsearch.js").GeoHit>, import("instantsearch.js/es/connectors/geo-search/connectGeoSearch").GeoSearchConnectorParams<import("instantsearch.js").GeoHit>>;
    } & {
        hierarchicalMenu: {
            [rootAttribute: string]: WidgetRenderState<import("instantsearch.js/es/connectors/hierarchical-menu/connectHierarchicalMenu").HierarchicalMenuRenderState, import("instantsearch.js/es/connectors/hierarchical-menu/connectHierarchicalMenu").HierarchicalMenuConnectorParams>;
        };
    } & {
        hits: WidgetRenderState<import("instantsearch.js/es/connectors/hits/connectHits").HitsRenderState<import("instantsearch.js").BaseHit>, import("instantsearch.js/es/connectors/hits/connectHits").HitsConnectorParams<import("instantsearch.js").BaseHit>>;
    } & {
        hitsPerPage: WidgetRenderState<import("instantsearch.js/es/connectors/hits-per-page/connectHitsPerPage").HitsPerPageRenderState, import("instantsearch.js/es/connectors/hits-per-page/connectHitsPerPage").HitsPerPageConnectorParams>;
    } & {
        infiniteHits: WidgetRenderState<import("instantsearch.js/es/connectors/infinite-hits/connectInfiniteHits").InfiniteHitsRenderState<import("instantsearch.js").BaseHit>, import("instantsearch.js/es/connectors/infinite-hits/connectInfiniteHits").InfiniteHitsConnectorParams<import("instantsearch.js").BaseHit>>;
    } & {
        menu: {
            [attribute: string]: WidgetRenderState<import("instantsearch.js/es/connectors/menu/connectMenu").MenuRenderState, import("instantsearch.js/es/connectors/menu/connectMenu").MenuConnectorParams>;
        };
    } & {
        numericMenu: {
            [attribute: string]: WidgetRenderState<import("instantsearch.js/es/connectors/numeric-menu/connectNumericMenu").NumericMenuRenderState, import("instantsearch.js/es/connectors/numeric-menu/connectNumericMenu").NumericMenuConnectorParams>;
        };
    } & {
        pagination: WidgetRenderState<import("instantsearch.js/es/connectors/pagination/connectPagination").PaginationRenderState, import("instantsearch.js/es/connectors/pagination/connectPagination").PaginationConnectorParams>;
    } & {
        poweredBy: WidgetRenderState<import("instantsearch.js/es/connectors/powered-by/connectPoweredBy").PoweredByRenderState, import("instantsearch.js/es/connectors/powered-by/connectPoweredBy").PoweredByConnectorParams>;
    } & {
        queryRules: WidgetRenderState<import("instantsearch.js/es/connectors/query-rules/connectQueryRules").QueryRulesRenderState, import("instantsearch.js/es/connectors/query-rules/connectQueryRules").QueryRulesConnectorParams>;
    } & {
        range: {
            [attribute: string]: WidgetRenderState<import("instantsearch.js/es/connectors/range/connectRange").RangeRenderState, import("instantsearch.js/es/connectors/range/connectRange").RangeConnectorParams>;
        };
    } & {
        ratingMenu: {
            [attribute: string]: WidgetRenderState<import("instantsearch.js/es/connectors/rating-menu/connectRatingMenu").RatingMenuRenderState, import("instantsearch.js/es/connectors/rating-menu/connectRatingMenu").RatingMenuConnectorParams>;
        };
    } & {
        refinementList: {
            [attribute: string]: WidgetRenderState<import("instantsearch.js/es/connectors/refinement-list/connectRefinementList").RefinementListRenderState, import("instantsearch.js/es/connectors/refinement-list/connectRefinementList").RefinementListConnectorParams>;
        };
    } & {
        relevantSort: WidgetRenderState<import("instantsearch.js/es/connectors/relevant-sort/connectRelevantSort").RelevantSortRenderState, import("instantsearch.js/es/connectors/relevant-sort/connectRelevantSort").RelevantSortConnectorParams>;
    } & {
        searchBox: WidgetRenderState<import("instantsearch.js/es/connectors/search-box/connectSearchBox").SearchBoxRenderState, import("instantsearch.js/es/connectors/search-box/connectSearchBox").SearchBoxConnectorParams>;
    } & {
        sortBy: WidgetRenderState<import("instantsearch.js/es/connectors/sort-by/connectSortBy").SortByRenderState, import("instantsearch.js/es/connectors/sort-by/connectSortBy").SortByConnectorParams>;
    } & {
        stats: WidgetRenderState<import("instantsearch.js/es/connectors/stats/connectStats").StatsRenderState, import("instantsearch.js/es/connectors/stats/connectStats").StatsConnectorParams>;
    } & {
        toggleRefinement: {
            [attribute: string]: WidgetRenderState<ToggleRefinementRenderState, ToggleRefinementConnectorParams>;
        };
    } & {
        voiceSearch: WidgetRenderState<import("instantsearch.js/es/connectors/voice-search/connectVoiceSearch").VoiceSearchRenderState, import("instantsearch.js/es/connectors/voice-search/connectVoiceSearch").VoiceSearchConnectorParams>;
    } & {
        analytics: WidgetRenderState<Record<string, unknown>, import("instantsearch.js/es/widgets/analytics/analytics").AnalyticsWidgetParams>;
    } & {
        places: WidgetRenderState<Record<string, unknown>, import("instantsearch.js/es/widgets/places/places").PlacesWidgetParams>;
    }> & {
        toggleRefinement: {
            [attribute: string]: WidgetRenderState<ToggleRefinementRenderState, ToggleRefinementConnectorParams>;
        };
    };
    dependsOn?: "search" | "none";
    getWidgetParameters?: ((state: import("algoliasearch-helper").SearchParameters, widgetParametersOptions: {
        uiState: {
            toggle?: {
                [attribute: string]: boolean;
            } | undefined;
            query?: string | undefined;
            configure?: import("algoliasearch-helper").PlainSearchParameters | undefined;
            geoSearch?: {
                boundingBox: string;
            } | undefined;
            hierarchicalMenu?: {
                [rootAttribute: string]: string[];
            } | undefined;
            hitsPerPage?: number | undefined;
            page?: number | undefined;
            menu?: {
                [attribute: string]: string;
            } | undefined;
            numericMenu?: {
                [attribute: string]: string;
            } | undefined;
            range?: {
                [attribute: string]: string;
            } | undefined;
            ratingMenu?: {
                [attribute: string]: number | undefined;
            } | undefined;
            refinementList?: {
                [attribute: string]: string[];
            } | undefined;
            relevantSort?: number | undefined;
            sortBy?: string | undefined;
            places?: {
                query: string;
                position: string;
            } | undefined;
        };
    }) => import("algoliasearch-helper").SearchParameters) | undefined;
} | {
    $$widgetParams: ToggleRefinementConnectorParams;
    $$widgetId: string;
    $$setIndexScope: (scope: string) => void;
    parent?: import("instantsearch.js").IndexWidget | undefined;
    $$type: "ais.toggleRefinement";
    init?: ((options: import("instantsearch.js").InitOptions) => void) | undefined;
    shouldRender?: ((options: import("instantsearch.js").ShouldRenderOptions) => boolean) | undefined;
    render?: ((options: import("instantsearch.js").RenderOptions) => void) | undefined;
    dispose?: ((options: import("instantsearch.js").DisposeOptions) => import("algoliasearch-helper").SearchParameters | import("algoliasearch-helper").RecommendParameters | void) | undefined;
    $$widgetType?: string | undefined;
    getWidgetUiState: (uiState: {
        toggle?: {
            [attribute: string]: boolean;
        } | undefined;
        query?: string | undefined;
        configure?: import("algoliasearch-helper").PlainSearchParameters | undefined;
        geoSearch?: {
            boundingBox: string;
        } | undefined;
        hierarchicalMenu?: {
            [rootAttribute: string]: string[];
        } | undefined;
        hitsPerPage?: number | undefined;
        page?: number | undefined;
        menu?: {
            [attribute: string]: string;
        } | undefined;
        numericMenu?: {
            [attribute: string]: string;
        } | undefined;
        range?: {
            [attribute: string]: string;
        } | undefined;
        ratingMenu?: {
            [attribute: string]: number | undefined;
        } | undefined;
        refinementList?: {
            [attribute: string]: string[];
        } | undefined;
        relevantSort?: number | undefined;
        sortBy?: string | undefined;
        places?: {
            query: string;
            position: string;
        } | undefined;
    }, widgetUiStateOptions: {
        searchParameters: import("algoliasearch-helper").SearchParameters;
        helper: import("algoliasearch-helper").AlgoliaSearchHelper;
    }) => Partial<Partial<{
        query: string;
    } & {
        configure: import("algoliasearch-helper").PlainSearchParameters;
    } & {
        geoSearch: {
            boundingBox: string;
        };
    } & {
        hierarchicalMenu: {
            [rootAttribute: string]: string[];
        };
    } & {
        hitsPerPage: number;
    } & {
        page: number;
    } & {
        menu: {
            [attribute: string]: string;
        };
    } & {
        numericMenu: {
            [attribute: string]: string;
        };
    } & {
        page: number;
    } & {
        range: {
            [attribute: string]: string;
        };
    } & {
        ratingMenu: {
            [attribute: string]: number | undefined;
        };
    } & {
        refinementList: {
            [attribute: string]: string[];
        };
    } & {
        relevantSort: number;
    } & {
        query: string;
    } & {
        sortBy: string;
    } & {
        toggle: {
            [attribute: string]: boolean;
        };
    } & {
        query: string;
    } & {
        places: {
            query: string;
            position: string;
        };
    }> & {
        toggle: {
            [attribute: string]: boolean;
        };
    }>;
    getWidgetState?: ((uiState: {
        toggle?: {
            [attribute: string]: boolean;
        } | undefined;
        query?: string | undefined;
        configure?: import("algoliasearch-helper").PlainSearchParameters | undefined;
        geoSearch?: {
            boundingBox: string;
        } | undefined;
        hierarchicalMenu?: {
            [rootAttribute: string]: string[];
        } | undefined;
        hitsPerPage?: number | undefined;
        page?: number | undefined;
        menu?: {
            [attribute: string]: string;
        } | undefined;
        numericMenu?: {
            [attribute: string]: string;
        } | undefined;
        range?: {
            [attribute: string]: string;
        } | undefined;
        ratingMenu?: {
            [attribute: string]: number | undefined;
        } | undefined;
        refinementList?: {
            [attribute: string]: string[];
        } | undefined;
        relevantSort?: number | undefined;
        sortBy?: string | undefined;
        places?: {
            query: string;
            position: string;
        } | undefined;
    }, widgetUiStateOptions: {
        searchParameters: import("algoliasearch-helper").SearchParameters;
        helper: import("algoliasearch-helper").AlgoliaSearchHelper;
    }) => Partial<Partial<{
        query: string;
    } & {
        configure: import("algoliasearch-helper").PlainSearchParameters;
    } & {
        geoSearch: {
            boundingBox: string;
        };
    } & {
        hierarchicalMenu: {
            [rootAttribute: string]: string[];
        };
    } & {
        hitsPerPage: number;
    } & {
        page: number;
    } & {
        menu: {
            [attribute: string]: string;
        };
    } & {
        numericMenu: {
            [attribute: string]: string;
        };
    } & {
        page: number;
    } & {
        range: {
            [attribute: string]: string;
        };
    } & {
        ratingMenu: {
            [attribute: string]: number | undefined;
        };
    } & {
        refinementList: {
            [attribute: string]: string[];
        };
    } & {
        relevantSort: number;
    } & {
        query: string;
    } & {
        sortBy: string;
    } & {
        toggle: {
            [attribute: string]: boolean;
        };
    } & {
        query: string;
    } & {
        places: {
            query: string;
            position: string;
        };
    }> & {
        toggle: {
            [attribute: string]: boolean;
        };
    }>) | undefined;
    getWidgetSearchParameters: (state: import("algoliasearch-helper").SearchParameters, widgetSearchParametersOptions: {
        uiState: {
            toggle?: {
                [attribute: string]: boolean;
            } | undefined;
            query?: string | undefined;
            configure?: import("algoliasearch-helper").PlainSearchParameters | undefined;
            geoSearch?: {
                boundingBox: string;
            } | undefined;
            hierarchicalMenu?: {
                [rootAttribute: string]: string[];
            } | undefined;
            hitsPerPage?: number | undefined;
            page?: number | undefined;
            menu?: {
                [attribute: string]: string;
            } | undefined;
            numericMenu?: {
                [attribute: string]: string;
            } | undefined;
            range?: {
                [attribute: string]: string;
            } | undefined;
            ratingMenu?: {
                [attribute: string]: number | undefined;
            } | undefined;
            refinementList?: {
                [attribute: string]: string[];
            } | undefined;
            relevantSort?: number | undefined;
            sortBy?: string | undefined;
            places?: {
                query: string;
                position: string;
            } | undefined;
        };
    }) => import("algoliasearch-helper").SearchParameters;
    getWidgetRenderState: ((renderOptions: import("instantsearch.js").InitOptions | import("instantsearch.js").RenderOptions) => {
        value: {
            name: string;
            isRefined: boolean;
            count: number | null;
            onFacetValue: import("instantsearch.js/es/connectors/toggle-refinement/connectToggleRefinement").ToggleRefinementValue;
            offFacetValue: import("instantsearch.js/es/connectors/toggle-refinement/connectToggleRefinement").ToggleRefinementValue;
        };
        createURL: import("instantsearch.js").CreateURL<void>;
        sendEvent: import("instantsearch.js/es/connectors/toggle-refinement/connectToggleRefinement").SendEventForToggle;
        canRefine: boolean;
        refine: (value?: {
            isRefined: boolean;
        }) => void;
        widgetParams: ToggleRefinementConnectorParams & object;
    }) & ((renderOptions: import("instantsearch.js").InitOptions | ({
        instantSearchInstance: import("instantsearch.js").InstantSearch;
        parent: import("instantsearch.js").IndexWidget;
        templatesConfig: Record<string, unknown>;
        scopedResults: import("instantsearch.js").ScopedResult[];
        state: import("algoliasearch-helper").SearchParameters;
        renderState: Partial<{
            answers: WidgetRenderState<import("instantsearch.js/es/connectors/answers/connectAnswers").AnswersRenderState, import("instantsearch.js/es/connectors/answers/connectAnswers").AnswersConnectorParams>;
        } & {
            autocomplete: WidgetRenderState<import("instantsearch.js/es/connectors/autocomplete/connectAutocomplete").AutocompleteRenderState, import("instantsearch.js/es/connectors/autocomplete/connectAutocomplete").AutocompleteConnectorParams>;
        } & {
            breadcrumb: {
                [rootAttribute: string]: WidgetRenderState<import("instantsearch.js/es/connectors/breadcrumb/connectBreadcrumb").BreadcrumbRenderState, import("instantsearch.js/es/connectors/breadcrumb/connectBreadcrumb").BreadcrumbConnectorParams>;
            };
        } & {
            chat: WidgetRenderState<import("instantsearch.js/es/connectors/chat/connectChat").ChatRenderState<import("instantsearch.js/es/lib/ai-lite").UIMessage<unknown, import("instantsearch.js/es/lib/ai-lite").UIDataTypes, import("instantsearch.js/es/lib/ai-lite").UITools>>, import("instantsearch.js/es/connectors/chat/connectChat").ChatConnectorParams<import("instantsearch.js/es/lib/ai-lite").UIMessage<unknown, import("instantsearch.js/es/lib/ai-lite").UIDataTypes, import("instantsearch.js/es/lib/ai-lite").UITools>>>;
        } & {
            clearRefinements: WidgetRenderState<import("instantsearch.js/es/connectors/clear-refinements/connectClearRefinements").ClearRefinementsRenderState, import("instantsearch.js/es/connectors/clear-refinements/connectClearRefinements").ClearRefinementsConnectorParams>;
        } & {
            compare: WidgetRenderState<import("instantsearch.js/es/connectors/compare/connectCompare").CompareRenderState, import("instantsearch.js/es/connectors/compare/connectCompare").CompareConnectorParams>;
        } & {
            configure: WidgetRenderState<import("instantsearch.js/es/connectors/configure/connectConfigure").ConfigureRenderState, import("instantsearch.js/es/connectors/configure/connectConfigure").ConfigureConnectorParams>;
        } & {
            currentRefinements: WidgetRenderState<import("instantsearch.js/es/connectors/current-refinements/connectCurrentRefinements").CurrentRefinementsRenderState, import("instantsearch.js/es/connectors/current-refinements/connectCurrentRefinements").CurrentRefinementsConnectorParams>;
        } & {
            feeds: import("instantsearch.js/es/connectors/feeds/connectFeeds").FeedsRenderState;
        } & {
            geoSearch: WidgetRenderState<import("instantsearch.js/es/connectors/geo-search/connectGeoSearch").GeoSearchRenderState<import("instantsearch.js").GeoHit>, import("instantsearch.js/es/connectors/geo-search/connectGeoSearch").GeoSearchConnectorParams<import("instantsearch.js").GeoHit>>;
        } & {
            hierarchicalMenu: {
                [rootAttribute: string]: WidgetRenderState<import("instantsearch.js/es/connectors/hierarchical-menu/connectHierarchicalMenu").HierarchicalMenuRenderState, import("instantsearch.js/es/connectors/hierarchical-menu/connectHierarchicalMenu").HierarchicalMenuConnectorParams>;
            };
        } & {
            hits: WidgetRenderState<import("instantsearch.js/es/connectors/hits/connectHits").HitsRenderState<import("instantsearch.js").BaseHit>, import("instantsearch.js/es/connectors/hits/connectHits").HitsConnectorParams<import("instantsearch.js").BaseHit>>;
        } & {
            hitsPerPage: WidgetRenderState<import("instantsearch.js/es/connectors/hits-per-page/connectHitsPerPage").HitsPerPageRenderState, import("instantsearch.js/es/connectors/hits-per-page/connectHitsPerPage").HitsPerPageConnectorParams>;
        } & {
            infiniteHits: WidgetRenderState<import("instantsearch.js/es/connectors/infinite-hits/connectInfiniteHits").InfiniteHitsRenderState<import("instantsearch.js").BaseHit>, import("instantsearch.js/es/connectors/infinite-hits/connectInfiniteHits").InfiniteHitsConnectorParams<import("instantsearch.js").BaseHit>>;
        } & {
            menu: {
                [attribute: string]: WidgetRenderState<import("instantsearch.js/es/connectors/menu/connectMenu").MenuRenderState, import("instantsearch.js/es/connectors/menu/connectMenu").MenuConnectorParams>;
            };
        } & {
            numericMenu: {
                [attribute: string]: WidgetRenderState<import("instantsearch.js/es/connectors/numeric-menu/connectNumericMenu").NumericMenuRenderState, import("instantsearch.js/es/connectors/numeric-menu/connectNumericMenu").NumericMenuConnectorParams>;
            };
        } & {
            pagination: WidgetRenderState<import("instantsearch.js/es/connectors/pagination/connectPagination").PaginationRenderState, import("instantsearch.js/es/connectors/pagination/connectPagination").PaginationConnectorParams>;
        } & {
            poweredBy: WidgetRenderState<import("instantsearch.js/es/connectors/powered-by/connectPoweredBy").PoweredByRenderState, import("instantsearch.js/es/connectors/powered-by/connectPoweredBy").PoweredByConnectorParams>;
        } & {
            queryRules: WidgetRenderState<import("instantsearch.js/es/connectors/query-rules/connectQueryRules").QueryRulesRenderState, import("instantsearch.js/es/connectors/query-rules/connectQueryRules").QueryRulesConnectorParams>;
        } & {
            range: {
                [attribute: string]: WidgetRenderState<import("instantsearch.js/es/connectors/range/connectRange").RangeRenderState, import("instantsearch.js/es/connectors/range/connectRange").RangeConnectorParams>;
            };
        } & {
            ratingMenu: {
                [attribute: string]: WidgetRenderState<import("instantsearch.js/es/connectors/rating-menu/connectRatingMenu").RatingMenuRenderState, import("instantsearch.js/es/connectors/rating-menu/connectRatingMenu").RatingMenuConnectorParams>;
            };
        } & {
            refinementList: {
                [attribute: string]: WidgetRenderState<import("instantsearch.js/es/connectors/refinement-list/connectRefinementList").RefinementListRenderState, import("instantsearch.js/es/connectors/refinement-list/connectRefinementList").RefinementListConnectorParams>;
            };
        } & {
            relevantSort: WidgetRenderState<import("instantsearch.js/es/connectors/relevant-sort/connectRelevantSort").RelevantSortRenderState, import("instantsearch.js/es/connectors/relevant-sort/connectRelevantSort").RelevantSortConnectorParams>;
        } & {
            searchBox: WidgetRenderState<import("instantsearch.js/es/connectors/search-box/connectSearchBox").SearchBoxRenderState, import("instantsearch.js/es/connectors/search-box/connectSearchBox").SearchBoxConnectorParams>;
        } & {
            sortBy: WidgetRenderState<import("instantsearch.js/es/connectors/sort-by/connectSortBy").SortByRenderState, import("instantsearch.js/es/connectors/sort-by/connectSortBy").SortByConnectorParams>;
        } & {
            stats: WidgetRenderState<import("instantsearch.js/es/connectors/stats/connectStats").StatsRenderState, import("instantsearch.js/es/connectors/stats/connectStats").StatsConnectorParams>;
        } & {
            toggleRefinement: {
                [attribute: string]: WidgetRenderState<ToggleRefinementRenderState, ToggleRefinementConnectorParams>;
            };
        } & {
            voiceSearch: WidgetRenderState<import("instantsearch.js/es/connectors/voice-search/connectVoiceSearch").VoiceSearchRenderState, import("instantsearch.js/es/connectors/voice-search/connectVoiceSearch").VoiceSearchConnectorParams>;
        } & {
            analytics: WidgetRenderState<Record<string, unknown>, import("instantsearch.js/es/widgets/analytics/analytics").AnalyticsWidgetParams>;
        } & {
            places: WidgetRenderState<Record<string, unknown>, import("instantsearch.js/es/widgets/places/places").PlacesWidgetParams>;
        }>;
        helper: import("algoliasearch-helper").AlgoliaSearchHelper;
        searchMetadata: {
            isSearchStalled: boolean;
        };
        status: import("instantsearch.js").InstantSearch["status"];
        error: import("instantsearch.js").InstantSearch["error"];
        createURL: (nextState: import("algoliasearch-helper").SearchParameters | ((state: Partial<{
            query: string;
        } & {
            configure: import("algoliasearch-helper").PlainSearchParameters;
        } & {
            geoSearch: {
                boundingBox: string;
            };
        } & {
            hierarchicalMenu: {
                [rootAttribute: string]: string[];
            };
        } & {
            hitsPerPage: number;
        } & {
            page: number;
        } & {
            menu: {
                [attribute: string]: string;
            };
        } & {
            numericMenu: {
                [attribute: string]: string;
            };
        } & {
            page: number;
        } & {
            range: {
                [attribute: string]: string;
            };
        } & {
            ratingMenu: {
                [attribute: string]: number | undefined;
            };
        } & {
            refinementList: {
                [attribute: string]: string[];
            };
        } & {
            relevantSort: number;
        } & {
            query: string;
        } & {
            sortBy: string;
        } & {
            toggle: {
                [attribute: string]: boolean;
            };
        } & {
            query: string;
        } & {
            places: {
                query: string;
                position: string;
            };
        }>) => Partial<{
            query: string;
        } & {
            configure: import("algoliasearch-helper").PlainSearchParameters;
        } & {
            geoSearch: {
                boundingBox: string;
            };
        } & {
            hierarchicalMenu: {
                [rootAttribute: string]: string[];
            };
        } & {
            hitsPerPage: number;
        } & {
            page: number;
        } & {
            menu: {
                [attribute: string]: string;
            };
        } & {
            numericMenu: {
                [attribute: string]: string;
            };
        } & {
            page: number;
        } & {
            range: {
                [attribute: string]: string;
            };
        } & {
            ratingMenu: {
                [attribute: string]: number | undefined;
            };
        } & {
            refinementList: {
                [attribute: string]: string[];
            };
        } & {
            relevantSort: number;
        } & {
            query: string;
        } & {
            sortBy: string;
        } & {
            toggle: {
                [attribute: string]: boolean;
            };
        } & {
            query: string;
        } & {
            places: {
                query: string;
                position: string;
            };
        }>)) => string;
    } & {
        results: import("instantsearch.js").RecommendResponse<any>;
    })) => {
        value: {
            name: string;
            isRefined: boolean;
            count: number | null;
            onFacetValue: import("instantsearch.js/es/connectors/toggle-refinement/connectToggleRefinement").ToggleRefinementValue;
            offFacetValue: import("instantsearch.js/es/connectors/toggle-refinement/connectToggleRefinement").ToggleRefinementValue;
        };
        createURL: import("instantsearch.js").CreateURL<void>;
        sendEvent: import("instantsearch.js/es/connectors/toggle-refinement/connectToggleRefinement").SendEventForToggle;
        canRefine: boolean;
        refine: (value?: {
            isRefined: boolean;
        }) => void;
        widgetParams: ToggleRefinementConnectorParams & object;
    });
    getRenderState: ((renderState: {
        answers?: WidgetRenderState<import("instantsearch.js/es/connectors/answers/connectAnswers").AnswersRenderState, import("instantsearch.js/es/connectors/answers/connectAnswers").AnswersConnectorParams> | undefined;
        autocomplete?: WidgetRenderState<import("instantsearch.js/es/connectors/autocomplete/connectAutocomplete").AutocompleteRenderState, import("instantsearch.js/es/connectors/autocomplete/connectAutocomplete").AutocompleteConnectorParams> | undefined;
        breadcrumb?: {
            [rootAttribute: string]: WidgetRenderState<import("instantsearch.js/es/connectors/breadcrumb/connectBreadcrumb").BreadcrumbRenderState, import("instantsearch.js/es/connectors/breadcrumb/connectBreadcrumb").BreadcrumbConnectorParams>;
        } | undefined;
        chat?: WidgetRenderState<import("instantsearch.js/es/connectors/chat/connectChat").ChatRenderState<import("instantsearch.js/es/lib/ai-lite").UIMessage<unknown, import("instantsearch.js/es/lib/ai-lite").UIDataTypes, import("instantsearch.js/es/lib/ai-lite").UITools>>, import("instantsearch.js/es/connectors/chat/connectChat").ChatConnectorParams<import("instantsearch.js/es/lib/ai-lite").UIMessage<unknown, import("instantsearch.js/es/lib/ai-lite").UIDataTypes, import("instantsearch.js/es/lib/ai-lite").UITools>>> | undefined;
        clearRefinements?: WidgetRenderState<import("instantsearch.js/es/connectors/clear-refinements/connectClearRefinements").ClearRefinementsRenderState, import("instantsearch.js/es/connectors/clear-refinements/connectClearRefinements").ClearRefinementsConnectorParams> | undefined;
        compare?: WidgetRenderState<import("instantsearch.js/es/connectors/compare/connectCompare").CompareRenderState, import("instantsearch.js/es/connectors/compare/connectCompare").CompareConnectorParams> | undefined;
        configure?: WidgetRenderState<import("instantsearch.js/es/connectors/configure/connectConfigure").ConfigureRenderState, import("instantsearch.js/es/connectors/configure/connectConfigure").ConfigureConnectorParams> | undefined;
        currentRefinements?: WidgetRenderState<import("instantsearch.js/es/connectors/current-refinements/connectCurrentRefinements").CurrentRefinementsRenderState, import("instantsearch.js/es/connectors/current-refinements/connectCurrentRefinements").CurrentRefinementsConnectorParams> | undefined;
        feeds?: import("instantsearch.js/es/connectors/feeds/connectFeeds").FeedsRenderState | undefined;
        geoSearch?: WidgetRenderState<import("instantsearch.js/es/connectors/geo-search/connectGeoSearch").GeoSearchRenderState<import("instantsearch.js").GeoHit>, import("instantsearch.js/es/connectors/geo-search/connectGeoSearch").GeoSearchConnectorParams<import("instantsearch.js").GeoHit>> | undefined;
        hierarchicalMenu?: {
            [rootAttribute: string]: WidgetRenderState<import("instantsearch.js/es/connectors/hierarchical-menu/connectHierarchicalMenu").HierarchicalMenuRenderState, import("instantsearch.js/es/connectors/hierarchical-menu/connectHierarchicalMenu").HierarchicalMenuConnectorParams>;
        } | undefined;
        hits?: WidgetRenderState<import("instantsearch.js/es/connectors/hits/connectHits").HitsRenderState<import("instantsearch.js").BaseHit>, import("instantsearch.js/es/connectors/hits/connectHits").HitsConnectorParams<import("instantsearch.js").BaseHit>> | undefined;
        hitsPerPage?: WidgetRenderState<import("instantsearch.js/es/connectors/hits-per-page/connectHitsPerPage").HitsPerPageRenderState, import("instantsearch.js/es/connectors/hits-per-page/connectHitsPerPage").HitsPerPageConnectorParams> | undefined;
        infiniteHits?: WidgetRenderState<import("instantsearch.js/es/connectors/infinite-hits/connectInfiniteHits").InfiniteHitsRenderState<import("instantsearch.js").BaseHit>, import("instantsearch.js/es/connectors/infinite-hits/connectInfiniteHits").InfiniteHitsConnectorParams<import("instantsearch.js").BaseHit>> | undefined;
        menu?: {
            [attribute: string]: WidgetRenderState<import("instantsearch.js/es/connectors/menu/connectMenu").MenuRenderState, import("instantsearch.js/es/connectors/menu/connectMenu").MenuConnectorParams>;
        } | undefined;
        numericMenu?: {
            [attribute: string]: WidgetRenderState<import("instantsearch.js/es/connectors/numeric-menu/connectNumericMenu").NumericMenuRenderState, import("instantsearch.js/es/connectors/numeric-menu/connectNumericMenu").NumericMenuConnectorParams>;
        } | undefined;
        pagination?: WidgetRenderState<import("instantsearch.js/es/connectors/pagination/connectPagination").PaginationRenderState, import("instantsearch.js/es/connectors/pagination/connectPagination").PaginationConnectorParams> | undefined;
        poweredBy?: WidgetRenderState<import("instantsearch.js/es/connectors/powered-by/connectPoweredBy").PoweredByRenderState, import("instantsearch.js/es/connectors/powered-by/connectPoweredBy").PoweredByConnectorParams> | undefined;
        queryRules?: WidgetRenderState<import("instantsearch.js/es/connectors/query-rules/connectQueryRules").QueryRulesRenderState, import("instantsearch.js/es/connectors/query-rules/connectQueryRules").QueryRulesConnectorParams> | undefined;
        range?: {
            [attribute: string]: WidgetRenderState<import("instantsearch.js/es/connectors/range/connectRange").RangeRenderState, import("instantsearch.js/es/connectors/range/connectRange").RangeConnectorParams>;
        } | undefined;
        ratingMenu?: {
            [attribute: string]: WidgetRenderState<import("instantsearch.js/es/connectors/rating-menu/connectRatingMenu").RatingMenuRenderState, import("instantsearch.js/es/connectors/rating-menu/connectRatingMenu").RatingMenuConnectorParams>;
        } | undefined;
        refinementList?: {
            [attribute: string]: WidgetRenderState<import("instantsearch.js/es/connectors/refinement-list/connectRefinementList").RefinementListRenderState, import("instantsearch.js/es/connectors/refinement-list/connectRefinementList").RefinementListConnectorParams>;
        } | undefined;
        relevantSort?: WidgetRenderState<import("instantsearch.js/es/connectors/relevant-sort/connectRelevantSort").RelevantSortRenderState, import("instantsearch.js/es/connectors/relevant-sort/connectRelevantSort").RelevantSortConnectorParams> | undefined;
        searchBox?: WidgetRenderState<import("instantsearch.js/es/connectors/search-box/connectSearchBox").SearchBoxRenderState, import("instantsearch.js/es/connectors/search-box/connectSearchBox").SearchBoxConnectorParams> | undefined;
        sortBy?: WidgetRenderState<import("instantsearch.js/es/connectors/sort-by/connectSortBy").SortByRenderState, import("instantsearch.js/es/connectors/sort-by/connectSortBy").SortByConnectorParams> | undefined;
        stats?: WidgetRenderState<import("instantsearch.js/es/connectors/stats/connectStats").StatsRenderState, import("instantsearch.js/es/connectors/stats/connectStats").StatsConnectorParams> | undefined;
        toggleRefinement?: {
            [attribute: string]: WidgetRenderState<ToggleRefinementRenderState, ToggleRefinementConnectorParams>;
        } | undefined;
        voiceSearch?: WidgetRenderState<import("instantsearch.js/es/connectors/voice-search/connectVoiceSearch").VoiceSearchRenderState, import("instantsearch.js/es/connectors/voice-search/connectVoiceSearch").VoiceSearchConnectorParams> | undefined;
        analytics?: WidgetRenderState<Record<string, unknown>, import("instantsearch.js/es/widgets/analytics/analytics").AnalyticsWidgetParams> | undefined;
        places?: WidgetRenderState<Record<string, unknown>, any> | undefined;
    }, renderOptions: import("instantsearch.js").InitOptions | import("instantsearch.js").RenderOptions) => Partial<{
        answers: WidgetRenderState<import("instantsearch.js/es/connectors/answers/connectAnswers").AnswersRenderState, import("instantsearch.js/es/connectors/answers/connectAnswers").AnswersConnectorParams>;
    } & {
        autocomplete: WidgetRenderState<import("instantsearch.js/es/connectors/autocomplete/connectAutocomplete").AutocompleteRenderState, import("instantsearch.js/es/connectors/autocomplete/connectAutocomplete").AutocompleteConnectorParams>;
    } & {
        breadcrumb: {
            [rootAttribute: string]: WidgetRenderState<import("instantsearch.js/es/connectors/breadcrumb/connectBreadcrumb").BreadcrumbRenderState, import("instantsearch.js/es/connectors/breadcrumb/connectBreadcrumb").BreadcrumbConnectorParams>;
        };
    } & {
        chat: WidgetRenderState<import("instantsearch.js/es/connectors/chat/connectChat").ChatRenderState<import("instantsearch.js/es/lib/ai-lite").UIMessage<unknown, import("instantsearch.js/es/lib/ai-lite").UIDataTypes, import("instantsearch.js/es/lib/ai-lite").UITools>>, import("instantsearch.js/es/connectors/chat/connectChat").ChatConnectorParams<import("instantsearch.js/es/lib/ai-lite").UIMessage<unknown, import("instantsearch.js/es/lib/ai-lite").UIDataTypes, import("instantsearch.js/es/lib/ai-lite").UITools>>>;
    } & {
        clearRefinements: WidgetRenderState<import("instantsearch.js/es/connectors/clear-refinements/connectClearRefinements").ClearRefinementsRenderState, import("instantsearch.js/es/connectors/clear-refinements/connectClearRefinements").ClearRefinementsConnectorParams>;
    } & {
        compare: WidgetRenderState<import("instantsearch.js/es/connectors/compare/connectCompare").CompareRenderState, import("instantsearch.js/es/connectors/compare/connectCompare").CompareConnectorParams>;
    } & {
        configure: WidgetRenderState<import("instantsearch.js/es/connectors/configure/connectConfigure").ConfigureRenderState, import("instantsearch.js/es/connectors/configure/connectConfigure").ConfigureConnectorParams>;
    } & {
        currentRefinements: WidgetRenderState<import("instantsearch.js/es/connectors/current-refinements/connectCurrentRefinements").CurrentRefinementsRenderState, import("instantsearch.js/es/connectors/current-refinements/connectCurrentRefinements").CurrentRefinementsConnectorParams>;
    } & {
        feeds: import("instantsearch.js/es/connectors/feeds/connectFeeds").FeedsRenderState;
    } & {
        geoSearch: WidgetRenderState<import("instantsearch.js/es/connectors/geo-search/connectGeoSearch").GeoSearchRenderState<import("instantsearch.js").GeoHit>, import("instantsearch.js/es/connectors/geo-search/connectGeoSearch").GeoSearchConnectorParams<import("instantsearch.js").GeoHit>>;
    } & {
        hierarchicalMenu: {
            [rootAttribute: string]: WidgetRenderState<import("instantsearch.js/es/connectors/hierarchical-menu/connectHierarchicalMenu").HierarchicalMenuRenderState, import("instantsearch.js/es/connectors/hierarchical-menu/connectHierarchicalMenu").HierarchicalMenuConnectorParams>;
        };
    } & {
        hits: WidgetRenderState<import("instantsearch.js/es/connectors/hits/connectHits").HitsRenderState<import("instantsearch.js").BaseHit>, import("instantsearch.js/es/connectors/hits/connectHits").HitsConnectorParams<import("instantsearch.js").BaseHit>>;
    } & {
        hitsPerPage: WidgetRenderState<import("instantsearch.js/es/connectors/hits-per-page/connectHitsPerPage").HitsPerPageRenderState, import("instantsearch.js/es/connectors/hits-per-page/connectHitsPerPage").HitsPerPageConnectorParams>;
    } & {
        infiniteHits: WidgetRenderState<import("instantsearch.js/es/connectors/infinite-hits/connectInfiniteHits").InfiniteHitsRenderState<import("instantsearch.js").BaseHit>, import("instantsearch.js/es/connectors/infinite-hits/connectInfiniteHits").InfiniteHitsConnectorParams<import("instantsearch.js").BaseHit>>;
    } & {
        menu: {
            [attribute: string]: WidgetRenderState<import("instantsearch.js/es/connectors/menu/connectMenu").MenuRenderState, import("instantsearch.js/es/connectors/menu/connectMenu").MenuConnectorParams>;
        };
    } & {
        numericMenu: {
            [attribute: string]: WidgetRenderState<import("instantsearch.js/es/connectors/numeric-menu/connectNumericMenu").NumericMenuRenderState, import("instantsearch.js/es/connectors/numeric-menu/connectNumericMenu").NumericMenuConnectorParams>;
        };
    } & {
        pagination: WidgetRenderState<import("instantsearch.js/es/connectors/pagination/connectPagination").PaginationRenderState, import("instantsearch.js/es/connectors/pagination/connectPagination").PaginationConnectorParams>;
    } & {
        poweredBy: WidgetRenderState<import("instantsearch.js/es/connectors/powered-by/connectPoweredBy").PoweredByRenderState, import("instantsearch.js/es/connectors/powered-by/connectPoweredBy").PoweredByConnectorParams>;
    } & {
        queryRules: WidgetRenderState<import("instantsearch.js/es/connectors/query-rules/connectQueryRules").QueryRulesRenderState, import("instantsearch.js/es/connectors/query-rules/connectQueryRules").QueryRulesConnectorParams>;
    } & {
        range: {
            [attribute: string]: WidgetRenderState<import("instantsearch.js/es/connectors/range/connectRange").RangeRenderState, import("instantsearch.js/es/connectors/range/connectRange").RangeConnectorParams>;
        };
    } & {
        ratingMenu: {
            [attribute: string]: WidgetRenderState<import("instantsearch.js/es/connectors/rating-menu/connectRatingMenu").RatingMenuRenderState, import("instantsearch.js/es/connectors/rating-menu/connectRatingMenu").RatingMenuConnectorParams>;
        };
    } & {
        refinementList: {
            [attribute: string]: WidgetRenderState<import("instantsearch.js/es/connectors/refinement-list/connectRefinementList").RefinementListRenderState, import("instantsearch.js/es/connectors/refinement-list/connectRefinementList").RefinementListConnectorParams>;
        };
    } & {
        relevantSort: WidgetRenderState<import("instantsearch.js/es/connectors/relevant-sort/connectRelevantSort").RelevantSortRenderState, import("instantsearch.js/es/connectors/relevant-sort/connectRelevantSort").RelevantSortConnectorParams>;
    } & {
        searchBox: WidgetRenderState<import("instantsearch.js/es/connectors/search-box/connectSearchBox").SearchBoxRenderState, import("instantsearch.js/es/connectors/search-box/connectSearchBox").SearchBoxConnectorParams>;
    } & {
        sortBy: WidgetRenderState<import("instantsearch.js/es/connectors/sort-by/connectSortBy").SortByRenderState, import("instantsearch.js/es/connectors/sort-by/connectSortBy").SortByConnectorParams>;
    } & {
        stats: WidgetRenderState<import("instantsearch.js/es/connectors/stats/connectStats").StatsRenderState, import("instantsearch.js/es/connectors/stats/connectStats").StatsConnectorParams>;
    } & {
        toggleRefinement: {
            [attribute: string]: WidgetRenderState<ToggleRefinementRenderState, ToggleRefinementConnectorParams>;
        };
    } & {
        voiceSearch: WidgetRenderState<import("instantsearch.js/es/connectors/voice-search/connectVoiceSearch").VoiceSearchRenderState, import("instantsearch.js/es/connectors/voice-search/connectVoiceSearch").VoiceSearchConnectorParams>;
    } & {
        analytics: WidgetRenderState<Record<string, unknown>, import("instantsearch.js/es/widgets/analytics/analytics").AnalyticsWidgetParams>;
    } & {
        places: WidgetRenderState<Record<string, unknown>, import("instantsearch.js/es/widgets/places/places").PlacesWidgetParams>;
    }> & {
        toggleRefinement: {
            [attribute: string]: WidgetRenderState<ToggleRefinementRenderState, ToggleRefinementConnectorParams>;
        };
    }) & ((renderState: {
        answers?: WidgetRenderState<import("instantsearch.js/es/connectors/answers/connectAnswers").AnswersRenderState, import("instantsearch.js/es/connectors/answers/connectAnswers").AnswersConnectorParams> | undefined;
        autocomplete?: WidgetRenderState<import("instantsearch.js/es/connectors/autocomplete/connectAutocomplete").AutocompleteRenderState, import("instantsearch.js/es/connectors/autocomplete/connectAutocomplete").AutocompleteConnectorParams> | undefined;
        breadcrumb?: {
            [rootAttribute: string]: WidgetRenderState<import("instantsearch.js/es/connectors/breadcrumb/connectBreadcrumb").BreadcrumbRenderState, import("instantsearch.js/es/connectors/breadcrumb/connectBreadcrumb").BreadcrumbConnectorParams>;
        } | undefined;
        chat?: WidgetRenderState<import("instantsearch.js/es/connectors/chat/connectChat").ChatRenderState<import("instantsearch.js/es/lib/ai-lite").UIMessage<unknown, import("instantsearch.js/es/lib/ai-lite").UIDataTypes, import("instantsearch.js/es/lib/ai-lite").UITools>>, import("instantsearch.js/es/connectors/chat/connectChat").ChatConnectorParams<import("instantsearch.js/es/lib/ai-lite").UIMessage<unknown, import("instantsearch.js/es/lib/ai-lite").UIDataTypes, import("instantsearch.js/es/lib/ai-lite").UITools>>> | undefined;
        clearRefinements?: WidgetRenderState<import("instantsearch.js/es/connectors/clear-refinements/connectClearRefinements").ClearRefinementsRenderState, import("instantsearch.js/es/connectors/clear-refinements/connectClearRefinements").ClearRefinementsConnectorParams> | undefined;
        compare?: WidgetRenderState<import("instantsearch.js/es/connectors/compare/connectCompare").CompareRenderState, import("instantsearch.js/es/connectors/compare/connectCompare").CompareConnectorParams> | undefined;
        configure?: WidgetRenderState<import("instantsearch.js/es/connectors/configure/connectConfigure").ConfigureRenderState, import("instantsearch.js/es/connectors/configure/connectConfigure").ConfigureConnectorParams> | undefined;
        currentRefinements?: WidgetRenderState<import("instantsearch.js/es/connectors/current-refinements/connectCurrentRefinements").CurrentRefinementsRenderState, import("instantsearch.js/es/connectors/current-refinements/connectCurrentRefinements").CurrentRefinementsConnectorParams> | undefined;
        feeds?: import("instantsearch.js/es/connectors/feeds/connectFeeds").FeedsRenderState | undefined;
        geoSearch?: WidgetRenderState<import("instantsearch.js/es/connectors/geo-search/connectGeoSearch").GeoSearchRenderState<import("instantsearch.js").GeoHit>, import("instantsearch.js/es/connectors/geo-search/connectGeoSearch").GeoSearchConnectorParams<import("instantsearch.js").GeoHit>> | undefined;
        hierarchicalMenu?: {
            [rootAttribute: string]: WidgetRenderState<import("instantsearch.js/es/connectors/hierarchical-menu/connectHierarchicalMenu").HierarchicalMenuRenderState, import("instantsearch.js/es/connectors/hierarchical-menu/connectHierarchicalMenu").HierarchicalMenuConnectorParams>;
        } | undefined;
        hits?: WidgetRenderState<import("instantsearch.js/es/connectors/hits/connectHits").HitsRenderState<import("instantsearch.js").BaseHit>, import("instantsearch.js/es/connectors/hits/connectHits").HitsConnectorParams<import("instantsearch.js").BaseHit>> | undefined;
        hitsPerPage?: WidgetRenderState<import("instantsearch.js/es/connectors/hits-per-page/connectHitsPerPage").HitsPerPageRenderState, import("instantsearch.js/es/connectors/hits-per-page/connectHitsPerPage").HitsPerPageConnectorParams> | undefined;
        infiniteHits?: WidgetRenderState<import("instantsearch.js/es/connectors/infinite-hits/connectInfiniteHits").InfiniteHitsRenderState<import("instantsearch.js").BaseHit>, import("instantsearch.js/es/connectors/infinite-hits/connectInfiniteHits").InfiniteHitsConnectorParams<import("instantsearch.js").BaseHit>> | undefined;
        menu?: {
            [attribute: string]: WidgetRenderState<import("instantsearch.js/es/connectors/menu/connectMenu").MenuRenderState, import("instantsearch.js/es/connectors/menu/connectMenu").MenuConnectorParams>;
        } | undefined;
        numericMenu?: {
            [attribute: string]: WidgetRenderState<import("instantsearch.js/es/connectors/numeric-menu/connectNumericMenu").NumericMenuRenderState, import("instantsearch.js/es/connectors/numeric-menu/connectNumericMenu").NumericMenuConnectorParams>;
        } | undefined;
        pagination?: WidgetRenderState<import("instantsearch.js/es/connectors/pagination/connectPagination").PaginationRenderState, import("instantsearch.js/es/connectors/pagination/connectPagination").PaginationConnectorParams> | undefined;
        poweredBy?: WidgetRenderState<import("instantsearch.js/es/connectors/powered-by/connectPoweredBy").PoweredByRenderState, import("instantsearch.js/es/connectors/powered-by/connectPoweredBy").PoweredByConnectorParams> | undefined;
        queryRules?: WidgetRenderState<import("instantsearch.js/es/connectors/query-rules/connectQueryRules").QueryRulesRenderState, import("instantsearch.js/es/connectors/query-rules/connectQueryRules").QueryRulesConnectorParams> | undefined;
        range?: {
            [attribute: string]: WidgetRenderState<import("instantsearch.js/es/connectors/range/connectRange").RangeRenderState, import("instantsearch.js/es/connectors/range/connectRange").RangeConnectorParams>;
        } | undefined;
        ratingMenu?: {
            [attribute: string]: WidgetRenderState<import("instantsearch.js/es/connectors/rating-menu/connectRatingMenu").RatingMenuRenderState, import("instantsearch.js/es/connectors/rating-menu/connectRatingMenu").RatingMenuConnectorParams>;
        } | undefined;
        refinementList?: {
            [attribute: string]: WidgetRenderState<import("instantsearch.js/es/connectors/refinement-list/connectRefinementList").RefinementListRenderState, import("instantsearch.js/es/connectors/refinement-list/connectRefinementList").RefinementListConnectorParams>;
        } | undefined;
        relevantSort?: WidgetRenderState<import("instantsearch.js/es/connectors/relevant-sort/connectRelevantSort").RelevantSortRenderState, import("instantsearch.js/es/connectors/relevant-sort/connectRelevantSort").RelevantSortConnectorParams> | undefined;
        searchBox?: WidgetRenderState<import("instantsearch.js/es/connectors/search-box/connectSearchBox").SearchBoxRenderState, import("instantsearch.js/es/connectors/search-box/connectSearchBox").SearchBoxConnectorParams> | undefined;
        sortBy?: WidgetRenderState<import("instantsearch.js/es/connectors/sort-by/connectSortBy").SortByRenderState, import("instantsearch.js/es/connectors/sort-by/connectSortBy").SortByConnectorParams> | undefined;
        stats?: WidgetRenderState<import("instantsearch.js/es/connectors/stats/connectStats").StatsRenderState, import("instantsearch.js/es/connectors/stats/connectStats").StatsConnectorParams> | undefined;
        toggleRefinement?: {
            [attribute: string]: WidgetRenderState<ToggleRefinementRenderState, ToggleRefinementConnectorParams>;
        } | undefined;
        voiceSearch?: WidgetRenderState<import("instantsearch.js/es/connectors/voice-search/connectVoiceSearch").VoiceSearchRenderState, import("instantsearch.js/es/connectors/voice-search/connectVoiceSearch").VoiceSearchConnectorParams> | undefined;
        analytics?: WidgetRenderState<Record<string, unknown>, import("instantsearch.js/es/widgets/analytics/analytics").AnalyticsWidgetParams> | undefined;
        places?: WidgetRenderState<Record<string, unknown>, any> | undefined;
    }, renderOptions: import("instantsearch.js").InitOptions | ({
        instantSearchInstance: import("instantsearch.js").InstantSearch;
        parent: import("instantsearch.js").IndexWidget;
        templatesConfig: Record<string, unknown>;
        scopedResults: import("instantsearch.js").ScopedResult[];
        state: import("algoliasearch-helper").SearchParameters;
        renderState: Partial<{
            answers: WidgetRenderState<import("instantsearch.js/es/connectors/answers/connectAnswers").AnswersRenderState, import("instantsearch.js/es/connectors/answers/connectAnswers").AnswersConnectorParams>;
        } & {
            autocomplete: WidgetRenderState<import("instantsearch.js/es/connectors/autocomplete/connectAutocomplete").AutocompleteRenderState, import("instantsearch.js/es/connectors/autocomplete/connectAutocomplete").AutocompleteConnectorParams>;
        } & {
            breadcrumb: {
                [rootAttribute: string]: WidgetRenderState<import("instantsearch.js/es/connectors/breadcrumb/connectBreadcrumb").BreadcrumbRenderState, import("instantsearch.js/es/connectors/breadcrumb/connectBreadcrumb").BreadcrumbConnectorParams>;
            };
        } & {
            chat: WidgetRenderState<import("instantsearch.js/es/connectors/chat/connectChat").ChatRenderState<import("instantsearch.js/es/lib/ai-lite").UIMessage<unknown, import("instantsearch.js/es/lib/ai-lite").UIDataTypes, import("instantsearch.js/es/lib/ai-lite").UITools>>, import("instantsearch.js/es/connectors/chat/connectChat").ChatConnectorParams<import("instantsearch.js/es/lib/ai-lite").UIMessage<unknown, import("instantsearch.js/es/lib/ai-lite").UIDataTypes, import("instantsearch.js/es/lib/ai-lite").UITools>>>;
        } & {
            clearRefinements: WidgetRenderState<import("instantsearch.js/es/connectors/clear-refinements/connectClearRefinements").ClearRefinementsRenderState, import("instantsearch.js/es/connectors/clear-refinements/connectClearRefinements").ClearRefinementsConnectorParams>;
        } & {
            compare: WidgetRenderState<import("instantsearch.js/es/connectors/compare/connectCompare").CompareRenderState, import("instantsearch.js/es/connectors/compare/connectCompare").CompareConnectorParams>;
        } & {
            configure: WidgetRenderState<import("instantsearch.js/es/connectors/configure/connectConfigure").ConfigureRenderState, import("instantsearch.js/es/connectors/configure/connectConfigure").ConfigureConnectorParams>;
        } & {
            currentRefinements: WidgetRenderState<import("instantsearch.js/es/connectors/current-refinements/connectCurrentRefinements").CurrentRefinementsRenderState, import("instantsearch.js/es/connectors/current-refinements/connectCurrentRefinements").CurrentRefinementsConnectorParams>;
        } & {
            feeds: import("instantsearch.js/es/connectors/feeds/connectFeeds").FeedsRenderState;
        } & {
            geoSearch: WidgetRenderState<import("instantsearch.js/es/connectors/geo-search/connectGeoSearch").GeoSearchRenderState<import("instantsearch.js").GeoHit>, import("instantsearch.js/es/connectors/geo-search/connectGeoSearch").GeoSearchConnectorParams<import("instantsearch.js").GeoHit>>;
        } & {
            hierarchicalMenu: {
                [rootAttribute: string]: WidgetRenderState<import("instantsearch.js/es/connectors/hierarchical-menu/connectHierarchicalMenu").HierarchicalMenuRenderState, import("instantsearch.js/es/connectors/hierarchical-menu/connectHierarchicalMenu").HierarchicalMenuConnectorParams>;
            };
        } & {
            hits: WidgetRenderState<import("instantsearch.js/es/connectors/hits/connectHits").HitsRenderState<import("instantsearch.js").BaseHit>, import("instantsearch.js/es/connectors/hits/connectHits").HitsConnectorParams<import("instantsearch.js").BaseHit>>;
        } & {
            hitsPerPage: WidgetRenderState<import("instantsearch.js/es/connectors/hits-per-page/connectHitsPerPage").HitsPerPageRenderState, import("instantsearch.js/es/connectors/hits-per-page/connectHitsPerPage").HitsPerPageConnectorParams>;
        } & {
            infiniteHits: WidgetRenderState<import("instantsearch.js/es/connectors/infinite-hits/connectInfiniteHits").InfiniteHitsRenderState<import("instantsearch.js").BaseHit>, import("instantsearch.js/es/connectors/infinite-hits/connectInfiniteHits").InfiniteHitsConnectorParams<import("instantsearch.js").BaseHit>>;
        } & {
            menu: {
                [attribute: string]: WidgetRenderState<import("instantsearch.js/es/connectors/menu/connectMenu").MenuRenderState, import("instantsearch.js/es/connectors/menu/connectMenu").MenuConnectorParams>;
            };
        } & {
            numericMenu: {
                [attribute: string]: WidgetRenderState<import("instantsearch.js/es/connectors/numeric-menu/connectNumericMenu").NumericMenuRenderState, import("instantsearch.js/es/connectors/numeric-menu/connectNumericMenu").NumericMenuConnectorParams>;
            };
        } & {
            pagination: WidgetRenderState<import("instantsearch.js/es/connectors/pagination/connectPagination").PaginationRenderState, import("instantsearch.js/es/connectors/pagination/connectPagination").PaginationConnectorParams>;
        } & {
            poweredBy: WidgetRenderState<import("instantsearch.js/es/connectors/powered-by/connectPoweredBy").PoweredByRenderState, import("instantsearch.js/es/connectors/powered-by/connectPoweredBy").PoweredByConnectorParams>;
        } & {
            queryRules: WidgetRenderState<import("instantsearch.js/es/connectors/query-rules/connectQueryRules").QueryRulesRenderState, import("instantsearch.js/es/connectors/query-rules/connectQueryRules").QueryRulesConnectorParams>;
        } & {
            range: {
                [attribute: string]: WidgetRenderState<import("instantsearch.js/es/connectors/range/connectRange").RangeRenderState, import("instantsearch.js/es/connectors/range/connectRange").RangeConnectorParams>;
            };
        } & {
            ratingMenu: {
                [attribute: string]: WidgetRenderState<import("instantsearch.js/es/connectors/rating-menu/connectRatingMenu").RatingMenuRenderState, import("instantsearch.js/es/connectors/rating-menu/connectRatingMenu").RatingMenuConnectorParams>;
            };
        } & {
            refinementList: {
                [attribute: string]: WidgetRenderState<import("instantsearch.js/es/connectors/refinement-list/connectRefinementList").RefinementListRenderState, import("instantsearch.js/es/connectors/refinement-list/connectRefinementList").RefinementListConnectorParams>;
            };
        } & {
            relevantSort: WidgetRenderState<import("instantsearch.js/es/connectors/relevant-sort/connectRelevantSort").RelevantSortRenderState, import("instantsearch.js/es/connectors/relevant-sort/connectRelevantSort").RelevantSortConnectorParams>;
        } & {
            searchBox: WidgetRenderState<import("instantsearch.js/es/connectors/search-box/connectSearchBox").SearchBoxRenderState, import("instantsearch.js/es/connectors/search-box/connectSearchBox").SearchBoxConnectorParams>;
        } & {
            sortBy: WidgetRenderState<import("instantsearch.js/es/connectors/sort-by/connectSortBy").SortByRenderState, import("instantsearch.js/es/connectors/sort-by/connectSortBy").SortByConnectorParams>;
        } & {
            stats: WidgetRenderState<import("instantsearch.js/es/connectors/stats/connectStats").StatsRenderState, import("instantsearch.js/es/connectors/stats/connectStats").StatsConnectorParams>;
        } & {
            toggleRefinement: {
                [attribute: string]: WidgetRenderState<ToggleRefinementRenderState, ToggleRefinementConnectorParams>;
            };
        } & {
            voiceSearch: WidgetRenderState<import("instantsearch.js/es/connectors/voice-search/connectVoiceSearch").VoiceSearchRenderState, import("instantsearch.js/es/connectors/voice-search/connectVoiceSearch").VoiceSearchConnectorParams>;
        } & {
            analytics: WidgetRenderState<Record<string, unknown>, import("instantsearch.js/es/widgets/analytics/analytics").AnalyticsWidgetParams>;
        } & {
            places: WidgetRenderState<Record<string, unknown>, import("instantsearch.js/es/widgets/places/places").PlacesWidgetParams>;
        }>;
        helper: import("algoliasearch-helper").AlgoliaSearchHelper;
        searchMetadata: {
            isSearchStalled: boolean;
        };
        status: import("instantsearch.js").InstantSearch["status"];
        error: import("instantsearch.js").InstantSearch["error"];
        createURL: (nextState: import("algoliasearch-helper").SearchParameters | ((state: Partial<{
            query: string;
        } & {
            configure: import("algoliasearch-helper").PlainSearchParameters;
        } & {
            geoSearch: {
                boundingBox: string;
            };
        } & {
            hierarchicalMenu: {
                [rootAttribute: string]: string[];
            };
        } & {
            hitsPerPage: number;
        } & {
            page: number;
        } & {
            menu: {
                [attribute: string]: string;
            };
        } & {
            numericMenu: {
                [attribute: string]: string;
            };
        } & {
            page: number;
        } & {
            range: {
                [attribute: string]: string;
            };
        } & {
            ratingMenu: {
                [attribute: string]: number | undefined;
            };
        } & {
            refinementList: {
                [attribute: string]: string[];
            };
        } & {
            relevantSort: number;
        } & {
            query: string;
        } & {
            sortBy: string;
        } & {
            toggle: {
                [attribute: string]: boolean;
            };
        } & {
            query: string;
        } & {
            places: {
                query: string;
                position: string;
            };
        }>) => Partial<{
            query: string;
        } & {
            configure: import("algoliasearch-helper").PlainSearchParameters;
        } & {
            geoSearch: {
                boundingBox: string;
            };
        } & {
            hierarchicalMenu: {
                [rootAttribute: string]: string[];
            };
        } & {
            hitsPerPage: number;
        } & {
            page: number;
        } & {
            menu: {
                [attribute: string]: string;
            };
        } & {
            numericMenu: {
                [attribute: string]: string;
            };
        } & {
            page: number;
        } & {
            range: {
                [attribute: string]: string;
            };
        } & {
            ratingMenu: {
                [attribute: string]: number | undefined;
            };
        } & {
            refinementList: {
                [attribute: string]: string[];
            };
        } & {
            relevantSort: number;
        } & {
            query: string;
        } & {
            sortBy: string;
        } & {
            toggle: {
                [attribute: string]: boolean;
            };
        } & {
            query: string;
        } & {
            places: {
                query: string;
                position: string;
            };
        }>)) => string;
    } & {
        results: import("instantsearch.js").RecommendResponse<any>;
    })) => Partial<{
        answers: WidgetRenderState<import("instantsearch.js/es/connectors/answers/connectAnswers").AnswersRenderState, import("instantsearch.js/es/connectors/answers/connectAnswers").AnswersConnectorParams>;
    } & {
        autocomplete: WidgetRenderState<import("instantsearch.js/es/connectors/autocomplete/connectAutocomplete").AutocompleteRenderState, import("instantsearch.js/es/connectors/autocomplete/connectAutocomplete").AutocompleteConnectorParams>;
    } & {
        breadcrumb: {
            [rootAttribute: string]: WidgetRenderState<import("instantsearch.js/es/connectors/breadcrumb/connectBreadcrumb").BreadcrumbRenderState, import("instantsearch.js/es/connectors/breadcrumb/connectBreadcrumb").BreadcrumbConnectorParams>;
        };
    } & {
        chat: WidgetRenderState<import("instantsearch.js/es/connectors/chat/connectChat").ChatRenderState<import("instantsearch.js/es/lib/ai-lite").UIMessage<unknown, import("instantsearch.js/es/lib/ai-lite").UIDataTypes, import("instantsearch.js/es/lib/ai-lite").UITools>>, import("instantsearch.js/es/connectors/chat/connectChat").ChatConnectorParams<import("instantsearch.js/es/lib/ai-lite").UIMessage<unknown, import("instantsearch.js/es/lib/ai-lite").UIDataTypes, import("instantsearch.js/es/lib/ai-lite").UITools>>>;
    } & {
        clearRefinements: WidgetRenderState<import("instantsearch.js/es/connectors/clear-refinements/connectClearRefinements").ClearRefinementsRenderState, import("instantsearch.js/es/connectors/clear-refinements/connectClearRefinements").ClearRefinementsConnectorParams>;
    } & {
        compare: WidgetRenderState<import("instantsearch.js/es/connectors/compare/connectCompare").CompareRenderState, import("instantsearch.js/es/connectors/compare/connectCompare").CompareConnectorParams>;
    } & {
        configure: WidgetRenderState<import("instantsearch.js/es/connectors/configure/connectConfigure").ConfigureRenderState, import("instantsearch.js/es/connectors/configure/connectConfigure").ConfigureConnectorParams>;
    } & {
        currentRefinements: WidgetRenderState<import("instantsearch.js/es/connectors/current-refinements/connectCurrentRefinements").CurrentRefinementsRenderState, import("instantsearch.js/es/connectors/current-refinements/connectCurrentRefinements").CurrentRefinementsConnectorParams>;
    } & {
        feeds: import("instantsearch.js/es/connectors/feeds/connectFeeds").FeedsRenderState;
    } & {
        geoSearch: WidgetRenderState<import("instantsearch.js/es/connectors/geo-search/connectGeoSearch").GeoSearchRenderState<import("instantsearch.js").GeoHit>, import("instantsearch.js/es/connectors/geo-search/connectGeoSearch").GeoSearchConnectorParams<import("instantsearch.js").GeoHit>>;
    } & {
        hierarchicalMenu: {
            [rootAttribute: string]: WidgetRenderState<import("instantsearch.js/es/connectors/hierarchical-menu/connectHierarchicalMenu").HierarchicalMenuRenderState, import("instantsearch.js/es/connectors/hierarchical-menu/connectHierarchicalMenu").HierarchicalMenuConnectorParams>;
        };
    } & {
        hits: WidgetRenderState<import("instantsearch.js/es/connectors/hits/connectHits").HitsRenderState<import("instantsearch.js").BaseHit>, import("instantsearch.js/es/connectors/hits/connectHits").HitsConnectorParams<import("instantsearch.js").BaseHit>>;
    } & {
        hitsPerPage: WidgetRenderState<import("instantsearch.js/es/connectors/hits-per-page/connectHitsPerPage").HitsPerPageRenderState, import("instantsearch.js/es/connectors/hits-per-page/connectHitsPerPage").HitsPerPageConnectorParams>;
    } & {
        infiniteHits: WidgetRenderState<import("instantsearch.js/es/connectors/infinite-hits/connectInfiniteHits").InfiniteHitsRenderState<import("instantsearch.js").BaseHit>, import("instantsearch.js/es/connectors/infinite-hits/connectInfiniteHits").InfiniteHitsConnectorParams<import("instantsearch.js").BaseHit>>;
    } & {
        menu: {
            [attribute: string]: WidgetRenderState<import("instantsearch.js/es/connectors/menu/connectMenu").MenuRenderState, import("instantsearch.js/es/connectors/menu/connectMenu").MenuConnectorParams>;
        };
    } & {
        numericMenu: {
            [attribute: string]: WidgetRenderState<import("instantsearch.js/es/connectors/numeric-menu/connectNumericMenu").NumericMenuRenderState, import("instantsearch.js/es/connectors/numeric-menu/connectNumericMenu").NumericMenuConnectorParams>;
        };
    } & {
        pagination: WidgetRenderState<import("instantsearch.js/es/connectors/pagination/connectPagination").PaginationRenderState, import("instantsearch.js/es/connectors/pagination/connectPagination").PaginationConnectorParams>;
    } & {
        poweredBy: WidgetRenderState<import("instantsearch.js/es/connectors/powered-by/connectPoweredBy").PoweredByRenderState, import("instantsearch.js/es/connectors/powered-by/connectPoweredBy").PoweredByConnectorParams>;
    } & {
        queryRules: WidgetRenderState<import("instantsearch.js/es/connectors/query-rules/connectQueryRules").QueryRulesRenderState, import("instantsearch.js/es/connectors/query-rules/connectQueryRules").QueryRulesConnectorParams>;
    } & {
        range: {
            [attribute: string]: WidgetRenderState<import("instantsearch.js/es/connectors/range/connectRange").RangeRenderState, import("instantsearch.js/es/connectors/range/connectRange").RangeConnectorParams>;
        };
    } & {
        ratingMenu: {
            [attribute: string]: WidgetRenderState<import("instantsearch.js/es/connectors/rating-menu/connectRatingMenu").RatingMenuRenderState, import("instantsearch.js/es/connectors/rating-menu/connectRatingMenu").RatingMenuConnectorParams>;
        };
    } & {
        refinementList: {
            [attribute: string]: WidgetRenderState<import("instantsearch.js/es/connectors/refinement-list/connectRefinementList").RefinementListRenderState, import("instantsearch.js/es/connectors/refinement-list/connectRefinementList").RefinementListConnectorParams>;
        };
    } & {
        relevantSort: WidgetRenderState<import("instantsearch.js/es/connectors/relevant-sort/connectRelevantSort").RelevantSortRenderState, import("instantsearch.js/es/connectors/relevant-sort/connectRelevantSort").RelevantSortConnectorParams>;
    } & {
        searchBox: WidgetRenderState<import("instantsearch.js/es/connectors/search-box/connectSearchBox").SearchBoxRenderState, import("instantsearch.js/es/connectors/search-box/connectSearchBox").SearchBoxConnectorParams>;
    } & {
        sortBy: WidgetRenderState<import("instantsearch.js/es/connectors/sort-by/connectSortBy").SortByRenderState, import("instantsearch.js/es/connectors/sort-by/connectSortBy").SortByConnectorParams>;
    } & {
        stats: WidgetRenderState<import("instantsearch.js/es/connectors/stats/connectStats").StatsRenderState, import("instantsearch.js/es/connectors/stats/connectStats").StatsConnectorParams>;
    } & {
        toggleRefinement: {
            [attribute: string]: WidgetRenderState<ToggleRefinementRenderState, ToggleRefinementConnectorParams>;
        };
    } & {
        voiceSearch: WidgetRenderState<import("instantsearch.js/es/connectors/voice-search/connectVoiceSearch").VoiceSearchRenderState, import("instantsearch.js/es/connectors/voice-search/connectVoiceSearch").VoiceSearchConnectorParams>;
    } & {
        analytics: WidgetRenderState<Record<string, unknown>, import("instantsearch.js/es/widgets/analytics/analytics").AnalyticsWidgetParams>;
    } & {
        places: WidgetRenderState<Record<string, unknown>, import("instantsearch.js/es/widgets/places/places").PlacesWidgetParams>;
    }> & {
        toggleRefinement: {
            [attribute: string]: WidgetRenderState<ToggleRefinementRenderState, ToggleRefinementConnectorParams>;
        };
    });
    dependsOn: "recommend";
    $$id?: number;
    getWidgetParameters: (state: import("algoliasearch-helper").RecommendParameters, widgetParametersOptions: {
        uiState: {
            toggle?: {
                [attribute: string]: boolean;
            } | undefined;
            query?: string | undefined;
            configure?: import("algoliasearch-helper").PlainSearchParameters | undefined;
            geoSearch?: {
                boundingBox: string;
            } | undefined;
            hierarchicalMenu?: {
                [rootAttribute: string]: string[];
            } | undefined;
            hitsPerPage?: number | undefined;
            page?: number | undefined;
            menu?: {
                [attribute: string]: string;
            } | undefined;
            numericMenu?: {
                [attribute: string]: string;
            } | undefined;
            range?: {
                [attribute: string]: string;
            } | undefined;
            ratingMenu?: {
                [attribute: string]: number | undefined;
            } | undefined;
            refinementList?: {
                [attribute: string]: string[];
            } | undefined;
            relevantSort?: number | undefined;
            sortBy?: string | undefined;
            places?: {
                query: string;
                position: string;
            } | undefined;
        };
    }) => import("algoliasearch-helper").RecommendParameters;
};
