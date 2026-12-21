<template>
  <main class="p-8 font-sans" data-testid="issue-58-page">
    <h1 class="text-base font-semibold mb-8">Issue #58 regression check</h1>
    <p class="text-sm text-cosmos-black-opacity-70 mb-8">
      Declarative <code>v-for</code> over a refinement-list config array — the verbatim reproduction
      from the issue.
    </p>

    <AisInstantSearch :configuration="configuration" instance-key="issue-58">
      <AisConfigure :search-parameters="{ hitsPerPage: 12 }" />

      <div class="search-layout">
        <AisSearchBox placeholder="Search products…" />

        <AisRefinementList
          v-for="attribute in refinementListAttributes"
          :key="attribute"
          :attribute="attribute"
        />

        <AisStats />
        <AisHits />
        <AisPagination />
      </div>
    </AisInstantSearch>
  </main>
</template>

<script setup lang="ts">
import { createAlgoliaClient } from "~/utils/algolia";

const client = createAlgoliaClient();

const refinementListAttributes = ["brand", "price_range", "free_shipping"];

const configuration = ref({
  indexName: "instant_search",
  searchClient: client,
  insights: false,
});
</script>
