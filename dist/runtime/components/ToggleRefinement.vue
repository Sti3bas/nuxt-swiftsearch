<template>
  <div v-if="state" :class="[suit(), !state.canRefine && suit('', 'noRefinement')]">
    <slot
      :value="state.value"
      :can-refine="state.canRefine"
      :refine="state.refine"
      :create-u-r-l="state.createURL"
      :send-event="state.sendEvent"
    >
      <label :class="suit('label')">
        <input
          :class="suit('checkbox')"
          type="checkbox"
          :name="state.value?.name"
          :value="onValue"
          :checked="state.value?.isRefined"
          @change="state.refine(state.value)"
        />
        <span :class="suit('labelText')">{{ label || state.value?.name }}</span>
        <span v-if="state.value.count !== null" :class="suit('count')">{{
          state.value?.count?.toLocaleString()
        }}</span>
      </label>
    </slot>
  </div>
</template>

<script setup>
import { useAisWidget } from "../composables/useAisWidget";
import { useSuit } from "../composables/useSuit";
import { computed } from "vue";
const props = defineProps({
  id: { type: String, required: false, default: "" },
  attribute: { type: String, required: true },
  on: { type: [String, Number, Boolean, Array], required: false },
  off: { type: [String, Number, Boolean, Array], required: false },
  label: { type: String, required: false }
});
const { state: refinementsState } = useAisWidget("toggleRefinement", props.id);
const state = computed(() => {
  if (props.id) {
    return refinementsState.value;
  }
  return refinementsState.value?.[props.attribute];
});
const widgetParams = computed(() => state.value?.widgetParams);
const suit = useSuit("ToggleRefinement");
const onValue = computed(() => widgetParams.value?.on ?? true);
</script>
