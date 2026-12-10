<template>
  <div v-if="state" :class="[suit(), !state.canRefine && suit('', 'noRefinement')]">
    <slot
      :items="renderItems"
      :can-refine="state.canRefine"
      :refine="state.refine"
      :create-u-r-l="state.createURL"
      :send-event="state.sendEvent"
    >
      <ul :class="suit('list')">
        <li
          v-for="item in renderItems"
          :key="item.value"
          :class="[suit('item'), item.isRefined && suit('item', 'selected')]"
        >
          <label :class="suit('label')">
            <input
              type="radio"
              :class="suit('radio')"
              :name="`${props.attribute}`"
              :checked="item.isRefined"
              :value="item.value"
              @change="state.refine(item.value)"
            />
            <span :class="suit('labelText')">{{ item.label }}</span>
          </label>
        </li>
      </ul>
    </slot>
  </div>
  <div v-else>Numeric Menu: No state available</div>
</template>

<script setup>
import { useAisWidget } from "../composables/useAisWidget";
import {
  useAisNumericMenuRenderState
} from "../composables/useAisNumericMenu";
import { useSuit } from "../composables/useSuit";
import { computed } from "vue";
const props = defineProps({
  id: { type: String, required: false, default: "" },
  attribute: { type: String, required: true },
  items: { type: Array, required: true },
  transformItems: { type: Function, required: false }
});
const suit = useSuit("NumericMenu");
const { state: numericMenuState } = useAisWidget("numericMenu", props.id);
const numericMenuRenderState = useAisNumericMenuRenderState();
const state = computed(() => {
  if (props.id) {
    return numericMenuState.value;
  }
  return numericMenuRenderState.value[props.attribute] || numericMenuState.value?.[props.attribute];
});
const renderItems = computed(() => state.value?.items ?? []);
</script>
