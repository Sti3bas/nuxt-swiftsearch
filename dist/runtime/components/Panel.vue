<template>
  <div v-if="state" :class="[suit(), !canRefine && suit('', 'noRefinement')]">
    <div v-if="$slots.header" :class="suit('header')">
      <slot name="header" :has-refinements="canRefine" />
    </div>

    <div :class="suit('body')">
      <slot :has-refinements="canRefine" />
    </div>

    <div v-if="$slots.footer" :class="suit('footer')">
      <slot name="footer" :has-refinements="canRefine" />
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue";
import { useAisWidget } from "../composables/useAisWidget";
import { useSuit } from "../composables/useSuit";
const props = defineProps({
  component: { type: void 0, required: false, default: void 0 },
  attribute: { type: String, required: true }
});
defineSlots();
const suit = useSuit("Panel");
const { state } = useAisWidget(props.component);
const canRefine = computed(() => {
  const widgetState = state.value;
  if (!widgetState) return false;
  const candidate = props.attribute in widgetState ? widgetState[props.attribute] : widgetState;
  return !!(candidate && candidate.canRefine);
});
</script>
