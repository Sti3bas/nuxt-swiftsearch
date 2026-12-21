<template>
  <div class="p-8 font-sans overflow-hidden">
    <header class="-mx-4 -mb-4">
      <nav aria-label="Playground demos" class="flex sm:flex-row sm:mt-0 flex-col mb-32">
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
          <div class="flex flex-wrap -mx-4 mt-8">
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
          </div>
        </div>
      </div>

      <div
        @click.capture="capturePreHydrationClick"
        @change.capture="capturePreHydrationChange"
        @input.capture="capturePreHydrationInput"
      >
        <LazyHomeSearch
          :hydrate-on-interaction="['pointerover', 'focusin', 'touchstart', 'click', 'keydown']"
        />
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
let isSearchHydrated = false;
let pendingClickTarget: { target: HTMLElement; checked?: boolean } | null = null;
let pendingInput: { target: HTMLInputElement; value: string } | null = null;

function capturePreHydrationClick(event: MouseEvent) {
  if (isSearchHydrated) return;
  const target = event.target as HTMLElement | null;
  if (!target) return;
  const interactive = target.closest("input, button, select, a, label") as HTMLElement | null;
  if (!interactive) return;
  if (interactive instanceof HTMLInputElement && interactive.type === "checkbox") {
    pendingClickTarget = { target: interactive, checked: interactive.checked };
  } else if (
    interactive instanceof HTMLLabelElement &&
    interactive.control instanceof HTMLInputElement &&
    interactive.control.type === "checkbox"
  ) {
    pendingClickTarget = { target: interactive.control, checked: !interactive.control.checked };
  } else {
    pendingClickTarget = { target: interactive };
  }
}

function capturePreHydrationChange(event: Event) {
  if (isSearchHydrated) return;
  const target = event.target as HTMLElement | null;
  if (target instanceof HTMLInputElement && target.type === "checkbox") {
    pendingClickTarget = { target, checked: target.checked };
  }
}

function capturePreHydrationInput(event: Event) {
  if (isSearchHydrated) return;
  const target = event.target as HTMLInputElement | null;
  if (target instanceof HTMLInputElement && target.type !== "checkbox" && target.type !== "radio") {
    pendingInput = { target, value: target.value };
  }
}

function onSearchReady() {
  if (isSearchHydrated) return;
  isSearchHydrated = true;
  const clickState = pendingClickTarget;
  const inputState = pendingInput;
  pendingClickTarget = null;
  pendingInput = null;

  // Replay after AisInstantSearch's async setup and nextTick listener attachment finish.
  setTimeout(() => {
    if (inputState && inputState.target.isConnected) {
      inputState.target.value = inputState.value;
      inputState.target.dispatchEvent(new Event("input", { bubbles: true }));
    } else if (clickState && clickState.target.isConnected) {
      const { target, checked } = clickState;
      if (
        target instanceof HTMLInputElement &&
        target.type === "checkbox" &&
        checked !== undefined
      ) {
        if (target.checked !== checked) {
          target.click();
        } else {
          target.dispatchEvent(new Event("change", { bubbles: true }));
        }
      } else {
        target.click();
      }
    }
  }, 50);
}

onMounted(() => {
  window.addEventListener("home-search:ready", onSearchReady, { once: true });
});

onBeforeUnmount(() => {
  window.removeEventListener("home-search:ready", onSearchReady);
});
</script>
