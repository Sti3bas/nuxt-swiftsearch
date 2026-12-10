<template>
  <div :class="[suit(), suit('', theme)]">
    <a
      :class="suit('link')"
      :href="algoliaUrl"
      target="_blank"
      rel="noopener"
      aria-label="search by Algolia"
    >
      <slot> Search by <span :class="suit('logo')">Algolia</span> </slot>
    </a>
  </div>
</template>

<script setup>
import { computed } from "vue";
import { useAisWidget } from "../composables/useAisWidget";
import { useSuit } from "../composables/useSuit";
const props = defineProps({
  url: { type: String, required: false },
  theme: { type: String, required: false, default: "light" },
  id: { type: String, required: false, default: "" }
});
const { state } = useAisWidget("poweredBy", props.id);
const suit = useSuit("PoweredBy");
const algoliaUrl = computed(() => {
  return state.value?.url || props.url || "https://www.algolia.com/";
});
</script>
