<template>
  <div v-if="state" :class="[suit(), !state.canRefine && suit('', 'noRefinement')]">
    <slot
      :items="items"
      :can-refine="state.canRefine"
      :refine="state.refine"
      :create-u-r-l="state.createURL"
      :send-event="state.sendEvent"
    >
      <select
        :class="suit('select')"
        @change="state.refine($event?.currentTarget?.value)"
      >
        <option :class="suit('option')" value="">
          <slot name="defaultOption"> See all </slot>
        </option>
        <option
          v-for="item in items"
          :key="item.value"
          :class="suit('option')"
          :value="item.value"
          :selected="item.isRefined"
        >
          <slot name="item" :item="item"> {{ item.label }} ({{ item.count }}) </slot>
        </option>
      </select>
    </slot>
  </div>
</template>

<script setup>
import { useAisWidget } from "../composables/useAisWidget";
import { useAisMenuRenderState } from "../composables/useAisMenu";
import { useSuit } from "../composables/useSuit";
import { computed } from "vue";
const props = defineProps({
  id: { type: String, required: false, default: "" },
  attribute: { type: String, required: true },
  limit: { type: Number, required: false },
  sortBy: { type: [Function, Array], required: false },
  transformItems: { type: Function, required: false }
});
const suit = useSuit("MenuSelect");
const { state: menuState } = useAisWidget("menu", props.id);
const menuRenderState = useAisMenuRenderState();
const state = computed(() => {
  if (props.id) {
    return menuState.value;
  }
  return menuRenderState.value[props.attribute] || menuState.value?.[props.attribute];
});
const items = computed(() => state.value?.items ?? []);
</script>
