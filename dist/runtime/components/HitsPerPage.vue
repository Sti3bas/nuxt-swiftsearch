<template>
  <div v-if="state" :class="suit()">
    <slot
      :items="renderItems"
      :refine="state.refine"
      :has-no-results="state.hasNoResults"
      :can-refine="state.canRefine"
      :create-u-r-l="state.createURL"
    >
      <select
        :class="suit('select')"
        @change="state.refine(Number($event.currentTarget.value))"
      >
        <option
          v-for="item in renderItems"
          :key="item.value"
          :class="suit('option')"
          :value="item.value"
          :selected="item.isRefined"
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
  items: { type: Array, required: true },
  transformItems: { type: Function, required: false }
});
const { state } = useAisWidget("hitsPerPage", props.id);
const suit = useSuit("HitsPerPage");
const renderItems = computed(() => state.value?.items ?? []);
</script>
