<template>
  <div v-if="state" :class="[suit(''), !state.canRefine && suit('', 'noRefinement')]">
    <slot
      :items="items"
      :refine="refine"
      :search-for-items="state.searchForItems"
      :search-for-items-query="searchForFacetValuesQuery"
      :toggle-show-more="toggleShowMore"
      :can-toggle-show-more="state.canToggleShowMore"
      :is-showing-more="state.isShowingMore"
      :create-u-r-l="state.createURL"
      :is-from-search="state.isFromSearch"
      :can-refine="state.canRefine"
      :send-event="state.sendEvent"
    >
      <div v-if="searchable" :class="suit('searchBox')">
        <AisSearchInput
          v-model="searchForFacetValues"
          :show-loading-indicator="true"
          :placeholder="searchablePlaceholder"
        />
      </div>
      <slot
        v-if="state.isFromSearch && items.length === 0"
        name="noResults"
        :query="searchForFacetValues"
      >
        <div :class="suit('noResults')">No results.</div>
      </slot>
      <ul :class="suit('list')">
        <li
          v-for="item in items"
          :key="item.value"
          :class="[suit('item'), item.isRefined && suit('item', 'selected')]"
        >
          <slot name="item" :item="item" :refine="refine" :create-u-r-l="state.createURL">
            <label :class="suit('label')">
              <input
                :class="suit('checkbox')"
                type="checkbox"
                :value="item.value"
                :checked="item.isRefined"
                @change="refine(item.value)"
              />
              <span v-if="searchable" :class="suit('labelText')">
                <AisHighlight attribute="item" :hit="item" />
              </span>
              <span v-else :class="suit('labelText')">{{ item.label }}</span>
              <span :class="suit('count')">{{ item.count }}</span>
            </label>
          </slot>
        </li>
      </ul>
      <button
        v-if="showMoreEnabled"
        :class="[
  suit('showMore'),
  {
    [suit('showMore', 'disabled')]: !state.canToggleShowMore
  }
]"
        :disabled="!state.canToggleShowMore"
        :aria-expanded="state.isShowingMore ? 'true' : 'false'"
        @click="toggleShowMore"
      >
        <slot name="showMoreLabel" :is-showing-more="state.isShowingMore">
          Show {{ state.isShowingMore ? "less" : "more" }}
        </slot>
      </button>
    </slot>
  </div>
</template>

<script setup>
import { useAisWidget } from "../composables/useAisWidget";
import {
  useAisRefinementListRenderState
} from "../composables/useAisRefinementList";
import { computed, ref } from "vue";
import { useSuit } from "../composables/useSuit";
const props = defineProps({
  attribute: { type: String, required: true },
  id: { type: String, required: false, default: "" },
  searchable: { type: Boolean, required: false },
  searchablePlaceholder: { type: String, required: false, default: "Search here\u2026" },
  operator: { type: String, required: false },
  limit: { type: Number, required: false },
  showMoreLimit: { type: Number, required: false },
  showMore: { type: Boolean, required: false },
  sortBy: { type: [Function, Array], required: false },
  transformItems: { type: Function, required: false }
});
const { state: refinementsState } = useAisWidget("refinementList", props.id);
const refinementsRenderState = useAisRefinementListRenderState();
const state = computed(() => {
  if (props.id) {
    return refinementsState.value;
  }
  return refinementsRenderState.value[props.attribute] || refinementsState.value?.[props.attribute];
});
const suit = useSuit("RefinementList");
const showMoreEnabled = computed(() => props.showMore ?? false);
const searchForFacetValuesQuery = ref("");
const searchForFacetValues = computed({
  get() {
    return searchForFacetValuesQuery.value;
  },
  set(value) {
    state.value?.searchForItems(value);
    searchForFacetValuesQuery.value = value;
  }
});
const toggleShowMore = () => {
  state.value?.toggleShowMore();
};
const items = computed(() => {
  return (state.value?.items ?? []).map((item) => ({
    ...item,
    _highlightResult: { item: { value: item.highlighted } }
  }));
});
const refine = (value) => {
  state.value?.refine(value);
  searchForFacetValuesQuery.value = "";
};
</script>
