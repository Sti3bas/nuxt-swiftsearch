<template>
  <div v-if="state" :class="[suit(), noRefinement && suit('', 'noRefinement')]">
    <slot :refine="state.refine" :items="items" :create-u-r-l="state.createURL">
      <ul :class="suit('list')">
        <li v-for="item in items" :key="item.attribute" :class="suit('item')">
          <slot name="item" :refine="item.refine" :item="item" :create-u-r-l="state.createURL">
            <span :class="suit('label')">{{ capitalize(item.label) }}: </span>
            <span
              v-for="refinement in item.refinements"
              :key="createItemKey(refinement)"
              :class="suit('category')"
            >
              <slot
                name="refinement"
                :refine="item.refine"
                :refinement="refinement"
                :create-u-r-l="state.createURL"
              >
                <span :class="suit('categoryLabel')">
                  <q v-if="refinement.attribute === 'query'">{{ refinement.label }}</q>
                  <template v-else>{{ refinement.label }}</template> </span
                ><button
                  :class="suit('delete')"
                  type="button"
                  @click.left.exact="item.refine(refinement)"
                >
                  ✕
                </button>
              </slot>
            </span>
          </slot>
        </li>
      </ul>
    </slot>
  </div>
</template>

<script setup>
import { useAisWidget } from "../composables/useAisWidget";
import { useSuit } from "../composables/useSuit";
import { computed } from "vue";
const props = defineProps({
  includedAttributes: { type: Array, required: false },
  excludedAttributes: { type: Array, required: false },
  transformItems: { type: Function, required: false },
  id: { type: String, required: false, default: "" }
});
const { state } = useAisWidget("currentRefinements", props.id);
const suit = useSuit("CurrentRefinements");
const items = computed(() => state.value?.items ?? []);
const noRefinement = computed(() => !!state.value && items.value.length === 0);
const createItemKey = ({
  attribute,
  value,
  type,
  operator
}) => {
  return [attribute, type, value, operator].join(":");
};
const capitalize = (value) => {
  if (!value) return "";
  return value.toString().charAt(0).toLocaleUpperCase() + value.toString().slice(1);
};
</script>
