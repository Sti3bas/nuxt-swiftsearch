<template>
  <div :class="suit()" :hidden="hidden">
    <div v-for="entry in renderedEntries" :key="entry.key" :class="suit('widget')">
      <RenderVNode :vnode="entry.vnode" />
    </div>
  </div>
</template>

<script setup>
import { computed, defineComponent, useSlots } from "vue";
import { useAisWidget } from "../composables/useAisWidget";
import { useSuit } from "../composables/useSuit";
const props = defineProps({
  transformItems: { type: Function, required: false },
  facets: { type: Array, required: false },
  maxValuesPerFacet: { type: Number, required: false },
  id: { type: String, required: false, default: "" }
});
const { state } = useAisWidget("dynamicWidgets", props.id);
const suit = useSuit("DynamicWidgets");
const slots = useSlots();
const getWidgetAttribute = (vnode) => {
  const vnodeProps = vnode.props;
  if (vnodeProps) {
    if (typeof vnodeProps.attribute === "string") {
      return vnodeProps.attribute;
    }
    if (Array.isArray(vnodeProps.attributes) && typeof vnodeProps.attributes[0] === "string") {
      return vnodeProps.attributes[0];
    }
  }
  if (!vnode.children) {
    return void 0;
  }
  if (Array.isArray(vnode.children)) {
    for (const child of vnode.children) {
      if (typeof child === "object" && child !== null) {
        const attribute = getWidgetAttribute(child);
        if (attribute) {
          return attribute;
        }
      }
    }
    return void 0;
  }
  if (typeof vnode.children === "object") {
    const defaultSlot = vnode.children.default;
    const children = defaultSlot?.() || [];
    for (const child of children) {
      const attribute = getWidgetAttribute(child);
      if (attribute) {
        return attribute;
      }
    }
  }
  return void 0;
};
const componentEntries = computed(() => {
  const entries = /* @__PURE__ */ new Map();
  const children = slots.default?.() || [];
  for (const vnode of children) {
    const attribute = getWidgetAttribute(vnode);
    if (attribute) {
      entries.set(attribute, vnode);
    }
  }
  return entries;
});
const renderedEntries = computed(() => {
  const entries = [];
  const components = componentEntries.value;
  if (!state.value) {
    components.forEach((vnode, key) => {
      entries.push({ key, vnode });
    });
    return entries;
  }
  for (const attribute of state.value.attributesToRender) {
    const vnode = components.get(attribute);
    if (vnode) {
      entries.push({ key: attribute, vnode });
    }
  }
  return entries;
});
const hidden = computed(() => {
  return !state.value;
});
const RenderVNode = defineComponent({
  name: "AisDynamicWidgetsRenderVNode",
  props: {
    vnode: {
      type: Object,
      required: true
    }
  },
  setup(renderProps) {
    return () => renderProps.vnode;
  }
});
</script>
