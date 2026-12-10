<template>
  <AisConfigureRelatedItems v-bind="$props">
    <slot />
  </AisConfigureRelatedItems>
</template>

<script setup>
defineProps({
  hit: { type: null, required: true },
  matchingPatterns: { type: Object, required: true },
  transformSearchParameters: { type: Function, required: false }
});
</script>
