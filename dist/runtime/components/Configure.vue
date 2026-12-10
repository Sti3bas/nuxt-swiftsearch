<template>
  <div :class="suit()">
    <slot v-bind="{ searchParameters: searchParametersState, refine }" />
  </div>
</template>

<script setup>
import { useAisWidget } from "../composables/useAisWidget";
import { useSuit } from "../composables/useSuit";
import { computed } from "vue";
defineProps({
  searchParameters: { type: Object, required: false }
});
const { state, widgetParams } = useAisWidget("configure");
const refine = computed(() => state.value?.refine);
const searchParametersState = computed(() => {
  return widgetParams.value?.searchParameters;
});
const suit = useSuit("Configure");
</script>
