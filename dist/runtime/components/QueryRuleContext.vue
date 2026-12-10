<template>
  <slot />
</template>

<script setup>
defineProps({
  trackedFilters: { type: Object, required: true },
  transformRuleContexts: { type: Function, required: false }
});
</script>
