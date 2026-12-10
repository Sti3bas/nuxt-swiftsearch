<template>
  <div v-if="state" :class="suit()">
    <slot :items="items" :send-event="state.sendEvent">
      <ol :class="suit('list')">
        <li v-for="(item, itemIndex) in items" :key="item.objectID" :class="suit('item')">
          <slot name="item" :item="item" :index="itemIndex">
            objectID: {{ item.objectID }}, index: {{ itemIndex }}
          </slot>
        </li>
      </ol>
    </slot>
  </div>
</template>

<script setup>
import { computed } from "vue";
import { useAisWidget } from "../composables/useAisWidget";
import { useSuit } from "../composables/useSuit";
const props = defineProps({
  id: { type: String, required: false, default: "" },
  showBanner: { type: Boolean, required: false },
  escapeHTML: { type: Boolean, required: false },
  transformItems: { type: Function, required: false }
});
const { state } = useAisWidget("hits", props.id);
const suit = useSuit("Hits");
const items = computed(() => state.value?.items ?? []);
</script>
