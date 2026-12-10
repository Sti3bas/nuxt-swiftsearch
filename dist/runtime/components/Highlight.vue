<template>
  <AisHighlighter
    :hit="hit"
    :attribute="attribute"
    :highlighted-tag-name="highlightedTagName"
    :suit="suit"
    highlight-property="_highlightResult"
    pre-tag="<mark>"
    post-tag="</mark>"
  />
</template>

<script setup>
import AisHighlighter from "./Highlighter";
import { useSuit } from "../composables/useSuit";
const suit = useSuit("Highlight");
defineProps({
  hit: { type: null, required: true },
  attribute: { type: String, required: true },
  highlightedTagName: { type: String, required: false, default: "mark" }
});
</script>
