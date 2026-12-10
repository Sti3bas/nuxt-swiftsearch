<template>
  <div v-if="state" :class="[suit(), !state.canRefine && suit('', 'noRefinement')]">
    <slot
      :items="items"
      :can-refine="state.canRefine"
      :can-toggle-show-more="state.canToggleShowMore"
      :is-showing-more="state.isShowingMore"
      :refine="state.refine"
      :create-u-r-l="state.createURL"
      :toggle-show-more="state.toggleShowMore"
      :send-event="state.sendEvent"
    >
      <ul :class="suit('list')">
        <li
          v-for="item in items"
          :key="item.value"
          :class="[suit('item'), item.isRefined && suit('item', 'selected')]"
        >
          <a
            :href="state.createURL(item.value)"
            :class="suit('link')"
            @click.exact.left.prevent="state.refine(item.value)"
          >
            <span :class="suit('label')">{{ item.label }}</span>
            <span :class="suit('count')">{{ item.count }}</span>
          </a>
        </li>
      </ul>

      <button
        v-if="showMoreButton"
        :class="[suit('showMore'), !state.canToggleShowMore && suit('showMore', 'disabled')]"
        :disabled="!state.canToggleShowMore"
        :aria-expanded="state.isShowingMore ? 'true' : 'false'"
        @click.prevent="toggleShowMore"
      >
        <slot name="showMoreLabel" :is-showing-more="state.isShowingMore">
          {{ state.isShowingMore ? "Show less" : "Show more" }}
        </slot>
      </button>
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
  showMoreLimit: { type: Number, required: false },
  showMore: { type: Boolean, required: false, default: false },
  sortBy: { type: [Function, Array], required: false },
  transformItems: { type: Function, required: false }
});
const suit = useSuit("Menu");
const { state: menuState } = useAisWidget("menu", props.id);
const menuRenderState = useAisMenuRenderState();
const state = computed(() => {
  if (props.id) {
    return menuState.value;
  }
  return menuRenderState.value[props.attribute] || menuState.value?.[props.attribute];
});
const items = computed(() => state.value?.items ?? []);
const toggleShowMore = () => {
  state.value?.toggleShowMore();
};
const showMoreButton = computed(() => {
  return (state.value?.canRefine ?? false) && props.showMore;
});
</script>
