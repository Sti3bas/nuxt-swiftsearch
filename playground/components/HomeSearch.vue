<template>
  <AisInstantSearch :configuration="configuration" :middlewares="middlewares" instance-key="index">
    <AisConfigure :search-parameters="mainSearchParameters" />

    <div :ref="notifySearchReady" class="flex sm:flex-row flex-col-reverse">
      <div class="flex flex-col flex-no-grow sm:max-w-296 w-full">
        <div
          class="m-4 p-16 border-dashed border border-proton-grey-opacity-80 rounded text-solstice-blue"
        >
          <h2 class="subtitle">Search</h2>
          <AisSearchBox data-testid="home-searchbox" />
        </div>

        <div
          class="m-4 p-16 border-dashed border border-proton-grey-opacity-80 rounded text-solstice-blue"
        >
          <h2 class="subtitle">Shipping</h2>
          <AisToggleRefinement attribute="free_shipping" />
        </div>

        <div
          class="m-4 p-16 border-dashed border border-proton-grey-opacity-80 rounded text-solstice-blue"
        >
          <h2 class="subtitle">Brand</h2>
          <AisRefinementList id="brand-index" attribute="brand" :show-more="true" />
        </div>

        <div
          class="m-4 p-16 border-dashed border border-proton-grey-opacity-80 rounded text-solstice-blue"
        >
          <h2 class="subtitle">Price</h2>
          <AisRangeInput attribute="price" id="price-index" />
        </div>
      </div>

      <div class="flex flex-col flex-1">
        <div
          class="m-4 p-16 border-dashed border border-proton-grey-opacity-80 rounded text-solstice-blue"
        >
          <div class="flex sm:flex-row flex-col">
            <div class="flex-1 mr-16">
              <h2 class="subtitle">SortBy</h2>
              <AisSortBy :items="sortByItems" />
            </div>
            <div class="flex-1">
              <h2 class="subtitle">Stats</h2>
              <AisStats />
            </div>
          </div>

          <div class="mt-8">
            <h2 class="subtitle">Clear refinements</h2>
            <div class="flex flex-wrap -mx-4">
              <div class="m-2">
                <AisClearRefinements id="free_shipping" :included-attributes="['free_shipping']" />
              </div>
              <div class="m-2">
                <AisClearRefinements id="brand" :included-attributes="['brand']" />
              </div>
              <div class="m-2">
                <AisClearRefinements id="all" />
              </div>
            </div>
          </div>
        </div>

        <div
          class="m-4 p-16 border-dashed border border-proton-grey-opacity-80 rounded text-solstice-blue"
        >
          <h2 class="subtitle">Results</h2>
          <AisInfiniteHits :show-previous="true" :cache="mainInfiniteHitsCache">
            <template #item="{ item, index }">
              <div
                class="flex py-16 px-24 bg-gradient-white-moon-grey font-sans text-sm text-color-inherit rounded shadow"
              >
                <div
                  class="flex items-center justify-center h-56 w-56 px-8 bg-white mr-16 flex-no-grow flex-no-shrink"
                >
                  <img
                    class="h-auto max-h-48 w-auto object-contain"
                    :src="optimizeHitImage(item.image)"
                    alt=""
                    width="48"
                    height="48"
                    decoding="async"
                    :loading="index < 2 ? 'eager' : 'lazy'"
                    :fetchpriority="index === 0 ? 'high' : undefined"
                  />
                </div>
                <div>
                  <h3 class="mb-8 text-cosmos-black font-bold text-sm">
                    {{ item.name }}
                  </h3>
                  <p class="text-cosmos-black-opacity-70 text-xs">
                    {{ item.brand }} - ${{ item.price }}
                  </p>
                  <p class="text-cosmos-black-opacity-50 text-xs">
                    {{ item.categories }}
                  </p>
                </div>
              </div>
            </template>
          </AisInfiniteHits>
        </div>
      </div>
    </div>

    <div
      class="m-4 p-16 border-dashed border border-proton-grey-opacity-80 rounded text-solstice-blue"
    >
      <h2 class="subtitle">Multi-index isolation</h2>
      <div class="flex sm:flex-row flex-col">
        <section data-testid="index-1" class="flex-1 m-4">
          <h3 class="mb-8 text-cosmos-black font-bold text-sm">Index 1 - airbnb</h3>
          <AisIndex index="airbnb">
            <AisConfigure :search-parameters="airbnbBaseParameters" />
            <AisRefinementList attribute="city" />
            <AisClearRefinements id="bnb" />
            <AisInfiniteHits>
              <template #item="{ item }">
                <div class="py-8 text-sm">{{ item.city }} - {{ item.name }}</div>
              </template>
            </AisInfiniteHits>
          </AisIndex>
        </section>

        <section data-testid="index-2" class="flex-1 m-4">
          <h3 class="mb-8 text-cosmos-black font-bold text-sm">Index 2 - Chicago filter</h3>
          <AisIndex index="airbnb" index-id="bnb2">
            <AisConfigure :search-parameters="airbnbChicagoParameters" />
            <AisRefinementList attribute="city" />
            <AisClearRefinements id="bnb" />
            <AisInfiniteHits>
              <template #item="{ item }">
                <div class="py-8 text-sm">{{ item.city }} - {{ item.name }}</div>
              </template>
            </AisInfiniteHits>
          </AisIndex>
        </section>
      </div>
    </div>
  </AisInstantSearch>
</template>

<script setup lang="ts">
import type { Middleware } from "instantsearch.js";
import { createAlgoliaClient, optimizeHitImage } from "~/utils/algolia";

const emit = defineEmits<{
  ready: [];
}>();

let readyEmitted = false;
const notifySearchReady = (el: unknown) => {
  if (import.meta.client && el && !readyEmitted) {
    readyEmitted = true;
    nextTick(() => emit("ready"));
  }
};

const client = createAlgoliaClient();
const algoliaRouter = useAisRouter();

const mainSearchParameters = {
  attributesToRetrieve: ["objectID", "name", "brand", "price", "categories", "image"],
  attributesToHighlight: [],
  attributesToSnippet: [],
};

const airbnbBaseParameters = {
  attributesToRetrieve: ["objectID", "city", "name"],
  attributesToHighlight: [],
  attributesToSnippet: [],
};

const airbnbChicagoParameters = {
  filters: "city:Chicago",
  attributesToRetrieve: ["objectID", "city", "name"],
  attributesToHighlight: [],
  attributesToSnippet: [],
};

const sortByItems = [
  { value: "instant_search", label: "Default" },
  { value: "instant_search_price_asc", label: "Price asc." },
  { value: "instant_search_price_desc", label: "Price desc." },
];

const mainInfiniteHitsCache = useAisInfiniteHitsStatefulCache("index");

const middlewares = ref<Middleware[]>([
  () => ({
    onStateChange() {},
    subscribe() {},
    unsubscribe() {},
  }),
]);

const configuration = ref({
  indexName: "instant_search",
  routing: algoliaRouter.value,
  searchClient: client,
  insights: false,
});
</script>
