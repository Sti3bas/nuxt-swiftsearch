import { fileURLToPath } from "node:url";

const localPublicDir = fileURLToPath(new URL("./public", import.meta.url));

export default defineNuxtConfig({
  modules: ["../src/module"],
  css: ["~/assets/css/algolia.css"],
  app: {
    head: {
      htmlAttrs: {
        lang: "en",
      },
      title: "Nuxt SwiftSearch Playground",
      meta: [
        {
          name: "description",
          content:
            "SSR-first Algolia InstantSearch playground for Nuxt 4 with declarative widgets, multi-index isolation, and URL routing.",
        },
      ],
      link: [
        {
          rel: "preload",
          href: "/fonts/open-sans-latin-var.woff2",
          as: "font",
          type: "font/woff2",
          crossorigin: "anonymous",
        },
      ],
    },
  },
  features: {
    inlineStyles: true,
  },
  swiftsearch: {
    childWidgetDiscovery: true,
  },
  devtools: { enabled: false },
  experimental: {
    componentIslands: true,
    appManifest: false,
    defaults: {
      nuxtLink: {
        prefetchOn: {
          interaction: true,
          visibility: false,
        },
      },
    },
  },
  vite: {
    build: {
      target: "esnext",
      modulePreload: false,
    },
  },
  routeRules: {
    "/_nuxt/**": {
      headers: { "cache-control": "public, max-age=31536000, immutable" },
    },
    "/fonts/**": {
      headers: { "cache-control": "public, max-age=31536000, immutable" },
    },
    "/_img/**": {
      headers: { "cache-control": "public, max-age=31536000, immutable" },
    },
  },
  nitro: {
    compressPublicAssets: {
      brotli: true,
      gzip: true,
    },
    publicAssets: [
      {
        dir: localPublicDir,
        maxAge: 60 * 60 * 24 * 365,
      },
    ],
  },
  compatibilityDate: "2025-09-26",
});
