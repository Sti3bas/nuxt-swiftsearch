<template>
  <AisDynamicWidgets v-bind="$props">
    <slot />
  </AisDynamicWidgets>
</template>

<script setup>
defineProps({
  transformItems: { type: Function, required: false },
  facets: { type: Array, required: false },
  maxValuesPerFacet: { type: Number, required: false },
  id: { type: String, required: false }
});
</script>
