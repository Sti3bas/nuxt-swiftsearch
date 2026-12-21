<template>
  <main class="p-8 font-sans" data-testid="issue-58-nested-page">
    <h1 class="text-base font-semibold mb-8">Issue #58 nested-components check</h1>
    <p class="text-sm text-cosmos-black-opacity-70 mb-8">
      Widgets living inside <code>&lt;IssueFiltersSidebar&gt;</code>, auto-discovered via the
      <code>childWidgetDiscovery</code> module option.
    </p>

    <AisInstantSearch :configuration="configuration" instance-key="issue-58-nested">
      <AisConfigure :search-parameters="{ hitsPerPage: 12 }" />

      <div class="grid grid-cols-[240px_1fr] gap-8">
        <IssueFiltersSidebar :attributes="['brand', 'price_range', 'free_shipping']" />

        <div>
          <AisSearchBox placeholder="Search products…" />
          <AisHits />
          <AisPagination />
        </div>
      </div>
    </AisInstantSearch>
  </main>
</template>

<script setup lang="ts">
import { createAlgoliaClient } from "~/utils/algolia";

const client = createAlgoliaClient();

const configuration = ref({
  indexName: "instant_search",
  searchClient: client,
  insights: false,
});
</script>
