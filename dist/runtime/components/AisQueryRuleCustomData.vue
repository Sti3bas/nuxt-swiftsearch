<template>
  <div :class="suit()">
    <slot v-bind="{ items }">
      <div v-for="(item, index) in items" :key="index">
        <slot name="item" :item="item">
          <div>{{ item }}</div>
        </slot>
      </div>
    </slot>
  </div>
</template>

<script setup>
import { useAisWidget } from "../composables/useAisWidget";
import { computed } from "vue";
import { useSuit } from "../composables/useSuit";
const props = defineProps({
  id: { type: String, required: false, default: "" },
  transformItems: { type: Function, required: false }
});
const { state } = useAisWidget("queryRules", props.id);
const suit = useSuit("QueryRuleCustomData");
const items = computed(() => {
  return state.value?.items || [];
});
</script>
