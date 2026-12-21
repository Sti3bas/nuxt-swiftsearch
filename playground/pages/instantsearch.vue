<template>
  <div>
    <NuxtLink to="/"> Home </NuxtLink>
    <AisInstantSearch index-name="instant_search" :search-client="client" :routing="routing">
      <AisInfiniteHits data-testid="infinitehits" />
      <AisClearRefinements />
      <AisClearRefinements :included-attributes="['brand']" />
    </AisInstantSearch>
  </div>
</template>

<script setup lang="ts">
import { createAlgoliaClient } from "~/utils/algolia";
import {
  AisInstantSearch,
  AisInfiniteHits,
  AisClearRefinements,
  // @ts-ignore
} from "vue-instantsearch/vue3/es";
const client = createAlgoliaClient();
const routing = useAisRouter();
</script>

<style scoped></style>
