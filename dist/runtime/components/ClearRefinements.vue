<template>
  <div v-if="state" :class="suit()">
    <slot :can-refine="canRefine" :refine="state.refine" :create-u-r-l="state.createURL">
      <button
        type="reset"
        :class="[suit('button'), !canRefine && suit('button', 'disabled')]"
        :disabled="!canRefine"
        @click.prevent="refine"
      >
        <slot name="resetLabel"> Clear refinements </slot>
      </button>
    </slot>
  </div>
</template>

<script setup>
import { useAisWidget } from "../composables/useAisWidget";
import { useSuit } from "../composables/useSuit";
import { computed } from "vue";
const props = defineProps({
  excludedAttributes: { type: Array, required: false },
  includedAttributes: { type: Array, required: false },
  transformItems: { type: Function, required: false },
  id: { type: String, required: false, default: "" }
});
const { state } = useAisWidget("clearRefinements", props.id);
const canRefine = computed(() => state.value?.canRefine);
const refine = () => state.value.refine();
const suit = useSuit("ClearRefinements");
</script>
