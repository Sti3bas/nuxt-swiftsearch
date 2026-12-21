<template>
  <div class="p-8 font-sans" data-testid="issue-48-page">
    <h1 class="text-base font-semibold mb-8">Issue #48 regression check</h1>
    <p class="text-sm text-cosmos-black-opacity-70 mb-8">
      Manual widgets mode without <code>widgetId</code>: <code>toggleShowMore()</code> and
      <code>searchForItems()</code> must reactively update the UI.
    </p>

    <AisInstantSearch :widgets="widgets" :configuration="configuration" instance-key="issue-48">
      <div data-testid="issue-48-list">
        <AisRefinementList attribute="brand" searchable :show-more="true" :limit="3" />
      </div>
    </AisInstantSearch>
  </div>
</template>

<script setup lang="ts">
import { createAlgoliaClient } from "~/utils/algolia";

const client = createAlgoliaClient();

const configuration = ref({
  indexName: "instant_search",
  searchClient: client,
  insights: false,
});

const widgets = computed(() => [
  useAisSearchBox({}),
  useAisRefinementList({
    attribute: "brand",
    showMore: true,
    limit: 3,
  }),
]);
</script>
