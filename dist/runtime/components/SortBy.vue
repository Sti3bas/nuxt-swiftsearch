<template>
  <div v-if="state" :class="suit()">
    <slot
      :items="options"
      :has-no-results="state.hasNoResults"
      :refine="state.refine"
      :current-refinement="state.currentRefinement"
      :can-refine="state.canRefine"
    >
      <select
        :class="suit('select')"
        aria-label="Sort results by"
        @change="state.refine($event?.currentTarget?.value)"
      >
        <option
          v-for="item in options"
          :key="item.value"
          :class="suit('option')"
          :selected="item.value === state.currentRefinement"
          :value="item.value"
        >
          {{ item.label }}
        </option>
      </select>
    </slot>
  </div>
</template>

<script setup>
import { computed } from "vue";
import { useAisWidget } from "../composables/useAisWidget";
import { useSuit } from "../composables/useSuit";
const props = defineProps({
  id: { type: String, required: false, default: "" },
  items: { type: Array, required: false },
  transformItems: { type: Function, required: false }
});
const { state } = useAisWidget("sortBy", props.id);
const suit = useSuit("SortBy");
const options = computed(() => state.value?.options ?? []);
</script>
