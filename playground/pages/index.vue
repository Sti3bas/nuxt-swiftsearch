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

      <LazyHomeSearch
        :hydrate-on-interaction="['pointerenter', 'focusin', 'touchstart', 'click', 'keydown']"
      />
    </main>
  </div>
</template>
