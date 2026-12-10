<template>
  <slot />
</template>

<script setup>
defineProps({
  hit: { type: null, required: true },
  matchingPatterns: { type: Object, required: true },
  transformSearchParameters: { type: Function, required: false }
});
</script>
