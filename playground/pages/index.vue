<template>
  <div class="p-8 font-sans overflow-hidden">
    <header class="-mx-4 -mb-4">
      <nav aria-label="Primary sections" class="flex sm:flex-row sm:mt-0 flex-col mb-32">
        <NuxtLink
          class="flex-1 mx-4 sm:my-0 my-4 py-24 px-40 bg-gradient-white-moon-grey shadow rounded text-center cursor-pointer text-cosmos-black no-underline"
          to="/"
        >
          <span class="block mb-8 font-semibold text-base">InstantSearch</span>
          <p class="text-base">Declarative search interface</p>
        </NuxtLink>
        <NuxtLink
          class="flex-1 mx-4 sm:my-0 my-4 py-24 px-40 bg-proton-grey-opacity-20 rounded text-center cursor-pointer text-nova-grey no-underline"
          to="/autocomplete"
        >
          <span class="block mb-8 font-semibold text-base">AutoComplete</span>
          <p class="text-base">Multi-index suggestions</p>
        </NuxtLink>
        <NuxtLink
          class="flex-1 mx-4 sm:my-0 my-4 py-24 px-40 bg-proton-grey-opacity-20 rounded text-center cursor-pointer text-nova-grey no-underline"
          to="/Samsung"
        >
          <span class="block mb-8 font-semibold text-base">Brand Search</span>
          <p class="text-base">Route based faceted search</p>
        </NuxtLink>
        <NuxtLink
          class="flex-1 mx-4 sm:my-0 my-4 py-24 px-40 bg-proton-grey-opacity-20 rounded text-center cursor-pointer text-nova-grey no-underline"
          to="/showcase"
        >
          <span class="block mb-8 font-semibold text-base">Parity Showcase</span>
          <p class="text-base">New parity widgets</p>
        </NuxtLink>
      </nav>
    </header>

    <main>
      <div class="-mx-4 -mb-4">
        <div
          class="m-4 p-16 border-dashed border border-proton-grey-opacity-80 rounded text-solstice-blue"
        >
          <h1 class="text-base font-semibold text-cosmos-black mb-8">
            Nuxt SwiftSearch Playground
          </h1>
          <p class="text-sm text-cosmos-black-opacity-70">
            Structure and utility classes aligned with the Algolia showcase CSS.
          </p>
          <nav aria-label="Playground routes" class="flex flex-wrap -mx-4 mt-8">
            <NuxtLink
              class="flex items-center m-2 py-4 px-8 bg-nova-grey text-xxs uppercase font-semibold text-white no-underline rounded"
              to="/?instant_search%5Btoggle%5D%5Bfree_shipping%5D=true&instant_search%5Bquery%5D=testa"
            >
              URL state
            </NuxtLink>
            <NuxtLink
              class="flex items-center m-2 py-4 px-8 bg-nova-grey text-xxs uppercase font-semibold text-white no-underline rounded"
              to="/search"
            >
              Manual page
            </NuxtLink>
            <NuxtLink
              class="flex items-center m-2 py-4 px-8 bg-nova-grey text-xxs uppercase font-semibold text-white no-underline rounded"
              to="/test/Samsung"
            >
              Catch-all
            </NuxtLink>
            <NuxtLink
              class="flex items-center m-2 py-4 px-8 bg-nova-grey text-xxs uppercase font-semibold text-white no-underline rounded"
              to="/pagination"
            >
              Pagination
            </NuxtLink>
            <NuxtLink
              class="flex items-center m-2 py-4 px-8 bg-nova-grey text-xxs uppercase font-semibold text-white no-underline rounded"
              to="/showcase"
            >
              Parity showcase
            </NuxtLink>
          </nav>
        </div>
      </div>

      <div
        ref="searchRootRef"
        @change.capture="capturePreHydrationChange"
        @input.capture="capturePreHydrationInput"
        @click.capture="capturePreHydrationClick"
      >
        <LazyHomeSearch
          :hydrate-on-interaction="[
            'pointerenter',
            'click',
            'focusin',
            'input',
            'change',
            'keydown',
            'touchstart',
          ]"
          @ready="replayPendingInteractions"
        />
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
type PendingInteraction =
  | { kind: "checkbox"; index: number; checked: boolean }
  | { kind: "input"; index: number; value: string }
  | { kind: "select"; index: number; value: string }
  | { kind: "button"; index: number };

const searchRootRef = ref<HTMLElement | null>(null);
const isHydrated = ref(false);
const pendingInteractions: PendingInteraction[] = [];

function capturePreHydrationChange(event: Event) {
  if (isHydrated.value || !searchRootRef.value) return;
  const target = event.target;
  if (target instanceof HTMLInputElement && target.type === "checkbox") {
    const checkboxes = [
      ...searchRootRef.value.querySelectorAll<HTMLInputElement>('input[type="checkbox"]'),
    ];
    const index = checkboxes.indexOf(target);
    if (index !== -1) {
      pendingInteractions.push({ kind: "checkbox", index, checked: target.checked });
    }
  } else if (target instanceof HTMLSelectElement) {
    const selects = [...searchRootRef.value.querySelectorAll<HTMLSelectElement>("select")];
    const index = selects.indexOf(target);
    if (index !== -1) {
      pendingInteractions.push({ kind: "select", index, value: target.value });
    }
  }
}

function capturePreHydrationInput(event: Event) {
  if (isHydrated.value || !searchRootRef.value) return;
  const target = event.target;
  if (target instanceof HTMLInputElement && target.type !== "checkbox") {
    const inputs = [
      ...searchRootRef.value.querySelectorAll<HTMLInputElement>('input:not([type="checkbox"])'),
    ];
    const index = inputs.indexOf(target);
    if (index !== -1) {
      pendingInteractions.push({ kind: "input", index, value: target.value });
    }
  }
}

function capturePreHydrationClick(event: Event) {
  if (isHydrated.value || !searchRootRef.value) return;
  const target = event.target;
  if (!(target instanceof Element)) return;
  const button = target.closest("button");
  if (button && searchRootRef.value.contains(button)) {
    const buttons = [...searchRootRef.value.querySelectorAll<HTMLButtonElement>("button")];
    const index = buttons.indexOf(button);
    if (index !== -1) {
      pendingInteractions.push({ kind: "button", index });
    }
  }
}

async function replayPendingInteractions() {
  isHydrated.value = true;
  if (!pendingInteractions.length || !searchRootRef.value) return;
  const queued = pendingInteractions.splice(0, pendingInteractions.length);
  await nextTick();

  for (const interaction of queued) {
    if (interaction.kind === "checkbox") {
      const checkbox =
        searchRootRef.value.querySelectorAll<HTMLInputElement>('input[type="checkbox"]')[
          interaction.index
        ];
      if (checkbox) {
        checkbox.checked = interaction.checked;
        checkbox.dispatchEvent(new Event("change", { bubbles: true }));
      }
    } else if (interaction.kind === "input") {
      const input = searchRootRef.value.querySelectorAll<HTMLInputElement>(
        'input:not([type="checkbox"])',
      )[interaction.index];
      if (input) {
        input.value = interaction.value;
        input.dispatchEvent(new InputEvent("input", { bubbles: true }));
      }
    } else if (interaction.kind === "select") {
      const select =
        searchRootRef.value.querySelectorAll<HTMLSelectElement>("select")[interaction.index];
      if (select) {
        select.value = interaction.value;
        select.dispatchEvent(new Event("change", { bubbles: true }));
      }
    } else if (interaction.kind === "button") {
      const button =
        searchRootRef.value.querySelectorAll<HTMLButtonElement>("button")[interaction.index];
      if (button && !button.disabled) {
        button.click();
      }
    }
  }
}
</script>
