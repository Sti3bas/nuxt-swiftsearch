import type { CurrentRefinementsConnectorParams, CurrentRefinementsRenderState } from "instantsearch.js/es/connectors/current-refinements/connectCurrentRefinements";
export declare const useAisCurrentRefinements: (widgetParams: CurrentRefinementsConnectorParams, widgetId?: string) => {
    $$widgetParams: CurrentRefinementsConnectorParams;
    $$widgetId: string;
    $$setIndexScope: (scope: string) => void;
    parent?: import("instantsearch.js").IndexWidget | undefined;
    $$type: "ais.currentRefinements";
    init?: ((options: import("instantsearch.js").InitOptions) => void) | undefined;
    shouldRender?: ((options: import("instantsearch.js").ShouldRenderOptions) => boolean) | undefined;
    render?: ((options: import("instantsearch.js").RenderOptions) => void) | undefined;
    dispose?: ((options: import("instantsearch.js").DisposeOptions) => import("algoliasearch-helper").SearchParameters | import("algoliasearch-helper").RecommendParameters | void) | undefined;
    $$widgetType?: string | undefined;
    getWidgetUiState?: ((uiState: {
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
        toggle?: {
            [attribute: string]: boolean;
        } | undefined;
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
    }>>) | undefined;
    getWidgetState?: ((uiState: {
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
        toggle?: {
            [attribute: string]: boolean;
        } | undefined;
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
    }>>) | undefined;
    getWidgetSearchParameters?: ((state: import("algoliasearch-helper").SearchParameters, widgetSearchParametersOptions: {
        uiState: {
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
            toggle?: {
                [attribute: string]: boolean;
            } | undefined;
            places?: {
                query: string;
                position: string;
            } | undefined;
        };
    }) => import("algoliasearch-helper").SearchParameters) | undefined;
    getWidgetRenderState: (renderOptions: import("instantsearch.js").InitOptions | import("instantsearch.js").RenderOptions) => {
        items: import("instantsearch.js/es/connectors/current-refinements/connectCurrentRefinements").CurrentRefinementsConnectorParamsItem[];
        canRefine: boolean;
        refine: (refinement: import("instantsearch.js/es/connectors/current-refinements/connectCurrentRefinements").CurrentRefinementsConnectorParamsRefinement) => void;
        createURL: import("instantsearch.js").CreateURL<import("instantsearch.js/es/connectors/current-refinements/connectCurrentRefinements").CurrentRefinementsConnectorParamsRefinement>;
        widgetParams: CurrentRefinementsConnectorParams & object;
    };
    getRenderState: (renderState: {
        answers?: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/answers/connectAnswers").AnswersRenderState, import("instantsearch.js/es/connectors/answers/connectAnswers").AnswersConnectorParams> | undefined;
        autocomplete?: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/autocomplete/connectAutocomplete").AutocompleteRenderState, import("instantsearch.js/es/connectors/autocomplete/connectAutocomplete").AutocompleteConnectorParams> | undefined;
        breadcrumb?: {
            [rootAttribute: string]: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/breadcrumb/connectBreadcrumb").BreadcrumbRenderState, import("instantsearch.js/es/connectors/breadcrumb/connectBreadcrumb").BreadcrumbConnectorParams>;
        } | undefined;
        chat?: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/chat/connectChat").ChatRenderState<import("instantsearch.js/es/lib/ai-lite").UIMessage<unknown, import("instantsearch.js/es/lib/ai-lite").UIDataTypes, import("instantsearch.js/es/lib/ai-lite").UITools>>, import("instantsearch.js/es/connectors/chat/connectChat").ChatConnectorParams<import("instantsearch.js/es/lib/ai-lite").UIMessage<unknown, import("instantsearch.js/es/lib/ai-lite").UIDataTypes, import("instantsearch.js/es/lib/ai-lite").UITools>>> | undefined;
        clearRefinements?: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/clear-refinements/connectClearRefinements").ClearRefinementsRenderState, import("instantsearch.js/es/connectors/clear-refinements/connectClearRefinements").ClearRefinementsConnectorParams> | undefined;
        compare?: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/compare/connectCompare").CompareRenderState, import("instantsearch.js/es/connectors/compare/connectCompare").CompareConnectorParams> | undefined;
        configure?: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/configure/connectConfigure").ConfigureRenderState, import("instantsearch.js/es/connectors/configure/connectConfigure").ConfigureConnectorParams> | undefined;
        currentRefinements?: import("instantsearch.js").WidgetRenderState<CurrentRefinementsRenderState, CurrentRefinementsConnectorParams> | undefined;
        feeds?: import("instantsearch.js/es/connectors/feeds/connectFeeds").FeedsRenderState | undefined;
        geoSearch?: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/geo-search/connectGeoSearch").GeoSearchRenderState<import("instantsearch.js").GeoHit>, import("instantsearch.js/es/connectors/geo-search/connectGeoSearch").GeoSearchConnectorParams<import("instantsearch.js").GeoHit>> | undefined;
        hierarchicalMenu?: {
            [rootAttribute: string]: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/hierarchical-menu/connectHierarchicalMenu").HierarchicalMenuRenderState, import("instantsearch.js/es/connectors/hierarchical-menu/connectHierarchicalMenu").HierarchicalMenuConnectorParams>;
        } | undefined;
        hits?: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/hits/connectHits").HitsRenderState<import("instantsearch.js").BaseHit>, import("instantsearch.js/es/connectors/hits/connectHits").HitsConnectorParams<import("instantsearch.js").BaseHit>> | undefined;
        hitsPerPage?: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/hits-per-page/connectHitsPerPage").HitsPerPageRenderState, import("instantsearch.js/es/connectors/hits-per-page/connectHitsPerPage").HitsPerPageConnectorParams> | undefined;
        infiniteHits?: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/infinite-hits/connectInfiniteHits").InfiniteHitsRenderState<import("instantsearch.js").BaseHit>, import("instantsearch.js/es/connectors/infinite-hits/connectInfiniteHits").InfiniteHitsConnectorParams<import("instantsearch.js").BaseHit>> | undefined;
        menu?: {
            [attribute: string]: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/menu/connectMenu").MenuRenderState, import("instantsearch.js/es/connectors/menu/connectMenu").MenuConnectorParams>;
        } | undefined;
        numericMenu?: {
            [attribute: string]: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/numeric-menu/connectNumericMenu").NumericMenuRenderState, import("instantsearch.js/es/connectors/numeric-menu/connectNumericMenu").NumericMenuConnectorParams>;
        } | undefined;
        pagination?: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/pagination/connectPagination").PaginationRenderState, import("instantsearch.js/es/connectors/pagination/connectPagination").PaginationConnectorParams> | undefined;
        poweredBy?: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/powered-by/connectPoweredBy").PoweredByRenderState, import("instantsearch.js/es/connectors/powered-by/connectPoweredBy").PoweredByConnectorParams> | undefined;
        queryRules?: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/query-rules/connectQueryRules").QueryRulesRenderState, import("instantsearch.js/es/connectors/query-rules/connectQueryRules").QueryRulesConnectorParams> | undefined;
        range?: {
            [attribute: string]: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/range/connectRange").RangeRenderState, import("instantsearch.js/es/connectors/range/connectRange").RangeConnectorParams>;
        } | undefined;
        ratingMenu?: {
            [attribute: string]: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/rating-menu/connectRatingMenu").RatingMenuRenderState, import("instantsearch.js/es/connectors/rating-menu/connectRatingMenu").RatingMenuConnectorParams>;
        } | undefined;
        refinementList?: {
            [attribute: string]: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/refinement-list/connectRefinementList").RefinementListRenderState, import("instantsearch.js/es/connectors/refinement-list/connectRefinementList").RefinementListConnectorParams>;
        } | undefined;
        relevantSort?: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/relevant-sort/connectRelevantSort").RelevantSortRenderState, import("instantsearch.js/es/connectors/relevant-sort/connectRelevantSort").RelevantSortConnectorParams> | undefined;
        searchBox?: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/search-box/connectSearchBox").SearchBoxRenderState, import("instantsearch.js/es/connectors/search-box/connectSearchBox").SearchBoxConnectorParams> | undefined;
        sortBy?: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/sort-by/connectSortBy").SortByRenderState, import("instantsearch.js/es/connectors/sort-by/connectSortBy").SortByConnectorParams> | undefined;
        stats?: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/stats/connectStats").StatsRenderState, import("instantsearch.js/es/connectors/stats/connectStats").StatsConnectorParams> | undefined;
        toggleRefinement?: {
            [attribute: string]: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/toggle-refinement/connectToggleRefinement").ToggleRefinementRenderState, import("instantsearch.js/es/connectors/toggle-refinement/connectToggleRefinement").ToggleRefinementConnectorParams>;
        } | undefined;
        voiceSearch?: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/voice-search/connectVoiceSearch").VoiceSearchRenderState, import("instantsearch.js/es/connectors/voice-search/connectVoiceSearch").VoiceSearchConnectorParams> | undefined;
        analytics?: import("instantsearch.js").WidgetRenderState<Record<string, unknown>, import("instantsearch.js/es/widgets/analytics/analytics").AnalyticsWidgetParams> | undefined;
        places?: import("instantsearch.js").WidgetRenderState<Record<string, unknown>, any> | undefined;
    }, renderOptions: import("instantsearch.js").InitOptions | import("instantsearch.js").RenderOptions) => Partial<{
        answers: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/answers/connectAnswers").AnswersRenderState, import("instantsearch.js/es/connectors/answers/connectAnswers").AnswersConnectorParams>;
    } & {
        autocomplete: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/autocomplete/connectAutocomplete").AutocompleteRenderState, import("instantsearch.js/es/connectors/autocomplete/connectAutocomplete").AutocompleteConnectorParams>;
    } & {
        breadcrumb: {
            [rootAttribute: string]: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/breadcrumb/connectBreadcrumb").BreadcrumbRenderState, import("instantsearch.js/es/connectors/breadcrumb/connectBreadcrumb").BreadcrumbConnectorParams>;
        };
    } & {
        chat: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/chat/connectChat").ChatRenderState<import("instantsearch.js/es/lib/ai-lite").UIMessage<unknown, import("instantsearch.js/es/lib/ai-lite").UIDataTypes, import("instantsearch.js/es/lib/ai-lite").UITools>>, import("instantsearch.js/es/connectors/chat/connectChat").ChatConnectorParams<import("instantsearch.js/es/lib/ai-lite").UIMessage<unknown, import("instantsearch.js/es/lib/ai-lite").UIDataTypes, import("instantsearch.js/es/lib/ai-lite").UITools>>>;
    } & {
        clearRefinements: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/clear-refinements/connectClearRefinements").ClearRefinementsRenderState, import("instantsearch.js/es/connectors/clear-refinements/connectClearRefinements").ClearRefinementsConnectorParams>;
    } & {
        compare: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/compare/connectCompare").CompareRenderState, import("instantsearch.js/es/connectors/compare/connectCompare").CompareConnectorParams>;
    } & {
        configure: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/configure/connectConfigure").ConfigureRenderState, import("instantsearch.js/es/connectors/configure/connectConfigure").ConfigureConnectorParams>;
    } & {
        currentRefinements: import("instantsearch.js").WidgetRenderState<CurrentRefinementsRenderState, CurrentRefinementsConnectorParams>;
    } & {
        feeds: import("instantsearch.js/es/connectors/feeds/connectFeeds").FeedsRenderState;
    } & {
        geoSearch: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/geo-search/connectGeoSearch").GeoSearchRenderState<import("instantsearch.js").GeoHit>, import("instantsearch.js/es/connectors/geo-search/connectGeoSearch").GeoSearchConnectorParams<import("instantsearch.js").GeoHit>>;
    } & {
        hierarchicalMenu: {
            [rootAttribute: string]: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/hierarchical-menu/connectHierarchicalMenu").HierarchicalMenuRenderState, import("instantsearch.js/es/connectors/hierarchical-menu/connectHierarchicalMenu").HierarchicalMenuConnectorParams>;
        };
    } & {
        hits: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/hits/connectHits").HitsRenderState<import("instantsearch.js").BaseHit>, import("instantsearch.js/es/connectors/hits/connectHits").HitsConnectorParams<import("instantsearch.js").BaseHit>>;
    } & {
        hitsPerPage: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/hits-per-page/connectHitsPerPage").HitsPerPageRenderState, import("instantsearch.js/es/connectors/hits-per-page/connectHitsPerPage").HitsPerPageConnectorParams>;
    } & {
        infiniteHits: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/infinite-hits/connectInfiniteHits").InfiniteHitsRenderState<import("instantsearch.js").BaseHit>, import("instantsearch.js/es/connectors/infinite-hits/connectInfiniteHits").InfiniteHitsConnectorParams<import("instantsearch.js").BaseHit>>;
    } & {
        menu: {
            [attribute: string]: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/menu/connectMenu").MenuRenderState, import("instantsearch.js/es/connectors/menu/connectMenu").MenuConnectorParams>;
        };
    } & {
        numericMenu: {
            [attribute: string]: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/numeric-menu/connectNumericMenu").NumericMenuRenderState, import("instantsearch.js/es/connectors/numeric-menu/connectNumericMenu").NumericMenuConnectorParams>;
        };
    } & {
        pagination: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/pagination/connectPagination").PaginationRenderState, import("instantsearch.js/es/connectors/pagination/connectPagination").PaginationConnectorParams>;
    } & {
        poweredBy: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/powered-by/connectPoweredBy").PoweredByRenderState, import("instantsearch.js/es/connectors/powered-by/connectPoweredBy").PoweredByConnectorParams>;
    } & {
        queryRules: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/query-rules/connectQueryRules").QueryRulesRenderState, import("instantsearch.js/es/connectors/query-rules/connectQueryRules").QueryRulesConnectorParams>;
    } & {
        range: {
            [attribute: string]: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/range/connectRange").RangeRenderState, import("instantsearch.js/es/connectors/range/connectRange").RangeConnectorParams>;
        };
    } & {
        ratingMenu: {
            [attribute: string]: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/rating-menu/connectRatingMenu").RatingMenuRenderState, import("instantsearch.js/es/connectors/rating-menu/connectRatingMenu").RatingMenuConnectorParams>;
        };
    } & {
        refinementList: {
            [attribute: string]: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/refinement-list/connectRefinementList").RefinementListRenderState, import("instantsearch.js/es/connectors/refinement-list/connectRefinementList").RefinementListConnectorParams>;
        };
    } & {
        relevantSort: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/relevant-sort/connectRelevantSort").RelevantSortRenderState, import("instantsearch.js/es/connectors/relevant-sort/connectRelevantSort").RelevantSortConnectorParams>;
    } & {
        searchBox: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/search-box/connectSearchBox").SearchBoxRenderState, import("instantsearch.js/es/connectors/search-box/connectSearchBox").SearchBoxConnectorParams>;
    } & {
        sortBy: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/sort-by/connectSortBy").SortByRenderState, import("instantsearch.js/es/connectors/sort-by/connectSortBy").SortByConnectorParams>;
    } & {
        stats: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/stats/connectStats").StatsRenderState, import("instantsearch.js/es/connectors/stats/connectStats").StatsConnectorParams>;
    } & {
        toggleRefinement: {
            [attribute: string]: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/toggle-refinement/connectToggleRefinement").ToggleRefinementRenderState, import("instantsearch.js/es/connectors/toggle-refinement/connectToggleRefinement").ToggleRefinementConnectorParams>;
        };
    } & {
        voiceSearch: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/voice-search/connectVoiceSearch").VoiceSearchRenderState, import("instantsearch.js/es/connectors/voice-search/connectVoiceSearch").VoiceSearchConnectorParams>;
    } & {
        analytics: import("instantsearch.js").WidgetRenderState<Record<string, unknown>, import("instantsearch.js/es/widgets/analytics/analytics").AnalyticsWidgetParams>;
    } & {
        places: import("instantsearch.js").WidgetRenderState<Record<string, unknown>, import("instantsearch.js/es/widgets/places/places").PlacesWidgetParams>;
    }> & {
        currentRefinements: import("instantsearch.js").WidgetRenderState<CurrentRefinementsRenderState, CurrentRefinementsConnectorParams>;
    };
    dependsOn?: "search" | "none";
    getWidgetParameters?: ((state: import("algoliasearch-helper").SearchParameters, widgetParametersOptions: {
        uiState: {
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
            toggle?: {
                [attribute: string]: boolean;
            } | undefined;
            places?: {
                query: string;
                position: string;
            } | undefined;
        };
    }) => import("algoliasearch-helper").SearchParameters) | undefined;
} | {
    $$widgetParams: CurrentRefinementsConnectorParams;
    $$widgetId: string;
    $$setIndexScope: (scope: string) => void;
    parent?: import("instantsearch.js").IndexWidget | undefined;
    $$type: "ais.currentRefinements";
    init?: ((options: import("instantsearch.js").InitOptions) => void) | undefined;
    shouldRender?: ((options: import("instantsearch.js").ShouldRenderOptions) => boolean) | undefined;
    render?: ((options: import("instantsearch.js").RenderOptions) => void) | undefined;
    dispose?: ((options: import("instantsearch.js").DisposeOptions) => import("algoliasearch-helper").SearchParameters | import("algoliasearch-helper").RecommendParameters | void) | undefined;
    $$widgetType?: string | undefined;
    getWidgetUiState?: ((uiState: {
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
        toggle?: {
            [attribute: string]: boolean;
        } | undefined;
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
    }>>) | undefined;
    getWidgetState?: ((uiState: {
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
        toggle?: {
            [attribute: string]: boolean;
        } | undefined;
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
    }>>) | undefined;
    getWidgetSearchParameters?: ((state: import("algoliasearch-helper").SearchParameters, widgetSearchParametersOptions: {
        uiState: {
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
            toggle?: {
                [attribute: string]: boolean;
            } | undefined;
            places?: {
                query: string;
                position: string;
            } | undefined;
        };
    }) => import("algoliasearch-helper").SearchParameters) | undefined;
    getWidgetRenderState: ((renderOptions: import("instantsearch.js").InitOptions | import("instantsearch.js").RenderOptions) => {
        items: import("instantsearch.js/es/connectors/current-refinements/connectCurrentRefinements").CurrentRefinementsConnectorParamsItem[];
        canRefine: boolean;
        refine: (refinement: import("instantsearch.js/es/connectors/current-refinements/connectCurrentRefinements").CurrentRefinementsConnectorParamsRefinement) => void;
        createURL: import("instantsearch.js").CreateURL<import("instantsearch.js/es/connectors/current-refinements/connectCurrentRefinements").CurrentRefinementsConnectorParamsRefinement>;
        widgetParams: CurrentRefinementsConnectorParams & object;
    }) & ((renderOptions: import("instantsearch.js").InitOptions | ({
        instantSearchInstance: import("instantsearch.js").InstantSearch;
        parent: import("instantsearch.js").IndexWidget;
        templatesConfig: Record<string, unknown>;
        scopedResults: import("instantsearch.js").ScopedResult[];
        state: import("algoliasearch-helper").SearchParameters;
        renderState: Partial<{
            answers: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/answers/connectAnswers").AnswersRenderState, import("instantsearch.js/es/connectors/answers/connectAnswers").AnswersConnectorParams>;
        } & {
            autocomplete: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/autocomplete/connectAutocomplete").AutocompleteRenderState, import("instantsearch.js/es/connectors/autocomplete/connectAutocomplete").AutocompleteConnectorParams>;
        } & {
            breadcrumb: {
                [rootAttribute: string]: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/breadcrumb/connectBreadcrumb").BreadcrumbRenderState, import("instantsearch.js/es/connectors/breadcrumb/connectBreadcrumb").BreadcrumbConnectorParams>;
            };
        } & {
            chat: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/chat/connectChat").ChatRenderState<import("instantsearch.js/es/lib/ai-lite").UIMessage<unknown, import("instantsearch.js/es/lib/ai-lite").UIDataTypes, import("instantsearch.js/es/lib/ai-lite").UITools>>, import("instantsearch.js/es/connectors/chat/connectChat").ChatConnectorParams<import("instantsearch.js/es/lib/ai-lite").UIMessage<unknown, import("instantsearch.js/es/lib/ai-lite").UIDataTypes, import("instantsearch.js/es/lib/ai-lite").UITools>>>;
        } & {
            clearRefinements: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/clear-refinements/connectClearRefinements").ClearRefinementsRenderState, import("instantsearch.js/es/connectors/clear-refinements/connectClearRefinements").ClearRefinementsConnectorParams>;
        } & {
            compare: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/compare/connectCompare").CompareRenderState, import("instantsearch.js/es/connectors/compare/connectCompare").CompareConnectorParams>;
        } & {
            configure: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/configure/connectConfigure").ConfigureRenderState, import("instantsearch.js/es/connectors/configure/connectConfigure").ConfigureConnectorParams>;
        } & {
            currentRefinements: import("instantsearch.js").WidgetRenderState<CurrentRefinementsRenderState, CurrentRefinementsConnectorParams>;
        } & {
            feeds: import("instantsearch.js/es/connectors/feeds/connectFeeds").FeedsRenderState;
        } & {
            geoSearch: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/geo-search/connectGeoSearch").GeoSearchRenderState<import("instantsearch.js").GeoHit>, import("instantsearch.js/es/connectors/geo-search/connectGeoSearch").GeoSearchConnectorParams<import("instantsearch.js").GeoHit>>;
        } & {
            hierarchicalMenu: {
                [rootAttribute: string]: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/hierarchical-menu/connectHierarchicalMenu").HierarchicalMenuRenderState, import("instantsearch.js/es/connectors/hierarchical-menu/connectHierarchicalMenu").HierarchicalMenuConnectorParams>;
            };
        } & {
            hits: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/hits/connectHits").HitsRenderState<import("instantsearch.js").BaseHit>, import("instantsearch.js/es/connectors/hits/connectHits").HitsConnectorParams<import("instantsearch.js").BaseHit>>;
        } & {
            hitsPerPage: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/hits-per-page/connectHitsPerPage").HitsPerPageRenderState, import("instantsearch.js/es/connectors/hits-per-page/connectHitsPerPage").HitsPerPageConnectorParams>;
        } & {
            infiniteHits: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/infinite-hits/connectInfiniteHits").InfiniteHitsRenderState<import("instantsearch.js").BaseHit>, import("instantsearch.js/es/connectors/infinite-hits/connectInfiniteHits").InfiniteHitsConnectorParams<import("instantsearch.js").BaseHit>>;
        } & {
            menu: {
                [attribute: string]: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/menu/connectMenu").MenuRenderState, import("instantsearch.js/es/connectors/menu/connectMenu").MenuConnectorParams>;
            };
        } & {
            numericMenu: {
                [attribute: string]: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/numeric-menu/connectNumericMenu").NumericMenuRenderState, import("instantsearch.js/es/connectors/numeric-menu/connectNumericMenu").NumericMenuConnectorParams>;
            };
        } & {
            pagination: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/pagination/connectPagination").PaginationRenderState, import("instantsearch.js/es/connectors/pagination/connectPagination").PaginationConnectorParams>;
        } & {
            poweredBy: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/powered-by/connectPoweredBy").PoweredByRenderState, import("instantsearch.js/es/connectors/powered-by/connectPoweredBy").PoweredByConnectorParams>;
        } & {
            queryRules: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/query-rules/connectQueryRules").QueryRulesRenderState, import("instantsearch.js/es/connectors/query-rules/connectQueryRules").QueryRulesConnectorParams>;
        } & {
            range: {
                [attribute: string]: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/range/connectRange").RangeRenderState, import("instantsearch.js/es/connectors/range/connectRange").RangeConnectorParams>;
            };
        } & {
            ratingMenu: {
                [attribute: string]: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/rating-menu/connectRatingMenu").RatingMenuRenderState, import("instantsearch.js/es/connectors/rating-menu/connectRatingMenu").RatingMenuConnectorParams>;
            };
        } & {
            refinementList: {
                [attribute: string]: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/refinement-list/connectRefinementList").RefinementListRenderState, import("instantsearch.js/es/connectors/refinement-list/connectRefinementList").RefinementListConnectorParams>;
            };
        } & {
            relevantSort: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/relevant-sort/connectRelevantSort").RelevantSortRenderState, import("instantsearch.js/es/connectors/relevant-sort/connectRelevantSort").RelevantSortConnectorParams>;
        } & {
            searchBox: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/search-box/connectSearchBox").SearchBoxRenderState, import("instantsearch.js/es/connectors/search-box/connectSearchBox").SearchBoxConnectorParams>;
        } & {
            sortBy: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/sort-by/connectSortBy").SortByRenderState, import("instantsearch.js/es/connectors/sort-by/connectSortBy").SortByConnectorParams>;
        } & {
            stats: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/stats/connectStats").StatsRenderState, import("instantsearch.js/es/connectors/stats/connectStats").StatsConnectorParams>;
        } & {
            toggleRefinement: {
                [attribute: string]: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/toggle-refinement/connectToggleRefinement").ToggleRefinementRenderState, import("instantsearch.js/es/connectors/toggle-refinement/connectToggleRefinement").ToggleRefinementConnectorParams>;
            };
        } & {
            voiceSearch: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/voice-search/connectVoiceSearch").VoiceSearchRenderState, import("instantsearch.js/es/connectors/voice-search/connectVoiceSearch").VoiceSearchConnectorParams>;
        } & {
            analytics: import("instantsearch.js").WidgetRenderState<Record<string, unknown>, import("instantsearch.js/es/widgets/analytics/analytics").AnalyticsWidgetParams>;
        } & {
            places: import("instantsearch.js").WidgetRenderState<Record<string, unknown>, import("instantsearch.js/es/widgets/places/places").PlacesWidgetParams>;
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
        items: import("instantsearch.js/es/connectors/current-refinements/connectCurrentRefinements").CurrentRefinementsConnectorParamsItem[];
        canRefine: boolean;
        refine: (refinement: import("instantsearch.js/es/connectors/current-refinements/connectCurrentRefinements").CurrentRefinementsConnectorParamsRefinement) => void;
        createURL: import("instantsearch.js").CreateURL<import("instantsearch.js/es/connectors/current-refinements/connectCurrentRefinements").CurrentRefinementsConnectorParamsRefinement>;
        widgetParams: CurrentRefinementsConnectorParams & object;
    });
    getRenderState: ((renderState: {
        answers?: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/answers/connectAnswers").AnswersRenderState, import("instantsearch.js/es/connectors/answers/connectAnswers").AnswersConnectorParams> | undefined;
        autocomplete?: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/autocomplete/connectAutocomplete").AutocompleteRenderState, import("instantsearch.js/es/connectors/autocomplete/connectAutocomplete").AutocompleteConnectorParams> | undefined;
        breadcrumb?: {
            [rootAttribute: string]: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/breadcrumb/connectBreadcrumb").BreadcrumbRenderState, import("instantsearch.js/es/connectors/breadcrumb/connectBreadcrumb").BreadcrumbConnectorParams>;
        } | undefined;
        chat?: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/chat/connectChat").ChatRenderState<import("instantsearch.js/es/lib/ai-lite").UIMessage<unknown, import("instantsearch.js/es/lib/ai-lite").UIDataTypes, import("instantsearch.js/es/lib/ai-lite").UITools>>, import("instantsearch.js/es/connectors/chat/connectChat").ChatConnectorParams<import("instantsearch.js/es/lib/ai-lite").UIMessage<unknown, import("instantsearch.js/es/lib/ai-lite").UIDataTypes, import("instantsearch.js/es/lib/ai-lite").UITools>>> | undefined;
        clearRefinements?: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/clear-refinements/connectClearRefinements").ClearRefinementsRenderState, import("instantsearch.js/es/connectors/clear-refinements/connectClearRefinements").ClearRefinementsConnectorParams> | undefined;
        compare?: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/compare/connectCompare").CompareRenderState, import("instantsearch.js/es/connectors/compare/connectCompare").CompareConnectorParams> | undefined;
        configure?: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/configure/connectConfigure").ConfigureRenderState, import("instantsearch.js/es/connectors/configure/connectConfigure").ConfigureConnectorParams> | undefined;
        currentRefinements?: import("instantsearch.js").WidgetRenderState<CurrentRefinementsRenderState, CurrentRefinementsConnectorParams> | undefined;
        feeds?: import("instantsearch.js/es/connectors/feeds/connectFeeds").FeedsRenderState | undefined;
        geoSearch?: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/geo-search/connectGeoSearch").GeoSearchRenderState<import("instantsearch.js").GeoHit>, import("instantsearch.js/es/connectors/geo-search/connectGeoSearch").GeoSearchConnectorParams<import("instantsearch.js").GeoHit>> | undefined;
        hierarchicalMenu?: {
            [rootAttribute: string]: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/hierarchical-menu/connectHierarchicalMenu").HierarchicalMenuRenderState, import("instantsearch.js/es/connectors/hierarchical-menu/connectHierarchicalMenu").HierarchicalMenuConnectorParams>;
        } | undefined;
        hits?: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/hits/connectHits").HitsRenderState<import("instantsearch.js").BaseHit>, import("instantsearch.js/es/connectors/hits/connectHits").HitsConnectorParams<import("instantsearch.js").BaseHit>> | undefined;
        hitsPerPage?: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/hits-per-page/connectHitsPerPage").HitsPerPageRenderState, import("instantsearch.js/es/connectors/hits-per-page/connectHitsPerPage").HitsPerPageConnectorParams> | undefined;
        infiniteHits?: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/infinite-hits/connectInfiniteHits").InfiniteHitsRenderState<import("instantsearch.js").BaseHit>, import("instantsearch.js/es/connectors/infinite-hits/connectInfiniteHits").InfiniteHitsConnectorParams<import("instantsearch.js").BaseHit>> | undefined;
        menu?: {
            [attribute: string]: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/menu/connectMenu").MenuRenderState, import("instantsearch.js/es/connectors/menu/connectMenu").MenuConnectorParams>;
        } | undefined;
        numericMenu?: {
            [attribute: string]: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/numeric-menu/connectNumericMenu").NumericMenuRenderState, import("instantsearch.js/es/connectors/numeric-menu/connectNumericMenu").NumericMenuConnectorParams>;
        } | undefined;
        pagination?: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/pagination/connectPagination").PaginationRenderState, import("instantsearch.js/es/connectors/pagination/connectPagination").PaginationConnectorParams> | undefined;
        poweredBy?: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/powered-by/connectPoweredBy").PoweredByRenderState, import("instantsearch.js/es/connectors/powered-by/connectPoweredBy").PoweredByConnectorParams> | undefined;
        queryRules?: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/query-rules/connectQueryRules").QueryRulesRenderState, import("instantsearch.js/es/connectors/query-rules/connectQueryRules").QueryRulesConnectorParams> | undefined;
        range?: {
            [attribute: string]: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/range/connectRange").RangeRenderState, import("instantsearch.js/es/connectors/range/connectRange").RangeConnectorParams>;
        } | undefined;
        ratingMenu?: {
            [attribute: string]: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/rating-menu/connectRatingMenu").RatingMenuRenderState, import("instantsearch.js/es/connectors/rating-menu/connectRatingMenu").RatingMenuConnectorParams>;
        } | undefined;
        refinementList?: {
            [attribute: string]: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/refinement-list/connectRefinementList").RefinementListRenderState, import("instantsearch.js/es/connectors/refinement-list/connectRefinementList").RefinementListConnectorParams>;
        } | undefined;
        relevantSort?: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/relevant-sort/connectRelevantSort").RelevantSortRenderState, import("instantsearch.js/es/connectors/relevant-sort/connectRelevantSort").RelevantSortConnectorParams> | undefined;
        searchBox?: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/search-box/connectSearchBox").SearchBoxRenderState, import("instantsearch.js/es/connectors/search-box/connectSearchBox").SearchBoxConnectorParams> | undefined;
        sortBy?: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/sort-by/connectSortBy").SortByRenderState, import("instantsearch.js/es/connectors/sort-by/connectSortBy").SortByConnectorParams> | undefined;
        stats?: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/stats/connectStats").StatsRenderState, import("instantsearch.js/es/connectors/stats/connectStats").StatsConnectorParams> | undefined;
        toggleRefinement?: {
            [attribute: string]: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/toggle-refinement/connectToggleRefinement").ToggleRefinementRenderState, import("instantsearch.js/es/connectors/toggle-refinement/connectToggleRefinement").ToggleRefinementConnectorParams>;
        } | undefined;
        voiceSearch?: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/voice-search/connectVoiceSearch").VoiceSearchRenderState, import("instantsearch.js/es/connectors/voice-search/connectVoiceSearch").VoiceSearchConnectorParams> | undefined;
        analytics?: import("instantsearch.js").WidgetRenderState<Record<string, unknown>, import("instantsearch.js/es/widgets/analytics/analytics").AnalyticsWidgetParams> | undefined;
        places?: import("instantsearch.js").WidgetRenderState<Record<string, unknown>, any> | undefined;
    }, renderOptions: import("instantsearch.js").InitOptions | import("instantsearch.js").RenderOptions) => Partial<{
        answers: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/answers/connectAnswers").AnswersRenderState, import("instantsearch.js/es/connectors/answers/connectAnswers").AnswersConnectorParams>;
    } & {
        autocomplete: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/autocomplete/connectAutocomplete").AutocompleteRenderState, import("instantsearch.js/es/connectors/autocomplete/connectAutocomplete").AutocompleteConnectorParams>;
    } & {
        breadcrumb: {
            [rootAttribute: string]: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/breadcrumb/connectBreadcrumb").BreadcrumbRenderState, import("instantsearch.js/es/connectors/breadcrumb/connectBreadcrumb").BreadcrumbConnectorParams>;
        };
    } & {
        chat: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/chat/connectChat").ChatRenderState<import("instantsearch.js/es/lib/ai-lite").UIMessage<unknown, import("instantsearch.js/es/lib/ai-lite").UIDataTypes, import("instantsearch.js/es/lib/ai-lite").UITools>>, import("instantsearch.js/es/connectors/chat/connectChat").ChatConnectorParams<import("instantsearch.js/es/lib/ai-lite").UIMessage<unknown, import("instantsearch.js/es/lib/ai-lite").UIDataTypes, import("instantsearch.js/es/lib/ai-lite").UITools>>>;
    } & {
        clearRefinements: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/clear-refinements/connectClearRefinements").ClearRefinementsRenderState, import("instantsearch.js/es/connectors/clear-refinements/connectClearRefinements").ClearRefinementsConnectorParams>;
    } & {
        compare: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/compare/connectCompare").CompareRenderState, import("instantsearch.js/es/connectors/compare/connectCompare").CompareConnectorParams>;
    } & {
        configure: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/configure/connectConfigure").ConfigureRenderState, import("instantsearch.js/es/connectors/configure/connectConfigure").ConfigureConnectorParams>;
    } & {
        currentRefinements: import("instantsearch.js").WidgetRenderState<CurrentRefinementsRenderState, CurrentRefinementsConnectorParams>;
    } & {
        feeds: import("instantsearch.js/es/connectors/feeds/connectFeeds").FeedsRenderState;
    } & {
        geoSearch: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/geo-search/connectGeoSearch").GeoSearchRenderState<import("instantsearch.js").GeoHit>, import("instantsearch.js/es/connectors/geo-search/connectGeoSearch").GeoSearchConnectorParams<import("instantsearch.js").GeoHit>>;
    } & {
        hierarchicalMenu: {
            [rootAttribute: string]: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/hierarchical-menu/connectHierarchicalMenu").HierarchicalMenuRenderState, import("instantsearch.js/es/connectors/hierarchical-menu/connectHierarchicalMenu").HierarchicalMenuConnectorParams>;
        };
    } & {
        hits: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/hits/connectHits").HitsRenderState<import("instantsearch.js").BaseHit>, import("instantsearch.js/es/connectors/hits/connectHits").HitsConnectorParams<import("instantsearch.js").BaseHit>>;
    } & {
        hitsPerPage: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/hits-per-page/connectHitsPerPage").HitsPerPageRenderState, import("instantsearch.js/es/connectors/hits-per-page/connectHitsPerPage").HitsPerPageConnectorParams>;
    } & {
        infiniteHits: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/infinite-hits/connectInfiniteHits").InfiniteHitsRenderState<import("instantsearch.js").BaseHit>, import("instantsearch.js/es/connectors/infinite-hits/connectInfiniteHits").InfiniteHitsConnectorParams<import("instantsearch.js").BaseHit>>;
    } & {
        menu: {
            [attribute: string]: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/menu/connectMenu").MenuRenderState, import("instantsearch.js/es/connectors/menu/connectMenu").MenuConnectorParams>;
        };
    } & {
        numericMenu: {
            [attribute: string]: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/numeric-menu/connectNumericMenu").NumericMenuRenderState, import("instantsearch.js/es/connectors/numeric-menu/connectNumericMenu").NumericMenuConnectorParams>;
        };
    } & {
        pagination: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/pagination/connectPagination").PaginationRenderState, import("instantsearch.js/es/connectors/pagination/connectPagination").PaginationConnectorParams>;
    } & {
        poweredBy: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/powered-by/connectPoweredBy").PoweredByRenderState, import("instantsearch.js/es/connectors/powered-by/connectPoweredBy").PoweredByConnectorParams>;
    } & {
        queryRules: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/query-rules/connectQueryRules").QueryRulesRenderState, import("instantsearch.js/es/connectors/query-rules/connectQueryRules").QueryRulesConnectorParams>;
    } & {
        range: {
            [attribute: string]: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/range/connectRange").RangeRenderState, import("instantsearch.js/es/connectors/range/connectRange").RangeConnectorParams>;
        };
    } & {
        ratingMenu: {
            [attribute: string]: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/rating-menu/connectRatingMenu").RatingMenuRenderState, import("instantsearch.js/es/connectors/rating-menu/connectRatingMenu").RatingMenuConnectorParams>;
        };
    } & {
        refinementList: {
            [attribute: string]: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/refinement-list/connectRefinementList").RefinementListRenderState, import("instantsearch.js/es/connectors/refinement-list/connectRefinementList").RefinementListConnectorParams>;
        };
    } & {
        relevantSort: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/relevant-sort/connectRelevantSort").RelevantSortRenderState, import("instantsearch.js/es/connectors/relevant-sort/connectRelevantSort").RelevantSortConnectorParams>;
    } & {
        searchBox: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/search-box/connectSearchBox").SearchBoxRenderState, import("instantsearch.js/es/connectors/search-box/connectSearchBox").SearchBoxConnectorParams>;
    } & {
        sortBy: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/sort-by/connectSortBy").SortByRenderState, import("instantsearch.js/es/connectors/sort-by/connectSortBy").SortByConnectorParams>;
    } & {
        stats: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/stats/connectStats").StatsRenderState, import("instantsearch.js/es/connectors/stats/connectStats").StatsConnectorParams>;
    } & {
        toggleRefinement: {
            [attribute: string]: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/toggle-refinement/connectToggleRefinement").ToggleRefinementRenderState, import("instantsearch.js/es/connectors/toggle-refinement/connectToggleRefinement").ToggleRefinementConnectorParams>;
        };
    } & {
        voiceSearch: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/voice-search/connectVoiceSearch").VoiceSearchRenderState, import("instantsearch.js/es/connectors/voice-search/connectVoiceSearch").VoiceSearchConnectorParams>;
    } & {
        analytics: import("instantsearch.js").WidgetRenderState<Record<string, unknown>, import("instantsearch.js/es/widgets/analytics/analytics").AnalyticsWidgetParams>;
    } & {
        places: import("instantsearch.js").WidgetRenderState<Record<string, unknown>, import("instantsearch.js/es/widgets/places/places").PlacesWidgetParams>;
    }> & {
        currentRefinements: import("instantsearch.js").WidgetRenderState<CurrentRefinementsRenderState, CurrentRefinementsConnectorParams>;
    }) & ((renderState: {
        answers?: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/answers/connectAnswers").AnswersRenderState, import("instantsearch.js/es/connectors/answers/connectAnswers").AnswersConnectorParams> | undefined;
        autocomplete?: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/autocomplete/connectAutocomplete").AutocompleteRenderState, import("instantsearch.js/es/connectors/autocomplete/connectAutocomplete").AutocompleteConnectorParams> | undefined;
        breadcrumb?: {
            [rootAttribute: string]: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/breadcrumb/connectBreadcrumb").BreadcrumbRenderState, import("instantsearch.js/es/connectors/breadcrumb/connectBreadcrumb").BreadcrumbConnectorParams>;
        } | undefined;
        chat?: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/chat/connectChat").ChatRenderState<import("instantsearch.js/es/lib/ai-lite").UIMessage<unknown, import("instantsearch.js/es/lib/ai-lite").UIDataTypes, import("instantsearch.js/es/lib/ai-lite").UITools>>, import("instantsearch.js/es/connectors/chat/connectChat").ChatConnectorParams<import("instantsearch.js/es/lib/ai-lite").UIMessage<unknown, import("instantsearch.js/es/lib/ai-lite").UIDataTypes, import("instantsearch.js/es/lib/ai-lite").UITools>>> | undefined;
        clearRefinements?: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/clear-refinements/connectClearRefinements").ClearRefinementsRenderState, import("instantsearch.js/es/connectors/clear-refinements/connectClearRefinements").ClearRefinementsConnectorParams> | undefined;
        compare?: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/compare/connectCompare").CompareRenderState, import("instantsearch.js/es/connectors/compare/connectCompare").CompareConnectorParams> | undefined;
        configure?: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/configure/connectConfigure").ConfigureRenderState, import("instantsearch.js/es/connectors/configure/connectConfigure").ConfigureConnectorParams> | undefined;
        currentRefinements?: import("instantsearch.js").WidgetRenderState<CurrentRefinementsRenderState, CurrentRefinementsConnectorParams> | undefined;
        feeds?: import("instantsearch.js/es/connectors/feeds/connectFeeds").FeedsRenderState | undefined;
        geoSearch?: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/geo-search/connectGeoSearch").GeoSearchRenderState<import("instantsearch.js").GeoHit>, import("instantsearch.js/es/connectors/geo-search/connectGeoSearch").GeoSearchConnectorParams<import("instantsearch.js").GeoHit>> | undefined;
        hierarchicalMenu?: {
            [rootAttribute: string]: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/hierarchical-menu/connectHierarchicalMenu").HierarchicalMenuRenderState, import("instantsearch.js/es/connectors/hierarchical-menu/connectHierarchicalMenu").HierarchicalMenuConnectorParams>;
        } | undefined;
        hits?: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/hits/connectHits").HitsRenderState<import("instantsearch.js").BaseHit>, import("instantsearch.js/es/connectors/hits/connectHits").HitsConnectorParams<import("instantsearch.js").BaseHit>> | undefined;
        hitsPerPage?: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/hits-per-page/connectHitsPerPage").HitsPerPageRenderState, import("instantsearch.js/es/connectors/hits-per-page/connectHitsPerPage").HitsPerPageConnectorParams> | undefined;
        infiniteHits?: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/infinite-hits/connectInfiniteHits").InfiniteHitsRenderState<import("instantsearch.js").BaseHit>, import("instantsearch.js/es/connectors/infinite-hits/connectInfiniteHits").InfiniteHitsConnectorParams<import("instantsearch.js").BaseHit>> | undefined;
        menu?: {
            [attribute: string]: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/menu/connectMenu").MenuRenderState, import("instantsearch.js/es/connectors/menu/connectMenu").MenuConnectorParams>;
        } | undefined;
        numericMenu?: {
            [attribute: string]: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/numeric-menu/connectNumericMenu").NumericMenuRenderState, import("instantsearch.js/es/connectors/numeric-menu/connectNumericMenu").NumericMenuConnectorParams>;
        } | undefined;
        pagination?: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/pagination/connectPagination").PaginationRenderState, import("instantsearch.js/es/connectors/pagination/connectPagination").PaginationConnectorParams> | undefined;
        poweredBy?: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/powered-by/connectPoweredBy").PoweredByRenderState, import("instantsearch.js/es/connectors/powered-by/connectPoweredBy").PoweredByConnectorParams> | undefined;
        queryRules?: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/query-rules/connectQueryRules").QueryRulesRenderState, import("instantsearch.js/es/connectors/query-rules/connectQueryRules").QueryRulesConnectorParams> | undefined;
        range?: {
            [attribute: string]: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/range/connectRange").RangeRenderState, import("instantsearch.js/es/connectors/range/connectRange").RangeConnectorParams>;
        } | undefined;
        ratingMenu?: {
            [attribute: string]: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/rating-menu/connectRatingMenu").RatingMenuRenderState, import("instantsearch.js/es/connectors/rating-menu/connectRatingMenu").RatingMenuConnectorParams>;
        } | undefined;
        refinementList?: {
            [attribute: string]: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/refinement-list/connectRefinementList").RefinementListRenderState, import("instantsearch.js/es/connectors/refinement-list/connectRefinementList").RefinementListConnectorParams>;
        } | undefined;
        relevantSort?: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/relevant-sort/connectRelevantSort").RelevantSortRenderState, import("instantsearch.js/es/connectors/relevant-sort/connectRelevantSort").RelevantSortConnectorParams> | undefined;
        searchBox?: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/search-box/connectSearchBox").SearchBoxRenderState, import("instantsearch.js/es/connectors/search-box/connectSearchBox").SearchBoxConnectorParams> | undefined;
        sortBy?: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/sort-by/connectSortBy").SortByRenderState, import("instantsearch.js/es/connectors/sort-by/connectSortBy").SortByConnectorParams> | undefined;
        stats?: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/stats/connectStats").StatsRenderState, import("instantsearch.js/es/connectors/stats/connectStats").StatsConnectorParams> | undefined;
        toggleRefinement?: {
            [attribute: string]: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/toggle-refinement/connectToggleRefinement").ToggleRefinementRenderState, import("instantsearch.js/es/connectors/toggle-refinement/connectToggleRefinement").ToggleRefinementConnectorParams>;
        } | undefined;
        voiceSearch?: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/voice-search/connectVoiceSearch").VoiceSearchRenderState, import("instantsearch.js/es/connectors/voice-search/connectVoiceSearch").VoiceSearchConnectorParams> | undefined;
        analytics?: import("instantsearch.js").WidgetRenderState<Record<string, unknown>, import("instantsearch.js/es/widgets/analytics/analytics").AnalyticsWidgetParams> | undefined;
        places?: import("instantsearch.js").WidgetRenderState<Record<string, unknown>, any> | undefined;
    }, renderOptions: import("instantsearch.js").InitOptions | ({
        instantSearchInstance: import("instantsearch.js").InstantSearch;
        parent: import("instantsearch.js").IndexWidget;
        templatesConfig: Record<string, unknown>;
        scopedResults: import("instantsearch.js").ScopedResult[];
        state: import("algoliasearch-helper").SearchParameters;
        renderState: Partial<{
            answers: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/answers/connectAnswers").AnswersRenderState, import("instantsearch.js/es/connectors/answers/connectAnswers").AnswersConnectorParams>;
        } & {
            autocomplete: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/autocomplete/connectAutocomplete").AutocompleteRenderState, import("instantsearch.js/es/connectors/autocomplete/connectAutocomplete").AutocompleteConnectorParams>;
        } & {
            breadcrumb: {
                [rootAttribute: string]: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/breadcrumb/connectBreadcrumb").BreadcrumbRenderState, import("instantsearch.js/es/connectors/breadcrumb/connectBreadcrumb").BreadcrumbConnectorParams>;
            };
        } & {
            chat: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/chat/connectChat").ChatRenderState<import("instantsearch.js/es/lib/ai-lite").UIMessage<unknown, import("instantsearch.js/es/lib/ai-lite").UIDataTypes, import("instantsearch.js/es/lib/ai-lite").UITools>>, import("instantsearch.js/es/connectors/chat/connectChat").ChatConnectorParams<import("instantsearch.js/es/lib/ai-lite").UIMessage<unknown, import("instantsearch.js/es/lib/ai-lite").UIDataTypes, import("instantsearch.js/es/lib/ai-lite").UITools>>>;
        } & {
            clearRefinements: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/clear-refinements/connectClearRefinements").ClearRefinementsRenderState, import("instantsearch.js/es/connectors/clear-refinements/connectClearRefinements").ClearRefinementsConnectorParams>;
        } & {
            compare: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/compare/connectCompare").CompareRenderState, import("instantsearch.js/es/connectors/compare/connectCompare").CompareConnectorParams>;
        } & {
            configure: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/configure/connectConfigure").ConfigureRenderState, import("instantsearch.js/es/connectors/configure/connectConfigure").ConfigureConnectorParams>;
        } & {
            currentRefinements: import("instantsearch.js").WidgetRenderState<CurrentRefinementsRenderState, CurrentRefinementsConnectorParams>;
        } & {
            feeds: import("instantsearch.js/es/connectors/feeds/connectFeeds").FeedsRenderState;
        } & {
            geoSearch: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/geo-search/connectGeoSearch").GeoSearchRenderState<import("instantsearch.js").GeoHit>, import("instantsearch.js/es/connectors/geo-search/connectGeoSearch").GeoSearchConnectorParams<import("instantsearch.js").GeoHit>>;
        } & {
            hierarchicalMenu: {
                [rootAttribute: string]: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/hierarchical-menu/connectHierarchicalMenu").HierarchicalMenuRenderState, import("instantsearch.js/es/connectors/hierarchical-menu/connectHierarchicalMenu").HierarchicalMenuConnectorParams>;
            };
        } & {
            hits: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/hits/connectHits").HitsRenderState<import("instantsearch.js").BaseHit>, import("instantsearch.js/es/connectors/hits/connectHits").HitsConnectorParams<import("instantsearch.js").BaseHit>>;
        } & {
            hitsPerPage: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/hits-per-page/connectHitsPerPage").HitsPerPageRenderState, import("instantsearch.js/es/connectors/hits-per-page/connectHitsPerPage").HitsPerPageConnectorParams>;
        } & {
            infiniteHits: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/infinite-hits/connectInfiniteHits").InfiniteHitsRenderState<import("instantsearch.js").BaseHit>, import("instantsearch.js/es/connectors/infinite-hits/connectInfiniteHits").InfiniteHitsConnectorParams<import("instantsearch.js").BaseHit>>;
        } & {
            menu: {
                [attribute: string]: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/menu/connectMenu").MenuRenderState, import("instantsearch.js/es/connectors/menu/connectMenu").MenuConnectorParams>;
            };
        } & {
            numericMenu: {
                [attribute: string]: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/numeric-menu/connectNumericMenu").NumericMenuRenderState, import("instantsearch.js/es/connectors/numeric-menu/connectNumericMenu").NumericMenuConnectorParams>;
            };
        } & {
            pagination: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/pagination/connectPagination").PaginationRenderState, import("instantsearch.js/es/connectors/pagination/connectPagination").PaginationConnectorParams>;
        } & {
            poweredBy: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/powered-by/connectPoweredBy").PoweredByRenderState, import("instantsearch.js/es/connectors/powered-by/connectPoweredBy").PoweredByConnectorParams>;
        } & {
            queryRules: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/query-rules/connectQueryRules").QueryRulesRenderState, import("instantsearch.js/es/connectors/query-rules/connectQueryRules").QueryRulesConnectorParams>;
        } & {
            range: {
                [attribute: string]: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/range/connectRange").RangeRenderState, import("instantsearch.js/es/connectors/range/connectRange").RangeConnectorParams>;
            };
        } & {
            ratingMenu: {
                [attribute: string]: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/rating-menu/connectRatingMenu").RatingMenuRenderState, import("instantsearch.js/es/connectors/rating-menu/connectRatingMenu").RatingMenuConnectorParams>;
            };
        } & {
            refinementList: {
                [attribute: string]: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/refinement-list/connectRefinementList").RefinementListRenderState, import("instantsearch.js/es/connectors/refinement-list/connectRefinementList").RefinementListConnectorParams>;
            };
        } & {
            relevantSort: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/relevant-sort/connectRelevantSort").RelevantSortRenderState, import("instantsearch.js/es/connectors/relevant-sort/connectRelevantSort").RelevantSortConnectorParams>;
        } & {
            searchBox: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/search-box/connectSearchBox").SearchBoxRenderState, import("instantsearch.js/es/connectors/search-box/connectSearchBox").SearchBoxConnectorParams>;
        } & {
            sortBy: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/sort-by/connectSortBy").SortByRenderState, import("instantsearch.js/es/connectors/sort-by/connectSortBy").SortByConnectorParams>;
        } & {
            stats: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/stats/connectStats").StatsRenderState, import("instantsearch.js/es/connectors/stats/connectStats").StatsConnectorParams>;
        } & {
            toggleRefinement: {
                [attribute: string]: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/toggle-refinement/connectToggleRefinement").ToggleRefinementRenderState, import("instantsearch.js/es/connectors/toggle-refinement/connectToggleRefinement").ToggleRefinementConnectorParams>;
            };
        } & {
            voiceSearch: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/voice-search/connectVoiceSearch").VoiceSearchRenderState, import("instantsearch.js/es/connectors/voice-search/connectVoiceSearch").VoiceSearchConnectorParams>;
        } & {
            analytics: import("instantsearch.js").WidgetRenderState<Record<string, unknown>, import("instantsearch.js/es/widgets/analytics/analytics").AnalyticsWidgetParams>;
        } & {
            places: import("instantsearch.js").WidgetRenderState<Record<string, unknown>, import("instantsearch.js/es/widgets/places/places").PlacesWidgetParams>;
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
        answers: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/answers/connectAnswers").AnswersRenderState, import("instantsearch.js/es/connectors/answers/connectAnswers").AnswersConnectorParams>;
    } & {
        autocomplete: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/autocomplete/connectAutocomplete").AutocompleteRenderState, import("instantsearch.js/es/connectors/autocomplete/connectAutocomplete").AutocompleteConnectorParams>;
    } & {
        breadcrumb: {
            [rootAttribute: string]: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/breadcrumb/connectBreadcrumb").BreadcrumbRenderState, import("instantsearch.js/es/connectors/breadcrumb/connectBreadcrumb").BreadcrumbConnectorParams>;
        };
    } & {
        chat: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/chat/connectChat").ChatRenderState<import("instantsearch.js/es/lib/ai-lite").UIMessage<unknown, import("instantsearch.js/es/lib/ai-lite").UIDataTypes, import("instantsearch.js/es/lib/ai-lite").UITools>>, import("instantsearch.js/es/connectors/chat/connectChat").ChatConnectorParams<import("instantsearch.js/es/lib/ai-lite").UIMessage<unknown, import("instantsearch.js/es/lib/ai-lite").UIDataTypes, import("instantsearch.js/es/lib/ai-lite").UITools>>>;
    } & {
        clearRefinements: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/clear-refinements/connectClearRefinements").ClearRefinementsRenderState, import("instantsearch.js/es/connectors/clear-refinements/connectClearRefinements").ClearRefinementsConnectorParams>;
    } & {
        compare: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/compare/connectCompare").CompareRenderState, import("instantsearch.js/es/connectors/compare/connectCompare").CompareConnectorParams>;
    } & {
        configure: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/configure/connectConfigure").ConfigureRenderState, import("instantsearch.js/es/connectors/configure/connectConfigure").ConfigureConnectorParams>;
    } & {
        currentRefinements: import("instantsearch.js").WidgetRenderState<CurrentRefinementsRenderState, CurrentRefinementsConnectorParams>;
    } & {
        feeds: import("instantsearch.js/es/connectors/feeds/connectFeeds").FeedsRenderState;
    } & {
        geoSearch: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/geo-search/connectGeoSearch").GeoSearchRenderState<import("instantsearch.js").GeoHit>, import("instantsearch.js/es/connectors/geo-search/connectGeoSearch").GeoSearchConnectorParams<import("instantsearch.js").GeoHit>>;
    } & {
        hierarchicalMenu: {
            [rootAttribute: string]: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/hierarchical-menu/connectHierarchicalMenu").HierarchicalMenuRenderState, import("instantsearch.js/es/connectors/hierarchical-menu/connectHierarchicalMenu").HierarchicalMenuConnectorParams>;
        };
    } & {
        hits: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/hits/connectHits").HitsRenderState<import("instantsearch.js").BaseHit>, import("instantsearch.js/es/connectors/hits/connectHits").HitsConnectorParams<import("instantsearch.js").BaseHit>>;
    } & {
        hitsPerPage: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/hits-per-page/connectHitsPerPage").HitsPerPageRenderState, import("instantsearch.js/es/connectors/hits-per-page/connectHitsPerPage").HitsPerPageConnectorParams>;
    } & {
        infiniteHits: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/infinite-hits/connectInfiniteHits").InfiniteHitsRenderState<import("instantsearch.js").BaseHit>, import("instantsearch.js/es/connectors/infinite-hits/connectInfiniteHits").InfiniteHitsConnectorParams<import("instantsearch.js").BaseHit>>;
    } & {
        menu: {
            [attribute: string]: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/menu/connectMenu").MenuRenderState, import("instantsearch.js/es/connectors/menu/connectMenu").MenuConnectorParams>;
        };
    } & {
        numericMenu: {
            [attribute: string]: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/numeric-menu/connectNumericMenu").NumericMenuRenderState, import("instantsearch.js/es/connectors/numeric-menu/connectNumericMenu").NumericMenuConnectorParams>;
        };
    } & {
        pagination: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/pagination/connectPagination").PaginationRenderState, import("instantsearch.js/es/connectors/pagination/connectPagination").PaginationConnectorParams>;
    } & {
        poweredBy: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/powered-by/connectPoweredBy").PoweredByRenderState, import("instantsearch.js/es/connectors/powered-by/connectPoweredBy").PoweredByConnectorParams>;
    } & {
        queryRules: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/query-rules/connectQueryRules").QueryRulesRenderState, import("instantsearch.js/es/connectors/query-rules/connectQueryRules").QueryRulesConnectorParams>;
    } & {
        range: {
            [attribute: string]: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/range/connectRange").RangeRenderState, import("instantsearch.js/es/connectors/range/connectRange").RangeConnectorParams>;
        };
    } & {
        ratingMenu: {
            [attribute: string]: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/rating-menu/connectRatingMenu").RatingMenuRenderState, import("instantsearch.js/es/connectors/rating-menu/connectRatingMenu").RatingMenuConnectorParams>;
        };
    } & {
        refinementList: {
            [attribute: string]: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/refinement-list/connectRefinementList").RefinementListRenderState, import("instantsearch.js/es/connectors/refinement-list/connectRefinementList").RefinementListConnectorParams>;
        };
    } & {
        relevantSort: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/relevant-sort/connectRelevantSort").RelevantSortRenderState, import("instantsearch.js/es/connectors/relevant-sort/connectRelevantSort").RelevantSortConnectorParams>;
    } & {
        searchBox: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/search-box/connectSearchBox").SearchBoxRenderState, import("instantsearch.js/es/connectors/search-box/connectSearchBox").SearchBoxConnectorParams>;
    } & {
        sortBy: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/sort-by/connectSortBy").SortByRenderState, import("instantsearch.js/es/connectors/sort-by/connectSortBy").SortByConnectorParams>;
    } & {
        stats: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/stats/connectStats").StatsRenderState, import("instantsearch.js/es/connectors/stats/connectStats").StatsConnectorParams>;
    } & {
        toggleRefinement: {
            [attribute: string]: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/toggle-refinement/connectToggleRefinement").ToggleRefinementRenderState, import("instantsearch.js/es/connectors/toggle-refinement/connectToggleRefinement").ToggleRefinementConnectorParams>;
        };
    } & {
        voiceSearch: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/voice-search/connectVoiceSearch").VoiceSearchRenderState, import("instantsearch.js/es/connectors/voice-search/connectVoiceSearch").VoiceSearchConnectorParams>;
    } & {
        analytics: import("instantsearch.js").WidgetRenderState<Record<string, unknown>, import("instantsearch.js/es/widgets/analytics/analytics").AnalyticsWidgetParams>;
    } & {
        places: import("instantsearch.js").WidgetRenderState<Record<string, unknown>, import("instantsearch.js/es/widgets/places/places").PlacesWidgetParams>;
    }> & {
        currentRefinements: import("instantsearch.js").WidgetRenderState<CurrentRefinementsRenderState, CurrentRefinementsConnectorParams>;
    });
    dependsOn: "recommend";
    $$id?: number;
    getWidgetParameters: (state: import("algoliasearch-helper").RecommendParameters, widgetParametersOptions: {
        uiState: {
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
            toggle?: {
                [attribute: string]: boolean;
            } | undefined;
            places?: {
                query: string;
                position: string;
            } | undefined;
        };
    }) => import("algoliasearch-helper").RecommendParameters;
};
