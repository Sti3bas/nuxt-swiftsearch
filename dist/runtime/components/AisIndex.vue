<template>
  <div>
    <slot />
  </div>
</template>

<script setup>
import { provide } from "vue";
const props = defineProps({
  index: { type: String, required: false },
  indexName: { type: String, required: false },
  indexId: { type: String, required: false }
});
const indexName = props.indexName ?? props.index;
if (!indexName) {
  throw new Error("AisIndex requires either `index` or `indexName`.");
}
provide("index", indexName);
provide("indexId", props.indexId);
</script>
