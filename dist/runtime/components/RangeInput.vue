<script setup>
import { useAisWidget } from "../composables/useAisWidget";
import {
  useAisRangeInputRenderState
} from "../composables/useAisRangeInput";
import { useSuit } from "../composables/useSuit";
import { ref, computed } from "vue";
const props = defineProps({
  id: { type: String, required: false, default: "" },
  attribute: { type: String, required: true },
  min: { type: Number, required: false },
  max: { type: Number, required: false },
  precision: { type: Number, required: false, default: 0 }
});
const { state: rangesState } = useAisWidget("range", props.id);
const rangeRenderState = useAisRangeInputRenderState();
const suit = useSuit("RangeInput");
const state = computed(() => {
  if (props.id) {
    return rangesState.value;
  }
  return rangeRenderState.value[props.attribute] || rangesState.value?.[props.attribute];
});
const minInput = ref();
const maxInput = ref();
const step = computed(() => 1 / Math.pow(10, props.precision));
const values = computed(() => {
  if (!state.value) return { min: void 0, max: void 0 };
  const [minValue, maxValue] = state.value.start;
  const { min: minRange, max: maxRange } = state.value.range;
  return {
    min: minValue !== -Infinity && minValue !== minRange ? minValue : void 0,
    max: maxValue !== Infinity && maxValue !== maxRange ? maxValue : void 0
  };
});
const pick = (first, second) => {
  if (first !== null && first !== void 0) {
    return first;
  } else {
    return second;
  }
};
const refine = (data) => {
  state.value?.refine([data.min, data.max]);
};
</script>

<template>
  <div v-if="state" :class="[suit(), !state.canRefine && suit('', 'noRefinement')]">
    <slot
      :current-refinement="values"
      :refine="refine"
      :can-refine="state.canRefine"
      :range="state.range"
      :send-event="state.sendEvent"
    >
      <form
        :class="suit('form')"
        @submit.prevent="
  refine({
    min: pick(minInput, values.min),
    max: pick(maxInput, values.max)
  })
"
      >
        <label :class="suit('label')">
          <slot name="minLabel" />
          <input
            type="number"
            :class="[suit('input'), suit('input', 'min')]"
            :step="step"
            :min="state.range.min"
            :max="state.range.max"
            :placeholder="state.range?.min?.toString()"
            :value="values.min"
            @change="
  ($event) => minInput = parseFloat($event?.currentTarget?.value)
"
          />
        </label>
        <span :class="suit('separator')">
          <slot name="separator">to</slot>
        </span>
        <label :class="suit('label')">
          <slot name="maxLabel" />
          <input
            :class="[suit('input'), suit('input', 'max')]"
            type="number"
            :step="step"
            :min="state.range.min"
            :max="state.range.max"
            :placeholder="state.range?.max?.toString()"
            :value="values.max"
            @change="
  ($event) => maxInput = parseFloat($event?.currentTarget?.value)
"
          />
        </label>
        <button :class="suit('submit')" type="submit">
          <slot name="submitLabel"> Go </slot>
        </button>
      </form>
    </slot>
  </div>
</template>
