import type { InfiniteHitsConnectorParams, InfiniteHitsRenderState } from "instantsearch.js/es/connectors/infinite-hits/connectInfiniteHits";
export declare const useAisInfiniteHits: (widgetParams: InfiniteHitsConnectorParams, widgetId?: string) => {
    $$widgetParams: {
        cache: boolean;
        transformItems: null;
        escapeHTML?: boolean;
        showPrevious?: boolean;
    };
    $$widgetId: string;
    $$setIndexScope: (scope: string) => void;
    $$type: "ais.infiniteHits";
    init(initOptions: import("instantsearch.js").InitOptions): void;
    render(renderOptions: import("instantsearch.js").RenderOptions): void;
    getRenderState(renderState: {
        answers?: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/answers/connectAnswers").AnswersRenderState, import("instantsearch.js/es/connectors/answers/connectAnswers").AnswersConnectorParams> | undefined;
        autocomplete?: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/autocomplete/connectAutocomplete").AutocompleteRenderState, import("instantsearch.js/es/connectors/autocomplete/connectAutocomplete").AutocompleteConnectorParams> | undefined;
        breadcrumb?: {
            [rootAttribute: string]: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/breadcrumb/connectBreadcrumb").BreadcrumbRenderState, import("instantsearch.js/es/connectors/breadcrumb/connectBreadcrumb").BreadcrumbConnectorParams>;
        } | undefined;
        chat?: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/chat/connectChat").ChatRenderState<import("instantsearch.js/es/lib/ai-lite").UIMessage<unknown, import("instantsearch.js/es/lib/ai-lite").UIDataTypes, import("instantsearch.js/es/lib/ai-lite").UITools>>, import("instantsearch.js/es/connectors/chat/connectChat").ChatConnectorParams<import("instantsearch.js/es/lib/ai-lite").UIMessage<unknown, import("instantsearch.js/es/lib/ai-lite").UIDataTypes, import("instantsearch.js/es/lib/ai-lite").UITools>>> | undefined;
        clearRefinements?: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/clear-refinements/connectClearRefinements").ClearRefinementsRenderState, import("instantsearch.js/es/connectors/clear-refinements/connectClearRefinements").ClearRefinementsConnectorParams> | undefined;
        compare?: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/compare/connectCompare").CompareRenderState, import("instantsearch.js/es/connectors/compare/connectCompare").CompareConnectorParams> | undefined;
        configure?: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/configure/connectConfigure").ConfigureRenderState, import("instantsearch.js/es/connectors/configure/connectConfigure").ConfigureConnectorParams> | undefined;
        currentRefinements?: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/current-refinements/connectCurrentRefinements").CurrentRefinementsRenderState, import("instantsearch.js/es/connectors/current-refinements/connectCurrentRefinements").CurrentRefinementsConnectorParams> | undefined;
        feeds?: import("instantsearch.js/es/connectors/feeds/connectFeeds").FeedsRenderState | undefined;
        geoSearch?: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/geo-search/connectGeoSearch").GeoSearchRenderState<import("instantsearch.js").GeoHit>, import("instantsearch.js/es/connectors/geo-search/connectGeoSearch").GeoSearchConnectorParams<import("instantsearch.js").GeoHit>> | undefined;
        hierarchicalMenu?: {
            [rootAttribute: string]: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/hierarchical-menu/connectHierarchicalMenu").HierarchicalMenuRenderState, import("instantsearch.js/es/connectors/hierarchical-menu/connectHierarchicalMenu").HierarchicalMenuConnectorParams>;
        } | undefined;
        hits?: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/hits/connectHits").HitsRenderState<import("instantsearch.js").BaseHit>, import("instantsearch.js/es/connectors/hits/connectHits").HitsConnectorParams<import("instantsearch.js").BaseHit>> | undefined;
        hitsPerPage?: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/hits-per-page/connectHitsPerPage").HitsPerPageRenderState, import("instantsearch.js/es/connectors/hits-per-page/connectHitsPerPage").HitsPerPageConnectorParams> | undefined;
        infiniteHits?: import("instantsearch.js").WidgetRenderState<import("instantsearch.js/es/connectors/infinite-hits/connectInfiniteHits").InfiniteHitsRenderState<import("instantsearch.js").BaseHit>, InfiniteHitsConnectorParams<import("instantsearch.js").BaseHit>> | undefined;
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
        places?: import("instantsearch.js").WidgetRenderState<Record<string, unknown>, import("instantsearch.js/es/widgets/places/places").PlacesWidgetParams> | undefined;
    }, renderOptions: import("instantsearch.js").InitOptions | import("instantsearch.js").RenderOptions): import("instantsearch.js").IndexRenderState & import("instantsearch.js/es/connectors/infinite-hits/connectInfiniteHits").InfiniteHitsWidgetDescription["indexRenderState"];
    getWidgetRenderState({ results, helper, parent, state: existingState, instantSearchInstance, }: import("instantsearch.js").InitOptions | import("instantsearch.js").RenderOptions): {
        hits: import("instantsearch.js").Hit<import("instantsearch.js").BaseHit>[];
        items: import("instantsearch.js").Hit<import("instantsearch.js").BaseHit>[];
        currentPageHits: import("instantsearch.js").Hit<import("instantsearch.js").BaseHit>[];
        sendEvent: import("instantsearch.js/es/lib/utils").SendEventForHits;
        bindEvent: import("instantsearch.js/es/lib/utils").BindEventForHits;
        banner: import("algoliasearch-helper").Banner | undefined;
        results: import("algoliasearch-helper").SearchResults<any> | undefined;
        showPrevious: () => void;
        showMore: () => void;
        isFirstPage: boolean;
        isLastPage: boolean;
        widgetParams: InfiniteHitsConnectorParams & InfiniteHitsConnectorParams<import("instantsearch.js").BaseHit>;
    };
    dispose({ state }: import("instantsearch.js").DisposeOptions): import("algoliasearch-helper").SearchParameters;
    getWidgetUiState(uiState: {
        page?: number | undefined;
        query?: string | undefined;
        configure?: import("algoliasearch-helper").PlainSearchParameters | undefined;
        geoSearch?: {
            boundingBox: string;
        } | undefined;
        hierarchicalMenu?: {
            [rootAttribute: string]: string[];
        } | undefined;
        hitsPerPage?: number | undefined;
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
    }, { searchParameters }: {
        searchParameters: import("algoliasearch-helper").SearchParameters;
        helper: import("algoliasearch-helper").AlgoliaSearchHelper;
    }): {
        page?: number | undefined;
        query?: string | undefined;
        configure?: import("algoliasearch-helper").PlainSearchParameters | undefined;
        geoSearch?: {
            boundingBox: string;
        } | undefined;
        hierarchicalMenu?: {
            [rootAttribute: string]: string[];
        } | undefined;
        hitsPerPage?: number | undefined;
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
    getWidgetSearchParameters(searchParameters: import("algoliasearch-helper").SearchParameters, { uiState }: {
        uiState: {
            page?: number | undefined;
            query?: string | undefined;
            configure?: import("algoliasearch-helper").PlainSearchParameters | undefined;
            geoSearch?: {
                boundingBox: string;
            } | undefined;
            hierarchicalMenu?: {
                [rootAttribute: string]: string[];
            } | undefined;
            hitsPerPage?: number | undefined;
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
    }): import("algoliasearch-helper").SearchParameters;
};
