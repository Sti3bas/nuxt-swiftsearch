<template>
  <div v-if="state" :class="suit()">
    <slot
      :current-refinement="currentRefinement"
      :is-search-stalled="state.isSearchStalled"
      :refine="state.refine"
    >
      <AisSearchInput
        ref="searchInput"
        v-model="currentRefinement"
        :placeholder="placeholder"
        :autofocus="autofocus"
        :show-loading-indicator="showLoadingIndicator"
        :should-show-loading-indicator="state.isSearchStalled"
        :ignore-composition-events="ignoreCompositionEvents"
        :submit-title="submitTitle"
        :reset-title="resetTitle"
        @focus="emit('focus', $event)"
        @blur="emit('blur', $event)"
        @reset="emit('reset')"
      >
        <template #loading-indicator>
          <slot name="loading-indicator" />
        </template>

        <template #submit-icon>
          <slot name="submit-icon" />
        </template>

        <template #reset-icon>
          <slot name="reset-icon" />
        </template>
      </AisSearchInput>
    </slot>
  </div>
</template>

<script setup>
import { useAisWidget } from "../composables/useAisWidget";
import { useSuit } from "../composables/useSuit";
import { ref, computed } from "vue";
const props = defineProps({
  id: { type: String, required: false, default: "" },
  placeholder: { type: String, required: false, default: "" },
  autofocus: { type: Boolean, required: false, default: false },
  showLoadingIndicator: { type: Boolean, required: false, default: true },
  shouldShowLoadingIndicator: { type: Boolean, required: false, default: false },
  ignoreCompositionEvents: { type: Boolean, required: false, default: false },
  submitTitle: { type: String, required: false, default: "Submit the search query" },
  resetTitle: { type: String, required: false, default: "Clear the search query" },
  queryHook: { type: Function, required: false },
  value: { type: String, required: false },
  modelValue: { type: String, required: false }
});
const { state } = useAisWidget("searchBox", props.id);
const suit = useSuit("SearchBox");
const localValue = ref("");
const controlledModelValue = defineModel({ type: String });
const emit = defineEmits(["input", "update:modelValue", "focus", "blur", "reset"]);
const searchInput = ref();
const currentRefinement = computed({
  get() {
    return controlledModelValue.value || state.value.query || "";
  },
  set(val) {
    if (val !== state.value.query) {
      state.value.refine(val);
    }
    if (controlledModelValue.value) {
      emit("input", val);
      emit("update:modelValue", val);
    }
  }
});
</script>
