<template>
  <div class="ais-InstantSearch">
    <slot />
  </div>
</template>

<script setup>
import { useInstantSearch } from "../composables/useInstantSearch";
import { shallowRef, provide, toRefs, watch, onBeforeUnmount } from "vue";
import instantsearch from "instantsearch.js/es";
const props = defineProps({
  configuration: { type: null, required: true },
  widgets: { type: Array, required: false },
  instanceKey: { type: String, required: false },
  middlewares: { type: Array, required: false }
});
const { widgets: widgetsRef, middlewares } = toRefs(props);
const instanceKey = props.instanceKey ?? "";
const searchInstance = shallowRef(instantsearch(props.configuration));
provide("searchInstance", searchInstance);
provide("instanceKey", instanceKey);
const { setup } = useInstantSearch(searchInstance);
await setup(props.widgets ?? [], props.instanceKey);
watch(widgetsRef, async () => {
  await setup(props.widgets ?? [], props.instanceKey);
});
watch(
  middlewares,
  (next, prev) => {
    (prev || []).filter((middleware) => (next || []).indexOf(middleware) === -1).forEach((middlewareToRemove) => {
      searchInstance.value.unuse(middlewareToRemove);
    });
    (next || []).filter((middleware) => (prev || []).indexOf(middleware) === -1).forEach((middlewareToAdd) => {
      searchInstance.value.use(middlewareToAdd);
    });
  },
  { immediate: true }
);
onBeforeUnmount(() => {
  if (searchInstance.value?.started) {
    searchInstance.value.dispose();
  }
});
</script>
